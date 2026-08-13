"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Download, Mail, Copy } from "lucide-react";
import { NAV_ITEMS, PERSONAL, PROJECTS } from "@/lib/constants";
import { copyToClipboard } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  action: () => void;
  category: string;
}

/**
 * Command palette (Ctrl/Cmd+K) for keyboard-first navigation.
 * Supports section navigation, project search, email copy, and resume download.
 */
export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  // Global keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, toggle]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Build command items
  const items: CommandItem[] = [
    // Navigation
    ...NAV_ITEMS.map((item) => ({
      id: `nav-${item.href}`,
      label: item.label,
      description: `Navigate to ${item.label}`,
      icon: <ArrowRight size={14} />,
      action: () => {
        document
          .querySelector(item.href)
          ?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
      category: "Navigation",
    })),
    // Projects
    ...PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      description: project.subtitle,
      icon: <ArrowRight size={14} />,
      action: () => {
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
      category: "Projects",
    })),
    // Actions
    {
      id: "copy-email",
      label: "Copy Email",
      description: PERSONAL.email,
      icon: <Copy size={14} />,
      action: async () => {
        await copyToClipboard(PERSONAL.email);
        setIsOpen(false);
      },
      category: "Actions",
    },
    {
      id: "download-resume",
      label: "Download Resume",
      description: "Open resume PDF",
      icon: <Download size={14} />,
      action: () => {
        window.open(PERSONAL.resumeUrl, "_blank");
        setIsOpen(false);
      },
      category: "Actions",
    },
    {
      id: "send-email",
      label: "Send Email",
      description: PERSONAL.email,
      icon: <Mail size={14} />,
      action: () => {
        window.open(`mailto:${PERSONAL.email}`, "_blank");
        setIsOpen(false);
      },
      category: "Actions",
    },
  ];

  // Filter items
  const filtered = query
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.description?.toLowerCase().includes(query.toLowerCase())
      )
    : items;

  // Group by category
  const grouped = filtered.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, CommandItem[]>
  );

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      filtered[selectedIndex].action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60]"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}
            onClick={() => setIsOpen(false)}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-[61] rounded-xl overflow-hidden"
            style={{
              backgroundColor: "var(--bg-tertiary)",
              border: "1px solid var(--border-secondary)",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            }}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 px-4 h-12"
              style={{ borderBottom: "1px solid var(--border-primary)" }}
            >
              <Search size={16} style={{ color: "var(--text-tertiary)" }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-sm outline-none"
                style={{
                  color: "var(--text-primary)",
                  caretColor: "var(--accent-green)",
                }}
              />
              <kbd
                className="text-xs px-1.5 py-0.5 rounded font-mono"
                style={{
                  color: "var(--text-tertiary)",
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--border-primary)",
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {Object.entries(grouped).map(([category, categoryItems]) => (
                <div key={category}>
                  <div
                    className="px-4 py-1.5 text-xs font-mono uppercase tracking-wider"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {category}
                  </div>
                  {categoryItems.map((item) => {
                    const globalIndex = filtered.indexOf(item);
                    const isSelected = globalIndex === selectedIndex;

                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer"
                        style={{
                          backgroundColor: isSelected
                            ? "var(--bg-hover)"
                            : "transparent",
                          color: "var(--text-primary)",
                        }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                      >
                        <span
                          style={{
                            color: isSelected
                              ? "var(--accent-green)"
                              : "var(--text-tertiary)",
                          }}
                        >
                          {item.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm">{item.label}</div>
                          {item.description && (
                            <div
                              className="text-xs truncate"
                              style={{ color: "var(--text-tertiary)" }}
                            >
                              {item.description}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <div
                  className="px-4 py-8 text-center text-sm"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  No results found.
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

"use client";

import { motion } from "framer-motion";

/**
 * Consistent section header with label, title, and optional description.
 * Used across all portfolio sections for visual hierarchy.
 */
interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${align === "center" ? "text-center" : ""}`}
    >
      <span
        className="inline-block text-xs font-mono tracking-[0.2em] uppercase mb-4"
        style={{ color: "var(--accent-green)" }}
      >
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-4"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className="text-base lg:text-lg max-w-2xl leading-relaxed"
          style={{
            color: "var(--text-secondary)",
            marginLeft: align === "center" ? "auto" : undefined,
            marginRight: align === "center" ? "auto" : undefined,
          }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

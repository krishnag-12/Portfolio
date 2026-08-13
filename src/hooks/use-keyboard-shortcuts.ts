"use client";

import { useEffect } from "react";

/**
 * Registers global keyboard shortcuts.
 * Ctrl/Cmd+K opens command palette, number keys navigate to sections.
 */
export function useKeyboardShortcuts(
  onCommandPalette: () => void,
  sectionIds: string[]
): void {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K → Command palette
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onCommandPalette();
        return;
      }

      // Don't handle number keys if user is typing in an input
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return;
      }

      // Number keys 1-9 → Navigate to sections
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9 && num <= sectionIds.length) {
        e.preventDefault();
        const section = document.getElementById(sectionIds[num - 1]);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onCommandPalette, sectionIds]);
}

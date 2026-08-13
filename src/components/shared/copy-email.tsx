"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";

/**
 * Email display with click-to-copy functionality.
 * Shows a brief "Copied" confirmation after successful copy.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(email);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all duration-200 cursor-pointer group"
      style={{
        backgroundColor: "var(--bg-tertiary)",
        border: "1px solid var(--border-primary)",
        color: "var(--text-secondary)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent-green)";
        e.currentTarget.style.color = "var(--text-primary)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border-primary)";
        e.currentTarget.style.color = "var(--text-secondary)";
      }}
      aria-label={`Copy email: ${email}`}
    >
      <span>{email}</span>
      {copied ? (
        <Check size={14} style={{ color: "var(--accent-green)" }} />
      ) : (
        <Copy size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  );
}

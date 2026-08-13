"use client";

import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from "@/components/shared/brand-icons";
import { PERSONAL } from "@/lib/constants";

/**
 * Site footer with social links, quick navigation, and back-to-top.
 */
export function Footer() {
  return (
    <footer
      className="relative"
      style={{
        borderTop: "1px solid var(--border-primary)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="container-narrow py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left: Branding */}
          <div>
            <h3 className="text-lg font-semibold tracking-tight mb-2">
              Krishna Gupta
            </h3>
            <p
              className="text-sm max-w-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Hardware Engineer · RTL Designer · Embedded Systems
            </p>
          </div>

          {/* Center: Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: PERSONAL.github, label: "GitHub" },
              { icon: Linkedin, href: PERSONAL.linkedin, label: "LinkedIn" },
              { icon: Instagram, href: PERSONAL.instagram, label: "Instagram" },
              {
                icon: Mail,
                href: `mailto:${PERSONAL.email}`,
                label: "Email",
              },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all duration-200"
                style={{
                  color: "var(--text-tertiary)",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--text-primary)";
                  e.currentTarget.style.backgroundColor = "var(--bg-tertiary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-tertiary)";
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Right: Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-sm transition-colors duration-200 cursor-pointer"
            style={{ color: "var(--text-tertiary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-tertiary)";
            }}
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: "1px solid var(--border-primary)",
            color: "var(--text-tertiary)",
          }}
        >
          <p>© {new Date().getFullYear()} Krishna Gupta. Engineered with precision.</p>
          <p className="font-mono">Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}

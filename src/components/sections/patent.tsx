"use client";

import { Award, FileText, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { PATENT } from "@/lib/constants";

/**
 * Patent section — prominent display of the published patent.
 */
export function Patent() {
  return (
    <section id="patent" className="section">
      <div className="container-narrow">
        <SectionHeader label="// Intellectual Property" title="Patent" />

        <ScrollReveal>
          <div
            className="relative p-8 lg:p-12 rounded-xl overflow-hidden"
            style={{
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid var(--border-primary)",
            }}
          >
            {/* Accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--accent-copper), transparent)",
              }}
            />

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Icon */}
              <div
                className="shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl"
                style={{
                  backgroundColor: "rgba(200, 117, 51, 0.1)",
                  border: "1px solid rgba(200, 117, 51, 0.2)",
                }}
              >
                <Award
                  size={24}
                  style={{ color: "var(--accent-copper)" }}
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{
                      color: "var(--accent-copper)",
                      backgroundColor: "rgba(200, 117, 51, 0.1)",
                      border: "1px solid rgba(200, 117, 51, 0.2)",
                    }}
                  >
                    {PATENT.status}
                  </span>
                  <span
                    className="text-xs font-mono"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {PATENT.year}
                  </span>
                </div>

                <h3
                  className="text-xl lg:text-2xl font-semibold tracking-tight mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {PATENT.title}
                </h3>

                <div
                  className="flex items-center gap-2 mb-4 text-sm"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  <FileText size={14} />
                  <span>
                    {PATENT.journal} · Application No.{" "}
                    <span className="font-mono">{PATENT.applicationNumber}</span>
                  </span>
                </div>

                <p
                  className="text-sm leading-relaxed max-w-2xl"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {PATENT.description}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

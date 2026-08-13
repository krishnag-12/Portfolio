"use client";

import { GraduationCap, BookOpen } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { EDUCATION, CERTIFICATIONS } from "@/lib/constants";

/**
 * Education & Certifications combined section.
 */
export function Education() {
  return (
    <section id="education" className="section">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <SectionHeader label="// Education" title="Academic background" />

            <div className="space-y-4">
              {EDUCATION.map((edu, i) => (
                <ScrollReveal key={edu.institution} delay={i * 0.1}>
                  <div
                    className="relative p-6 rounded-xl"
                    style={{
                      backgroundColor: edu.highlight
                        ? "var(--bg-secondary)"
                        : "transparent",
                      border: `1px solid ${
                        edu.highlight
                          ? "var(--border-secondary)"
                          : "var(--border-primary)"
                      }`,
                    }}
                  >
                    {edu.highlight && (
                      <div
                        className="absolute top-0 left-0 right-0 h-px"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, var(--accent-green), transparent)",
                        }}
                      />
                    )}

                    <div className="flex items-start gap-4">
                      <div
                        className="shrink-0 mt-1"
                        style={{
                          color: edu.highlight
                            ? "var(--accent-green)"
                            : "var(--text-tertiary)",
                        }}
                      >
                        <GraduationCap size={18} />
                      </div>
                      <div>
                        <p
                          className="text-xs font-mono mb-1"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {edu.period}
                        </p>
                        <h3
                          className="text-base font-semibold mb-1"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {edu.degree}
                        </h3>
                        <p
                          className="text-sm mb-1"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {edu.institution}
                        </p>
                        <p
                          className="text-sm font-mono"
                          style={{
                            color: edu.highlight
                              ? "var(--accent-green)"
                              : "var(--text-tertiary)",
                          }}
                        >
                          {edu.grade}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <SectionHeader
              label="// Certifications"
              title="Professional development"
            />

            <div
              className="p-6 rounded-xl"
              style={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border-primary)",
              }}
            >
              <div className="space-y-3">
                {CERTIFICATIONS.map((cert, i) => (
                  <ScrollReveal key={cert.title} delay={i * 0.05}>
                    <div
                      className="flex items-start gap-3 py-2"
                      style={{
                        borderBottom:
                          i < CERTIFICATIONS.length - 1
                            ? "1px solid var(--border-primary)"
                            : "none",
                      }}
                    >
                      <BookOpen
                        size={14}
                        className="shrink-0 mt-1"
                        style={{ color: "var(--text-tertiary)" }}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {cert.title}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {cert.issuer}
                        </p>
                      </div>
                      <span
                        className="text-[10px] font-mono px-2 py-0.5 rounded shrink-0"
                        style={{
                          backgroundColor: "var(--bg-tertiary)",
                          color: "var(--text-tertiary)",
                        }}
                      >
                        {cert.category}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

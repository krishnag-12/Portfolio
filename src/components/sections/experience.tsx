"use client";

import { Satellite, Radio } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { EXPERIENCE } from "@/lib/constants";

const iconMap: Record<string, typeof Satellite> = {
  "Upagraha": Satellite,
  "Singularity": Radio,
};

/**
 * Experience section — co-curricular engineering experience.
 */
export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-narrow">
        <SectionHeader label="// Experience" title="Engineering teams" />

        <div className="space-y-4">
          {EXPERIENCE.map((exp, i) => {
            const Icon = Object.entries(iconMap).find(([key]) =>
              exp.organization.includes(key)
            )?.[1] || Satellite;

            return (
              <ScrollReveal key={exp.organization} delay={i * 0.1}>
                <div
                  className="p-6 lg:p-8 rounded-xl transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-primary)",
                  }}
                >
                  <div className="flex flex-col sm:flex-row gap-5">
                    <div
                      className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg"
                      style={{
                        backgroundColor: "var(--bg-tertiary)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2">
                        <h3
                          className="text-base font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {exp.role}
                        </h3>
                        <span
                          className="text-xs font-mono"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {exp.period}
                        </span>
                      </div>

                      <p
                        className="text-sm mb-1"
                        style={{ color: "var(--accent-cyan)" }}
                      >
                        {exp.organization}
                      </p>

                      <p
                        className="text-sm leading-relaxed mb-4"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: "var(--bg-tertiary)",
                              color: "var(--text-tertiary)",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

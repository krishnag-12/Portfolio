"use client";

import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { PHILOSOPHY } from "@/lib/constants";

/**
 * Engineering philosophy section — three pillars of approach.
 */
export function Philosophy() {
  return (
    <section className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Philosophy"
          title="Engineering principles"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {PHILOSOPHY.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={i * 0.1}>
              <div className="text-center p-6">
                <div
                  className="text-4xl font-mono font-bold mb-4"
                  style={{ color: "var(--border-secondary)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="text-base font-semibold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { PERSONAL } from "@/lib/constants";

/**
 * About section — concise bio with engineering stats.
 */
export function About() {
  const stats = [
    { value: "6+", label: "Engineering Projects" },
    { value: "1", label: "Patent Published" },
    { value: "8.92", label: "CGPA" },
    { value: "7+", label: "Languages & HDLs" },
  ];

  return (
    <section id="about" className="section">
      <div className="container-narrow">
        <SectionHeader label="// About" title="Engineering at the hardware level" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Bio */}
          <ScrollReveal className="lg:col-span-3">
            <p
              className="text-base lg:text-lg leading-relaxed mb-6"
              style={{ color: "var(--text-secondary)" }}
            >
              {PERSONAL.bio}
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Currently a third-year student at{" "}
              <span style={{ color: "var(--text-primary)" }}>
                BMS College of Engineering, Bengaluru
              </span>
              , pursuing a B.E. in Electronics & Communication Engineering. Member of the{" "}
              <span style={{ color: "var(--text-primary)" }}>
                Upagraha Satellite Club
              </span>{" "}
              (TT&C subsystem) and the{" "}
              <span style={{ color: "var(--text-primary)" }}>
                Singularity Astronomical Society
              </span>{" "}
              (meteor detection via RF forward scatter).
            </p>
          </ScrollReveal>

          {/* Stats Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div
                  className="p-5 rounded-xl"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-primary)",
                  }}
                >
                  <div
                    className="text-3xl font-bold mb-1 font-mono"
                    style={{ color: "var(--accent-green)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs uppercase tracking-wider"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

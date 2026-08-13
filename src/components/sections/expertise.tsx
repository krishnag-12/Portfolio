"use client";

import { motion } from "framer-motion";
import { Cpu, CircuitBoard, Radio, Microchip } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { EXPERTISE_DOMAINS } from "@/lib/constants";

const iconMap = {
  cpu: Cpu,
  microchip: Microchip,
  "circuit-board": CircuitBoard,
  radio: Radio,
} as const;

/**
 * Technical expertise section — four domain cards with hover animations.
 */
export function Expertise() {
  return (
    <section id="expertise" className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Expertise"
          title="Core engineering domains"
          description="Deep technical competence across the full hardware stack — from transistor-level design to system integration."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXPERTISE_DOMAINS.map((domain, i) => {
            const Icon = iconMap[domain.icon];

            return (
              <ScrollReveal key={domain.title} delay={i * 0.1}>
                <motion.div
                  className="group relative p-6 lg:p-8 rounded-xl h-full transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-primary)",
                  }}
                  whileHover={{
                    borderColor: "var(--border-hover)",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-5"
                    style={{
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--accent-green)",
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg font-semibold mb-3 tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {domain.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {domain.description}
                  </p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-md font-mono"
                        style={{
                          backgroundColor: "var(--bg-tertiary)",
                          color: "var(--text-tertiary)",
                          border: "1px solid var(--border-primary)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

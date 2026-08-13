"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SKILLS } from "@/lib/constants";

/**
 * Skills section — grouped by category with animated progress bars.
 */
export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Skills"
          title="Technical proficiency"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILLS.map((group, groupIndex) => (
            <ScrollReveal key={group.category} delay={groupIndex * 0.1}>
              <div
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-primary)",
                }}
              >
                <h3
                  className="text-sm font-mono uppercase tracking-wider mb-5"
                  style={{ color: "var(--accent-green)" }}
                >
                  {group.category}
                </h3>

                <div className="space-y-4">
                  {group.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {skill.name}
                        </span>
                        <span
                          className="text-xs font-mono"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        className="h-1 rounded-full overflow-hidden"
                        style={{ backgroundColor: "var(--bg-elevated)" }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, var(--accent-green), var(--accent-cyan))`,
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: groupIndex * 0.1 + skillIndex * 0.05,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TIMELINE_EVENTS } from "@/lib/constants";

const typeColors: Record<string, string> = {
  education: "var(--accent-blue)",
  project: "var(--accent-green)",
  achievement: "var(--accent-copper)",
  experience: "var(--accent-cyan)",
  certification: "var(--text-tertiary)",
};

/**
 * Interactive timeline section — vertical timeline of key milestones.
 */
export function Timeline() {
  return (
    <section id="timeline" className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Timeline"
          title="Engineering journey"
          align="center"
        />

        <div className="relative mx-auto">
          {/* Vertical center line — mobile: left, desktop: center */}
          <div
            className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-px"
            style={{ backgroundColor: "var(--border-primary)" }}
          />

          <div className="space-y-10 sm:space-y-12">
            {TIMELINE_EVENTS.map((event, i) => {
              const isLeft = i % 2 === 0;
              const color = typeColors[event.type] || "var(--text-tertiary)";

              return (
                <ScrollReveal
                  key={`${event.year}-${event.title}`}
                  delay={i * 0.08}
                >
                  <div className="relative">
                    {/* Dot on the center line */}
                    <div
                      className="absolute left-4 sm:left-1/2 top-1 z-10 -translate-x-1/2"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="w-3 h-3 rounded-full border-2"
                        style={{
                          borderColor: color,
                          backgroundColor: "var(--bg-primary)",
                        }}
                      />
                    </div>

                    {/* Desktop: two-column grid; Mobile: single column offset */}
                    <div className="hidden sm:grid sm:grid-cols-2 sm:gap-8">
                      {isLeft ? (
                        <>
                          {/* Left content */}
                          <div className="text-right pr-8">
                            <span
                              className="text-xs font-mono"
                              style={{ color }}
                            >
                              {event.year}
                            </span>
                            <h3
                              className="text-base font-semibold mt-1"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {event.title}
                            </h3>
                            <p
                              className="text-sm mt-1"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              {event.description}
                            </p>
                          </div>
                          {/* Right spacer */}
                          <div />
                        </>
                      ) : (
                        <>
                          {/* Left spacer */}
                          <div />
                          {/* Right content */}
                          <div className="pl-8">
                            <span
                              className="text-xs font-mono"
                              style={{ color }}
                            >
                              {event.year}
                            </span>
                            <h3
                              className="text-base font-semibold mt-1"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {event.title}
                            </h3>
                            <p
                              className="text-sm mt-1"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              {event.description}
                            </p>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Mobile: single column, all items on the right of the line */}
                    <div className="sm:hidden ml-10">
                      <span
                        className="text-xs font-mono"
                        style={{ color }}
                      >
                        {event.year}
                      </span>
                      <h3
                        className="text-base font-semibold mt-1"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {event.title}
                      </h3>
                      <p
                        className="text-sm mt-1"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {event.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

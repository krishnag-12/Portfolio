"use client";

import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { PERSONAL, TECH_STACK } from "@/lib/constants";
import { GitCommit, GitBranch, Star } from "lucide-react";
import { GithubIcon as Github } from "@/components/shared/brand-icons";

/**
 * GitHub activity section — profile stats, language breakdown, and tech stack.
 * Uses static data with links to live profile.
 */
export function GithubActivity() {
  const stats = [
    { icon: GitBranch, label: "Public Repos", value: "9+" },
    { icon: GitCommit, label: "Primary Language", value: "Verilog" },
    { icon: Star, label: "Focus Area", value: "Hardware" },
    { icon: Github, label: "Profile", value: "@krishnag-12" },
  ];

  return (
    <section id="github" className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Open Source"
          title="GitHub & tech stack"
          description="Engineering work available for review. Primary languages: Verilog, SystemVerilog, C, Python, Rust."
        />

        {/* GitHub Stats Row */}
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl text-center"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-primary)",
                }}
              >
                <stat.icon
                  size={18}
                  className="mx-auto mb-2"
                  style={{ color: "var(--text-tertiary)" }}
                />
                <div
                  className="text-lg font-semibold font-mono"
                  style={{ color: "var(--text-primary)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs mt-1"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* View on GitHub CTA */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200"
              style={{
                border: "1px solid var(--border-secondary)",
                color: "var(--text-primary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-green)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-secondary)";
              }}
            >
              <Github size={16} />
              View on GitHub
            </a>
          </div>
        </ScrollReveal>

        {/* Tech Stack */}
        <ScrollReveal>
          <h3
            className="text-sm font-mono uppercase tracking-wider mb-6"
            style={{ color: "var(--accent-green)" }}
          >
            Technology Stack
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(TECH_STACK).map(([category, techs], i) => (
              <ScrollReveal key={category} delay={i * 0.08}>
                <div
                  className="p-5 rounded-xl"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-primary)",
                  }}
                >
                  <h4
                    className="text-xs font-mono uppercase tracking-wider mb-4"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm px-2.5 py-1 rounded-md"
                        style={{
                          backgroundColor: "var(--bg-tertiary)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

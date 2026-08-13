"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon as Github } from "@/components/shared/brand-icons";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/constants";
import type { ProjectCategory } from "@/lib/constants";

/**
 * Projects section — filterable project cards with tech stack, status, and links.
 */
export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Projects"
          title="Engineering work"
          description="Selected projects spanning processor design, embedded systems, PCB engineering, and RF communication."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className="px-4 py-2 text-sm rounded-lg transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor:
                  activeFilter === cat.value
                    ? "var(--bg-tertiary)"
                    : "transparent",
                color:
                  activeFilter === cat.value
                    ? "var(--text-primary)"
                    : "var(--text-tertiary)",
                border:
                  activeFilter === cat.value
                    ? "1px solid var(--border-secondary)"
                    : "1px solid transparent",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4"
          >
            {filtered.map((project, i) => (
              <ScrollReveal key={project.slug} delay={i * 0.1}>
                <div
                  className="group relative p-6 lg:p-8 rounded-xl h-full flex flex-col transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-primary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-primary)";
                  }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3
                          className="text-lg font-semibold tracking-tight"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {project.title}
                        </h3>
                        <span
                          className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
                          style={{
                            color:
                              project.status === "Published"
                                ? "var(--accent-copper)"
                                : project.status === "Complete"
                                  ? "var(--accent-green)"
                                  : "var(--accent-cyan)",
                            backgroundColor:
                              project.status === "Published"
                                ? "rgba(200, 117, 51, 0.1)"
                                : project.status === "Complete"
                                  ? "rgba(0, 200, 83, 0.1)"
                                  : "rgba(0, 184, 212, 0.1)",
                            border: `1px solid ${
                              project.status === "Published"
                                ? "rgba(200, 117, 51, 0.2)"
                                : project.status === "Complete"
                                  ? "rgba(0, 200, 83, 0.2)"
                                  : "rgba(0, 184, 212, 0.2)"
                            }`,
                          }}
                        >
                          {project.status}
                        </span>
                      </div>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-6 flex-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: "var(--bg-tertiary)",
                          color: "var(--text-tertiary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <span
                        className="text-[11px] font-mono px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: "var(--bg-tertiary)",
                          color: "var(--text-tertiary)",
                        }}
                      >
                        +{project.techStack.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    {project.githubUrl !== "#" && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm transition-colors duration-200"
                        style={{ color: "var(--text-tertiary)" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "var(--text-primary)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = "var(--text-tertiary)";
                        }}
                      >
                        <Github size={14} />
                        Source
                      </a>
                    )}
                    <a
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm transition-colors duration-200"
                      style={{ color: "var(--text-tertiary)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--accent-green)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--text-tertiary)";
                      }}
                    >
                      Read more
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>

                  {/* Year badge */}
                  <div
                    className="absolute top-6 right-6 text-xs font-mono"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {project.year}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

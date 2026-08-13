"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Calendar, Cpu, Wrench, Lightbulb, Target, Rocket, AlertTriangle } from "lucide-react";
import { GithubIcon as Github } from "@/components/shared/brand-icons";
import Link from "next/link";
import type { Project } from "@/lib/constants";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

/**
 * Client component for project detail rendering with animations.
 */
export function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <Navbar />
      <main className="relative z-10 pt-24">
        <div className="container-narrow">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm mb-8 transition-colors duration-200"
              style={{ color: "var(--text-tertiary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-tertiary)";
              }}
            >
              <ArrowLeft size={14} />
              Back to Projects
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full"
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
              <span
                className="text-xs font-mono flex items-center gap-1"
                style={{ color: "var(--text-tertiary)" }}
              >
                <Calendar size={12} />
                {project.year}
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-3">
              {project.title}
            </h1>
            <p
              className="text-xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {project.subtitle}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-4 mt-6">
              {project.githubUrl !== "#" && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all duration-200"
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
                  <Github size={14} />
                  View Source
                </a>
              )}
            </div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
            {/* Main Content */}
            <motion.div
              className="lg:col-span-2 space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Overview */}
              <DetailSection icon={<Cpu size={16} />} title="Overview">
                <p
                  className="text-sm leading-relaxed whitespace-pre-line"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.longDescription}
                </p>
              </DetailSection>

              {/* Features */}
              <DetailSection icon={<Target size={16} />} title="Key Features">
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: "var(--accent-green)" }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </DetailSection>

              {/* Engineering Challenges */}
              <DetailSection icon={<AlertTriangle size={16} />} title="Engineering Challenges">
                <ul className="space-y-2">
                  {project.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: "var(--accent-copper)" }}
                      />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </DetailSection>

              {/* Design Decisions */}
              <DetailSection icon={<Lightbulb size={16} />} title="Design Decisions">
                <ul className="space-y-2">
                  {project.designDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: "var(--accent-cyan)" }}
                      />
                      {decision}
                    </li>
                  ))}
                </ul>
              </DetailSection>

              {/* Lessons Learned */}
              <DetailSection icon={<Wrench size={16} />} title="Lessons Learned">
                <ul className="space-y-2">
                  {project.lessonsLearned.map((lesson) => (
                    <li
                      key={lesson}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: "var(--accent-blue)" }}
                      />
                      {lesson}
                    </li>
                  ))}
                </ul>
              </DetailSection>

              {/* Future Work */}
              <DetailSection icon={<Rocket size={16} />} title="Future Improvements">
                <ul className="space-y-2">
                  {project.futureWork.map((work) => (
                    <li
                      key={work}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: "var(--text-tertiary)" }}
                      />
                      {work}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Tech Stack */}
              <div
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-primary)",
                }}
              >
                <h3
                  className="text-xs font-mono uppercase tracking-wider mb-4"
                  style={{ color: "var(--accent-green)" }}
                >
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md"
                      style={{
                        backgroundColor: "var(--bg-tertiary)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-primary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact */}
              <div
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-primary)",
                }}
              >
                <h3
                  className="text-xs font-mono uppercase tracking-wider mb-4"
                  style={{ color: "var(--accent-copper)" }}
                >
                  Impact
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.impact}
                </p>
              </div>

              {/* Category & Status */}
              <div
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-primary)",
                }}
              >
                <h3
                  className="text-xs font-mono uppercase tracking-wider mb-4"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span style={{ color: "var(--text-tertiary)" }}>Category</span>
                    <span style={{ color: "var(--text-primary)" }}>{project.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--text-tertiary)" }}>Status</span>
                    <span style={{ color: "var(--text-primary)" }}>{project.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--text-tertiary)" }}>Year</span>
                    <span style={{ color: "var(--text-primary)" }}>{project.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/**
 * Reusable detail section wrapper.
 */
function DetailSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="p-6 lg:p-8 rounded-xl"
      style={{
        backgroundColor: "var(--bg-secondary)",
        border: "1px solid var(--border-primary)",
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span style={{ color: "var(--accent-green)" }}>{icon}</span>
        <h2
          className="text-sm font-mono uppercase tracking-wider"
          style={{ color: "var(--text-primary)" }}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

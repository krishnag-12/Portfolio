"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Generates a sine-like waveform path string.
 * Extracted as a pure function to ensure consistent output.
 */
function generatePath(
  amplitude: number,
  frequency: number,
  phase: number,
  yOffset: number
): string {
  const points: string[] = [];
  for (let x = 0; x <= 800; x += 2) {
    const y =
      yOffset +
      amplitude * Math.sin((x / 800) * Math.PI * 2 * frequency + phase);
    points.push(`${x},${Math.round(y * 100) / 100}`);
  }
  return `M ${points.join(" L ")}`;
}

/**
 * Animated waveform SVG — resembles an oscilloscope signal.
 * Used as a decorative element in the hero section.
 * Defers path generation to client to avoid hydration mismatch.
 */
export function Waveform({ className = "" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const primaryPath = useMemo(() => generatePath(25, 3, 0, 60), []);
  const secondaryPath = useMemo(() => generatePath(15, 5, 1, 60), []);

  if (!mounted) {
    // Render empty SVG on server to avoid hydration mismatch
    return (
      <svg
        viewBox="0 0 800 120"
        className={`w-full ${className}`}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 800 120"
      className={`w-full ${className}`}
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      {/* Primary waveform */}
      <motion.path
        d={primaryPath}
        fill="none"
        stroke="rgba(0, 200, 83, 0.2)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {/* Secondary waveform (phase-shifted) */}
      <motion.path
        d={secondaryPath}
        fill="none"
        stroke="rgba(0, 184, 212, 0.12)"
        strokeWidth="1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, delay: 0.3, ease: "easeInOut" }}
      />

      {/* Baseline */}
      <line
        x1="0"
        y1="60"
        x2="800"
        y2="60"
        stroke="rgba(255, 255, 255, 0.04)"
        strokeWidth="0.5"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

/**
 * Signal line — a horizontal animated trace used as a section divider.
 */
export function SignalLine() {
  return (
    <div className="relative h-px w-full overflow-hidden my-16">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,200,83,0.2), rgba(0,184,212,0.2), transparent)",
        }}
      />
      <motion.div
        className="absolute top-0 h-full w-24"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,200,83,0.6), transparent)",
        }}
        animate={{ x: ["-100px", "calc(100vw + 100px)"] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 2,
        }}
      />
    </div>
  );
}

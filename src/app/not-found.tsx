"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Radio } from "lucide-react";
import Link from "next/link";

/**
 * Custom 404 page with "Signal Lost" engineering theme.
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 pcb-grid opacity-30" />

      <div className="container-narrow relative z-10 text-center">
        {/* Animated waveform flatline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <svg
            width="320"
            height="60"
            viewBox="0 0 320 60"
            className="overflow-visible"
          >
            {/* Flatline base */}
            <line
              x1="0" y1="30" x2="320" y2="30"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.5"
              strokeDasharray="4 4"
            />
            {/* Animated signal that flatlines */}
            <motion.path
              d="M 0,30 L 40,30 L 50,10 L 55,50 L 60,20 L 65,40 L 70,30 L 320,30"
              fill="none"
              stroke="rgba(0, 200, 83, 0.4)"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </svg>
        </motion.div>

        {/* Error code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div
            className="text-8xl sm:text-9xl font-bold font-mono mb-4 tracking-tighter"
            style={{ color: "var(--border-secondary)" }}
          >
            404
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Radio size={18} style={{ color: "var(--accent-green)" }} />
            <h1
              className="text-xl font-semibold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Signal Lost
            </h1>
          </div>
          <p
            className="text-sm max-w-md mx-auto mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            The requested resource could not be located. The signal path may have
            been rerouted or the endpoint no longer exists.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link
            href="/"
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
            <ArrowLeft size={14} />
            Return to Base
          </Link>
        </motion.div>

        {/* Technical footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-xs font-mono"
          style={{ color: "var(--text-tertiary)" }}
        >
          ERR_SIGNAL_NOT_FOUND · STATUS 404 · NO CARRIER
        </motion.p>
      </div>
    </div>
  );
}

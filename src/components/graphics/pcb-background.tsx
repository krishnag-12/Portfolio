"use client";

import { useEffect, useRef } from "react";

/**
 * Animated PCB trace background rendered on canvas.
 * Draws a subtle dot grid with animated signal traces flowing through PCB-like paths.
 * Performance-optimized with requestAnimationFrame and reduced motion support.
 */
export function PcbBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId: number;
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    // Pre-computed trace paths (PCB-like orthogonal routing)
    const traces = generateTraces(window.innerWidth, window.innerHeight);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Draw dot grid
      const spacing = 32;
      ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
      for (let x = spacing; x < w; x += spacing) {
        for (let y = spacing; y < h; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw static traces
      ctx.strokeStyle = "rgba(0, 200, 83, 0.06)";
      ctx.lineWidth = 1;
      traces.forEach((trace) => {
        ctx.beginPath();
        ctx.moveTo(trace[0].x, trace[0].y);
        for (let i = 1; i < trace.length; i++) {
          ctx.lineTo(trace[i].x, trace[i].y);
        }
        ctx.stroke();
      });

      // Draw signal pulses along traces (skip if reduced motion)
      if (!prefersReducedMotion) {
        time += 0.005;
        traces.forEach((trace, idx) => {
          const totalLength = getTraceLength(trace);
          const progress = ((time * (0.3 + idx * 0.1)) % 1);
          const point = getPointAlongTrace(trace, progress, totalLength);

          if (point) {
            // Signal pulse glow
            const gradient = ctx.createRadialGradient(
              point.x, point.y, 0,
              point.x, point.y, 12
            );
            gradient.addColorStop(0, "rgba(0, 200, 83, 0.3)");
            gradient.addColorStop(1, "rgba(0, 200, 83, 0)");
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(point.x, point.y, 12, 0, Math.PI * 2);
            ctx.fill();

            // Signal dot
            ctx.fillStyle = "rgba(0, 200, 83, 0.6)";
            ctx.beginPath();
            ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Draw via pads at trace intersections
      ctx.fillStyle = "rgba(200, 117, 51, 0.08)";
      traces.forEach((trace) => {
        trace.forEach((point) => {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}

// ─── Helper Functions ───────────────────────────────────────────────────────

type Point = { x: number; y: number };

function generateTraces(w: number, h: number): Point[][] {
  const traces: Point[][] = [];
  const gridSnap = 32;
  const snap = (v: number) => Math.round(v / gridSnap) * gridSnap;

  // Generate 6-8 orthogonal PCB-like traces
  for (let i = 0; i < 7; i++) {
    const trace: Point[] = [];
    let x = snap(Math.random() * w * 0.3);
    let y = snap(Math.random() * h);
    trace.push({ x, y });

    const segments = 3 + Math.floor(Math.random() * 4);
    for (let j = 0; j < segments; j++) {
      // Alternate between horizontal and vertical segments
      if (j % 2 === 0) {
        x = snap(x + (Math.random() - 0.3) * w * 0.4);
        x = Math.max(gridSnap, Math.min(w - gridSnap, x));
      } else {
        y = snap(y + (Math.random() - 0.5) * h * 0.3);
        y = Math.max(gridSnap, Math.min(h - gridSnap, y));
      }
      trace.push({ x, y });
    }

    traces.push(trace);
  }

  return traces;
}

function getTraceLength(trace: Point[]): number {
  let length = 0;
  for (let i = 1; i < trace.length; i++) {
    const dx = trace[i].x - trace[i - 1].x;
    const dy = trace[i].y - trace[i - 1].y;
    length += Math.sqrt(dx * dx + dy * dy);
  }
  return length;
}

function getPointAlongTrace(
  trace: Point[],
  progress: number,
  totalLength: number
): Point | null {
  const targetDist = progress * totalLength;
  let accumulated = 0;

  for (let i = 1; i < trace.length; i++) {
    const dx = trace[i].x - trace[i - 1].x;
    const dy = trace[i].y - trace[i - 1].y;
    const segLength = Math.sqrt(dx * dx + dy * dy);

    if (accumulated + segLength >= targetDist) {
      const ratio = (targetDist - accumulated) / segLength;
      return {
        x: trace[i - 1].x + dx * ratio,
        y: trace[i - 1].y + dy * ratio,
      };
    }

    accumulated += segLength;
  }

  return trace[trace.length - 1];
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import type { AccentColor } from "@/data/slides";
import { accentVars } from "@/lib/accents";

/** Full-screen ambient background: warm matte wash, a soft light beam, and drifting particles. */
export function LightAccentBackground({ accent }: { accent: AccentColor }) {
  const reduce = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: (i * 53 + 7) % 100,
        top: (i * 37 + 13) % 100,
        size: 3 + (i % 4),
        delay: (i % 6) * 0.9,
        dur: 9 + (i % 7),
      })),
    [],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={accentVars(accent)}
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: 1 }}
        style={{
          background:
            "radial-gradient(125% 95% at 16% 6%, var(--accent-wash), transparent 46%), radial-gradient(120% 90% at 88% 14%, var(--accent-wash), transparent 42%), linear-gradient(180deg, #faf9f5 0%, #f5f3ec 60%, #efece3 100%)",
        }}
      />

      <div
        className="absolute -top-1/3 left-1/2 h-[170%] w-[44%] -translate-x-1/2"
        style={{
          background: "linear-gradient(180deg, var(--accent-glow), transparent 72%)",
          filter: "blur(50px)",
          opacity: 0.5,
          animation: reduce ? undefined : "beamDrift 18s ease-in-out infinite",
        }}
      />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: "var(--accent)",
            opacity: 0.3,
            boxShadow: "0 0 10px var(--accent-glow)",
          }}
          animate={reduce ? undefined : { y: [0, -24, 0], opacity: [0.12, 0.45, 0.12] }}
          transition={
            reduce
              ? undefined
              : { duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ))}

      <div
        className="absolute inset-0"
        style={{ boxShadow: "inset 0 0 240px rgba(43, 40, 35, 0.10)" }}
      />
    </div>
  );
}

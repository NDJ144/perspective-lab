"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { visualRegistry } from "@/components/visuals";
import type { AccentColor, VisualKey } from "@/data/slides";
import { accentVars } from "@/lib/accents";

interface Props {
  visual: VisualKey;
  caption: string;
  accent: AccentColor;
}

export function SectionVisualPanel({ visual, caption, accent }: Props) {
  const reduce = useReducedMotion();
  const Scene = visualRegistry[visual];

  return (
    <div
      className="visual-panel relative flex min-h-[20rem] overflow-hidden rounded-[2rem] border p-4 sm:min-h-[24rem] sm:p-6 lg:h-full lg:min-h-[22rem]"
      style={accentVars(accent)}
    >
      <div
        aria-hidden
        className="absolute inset-6 rounded-[1.6rem]"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.96), rgba(255,255,255,0.5) 46%, transparent 72%)",
          border: "1px solid var(--accent-line)",
        }}
      />
      <div aria-hidden className="absolute -right-16 top-8 h-52 w-52 rounded-full blur-3xl" style={{ background: "var(--accent-glow)" }} />
      <div aria-hidden className="absolute -bottom-20 left-4 h-60 w-60 rounded-full blur-3xl" style={{ background: "var(--accent-wash)" }} />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="relative flex-1" style={{ color: "var(--accent)" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={visual}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96, filter: "blur(12px)" }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, scale: 1.03, filter: "blur(10px)" }}
              transition={{ duration: reduce ? 0.18 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Scene />
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={caption}
            className="mx-auto mt-4 max-w-md text-center text-sm leading-relaxed text-ink-soft sm:text-base"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32 }}
          >
            {caption}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

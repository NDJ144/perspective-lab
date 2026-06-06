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

/** Right-hand panel: shows the active scene (default or verse) with a reveal + caption. */
export function AnimatedVisualPanel({ visual, caption, accent }: Props) {
  const reduce = useReducedMotion();
  const Scene = visualRegistry[visual];

  return (
    <div
      className="glass relative flex h-full min-h-[300px] w-full flex-col overflow-hidden rounded-[28px] p-4 sm:p-6"
      style={accentVars(accent)}
    >
      <div className="relative flex-1" style={{ color: "var(--accent)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={visual}
            className="absolute inset-0"
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, filter: "blur(8px)" }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.04, filter: "blur(6px)" }
            }
            transition={{ duration: reduce ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Scene />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative mt-2 flex min-h-[2.75rem] items-center justify-center px-2">
        <AnimatePresence mode="wait">
          <motion.p
            key={caption}
            className="text-center text-sm leading-snug text-ink-soft sm:text-[0.95rem]"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            {caption}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

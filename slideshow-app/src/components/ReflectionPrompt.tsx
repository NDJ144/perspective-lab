"use client";

import { motion, useReducedMotion } from "framer-motion";

/** The "Look Inside" personal-mirror prompt that makes the slide feel personal. */
export function ReflectionPrompt({ text }: { text: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="glass-soft rounded-2xl px-4 py-3.5"
      style={{ borderLeft: "3px solid var(--accent)" }}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
    >
      <div
        className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em]"
        style={{ color: "var(--accent)" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Look Inside
      </div>
      <p className="mt-1.5 font-display text-lg italic leading-snug text-ink sm:text-xl">
        {text}
      </p>
    </motion.div>
  );
}

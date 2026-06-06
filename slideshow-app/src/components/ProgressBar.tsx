"use client";

import { motion } from "framer-motion";

/** Slim progress bar reflecting position in the deck. */
export function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = total > 0 ? ((current + 1) / total) * 100 : 0;

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
      style={{ background: "var(--card-border)" }}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: "linear-gradient(90deg, var(--accent-soft), var(--accent))" }}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

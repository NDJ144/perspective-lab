"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Props {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      style={{ transform: dir === "prev" ? "rotate(180deg)" : undefined }}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SlideNavigation({ current, total, onPrev, onNext, onJump }: Props) {
  const reduce = useReducedMotion();
  const atStart = current === 0;
  const atEnd = current === total - 1;

  return (
    <div className="flex items-center justify-between gap-3">
      <motion.button
        type="button"
        onClick={onPrev}
        disabled={atStart}
        whileTap={reduce || atStart ? undefined : { scale: 0.96 }}
        className="glass-soft flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition-opacity disabled:opacity-35"
      >
        <Arrow dir="prev" />
        <span className="hidden sm:inline">Previous</span>
      </motion.button>

      <div className="flex max-w-[60%] flex-wrap items-center justify-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onJump(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? "step" : undefined}
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: i === current ? 24 : 8,
              background: i === current ? "var(--accent)" : "var(--card-border)",
            }}
          />
        ))}
      </div>

      <motion.button
        type="button"
        onClick={onNext}
        disabled={atEnd}
        whileTap={reduce || atEnd ? undefined : { scale: 0.96 }}
        className="glass-soft flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition-opacity disabled:opacity-35"
      >
        <span className="hidden sm:inline">Next</span>
        <Arrow dir="next" />
      </motion.button>
    </div>
  );
}

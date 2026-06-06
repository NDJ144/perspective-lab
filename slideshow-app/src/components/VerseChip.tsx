"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Props {
  label: string;
  active: boolean;
  onClick: () => void;
}

/** A clickable scripture chip that glows when active. */
export function VerseChip({ label, active, onClick }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      whileTap={reduce ? undefined : { scale: 0.95 }}
      whileHover={reduce ? undefined : { y: -2 }}
      className="relative rounded-full border px-3.5 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2"
      style={{
        borderColor: active ? "var(--accent)" : "var(--card-border)",
        background: active ? "var(--accent-wash)" : "var(--card-strong)",
        color: active ? "var(--accent)" : "var(--ink-soft)",
        boxShadow: active
          ? "0 0 0 1px var(--accent), 0 10px 26px -12px var(--accent-glow)"
          : "0 1px 2px rgba(43, 40, 35, 0.06)",
      }}
    >
      {active && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: "0 0 0 2px var(--accent-glow)" }}
          animate={reduce ? undefined : { opacity: [0.65, 0.1, 0.65] }}
          transition={reduce ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <span className="relative">{label}</span>
    </motion.button>
  );
}

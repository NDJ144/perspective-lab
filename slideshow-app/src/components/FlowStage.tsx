"use client";

import type { ReactNode } from "react";
import type { AccentColor } from "@/data/slides";
import { accentVars } from "@/lib/accents";

function n(value: number) {
  return Number(value.toFixed(2));
}

function OpticalWave({ position }: { position: "top" | "bottom" }) {
  const top = position === "top";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${top ? "-right-14 top-8" : "-left-16 bottom-6"} h-56 w-56 opacity-70 sm:h-72 sm:w-72 lg:h-96 lg:w-96`}
    >
      <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
        {Array.from({ length: 24 }).map((_, i) => {
          const inset = 12 + i * 5.8;
          const wobble = Math.sin(i * 0.62) * 14;
          const d = [
            `M${n(inset)} ${n(42 + wobble)}`,
            `C ${n(84 + i * 1.8)} ${n(14 + i * 3.2)}, ${n(174 - i * 1.2)} ${n(42 + i * 3.8)}, ${n(248 - inset * 0.24)} ${n(20 + i * 7.5)}`,
            `C ${n(224 - i * 1.5)} ${n(80 + wobble)}, ${n(232 - i * 2)} ${n(170 - wobble)}, ${n(172 - i * 1.8)} ${n(224 - i * 1.2)}`,
            `C ${n(122 + wobble)} ${n(258 - i * 2)}, ${n(56 + i * 2.1)} ${n(224 - i * 1.8)}, ${n(36 + i * 2)} ${n(168 - wobble)}`,
          ].join(" ");
          return (
            <path
              key={i}
              d={d}
              stroke="var(--accent)"
              strokeWidth="1.1"
              opacity={0.1 + i * 0.018}
              className="wave-line"
            />
          );
        })}
      </svg>
    </div>
  );
}

export function FlowStage({
  accent,
  children,
  sectionNumber,
  total,
}: {
  accent: AccentColor;
  children: ReactNode;
  sectionNumber: number;
  total: number;
}) {
  return (
    <div
      className="flow-stage relative isolate mx-auto min-h-[calc(100dvh-2rem)] w-full max-w-[94rem] overflow-hidden rounded-[2.25rem] border px-5 py-7 shadow-[0_30px_100px_-70px_rgba(37,34,44,0.55)] sm:px-8 sm:py-10 lg:min-h-[calc(100dvh-3rem)] lg:rounded-[3rem] lg:px-12 lg:py-12"
      style={accentVars(accent)}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(250,252,255,0.92) 42%, rgba(255,255,255,0.98))",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-[inherit]"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,0.9), inset 0 0 80px var(--accent-wash), 0 0 0 1px var(--accent-line)",
        }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-glow), transparent 68%)" }}
      />
      <OpticalWave position="top" />
      <OpticalWave position="bottom" />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="glass-pill flex items-center gap-2 rounded-full px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-soft sm:text-xs">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: "var(--accent)", boxShadow: "0 0 18px var(--accent-glow)" }}
          />
          Worship
        </div>
        <div className="glass-pill rounded-full px-3 py-2 text-xs font-semibold tabular-nums text-ink-soft">
          {String(sectionNumber).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}

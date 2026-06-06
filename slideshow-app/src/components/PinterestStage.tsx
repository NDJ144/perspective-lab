"use client";

import type { ReactNode } from "react";
import type { AccentColor } from "@/data/slides";
import { accentVars } from "@/lib/accents";

const railIcons = [
  "M8 5 v14 M16 5 v14 M6 9 h4 M14 15 h4",
  "M6 15 q6 -10 12 0 M8 12 q4 -6 8 0 M10 18 q2 -3 4 0",
  "M12 5 q5 5 0 14 q-5 -9 0 -14",
  "M7 13 q5 -4 10 0 q-5 4 -10 0",
  "M12 6 q5 3 5 8 q-5 4 -10 0 q0 -5 5 -8",
  "M12 5 v12 M8 13 l4 4 l4 -4",
];

export function PinterestStage({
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
      className="pinterest-frame relative mx-auto flex min-h-[calc(100dvh-2rem)] w-full max-w-[112rem] items-center overflow-hidden rounded-[1.25rem] px-2 py-3 sm:px-4 sm:py-5 lg:min-h-[calc(100dvh-3rem)]"
      style={accentVars(accent)}
    >
      <div className="pinterest-stage relative isolate min-h-[calc(100dvh-3rem)] w-full overflow-hidden rounded-[0.35rem] bg-white shadow-[0_34px_90px_-60px_rgba(21,55,62,0.75)] lg:min-h-[calc(100dvh-4.5rem)]">
        <div aria-hidden className="pinterest-blob pinterest-blob-left" />
        <div aria-hidden className="pinterest-blob pinterest-blob-right" />
        <div aria-hidden className="pinterest-floor" />
        <div aria-hidden className="pinterest-arc pinterest-arc-top" />
        <div aria-hidden className="pinterest-arc pinterest-arc-mid" />

        <aside
          aria-hidden
          className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
        >
          {railIcons.map((d, i) => (
            <div
              key={d}
              className={`pinterest-rail-icon ${i === (sectionNumber - 1) % railIcons.length ? "is-active" : ""}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={d} />
              </svg>
            </div>
          ))}
        </aside>

        <div className="absolute right-5 top-5 z-20 rounded-full bg-white/80 px-3 py-1.5 text-[0.68rem] font-semibold tabular-nums text-ink-soft shadow-[0_12px_40px_-28px_rgba(37,34,44,0.7)] backdrop-blur">
          {String(sectionNumber).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>

        <div className="relative z-10 h-full min-h-[inherit]">{children}</div>
      </div>
    </div>
  );
}

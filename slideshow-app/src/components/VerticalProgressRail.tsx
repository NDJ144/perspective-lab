"use client";

import type { AccentColor } from "@/data/slides";
import { accentVars } from "@/lib/accents";

interface Props {
  current: number;
  total: number;
  accent: AccentColor;
  onJump: (index: number) => void;
}

export function VerticalProgressRail({ current, total, accent, onJump }: Props) {
  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-3 top-1/2 z-50 hidden -translate-y-1/2 rounded-full border bg-white/70 p-2 shadow-[0_18px_60px_-40px_rgba(37,34,44,0.6)] backdrop-blur-xl lg:block"
      style={{ ...accentVars(accent), borderColor: "var(--accent-line)" }}
    >
      <div className="flex flex-col items-center gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onJump(i)}
            aria-label={`Go to section ${i + 1}`}
            aria-current={i === current ? "step" : undefined}
            className="focus-ring rounded-full transition-all duration-300"
            style={{
              width: i === current ? 10 : 7,
              height: i === current ? 34 : 7,
              background: i === current ? "var(--accent)" : "rgba(49, 45, 58, 0.16)",
              boxShadow: i === current ? "0 0 18px var(--accent-glow)" : "none",
            }}
          />
        ))}
      </div>
    </nav>
  );
}

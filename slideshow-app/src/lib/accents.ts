import type { CSSProperties } from "react";
import type { AccentColor } from "@/data/slides";

export interface AccentPalette {
  base: string;
  soft: string;
  glow: string;
  wash: string;
}

/** Muted, soft sacred accents. No harsh colors. */
export const ACCENTS: Record<AccentColor, AccentPalette> = {
  gold: {
    base: "#b9934f",
    soft: "#ead7ac",
    glow: "rgba(185, 147, 79, 0.18)",
    wash: "rgba(245, 232, 196, 0.34)",
  },
  blue: {
    base: "#5a86d6",
    soft: "#c8d8fb",
    glow: "rgba(90, 134, 214, 0.18)",
    wash: "rgba(222, 232, 255, 0.38)",
  },
  lavender: {
    base: "#8766d8",
    soft: "#d7cdf6",
    glow: "rgba(135, 102, 216, 0.18)",
    wash: "rgba(235, 228, 255, 0.42)",
  },
};

/**
 * CSS custom properties to spread onto a slide root so children can read
 * var(--accent...). Does not set `color` (so body text keeps the ink color);
 * scenes opt into the accent via `color: var(--accent)` where they want it.
 */
export function accentVars(accent: AccentColor): CSSProperties {
  const p = ACCENTS[accent];
  return {
    "--accent": p.base,
    "--accent-soft": p.soft,
    "--accent-glow": p.glow,
    "--accent-wash": p.wash,
    "--accent-line": p.glow.replace("0.18", "0.32"),
  } as CSSProperties;
}

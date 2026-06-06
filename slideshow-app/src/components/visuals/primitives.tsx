"use client";

import type { CSSProperties, ReactNode } from "react";

/** Soft breathing radial glow behind a motif. */
export function Halo({ scale = 0.82 }: { scale?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        width: `${scale * 100}%`,
        height: `${scale * 100}%`,
        background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 68%)",
        filter: "blur(8px)",
        animation: "breathe 6.5s ease-in-out infinite",
      }}
    />
  );
}

/** Drifting light particles tinted with the active accent. */
export function Motes({ count = 9 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 61 + 8) % 96;
        const bottom = (i * 29) % 55;
        const size = 2.5 + (i % 3);
        const dur = 5 + (i % 4);
        const delay = (i % 5) * 0.7;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              bottom: `${bottom}%`,
              width: size,
              height: size,
              background: "var(--accent)",
              opacity: 0.5,
              boxShadow: "0 0 8px var(--accent-glow)",
              animation: `floatMote ${dur}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Faint rotating rays of light. */
export function Rays() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 opacity-35"
      style={{ animation: "spinSlow 70s linear infinite" }}
    >
      <svg viewBox="0 0 240 240" className="h-full w-full" fill="none">
        {Array.from({ length: 14 }).map((_, i) => {
          const a = ((i * 360) / 14) * (Math.PI / 180);
          return (
            <line
              key={i}
              x1={120}
              y1={120}
              x2={120 + Math.cos(a) * 130}
              y2={120 + Math.sin(a) * 130}
              stroke="var(--accent-soft)"
              strokeWidth={1}
            />
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Standard scene stage: halo + optional rays + a 240x240 line-art SVG that
 * self-draws on mount (via the `.draw` class) + floating motes.
 */
export function Stage({
  children,
  motes = 9,
  rays = false,
  haloScale = 0.82,
  strokeWidth = 2.4,
  svgStyle,
}: {
  children: ReactNode;
  motes?: number;
  rays?: boolean;
  haloScale?: number;
  strokeWidth?: number;
  svgStyle?: CSSProperties;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <Halo scale={haloScale} />
      {rays && <Rays />}
      <svg
        viewBox="0 0 240 240"
        className="draw relative z-10 h-[82%] max-h-[320px] w-[82%] max-w-[320px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={svgStyle}
      >
        {children}
      </svg>
      <Motes count={motes} />
    </div>
  );
}

/** A small filled, glowing dot for fruit / coins / lights. */
export function Glow({
  cx,
  cy,
  r,
  opacity = 1,
  soft = false,
}: {
  cx: number;
  cy: number;
  r: number;
  opacity?: number;
  soft?: boolean;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      stroke="none"
      style={{
        fill: soft ? "var(--accent-soft)" : "currentColor",
        opacity,
        filter: "drop-shadow(0 0 6px var(--accent-glow))",
      }}
    />
  );
}

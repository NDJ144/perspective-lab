"use client";

import type { CSSProperties } from "react";
import { Glow, Stage } from "./primitives";

const TEXT: CSSProperties = {
  fontFamily: "var(--font-fraunces), Georgia, serif",
  fontWeight: 600,
  fill: "currentColor",
  stroke: "none",
};

const washFill: CSSProperties = { fill: "var(--accent-wash)", stroke: "none" };

function RobedFigure({
  x,
  y,
  scale = 1,
  bowed = false,
  kneeling = false,
  opacity = 1,
}: {
  x: number;
  y: number;
  scale?: number;
  bowed?: boolean;
  kneeling?: boolean;
  opacity?: number;
}) {
  const headY = kneeling ? -32 : -46;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} style={{ opacity }}>
      <circle cx={0} cy={headY} r={10} />
      <path
        d={
          kneeling
            ? "M0 -22 q -24 10 -26 42 h52 q -2 -32 -26 -42"
            : "M0 -34 q -20 8 -24 56 h48 q -4 -48 -24 -56"
        }
        style={washFill}
      />
      <path
        d={
          kneeling
            ? "M0 -22 q -24 10 -26 42 h52 q -2 -32 -26 -42"
            : "M0 -34 q -20 8 -24 56 h48 q -4 -48 -24 -56"
        }
      />
      <path
        d={bowed ? "M-18 -10 q 18 14 36 0" : "M-18 -18 q 18 -12 36 0"}
        style={{ stroke: "var(--accent-soft)" }}
      />
    </g>
  );
}

function Water({ y = 176 }: { y?: number }) {
  return (
    <>
      <path d={`M42 ${y} q 18 -10 36 0 q 18 10 36 0 q 18 -10 36 0 q 18 10 36 0`} />
      <path
        d={`M42 ${y + 18} q 18 -10 36 0 q 18 10 36 0 q 18 -10 36 0 q 18 10 36 0`}
        style={{ stroke: "var(--accent-soft)" }}
      />
    </>
  );
}

function SoftGround({ y = 196 }: { y?: number }) {
  return <path d={`M48 ${y} q 72 -24 144 0`} style={{ stroke: "var(--accent-soft)" }} />;
}

/* 0 — Cover: a quiet room filling with light through an open doorway */
export function QuietRoom() {
  return (
    <Stage motes={14} haloScale={0.95}>
      <path d="M84 184 V86 q 0 -38 36 -38 q 36 0 36 38 v98" style={washFill} />
      <path d="M84 184 V86 q 0 -38 36 -38 q 36 0 36 38 v98" />
      <path d="M104 184 V90 q 0 -18 16 -18 q 16 0 16 18 v94" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M92 118 q 28 18 56 0" style={{ stroke: "var(--accent-soft)" }} />
      <line x1="50" y1="196" x2="196" y2="196" />
      <Glow cx={120} cy={26} r={9} />
    </Stage>
  );
}

/* 1 — Vine and branches */
export function VineBranches() {
  return (
    <Stage motes={10}>
      <path d="M130 210 C 126 170 134 150 130 120 C 126 92 134 70 130 36" />
      <path d="M130 150 C 102 142 84 150 66 132" />
      <path d="M130 120 C 154 112 170 120 188 100" />
      <path d="M130 92 C 104 86 90 92 76 76" />
      <path d="M130 70 C 150 64 166 70 180 56" />
      <RobedFigure x={76} y={198} scale={0.72} opacity={0.72} />
      <path d="M92 128 q 20 -18 38 -12" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={66} cy={132} r={7} />
      <Glow cx={188} cy={100} r={7} />
      <Glow cx={76} cy={76} r={6} />
      <Glow cx={180} cy={56} r={6} />
      <Glow cx={130} cy={32} r={6} soft />
    </Stage>
  );
}

/* 2 — Luke 18: two men praying in the temple */
export function KneelingLight() {
  return (
    <Stage motes={8}>
      <path d="M54 190 h132" />
      <path d="M68 176 V74 q 0 -18 16 -18 h72 q 16 0 16 18 v102" style={washFill} />
      <path d="M68 176 V74 q 0 -18 16 -18 h72 q 16 0 16 18 v102" />
      <path d="M86 176 V92 M154 176 V92" style={{ stroke: "var(--accent-soft)" }} />
      <g transform="translate(96 134)">
        <circle cx={0} cy={-28} r={9} />
        <path d="M0 -18 q -14 6 -14 34 h28 q0 -28 -14 -34" />
        <path d="M-16 -4 q 16 -14 32 0" style={{ stroke: "var(--accent-soft)" }} />
      </g>
      <g transform="translate(142 140)">
        <circle cx={0} cy={-28} r={9} />
        <path d="M0 -18 q -12 5 -12 30 h24 q0 -25 -12 -30" />
        <path d="M-12 -4 q 12 10 24 0" style={{ stroke: "var(--accent-soft)" }} />
      </g>
      <Glow cx={120} cy={62} r={5} />
    </Stage>
  );
}

/* 3 — Luke 18: the tax collector beating his breast */
export function AtomUniverse() {
  return (
    <Stage motes={10} rays>
      <path d="M54 190 h132" />
      <path d="M70 176 V74 q 0 -18 16 -18 h68 q 16 0 16 18 v102" style={washFill} />
      <path d="M70 176 V74 q 0 -18 16 -18 h68 q 16 0 16 18 v102" />
      <g transform="translate(96 142)" style={{ opacity: 0.38 }}>
        <circle cx={0} cy={-34} r={9} />
        <path d="M0 -24 q -14 6 -14 34 h28 q0 -28 -14 -34" />
      </g>
      <g transform="translate(140 140)">
        <circle cx={0} cy={-34} r={10} />
        <path d="M0 -24 q -20 8 -22 44 h44 q-2 -36 -22 -44" style={washFill} />
        <path d="M0 -24 q -20 8 -22 44 h44 q-2 -36 -22 -44" />
        <path d="M-18 -4 q 18 14 36 0" style={{ stroke: "var(--accent-soft)" }} />
        <path d="M-8 -9 q 10 10 18 2" />
        <Glow cx={0} cy={-8} r={4} />
      </g>
    </Stage>
  );
}

/* 4 — Matthew 22: love God with heart, soul, and mind */
export function ChildThrone() {
  return (
    <Stage motes={9} rays>
      <path d="M120 78 c 0 -18 -28 -22 -28 2 c 0 18 28 32 28 48 c 0 -16 28 -30 28 -48 c 0 -24 -28 -20 -28 -2 z" style={washFill} />
      <path d="M120 78 c 0 -18 -28 -22 -28 2 c 0 18 28 32 28 48 c 0 -16 28 -30 28 -48 c 0 -24 -28 -20 -28 -2 z" />
      <circle cx={78} cy={150} r={22} />
      <path d="M66 150 q 12 -12 24 0 q -12 12 -24 0 z" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M154 140 q 16 -16 32 0 q -16 18 -32 0 z" />
      <path d="M170 122 q 14 16 0 34 q -14 -18 0 -34 z" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M96 134 q 24 18 48 0" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={120} cy={108} r={5} />
    </Stage>
  );
}

/* 5 — 1 Peter 2: chosen people, royal priesthood, holy nation */
export function RoyalRobe() {
  return (
    <Stage motes={9}>
      <path d="M86 84 l 12 -24 16 18 6 -28 6 28 16 -18 12 24 z" />
      <Glow cx={120} cy={52} r={4} />
      {[78, 120, 162].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 122 : 134})`}>
          <circle cx={0} cy={-36} r={10} />
          <path d="M0 -24 q -18 8 -18 44 h36 q0 -36 -18 -44" style={i === 1 ? washFill : undefined} />
          <path d="M0 -24 q -18 8 -18 44 h36 q0 -36 -18 -44" />
        </g>
      ))}
      <path d="M54 190 h132" />
      <path d="M70 188 q 50 -28 100 0" style={{ stroke: "var(--accent-soft)" }} />
    </Stage>
  );
}

/* 6 — A soldier in spiritual armor (shield and readiness) */
export function SoldierArmor() {
  return (
    <Stage motes={8}>
      <path d="M120 40 L176 64 C 176 132 150 180 120 200 C 90 180 64 132 64 64 Z" style={washFill} />
      <path d="M120 40 L176 64 C 176 132 150 180 120 200 C 90 180 64 132 64 64 Z" />
      <circle cx={120} cy={92} r={12} />
      <path d="M120 104 q -18 8 -20 44 h40 q-2 -36 -20 -44" />
      <path d="M92 150 q 28 22 56 0" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M88 72 q 32 -22 64 0" />
      <Glow cx={120} cy={58} r={4} />
    </Stage>
  );
}

/* 7 — White clothes washed and glowing (consecration) */
export function WashingClothes() {
  return (
    <Stage motes={11}>
      <path d="M88 64 l 32 -16 32 16 -16 26 v 80 h -32 v -80 z" style={washFill} />
      <path d="M88 64 l 32 -16 32 16 -16 26 v 80 h -32 v -80 z" />
      <path d="M104 48 q 16 16 32 0" />
      <Glow cx={104} cy={120} r={3.5} soft />
      <Glow cx={134} cy={150} r={3} soft />
      <path d="M70 196 q 16 -12 32 0 q 16 12 32 0 q 16 -12 32 0" style={{ stroke: "var(--accent-soft)" }} />
    </Stage>
  );
}

/* 8 — Quiet preparation before worship */
export function QuietPreparation() {
  return (
    <Stage motes={8}>
      <circle cx={120} cy={84} r={14} />
      <path d="M120 98 q -34 6 -34 44 l 68 0 q 0 -38 -34 -44" />
      <path d="M84 168 l 72 0 14 28 -100 0 z" style={washFill} />
      <path d="M84 168 l 72 0 14 28 -100 0 z" />
      <line x1="120" y1="168" x2="120" y2="196" />
      <Glow cx={120} cy={56} r={6} />
    </Stage>
  );
}

/* 9 — A phone fading while light grows brighter */
export function PhoneFading() {
  return (
    <Stage motes={10}>
      <g style={{ opacity: 0.32 }}>
        <rect x={54} y={70} width="48" height="92" rx="9" />
        <line x1="66" y1="84" x2="90" y2="84" />
      </g>
      <path d="M130 156 q 42 -22 84 0 q -42 -12 -84 0" style={washFill} />
      <path d="M130 156 q 42 -22 84 0" />
      <path d="M214 156 q -42 -22 -84 0" />
      <line x1="172" y1="140" x2="172" y2="164" />
      <RobedFigure x={156} y={198} scale={0.55} bowed />
      <Glow cx={172} cy={112} r={7} />
      <Glow cx={172} cy={142} r={4} soft />
    </Stage>
  );
}

/* 10 — Psalm 27: joyful sacrifice in the tent */
export function WorshipFlame() {
  return (
    <Stage motes={12} rays>
      <path d="M62 178 l58 -110 l58 110 z" style={washFill} />
      <path d="M62 178 l58 -110 l58 110" />
      <path d="M120 68 v110" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M92 178 h56" />
      <path d="M94 120 v -34 l26 -8 v34" />
      <ellipse cx={88} cy={120} rx={9} ry={7} style={{ fill: "currentColor", stroke: "none" }} />
      <path d="M144 126 q 12 -18 0 -36 q 22 20 8 44" />
      <Glow cx={144} cy={118} r={5} />
    </Stage>
  );
}

/* 11 — 2 Chronicles 20: singers going before the army */
export function NotesToLight() {
  return (
    <Stage motes={12}>
      <path d="M44 184 h152" />
      {[70, 104, 138].map((x) => (
        <g key={x} transform={`translate(${x} 126)`}>
          <circle cx={0} cy={-28} r={8} />
          <path d="M0 -18 q -12 5 -12 30 h24 q0 -25 -12 -30" />
          <path d="M12 -4 q 14 -10 26 0" style={{ stroke: "var(--accent-soft)" }} />
        </g>
      ))}
      <path d="M76 88 v -30 l22 -6 v30" />
      <ellipse cx={70} cy={88} rx={8} ry={6} style={{ fill: "currentColor", stroke: "none" }} />
      {[156, 174, 190].map((x, i) => (
        <path key={x} d={`M${x} 148 l 12 22 h -24 z`} style={{ opacity: 0.34 + i * 0.16 }} />
      ))}
      <Glow cx={120} cy={58} r={5} soft />
    </Stage>
  );
}

/* 12 — Four pillars: Preparation, Praise, Prayer, Participation */
export function FourPillars() {
  const xs = [62, 100, 138, 176];
  return (
    <Stage motes={8}>
      <line x1="44" y1="186" x2="196" y2="186" />
      <line x1="44" y1="70" x2="196" y2="70" />
      {xs.map((x) => (
        <g key={x}>
          <rect x={x - 9} y={78} width="18" height="100" style={washFill} />
          <rect x={x - 9} y={78} width="18" height="100" />
          <Glow cx={x} cy={64} r={4} />
        </g>
      ))}
    </Stage>
  );
}

/* 13 — Widow's two coins giving light */
export function WidowCoins() {
  return (
    <Stage motes={10} rays>
      <path d="M90 142 h88 v48 h-88 z" style={washFill} />
      <path d="M90 142 h88 v48 h-88 z" />
      <path d="M112 142 h44 v-12 h-44 z" />
      <RobedFigure x={68} y={190} scale={0.62} bowed />
      <path d="M82 124 q 18 -18 36 -4" style={{ stroke: "var(--accent-soft)" }} />
      <circle cx={118} cy={104} r={13} />
      <circle cx={144} cy={112} r={13} />
      <Glow cx={118} cy={104} r={4} />
      <Glow cx={144} cy={112} r={4} />
    </Stage>
  );
}

/* 14 — A spotless lamb and a willing heart */
export function LambToHeart() {
  return (
    <Stage motes={9}>
      <g>
        <ellipse cx={72} cy={132} rx={28} ry={18} style={washFill} />
        <ellipse cx={72} cy={132} rx={28} ry={18} />
        <circle cx={44} cy={124} r={11} />
        <line x1="62" y1="150" x2="62" y2="168" />
        <line x1="84" y1="150" x2="84" y2="168" />
      </g>
      <RobedFigure x={142} y={198} scale={0.62} bowed />
      <path d="M166 94 c 0 -16 -26 -20 -26 2 c 0 16 26 30 26 44 c 0 -14 26 -28 26 -44 c 0 -22 -26 -18 -26 -2 z" style={washFill} />
      <path d="M166 94 c 0 -16 -26 -20 -26 2 c 0 16 26 30 26 44 c 0 -14 26 -28 26 -44 c 0 -22 -26 -18 -26 -2 z" />
      <Glow cx={166} cy={118} r={5} />
    </Stage>
  );
}

/* 15 — A scale weighing heart over amount */
export function OfferingScale() {
  return (
    <Stage motes={8}>
      <line x1="120" y1="44" x2="120" y2="196" />
      <line x1="60" y1="70" x2="180" y2="62" />
      <path d="M60 70 l -16 30 a 18 9 0 0 0 32 0 z" style={washFill} />
      <path d="M180 62 l -16 30 a 18 9 0 0 0 32 0 z" />
      <path d="M60 70 l -16 30 a 18 9 0 0 0 32 0 z" />
      <path d="M52 86 c 0 -8 -12 -10 -12 1 c 0 8 12 15 12 22 c 0 -7 12 -14 12 -22 c 0 -11 -12 -9 -12 -1 z" style={{ fill: "currentColor", stroke: "none" }} />
      <Glow cx={52} cy={96} r={3} />
      <circle cx={176} cy={98} r={5} />
      <line x1="100" y1="196" x2="140" y2="196" />
    </Stage>
  );
}

/* 16 — Seed in winter vs seed in warm soil */
export function SeedSeasons() {
  return (
    <Stage motes={10}>
      <line x1="120" y1="40" x2="120" y2="200" style={{ stroke: "var(--accent-soft)" }} />
      <g style={{ opacity: 0.5 }}>
        <line x1="64" y1="60" x2="64" y2="92" />
        <line x1="50" y1="76" x2="78" y2="76" />
        <line x1="54" y1="66" x2="74" y2="86" />
        <line x1="74" y1="66" x2="54" y2="86" />
        <line x1="40" y1="150" x2="100" y2="150" />
        <circle cx={70} cy={166} r={6} />
      </g>
      <Glow cx={176} cy={58} r={10} />
      <line x1="140" y1="150" x2="200" y2="150" />
      <path d="M170 150 v -22 M170 138 q -12 -6 -16 -16 M170 132 q 12 -6 16 -16" />
    </Stage>
  );
}

/* 17 — Matthew 26: watch and pray in the garden */
export function WakingLight() {
  return (
    <Stage motes={10} rays>
      <Glow cx={170} cy={58} r={10} />
      <path d="M150 60 q 20 16 40 0" style={{ stroke: "var(--accent-soft)" }} />
      <g transform="translate(96 126)">
        <circle cx={0} cy={-34} r={13} />
        <path d="M0 -21 q -28 8 -28 48 h56 q0 -40 -28 -48" />
        <path d="M-14 2 q 14 -18 28 0" style={{ stroke: "var(--accent-soft)" }} />
      </g>
      <path d="M54 190 q 22 -18 44 0 q 22 18 44 0 q 22 -18 44 0" />
      <path d="M66 154 q 14 -28 34 -44" style={{ stroke: "var(--accent-soft)" }} />
    </Stage>
  );
}

/* 18 — A warm nest receiving glowing word-seeds */
export function WarmNest() {
  return (
    <Stage motes={12}>
      <Glow cx={104} cy={56} r={5} />
      <Glow cx={132} cy={44} r={4} soft />
      <Glow cx={120} cy={74} r={4} soft />
      <path d="M60 130 q 60 56 120 0" style={washFill} />
      <path d="M60 130 q 60 56 120 0" />
      <path d="M64 128 q 14 8 28 0 q 14 -8 28 0 q 14 8 28 0 q 14 -8 28 0" />
      <path d="M72 150 q 12 6 24 0 q 12 -6 24 0 q 12 6 24 0 q 12 -6 24 0" />
      <Glow cx={108} cy={150} r={7} />
      <Glow cx={140} cy={156} r={6} />
    </Stage>
  );
}

/* 19 — Matthew 26: sleeping disciples in the garden */
export function FightingSleep() {
  return (
    <Stage motes={7}>
      <Glow cx={150} cy={46} r={9} />
      <path d="M132 48 q 18 12 36 0" style={{ stroke: "var(--accent-soft)" }} />
      {[78, 120, 162].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 138 : 148})`}>
          <circle cx={0} cy={-24} r={9} />
          <path d="M-18 -2 q 18 -10 36 0" />
          <path d="M-24 10 q 24 22 48 0" style={i === 1 ? washFill : undefined} />
          <path d="M-24 10 q 24 22 48 0" />
        </g>
      ))}
      <path d="M48 190 q 72 -20 144 0" style={{ stroke: "var(--accent-soft)" }} />
    </Stage>
  );
}

/* 20 — A beam of light protecting the worshipper */
export function ProtectiveBeam() {
  return (
    <Stage motes={9}>
      <polygon points="120,28 80,200 160,200" style={washFill} />
      <line x1="120" y1="28" x2="80" y2="200" />
      <line x1="120" y1="28" x2="160" y2="200" />
      <circle cx={120} cy={120} r={14} />
      <path d="M120 134 q -22 6 -22 40 l 44 0 q 0 -34 -22 -40" />
      <Glow cx={120} cy={34} r={6} />
    </Stage>
  );
}

/* 21 — Eyes looking up to heaven vs down from heaven */
export function EyesUpDown() {
  return (
    <Stage motes={8}>
      <line x1="40" y1="120" x2="200" y2="120" style={{ stroke: "var(--accent-soft)" }} />
      <g transform="translate(86 76)">
        <path d="M-22 0 q 22 -20 44 0 q -22 20 -44 0 z" />
        <circle cx={0} cy={-4} r={6} style={{ fill: "currentColor", stroke: "none" }} />
        <path d="M0 -22 v -14 M-6 -28 l 6 -8 6 8" />
      </g>
      <g transform="translate(154 164)">
        <path d="M-22 0 q 22 -20 44 0 q -22 20 -44 0 z" />
        <circle cx={0} cy={4} r={6} style={{ fill: "currentColor", stroke: "none" }} />
        <path d="M0 22 v 14 M-6 28 l 6 8 6 -8" />
      </g>
    </Stage>
  );
}

/* 22 — Praise rising as golden waves of light */
export function PraiseWaves() {
  return (
    <Stage motes={12} rays>
      <circle cx={120} cy={168} r={14} />
      <path d="M120 154 q -20 4 -20 30 l 40 0 q 0 -26 -20 -30" />
      <path d="M70 120 q 50 -40 100 0" />
      <path d="M58 96 q 62 -52 124 0" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M48 72 q 72 -64 144 0" style={{ stroke: "var(--accent-soft)", opacity: 0.6 }} />
      <Glow cx={120} cy={44} r={5} />
    </Stage>
  );
}

/* 23 — Psalm 150: everything that has breath praises */
export function SeatsFilling() {
  return (
    <Stage motes={12} rays>
      {[70, 120, 170].map((x, i) => (
        <g key={x} transform={`translate(${x} ${134 + (i % 2) * 10})`}>
          <circle cx={0} cy={-28} r={10} />
          <path d="M0 -18 q -16 7 -16 34 h32 q0 -27 -16 -34" />
          <path d="M-22 -34 q 22 -18 44 0" style={{ stroke: "var(--accent-soft)" }} />
        </g>
      ))}
      <path d="M54 82 q 66 -44 132 0" />
      <path d="M66 62 q 54 -34 108 0" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={120} cy={58} r={5} />
    </Stage>
  );
}

/* 24 — Acts 16: prison doors open as Paul and Silas sing */
export function ShadowsPushed() {
  return (
    <Stage motes={10} rays>
      <rect x={58} y={70} width={124} height={112} rx={8} style={washFill} />
      <rect x={58} y={70} width={124} height={112} rx={8} />
      {[84, 108, 132, 156].map((x) => (
        <path key={x} d={`M${x} 78 v96`} style={{ stroke: "var(--accent-soft)" }} />
      ))}
      <g transform="translate(92 146)">
        <circle cx={0} cy={-24} r={8} />
        <path d="M0 -14 q -12 5 -12 28 h24 q0 -23 -12 -28" />
      </g>
      <g transform="translate(146 146)">
        <circle cx={0} cy={-24} r={8} />
        <path d="M0 -14 q -12 5 -12 28 h24 q0 -23 -12 -28" />
      </g>
      <path d="M82 106 v -26 l20 -6 v26" />
      <ellipse cx={76} cy={106} rx={7} ry={5} style={{ fill: "currentColor", stroke: "none" }} />
      <path d="M70 198 q 50 -26 100 0" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={120} cy={70} r={5} />
    </Stage>
  );
}

/* 25 — A living sacrifice: a willing heart on the altar */
export function LivingSacrifice() {
  return (
    <Stage motes={10}>
      <path d="M72 154 h96 v18 h-96 z" style={washFill} />
      <path d="M72 154 h96 v18 h-96 z" />
      <line x1="84" y1="172" x2="84" y2="202" />
      <line x1="156" y1="172" x2="156" y2="202" />
      <RobedFigure x={92} y={198} scale={0.6} bowed />
      <path d="M136 86 c 0 -18 -28 -22 -28 2 c 0 18 28 32 28 48 c 0 -16 28 -30 28 -48 c 0 -24 -28 -20 -28 -2 z" style={washFill} />
      <path d="M136 86 c 0 -18 -28 -22 -28 2 c 0 18 28 32 28 48 c 0 -16 28 -30 28 -48 c 0 -24 -28 -20 -28 -2 z" />
      <path d="M110 138 q 24 -18 48 0" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={136} cy={112} r={5} />
    </Stage>
  );
}

/* 26 — Luke 19: the shepherd seeking what was lost */
export function ShepherdSeeking() {
  return (
    <Stage motes={9} rays>
      <Glow cx={186} cy={70} r={12} />
      <circle cx={92} cy={84} r={13} />
      <path d="M92 97 q -22 6 -22 46 l 44 0 q 0 -28 -10 -38" />
      <path d="M104 92 q 26 -8 40 6" />
      <path d="M76 100 q -10 44 6 96" />
      <g transform="translate(168 150)">
        <ellipse cx={0} cy={0} rx={16} ry={11} />
        <circle cx={-16} cy={-4} r={6} />
        <line x1="-8" y1="11" x2="-8" y2="20" />
        <line x1="8" y1="11" x2="8" y2="20" />
      </g>
      <path d="M54 198 q 60 -28 132 0" style={{ stroke: "var(--accent-soft)" }} />
    </Stage>
  );
}

/* 27 — A calendar opening with glowing available time */
export function CalendarAvailable() {
  return (
    <Stage motes={9}>
      <rect x={62} y={66} width="116" height="118" rx="8" style={washFill} />
      <rect x={62} y={66} width="116" height="118" rx="8" />
      <line x1="62" y1="96" x2="178" y2="96" />
      <line x1="88" y1="54" x2="88" y2="78" />
      <line x1="152" y1="54" x2="152" y2="78" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={84 + c * 24} cy={118 + r * 22} r={3} style={{ fill: "var(--accent-soft)", stroke: "none" }} />
        )),
      )}
      <Glow cx={132} cy={140} r={12} />
    </Stage>
  );
}

/* 28 — Luke 7: forgiven much, loving much */
export function HeartForgiven() {
  return (
    <Stage motes={12} rays>
      <circle cx={92} cy={86} r={13} />
      <path d="M92 99 q -24 8 -24 46 h48 q0 -38 -24 -46" />
      <path d="M112 134 q 30 20 58 0" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M156 90 c 0 -18 -28 -22 -28 2 c 0 18 28 32 28 48 c 0 -16 28 -30 28 -48 c 0 -24 -28 -20 -28 -2 z" style={washFill} />
      <path d="M156 90 c 0 -18 -28 -22 -28 2 c 0 18 28 32 28 48 c 0 -16 28 -30 28 -48 c 0 -24 -28 -20 -28 -2 z" />
      <path d="M82 84 q 10 14 20 0" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={156} cy={116} r={6} />
    </Stage>
  );
}

/* 29 — Peter on the water: a recognizable disciple scene */
export function PeterByWater() {
  return (
    <Stage motes={10} rays>
      <Glow cx={176} cy={54} r={10} />
      <g transform="translate(158 154)">
        <circle cx={0} cy={-54} r={11} />
        <path d="M0 -42 q -18 8 -20 50 h40 q-2 -42 -20 -50" style={washFill} />
        <path d="M0 -42 q -18 8 -20 50 h40 q-2 -42 -20 -50" />
        <path d="M-20 -18 q -24 12 -42 34" style={{ stroke: "var(--accent-soft)" }} />
      </g>
      <g transform="translate(84 164)">
        <circle cx={0} cy={-42} r={10} />
        <path d="M0 -32 q -16 7 -18 42 h36 q-2 -35 -18 -42" />
        <path d="M18 -12 q 24 -12 48 -26" style={{ stroke: "var(--accent-soft)" }} />
        <line x1="-8" y1="10" x2="-20" y2="30" />
        <line x1="8" y1="10" x2="22" y2="30" />
      </g>
      <Water y={178} />
      <path d="M44 132 q 30 -20 60 0" style={{ stroke: "var(--accent-soft)", opacity: 0.7 }} />
    </Stage>
  );
}

/* 30 — A steady flame of love kept alive */
export function LoveFlame() {
  return (
    <Stage motes={11} rays>
      <path d="M120 70 c 0 -18 -30 -22 -30 4 c 0 20 30 34 30 52 c 0 -18 30 -32 30 -52 c 0 -26 -30 -22 -30 -4 z" style={washFill} />
      <path d="M120 70 c 0 -18 -30 -22 -30 4 c 0 20 30 34 30 52 c 0 -18 30 -32 30 -52 c 0 -26 -30 -22 -30 -4 z" />
      <path d="M120 104 c 14 12 14 30 0 42 c -14 -12 -14 -30 0 -42 z" style={{ fill: "currentColor", stroke: "none" }} />
      <Glow cx={120} cy={126} r={5} />
    </Stage>
  );
}

/* 31 — Shepherd feeding the lambs */
export function ShepherdFeeding() {
  return (
    <Stage motes={9}>
      <RobedFigure x={78} y={182} scale={0.72} />
      <path d="M58 98 q -10 48 8 96" />
      <path d="M98 108 q 30 6 42 28" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={146} cy={130} r={8} />
      <g transform="translate(150 162)">
        <ellipse cx={0} cy={0} rx={15} ry={10} />
        <circle cx={-15} cy={-4} r={5} />
        <line x1="-6" y1="10" x2="-6" y2="20" />
        <line x1="8" y1="10" x2="8" y2="20" />
      </g>
      <g transform="translate(192 168)">
        <ellipse cx={0} cy={0} rx={12} ry={8} />
        <circle cx={-12} cy={-3} r={4} />
        <line x1="-5" y1="8" x2="-5" y2="17" />
        <line x1="6" y1="8" x2="6" y2="17" />
      </g>
      <SoftGround y={204} />
    </Stage>
  );
}

/* 32 — Matthew 28: disciples going to the nations */
export function GlowingBooks() {
  return (
    <Stage motes={11} rays>
      <circle cx={120} cy={118} r={58} style={washFill} />
      <circle cx={120} cy={118} r={58} />
      <path d="M68 118 h104 M120 60 q 28 58 0 116 M120 60 q -28 58 0 116" style={{ stroke: "var(--accent-soft)" }} />
      {[76, 102, 138, 166].map((x, i) => (
        <g key={x} transform={`translate(${x} ${186 + (i % 2) * 4})`}>
          <circle cx={0} cy={-18} r={7} />
          <path d="M0 -10 q -10 4 -10 22 h20 q0 -18 -10 -22" />
        </g>
      ))}
      <path d="M70 202 q 50 -24 100 0" />
      <Glow cx={120} cy={118} r={5} />
    </Stage>
  );
}

/* 33 — Seek, save, and seal on the shepherd's path */
export function SeekSaveSeal() {
  return (
    <Stage motes={9}>
      <path d="M70 196 q 10 -50 50 -60 q 40 -10 50 -60" style={{ stroke: "var(--accent-soft)", strokeWidth: 6, opacity: 0.5 }} />
      <path d="M70 196 q 10 -50 50 -60 q 40 -10 50 -60" />
      <circle cx={72} cy={184} r={6} style={{ fill: "currentColor", stroke: "none" }} />
      <circle cx={120} cy={136} r={6} style={{ fill: "currentColor", stroke: "none" }} />
      <Glow cx={170} cy={78} r={10} />
      <g transform="translate(170 92)">
        <ellipse cx={0} cy={0} rx={13} ry={9} />
        <circle cx={-13} cy={-3} r={5} />
      </g>
    </Stage>
  );
}

/* 34 — Matthew 3: wheat gathered while chaff is carried away */
export function WheatChaffWind() {
  return (
    <Stage motes={8}>
      <g>
        <path d="M84 196 v -70 M72 196 v -60 M96 196 v -60" />
        <path d="M84 126 q -10 -10 -16 -4 M84 126 q 10 -10 16 -4 M84 114 q -10 -10 -16 -4 M84 114 q 10 -10 16 -4 M84 102 q -10 -10 -16 -4 M84 102 q 10 -10 16 -4" />
      </g>
      <path d="M54 198 h62 v -28 h -62 z" style={washFill} />
      <path d="M54 198 h62 v -28 h -62 z" />
      <path d="M120 60 q 30 8 30 28 M120 80 q 30 8 30 28" style={{ stroke: "var(--accent-soft)" }} />
      {[
        [150, 70],
        [172, 90],
        [188, 64],
        [196, 110],
        [168, 130],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.5} style={{ fill: "var(--accent-soft)", stroke: "none", opacity: 0.7 }} />
      ))}
    </Stage>
  );
}

/* 35 — Hebrews 12: loving correction before the mirror */
export function MirrorCorrection() {
  return (
    <Stage motes={8}>
      <rect x={84} y={48} width="72" height="120" rx="36" style={washFill} />
      <rect x={84} y={48} width="72" height="120" rx="36" />
      <line x1="100" y1="174" x2="140" y2="174" />
      <line x1="120" y1="168" x2="120" y2="196" />
      <circle cx={120} cy={96} r={11} />
      <path d="M120 110 q -16 4 -16 28 l 32 0 q 0 -24 -16 -28" />
      <path d="M54 130 q 18 -26 40 -12" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M150 72 c 0 -10 -16 -12 -16 1 c 0 10 16 18 16 28 c 0 -10 16 -18 16 -28 c 0 -13 -16 -11 -16 -1 z" style={{ fill: "var(--accent-soft)", stroke: "none" }} />
    </Stage>
  );
}

/* 36 — Hebrews 12: a loving hand guides a child */
export function HandGuiding() {
  return (
    <Stage motes={9} rays>
      <Glow cx={178} cy={66} r={11} />
      <circle cx={128} cy={116} r={12} />
      <path d="M128 128 q -20 7 -20 38 h40 q0 -31 -20 -38" />
      <path d="M52 152 q 24 -2 38 -18 l 0 -16 q 8 -4 10 4 l 2 12 q 10 -2 12 6 q 8 0 6 10 q 4 6 -4 12 q -20 14 -52 8 z" style={washFill} />
      <path d="M52 152 q 24 -2 38 -18 l 0 -16 q 8 -4 10 4 l 2 12 q 10 -2 12 6 q 8 0 6 10 q 4 6 -4 12 q -20 14 -52 8 z" />
      <path d="M74 196 q 52 -26 104 0" style={{ stroke: "var(--accent-soft)" }} />
    </Stage>
  );
}

/* 37 — The word "Amen" rising to give glory */
export function AmenRising() {
  return (
    <Stage motes={14} rays haloScale={0.95}>
      <text x={120} y={132} textAnchor="middle" style={{ ...TEXT, fontSize: 46 }}>
        Amen
      </text>
      <RobedFigure x={72} y={204} scale={0.48} bowed opacity={0.65} />
      <RobedFigure x={168} y={204} scale={0.48} bowed opacity={0.65} />
      <path d="M120 96 v -28 M104 80 l 16 -16 16 16" style={{ stroke: "var(--accent-soft)" }} />
      <Glow cx={86} cy={70} r={3} soft />
      <Glow cx={154} cy={64} r={3} soft />
    </Stage>
  );
}

/* 38 — A relationship line connecting the worshipper to God */
export function RelationshipLine() {
  return (
    <Stage motes={10}>
      <Glow cx={120} cy={52} r={13} />
      <path d="M100 56 q 20 -20 40 0 q -20 20 -40 0" style={{ stroke: "var(--accent-soft)" }} />
      <path d="M120 70 C 108 96 132 124 120 150" style={{ stroke: "var(--accent-soft)" }} />
      <circle cx={120} cy={170} r={13} />
      <path d="M120 184 q -20 6 -20 26 l 40 0 q 0 -20 -20 -26" />
    </Stage>
  );
}

/* 39 — A crown of light above the word "Worthy" */
export function WorthyCrown() {
  return (
    <Stage motes={11} rays>
      <path d="M70 110 l 12 -40 22 26 16 -42 16 42 22 -26 12 40 z" style={washFill} />
      <path d="M70 110 l 12 -40 22 26 16 -42 16 42 22 -26 12 40 z" />
      <line x1="70" y1="124" x2="170" y2="124" />
      <Glow cx={104} cy={62} r={4} soft />
      <Glow cx={136} cy={62} r={4} soft />
      <Glow cx={120} cy={50} r={5} />
      <RobedFigure x={120} y={206} scale={0.48} bowed opacity={0.72} />
      <text x={120} y={176} textAnchor="middle" style={{ ...TEXT, fontSize: 30 }}>
        Worthy
      </text>
    </Stage>
  );
}

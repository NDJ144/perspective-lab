"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { AccentColor, VisualKey } from "@/data/slides";
import { accentVars } from "@/lib/accents";

function heroLabel(title: string) {
  if (title.includes("Preparation, Praise")) return "4 Practices";
  if (title.includes("Fundamental")) return "God First";
  if (title.includes("Foundation")) return "Faith Root";
  if (title.includes("Mannerism")) return "Prepared";
  if (title.includes("Rewards")) return "Offering";
  if (title.includes("Conditions")) return "Good Soil";
  if (title.includes("Spiritual Battles")) return "Stay Awake";
  if (title.includes("Leadership")) return "Shepherd";
  if (title.includes("Love")) return "Love Much";
  if (title.includes("Feeding")) return "Feed Sheep";
  if (title.includes("Meaning")) return "Worthy";
  return title.split(" ").slice(0, 2).join(" ");
}

export function BibleSceneHero({
  caption,
  accent,
  title,
  scenePrompt,
  active,
}: {
  visual: VisualKey;
  caption: string;
  accent: AccentColor;
  title: string;
  scenePrompt?: string;
  active: boolean;
}) {
  const displayTitle = heroLabel(title);

  return (
    <div
      className="bible-hero relative min-h-[34rem] w-full"
      data-scene-prompt={scenePrompt}
      style={accentVars(accent)}
    >
      <motion.div
        className="absolute inset-x-0 bottom-0 top-[5.5rem] overflow-hidden rounded-[2.3rem] border bg-white shadow-[0_34px_90px_-56px_rgba(37,34,44,0.78)]"
        style={{ borderColor: "rgba(255,255,255,0.78)" }}
        initial={false}
        animate={active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.58, y: 18, scale: 0.98 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/bible-scenes/prayer-temple-scene.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 44vw, 90vw"
          className="object-cover"
          style={{ filter: "brightness(1.1) saturate(0.9) contrast(0.96)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.22)_62%,rgba(255,255,255,0.52))]" />
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),inset_0_0_90px_rgba(255,255,255,0.22)]" />
      </motion.div>

      <motion.div
        className="absolute right-4 top-0 z-30 w-[72%] rounded-[2rem] bg-white/94 px-7 py-6 shadow-[0_32px_80px_-55px_rgba(37,34,44,0.72)] backdrop-blur"
        initial={false}
        animate={active ? { opacity: 1, x: 0 } : { opacity: 0.62, x: 24 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ink-faint">
          Generated Bible Photo
        </p>
        <h2 className="mt-3 max-w-[14rem] font-display text-[clamp(1.9rem,3.6vw,3.6rem)] uppercase leading-[0.82] tracking-[-0.05em] text-ink">
          {displayTitle}
        </h2>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
          {caption}
        </p>
      </motion.div>
    </div>
  );
}

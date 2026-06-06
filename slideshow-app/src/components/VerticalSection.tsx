"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BibleSceneHero } from "@/components/BibleSceneHero";
import { PinterestStage } from "@/components/PinterestStage";
import { VerseChip } from "@/components/VerseChip";
import { visualRegistry } from "@/components/visuals";
import type { Slide } from "@/data/slides";

interface Props {
  slide: Slide;
  activeVerse: string | null;
  sectionNumber: number;
  total: number;
  isActive: boolean;
  onSelectVerse: (verse: string) => void;
}

function TeachingLead({ text }: { text: string }) {
  return (
    <div className="teaching-lead relative overflow-hidden rounded-[1.8rem] px-5 py-5 sm:px-6">
      <div
        aria-hidden
        className="absolute right-5 top-5 h-16 w-16 rounded-full blur-2xl"
        style={{ background: "var(--accent-glow)" }}
      />
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
        Main Point:
      </p>
      <p className="mt-2 text-lg font-medium leading-snug text-ink sm:text-xl">
        {text}
      </p>
    </div>
  );
}

function TeachingCard({ text, index, active }: { text: string; index: number; active: boolean }) {
  const reduce = useReducedMotion();

  return (
    <motion.li
      className="teaching-step group relative grid grid-cols-[2.9rem_minmax(0,1fr)] gap-3"
      initial={false}
      animate={
        active
          ? { opacity: 1, x: 0, filter: "blur(0px)" }
          : reduce
            ? { opacity: 0.45 }
            : { opacity: 0.32, x: -18, filter: "blur(4px)" }
      }
      whileHover={reduce ? undefined : { x: 4 }}
      transition={{
        duration: reduce ? 0.12 : 0.46,
        delay: active && !reduce ? index * 0.045 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="relative flex justify-center">
        <span
          aria-hidden
          className="absolute bottom-[-1.05rem] top-[2.8rem] w-px bg-[linear-gradient(to_bottom,var(--accent-line),transparent)]"
        />
        <span className="teaching-step-number relative z-10 grid h-10 w-10 place-items-center rounded-2xl font-display text-lg tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="teaching-step-panel relative overflow-hidden rounded-[1.45rem] px-4 py-3.5 sm:px-5">
        <p className="text-[0.98rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
          {text}
        </p>
      </div>
    </motion.li>
  );
}

function ScriptureDock({
  verses,
  activeVerse,
  onSelectVerse,
  compact = false,
}: {
  verses: string[];
  activeVerse: string | null;
  onSelectVerse: (verse: string) => void;
  compact?: boolean;
}) {
  if (verses.length === 0) {
    return null;
  }

  return (
    <div className={`mb-4 ${compact ? "mt-3" : "mt-4"}`}>
      {!compact && (
        <p className="mb-2 text-center text-[0.62rem] font-semibold uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
          Tap A Verse
        </p>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {verses.map((verse) => (
          <VerseChip
            key={verse}
            label={verse}
            active={activeVerse === verse}
            onClick={() => onSelectVerse(verse)}
          />
        ))}
      </div>
    </div>
  );
}

function CompactReflection({ text }: { text: string }) {
  return (
    <div
      className="rounded-2xl border bg-white/72 px-3.5 py-3"
      style={{ borderColor: "var(--accent-line)" }}
    >
      <p
        className="text-[0.62rem] font-semibold uppercase tracking-[0.22em]"
        style={{ color: "var(--accent)" }}
      >
        Look Inside
      </p>
      <p className="mt-1 font-display text-base italic leading-snug text-ink sm:text-lg">
        {text}
      </p>
    </div>
  );
}

function PrayerPictureCard({ active }: { active: boolean }) {
  const Scene = visualRegistry.kneelingLight;

  return (
    <motion.div
      className="teaching-lead relative mt-5 min-h-[23rem] overflow-hidden rounded-[2rem]"
      initial={false}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0.6, y: 18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ color: "var(--accent)" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.96),rgba(255,255,255,0.48)_48%,transparent_76%)]" />
      <div className="absolute inset-[-8%]">
        <Scene />
      </div>
      <div className="absolute bottom-5 left-5 right-5 rounded-[1.4rem] bg-white/80 px-5 py-4 shadow-[0_18px_60px_-45px_rgba(37,34,44,0.7)] backdrop-blur">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
          Opening Prayer
        </p>
        <p className="mt-1 font-display text-xl italic text-ink">
          Kneel before God in prayer.
        </p>
      </div>
    </motion.div>
  );
}

function AnimatedTitle({ title, active }: { title: string; active: boolean }) {
  const reduce = useReducedMotion();
  const words = title.split(" ");

  return (
    <h1 className="max-w-5xl font-display text-[clamp(3rem,6.5vw,6rem)] leading-[0.9] tracking-[-0.08em] text-ink">
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="mr-[0.18em] inline-block"
          initial={false}
          animate={
            active
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : reduce
                ? { opacity: 0.3 }
                : { opacity: 0.22, y: 18, filter: "blur(6px)" }
          }
          transition={{ duration: reduce ? 0.12 : 0.55, delay: reduce ? 0 : i * 0.045, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

export function VerticalSection({
  slide,
  activeVerse,
  sectionNumber,
  total,
  isActive,
  onSelectVerse,
}: Props) {
  const resolved = activeVerse && slide.verseVisuals[activeVerse]
    ? slide.verseVisuals[activeVerse]
    : { visual: slide.defaultVisual, caption: slide.defaultCaption };
  const [leadPoint, ...supportingPoints] = slide.points;
  const eyebrow =
    slide.kind === "cover"
      ? "Opening Reflection"
      : slide.kind === "closing"
        ? "Closing"
        : `Section ${sectionNumber - 1}`;

  return (
    <PinterestStage accent={slide.accentColor} sectionNumber={sectionNumber} total={total}>
      <div className="pinterest-layout relative z-10 grid min-h-[inherit] items-center gap-7 px-5 py-14 sm:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(32rem,1.05fr)] lg:px-20 lg:py-14 xl:grid-cols-[minmax(0,0.9fr)_minmax(38rem,1.1fr)]">
        <motion.div
          initial={false}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.58, y: 18 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pinterest-copy-column"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
            {eyebrow}
          </p>
          <AnimatedTitle title={slide.title} active={isActive} />
          <ScriptureDock verses={slide.verses} activeVerse={activeVerse} onSelectVerse={onSelectVerse} compact />

          {slide.kind === "cover" ? (
            <PrayerPictureCard active={isActive} />
          ) : (
            <div className="mt-5 space-y-4">
              {leadPoint && <TeachingLead text={leadPoint} />}

              {supportingPoints.length > 0 && (
                <div className="section-scroll max-h-[28dvh] overflow-y-auto pr-1.5 lg:max-h-[30dvh] xl:max-h-[34dvh]">
                  <ul className="space-y-2.5">
                    {supportingPoints.map((point, i) => (
                      <TeachingCard key={point} text={point} index={i} active={isActive} />
                    ))}
                  </ul>
                </div>
              )}

              <CompactReflection text={slide.reflection} />
            </div>
          )}
        </motion.div>

        <motion.div
          className="hidden lg:block"
          initial={false}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 22 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <BibleSceneHero
            visual={resolved.visual}
            caption={resolved.caption}
            accent={slide.accentColor}
            title={slide.title}
            scenePrompt={slide.heroPrompt}
            active={isActive}
          />
        </motion.div>
      </div>
    </PinterestStage>
  );
}

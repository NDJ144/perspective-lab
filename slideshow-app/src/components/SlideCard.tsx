"use client";

import { AnimatedVisualPanel } from "@/components/AnimatedVisualPanel";
import { ReflectionPrompt } from "@/components/ReflectionPrompt";
import { VerseChip } from "@/components/VerseChip";
import { visualRegistry } from "@/components/visuals";
import type { Slide, VisualKey } from "@/data/slides";
import { accentVars } from "@/lib/accents";

interface Props {
  slide: Slide;
  activeVerse: string | null;
  onSelectVerse: (verse: string) => void;
}

function resolveVisual(slide: Slide, activeVerse: string | null) {
  if (activeVerse && slide.verseVisuals[activeVerse]) {
    return slide.verseVisuals[activeVerse];
  }
  return { visual: slide.defaultVisual, caption: slide.defaultCaption };
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden
        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent-glow)" }}
      />
      <span className="text-[0.98rem] leading-relaxed text-ink-soft sm:text-[1.02rem]">
        {text}
      </span>
    </li>
  );
}

/** A bare scene (no caption chrome), used inside the hero layout. */
function BareScene({ visual, accent }: { visual: VisualKey; accent: Slide["accentColor"] }) {
  const Scene = visualRegistry[visual];
  return (
    <div className="relative h-full w-full" style={{ ...accentVars(accent), color: "var(--accent)" }}>
      <Scene />
    </div>
  );
}

/** Centered hero layout for the cover and closing slides. */
function HeroCard({
  slide,
  resolved,
}: {
  slide: Slide;
  resolved: { visual: VisualKey; caption: string };
}) {
  return (
    <div
      className="glass mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center gap-6 rounded-[32px] px-6 py-8 text-center sm:px-12"
      style={accentVars(slide.accentColor)}
    >
      <div className="h-44 w-44 sm:h-56 sm:w-56">
        <BareScene visual={resolved.visual} accent={slide.accentColor} />
      </div>
      <div>
        <h1 className="font-display text-4xl leading-tight text-ink sm:text-6xl">
          {slide.title}
        </h1>
        <div className="mx-auto mt-4 max-w-xl space-y-1.5">
          {slide.points.map((p) => (
            <p key={p} className="text-base text-ink-soft sm:text-lg">
              {p}
            </p>
          ))}
        </div>
      </div>
      <p className="font-display text-xl italic sm:text-2xl" style={{ color: "var(--accent)" }}>
        {slide.reflection}
      </p>
    </div>
  );
}

export function SlideCard({ slide, activeVerse, onSelectVerse }: Props) {
  const resolved = resolveVisual(slide, activeVerse);

  if (slide.kind !== "content") {
    return <HeroCard slide={slide} resolved={resolved} />;
  }

  return (
    <div
      className="grid h-full w-full gap-5 lg:grid-cols-[1.04fr_0.96fr]"
      style={accentVars(slide.accentColor)}
    >
      <div className="glass flex min-h-0 flex-col rounded-[28px] p-6 sm:p-8 lg:overflow-hidden">
        <h2 className="font-display text-3xl leading-[1.1] text-ink sm:text-[2.6rem]">
          {slide.title}
        </h2>

        <div className="text-scroll mt-5 pr-3 lg:min-h-0 lg:flex-1">
          <ul className="space-y-2.5">
            {slide.points.map((point) => (
              <Bullet key={point} text={point} />
            ))}
          </ul>

          {slide.verses.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-faint">
                Tap a verse
              </p>
              <div className="flex flex-wrap gap-2">
                {slide.verses.map((verse) => (
                  <VerseChip
                    key={verse}
                    label={verse}
                    active={activeVerse === verse}
                    onClick={() => onSelectVerse(verse)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <ReflectionPrompt text={slide.reflection} />
          </div>
        </div>
      </div>

      <div className="min-h-[300px] lg:min-h-0">
        <AnimatedVisualPanel
          visual={resolved.visual}
          caption={resolved.caption}
          accent={slide.accentColor}
        />
      </div>
    </div>
  );
}

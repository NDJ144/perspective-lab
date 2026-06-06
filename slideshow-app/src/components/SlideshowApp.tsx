"use client";

import { AnimatePresence, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { VerticalProgressRail } from "@/components/VerticalProgressRail";
import { VerticalSection } from "@/components/VerticalSection";
import { VerseModal } from "@/components/VerseModal";
import { slides } from "@/data/slides";
import { getPassage } from "@/data/verses";
import { accentVars } from "@/lib/accents";

export function SlideshowApp() {
  const total = slides.length;
  const reduce = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [index, setIndex] = useState(0);
  const [activeVerse, setActiveVerse] = useState<string | null>(null);
  const [openVerse, setOpenVerse] = useState<string | null>(null);
  const [trackedIndex, setTrackedIndex] = useState(0);

  // Reset the selected verse + close any open popup when the slide changes, so
  // each slide opens on its peaceful default visual. Adjusting state during
  // render (instead of in an effect) is the React-recommended pattern.
  if (trackedIndex !== index) {
    setTrackedIndex(index);
    setActiveVerse(null);
    setOpenVerse(null);
  }

  const slide = slides[index];

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(next, 0), total - 1);
      setIndex(clamped);
      sectionRefs.current[clamped]?.scrollIntoView({
        block: "start",
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [reduce, total],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Keep a stable global key listener but always read the latest popup state.
  const openVerseRef = useRef(openVerse);
  useEffect(() => {
    openVerseRef.current = openVerse;
  }, [openVerse]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // While the verse popup is open, let it own the keyboard (Esc to close);
      // don't flip slides behind it.
      if (openVerseRef.current) return;

      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (isTyping) return;

      switch (event.key) {
        case "ArrowDown":
        case "PageDown":
        case " ":
          event.preventDefault();
          next();
          break;
        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          prev();
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          break;
        case "End":
          event.preventDefault();
          goTo(total - 1);
          break;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, prev, total]);

  useEffect(() => {
    const root = viewportRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const nextIndex = Number((visible.target as HTMLElement).dataset.index);
        if (Number.isFinite(nextIndex)) {
          setIndex(nextIndex);
        }
      },
      { root, threshold: [0.48, 0.6, 0.72] },
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main
      className="relative h-dvh overflow-hidden"
      style={accentVars(slide.accentColor)}
    >
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.72), transparent 34%), radial-gradient(circle at 18% 86%, rgba(255,255,255,0.34), transparent 28%), linear-gradient(135deg, #b8e7e2 0%, #9ed5cf 48%, #83b9b3 100%)",
        }}
      />

      <VerticalProgressRail current={index} total={total} accent={slide.accentColor} onJump={goTo} />

      <div
        ref={viewportRef}
        className="vertical-scroll relative h-full snap-y snap-mandatory overflow-y-auto scroll-smooth px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-6"
      >
        {slides.map((section, i) => (
          <section
            key={section.id}
            ref={(node) => {
              sectionRefs.current[i] = node;
            }}
            data-index={i}
            className="flex min-h-dvh snap-start snap-always items-center py-2"
            aria-label={`${i + 1}. ${section.title}`}
          >
            <VerticalSection
              slide={section}
              activeVerse={i === index ? activeVerse : null}
              sectionNumber={i + 1}
              total={total}
              isActive={i === index}
              onSelectVerse={(verse) => {
                // Swap the right-panel visual AND pop up the full verse text.
                setActiveVerse(verse);
                setOpenVerse(verse);
              }}
            />
          </section>
        ))}
      </div>

      <AnimatePresence>
        {openVerse && (
          <VerseModal
            key={openVerse}
            reference={openVerse}
            passage={getPassage(openVerse)}
            accent={slide.accentColor}
            onClose={() => setOpenVerse(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

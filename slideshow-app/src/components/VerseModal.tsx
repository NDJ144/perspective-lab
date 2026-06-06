"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useId, useRef } from "react";
import type { AccentColor } from "@/data/slides";
import type { VersePassage } from "@/data/verses";
import { accentVars } from "@/lib/accents";

interface Props {
  reference: string;
  passage?: VersePassage;
  accent: AccentColor;
  onClose: () => void;
}

function BookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 6.5C10.5 5.2 8.3 4.6 5.5 4.6c-.6 0-1 .4-1 1v12c0 .6.4 1 1 1 2.8 0 5 .6 6.5 1.9" />
      <path d="M12 6.5c1.5-1.3 3.7-1.9 6.5-1.9.6 0 1 .4 1 1v12c0 .6-.4 1-1 1-2.8 0-5 .6-6.5 1.9" />
      <path d="M12 6.5v14" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

/**
 * A small popup window that shows the full scripture text of a clicked verse,
 * so a group can read it together. Closes on Esc, backdrop click, or Close.
 */
export function VerseModal({ reference, passage, accent, onClose }: Props) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const bodyId = useId();

  // Focus management, Esc-to-close, a focus trap, and background scroll lock.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    // Move focus into the dialog so screen readers announce the passage.
    dialogRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      body.style.overflow = prevOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  const backdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: reduce ? 0.12 : 0.24, ease: "easeOut" } },
    exit: { opacity: 0, transition: { duration: reduce ? 0.12 : 0.2, ease: "easeIn" } },
  };

  const panelVariants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: reduce ? 0.12 : 0.34, ease: [0.22, 1, 0.36, 1] },
    },
    exit: reduce
      ? { opacity: 0 }
      : { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.2, ease: "easeIn" } },
  };

  const multi = (passage?.lines.length ?? 0) > 1;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      style={{
        ...accentVars(accent),
        background: "rgba(255, 255, 255, 0.64)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={bodyId}
        tabIndex={-1}
        variants={panelVariants}
        className="glass relative w-full max-w-lg overflow-hidden rounded-[28px] p-6 outline-none sm:p-8"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1"
          style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
        />

        <div className="flex items-start justify-between gap-4">
          <span
            className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "var(--accent)" }}
          >
            <BookIcon />
            Scripture
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scripture"
            className="focus-ring -mr-1 -mt-1 grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:text-ink"
            style={{ background: "var(--card-strong)" }}
          >
            <CloseIcon />
          </button>
        </div>

        <h2
          id={headingId}
          className="mt-3 font-display text-2xl leading-tight text-ink sm:text-3xl"
        >
          {reference}
        </h2>

        <div
          id={bodyId}
          tabIndex={0}
          className="verse-scroll mt-4 max-h-[52vh] overflow-y-auto pr-1 outline-none"
        >
          {passage ? (
            <p className="font-display text-lg leading-relaxed text-ink sm:text-xl">
              {passage.lines.map((line, i) => (
                <span key={line.num}>
                  {multi && (
                    <sup
                      className="mr-0.5 text-[0.6em] font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {line.num}
                    </sup>
                  )}
                  {line.text}
                  {i < passage.lines.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          ) : (
            <p className="font-display text-lg italic leading-relaxed text-ink-soft">
              Open your Bible to {reference} and read it together.
            </p>
          )}
        </div>

        <div
          className="mt-5 flex items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: "var(--card-border)" }}
        >
          <p className="text-xs text-ink-faint">
            {`${passage?.translation ?? "World English Bible"} \u00b7 Public Domain`}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
              background: "var(--accent-wash)",
            }}
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

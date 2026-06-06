# The Heart of Worship — Interactive Slideshow

A calm, matte-white, interactive reflection on worship, preparation, and love for
God. Built with **Next.js (App Router) + React + TypeScript + Tailwind CSS v4 +
Framer Motion**.

Each slide has a large title, teaching points, clickable scripture chips, an
animated symbolic visual that changes per verse, a "Look Inside" personal
reflection, soft light accents, and smooth transitions. It is keyboard- and
touch-friendly and respects `prefers-reduced-motion`.

## Run

```bash
npm install
npm run dev
```

Then open the printed URL (http://localhost:3000, or the next free port such as
3001). Navigate with the on-screen buttons, the bottom dots, or the keyboard:

- `→` / `Space` / `PageDown` — next slide
- `←` / `PageUp` — previous slide
- `Home` / `End` — first / last slide

Click a scripture chip to pop up the full verse text (so a group can read it
together) and to reveal its matching animated scene behind the popup. Close the
popup with `Esc`, the dimmed backdrop, or the Close button — the matching scene
stays on screen.

## Editing the content

All content lives in one file: [`src/data/slides.ts`](src/data/slides.ts). Each
slide is a plain object:

```ts
{
  id: "1",
  kind: "content",            // "cover" | "content" | "closing"
  title: "The Foundation of Faith",
  points: ["...", "..."],     // bullet lines (left column)
  verses: ["Luke 18:9–10"],   // chip labels
  defaultVisual: "vineBranches",
  defaultCaption: "Christ is the vine; we are branches...",
  verseVisuals: {
    "Luke 18:9–10": { visual: "kneelingLight", caption: "..." },
  },
  reflection: "How small am I before God...?",
  accentColor: "blue",        // "gold" | "blue" | "lavender"
}
```

- `accentColor` tints the whole UI for that slide (chips, glow, particles, dots,
  progress, and the scene).
- Every `defaultVisual` / `verseVisuals[*].visual` must be a `VisualKey` that
  exists in the visual registry.

## Scripture text (the verse popup)

The full text shown when a chip is clicked lives in
[`src/data/verses.ts`](src/data/verses.ts), keyed by the exact chip label. The
text is the public-domain **World English Bible (WEB)**, bundled so the deck
works offline during a service. To add a verse, add an entry whose key matches
the chip label in `slides.ts` (including the en-dash in ranges). If a chip has
no entry, the popup shows a gentle "Open your Bible to …" fallback.

## Adding or changing a visual scene

1. Add a scene component in
   [`src/components/visuals/scenes.tsx`](src/components/visuals/scenes.tsx). The
   easiest path is to wrap symbolic SVG line-art in the shared `Stage` primitive
   (it provides the glow, drifting particles, optional light rays, and the
   self-drawing animation). Use `currentColor` and `var(--accent-soft)` so the
   scene picks up the slide's accent automatically.
2. Add the key to the `VisualKey` union in
   [`src/data/slides.ts`](src/data/slides.ts).
3. Register it in
   [`src/components/visuals/index.tsx`](src/components/visuals/index.tsx). The
   `Record<VisualKey, ...>` type makes the build fail until every key is mapped,
   so you cannot forget one.

## Project structure

```
src/
  app/
    layout.tsx            # fonts (Fraunces + Inter), metadata
    page.tsx              # renders <SlideshowApp />
    globals.css           # matte-white design tokens, accents, keyframes
  components/
    SlideshowApp.tsx      # state, keyboard nav, slide transitions
    SlideCard.tsx         # two-column content layout + hero (cover/closing)
    VerseChip.tsx
    VerseModal.tsx        # the scripture popup window
    AnimatedVisualPanel.tsx
    ProgressBar.tsx
    ReflectionPrompt.tsx  # the "Look Inside" prompt
    SlideNavigation.tsx
    LightAccentBackground.tsx
    visuals/
      primitives.tsx      # Stage, Halo, Motes, Rays, Glow
      scenes.tsx          # ~40 symbolic scenes
      index.tsx           # VisualKey -> scene registry
  data/
    slides.ts             # all slide content (edit here)
    verses.ts             # full scripture text for the popup (WEB, public domain)
  lib/
    accents.ts            # accent palettes -> CSS variables
```

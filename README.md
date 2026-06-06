# Obstacles or Opportunities?

**Seeing With Human Eyes vs Seeing With God's Perspective**

An interactive Bible teaching website. Each of seven scenes pairs a **Human View**
(the obstacle: fear, danger, impossibility) with a **God's View** (the opportunity:
deliverance, purpose, a hidden path). Drag the slider on each image to move from one
to the other.

Built with **plain HTML, CSS, and JavaScript** — no framework, no build step.

> **Perspective Lab** is a small collection of standalone interactive teachings.
> Alongside this one it includes **[The Heart of Worship](worship.html)** (an
> interactive teaching deck) and **[Beyond Our World](dimensions.html)** (a
> dimensional visualization). *Obstacles* and *Beyond Our World* share a cinematic
> navy/gold theme; *The Heart of Worship* uses a clean, matte-white minimal theme.

## Run it

It's a static site, so either:

```bash
# Option A — simplest: open the file
open index.html

# Option B — local server (recommended, avoids any file:// quirks)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## The Heart of Worship (`worship.html`)

A full-screen, projector-ready **interactive teaching deck** on coming before God.
It moves through 16 slides — a 10-part message on worship (Foundation → Identity →
Preparation → Fire → Rewards → Conditions → Battle → Praise → Leadership → Love),
then a "Shepherd's Heart" section (Feeding & Discipline, Wheat & Chaff, and the
meaning of worship: **Wor**thy + relation**ship**). Every script point appears as a
reveal, and each slide carries its own hand-built visualization (a cosmic
how-small-are-we scale, the widow's-offering balance, a seed that only grows in a
warm nest, a heaven/hell inversion, a praise-volume meter, a winnowing of wheat and
chaff, and more).

The deck uses a **clean, matte-white minimal theme**. Each of the 16 slides also has
its own soft, atmospheric image (light/airy, cream-toned, AI-generated) washed behind
a near-white scrim so the imagery sets the mood while the dark text stays readable.
The images live in `assets/slides/` (`00-cover.jpg` … `15-recap.jpg`) and are wired
per slide via an inline `--img` CSS variable; swap any file (keep the name) to restyle
a slide.

**Presenting it**

- **Advance:** `→` / `Space` / click an empty area &nbsp;·&nbsp; **Back:** `←`
- **Reveal points one at a time** with `→`; the deck moves to the next slide once a
  slide's points are all shown.
- **Overview / jump:** press `M` (or the ☷ button). **Fullscreen:** press `F`.
- **Home / End** jump to the first / last slide. Deep-link any slide via its hash
  (e.g. `worship.html#s5`). On touch devices, **swipe** left/right.
- Fully keyboard-accessible and honors `prefers-reduced-motion`.

Edit the copy directly in `worship.html`; theme tokens live at the top of
`worship.css`; the slide engine and visualizations are in `worship.js`.

## Project structure

```
.
├── index.html        # "Obstacles or Opportunities?" — 7 compare-slider scenes
├── style.css         # cinematic navy/gold/sand theme + slider + responsive
├── script.js         # compare slider, mobile nav, active link, scroll reveal
├── worship.html      # "The Heart of Worship" — interactive teaching deck
├── worship.css       # matte-white minimal theme + slide/fragment transitions + viz
├── worship.js        # slide engine (nav, fragments, overview) + visualizations
├── dimensions.html   # "Beyond Our World" — dimensional visualization
├── dimensions.css    # dimensions theme
├── dimensions.js     # three.js dimensional scene
├── assets/           # 14 scene images (red-sea-human.jpg ... joseph-god.jpg)
│   └── slides/       # 16 worship-deck slide images (00-cover.jpg ... 15-recap.jpg)
└── tools/
    ├── generate-images.sh    # generate the 14 real images via Higgsfield
    └── make_placeholders.py  # regenerate the placeholder images
```

## The seven scenes

In presentation order:

1. The Red Sea — Exodus 14
2. Jericho's Walls — Joshua 6
3. David & Goliath — 1 Samuel 17
4. Gideon's 300 — Judges 7
5. Crossing the Jordan — Joshua 3
6. Noah and the Flood — Genesis 6–8
7. Joseph in Prison — Genesis 39–41

## Images

Each scene needs two images in `assets/`: `<scene>-human.jpg` and `<scene>-god.jpg`.

Current state:

- **Real:** `flood-god` (AI-generated), `red-sea-human` and `red-sea-god` (reused).
- **Placeholders:** the remaining 11 panels are elegant stand-ins (cool = Human,
  warm gold = God) so the sliders are fully usable now.

### Generate the real images later

On a Higgsfield account with credits:

```bash
# all 14 (overwrites placeholders; the site picks them up by filename)
./tools/generate-images.sh

# or just one panel
./tools/generate-images.sh jericho-god
```

Each image is 16:9 so Human/God pairs line up under the slider wipe. **Cost note:**
on the free plan one 2k image is ~7 credits (~98 for all 14), so top up or use a
paid plan before a full run. If a battlefield/army prompt gets content-filtered,
soften the wording and rerun that one panel.

You can also just drop your own images into `assets/` using the same filenames.

## How to lead the activity

1. Show only the **Human View** (drag the handle fully right). Ask: *"What do you see?"*
2. Let people answer: *"Danger, fear, no way out, defeat."*
3. Slowly drag the handle left to reveal **God's View**. Ask: *"What did God see that
   they could not see yet?"*
4. Close each scene: *"From man's view, this was an obstacle. From God's view, this
   was an opportunity."*

> Humans see what is blocking them. God sees what He is building through them.

## Customizing

- **Copy:** edit the text directly in `index.html`.
- **Theme:** colors and fonts are CSS variables at the top of `style.css` (`:root`).
- **Slider start position:** set `data-start="55"` (0–100) on any `.compare` element.

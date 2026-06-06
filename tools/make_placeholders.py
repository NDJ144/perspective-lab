#!/usr/bin/env python3
"""
Generate elegant cinematic placeholder images for the compare sliders.

These are stand-ins until the real AI images are generated (see
tools/generate-images.sh). Human-view panels are cool and desaturated
(the "obstacle" mood); God-view panels carry a warm golden glow (the
"opportunity" mood). Real images saved over the same filenames will
replace these automatically.
"""

import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
ASSETS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")

FONT_TITLE = "/System/Library/Fonts/Supplemental/Georgia.ttf"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"

# Presentation order -> (number, title, reference)
SCENES = [
    ("red-sea", "01", "The Red Sea", "EXODUS 14"),
    ("jericho", "02", "Jericho's Walls", "JOSHUA 6"),
    ("david", "03", "David & Goliath", "1 SAMUEL 17"),
    ("gideon", "04", "Gideon's 300", "JUDGES 7"),
    ("jordan", "05", "Crossing the Jordan", "JOSHUA 3"),
    ("flood", "06", "Noah and the Flood", "GENESIS 6-8"),
    ("joseph", "07", "Joseph in Prison", "GENESIS 39-41"),
]

# Real images we already have -> skip (don't overwrite with a placeholder).
KEEP = {"flood-god", "red-sea-human", "red-sea-god"}


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def lerp(c1, c2, t):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))


def vertical_gradient(top, bottom):
    grad = Image.new("RGB", (1, H))
    for y in range(H):
        grad.putpixel((0, y), lerp(top, bottom, y / (H - 1)))
    return grad.resize((W, H))


def vignette(base, strength=1.0):
    vig = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(vig)
    d.ellipse([-W * 0.22, -H * 0.22, W * 1.22, H * 1.22], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(200))
    if strength < 1.0:
        vig = vig.point(lambda v: int(255 - (255 - v) * strength))
    dark = Image.new("RGB", (W, H), (0, 0, 0))
    return Image.composite(base, dark, vig)


def spaced(text):
    return " ".join(list(text))


def draw_centered(draw, cx, y, text, fnt, fill):
    bbox = draw.textbbox((0, 0), text, font=fnt)
    w = bbox[2] - bbox[0]
    h = bbox[3] - bbox[1]
    draw.text((cx - w / 2, y - h / 2 - bbox[1]), text, font=fnt, fill=fill)
    return h


def make(kind, number, title, ref):
    is_god = kind == "god"

    if is_god:
        base = vertical_gradient((14, 20, 40), (8, 11, 22))
        # warm golden glow, upper-center
        glow = Image.new("L", (W, H), 0)
        gd = ImageDraw.Draw(glow)
        cx, cy, rx, ry = W * 0.5, H * 0.40, W * 0.52, H * 0.58
        gd.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=160)
        glow = glow.filter(ImageFilter.GaussianBlur(130))
        gold = Image.new("RGB", (W, H), (232, 201, 122))
        base = Image.composite(gold, base, glow)
        base = vignette(base, 0.85)
        tag_text, tag_col = "GOD'S VIEW", (244, 224, 168)
        title_col = (247, 240, 224)
        ref_col = (216, 197, 150)
        border_col = (232, 201, 122)
        num_col = (84, 70, 38)
    else:
        base = vertical_gradient((20, 26, 42), (9, 12, 22))
        # faint cool light, low
        glow = Image.new("L", (W, H), 0)
        gd = ImageDraw.Draw(glow)
        cx, cy, rx, ry = W * 0.5, H * 0.62, W * 0.5, H * 0.5
        gd.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=70)
        glow = glow.filter(ImageFilter.GaussianBlur(150))
        cool = Image.new("RGB", (W, H), (120, 134, 162))
        base = Image.composite(cool, base, glow)
        base = vignette(base, 1.0)
        tag_text, tag_col = "HUMAN VIEW", (175, 184, 201)
        title_col = (210, 216, 228)
        ref_col = (150, 160, 180)
        border_col = (92, 104, 126)
        num_col = (34, 42, 60)

    img = base.convert("RGB")
    draw = ImageDraw.Draw(img)

    # thin inset border
    m = 30
    draw.rectangle([m, m, W - m, H - m], outline=border_col, width=2)

    # large faint scene number watermark, lower-right
    num_font = font(FONT_BOLD, 230)
    nb = draw.textbbox((0, 0), number, font=num_font)
    draw.text((W - m - (nb[2] - nb[0]) - 30, H - m - (nb[3] - nb[1]) - 70),
              number, font=num_font, fill=num_col)
    # tag
    tag_font = font(FONT_TITLE, 26)
    draw_centered(draw, W / 2, H * 0.34, spaced(tag_text), tag_font, tag_col)
    # title
    title_font = font(FONT_BOLD, 86)
    draw_centered(draw, W / 2, H * 0.48, title, title_font, title_col)
    # reference
    ref_font = font(FONT_TITLE, 28)
    draw_centered(draw, W / 2, H * 0.59, spaced(ref), ref_font, ref_col)
    # bottom note
    note_font = font(FONT_TITLE, 20)
    draw_centered(draw, W / 2, H - 64, "placeholder  \u00b7  real image pending",
                  note_font, (130, 138, 152))

    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    made = 0
    for key, number, title, ref in SCENES:
        for kind in ("human", "god"):
            name = f"{key}-{kind}"
            if name in KEEP:
                continue
            img = make(kind, number, title, ref)
            out = os.path.join(ASSETS, f"{name}.jpg")
            img.save(out, "JPEG", quality=88)
            made += 1
            print("wrote", out)
    print(f"done: {made} placeholders")


if __name__ == "__main__":
    main()

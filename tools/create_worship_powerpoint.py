#!/usr/bin/env python3
"""
Create a picture-led PowerPoint for the Heart of Worship teaching.

The script generates soft, symbolic 16:9 category images and uses them both in
the PowerPoint and in assets/slides/ so the existing interactive HTML deck also
has its expected imagery.
"""

from __future__ import annotations

import math
import os
import random
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFilter, ImageFont
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_AUTO_SHAPE_TYPE
from pptx.enum.text import PP_ALIGN
from pptx.oxml.xmlchemy import OxmlElement
from pptx.util import Inches, Pt


ROOT = Path(__file__).resolve().parents[1]
SLIDE_ASSETS = ROOT / "assets" / "slides"
OUTPUT = ROOT / "Heart_of_Worship_Animated_Flowing.pptx"

W, H = 1920, 1080

FONT_SERIF = "/System/Library/Fonts/Supplemental/Georgia.ttf"
FONT_SERIF_BOLD = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
FONT_DISPLAY = "/System/Library/Fonts/Supplemental/Didot.ttc"

PAPER = RGBColor(246, 244, 239)
INK = RGBColor(38, 33, 28)
INK_SOFT = RGBColor(86, 78, 69)
GOLD = RGBColor(150, 103, 29)
GOLD_LIGHT = RGBColor(232, 196, 112)
ROSE = RGBColor(184, 69, 106)
GREEN = RGBColor(79, 138, 64)
COOL = RGBColor(79, 127, 176)


def font(path: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def lerp(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def vertical_gradient(top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    grad = Image.new("RGB", (1, H))
    for y in range(H):
        grad.putpixel((0, y), lerp(top, bottom, y / (H - 1)))
    return grad.resize((W, H))


def glow_layer(
    size: tuple[int, int],
    color: tuple[int, int, int],
    center: tuple[float, float],
    radius: tuple[float, float],
    alpha: int,
    blur: int,
) -> Image.Image:
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    mask = Image.new("L", size, 0)
    d = ImageDraw.Draw(mask)
    cx, cy = center
    rx, ry = radius
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=alpha)
    mask = mask.filter(ImageFilter.GaussianBlur(blur))
    layer.paste((*color, 255), (0, 0), mask)
    return layer


def draw_center(draw: ImageDraw.ImageDraw, xy: tuple[float, float], text: str, fnt, fill, anchor="mm") -> None:
    draw.text(xy, text, font=fnt, fill=fill, anchor=anchor)


def draw_wrapped(
    draw: ImageDraw.ImageDraw,
    xy: tuple[int, int],
    text: str,
    fnt,
    fill,
    width: int,
    line_gap: int = 8,
) -> None:
    words = text.split()
    lines: list[str] = []
    line = ""
    for word in words:
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=fnt) <= width:
            line = trial
        else:
            if line:
                lines.append(line)
            line = word
    if line:
        lines.append(line)

    x, y = xy
    for line in lines:
        draw.text((x, y), line, font=fnt, fill=fill)
        y += int(fnt.size * 1.15) + line_gap


def make_base(seed: int, title: str, number: str, reference: str) -> Image.Image:
    random.seed(seed)
    img = vertical_gradient((250, 248, 242), (235, 230, 220)).convert("RGBA")
    img.alpha_composite(glow_layer((W, H), (240, 205, 118), (W * 0.76, H * 0.26), (W * 0.45, H * 0.48), 145, 100))
    img.alpha_composite(glow_layer((W, H), (94, 138, 180), (W * 0.18, H * 0.77), (W * 0.42, H * 0.36), 65, 120))

    d = ImageDraw.Draw(img, "RGBA")
    for _ in range(38):
        x = random.randint(-80, W + 80)
        y = random.randint(-60, H + 60)
        r = random.randint(80, 340)
        color = random.choice([(255, 255, 255, 42), (232, 196, 112, 34), (79, 127, 176, 24)])
        d.ellipse([x - r, y - r, x + r, y + r], outline=color, width=random.randint(2, 7))

    # Flow ribbons.
    for offset, color, width in [
        (0, (150, 103, 29, 55), 8),
        (120, (255, 255, 255, 95), 6),
        (-140, (79, 127, 176, 40), 5),
    ]:
        pts = []
        for x in range(-120, W + 121, 120):
            y = int(H * 0.62 + math.sin((x + seed * 37) / 215) * 70 + offset)
            pts.append((x, y))
        d.line(pts, fill=color, width=width, joint="curve")

    d.rounded_rectangle([64, 64, W - 64, H - 64], radius=48, outline=(150, 103, 29, 95), width=3)
    d.text((120, 104), number, font=font(FONT_SERIF_BOLD, 70), fill=(150, 103, 29, 255))
    d.text((210, 120), reference.upper(), font=font(FONT_SERIF, 28), fill=(93, 84, 76, 210))
    d.text((120, 835), title, font=font(FONT_SERIF_BOLD, 86), fill=(38, 33, 28, 235))
    return img


def icon_foundation(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1190, 455
    for r, color in [(360, (150, 103, 29, 50)), (230, (79, 127, 176, 70)), (90, (38, 33, 28, 120))]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=6)
    d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=(38, 33, 28, 240))
    draw_center(d, (cx, cy - 430), "How small are we before God?", font(FONT_SERIF_BOLD, 44), (38, 33, 28, 225))
    draw_center(d, (cx, cy + 430), "Humble prayer rises higher than pride.", font(FONT_SERIF, 36), (86, 78, 69, 235))


def icon_number_one(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1235, 455
    d.text((cx - 90, cy - 260), "1", font=font(FONT_SERIF_BOLD, 430), fill=(150, 103, 29, 220))
    for i, label in enumerate(["Parent", "King", "Judge"]):
        angle = -math.pi / 2 + i * (2 * math.pi / 3)
        x, y = cx + math.cos(angle) * 320, cy + math.sin(angle) * 230
        d.rounded_rectangle([x - 120, y - 44, x + 120, y + 44], radius=34, fill=(255, 255, 255, 190), outline=(150, 103, 29, 110), width=3)
        draw_center(d, (x, y), label, font(FONT_SERIF_BOLD, 38), (38, 33, 28, 235))


def icon_preparation(d: ImageDraw.ImageDraw) -> None:
    d.rounded_rectangle([940, 230, 1410, 700], radius=42, fill=(255, 255, 255, 165), outline=(150, 103, 29, 120), width=4)
    d.arc([1010, 250, 1340, 610], 190, 350, fill=(79, 127, 176, 160), width=12)
    d.line([1040, 615, 1310, 615], fill=(79, 127, 176, 160), width=12)
    d.rounded_rectangle([1490, 310, 1640, 610], radius=26, outline=(38, 33, 28, 160), width=9)
    d.line([1470, 290, 1660, 630], fill=(184, 69, 106, 220), width=13)
    d.text((990, 760), "Consecrate", font=font(FONT_SERIF_BOLD, 52), fill=(38, 33, 28, 230))
    d.text((1498, 660), "Phone off", font=font(FONT_SERIF_BOLD, 36), fill=(184, 69, 106, 230))


def icon_worship(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1250, 500
    colors = [(232, 196, 112, 210), (207, 151, 66, 210), (184, 69, 106, 185)]
    for i, color in enumerate(colors):
        d.pieslice([cx - 110 - i * 35, cy - 250 - i * 25, cx + 110 + i * 35, cy + 170 + i * 20], 210, 330, fill=color)
    d.ellipse([cx - 100, cy + 55, cx + 100, cy + 255], fill=(150, 103, 29, 200))
    for angle, label in [(-90, "Preparation"), (0, "Praise"), (90, "Prayer"), (180, "Participation")]:
        rad = math.radians(angle)
        x, y = cx + math.cos(rad) * 345, cy + math.sin(rad) * 260
        d.rounded_rectangle([x - 145, y - 42, x + 145, y + 42], radius=34, fill=(255, 255, 255, 195), outline=(150, 103, 29, 115), width=3)
        draw_center(d, (x, y), label, font(FONT_SERIF_BOLD, 32), (38, 33, 28, 235))


def icon_rewards(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1240, 500
    d.line([cx, cy - 230, cx, cy + 190], fill=(38, 33, 28, 190), width=10)
    d.line([cx - 360, cy - 140, cx + 360, cy - 140], fill=(38, 33, 28, 190), width=10)
    d.polygon([(cx, cy - 175), (cx - 32, cy - 230), (cx + 32, cy - 230)], fill=(38, 33, 28, 180))
    for side, coins, label in [(-1, 5, "amount"), (1, 2, "faith")]:
        px = cx + side * 260
        d.line([px, cy - 140, px - 100, cy + 40], fill=(38, 33, 28, 120), width=4)
        d.line([px, cy - 140, px + 100, cy + 40], fill=(38, 33, 28, 120), width=4)
        d.arc([px - 120, cy + 0, px + 120, cy + 90], 0, 180, fill=(150, 103, 29, 170), width=8)
        for i in range(coins):
            d.ellipse([px - 55 + i * 24, cy + 20 - (i % 2) * 15, px - 15 + i * 24, cy + 60 - (i % 2) * 15], fill=(232, 196, 112, 230), outline=(150, 103, 29, 180), width=3)
        draw_center(d, (px, cy + 130), label, font(FONT_SERIF_BOLD, 40), (86, 78, 69, 230))


def icon_growth(d: ImageDraw.ImageDraw) -> None:
    d.rounded_rectangle([910, 215, 1220, 725], radius=38, fill=(212, 227, 242, 150), outline=(79, 127, 176, 115), width=4)
    d.text((970, 275), "winter", font=font(FONT_SERIF_BOLD, 48), fill=(79, 127, 176, 230))
    d.ellipse([1020, 580, 1110, 635], fill=(150, 103, 29, 200))
    d.rounded_rectangle([1290, 215, 1600, 725], radius=38, fill=(255, 244, 215, 170), outline=(150, 103, 29, 130), width=4)
    d.text((1355, 275), "warm nest", font=font(FONT_SERIF_BOLD, 44), fill=(150, 103, 29, 230))
    d.line([1445, 610, 1445, 420], fill=(79, 138, 64, 230), width=16)
    d.ellipse([1365, 405, 1450, 485], fill=(79, 138, 64, 205))
    d.ellipse([1440, 385, 1530, 470], fill=(79, 138, 64, 220))
    d.ellipse([1400, 610, 1490, 665], fill=(150, 103, 29, 200))


def icon_battle(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1250, 505
    d.rounded_rectangle([925, 205, 1575, 790], radius=46, fill=(255, 255, 255, 135), outline=(150, 103, 29, 110), width=4)
    d.arc([1030, 300, 1470, 700], 200, 340, fill=(150, 103, 29, 150), width=8)
    d.ellipse([cx - 95, cy - 95, cx + 95, cy + 95], fill=(232, 196, 112, 215))
    d.text((cx - 52, cy - 82), "!", font=font(FONT_SERIF_BOLD, 170), fill=(38, 33, 28, 225))
    d.text((1010, 720), "Pray when your flesh gets sleepy.", font=font(FONT_SERIF_BOLD, 40), fill=(86, 78, 69, 230))


def icon_praise(d: ImageDraw.ImageDraw) -> None:
    base_x = 965
    for i, hgt in enumerate([150, 260, 190, 340, 245, 390, 300, 430]):
        x = base_x + i * 78
        d.rounded_rectangle([x, 725 - hgt, x + 42, 725], radius=20, fill=(150, 103, 29, 180 + i * 6))
    for i in range(6):
        r = 100 + i * 70
        d.arc([1260 - r, 495 - r, 1260 + r, 495 + r], -38, 38, fill=(232, 196, 112, 130 - i * 12), width=8)
    d.text((970, 790), "Praise fills the room.", font=font(FONT_SERIF_BOLD, 48), fill=(38, 33, 28, 230))


def icon_shepherd(d: ImageDraw.ImageDraw) -> None:
    d.arc([950, 230, 1250, 590], 250, 80, fill=(150, 103, 29, 210), width=14)
    d.line([1034, 470, 1034, 790], fill=(150, 103, 29, 210), width=14)
    for x, y in [(1310, 500), (1445, 595), (1210, 665)]:
        d.ellipse([x - 65, y - 38, x + 70, y + 46], fill=(255, 255, 255, 220), outline=(86, 78, 69, 90), width=3)
        d.ellipse([x + 48, y - 25, x + 95, y + 28], fill=(255, 255, 255, 220), outline=(86, 78, 69, 90), width=3)
        d.line([x - 30, y + 43, x - 30, y + 78], fill=(86, 78, 69, 155), width=5)
        d.line([x + 30, y + 43, x + 30, y + 78], fill=(86, 78, 69, 155), width=5)
    for i, word in enumerate(["Seek", "Save", "Seal"]):
        d.rounded_rectangle([1180 + i * 150, 250, 1295 + i * 150, 325], radius=30, fill=(232, 196, 112, 180), outline=(150, 103, 29, 120), width=3)
        draw_center(d, (1238 + i * 150, 288), word, font(FONT_SERIF_BOLD, 30), (38, 33, 28, 230))


def icon_love(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1250, 455
    d.rounded_rectangle([980, 270, 1190, 650], radius=22, fill=(255, 255, 255, 210), outline=(150, 103, 29, 120), width=4)
    d.line([1020, 350, 1150, 350], fill=(86, 78, 69, 160), width=5)
    d.line([1020, 410, 1150, 410], fill=(86, 78, 69, 120), width=5)
    d.line([1020, 470, 1150, 470], fill=(86, 78, 69, 90), width=5)
    d.pieslice([1280, 250, 1550, 555], 200, 340, fill=(184, 69, 106, 220))
    d.pieslice([1220, 250, 1490, 555], 200, 340, fill=(184, 69, 106, 220))
    d.polygon([(1245, 418), (1552, 418), (1398, 690)], fill=(184, 69, 106, 220))
    d.text((1045, 715), "Knowledge", font=font(FONT_SERIF_BOLD, 38), fill=(86, 78, 69, 230))
    d.text((1310, 715), "+ Love", font=font(FONT_SERIF_BOLD, 48), fill=(184, 69, 106, 230))


def icon_feeding(d: ImageDraw.ImageDraw) -> None:
    for i, (label, sub) in enumerate([("Feed", "lambs"), ("Care", "sheep"), ("Disciple", "mature")]):
        y = 660 - i * 175
        d.rounded_rectangle([980 + i * 120, y, 1275 + i * 120, y + 95], radius=36, fill=(255, 255, 255, 195), outline=(150, 103, 29, 115), width=3)
        d.text((1010 + i * 120, y + 17), label, font=font(FONT_SERIF_BOLD, 40), fill=(38, 33, 28, 230))
        d.text((1160 + i * 120, y + 28), sub, font=font(FONT_SERIF, 31), fill=(86, 78, 69, 230))
    d.line([1040, 660, 1340, 400, 1605, 290], fill=(79, 138, 64, 170), width=10)
    for i, item in enumerate(["50 Subjects", "Truth Book", "Sermon Book", "Videos"]):
        d.text((990, 790 + i * 45), item, font=font(FONT_SERIF_BOLD, 32), fill=(86, 78, 69, 230))


def icon_wheat(d: ImageDraw.ImageDraw) -> None:
    base_x, base_y = 1080, 760
    for i in range(8):
        x = base_x + i * 55
        d.line([x, base_y, x + 80, 290 + (i % 3) * 45], fill=(150, 103, 29, 200), width=6)
        for j in range(6):
            yy = 340 + j * 45 + (i % 2) * 10
            d.ellipse([x + 55, yy, x + 105, yy + 30], fill=(232, 196, 112, 220), outline=(150, 103, 29, 120), width=2)
    for i in range(20):
        x = 1350 + random.randint(-140, 320)
        y = 280 + random.randint(-50, 360)
        d.arc([x, y, x + 70, y + 35], 0, 180, fill=(86, 78, 69, 85), width=3)
    d.text((1005, 825), "Discipline reveals wheat from chaff.", font=font(FONT_SERIF_BOLD, 40), fill=(38, 33, 28, 225))


def icon_meaning(d: ImageDraw.ImageDraw) -> None:
    d.rounded_rectangle([930, 310, 1205, 500], radius=36, fill=(255, 255, 255, 210), outline=(150, 103, 29, 120), width=4)
    d.rounded_rectangle([1300, 310, 1620, 500], radius=36, fill=(255, 255, 255, 210), outline=(150, 103, 29, 120), width=4)
    d.text((990, 355), "WOR", font=font(FONT_SERIF_BOLD, 72), fill=(150, 103, 29, 235))
    d.text((1335, 355), "SHIP", font=font(FONT_SERIF_BOLD, 72), fill=(150, 103, 29, 235))
    d.text((988, 448), "worthy", font=font(FONT_SERIF, 38), fill=(86, 78, 69, 230))
    d.text((1328, 448), "relationship", font=font(FONT_SERIF, 38), fill=(86, 78, 69, 230))
    d.text((1238, 370), "+", font=font(FONT_SERIF_BOLD, 76), fill=(38, 33, 28, 210))
    d.text((1110, 645), "AMEN", font=font(FONT_SERIF_BOLD, 120), fill=(184, 69, 106, 210))
    d.text((1035, 780), "Our agreement gives glory to God.", font=font(FONT_SERIF_BOLD, 38), fill=(86, 78, 69, 230))


def icon_phone(d: ImageDraw.ImageDraw) -> None:
    d.rounded_rectangle([1090, 250, 1395, 735], radius=44, fill=(255, 255, 255, 230), outline=(38, 33, 28, 170), width=10)
    d.rounded_rectangle([1155, 310, 1330, 630], radius=24, fill=(246, 244, 239, 255), outline=(86, 78, 69, 65), width=4)
    d.line([1030, 225, 1460, 780], fill=(184, 69, 106, 240), width=22)
    d.text((970, 825), "Full attention is part of worship.", font=font(FONT_SERIF_BOLD, 46), fill=(38, 33, 28, 230))


def icon_recap(d: ImageDraw.ImageDraw) -> None:
    cx, cy = 1250, 510
    labels = ["Preparation", "Praise", "Prayer", "Participation"]
    for i, label in enumerate(labels):
        angle = math.radians(-90 + i * 90)
        x, y = cx + math.cos(angle) * 315, cy + math.sin(angle) * 230
        d.ellipse([x - 80, y - 80, x + 80, y + 80], fill=(232, 196, 112, 185), outline=(150, 103, 29, 120), width=4)
        draw_center(d, (x, y - 8), "P", font(FONT_SERIF_BOLD, 68), (38, 33, 28, 230))
        draw_center(d, (x, y + 75), label, font(FONT_SERIF_BOLD, 28), (86, 78, 69, 230))
    d.ellipse([cx - 125, cy - 125, cx + 125, cy + 125], fill=(255, 255, 255, 210), outline=(150, 103, 29, 120), width=5)
    draw_center(d, (cx, cy), "God", font(FONT_SERIF_BOLD, 72), (150, 103, 29, 240))


ICON_DRAWERS = {
    "foundation": icon_foundation,
    "number_one": icon_number_one,
    "preparation": icon_preparation,
    "worship": icon_worship,
    "rewards": icon_rewards,
    "growth": icon_growth,
    "battle": icon_battle,
    "praise": icon_praise,
    "shepherd": icon_shepherd,
    "love": icon_love,
    "divider": icon_shepherd,
    "feeding": icon_feeding,
    "wheat": icon_wheat,
    "meaning": icon_meaning,
    "phone": icon_phone,
    "recap": icon_recap,
}


SLIDES = [
    {
        "num": "00",
        "title": "The Heart of Worship",
        "reference": "Coming Before God",
        "key": "recap",
        "explanation": "A picture-led teaching on worship: Preparation, Praise, Prayer, and Participation.",
        "points": ["Foundation", "Reverence", "Worship", "Growth", "Love"],
    },
    {
        "num": "01",
        "title": "The Foundation of Faith",
        "reference": "Luke 18:9-14",
        "key": "foundation",
        "explanation": "The most important thing in our life of faith is God Himself. Before Him we are sinners, so we do not boast about what we have done; we come humbly, begging for forgiveness.",
        "points": [
            "The proud man was not really praying; he was telling God what he did.",
            "Our relationship with God is like a branch connected to the vine.",
            "Come earnestly before God, not casually.",
        ],
    },
    {
        "num": "02",
        "title": "God Is Number 1",
        "reference": "Matt 22:37-38",
        "key": "number_one",
        "explanation": "God is our Parent, but He is also King and Judge. If we forget this, our life of faith loses its foundation.",
        "points": [
            "Love God with all your heart and mind.",
            "We are holy: set apart for God and for praise.",
            "Never let anything take God's first place.",
        ],
    },
    {
        "num": "03",
        "title": "Mannerism & Preparation",
        "reference": "Exodus 19:14",
        "key": "preparation",
        "explanation": "The way we carry ourselves shows our manner toward God. Israel washed their clothes because they had reverence; we also prepare our body, clothes, offerings, and attention.",
        "points": [
            "Consecrate means to make holy or set apart.",
            "Preparation shows reverence before God.",
            "Do NOT use your phone during service.",
        ],
    },
    {
        "num": "04",
        "title": "Worship",
        "reference": "2 Chronicles 20:21-22",
        "key": "worship",
        "explanation": "Worship is something all of us can do well. David and Hezekiah prepared worship before battle because worship opens the way for God to work.",
        "points": [
            "If we worship well, everything goes well.",
            "Spirit and truth need preparation.",
            "Remember the four P's: Preparation, Praise, Prayer, Participation.",
        ],
    },
    {
        "num": "05",
        "title": "Rewards & Situations",
        "reference": "Mark 12:41-44",
        "key": "rewards",
        "explanation": "God considers the situation we are in. The widow's small offering was great because God saw her faith and circumstance.",
        "points": [
            "God rewards according to what we have done and what we could do.",
            "Worship according to your faith.",
            "In the New Testament, God sees what we offer by faith.",
        ],
    },
    {
        "num": "06",
        "title": "Conditions for Growth",
        "reference": "Matt 26:40-41",
        "key": "growth",
        "explanation": "A seed cannot grow in winter, no matter how good the seed is. God's word also needs warm conditions: prayer, love, attention, and readiness.",
        "points": [
            "Sleepiness during service is a temptation.",
            "If the word cannot enter, how can we obey?",
            "Make a warm nest for God's word.",
        ],
    },
    {
        "num": "07",
        "title": "Spiritual Battles in Service",
        "reference": "Matt 26:40-43",
        "key": "battle",
        "explanation": "When you are most sleepy, the message may be exactly what your flesh needs. Pray at that moment and remember we are worshipping God, not men.",
        "points": [
            "Sleeping during service is spiritual.",
            "The flesh fights the words it needs most.",
            "Humble yourself now and look down from heaven later.",
        ],
    },
    {
        "num": "08",
        "title": "Sing New Songs",
        "reference": "The Psalms of David",
        "key": "praise",
        "explanation": "A Zion's strength can be measured by how it praises God. Do not worry about human ears; praise is how we push back Satan and fill every seat.",
        "points": [
            "When family faith increases, they sing.",
            "David was famous for psalms.",
            "Praise loudly and humbly before God.",
        ],
    },
    {
        "num": "09",
        "title": "Leadership & Availability",
        "reference": "Luke 19:10; Romans 12:1",
        "key": "shepherd",
        "explanation": "A leader is a shepherd. A shepherd seeks, saves, and seals the sheep. The best ability is availability, because love must become action.",
        "points": [
            "The New Testament lamb is a willing living sacrifice.",
            "Without sheep there is no shepherd.",
            "Use your availability to receive blessings.",
        ],
    },
    {
        "num": "10",
        "title": "Love & Realization",
        "reference": "Luke 7:47; John 21:15-16",
        "key": "love",
        "explanation": "If knowledge remains but love leaves, we become arrogant. The more we realize forgiveness, the more we love God and His members.",
        "points": [
            "The one forgiven much loves much.",
            "Love is what keeps us in Zion.",
            "Father asked, 'Do you love me?'",
        ],
    },
    {
        "num": "11",
        "title": "The Shepherd's Heart",
        "reference": "Part Two",
        "key": "divider",
        "explanation": "Leadership continues through feeding, caring, discipline, and worship that honors the One who is worthy.",
        "points": ["Feed the lambs", "Care for the sheep", "Make disciples"],
    },
    {
        "num": "12",
        "title": "Feeding & Discipline",
        "reference": "John 21:15-17; Matt 28:19",
        "key": "feeding",
        "explanation": "God's children follow when they can be fed. Feeding includes the 50 subjects, Truth book, Sermon book, videos, and the discipline that makes disciples.",
        "points": [
            "Feed my lambs: babies in faith.",
            "Take care of my sheep: the maturing.",
            "Feed my sheep: mature disciples.",
        ],
    },
    {
        "num": "13",
        "title": "Wheat & Chaff",
        "reference": "Matt 3:12",
        "key": "wheat",
        "explanation": "Discipline reveals wheat from chaff. Before correcting others, ask whether you have fulfilled it yourself and whether your motive protects God's glory, faith, and truth.",
        "points": [
            "Wheat stays; chaff does not.",
            "Do not rebuke what you have not fulfilled.",
            "Correct for their faith, not because you are annoyed.",
        ],
    },
    {
        "num": "14",
        "title": "The Meaning of Worship",
        "reference": "Heb 12:6; 2 Cor 1:20",
        "key": "meaning",
        "explanation": "Worship means giving honor to the One who is worthy through relationship. When we understand and agree, we say Amen, and Amen gives glory to God.",
        "points": [
            "WOR = worthy.",
            "SHIP = relationship.",
            "Silence is not love; respond with Amen.",
        ],
    },
    {
        "num": "15",
        "title": "Full Attention Before God",
        "reference": "Service Reminder",
        "key": "phone",
        "explanation": "Do NOT use your phone during service. Reverence is shown by attention: prepare, praise, pray, participate, and keep your heart focused on God.",
        "points": [
            "Put the phone away.",
            "Give God your full attention.",
            "Return to the four P's of worship.",
        ],
    },
]


def generate_images() -> list[Path]:
    SLIDE_ASSETS.mkdir(parents=True, exist_ok=True)
    paths: list[Path] = []
    for idx, slide in enumerate(SLIDES):
        img = make_base(idx + 11, slide["title"], slide["num"], slide["reference"])
        d = ImageDraw.Draw(img, "RGBA")
        ICON_DRAWERS[slide["key"]](d)
        path = SLIDE_ASSETS / f"{idx:02d}-{slide['key']}.jpg"
        img.convert("RGB").save(path, "JPEG", quality=91)
        paths.append(path)

    # Also write the names already referenced by worship.html.
    html_names = [
        "00-cover.jpg",
        "01-foundation.jpg",
        "02-identity.jpg",
        "03-preparation.jpg",
        "04-fire.jpg",
        "05-widow.jpg",
        "06-seed.jpg",
        "07-battle.jpg",
        "08-praise.jpg",
        "09-shepherd.jpg",
        "10-love.jpg",
        "11-divider.jpg",
        "12-feeding.jpg",
        "13-wheat.jpg",
        "14-worship.jpg",
        "15-recap.jpg",
    ]
    for src, name in zip(paths, html_names):
        Image.open(src).save(SLIDE_ASSETS / name, "JPEG", quality=91)
    return paths


def add_textbox(slide, x, y, w, h, text, size=24, bold=False, color=INK, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(x, y, w, h)
    tf = box.text_frame
    tf.clear()
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.name = "Georgia"
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    return box


def set_fill(shape, color: RGBColor, transparency: int = 0):
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.fill.transparency = transparency
    shape.line.color.rgb = RGBColor(230, 220, 204)


def add_transition(slide, kind: str = "fade") -> None:
    element = slide._element
    existing = element.find("{http://schemas.openxmlformats.org/presentationml/2006/main}transition")
    if existing is not None:
        element.remove(existing)
    transition = OxmlElement("p:transition")
    transition.set("spd", "med")
    child = OxmlElement("p:push" if kind == "push" else "p:fade")
    if kind == "push":
        child.set("dir", "l")
    transition.append(child)

    insert_at = len(element)
    for i, child_el in enumerate(element):
        if child_el.tag.endswith("timing") or child_el.tag.endswith("extLst"):
            insert_at = i
            break
    element.insert(insert_at, transition)


def iter_paragraph_lines(items: Iterable[str]) -> str:
    return "\n".join(f"- {item}" for item in items)


def build_pptx(image_paths: list[Path]) -> None:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    for idx, (data, img_path) in enumerate(zip(SLIDES, image_paths)):
        slide = prs.slides.add_slide(blank)
        slide.background.fill.solid()
        slide.background.fill.fore_color.rgb = PAPER

        # Full-bleed picture with soft overlay.
        slide.shapes.add_picture(str(img_path), 0, 0, width=prs.slide_width, height=prs.slide_height)
        overlay = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
        overlay.fill.solid()
        overlay.fill.fore_color.rgb = PAPER
        overlay.fill.transparency = 18 if idx in (0, 11, 15) else 28
        overlay.line.fill.background()

        # Flowing left content panel.
        panel = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE, Inches(0.45), Inches(0.45), Inches(6.2), Inches(6.6))
        set_fill(panel, RGBColor(255, 255, 255), 8)
        panel.line.color.rgb = RGBColor(218, 204, 180)

        badge = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE, Inches(0.78), Inches(0.75), Inches(0.72), Inches(0.48))
        set_fill(badge, GOLD, 0)
        badge.line.fill.background()
        add_textbox(slide, Inches(0.82), Inches(0.79), Inches(0.64), Inches(0.28), data["num"], size=13, bold=True, color=RGBColor(255, 255, 255), align=PP_ALIGN.CENTER)

        add_textbox(slide, Inches(1.62), Inches(0.72), Inches(4.4), Inches(0.32), data["reference"], size=13, bold=True, color=GOLD)
        add_textbox(slide, Inches(0.78), Inches(1.25), Inches(5.35), Inches(0.95), data["title"], size=31 if len(data["title"]) < 26 else 26, bold=True, color=INK)

        focus = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE, Inches(0.78), Inches(2.22), Inches(5.45), Inches(1.55))
        set_fill(focus, RGBColor(250, 247, 239), 0)
        focus.line.color.rgb = RGBColor(225, 211, 188)
        add_textbox(slide, Inches(1.02), Inches(2.38), Inches(4.95), Inches(0.25), "TEACHING FOCUS", size=10, bold=True, color=GOLD)
        add_textbox(slide, Inches(1.02), Inches(2.70), Inches(4.95), Inches(0.82), data["explanation"], size=16 if len(data["explanation"]) < 190 else 14, color=INK_SOFT)

        add_textbox(slide, Inches(0.86), Inches(4.05), Inches(5.1), Inches(2.25), iter_paragraph_lines(data["points"]), size=17, color=INK)

        # Right-side visual callout.
        callout = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE, Inches(7.05), Inches(5.78), Inches(5.55), Inches(0.84))
        set_fill(callout, RGBColor(255, 255, 255), 12)
        callout.line.color.rgb = RGBColor(218, 204, 180)
        add_textbox(slide, Inches(7.32), Inches(5.98), Inches(5.04), Inches(0.34), "Picture for this category", size=14, bold=True, color=GOLD, align=PP_ALIGN.CENTER)

        footer = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE, Inches(11.25), Inches(6.93), Inches(1.55), Inches(0.28))
        set_fill(footer, RGBColor(255, 255, 255), 18)
        footer.line.fill.background()
        add_textbox(slide, Inches(11.32), Inches(6.965), Inches(1.42), Inches(0.16), f"{idx + 1} / {len(SLIDES)}", size=8, bold=True, color=INK_SOFT, align=PP_ALIGN.CENTER)

        add_transition(slide, "push" if idx % 3 == 0 else "fade")

    prs.save(OUTPUT)


def main() -> None:
    image_paths = generate_images()
    build_pptx(image_paths)
    print(f"Wrote {OUTPUT}")
    print(f"Wrote images to {SLIDE_ASSETS}")


if __name__ == "__main__":
    main()

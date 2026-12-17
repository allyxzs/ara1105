#!/usr/bin/env python3
"""Generate assets/logo.svg, assets/print.png and assets/demo.gif with PIL.

Mirrors the real UI: a lime plate with one ring per meal on graphite,
glass cards, big numbers. Deterministic, offline, fictional demo data
(same 5 meals as src/demo.ts).
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")

GRAPHITE = (20, 23, 19)
CARD = (33, 38, 29)
EDGE = (74, 88, 55)
INK = (238, 247, 220)
MUTED = (169, 188, 141)
TRACK = (42, 47, 38)
LIME = [(163, 230, 53), (132, 204, 22), (190, 242, 100), (101, 163, 13), (217, 249, 157)]
MEALS = [  # name, eatenAt, minutes, distractions, score, band
    ("Breakfast", "07:35", 22, 0, 100, "Attentive"),
    ("Morning snack", "10:40", 8, 1, 75, "Steady"),
    ("Lunch", "12:25", 28, 1, 89, "Attentive"),
    ("Afternoon tea", "16:05", 15, 0, 94, "Attentive"),
    ("Dinner", "20:15", 12, 3, 53, "Scattered"),
]
AVG = "82.2"


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if os.path.exists(n):
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def plate(d, cx, cy, scale=1.0, highlight=None, sweep=1.0):
    r_out = 196 * scale
    d.ellipse([cx - r_out, cy - r_out, cx + r_out, cy + r_out],
              fill=(29, 33, 26), outline=(58, 64, 51), width=max(2, int(2 * scale)))
    for i, m in enumerate(MEALS):
        r = (158 - i * 27) * scale
        w = max(6, int(16 * scale))
        box = [cx - r, cy - r, cx + r, cy + r]
        d.arc(box, 0, 360, fill=TRACK, width=w)
        frac = (m[4] / 100.0) * sweep
        col = LIME[i]
        if highlight is not None and i != highlight:
            col = tuple(int(c * 0.45) for c in col)
        if frac > 0:
            d.arc(box, -90, -90 + 360 * frac, fill=col, width=w)
            # round cap
            a = math.radians(-90 + 360 * frac)
            px, py = cx + r * math.cos(a), cy + r * math.sin(a)
            d.ellipse([px - w / 2, py - w / 2, px + w / 2, py + w / 2], fill=col)
    rc = 38 * scale
    d.ellipse([cx - rc, cy - rc, cx + rc, cy + rc], fill=(34, 39, 30),
              outline=LIME[0], width=max(2, int(2 * scale)))
    d.text((cx, cy - 4 * scale), AVG, font=font(int(27 * scale), True),
           fill=INK, anchor="mm")
    d.text((cx, cy + 19 * scale), "average", font=font(int(11 * scale)),
           fill=MUTED, anchor="mm")


def rounded(d, box, fill, outline=None, radius=22):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=1)


def make_print():
    W, H = 1280, 800
    img = Image.new("RGB", (W, H), GRAPHITE)
    d = ImageDraw.Draw(img)
    # soft lime glows
    for (gx, gy, gr, col) in [(150, -60, 340, (38, 52, 24)), (1240, 60, 300, (32, 44, 20))]:
        d.ellipse([gx - gr, gy - gr, gx + gr, gy + gr], fill=col)
    d.rounded_rectangle([48, 40, 330, 72], radius=16, outline=EDGE)
    d.text((64, 56), "LIME PLATE · LOCAL ONLY", font=font(14, True), fill=(190, 242, 100), anchor="lm")
    d.text((48, 92), "ARA 1105 · Mindful Eating Companion", font=font(37, True), fill=INK)
    d.text((48, 140), "How present was each meal, and how close to its planned time?",
           font=font(18), fill=MUTED)
    for i, lg in enumerate(["EN", "PT", "ES"]):
        x = 1030 + i * 72
        if i == 0:
            d.rounded_rectangle([x, 44, x + 62, 82], radius=19, fill=LIME[0])
            d.text((x + 31, 63), lg, font=font(16, True), fill=(22, 33, 10), anchor="mm")
        else:
            d.rounded_rectangle([x, 44, x + 62, 82], radius=19, outline=EDGE)
            d.text((x + 31, 63), lg, font=font(16, True), fill=(207, 227, 174), anchor="mm")

    rounded(d, [48, 190, 560, 752], CARD, EDGE, 26)
    d.text((76, 216), "Today's plate", font=font(21, True), fill=INK)
    d.text((76, 246), "Each ring is a meal — click a ring for its detail.",
           font=font(14), fill=MUTED)
    plate(d, 304, 492, scale=1.06, highlight=0)

    rounded(d, [592, 190, 1232, 752], CARD, EDGE, 26)
    d.text((624, 216), "Meals", font=font(21, True), fill=INK)
    y = 258
    for i, (name, eaten, mins, distr, score, band) in enumerate(MEALS):
        sel = i == 0
        rounded(d, [624, y, 1200, y + 72], (26, 31, 22),
                LIME[0] if sel else (57, 66, 46), 18)
        d.text((648, y + 14), name, font=font(18, True), fill=LIME[i])
        d.text((648, y + 42), f"{eaten} · {mins} min · {distr} distractions",
               font=font(13), fill=MUTED)
        d.rounded_rectangle([988, y + 20, 1094, y + 52], radius=16,
                            fill=(44, 58, 28), outline=EDGE)
        d.text((1041, y + 36), band, font=font(13, True), fill=(217, 249, 157), anchor="mm")
        d.text((1158, y + 36), str(score), font=font(27, True), fill=(190, 242, 100), anchor="mm")
        y += 86
    d.text((624, y + 6), "Routine adherence 60% (3/5 on time) · Water 5 glasses · Best: Breakfast (100)",
           font=font(15), fill=(220, 235, 194))
    img.save(os.path.join(ASSETS, "print.png"))


def make_gif():
    W, H = 880, 520
    frames = []
    steps = 16
    for f in range(steps):
        img = Image.new("RGB", (W, H), GRAPHITE)
        d = ImageDraw.Draw(img)
        d.ellipse([-140, -220, 300, 220], fill=(38, 52, 24))
        d.text((40, 34), "ARA 1105 · Mindful Eating Companion", font=font(26, True), fill=INK)
        d.text((40, 70), "One ring per meal — the arc is the attention score.",
               font=font(15), fill=MUTED)
        sweep = min(1.0, (f + 1) / 9)
        highlight = (f // 3) % len(MEALS) if f >= 8 else None
        plate(d, 250, 300, scale=0.92, highlight=highlight, sweep=sweep)
        y = 140
        for i, (name, eaten, mins, distr, score, band) in enumerate(MEALS):
            sel = highlight == i
            rounded(d, [500, y, 840, y + 56], (26, 31, 22),
                    LIME[0] if sel else (57, 66, 46), 15)
            d.text((520, y + 10), name, font=font(16, True), fill=LIME[i])
            d.text((520, y + 34), f"{eaten} · {mins} min", font=font(12), fill=MUTED)
            shown = int(score * sweep)
            d.text((812, y + 28), str(shown), font=font(24, True),
                   fill=(190, 242, 100), anchor="mm")
            y += 68
        frames.append(img)
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=260, loop=0)


def make_logo():
    rings = []
    for i, m in enumerate(MEALS):
        r = 118 - i * 20
        circ = 2 * math.pi * r
        arc = circ * m[4] / 100
        col = "#%02x%02x%02x" % LIME[i]
        rings.append(
            f'<circle cx="160" cy="160" r="{r}" fill="none" stroke="#2a2f26" stroke-width="13"/>'
            f'<circle cx="160" cy="160" r="{r}" fill="none" stroke="{col}" stroke-width="13" '
            f'stroke-linecap="round" stroke-dasharray="{arc:.1f} {circ:.1f}" '
            f'transform="rotate(-90 160 160)"/>')
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" role="img" aria-label="ARA 1105 lime plate logo">
<rect width="320" height="320" rx="64" fill="#141713"/>
<circle cx="160" cy="160" r="146" fill="#1d211a" stroke="#3a4033" stroke-width="2"/>
{chr(10).join(rings)}
<circle cx="160" cy="160" r="27" fill="#22271e" stroke="#a3e635" stroke-width="1.5"/>
<text x="160" y="169" fill="#f2fbe4" font-family="system-ui,sans-serif" font-size="21" font-weight="bold" text-anchor="middle">1105</text>
</svg>
'''
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as fh:
        fh.write(svg)


if __name__ == "__main__":
    os.makedirs(ASSETS, exist_ok=True)
    make_logo()
    make_print()
    make_gif()
    print("assets: logo.svg print.png demo.gif")

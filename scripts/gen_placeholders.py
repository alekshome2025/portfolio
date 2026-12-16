# -*- coding: utf-8 -*-
"""Generate placeholder images for new portfolio projects."""
from PIL import Image, ImageDraw, ImageFont
import os

BASE = os.path.join("public", "projects")

PROJECTS = {
    "iot-telemetry-dashboard": {
        "title": "IoT Telemetry",
        "subtitle": "Dashboard",
        "c1": (37, 99, 235),   # blue-600
        "c2": (14, 165, 233),  # sky-500
    },
    "saas-starter-kit": {
        "title": "SaaS Starter",
        "subtitle": "Kit",
        "c1": (124, 58, 237),  # violet-600
        "c2": (217, 70, 239),  # fuchsia-500
    },
    "rag-knowledge-base": {
        "title": "RAG Knowledge",
        "subtitle": "Base",
        "c1": (5, 150, 105),   # emerald-600
        "c2": (16, 185, 129),  # emerald-500
    },
    "devops-cli-toolkit": {
        "title": "DevOps CLI",
        "subtitle": "Toolkit",
        "c1": (234, 88, 12),   # orange-600
        "c2": (245, 158, 11),  # amber-500
    },
}


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make_gradient(w, h, c1, c2, diagonal=True):
    img = Image.new("RGB", (w, h))
    px = img.load()
    for y in range(h):
        for x in range(w):
            t = (x / w + y / h) / 2 if diagonal else y / h
            px[x, y] = lerp(c1, c2, t)
    return img


def find_font(size):
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf",
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def draw_grid_overlay(img, step=48):
    """Subtle grid overlay like a dashboard canvas."""
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    w, h = img.size
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(255, 255, 255, 18), width=1)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(255, 255, 255, 18), width=1)
    return Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")


def draw_mock_chart(img, area, color=(255, 255, 255)):
    """Simple mock line chart inside area=(x0,y0,x1,y1)."""
    import math
    d = ImageDraw.Draw(img)
    x0, y0, x1, y1 = area
    pts = []
    n = 60
    for i in range(n):
        t = i / (n - 1)
        x = x0 + (x1 - x0) * t
        y = y0 + (y1 - y0) * (0.55 + 0.35 * math.sin(t * 6.3) * math.cos(t * 2.1))
        pts.append((x, y))
    d.line(pts, fill=color + (230,), width=4)
    # area fill
    poly = [(x0, y1)] + pts + [(x1, y1)]
    d.polygon(poly, fill=(255, 255, 255, 40))


def gen_hero(name, meta):
    w, h = 1280, 720
    img = make_gradient(w, h, meta["c1"], meta["c2"])
    img = draw_grid_overlay(img)
    d = ImageDraw.Draw(img, "RGBA")

    # mock chart card
    d.rounded_rectangle([760, 160, 1200, 560], radius=24, fill=(255, 255, 255, 40), outline=(255, 255, 255, 120), width=3)
    draw_mock_chart(img, (790, 220, 1170, 520))
    d = ImageDraw.Draw(img, "RGBA")

    # small stat cards
    for i, (label, val) in enumerate([("UPTIME", "99.9%"), ("DEVICES", "500+"), ("ALERTS", "3")]):
        x = 80 + i * 220
        d.rounded_rectangle([x, 460, x + 200, 560], radius=16, fill=(0, 0, 0, 90))
        f_small = find_font(20)
        f_big = find_font(34)
        d.text((x + 20, 480), label, fill=(255, 255, 255, 200), font=f_small)
        d.text((x + 20, 508), val, fill=(255, 255, 255, 255), font=f_big)

    # title
    f_title = find_font(72)
    f_sub = find_font(40)
    d.text((80, 200), meta["title"], fill=(255, 255, 255, 255), font=f_title)
    d.text((80, 290), meta["subtitle"], fill=(255, 255, 255, 220), font=f_sub)

    img.save(os.path.join(BASE, name, "hero.png"), "PNG", optimize=True)
    print(f"hero.png <- {name}")


def gen_thumb(name, meta):
    w, h = 800, 450
    img = make_gradient(w, h, meta["c1"], meta["c2"])
    img = draw_grid_overlay(img, step=40)
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([470, 90, 740, 360], radius=16, fill=(255, 255, 255, 40), outline=(255, 255, 255, 120), width=2)
    draw_mock_chart(img, (490, 130, 720, 330))
    f_title = find_font(44)
    d.text((40, 180), meta["title"], fill=(255, 255, 255, 255), font=f_title)
    f_sub = find_font(26)
    d.text((40, 235), meta["subtitle"], fill=(255, 255, 255, 220), font=f_sub)
    img.save(os.path.join(BASE, name, "thumb.png"), "PNG", optimize=True)
    print(f"thumb.png <- {name}")


def gen_gallery(name, meta):
    slides = [
        ("01 — Обзор", "Dashboard overview"),
        ("02 — Детали", "Details / components"),
        ("03 — Отчёты", "Reports / analytics"),
    ]
    for i, (title, sub) in enumerate(slides, 1):
        w, h = 1280, 720
        img = make_gradient(w, h, meta["c1"], meta["c2"], diagonal=(i % 2 == 0))
        img = draw_grid_overlay(img)
        d = ImageDraw.Draw(img, "RGBA")
        d.rounded_rectangle([80, 80, 1200, 640], radius=20, fill=(0, 0, 0, 70), outline=(255, 255, 255, 90), width=2)
        f_t = find_font(56)
        f_s = find_font(30)
        d.text((140, 280), title, fill=(255, 255, 255, 255), font=f_t)
        d.text((140, 360), sub, fill=(255, 255, 255, 200), font=f_s)
        out = os.path.join(BASE, name, "gallery", f"{i}-{'overview' if i==1 else 'details' if i==2 else 'reports'}.png")
        img.save(out, "PNG", optimize=True)
        print(f"gallery/{i}.png <- {name}")


for name, meta in PROJECTS.items():
    os.makedirs(os.path.join(BASE, name, "gallery"), exist_ok=True)
    gen_hero(name, meta)
    gen_thumb(name, meta)
    gen_gallery(name, meta)

print("Done.")

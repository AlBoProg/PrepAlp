"""Recreates the site's generated images (hero illustration, logo, touch icon).
Run: python3 scripts/make-images.py   (needs: pip install pillow)"""
import math
from PIL import Image, ImageDraw, ImageFilter

ORANGE, BLACK = (232, 119, 34), (10, 10, 10)
MOUNTAIN = [(0, 20), (9, 3), (13.2, 10.6), (16.6, 5), (26, 20)]


def icon(size):
    im = Image.new('RGB', (size, size), BLACK)
    d = ImageDraw.Draw(im)
    w = size * 0.56
    s = w / 26
    ox, oy = (size - w) / 2, (size - 20 * s) / 2
    d.polygon([(ox + x * s, oy + y * s) for x, y in MOUNTAIN], fill=ORANGE)
    return im


def hero():
    W, H = 1600, 900
    im = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=(int(196 + 40 * t), int(220 + 25 * t), int(240 + 12 * t)))
    d.polygon([(0, 520), (180, 330), (300, 420), (470, 250), (640, 400), (820, 280), (1000, 430), (1180, 300), (1380, 410), (1600, 320), (1600, 900), (0, 900)], fill=(170, 188, 206))
    for x, y in [(470, 250), (820, 280), (1180, 300), (180, 330)]:
        d.polygon([(x, y), (x - 55, y + 70), (x - 20, y + 60), (x, y + 80), (x + 25, y + 58), (x + 60, y + 72)], fill=(246, 248, 251))
    d.polygon([(0, 640), (260, 430), (420, 560), (650, 380), (900, 600), (1120, 450), (1350, 620), (1600, 500), (1600, 900), (0, 900)], fill=(120, 137, 158))
    for x, y in [(650, 380), (260, 430), (1120, 450)]:
        d.polygon([(x, y), (x - 70, y + 90), (x - 25, y + 75), (x, y + 100), (x + 30, y + 72), (x + 80, y + 95)], fill=(240, 243, 247))
    d.polygon([(0, 700), (400, 640), (800, 660), (1200, 620), (1600, 660), (1600, 900), (0, 900)], fill=(250, 251, 253))
    pts = []
    for i in range(60):
        t = i / 59
        pts.append((180 + t * 1150, 880 - t * 230 + math.sin(t * 3.2) * 40))
    for i, (x, y) in enumerate(pts):
        if i % 2:
            continue
        s = 1.4 - 0.9 * (i / len(pts))
        off = 12 * s if (i // 2) % 2 else -12 * s
        d.ellipse([x - 9 * s + off, y - 20 * s, x + 9 * s + off, y + 20 * s], fill=(214, 222, 232))
    for t in [0.08, 0.33, 0.58, 0.82]:
        x, y = pts[int(t * 59)]
        s = 1.5 - 1.0 * t
        x += 60 * s
        d.rectangle([x - 4 * s, y - 110 * s, x + 4 * s, y], fill=(60, 60, 60))
        d.rectangle([x - 6 * s, y - 110 * s, x + 6 * s, y - 78 * s], fill=(214, 28, 124))
    glow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(glow).ellipse([1240, 60, 1460, 280], fill=120)
    glow = glow.filter(ImageFilter.GaussianBlur(40))
    return Image.composite(Image.new('RGB', (W, H), (255, 236, 200)), im, glow)


if __name__ == '__main__':
    hero().save('src/assets/guides/raquettes-hero.png', optimize=True)
    icon(512).save('public/logo.png', optimize=True)
    icon(180).save('public/apple-touch-icon.png', optimize=True)
    print('images ok')

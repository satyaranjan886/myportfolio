#!/usr/bin/env python3
"""
Generate the Open Graph / Twitter share card: public/og/og.png (1200×630).

Deterministic: renders typographic art with Pillow using the site's own
typefaces (Plus Jakarta Sans + JetBrains Mono, committed under
scripts/fonts/) and the site's dark "Signal Graph" tokens.

Usage:  python3 scripts/generate-og-image.py   (or: npm run generate:og)

Output:  public/og/og.png — referenced by site.seo.ogImage.
"""

import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit("This script needs Pillow:  python3 -m pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
OUT = ROOT / "public" / "og" / "og.png"

PJS = FONTS / "PlusJakartaSans_wght.ttf"
JBM = FONTS / "JetBrainsMono_wght.ttf"

# --- Exact sRGB values of the site's dark theme tokens (oklch → sRGB) -------
BG = (9, 14, 17)          # --background dark   oklch(0.16 0.015 255)
FG = (227, 232, 236)     # --foreground dark    oklch(0.93 0.01 250)
MUTED = (152, 159, 164)  # --muted-foreground   oklch(0.7 0.015 250)
ACCENT = (73, 184, 178)  # --accent dark        oklch(0.72 0.1 195)
BORDER = (41, 46, 51)    # --border dark        oklch(0.3 0.015 255)

W, H = 1200, 630


def font(name: Path, size: int, weight: float):
    f = ImageFont.truetype(str(name), size)
    if f.get_variation_axes():
        f.set_variation_by_axes([weight])
    return f


def spaced_text(draw, xy, text, fnt, fill, spacing):
    """Draw text with manual letter-spacing."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += fnt.getlength(ch) + spacing
    return x


def measure_spaced(text, fnt, spacing):
    return sum(fnt.getlength(ch) for ch in text) + spacing * (len(text) - 1)


def main():
    if not PJS.exists() or not JBM.exists():
        sys.exit("Missing fonts — fetch the TTFs into scripts/fonts/ first.")

    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # Subtle accent wash, top-left (matches the hero's radial accent, very quiet)
    glow = Image.new("L", (W, H), 0)
    gd = ImageDraw.Draw(glow)
    for i in range(40):
        alpha = int(18 * (1 - i / 40) ** 1.4)
        r = 260 + i * 18
        gd.ellipse([(-300) - r * 0.2, -180 - r * 0.1, (-300) + r, -180 + r], fill=alpha)
    wash = Image.new("RGB", (W, H), ACCENT)
    img = Image.composite(wash, img, glow)
    draw = ImageDraw.Draw(img)

    m = 96  # margin

    # Accent rule above the name
    y = 118
    draw.rectangle([m, y, m + 56, y + 4], fill=ACCENT)

    # Name — display
    name_f = font(PJS, 118, 700)
    draw.text((m, 168), "Satyaranjan Swain", font=name_f, fill=FG)

    # Subtitle
    sub_f = font(PJS, 44, 500)
    draw.text((m, 328), "Fullstack Engineer — Python · AI · SaaS", font=sub_f, fill=MUTED)

    # Proof line — mono accent
    proof_f = font(JBM, 30, 500)
    draw.text((m, 420), "6 years in production · Django, FastAPI, React, AWS", font=proof_f, fill=ACCENT)

    # Bottom hairline + domain
    draw.rectangle([0, H - 88, W, H - 87], fill=BORDER)
    domain_f = font(JBM, 24, 400)
    domain = "satyaranjan886.github.io/myportfolio"
    domain_x = m + 24
    draw.text((domain_x, H - 64), domain, font=domain_f, fill=MUTED)
    # small accent marker, vertically centered on the domain text
    draw.rectangle([m, H - 58, m + 14, H - 44], fill=ACCENT)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG")
    print(f"wrote {OUT.relative_to(ROOT)} ({img.size[0]}x{img.size[1]})")


if __name__ == "__main__":
    main()

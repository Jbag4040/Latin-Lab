# Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Every size of the app icon, cut from one picture: tools/icon/latin-badge.jpg.

    python3 tools/build-icons.py                 writes img/app/badge-*.png
    python3 tools/build-icons.py --hub DIR       and DIR/img/latin-lab.png, the labs hub's copy

Needs Pillow and numpy. The picture is a rounded badge on a white ground. Three shapes come of it:

  badge-<n>            the badge, its corners transparent: browser tabs, desktops, the page header
  badge-apple-180      square and opaque, because an iPhone rounds the corners itself
  badge-maskable-<n>   square and opaque, the badge at four fifths, because Android may cut the
                       icon to a circle and only the middle 80% is sure to be seen

When the picture changes, change PREFIX as well. Phones and browsers keep an icon by its address,
so a new picture under an old name may never be noticed.
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PREFIX = "badge"
BOX = (101, 101, 924, 924)      # the badge within the picture
CORNER = 0.225                  # a little rounder than drawn, so no white fringe is left

src = Image.open(os.path.join(ROOT, "tools", "icon", "latin-badge.jpg")).convert("RGB").crop(BOX)
N = src.width


def rounded(size, inset, corner):
    big = Image.new("L", (size * 4, size * 4), 0)
    i = inset * 4
    ImageDraw.Draw(big).rounded_rectangle((i, i, size * 4 - 1 - i, size * 4 - 1 - i), corner * size * 4, fill=255)
    return big.resize((size, size), Image.LANCZOS)


def spread(img, inset, corner):
    """Carry the colour at the badge's own edge straight outwards, over everything beyond it."""
    size = img.width
    mask = np.asarray(rounded(size, inset, corner), float) / 255
    mid = (size - 1) / 2
    y, x = np.mgrid[0:size, 0:size].astype(float)
    dx, dy = x - mid, y - mid
    # How far out the badge reaches in each direction: a rounded square, solved by halving.
    half, r = size / 2 - inset - 6, .9 * corner * size
    lo, hi = np.zeros((size, size)), np.ones((size, size))
    for _ in range(14):
        t = (lo + hi) / 2
        qx, qy = np.abs(dx * t) - (half - r), np.abs(dy * t) - (half - r)
        inside = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) <= r
        lo, hi = np.where(inside, t, lo), np.where(inside, hi, t)
    rgb = np.asarray(img)
    carried = rgb[(mid + dy * lo).round().astype(int), (mid + dx * lo).round().astype(int)]
    carried = np.asarray(Image.fromarray(carried).filter(ImageFilter.GaussianBlur(28)), float)
    m = mask[..., None]
    return Image.fromarray((rgb * m + carried * (1 - m)).round().astype("uint8"))


def save(img, path, size):
    small = img.resize((size, size), Image.LANCZOS)
    if size <= 96:
        alpha = small.getchannel("A") if small.mode == "RGBA" else None
        small = small.convert("RGB").filter(ImageFilter.UnsharpMask(.6, 70, 0))
        if alpha:
            small.putalpha(alpha)
    small.save(path, optimize=True)
    print(os.path.relpath(path, ROOT), small.size, os.path.getsize(path))


full = spread(src, 3, CORNER)                              # the badge, its corners filled in
badge = full.copy()
badge.putalpha(rounded(N, 1, CORNER))

M = round(N / .8)
off = (M - N) // 2
wide = Image.new("RGB", (M, M))
wide.paste(src, (off, off))
wide = spread(wide, off + 3, CORNER * N / M)

app = os.path.join(ROOT, "img", "app")
for n in (32, 48, 96, 192, 512):
    save(badge, os.path.join(app, f"{PREFIX}-{n}.png"), n)
save(full, os.path.join(app, f"{PREFIX}-apple-180.png"), 180)
for n in (192, 512):
    save(wide, os.path.join(app, f"{PREFIX}-maskable-{n}.png"), n)
if "--hub" in sys.argv:
    save(badge, os.path.join(sys.argv[sys.argv.index("--hub") + 1], "img", "latin-lab.png"), 192)

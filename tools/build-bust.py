#!/usr/bin/env python3
# Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Engraves img/cicero.svg from a photograph of a statue of Cicero.

    python3 tools/build-bust.py photo.webp        (needs numpy, opencv-python, scikit-image)

The photograph is not kept in the repository. The statue is lifted off its wall, cut to a bust,
and drawn the way an engraver would: lines that run along the folds and the planes of the face,
swelling where it is dark and stopping where the marble is lit, crossed by a second set in the
shadows, with the edges drawn over the top. Nothing is traced as a picture; it is all strokes.
"""
import sys
import os
import cv2
import numpy as np
from skimage.morphology import skeletonize

K = 5                                    # working pixels to one of the photograph's
X0, Y0, X1, Y1 = 285, 0, 625, 310        # the part of the photograph used
rng = np.random.default_rng(7)

photo = cv2.imread(sys.argv[1])
if photo is None or photo.shape[:2] != (428, 716):
    sys.exit("expected the 716 x 428 photograph")

# ───────── off the wall ─────────
lab = cv2.cvtColor(photo, cv2.COLOR_BGR2LAB).astype(int)
warm = lab[..., 2] - 128
gc = np.full(photo.shape[:2], cv2.GC_PR_BGD, np.uint8)
gc[(warm < 12) & (lab[..., 0] > 120)] = cv2.GC_PR_FGD
gc[warm > 24] = cv2.GC_BGD
sure = np.array([[395, 60], [410, 20], [440, 8], [468, 25], [480, 60], [470, 100], [462, 130], [520, 160], [590, 200], [625, 230], [650, 300], [660, 420], [330, 420], [345, 320], [250, 280], [270, 210], [340, 172], [405, 150], [408, 110]], np.int32)
inner = np.zeros_like(gc)
cv2.fillPoly(inner, [sure], 1)
inner = cv2.erode(inner, np.ones((9, 9), np.uint8))
gc[inner > 0] = cv2.GC_FGD
outer = cv2.dilate(inner, np.ones((61, 61), np.uint8))
gc[outer == 0] = cv2.GC_BGD
cv2.grabCut(photo, gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
mask = np.where((gc == 1) | (gc == 3), 255, 0).astype(np.uint8)
n, lb, st, _ = cv2.connectedComponentsWithStats(mask)
mask = np.where(lb == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8)
mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
crown = mask.copy()                      # the lit crown runs into the cornice behind: round it off
crown[52:] = 0
cs, _ = cv2.findContours(crown, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
cv2.fillPoly(mask, [cv2.convexHull(max(cs, key=cv2.contourArea))], 255)


def up(a):
    a = a[Y0:Y1, X0:X1]
    return cv2.resize(a, None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC)


mask = cv2.GaussianBlur(up(mask), (0, 0), 5) > 127
H, W = mask.shape


def at(pts):                              # photograph to working pixels
    return ((np.array(pts, float) - [X0, Y0]) * K)


# ───────── the cut of the bust: a sweep under the folded arm ─────────
def spline(pts, m=30):
    p = np.vstack([2 * pts[0] - pts[1], pts, 2 * pts[-1] - pts[-2]])
    out = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, m, endpoint=False):
            a, b, c, d = p[i - 1:i + 3]
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out + [p[-2]])


sweep = spline(at([[298, 176], [297, 200], [306, 228], [332, 256], [378, 277], [440, 287], [506, 281], [560, 262], [596, 233], [608, 200], [607, 180]]))
cut = np.zeros((H, W), np.uint8)
cv2.fillPoly(cut, [np.vstack([sweep, [[W + 50, -50]], [[-50, -50]], [sweep[0]]]).astype(np.int32)], 1)
cut[:int(174 * K)] = 1
mask &= cut > 0

# ───────── tone ─────────
g = cv2.cvtColor(photo, cv2.COLOR_BGR2GRAY)
g = cv2.bilateralFilter(g, 5, 18, 3)
g = up(g).astype(np.float32)
inside = g[mask]
lo, hi = np.percentile(inside, [2, 97])
tone = np.clip((g - lo) / (hi - lo), 0, 1)
# bring out the modelling that strong sun flattens
local = cv2.GaussianBlur(tone * mask, (0, 0), 34) / np.maximum(cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 34), 1e-3)
fine = cv2.GaussianBlur(tone * mask, (0, 0), 9) / np.maximum(cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 9), 1e-3)
tone = np.clip(tone ** 0.9 + (tone - local) * 0.35 + (tone - fine) * 1.2 - 0.045, 0, 1)
tone = cv2.GaussianBlur(tone.astype(np.float32), (0, 0), 1.6)
dark = 1 - tone

# ───────── which way the strokes run ─────────
s = cv2.GaussianBlur(g, (0, 0), 3)
gx, gy = cv2.Sobel(s, cv2.CV_32F, 1, 0), cv2.Sobel(s, cv2.CV_32F, 0, 1)
gx[~mask] = 0
gy[~mask] = 0
c2, s2 = gx * gx - gy * gy, 2 * gx * gy                 # doubled angle, so opposite gradients agree
mag = np.sqrt(np.hypot(c2, s2)) + 1e-6
c2, s2 = c2 / mag, s2 / mag                             # weighted by strength, not its square
C = S = 0
for sig, w in ((8, 1.0), (22, 1.0), (60, 0.8)):
    C = C + w * cv2.GaussianBlur(c2, (0, 0), sig)
    S = S + w * cv2.GaussianBlur(s2, (0, 0), sig)
# where there is little to follow, lean to a slanting hand
C += 2.2 * np.cos(2 * np.radians(-35))
S += 2.2 * np.sin(2 * np.radians(-35))
theta = 0.5 * np.arctan2(S, C) + np.pi / 2
theta_x = theta + np.radians(62)

shapes = []


def fmt(v):
    return str(int(round(v)))


def ribbon(line, w):
    """A stroke with a changing width, as one closed outline."""
    t = np.gradient(line, axis=0)
    t /= np.maximum(np.hypot(t[:, 0], t[:, 1])[:, None], 1e-6)
    nrm = np.stack([-t[:, 1], t[:, 0]], 1) * w[:, None] / 2
    ring = np.round(np.vstack([line + nrm, (line - nrm)[::-1]]) * 5).astype(int)
    d = np.diff(ring, axis=0)
    d = d[np.any(d != 0, axis=1)]
    return "M%d %dl" % tuple(ring[0]) + " ".join("%d %d" % (a, b) for a, b in d).replace(" -", "-") + "z"


# the face is small and matters most, so it is worked with a finer tool
fy, fx = np.mgrid[0:H, 0:W]
face = np.clip(1.25 - np.hypot((fx / K + X0 - 436) / 62, (fy / K + Y0 - 55) / 72), 0, 0.5) * 2
tool = cv2.GaussianBlur((1 - 0.3 * face).astype(np.float32), (0, 0), 12)


def engrave(angle, gate, sep_of, width_of, step=4.0, min_len=18, max_len=520):
    """Evenly spaced strokes along a field; closer together where sep_of says so."""
    cell = 6
    grid = {}
    count = 0

    def clear(x, y, d):
        r = int(d // cell) + 1
        cx, cy = int(x // cell), int(y // cell)
        for i in range(cx - r, cx + r + 1):
            for k in range(cy - r, cy + r + 1):
                for (px, py) in grid.get((i, k), ()):
                    if (px - x) ** 2 + (py - y) ** 2 < d * d:
                        return False
        return True

    def ok(x, y):
        return 0 <= x < W - 1 and 0 <= y < H - 1 and mask[int(y), int(x)] and gate[int(y), int(x)]

    def walk(x, y, sign):
        pts, a = [], angle[int(y), int(x)]
        ux, uy = np.cos(a) * sign, np.sin(a) * sign
        while len(pts) * step < max_len:
            a = angle[int(y), int(x)]
            vx, vy = np.cos(a), np.sin(a)
            if vx * ux + vy * uy < 0:
                vx, vy = -vx, -vy
            if vx * ux + vy * uy < 0.75:
                break
            ux, uy = vx, vy
            x, y = x + ux * step, y + uy * step
            if not ok(x, y) or not clear(x, y, sep_of(dark[int(y), int(x)]) * tool[int(y), int(x)] * 0.62):
                break
            pts.append((x, y))
        return pts

    seeds = [(x, y) for y in range(3, H, 5) for x in range(3, W, 5)]
    seeds = [seeds[i] for i in rng.permutation(len(seeds))]
    seeds.sort(key=lambda q: -round(dark[q[1], q[0]] * 6))
    for x, y in seeds:
        if not ok(x, y) or not clear(x, y, sep_of(dark[y, x]) * tool[y, x]):
            continue
        line = walk(x, y, -1)[::-1] + [(x, y)] + walk(x, y, 1)
        if len(line) * step < min_len:
            continue
        for p in line:
            grid.setdefault((int(p[0] // cell), int(p[1] // cell)), []).append(p)
        L = np.array(line)
        L = L[np.unique(np.r_[np.arange(0, len(L), 3), len(L) - 1])]
        w = np.array([width_of(dark[int(b), int(a)]) * tool[int(b), int(a)] for a, b in L])
        ends = np.minimum(np.arange(len(L)), np.arange(len(L))[::-1])
        w = w * np.clip(0.25 + ends * 0.5, 0, 1)
        shapes.append(ribbon(L, w))
        count += 1
    return count


a = engrave(theta, dark > 0.13, lambda d: float(np.interp(d, [0.13, 0.4, 0.9], [9.0, 6.6, 5.4])), lambda d: float(np.interp(d, [0.13, 0.4, 0.7, 1], [0.8, 1.7, 2.9, 4.2])), step=3.0)
b = engrave(theta_x, dark > 0.4, lambda d: float(np.interp(d, [0.4, 0.9], [8.4, 5.8])), lambda d: float(np.interp(d, [0.4, 0.7, 1], [0.8, 1.9, 3.4])), min_len=14, max_len=130)

# ───────── the edges, drawn over the top ─────────
fg = np.where(mask, g, cv2.GaussianBlur(g * mask, (0, 0), 6) / np.maximum(cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 6), 0.05))
fg = fg.astype(np.float32)
fine_e = cv2.GaussianBlur(fg, (0, 0), 2.2) - cv2.GaussianBlur(fg, (0, 0), 3.6)
wide_e = cv2.GaussianBlur(fg, (0, 0), 3.6) - cv2.GaussianBlur(fg, (0, 0), 6.0)
near = np.minimum(fine_e * 1.25, wide_e)
# smoothed along the edge and not across it, so a line stays a line instead of a row of blots
sx, sy = cv2.Sobel(cv2.GaussianBlur(fg, (0, 0), 2.4), cv2.CV_32F, 1, 0), cv2.Sobel(cv2.GaussianBlur(fg, (0, 0), 2.4), cv2.CV_32F, 0, 1)
ta = 0.5 * np.arctan2(cv2.GaussianBlur(2 * sx * sy, (0, 0), 6), cv2.GaussianBlur(sx * sx - sy * sy, (0, 0), 6)) + np.pi / 2
tx, ty = np.cos(ta).astype(np.float32), np.sin(ta).astype(np.float32)
yy_, xx_ = np.mgrid[0:H, 0:W].astype(np.float32)
total, weight = near.copy(), 1.0
for sign in (-1, 1):
    px, py, ox, oy = xx_.copy(), yy_.copy(), tx * sign, ty * sign
    for i in range(1, 15):
        px, py = px + ox, py + oy
        nx, ny = cv2.remap(tx, px, py, cv2.INTER_LINEAR), cv2.remap(ty, px, py, cv2.INTER_LINEAR)
        flip = np.where(nx * ox + ny * oy < 0, -1, 1).astype(np.float32)
        ox, oy = nx * flip, ny * flip
        wt = float(np.exp(-i * i / 98))
        total += wt * cv2.remap(near, px, py, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        weight += wt / 1.0
near = total / weight
core = cv2.erode(mask.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
force = np.where(core, -near, 0)
bones = skeletonize(force > 0.55)
# follow each bone from end to end, then ink it as one tapering stroke
left = {(x, y) for y, x in zip(*np.where(bones))}
around = [(1, 0), (0, 1), (-1, 0), (0, -1), (1, 1), (-1, 1), (-1, -1), (1, -1)]


def follow(q, back=None):
    out_ = []
    while True:
        nxt = [(q[0] + a_, q[1] + b_) for a_, b_ in around if (q[0] + a_, q[1] + b_) in left]
        if not nxt:
            return out_
        if len(out_) > 4:                 # at a fork, go straight on
            hx, hy = q[0] - out_[-5][0], q[1] - out_[-5][1]
            nxt.sort(key=lambda z: -((z[0] - q[0]) * hx + (z[1] - q[1]) * hy) / np.hypot(z[0] - q[0], z[1] - q[1]))
        q = nxt[0]
        for z in nxt:
            left.discard(z)
        out_.append(q)


edges = []
order = sorted(left, key=lambda z: sum((z[0] + a_, z[1] + b_) in left for a_, b_ in around))
for z in order:
    if z not in left:
        continue
    left.discard(z)
    line = [z] + follow(z)
    line = follow(z)[::-1] + line
    if len(line) < 16:
        continue
    L = np.array(line, float)
    f_ = np.array([force[int(b_), int(a_)] for a_, b_ in line])
    near_face = tool[int(L[len(L) // 2, 1]), int(L[len(L) // 2, 0])] < 0.85
    if f_.max() < (1.2 if near_face else 2.0) or f_.max() * len(line) < (50 if near_face else 95):
        continue
    m = min(7, len(L) // 3)
    ker = np.hanning(2 * m + 3)[1:-1]
    ker /= ker.sum()
    L = np.stack([np.convolve(np.r_[2 * L[0, i] - L[m:0:-1, i], L[:, i], 2 * L[-1, i] - L[-2:-m - 2:-1, i]], ker, "valid") for i in (0, 1)], 1)
    f_ = np.convolve(np.pad(f_, m, mode="edge"), ker, "valid")
    pick = np.unique(np.r_[np.arange(0, len(L), 5), len(L) - 1])
    L, f_ = L[pick], f_[pick]
    ends = np.minimum(np.arange(len(L)), np.arange(len(L))[::-1])
    w = np.interp(f_, [0.5, 1.5, 4, 9], [1.0, 2.0, 4.4, 7.0]) * np.clip(0.2 + ends * 0.27, 0, 1)
    edges.append(ribbon(L, w))
kept = len(edges)
d = edges

# ───────── outline and white marble behind ─────────
cs, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
o = max(cs, key=cv2.contourArea)[:, 0, :].astype(float)
k = 9
o = np.stack([np.convolve(np.r_[o[-k:, i], o[:, i], o[:k, i]], np.ones(2 * k + 1) / (2 * k + 1), "valid") for i in (0, 1)], 1)
o5 = np.round(o[::6] * 5).astype(int)
paper = "M" + "L".join("%d %d" % tuple(p) for p in o5) + "z"

# ───────── the socle and plinth, in the same hand ─────────
F = 'font-family="Trajan Pro,Cinzel,Georgia,\'Times New Roman\',serif"'
cx, top = int((448 - X0) * K), int((286 - Y0) * K)
base = []


def stroke(d_, w=3, o_=1, fill="none"):
    base.append(f'<path d="{d_}" fill="{fill}" stroke-width="{w}"' + (f' opacity="{o_}"' if o_ < 1 else "") + "/>")


def shade(y0, y1, half0, half1, n, light=-0.35):
    """Upright strokes round a turned moulding, crowding toward its dark side."""
    for i in range(n + 1):
        u = -1 + 2 * i / n
        dk = abs(u - light) ** 1.6
        if dk < 0.12:
            continue
        x_a, x_b = cx + half0 * np.sin(u * 1.5), cx + half1 * np.sin(u * 1.5)
        stroke(f"M{fmt(x_a)} {fmt(y0 + 3)}Q{fmt((x_a + x_b) / 2 - u * 5)} {fmt((y0 + y1) / 2)} {fmt(x_b)} {fmt(y1 - 3)}", round(0.9 + 1.9 * min(1, dk), 1))


y = top - 14
stroke(f"M{cx-120} {y}Q{cx-52} {y+34} {cx-74} {y+92}Q{cx-84} {y+112} {cx-122} {y+120}H{cx+122}Q{cx+84} {y+112} {cx+74} {y+92}Q{cx+52} {y+34} {cx+120} {y}z", 4, 1, "#fff")
shade(y + 14, y + 96, 74, 72, 40)
shade(y + 98, y + 118, 84, 112, 40)
stroke(f"M{cx-78} {y+92}Q{cx} {y+104} {cx+78} {y+92}", 3)
y += 120
for hw, h in ((150, 20), (190, 26)):
    stroke(f"M{cx-hw} {y}H{cx+hw}V{y+h}H{cx-hw}z", 4, 1, "#fff")
    for i in range(int(hw * 2 / 7)):
        x = cx - hw + 5 + i * 7
        if x > cx - hw * 0.35:
            stroke(f"M{fmt(x)} {fmt(y+h*0.35+rng.uniform(-2,2))}l-4 {fmt(h*0.58)}", round(0.9 + 1.3 * (x - cx + hw) / (2 * hw), 1))
    y += h
bh = 150
stroke(f"M{cx-250} {y}H{cx+250}V{y+bh}H{cx-250}z", 5, 1, "#fff")
stroke(f"M{cx-228} {y+20}H{cx+228}V{y+bh-20}H{cx-228}z", 3)
stroke(f"M{cx-221} {y+27}H{cx+221}V{y+bh-27}H{cx-221}z", 1.4)
for i in range(23):
    stroke(f"M{cx+248} {y+4+i*6.4:.0f}l-18 {8+rng.uniform(-2,2):.0f}", 1.6)
    stroke(f"M{cx-246} {y+4+i*6.4:.0f}l12 5", 1)
for i in range(74):
    x = cx - 224 + i * 6.1
    stroke(f"M{fmt(x)} {fmt(y+bh-3)}l5-{fmt(12+rng.uniform(-2,2))}", 1.3)
for i in range(60):                      # a little grain and weather in the panel
    x, yy = cx + rng.uniform(-212, 212), y + rng.choice([rng.uniform(32, 42), rng.uniform(bh - 42, bh - 32)])
    stroke(f"M{fmt(x)} {fmt(yy)}l{fmt(rng.uniform(5, 16))} {fmt(rng.uniform(-2, 2))}", 1, 0.8)
base.append(f'<text x="{cx+4}" y="{y+97}" {F} font-size="66" letter-spacing="13" text-anchor="middle" fill="#2e2018" stroke="none">CICERO</text>')
y += bh
stroke(f"M{cx-272} {y}H{cx+272}V{y+24}H{cx-272}z", 5, 1, "#fff")
for i in range(76):
    x = cx - 262 + i * 7.1
    stroke(f"M{fmt(x)} {fmt(y+7)}l-4 13", round(0.9 + 1.4 * i / 76, 1))
y += 24
for i in range(5):
    stroke(f"M{fmt(cx-262+rng.uniform(-20,10))} {fmt(y+8+i*5)}H{fmt(cx+300-i*24+rng.uniform(-14,14))}", round(2.2 - i * 0.35, 1), 0.8)

xs, ys = np.where(mask.any(0))[0], np.where(mask.any(1))[0]
x0, x1, y0 = xs[0] - 10, xs[-1] + 10, ys[0] - 10
h = int(top + (y + 34 - top) * 0.92 - y0)
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0} {y0} {x1-x0} {h}" fill="none" stroke="#2e2018" stroke-linecap="round" stroke-linejoin="round">\n'
       + f'<g transform="translate({cx} {top}) scale(.92) translate({-cx} {-top})">\n' + "\n".join(base) + "\n</g>" + f'\n<g transform="scale(.2)" fill="#2e2018" stroke="none">\n<path fill="#fff" stroke="#2e2018" stroke-width="17" d="{paper}"/>\n'
       + "\n".join(f'<path d="{"".join(shapes[i:i+200])}"/>' for i in range(0, len(shapes), 200))
       + f'\n<path d="{"".join(d)}"/>\n</g>\n</svg>\n')
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img", "cicero.svg")
open(out, "w", encoding="utf8").write(svg)
print(f"{a} strokes, {b} crossed, {kept} edges, {len(svg)/1024:.0f} KB, viewBox {x1-x0} x {h}")

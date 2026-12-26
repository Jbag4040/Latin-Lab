/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Draws img/college.svg and img/laurel.svg: the scene and the corners behind the puzzles, in the
 * manner of an old engraving, to sit with the bust of Cicero (tools/build-bust.py). Tone is made
 * the way an engraver makes it, by ruling lines closer and crossing them. The light comes from the
 * upper left. All original line work.
 *
 *   node tools/build-sketch.js
 */
"use strict";
const fs = require("fs"), path = require("path");
let seed = 11, out = [], pen = new Map();
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const j = (a) => (rnd() - 0.5) * 2 * a, f = (n) => String(Math.round(n * 10) / 10), FONT = `font-family="Trajan Pro,Cinzel,Georgia,'Times New Roman',serif"`;
/* Strokes of one weight are gathered into one path, until something opaque has to go on top. */
const flush = () => { for (const [w, d] of pen) out.push(`<path d="${d.join("")}" stroke-width="${w}"/>`); pen = new Map(); };
const S = (d, w = 0.8) => { const k = Math.round(w * 10) / 10; if (!pen.has(k)) pen.set(k, []); pen.get(k).push(d); };
const solid = (d, w = 1, fill = "#fff") => { flush(); out.push(`<path d="${d}" stroke-width="${w}" fill="${fill}"${w ? "" : ' stroke="none"'}/>`); };
const words = (t, x, y, size, gap) => { flush(); out.push(`<text x="${x}" y="${y}" ${FONT} font-size="${size}" letter-spacing="${gap}" text-anchor="middle" fill="#2e2018" stroke="none">${t}</text>`); };
/* A ruled line with the least waver in it. */
const line = (x1, y1, x2, y2, w = 0.8, a = 0.35) => S(`M${f(x1 + j(a))} ${f(y1 + j(a))}Q${f((x1 + x2) / 2 + j(a * 1.6))} ${f((y1 + y2) / 2 + j(a * 1.6))} ${f(x2 + j(a))} ${f(y2 + j(a))}`, w);
const tick = (x, y, dx, dy, w = 0.5) => S(`M${f(x)} ${f(y)}l${f(dx)} ${f(dy)}`, w);
/* Even tone in a box: slanting strokes; dark 0..1 closes them up, thickens them and crosses them. */
function tone(x, y, w, h, dark = 0.5, slope = 0.7, inside = null) {
  const gap = 5.4 - 3.2 * dark, wd = 0.45 + 0.45 * dark;
  const run = (sl) => {
    for (let t = -h * Math.abs(sl); t < w; t += gap * (0.85 + rnd() * 0.3)) {
      let a = null;                                   // walk down the stroke, keeping what is inside
      const n = Math.max(2, Math.round(h / 5));
      for (let i = 0; i <= n; i++) {
        const v = (i / n) * h, u = sl > 0 ? t + v * sl : t + (h - v) * -sl, on = u >= 0 && u <= w && (!inside || inside(x + u, y + v)) && !(i > 0 && rnd() < 0.03);
        if (on && !a) a = [x + u, y + v]; else if (a && (!on || i === n)) { const e = on ? [x + u, y + v] : [x + u - (sl * h) / n, y + v - h / n]; if (Math.abs(e[1] - a[1]) > 1.5) tick(a[0], a[1], e[0] - a[0] + j(0.4), e[1] - a[1] + j(0.4), wd); a = null; }
      }
    }
  };
  run(slope); if (dark > 0.62) run(-slope * 0.8);
}
const rule = (x1, x2, y, h, dark, w = 0.45) => { for (let k = 0; k < h; k += 3.4 - 2.2 * dark) { let x = x1 + rnd() * 5; while (x < x2) { const e = Math.min(x2, x + 40 + rnd() * 120); line(x, y + k, e, y + k, w, 0.2); x = e + 1 + rnd() * 4; } } };
/* Coursed stone: joints broken like brickwork, a chip here and there, some blocks toned. */
function ashlar(x, y, w, h, course = 13, block = 30, dark = 0.25) {
  for (let r = 0, yy = y; yy < y + h - 2; r++, yy += course) {
    const hh = Math.min(course, y + h - yy); line(x, yy, x + w, yy, 0.6, 0.3);
    for (let xx = x + (r % 2 ? block / 2 : 0); xx < x + w; xx += block) {
      if (xx > x + 1) line(xx, yy, xx + j(0.3), yy + hh, 0.6, 0.2);
      const bw = Math.min(block, x + w - xx), k = rnd();
      if (k < dark) tone(xx + 1.5, yy + 1.5, bw - 3, hh - 3, 0.15 + rnd() * 0.3);
      else for (let i = 0; i < 3; i++) if (bw > 9) tick(xx + 3 + rnd() * (bw - 7), yy + 2 + rnd() * (hh - 4), 1.5 + rnd() * 3, j(0.7), 0.4);
      if (bw > 9) { tick(xx + bw - 1.6, yy + 2, 0, hh - 3.4, 0.7); tick(xx + 2, yy + hh - 1.5, bw - 4, 0, 0.6); }
    }
  }
}

const G = 760, L = 150, R = 666, T = 430, BASE = G - 70;

/* ───────── the sky, far hills, and an aqueduct ───────── */
for (const [cx, cy, w, n] of [[118, 298, 96, 9], [676, 286, 118, 10], [560, 262, 60, 5], [236, 268, 54, 4]])
  for (let i = 0; i < n; i++) { const u = i / (n - 1), half = w * Math.sin(Math.PI * (0.18 + 0.7 * u)) * (0.7 + rnd() * 0.3); let x = cx - half; while (x < cx + half) { const e = Math.min(cx + half, x + 14 + rnd() * 50); S(`M${f(x)} ${f(cy + i * 4.6)}q${f((e - x) / 2)} ${f(j(2.2) - 1)} ${f(e - x)} ${f(j(0.8))}`, 0.4 + u * 0.25); x = e + 3 + rnd() * 9; } }
for (const [x, y, k] of [[300, 290, 1], [318, 282, 0.8], [508, 296, 0.9], [334, 296, 0.6]]) S(`M${x - 7 * k} ${y - 2 * k}q${4 * k} ${-4 * k} ${7 * k} ${2 * k}q${3 * k} ${-6 * k} ${8 * k} ${-3 * k}`, 0.9);
const hill = (x) => 478 - 26 * Math.sin((x + 60) / 74) - 12 * Math.sin(x / 31);
for (const [a, b] of [[4, 146], [670, 812]]) {
  let d = ""; for (let x = a; x <= b; x += 6) d += `${d ? "L" : "M"}${x} ${f(hill(x))}`; S(d, 0.8);
  for (let x = a; x < b; x += 3) if (rnd() < 0.8) tick(x, hill(x) + 2 + rnd() * 3, 4 + rnd() * 4, 10 + rnd() * 26, 0.4);
}
{ const y = 470; solid(`M4 ${y}H146V${y + 34}H4z`, 0); line(4, y, 146, y, 0.9); line(4, y + 4, 146, y + 4, 0.6);
  for (let x = 6; x < 140; x += 14) { S(`M${x} ${y + 36}V${y + 14}a5 5 0 0 1 10 0V${y + 36}`, 0.8); tone(x + 0.6, y + 10, 8.6, 25, 0.55, 0.5, (u, v) => v > y + 14 || Math.hypot(u - x - 5, v - y - 14) < 4.6); } rule(4, 146, y + 1, 3, 0.7, 0.4); }

/* ───────── trees ───────── */
/* Foliage is small curls, close and heavy on the side away from the light. */
function curls(cx, cy, rx, ry, n, size, edge) {
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()), x = Math.cos(a) * r, y = Math.sin(a) * r, d = Math.max(0, Math.min(1, 0.5 + 0.42 * (x + y * 0.8) + j(0.18)));
    if (d < 0.3 && rnd() < 0.5) continue;
    const s = size * (0.7 + rnd() * 0.6), px = cx + x * rx, py = cy + y * ry;
    if (edge && !edge(px, py)) continue;
    S(`M${f(px - s)} ${f(py)}q${f(s * 0.4)} ${f(-s)} ${f(s)} ${f(-s * 0.2)}q${f(s * 0.5)} ${f(-s * 0.9)} ${f(s)} ${f(s * 0.3)}`, 0.4 + 0.75 * d);
    if (d > 0.68) tick(px - s * 0.5, py + 1, s * 0.9, s * 0.8, 0.8);
  }
}
function cypress(x, y, h, r) {
  const wide = (v) => r * Math.sin(Math.PI * Math.pow(Math.max(0, Math.min(1, (v - (y - h)) / h)), 0.72) * 0.93 + 0.05);
  let d = `M${x} ${y - h}`; for (let v = y - h; v <= y; v += 6) d += `L${f(x + wide(v) + j(1.2))} ${f(v)}`; for (let v = y; v >= y - h; v -= 6) d += `L${f(x - wide(v) + j(1.2))} ${f(v)}`;
  solid(d + "z", 0.7);
  line(x - 2, y - 2, x - 2, y + 14, 1.4); line(x + 2, y - 2, x + 2, y + 14, 1.8);
  for (let i = 0; i < h * 4.2; i++) { const v = y - rnd() * h, w = wide(v), u = j(1), px = x + u * w, dk = 0.5 + u * 0.5; if (dk < 0.35 && rnd() < 0.55) continue; S(`M${f(px)} ${f(v)}q${f(-1.6 + u * 2.4)} ${f(-3.4)} ${f(u * 1.2 + j(1))} ${f(-6 - rnd() * 4)}`, 0.4 + 0.8 * dk); }
}
cypress(42, 520, 196, 17); cypress(106, 520, 132, 12); cypress(776, 520, 172, 16);
{ const x = 712, y = 520;                         // an umbrella pine
  solid(`M${x - 4} ${y}Q${x} ${y - 50} ${x - 1} ${y - 86}L${x + 4} ${y - 86}Q${x + 7} ${y - 50} ${x + 6} ${y}z`, 1);
  for (let v = y - 80; v < y; v += 3.2) tick(x + 1 + j(1), v, 4, 2.4, 0.7);
  for (const [a, b] of [[-34, -118], [-16, -122], [20, -124], [40, -116]]) S(`M${x + 1} ${y - 82}Q${x + a * 0.4} ${y - 96} ${x + a} ${y + b}`, 1.3);
  for (const [dx, dy, rx, ry] of [[-34, -124, 30, 13], [36, -122, 32, 13], [2, -138, 46, 18]]) { solid(`M${x + dx - rx} ${y + dy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`, 0); curls(x + dx, y + dy, rx, ry, 210, 3.6); } }

/* ───────── wings: a tiled arcade on either side ───────── */
function wing(x0, x1) {
  const top = 545, base = G - 14, n = 2, w = (x1 - x0) / n;
  solid(`M${x0 - 4} ${top - 34}H${x1 + 4}V${base}H${x0 - 4}z`, 0);
  for (let row = 0; row < 3; row++) for (let x = x0 - 3; x < x1; x += 7.6) { const y = top - 34 + row * 7; S(`M${f(x)} ${f(y + 7)}q0 -7 3.8 -7q3.8 0 3.8 7`, 0.8); tick(x + 5, y + 2, 1.4, 4.6, 0.8); tick(x + 3.8, y + 1.4, 1.2, 5, 0.4); }
  line(x0 - 4, top - 34, x1 + 4, top - 34, 1.3); line(x0 - 4, top - 13, x1 + 4, top - 13, 1.1); line(x0 - 2, top - 8, x1 + 2, top - 8, 0.8); rule(x0 - 2, x1 + 2, top - 7, 5, 0.75);
  for (let x = x0; x < x1 - 2; x += 5.4) S(`M${f(x)} ${top - 1}v5h3v-5`, 0.6);
  line(x0, top - 1, x1, top - 1, 1); ashlar(x0, top + 6, x1 - x0, base - top - 6, 12, 25, 0.2);
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w + 8, b = x0 + (i + 1) * w - 8, r = (b - a) / 2, s = top + 32 + r, cx = (a + b) / 2;
    solid(`M${f(a - 6)} ${base}V${f(s)}A${f(r + 6)} ${f(r + 6)} 0 0 1 ${f(b + 6)} ${f(s)}V${base}z`, 1);
    for (let k = 0; k <= 10; k++) { const q = Math.PI + (k / 10) * Math.PI, c = Math.cos(q), t = Math.sin(q); line(cx + c * r, s + t * r, cx + c * (r + 6), s + t * (r + 6), 0.8, 0.1); }
    solid(`M${f(cx - 4)} ${f(s - r - 9)}h8l-1.6 12h-4.8z`, 0.9); for (let k = 0; k < 4; k++) tick(cx + 0.6 + k * 0.7, s - r - 7, 0, 9, 0.5);
    for (const e of [a - 6, b]) { line(e, s, e + 6, s, 1); line(e, s + 3, e + 6, s + 3, 0.6); for (let v = s + 6; v < base - 4; v += 2.8) tick(e + 2.4, v, 3.4, 1, e > a ? 0.6 : 0.4); }
    S(`M${f(a)} ${base}V${f(s)}A${f(r)} ${f(r)} 0 0 1 ${f(b)} ${f(s)}V${base}`, 1.3);
    /* inside: a dark passage with a far doorway, and a statue in its niche */
    const inn = (u, v) => u > a + 1 && u < b - 1 && (v > s || Math.hypot(u - cx, v - s) < r - 1);
    tone(a, s - r, b - a, base - s + r - 14, 0.5, 0.5, inn); for (let k = 0; k < 4; k++) tone(a, s - r, b - a, r + 12 + k * 24, 0.5 - k * 0.05, 0.7 + k * 0.12, inn); tone(a, s, 11, base - s - 10, 0.8, 0.6, inn);
    for (let k = 1; k < 4; k++) S(`M${f(cx - r + k * 4)} ${f(s)}A${f(r - k * 4)} ${f(r - k * 4)} 0 0 1 ${f(cx + r - k * 4)} ${f(s)}`, 0.5);
    solid(`M${f(cx - 7)} ${base - 2}v-14h14v14zM${f(cx - 6)} ${base - 16}q-3 -26 -1 -38q1 -7 5 -8q-3 -3 -2 -7q2 -6 6 -3q3 4 0 10q6 2 6 9q2 14 -1 37z`, 0.9);
    for (let k = 0; k < 6; k++) S(`M${f(cx - 4 + k * 1.9)} ${f(base - 50 + k * 3)}q${f(1.6 + k * 0.2)} 16 ${f(j(1))} ${f(30 - k * 3)}`, 0.5 + k * 0.09);
    for (let k = 0; k < 5; k++) tick(cx + 1, base - 14 + k * 2.6, 5, 0, 0.6);
    rule(a + 1, b - 1, base - 1.5, 1.5, 0.5);
  }
  solid(`M${x0 - 6} ${base}H${x1 + 6}V${base + 7}H${x0 - 6}z`, 1.1); rule(x0 - 4, x1 + 4, base + 4, 3, 0.7);
}
wing(20, 126); wing(690, 796);

/* ───────── the porch: wall, doors, windows ───────── */
solid(`M${L} ${T}H${R}V${BASE}H${L}z`, 0);
ashlar(L + 6, T + 10, R - L - 12, BASE - T - 10, 15, 36, 0.35);
{ // the great door, panelled and studded, under an arch with a shell in it
  solid(`M346 ${BASE}V540H470V${BASE}z`, 1.2); for (const x of [349, 353, 463, 467]) line(x, BASE, x, 546, 0.7);
  solid(`M340 540H476V531H340zM336 531H480V526H336z`, 1); for (let x = 342; x < 474; x += 4) tick(x, 533, 0, 5, 0.6); rule(342, 474, 527, 3, 0.8);
  solid(`M356 526Q408 468 460 526z`, 1.1); S("M364 526Q408 478 452 526", 0.7);
  for (let k = -5; k <= 5; k++) S(`M408 525Q${f(408 + k * 4.4)} ${f(512 - (5 - Math.abs(k)))} ${f(408 + k * 7.6)} ${f(523 - 6.1 * (5.6 - Math.abs(k)) + 6)}`, 0.8 + Math.max(0, k) * 0.08);
  solid(`M357 ${BASE}V546H459V${BASE}z`, 1.1); line(408, 546, 408, BASE, 1.4); line(410.5, 546, 410.5, BASE, 0.7);
  for (const x of [363, 415]) for (const y of [552, 598, 644]) {
    S(`M${x} ${y}h39v39h-39zM${x + 4} ${y + 4}h31v31h-31z`, 0.9); tone(x + 5, y + 5, 29, 29, 0.62); tone(x, y, 4, 39, 0.9); tone(x, y + 35, 39, 4, 0.6);
    solid(`M${x + 19.5} ${y + 11}a8 8 0 1 0 .1 0z`, 0.9); S(`M${x + 19.5} ${y + 14}a5 5 0 1 0 .1 0`, 0.7); for (let k = 0; k < 6; k++) tick(x + 20 + k, y + 24 - k * 0.6, 2, -3, 0.6);
    for (const [u, v] of [[2, 2], [37, 2], [2, 37], [37, 37]]) S(`M${x + u - 0.6} ${y + v}h1.2`, 1.6);
  }
  tone(357, 546, 102, 12, 0.85); tone(357, 546, 8, BASE - 546, 0.7); }
for (const x of [205, 555]) { // side windows: pedimented, with a lattice
  solid(`M${x - 5} 632V556H${x + 61}V632z`, 1); solid(`M${x - 9} 556L${x + 28} 536L${x + 65} 556z`, 1.1); S(`M${x + 2} 553L${x + 28} 539.5L${x + 54} 553z`, 0.6); tone(x + 4, 541, 48, 12, 0.5, 0.7, (u, v) => v > 540 + Math.abs(u - x - 28) * 0.5);
  solid(`M${x} 630V562H${x + 56}V630z`, 1); tone(x, 562, 56, 68, 0.72); for (let k = 1; k < 5; k++) { solid(`M${x + k * 11.2 - 0.8} 562h1.6v68h-1.6z`, 0.4); } for (let k = 1; k < 5; k++) solid(`M${x} ${562 + k * 13.6}h56v1.6h-56z`, 0.4);
  solid(`M${x - 9} 632H${x + 65}V638H${x - 9}z`, 1); rule(x - 7, x + 63, 635, 3, 0.7);
}
/* the porch roof throws the top of the wall into shadow, deepest at the top */
tone(L + 4, T + 1, R - L - 8, 26, 0.95, 0.9); tone(L + 4, T + 20, R - L - 8, 36, 0.6, 0.9); tone(L + 4, T + 48, R - L - 8, 34, 0.28, 0.9);
/* and each column throws its own to the right */
const N = 6, cols = Array.from({ length: N }, (_, i) => L + 20 + (i * (R - L - 40)) / (N - 1));
for (const x of cols.slice(0, -1)) tone(x + 12, T + 30, 15, BASE - T - 34, 0.55, 0.4);

/* ───────── columns, Corinthian ───────── */
function column(x, top, bottom, r) {
  const t = r * 0.86, cap = 30, shaft = top + cap;
  solid(`M${f(x - t)} ${shaft}Q${f(x - r * 1.05)} ${(shaft + bottom) / 2} ${f(x - r)} ${bottom - 14}H${f(x + r)}Q${f(x + r * 1.05)} ${(shaft + bottom) / 2} ${f(x + t)} ${shaft}z`, 1.1);
  /* flutes, foreshortened toward the edges; each is a groove with a dark left lip */
  for (let k = -5; k <= 5; k++) {
    const u = Math.sin((k / 5.6) * 1.45), a = x + u * t, b = x + u * r, w = 0.5 + 0.5 * Math.max(0, u + 0.35);
    S(`M${f(a)} ${shaft + 6}Q${f(x + u * r * 1.05)} ${(shaft + bottom) / 2} ${f(b)} ${bottom - 18}`, w); S(`M${f(a)} ${shaft + 6}q1.1 -3 2.2 0`, 0.5);
    if (u > 0.05) S(`M${f(a + 1)} ${shaft + 8}Q${f(x + u * r * 1.05 + 1)} ${(shaft + bottom) / 2} ${f(b + 1)} ${bottom - 20}`, 0.4 + u * 0.7);
  }
  for (let y = shaft + 4; y < bottom - 18; y += 2.7) { tick(x + r * 0.42 + j(0.6), y, r * 0.52, 1.6, 0.5); if (y < shaft + 60) tick(x - t + 1, y, 2 * t - 3, 1.8, 0.4 + 0.3 * (1 - (y - shaft) / 60)); }
  for (let i = 0; i < 6; i++) tick(x + j(r * 0.7), shaft + 30 + rnd() * (bottom - shaft - 70), 1 + rnd() * 2, 2 + rnd() * 3, 0.5);
  /* capital */
  solid(`M${f(x - t)} ${shaft}Q${f(x - t)} ${top + 14} ${f(x - r * 1.5)} ${top + 6}H${f(x + r * 1.5)}Q${f(x + t)} ${top + 14} ${f(x + t)} ${shaft}z`, 0.9);
  tone(x + 2, top + 8, r * 1.1, cap - 9, 0.75, 0.6, (u, v) => u - x < t + (shaft - v) * 0.16);
  const leaf = (cx, y, w, h, lean) => { solid(`M${f(cx - w)} ${f(y)}Q${f(cx - w * 1.5 + lean)} ${f(y - h * 0.7)} ${f(cx - w * 0.6 + lean)} ${f(y - h)}Q${f(cx + lean * 1.8)} ${f(y - h * 1.3)} ${f(cx + w * 0.7 + lean)} ${f(y - h * 0.95)}Q${f(cx + w * 1.5 + lean)} ${f(y - h * 0.6)} ${f(cx + w)} ${f(y)}z`, 0.7); S(`M${f(cx)} ${f(y)}Q${f(cx + lean * 0.4)} ${f(y - h * 0.6)} ${f(cx + lean)} ${f(y - h * 0.92)}`, 0.6); for (let k = 1; k < 4; k++) { const v = y - (h * k) / 4.4; tick(cx + lean * 0.3, v, -w * 0.8, -2, 0.4); tick(cx + lean * 0.3, v, w * 0.8, -2, 0.6); } };
  for (const s of [-1, 1]) { leaf(x + s * r * 0.45, shaft - 2, 3, 17, s * 2.4); S(`M${f(x + s * 3)} ${top + 16}Q${f(x + s * r * 0.8)} ${top + 14} ${f(x + s * r * 1.32)} ${top + 7}q${f(s * 3)} 2 ${f(s * 1)} 5q${f(-s * 2.4)} 1.6 ${f(-s * 2.6)} -1.2`, 1); S(`M${f(x + s * 1)} ${top + 14}q${f(s * 5)} -5 ${f(s * 4)} -1q${f(-s * 2)} 1.6 ${f(-s * 2.4)} -.6`, 0.7); }
  for (const u of [-0.72, 0, 0.72]) leaf(x + u * r, shaft, 3.1, 11, u * 2.4);
  solid(`M${f(x - r * 1.55)} ${top}H${f(x + r * 1.55)}V${top + 5}Q${f(x)} ${top + 7.5} ${f(x - r * 1.55)} ${top + 5}z`, 1); S(`M${f(x - 2)} ${top + 3.4}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`, 0.8); tick(x + 6, top + 2.6, r, 0, 0.6);
  S(`M${f(x - t - 1)} ${shaft + 1.6}H${f(x + t + 1)}`, 1.2);
  /* base: torus, scotia, torus, plinth */
  for (const [y, w, h] of [[bottom - 18, 1.12, 4], [bottom - 11, 1.28, 5]]) { solid(`M${f(x - r * w)} ${y}H${f(x + r * w)}q2.6 ${h / 2} 0 ${h}H${f(x - r * w)}q-2.6 ${-h / 2} 0 ${-h}z`, 0.9); for (let k = 0; k < 9; k++) tick(x + (k / 9) * r * w, y + 0.8, 0.5, h - 1.4, 0.4 + k * 0.06); }
  solid(`M${f(x - r * 1.45)} ${bottom - 6}H${f(x + r * 1.45)}V${bottom}H${f(x - r * 1.45)}z`, 1); tone(x + 1, bottom - 5, r * 1.4, 4, 0.7);
}
for (const x of cols) column(x, T, BASE, 13);

/* ───────── steps, and a brazier on a block at either end ───────── */
for (let i = 0; i < 5; i++) {
  const y = BASE + i * 14, e = i * 11, a = L - 14 - e, b = R + 14 + e;
  solid(`M${a} ${y}H${b}V${y + 14}H${a}z`, 1); rule(a + 2, b - 2, y + 1.6, 3, 0.95); rule(a + 2, b - 2, y + 5, 7, 0.1, 0.4);
  for (let x = a + 30 + (i % 2) * 26; x < b - 10; x += 52) { line(x, y, x + j(0.4), y + 14, 0.7, 0.2); tick(x + 1.6, y + 2, 0, 9, 0.5); if (rnd() < 0.5) S(`M${f(x + 6 + rnd() * 30)} ${y}q2 3 5 0`, 0.9); }
  tone(b - 26, y + 1, 25, 12, 0.6);
}
for (const x of [104, 712]) {
  solid(`M${x - 17} ${G}V${G - 52}H${x + 17}V${G}z`, 1.1); solid(`M${x - 20} ${G - 52}h40v-6h-40zM${x - 20} ${G}h40v-6h-40z`, 1); S(`M${x - 12} ${G - 46}h24v34h-24z`, 0.7); tone(x + 1, G - 50, 15, 43, 0.6); rule(x - 18, x + 18, G - 54, 2, 0.8);
  S(`M${x} ${G - 18}q-9 -5 -8 -14M${x} ${G - 18}q9 -5 8 -14`, 0.9); for (let k = 0; k < 4; k++) { tick(x - 4 - k, G - 21 - k * 3, -3, -1, 1); tick(x + 4 + k, G - 21 - k * 3, 3, -1, 1); }
  solid(`M${x - 4} ${G - 58}q3 -5 1 -10h6q-2 5 1 10z`, 0.9); solid(`M${x - 14} ${G - 80}q2 12 14 13q12 -1 14 -13z`, 1); for (let k = 0; k < 7; k++) tick(x + k * 1.8, G - 78, -0.5, 10 - k * 1.2, 0.6);
  S(`M${x - 9} ${G - 80}q-3 -9 3 -14q0 6 4 7q-1 -10 5 -15q-1 9 4 12q2 -3 1 -6q5 7 1 16`, 0.9); S(`M${x - 3} ${G - 81}q-1 -5 3 -9q3 5 1 9`, 0.7);
  for (let k = 0; k < 3; k++) S(`M${x + 1 + k * 3} ${G - 104 - k * 3}q${f(-6 + j(2))} -9 ${f(j(3))} -17q6 -7 1 -15`, 0.4);
}

/* ───────── entablature ───────── */
solid(`M${L - 8} ${T}H${R + 8}V${T - 48}H${L - 8}z`, 1.1);
line(L - 8, T - 5, R + 8, T - 5, 0.8); line(L - 8, T - 10, R + 8, T - 10, 0.8); rule(L - 7, R + 7, T - 1.4, 1.4, 0.9); rule(L - 7, R + 7, T - 6.6, 1.4, 0.8);
for (let x = L - 5; x < R + 6; x += 4.6) S(`M${f(x)} ${T - 13.5}q1.6 3.4 3.2 0`, 0.7); line(L - 8, T - 14, R + 8, T - 14, 1);
rule(L - 6, R + 6, T - 46, 3.6, 0.9); for (let x = L - 6; x < R + 5; x += 2.2) { const g = Math.abs(x - 408) > 186; if (g) tick(x, T - 42, 0, 26, 0.4); else if (rnd() < 0.55) tick(x, T - 41.5 + rnd(), 0, 2, 0.4); }
for (const s of [-1, 1]) { const x = 408 + s * 224; solid(`M${x - 25} ${T - 17}V${T - 41}H${x + 25}V${T - 17}z`, 0.7); // a garland between two rosettes
  for (let k = 0; k <= 12; k++) { const u = k / 12, px = x - 17 + 34 * u, py = T - 35 + 26 * u * (1 - u) * 2; S(`M${f(px)} ${f(py)}q-3 1 -2 4q3 0 2 -4q3 1 2 4q-3 0 -2 -4`, 0.8); }
  for (const e of [-19, 19]) { S(`M${x + e - 2.6} ${T - 35}a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M${x + e - 0.8} ${T - 35}h1.6`, 0.9); tick(x + e - 1, T - 32, -1, 9, 0.7); tick(x + e + 1, T - 32, 1, 9, 0.7); } }
words("SCHOLA ROMANA", 414, T - 21, 24, 13);
solid(`M${L - 13} ${T - 48}H${R + 13}V${T - 57}H${L - 13}z`, 1); for (let x = L - 11; x < R + 10; x += 8) { solid(`M${f(x)} ${T - 56}h4.6v7h-4.6z`, 0.7); tick(x + 5.8, T - 55.5, 0, 6.6, 1.3); tick(x + 7, T - 55.5, 0, 6.6, 0.8); tick(x + 3.8, T - 55, 0, 5, 0.5); }
solid(`M${L - 24} ${T - 57}H${R + 24}V${T - 66}H${L - 24}z`, 1.1); for (let x = L - 21; x < R + 21; x += 6) { S(`M${f(x)} ${T - 64.5}q-.4 4.6 2.2 5q2.6 -.4 2.2 -5`, 0.6); tick(x + 5.1, T - 64, 0, 4.4, 0.6); } rule(L - 22, R + 22, T - 58.4, 1.4, 0.95);

/* ───────── pediment ───────── */
const ax = 408, ay = T - 166, ey = T - 66, eL = L - 28, eR = R + 28, up = (x) => ay + (Math.abs(x - ax) * (ey - ay)) / (ax - eL);
solid(`M${eL} ${ey}L${ax} ${ay}L${eR} ${ey}z`, 1.6);
for (const s of [-1, 1]) { const m = (d, w) => S(`M${f(ax + s * (ax - eL - d * 2.65))} ${ey}L${ax} ${f(ay + d)}`, w); m(4, 0.7); m(7, 1.1); m(15, 1);
  for (let u = 0.05; u < 0.965; u += 0.0245) { const x = ax + s * u * (ax - eL) * 0.965, y = up(x) + 8; S(`M${f(x)} ${f(y)}v5.6h3.6v-5`, 0.6); tick(x + 4.6, y + 1.4, 0, 5, 1); }
  for (let u = 0.02; u < 1; u += 0.012) tick(ax + s * u * (ax - eL), up(ax + s * u * (ax - eL)) + 4.6, s * 1.6, 1.8, s > 0 ? 0.8 : 0.5); }
const tym = (x, y) => y > up(x) + 19 && y < ey - 2; line(eL + 46, ey - 3, eR - 46, ey - 3, 0.8);
tone(eL + 40, ay + 10, eR - eL - 80, ey - ay - 14, 0.42, 0.9, tym); tone(eL + 40, ay + 10, eR - eL - 80, 90, 0.6, 0.9, (x, y) => tym(x, y) && y < up(x) + 32);
/* the owl, on a book, between branches and scrolls */
{ const y = ey - 4;
  for (const s of [-1, 1]) {
    S(`M${ax + s * 16} ${y - 3}Q${ax + s * 48} ${y - 6} ${ax + s * 58} ${y - 34}`, 1.3);
    for (let k = 0; k < 7; k++) { const u = (k + 0.6) / 7, px = ax + s * (16 + 62 * u - 20 * u * u), py = y - 3 - 31 * u * u; for (const t of [-1, 1]) { const a = -0.25 - 1.0 * u + t * 0.75, c = Math.cos(a) * s, q = Math.sin(a), l = 11 - 3 * u; solid(`M${f(px)} ${f(py)}q${f(c * l * 0.5 - q * 2.8 * s)} ${f(q * l * 0.5 + c * 2.8 * s)} ${f(c * l)} ${f(q * l)}q${f(-c * l * 0.5 + q * 2.8 * s)} ${f(-q * l * 0.5 - c * 2.8 * s)} ${f(-c * l)} ${f(-q * l)}z`, 0.7); tick(px, py, c * l * 0.8, q * l * 0.8, 0.5); } }
    const x = ax + s * 112;                                  // a pile of scrolls
    for (const [dx, dy, l] of [[0, 0, 34], [s * -4, -9, 30], [s * 3, -18, 22]]) { solid(`M${x + dx - l} ${y + dy}H${x + dx + l}V${y + dy - 9}H${x + dx - l}q-4 4.5 0 9z`, 0.9); solid(`M${x + dx + l} ${y + dy}q-4.4 -4.5 0 -9q4.4 4.5 0 9z`, 0.9); S(`M${x + dx + l} ${y + dy - 2.6}q-1.4 -2 0 -4q1.6 2 0 4`, 0.7); for (let k = 0; k < l; k += 1.6) tick(x + dx - l + 3 + k * 1.9, y + dy - 3.6 + j(0.4), 0.4, 3, 0.6); S(`M${x + dx - 3} ${y + dy}v-9M${x + dx + 1} ${y + dy}v-9`, 0.7); }
    const z = ax + s * 178; solid(`M${z - 9} ${y}h18l-2 -5h-14zM${z - 6} ${y - 5}q-5 -8 0 -14h12q5 6 0 14z`, 0.9); for (let k = 0; k < 5; k++) tick(z + k * 1.5, y - 17, 0.6, 11, 0.6); S(`M${z - 6} ${y - 17}q-6 1 -4 7M${z + 6} ${y - 17}q6 1 4 7`, 0.9); // a lamp jar
  }
  solid(`M${ax - 20} ${y}v-6q10 -4 20 0q10 -4 20 0v6q-10 -4 -20 0q-10 -4 -20 0z`, 1); for (let k = 0; k < 6; k++) { tick(ax - 17 + k * 2.6, y - 5, 2, 0, 0.5); tick(ax + 3 + k * 2.6, y - 5, 2, 0, 0.7); }
  solid(`M${ax - 14} ${y - 8}q-7 -20 1 -36q3 -6 -1 -13q7 4 14 3.4q7 .6 14 -3.4q-4 7 -1 13q8 16 1 36q-7 5 -14 4q-7 1 -14 -4z`, 1.3);
  for (const s of [-1, 1]) { const x = ax + s * 6; S(`M${x - 5} ${y - 45}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`, 1); S(`M${x - 1.2} ${y - 45}a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0`, 2); for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.283; tick(x + Math.cos(a) * 3, y - 45 + Math.sin(a) * 3, Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0.4); }
    S(`M${ax + s * 14} ${y - 36}q${s * 3} 14 ${-s * 5} 27`, 1.1); for (let k = 0; k < 7; k++) S(`M${f(ax + s * 9)} ${y - 32 + k * 3.4}q${s * 3} 2.6 ${s * 5.4} -.4`, 0.8); S(`M${ax + s * 4} ${y - 6}v5m${s * 2.4} -5v5m${s * 2.4} -5v4`, 1); }
  S(`M${ax} ${y - 43}l-2 5.6h4z`, 1); for (let r = 0; r < 6; r++) for (let k = -2; k <= 2; k++) S(`M${f(ax + k * 3.2 + (r % 2) * 1.6 - 1.4)} ${y - 33 + r * 3.7}q1.4 2.6 2.8 0`, 0.5 + 0.12 * Math.max(0, k)); }
/* on the roof: palms at the corners, antefixes along the slope */
for (let u = 0.1; u < 0.95; u += 0.085) for (const s of [-1, 1]) { const x = ax + s * u * (ax - eL), y = up(x); S(`M${f(x - 2.6)} ${f(y - 0.4 - (s < 0 ? -1 : 1) * 0)}q-1 -5 2.6 -7q3.6 2 2.6 7M${f(x)} ${f(y - 1)}v-5`, 0.7); }
for (const [x, y, k] of [[ax, ay, 1.25], [eL + 4, ey - 1, 0.95], [eR - 4, ey - 1, 0.95]]) {
  solid(`M${f(x - 9 * k)} ${y}h${f(18 * k)}v${f(-5 * k)}h${f(-18 * k)}z`, 1); for (let q = 0; q < 6; q++) tick(x + q * 1.4 * k, y - 4 * k, 0, 3 * k, 0.6);
  for (let q = -4; q <= 4; q++) { const a = q * 0.34, l = (22 - Math.abs(q) * 2.2) * k, dx = Math.sin(a) * l, dy = -Math.cos(a) * l; solid(`M${f(x)} ${f(y - 5 * k)}q${f(dx * 0.3 - 2)} ${f(dy * 0.6)} ${f(dx)} ${f(dy)}q${f(-dx * 0.2 + 3)} ${f(-dy * 0.4)} ${f(-dx)} ${f(-dy)}z`, 0.8); tick(x + dx * 0.2, y - 5 * k + dy * 0.2, dx * 0.6, dy * 0.6, q > 0 ? 0.7 : 0.4); }
}

/* ───────── the court: paving, shadows, people ───────── */
line(6, G, 810, G, 1.2);
const rows = [0, 5, 13, 25, 41, 62, 89, 122], px = (u, d) => 408 + u * (0.42 + d / 122 * 0.75);
for (let r = 1; r < rows.length; r++) {
  const a = rows[r - 1], b = rows[r]; line(6, G + b, 810, G + b, 0.7, 0.4);
  for (let u = -960 + (r % 2) * 48; u <= 960; u += 96) { const x1 = px(u, a), x2 = px(u, b), x3 = px(u + 96, a); if (x1 > 8 && x1 < 808 && x2 > 8 && x2 < 808) line(x1, G + a, x2, G + b, 0.7, 0.3);
    if (x1 > 10 && x3 < 806) { if (rnd() < 0.3) for (let v = a + 2; v < b - 1; v += 2.6) { const o = 3 + rnd() * 3; line(x1 + o, G + v, x3 - o, G + v, 0.45, 0.3); } else for (let q = 0; q < 5; q++) tick(x1 + 4 + rnd() * (x3 - x1 - 14), G + a + 2 + rnd() * Math.max(1, b - a - 4), 2 + rnd() * 7, j(0.6), 0.4); } }
}
rule(L - 60, R + 74, G + 1.5, 7, 0.6);
for (const [x, y] of [[60, 836], [742, 846], [420, 874], [300, 862], [560, 866]]) for (let k = 0; k < 6; k++) S(`M${f(x + j(9))} ${f(y + j(2))}q${f(j(3))} -4 ${f(j(5))} ${f(-5 - rnd() * 4)}`, 0.7);
function scholar(x, y, s, face, hold) {
  for (let k = 0; k < 7; k++) line(x + 6 + k * 3 * s, y - 1 + k * 0.9, x + (40 + k * 4) * s, y + 1 + k * 1.1, 0.6, 0.4);   // the shadow
  flush(); out.push(`<g transform="translate(${x} ${y}) scale(${s * face} ${s})">`);
  solid("M-6 -1l-5 3q4 2 9 0zM5 -1l-1 3q5 2 9 0z", 0.9);
  solid("M-11 0Q-15 -34 -10 -54Q-6 -63 3 -61Q13 -58 13 -42Q16 -20 12 0Q0 4 -11 0Z", 1.2);
  solid("M-4 -60q1 -4 0 -6h7q-1 3 1 6q-4 3 -8 0z", 0.8); solid("M-1 -78q7 -1 7.4 6l1.6 3l-1.4 1q.4 6 -5 5.600q-9 -.6 -9 -8q0 -7 6 -7.600z", 1.1);
  for (let k = 0; k < 9; k++) S(`M${f(-6 + k * 1.1)} ${f(-71 - Math.sin(k / 2.6) * 5)}q-2.400 2 -1.400 5`, 0.8); S("M3 -71h2.200M4 -65.500h2", 0.9);
  for (let k = 0; k < 9; k++) S(`M${f(-10 + k * 0.6)} ${f(-50 + k * 3.4)}Q${f(-2 + k * 0.7)} ${f(-42 + k * 4.4)} ${f(10 + j(1))} ${f(-34 + k * 4.2)}`, 0.5 + 0.06 * k);
  S("M8 -56Q-2 -40 -11 -34M9 -50Q2 -36 -10 -26", 1); for (let k = 0; k < 8; k++) tick(-10 + k * 2.8, -10 + j(2), -0.6 + k * 0.1, 9, 0.7);
  const back = face > 0 ? 1 : -1; for (let v = -54; v < -2; v += 2.4) tick(back > 0 ? 7 : -12.500 + Math.abs(v + 28) * 0.06, v, 4.500, 2, 0.6);
  if (hold === "scroll") { solid("M8 -46L21 -40L20 -35L8 -38z", 0.9); solid("M17 -47l5 -1l3 13l-5 1z", 0.9); tick(19, -46, 3, 11, 0.5); tick(20.500, -46, 3, 11, 0.5); }
  if (hold === "point") { solid("M8 -50Q18 -52 27 -58l3 -3l1 2l-2 4Q20 -44 9 -42z", 0.9); for (let k = 0; k < 4; k++) tick(10 + k * 3, -46 - k, 2, 3, 0.6); }
  if (hold === "book") { solid("M6 -44l14 -3v9l-14 4z", 0.9); tick(8, -41, 10, -2.400, 0.5); tick(8, -39, 10, -2.400, 0.5); }
  flush(); out.push("</g>");
}
scholar(192, 812, 1, 1, "point"); scholar(246, 808, 0.95, -1, "scroll"); scholar(276, 800, 0.88, -1, "book"); scholar(604, 794, 0.82, 1, "scroll"); scholar(644, 792, 0.8, -1); scholar(520, 772, 0.5, 1, "book"); scholar(338, 771, 0.48, -1);
flush();
const college = out; out = [];

/* ───────── laurel, for a corner ───────── */
/* Two sprigs from the corner, one along each edge, tied where they meet. Each leaf has a midrib,
   side veins, a wavy edge and a dark half. */
function leaf(x, y, deg, l, turn) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), at = (u, v) => `${f2(x + u * c - v * s)} ${f2(y + u * s + v * c)}`, w = l * 0.17, bend = j(1.2);
  const half = (sg) => (u) => sg * w * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 0.8) + Math.sin(u * 3.1) * bend + Math.sin(u * 26) * 0.16;
  const A = half(-1), B = half(1), mid = (u) => Math.sin(u * 3.1) * bend, us = Array.from({ length: 13 }, (_, i) => i / 12);
  solid("M" + us.map((u) => at(u * l, A(u))).join("L") + "L" + us.slice(0, -1).reverse().map((u) => at(u * l, B(u))).join("L") + "z", 0.8);
  S("M" + us.map((u) => at(u * l * 0.97, mid(u))).join("L"), 0.6);
  for (let u = 0.12; u < 0.9; u += 0.115) for (const h of [A, B]) S(`M${at(u * l, mid(u))}Q${at((u + 0.08) * l, mid(u) + (h(u + 0.08) - mid(u)) * 0.55)} ${at(Math.min(0.97, u + 0.13) * l, mid(u) + (h(Math.min(0.97, u + 0.13)) - mid(u)) * 0.9)}`, 0.4);
  const D = Math.cos(a + (Math.PI / 2)) + Math.sin(a + Math.PI / 2) > 0 ? B : A;                      // the half turned from the light
  for (let u = 0.06; u < 0.95; u += 0.05) { const q = mid(u), e = D(u) - q; S(`M${at(u * l, q + e * 0.12)}L${at((u + 0.035) * l, q + e * (0.6 + rnd() * 0.3))}`, 0.4); }
  if (turn) for (let u = 0.04; u < 0.3; u += 0.03) S(`M${at(u * l, A(u) * 0.9)}L${at(u * l, B(u) * 0.9)}`, 0.5);
}
const f2 = (n) => String(Math.round(n * 100) / 100);
const berry = (x, y, r, sx, sy) => { S(`M${f(sx)} ${f(sy)}Q${f((x + sx) / 2 + 1)} ${f((y + sy) / 2 - 1)} ${f(x)} ${f(y)}`, 0.8); solid(`M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, 1); for (let k = 0; k < 5; k++) { const a = -0.5 + k * 0.42; S(`M${f(x + Math.cos(a) * r * 0.92)} ${f(y + Math.sin(a) * r * 0.92)}L${f(x + Math.cos(a) * r * 0.92 - r * 0.7)} ${f(y + Math.sin(a) * r * 0.92 - r * 0.1 + k * 0.15)}`, 0.5); } S(`M${f(x - r * 0.4)} ${f(y - r * 0.5)}h.3`, 0.9); };
for (const flip of [0, 1]) {
  const at = (t) => { const x = 18 + 146 * t, y = 20 + 11 * Math.sin(t * 2.7); return flip ? [y, x] : [x, y]; };
  const N2 = 8;
  for (let i = N2; i >= 1; i--) {                             // from the tip back, so leaves overlap like tiles
    const t = i / (N2 + 0.4), [x, y] = at(t), [x2, y2] = at(t + 0.02), dir = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI, l = 42 - 15 * t;
    leaf(x, y, dir - 41 + j(6), l, true); leaf(x, y, dir + 41 + j(6), l, true);
    if (i % 2 === 0) { const q = (dir * Math.PI) / 180; for (const g of [-1, 1]) if (g > 0 || i % 4 === 0) berry(x + Math.cos(q + g * 0.12) * 17 - Math.sin(q) * g * 3.4, y + Math.sin(q + g * 0.12) * 17 + Math.cos(q) * g * 3.4, 2.7, x, y); }
    if (i === N2) leaf(...at(0.99), flip ? 86 : 4, 24, false);
  }
  const p = Array.from({ length: 15 }, (_, i) => at((i / 14) * 0.96)); S("M" + p.map(([x, y]) => `${f2(x - 0.8)} ${f2(y - 0.8)}`).join("L"), 1); S("M" + p.map(([x, y]) => `${f2(x + 0.8)} ${f2(y + 0.8)}`).join("L"), 1.3);
}
/* the ribbon */
solid("M20 22Q34 30 44 48Q40 49 38 55Q30 40 16 30z", 1); solid("M22 20Q40 24 58 36Q53 38 53 44Q38 32 18 28z", 1);
for (let k = 0; k < 8; k++) { S(`M${24 + k * 2.2} ${f(29 + k * 2.6)}l3 -1.400`, 0.5); S(`M${28 + k * 3.2} ${f(25 + k * 1.9)}l-1 4`, 0.5); }
solid("M20 14Q8 4 5 12Q4 20 18 20zM14 20Q4 8 12 5Q20 4 22 18z", 1); solid("M13 13Q20 10 25 15Q28 22 23 25Q16 27 12 22Q10 17 13 13z", 1.1);
for (let k = 0; k < 6; k++) S(`M${f(15 + k * 1.6)} ${f(14 + k * 0.4)}q2 4 .4 9`, 0.6);
flush();

const wrap = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="#2e2018" stroke-linecap="round" stroke-linejoin="round">\n${body}\n</svg>\n`;
const dir = path.join(__dirname, "..", "img");
fs.writeFileSync(path.join(dir, "college.svg"), wrap("0 225 816 602", college.join("\n")));
fs.writeFileSync(path.join(dir, "laurel.svg"), wrap("0 0 196 196", out.join("\n")));
for (const n of ["college", "laurel"]) console.log(n, (fs.statSync(path.join(dir, n + ".svg")).size / 1024).toFixed(0) + " KB");

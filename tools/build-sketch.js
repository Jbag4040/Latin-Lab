/* Draws img/games-sketch.svg and img/laurel.svg: the pen-and-ink scene behind the puzzles.
 * A Roman college, a bust of Seneca, and laurel for the corners. All original line work: every
 * stroke is laid down here and then shaken slightly, as a hand would.
 *
 *   node tools/build-sketch.js
 */
"use strict";
const fs = require("fs"), path = require("path");
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const j = (a) => (rnd() - 0.5) * 2 * a, f = (n) => n.toFixed(1);
const out = [];
const P = (d, w = 1, o = 1, fill = "none") => out.push(`<path d="${d}" stroke-width="${w}"${o < 1 ? ` opacity="${o}"` : ""}${fill !== "none" ? ` fill="${fill}"` : ""}/>`);
/* A ruled line drawn by hand: a slight bow, and ends that do not quite land. */
function line(x1, y1, x2, y2, w = 1, o = 1, a = 0.7) {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 45));
  let d = `M${f(x1 + j(a))} ${f(y1 + j(a))}`;
  for (let i = 1; i <= n; i++) {
    const t = i / n, m = (i - 0.5) / n;
    d += `Q${f(x1 + (x2 - x1) * m + j(a * 1.3))} ${f(y1 + (y2 - y1) * m + j(a * 1.3))} ${f(x1 + (x2 - x1) * t + j(a * 0.6))} ${f(y1 + (y2 - y1) * t + j(a * 0.6))}`;
  }
  P(d, w, o);
}
const twice = (x1, y1, x2, y2, w = 1.1) => { line(x1, y1, x2, y2, w); line(x1 + j(1.5), y1 + j(1), x2 + j(1.5), y2 + j(1), w * 0.55, 0.7); };
function hatch(x, y, w, h, gap = 5, o = 0.55, slope = 0.5) {
  for (let t = -h * slope; t < w; t += gap * (0.8 + rnd() * 0.4)) {
    const x1 = Math.max(0, t), y1 = t < 0 ? -t / slope : 0, x2 = Math.min(w, t + h * slope), y2 = (x2 - t) / slope;
    if (y1 < h && x2 > x1) line(x + x1, y + y1, x + x2, y + Math.min(h, y2), 0.6, o, 0.5);
  }
}

/* ───────── the college ───────── */
function column(x, top, bottom, r) {
  const t = r * 0.86;
  out.push(`<path d="M${f(x - r * 1.45)} ${top}H${f(x + r * 1.45)}L${f(x + r)} ${bottom}H${f(x - r)}Z" stroke="none" fill="#fff"/>`);   // nothing shows through a column
  /* capital: abacus, two volutes, a leaf between */
  twice(x - r * 1.45, top, x + r * 1.45, top); line(x - r * 1.45, top + 4, x + r * 1.45, top + 4, 0.8);
  for (const s of [-1, 1]) P(`M${f(x + s * r * 0.3)} ${f(top + 6)}q${f(s * r * 1.1)} -2 ${f(s * r * 1)} 5q${f(-s * r * 0.1)} 5 ${f(-s * r * 0.55)} 3q${f(-s * r * 0.3)} -3 ${f(s * r * 0.1)} -4`, 0.9);
  P(`M${f(x)} ${f(top + 6)}q-3 6 0 10q3 -4 0 -10`, 0.7);
  line(x - t, top + 16, x + t, top + 16, 0.9);
  /* shaft, with its slight swelling, and flutes that thicken to the shaded side */
  const mid = (top + bottom) / 2;
  for (const s of [-1, 1]) P(`M${f(x + s * t)} ${f(top + 17)}Q${f(x + s * r * 1.06 + j(0.6))} ${f(mid)} ${f(x + s * r)} ${f(bottom - 9)}`, s > 0 ? 1.5 : 1.1);
  for (let k = -2; k <= 3; k++) line(x + (k * t) / 3.4, top + 19 + rnd() * 6, x + (k * r) / 3.4, bottom - 11 - rnd() * 8, k > 0 ? 0.8 : 0.5, k > 0 ? 0.75 : 0.45, 0.4);
  P(`M${f(x - r * 1.2)} ${f(bottom - 8)}q${f(r * 1.2)} 3 ${f(r * 2.4)} 0q3 4 0 5h${f(-r * 2.4)}q-3 -2 0 -5`, 0.9);
  twice(x - r * 1.4, bottom, x + r * 1.4, bottom);
}
const G = 760;                       // ground line
const L = 150, R = 666, T = 430;     // portico: left, right, underside of the entablature
/* the doorway and the shadow of the porch come first, behind the columns */
hatch(L + 8, T + 6, R - L - 16, 40, 4, 0.6);
hatch(L + 8, T + 46, R - L - 16, 60, 7, 0.4);
twice(366, G - 70, 366, 540); twice(450, G - 70, 450, 540); twice(358, 540, 458, 540); line(354, 532, 462, 532);
P(`M366 540Q408 498 450 540`, 1); hatch(370, 546, 76, 142, 4.5, 0.7); line(408, 545, 408, 690, 0.9);
for (const x of [214, 562]) { twice(x, 560, x + 40, 560); line(x, 560, x, 625); line(x + 40, 560, x + 40, 625); line(x - 4, 626, x + 44, 626); hatch(x + 2, 562, 37, 62, 4, 0.6, -0.5 + 1); }
const N = 6;
for (let i = 0; i < N; i++) column(L + 20 + (i * (R - L - 40)) / (N - 1), T, G - 70, 13);
/* steps */
for (let i = 0; i < 5; i++) { const y = G - 70 + i * 14, e = i * 11; twice(L - 14 - e, y, R + 14 + e, y); line(L - 14 - e, y, L - 14 - e, y + 14); line(R + 14 + e, y, R + 14 + e, y + 14); hatch(L - 10 - e, y + 9, R - L + 20 + 2 * e, 5, 6, 0.35, 0.8); }
/* entablature, with the name of the place on the frieze */
twice(L - 8, T, R + 8, T); line(L - 8, T - 9, R + 8, T - 9, 0.7); twice(L - 8, T - 14, R + 8, T - 14); twice(L - 12, T - 48, R + 12, T - 48);
line(L - 8, T, L - 8, T - 48); line(R + 8, T, R + 8, T - 48);
out.push(`<text x="408" y="${T - 22}" font-family="Trajan Pro,Cinzel,Georgia,'Times New Roman',serif" font-size="24" letter-spacing="13" text-anchor="middle" fill="#3b2a1e" stroke="none">SCHOLA ROMANA</text>`);
for (let x = L - 8; x < R + 4; x += 13) P(`M${f(x + j(0.6))} ${T - 48}v-7h7v7`, 0.7);
twice(L - 20, T - 56, R + 20, T - 56); line(L - 24, T - 62, R + 24, T - 62);
/* pediment */
const ax = 408, ay = T - 158;
twice(L - 24, T - 62, ax, ay, 1.5); twice(R + 24, T - 62, ax, ay, 1.5);
line(L + 14, T - 67, ax, ay + 13); line(R - 14, T - 67, ax, ay + 13); line(L + 14, T - 67, R - 14, T - 67);
/* an owl between two scrolls in the tympanum */
P(`M394 ${T - 76}q-8 -20 2 -36q3 -6 0 -11q6 4 12 3q6 1 12 -3q-3 5 0 11q10 16 2 36z`, 1.3, 1, "#fff");
for (const x of [402, 414]) { P(`M${x - 5} ${T - 112}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`, 1); P(`M${x - 1.5} ${T - 112}a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0`, 1.6); }
P(`M408 ${T - 109}l-2 5h4z`, 0.8); for (let y = T - 100; y < T - 80; y += 6) P(`M400 ${y}q4 4 8 0q4 4 8 0`, 0.7);
for (const s of [-1, 1]) { const x = 408 + s * 78; P(`M${x - 30} ${T - 76}h60M${x - 30} ${T - 90}h60M${x - 30} ${T - 76}q-7 -7 0 -14q7 7 0 14M${x + 30} ${T - 76}q-7 -7 0 -14q7 7 0 14`, 1); for (let k = 0; k < 3; k++) line(x - 22, T - 87 + k * 4, x + 20, T - 87 + k * 4, 0.5, 0.6, 0.4); }
hatch(L + 60, T - 78, 90, 8, 6, 0.4); hatch(R - 150, T - 78, 90, 8, 6, 0.4);
/* roof ornaments */
for (const [x, y] of [[ax, ay], [L - 24, T - 64], [R + 24, T - 64]]) P(`M${x} ${y}q-9 -8 -5 -17q5 4 5 11q0 -9 0 -19q0 10 0 19q0 -7 5 -11q4 9 -5 17`, 1);
/* wings: a lower arcade on either side */
function wing(x0, x1) {
  const top = 545, base = G - 14, n = 2, w = (x1 - x0) / n;
  twice(x0, top, x1, top); line(x0, top - 7, x1, top - 7); twice(x0 - 3, top - 26, x1 + 3, top - 26);
  for (let x = x0; x < x1 - 4; x += 9) P(`M${f(x)} ${top - 26}q4.5 -8 9 0`, 0.6, 0.8);
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w + 7, b = x0 + (i + 1) * w - 7, r = (b - a) / 2, s = top + 28 + r;
    P(`M${f(a)} ${base}V${f(s)}A${f(r)} ${f(r)} 0 0 1 ${f(b)} ${f(s)}V${base}`, 1.2); P(`M${f(a - 4)} ${base}V${f(s)}A${f(r + 4)} ${f(r + 4)} 0 0 1 ${f(b + 4)} ${f(s)}V${base}`, 0.6);
    hatch(a + 2, s, b - a - 4, base - s - 40, 5, 0.5);
  }
  twice(x0 - 4, base, x1 + 4, base);
}
wing(20, 126); wing(690, 796);
/* trees: two cypresses and an umbrella pine, all scribble */
function cypress(x, y, h) { for (let i = 0; i < h / 3.2; i++) { const t = i / (h / 3.2), w = 15 * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12)); P(`M${f(x - w + j(3))} ${f(y - h + i * 3.2)}q${f(w)} ${f(5 + j(3))} ${f(w * 2 + j(4))} ${f(j(3))}`, 0.8, 0.75); } line(x, y, x, y + 12, 2); }
cypress(42, 505, 170); cypress(774, 505, 150); cypress(104, 508, 110);
function pine(x, y) { line(x, y, x + 5, y - 92, 2); line(x + 6, y, x + 9, y - 90, 1.2); line(x + 6, y - 72, x - 22, y - 104, 1.2); line(x + 8, y - 74, x + 36, y - 106, 1.2); for (let i = 0; i < 46; i++) { const a = rnd() * Math.PI, r = Math.sqrt(rnd()); const cx = x + 7 + Math.cos(a) * 58 * r, cy = y - 106 - Math.sin(a) * 30 * r; P(`M${f(cx - 9)} ${f(cy)}q3 -8 7 -2q4 -8 8 0q5 -4 4 3`, 0.8, 0.8); } }
pine(706, 512);
/* ground, paving, and a few people with somewhere to be */
twice(8, G, 808, G);
for (let i = 1; i < 7; i++) line(20 + j(8), G + i * i * 3.4, 796 + j(8), G + i * i * 3.4, 0.7, 0.5);
for (let i = -7; i <= 7; i++) line(408 + i * 34, G + 3, 408 + i * 92, G + 122, 0.6, 0.45);
function scholar(x, y, s, face) {
  const p = (d, w = 1, fill) => out.push(`<path transform="translate(${x} ${y}) scale(${s * face} ${s})" d="${d}" stroke-width="${w}"${fill ? ` fill="${fill}"` : ""}/>`);
  p("M-11 0Q-15 -34 -9 -54Q-5 -63 3 -61Q12 -58 12 -42Q15 -20 12 0Z", 1.2, "#fff");
  p("M0 -76a6.5 7.5 0 1 0 .1 0M-6 -71q3 -8 12 -4", 1.1, "#fff");
  p("M-9 -52Q2 -44 12 -28M-10 -42Q0 -34 11 -14M-11 -28Q-3 -20 4 0M-12 -14Q-8 -8 -5 0M9 -52Q2 -40 -9 -34", 0.8);
  p("M10 -44L21 -38L20 -34L9 -36M19 -43l7 3l-3 9l-7 -3z", 0.9, "#fff");
}
scholar(196, 806, 0.95, 1); scholar(238, 802, 0.9, -1); scholar(604, 792, 0.8, 1);

/* ───────── Seneca ─────────
   Profile to the left: a lined forehead, deep eye, thin cheek, short rough beard, hair combed
   forward in locks. Drawn on its own 0..260 by 0..330 square and then set down. */
function bust() {
  const g = [];
  const p = (d, w = 1.2, o = 1, fill) => g.push(`<path d="${d}" stroke-width="${w}"${o < 1 ? ` opacity="${o}"` : ""}${fill ? ` fill="${fill}"` : ""}/>`);
  /* paper behind the marble, so the college does not show through the head */
  p("M84 60Q74 74 72 92Q70 100 66 106L52 130Q50 136 60 138Q58 144 60 149Q57 154 62 160Q58 168 64 178Q74 200 100 200L104 226Q60 236 40 262Q34 280 40 292L226 292Q230 262 210 246Q178 230 172 212Q176 180 184 160Q202 120 188 74Q168 36 126 36Q98 40 84 60Z", 0, 1, "#fff");
  /* the line of the face */
  p("M86 62Q75 74 73 90Q72 97 68 102Q66 105 67 108Q58 120 51 129Q48 134 54 137Q59 138 62 137Q59 141 59 145Q56 147 57 150Q59 152 63 152Q58 154 58 158Q60 162 63 163", 2.1);
  /* brow, eye, the pouch beneath */
  p("M69 100Q78 95 92 100", 2); p("M72 97Q80 91 93 95", 1); p("M73 107Q80 102 91 109M74 111Q81 114 88 111M73 107Q71 109 74 111", 1.4); p("M75 105.5Q80 108 76 112", 2.4);
  p("M75 114Q82 119 90 114M77 118Q83 122 90 118", 0.8, 0.8); p("M92 105Q97 108 99 113M92 109Q96 113 97 118", 0.7, 0.7);
  /* forehead lines */
  p("M78 78Q86 74 95 77M76 84Q86 80 97 83M75 90Q84 86 95 89", 0.9, 0.75);
  /* nostril, the fold down to the mouth, hollow cheek */
  p("M62 132Q66 127 69 131Q69 135 64 136", 1.2); p("M70 128Q78 136 76 150", 1.2); p("M63 151Q69 149 74 152", 1.2);
  p("M88 128Q98 138 98 154M93 126Q104 138 104 154M99 126Q109 138 109 150", 0.8, 0.65);
  /* ear */
  p("M132 104Q142 96 147 106Q150 118 142 128Q136 136 132 128Q130 120 134 116Q130 110 132 104", 1.6, 1, "#fff"); p("M136 107Q142 104 143 112Q143 120 137 123M135 116Q139 116 138 121", 1);
  /* beard: short strokes following the jaw */
  const jaw = (t) => [62 + 62 * t + 8 * Math.sin(Math.PI * t), 164 + 26 * Math.sin(Math.PI * Math.min(1, t * 0.95)) - 34 * t * t];
  for (let row = 0; row < 6; row++) for (let i = 0; i <= 17; i++) {
    const t = i / 17, [bx, by] = jaw(t), k = row * 5.4;
    const x = bx + k * 0.25 + j(1.6), y = by - k + (row ? 0 : 2) + j(1.6);
    if (y < 153 - 6 * t && t < 0.3) continue;
    p(`M${f(x)} ${f(y)}q${f(-3 + 5 * t + j(1.5))} ${f(5 + j(1))} ${f(-1 + 6 * t + j(1.5))} ${f(10 + j(2))}q${f(3)} -2 ${f(3)} -6`, 1, 0.9);
  }
  p("M64 146Q71 142 80 150Q84 156 82 162M67 147Q74 145 80 155M62 157Q66 163 70 158", 1);
  /* hair: long uneven locks brought forward from the crown */
  const locks = [[84, 62, -8, 12], [90, 56, -9, 14], [97, 51, -9, 17], [105, 47, -9, 20], [113, 44, -8, 22], [122, 43, -7, 24]];
  for (const [x, y, dx, dy] of locks) for (let k = 0; k < 3; k++) p(`M${f(x + 12 + k * 2.4)} ${f(y - 3 + k * 2)}Q${f(x + k)} ${f(y + 2 + j(1.5))} ${f(x + dx + k * 3 + j(1))} ${f(y + dy + j(2))}`, 1.2 - k * 0.2, 0.95);
  /* The rest falls from the crown in overlapping locks, each a bent stroke with a lighter one
     beside it, laid from the nape upward so the upper ones lie on top. */
  const crown = [140, 60], pts = [];
  for (let y = 40; y < 166; y += 7.5) for (let x = 98; x < 200; x += 8) {
    const X = x + j(3), Y = y + j(3);
    const inside = ((X - 130) / 63) ** 2 + ((Y - 100) / 65) ** 2 < 0.98;
    const face = X < 118 + (Y - 40) * 0.16 && Y > 62, ear = X > 126 && X < 152 && Y > 95 && Y < 134, low = Y > 134 && X < 150;
    if (inside && !face && !ear && !low) pts.push([X, Y]);
  }
  pts.sort((a, b) => b[1] - a[1]);
  for (const [x, y] of pts) {
    const dx = x - crown[0], dy = y - crown[1], d = Math.hypot(dx, dy) || 1;
    let ux = dx / d, uy = dy / d + 0.55; const m = Math.hypot(ux, uy); ux /= m; uy /= m;
    const l = 13 + rnd() * 7, b = (rnd() < 0.5 ? -1 : 1) * (3 + rnd() * 4);
    const q = (o, w, a) => p(`M${f(x + o)} ${f(y)}q${f(ux * l * 0.5 - uy * b)} ${f(uy * l * 0.5 + ux * b)} ${f(ux * l + j(2))} ${f(uy * l + j(2))}`, w, a);
    q(0, 1.7, 1); q(2.6, 0.9, 0.85); if (rnd() < 0.5) q(-2.4, 0.7, 0.7);
  }
  /* the outline of the skull, broken where the hair lifts */
  for (let i = 0; i < 17; i++) { const a = -2.0 + i * 0.165, x = 130 + Math.cos(a) * 64, y = 100 + Math.sin(a) * 66; p(`M${f(x)} ${f(y)}q${f(-Math.sin(a) * 8 + Math.cos(a) * 4)} ${f(Math.cos(a) * 8 + Math.sin(a) * 4)} ${f(-Math.sin(a) * 15)} ${f(Math.cos(a) * 15)}`, 1.7); }
  for (let i = 0; i < 9; i++) p(`M${f(126 + j(3))} ${f(92 + i * 4)}q${f(-6 + j(2))} 4 ${f(-3 + j(2))} 9`, 1, 0.9);
  for (let i = 0; i < 12; i++) p(`M${f(150 + i * 2.9 + j(1))} ${f(140 + i * 1.1 + j(3))}q${f(4 + j(3))} 8 ${f(j(3))} ${f(17 + j(3))}`, 1.4, 0.95);
  /* neck, with its two cords */
  p("M103 194Q106 212 100 228", 1.9); p("M166 160Q166 196 180 214", 1.9); p("M122 188Q128 206 116 230M142 176Q146 204 128 232", 1.1, 0.85);
  for (let i = 0; i < 12; i++) p(`M${f(146 + i * 2 + j(1))} ${f(172 + i * 3)}l${f(-13 + j(2))} ${f(11 + j(2))}`, 0.7, 0.6);
  /* the mantle over the far shoulder, and the cut of the bust */
  p("M100 226Q58 236 42 260Q36 276 42 292", 2); p("M180 213Q214 226 226 254Q230 274 226 292", 2);
  p("M98 228Q124 250 160 236Q176 228 182 215", 1.4); p("M92 232Q124 262 168 244Q186 234 194 221M80 238Q122 276 180 252Q200 242 206 230M66 246Q118 290 192 262Q210 254 216 242M54 258Q104 300 206 274M48 274Q90 298 150 291", 1.3, 0.9);
  for (let i = 0; i < 22; i++) p(`M${f(196 + j(20))} ${f(250 + rnd() * 34)}l${f(-9 + j(2))} ${f(9 + j(2))}`, 0.6, 0.55);
  p("M42 292Q134 300 226 292", 2);
  /* socle and plinth */
  p("M112 296Q116 306 104 314H164Q152 306 156 296", 1.5, 1, "#fff"); p("M92 314H176V322H92Z", 1.4, 1, "#fff");
  p("M66 322H202V374H66Z", 1.8, 1, "#fff"); p("M72 328H196V368H72Z", 0.7, 0.8); p("M60 374H208V384H60Z", 1.6, 1, "#fff");
  g.push(`<text x="134" y="356" font-family="Trajan Pro,Cinzel,Georgia,'Times New Roman',serif" font-size="21" letter-spacing="4" text-anchor="middle" fill="#3b2a1e" stroke="none">SENECA</text>`);
  for (let i = 0; i < 15; i++) p(`M${f(204 - i * 0.2)} ${f(326 + i * 3.2)}l-6 5`, 0.6, 0.6);
  return g.join("\n");
}

/* ───────── laurel, for a corner ───────── */
function laurel() {
  const g = [];
  const leaf = (x, y, a, l, vein) => { const w = l * 0.24; g.push(`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0Q${f(l * 0.35)} ${f(-w * 1.5 + j(0.8))} ${f(l)} ${f(j(1))}Q${f(l * 0.4)} ${f(w * 1.5 + j(0.8))} 0 0Z" stroke-width="1.3" fill="#fff"/><path d="M2 0Q${f(l * 0.5)} ${f(j(1.2))} ${f(l * 0.9)} 0" stroke-width=".7"/>${vein ? `<path d="M${f(l * 0.3)} 0l5 -4M${f(l * 0.5)} 0l5 -4M${f(l * 0.35)} 1l5 4M${f(l * 0.55)} 1l5 3" stroke-width=".5" opacity=".8"/>` : ""}</g>`); };
  /* two sprigs from the corner, one along each edge, leaves in pairs shrinking to the tip */
  for (const flip of [0, 1]) {
    const at = (t) => { const x = 14 + 150 * t, y = 16 + 12 * Math.sin(t * 2.6); return flip ? [y, x] : [x, y]; };
    const pts = [...Array(13)].map((_, i) => at(i / 12));
    g.push(`<path d="M${pts.map(([x, y]) => `${f(x + j(0.5))} ${f(y + j(0.5))}`).join("L")}" stroke-width="1.8"/>`);
    for (let i = 1; i <= 9; i++) {
      const t = i / 9.4, [x, y] = at(t), [x2, y2] = at(t + 0.02), dir = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI, l = 34 - 14 * t;
      leaf(x, y, dir - 38 + j(6), l, true); leaf(x, y, dir + 38 + j(6), l, true);
      if (i % 3 === 1) g.push(`<circle cx="${f(x + j(6) + 4)}" cy="${f(y + j(6) + 4)}" r="3.2" stroke-width="1.1" fill="#fff"/>`);
    }
    const [x, y] = at(1); leaf(x, y, flip ? 90 : 0, 24, false);
  }
  return g.join("\n");
}

const wrap = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="#3b2a1e" stroke-linecap="round" stroke-linejoin="round">\n${body}\n</svg>\n`;
const dir = path.join(__dirname, "..", "img");
fs.writeFileSync(path.join(dir, "college.svg"), wrap("0 250 816 640", out.join("\n")));
fs.writeFileSync(path.join(dir, "seneca.svg"), wrap("28 10 212 380", bust()));
fs.writeFileSync(path.join(dir, "laurel.svg"), wrap("0 0 196 196", laurel()));
for (const n of ["college", "seneca", "laurel"]) console.log(n, (fs.statSync(path.join(dir, n + ".svg")).size / 1024).toFixed(0) + " KB");

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Builds js/journey-map.js — the coastline — from Natural Earth data.
 *
 * The first version of this map was a coastline I drew from memory: about a hundred points
 * for the whole Mediterranean. It read as the right shape at a glance and fell apart on
 * inspection. This replaces it with the real thing.
 *
 * Source: the `world-atlas` npm package, which is Natural Earth 1:10m land, in the public
 * domain. Nothing about the result is traced from anyone's drawing — it is coastline data
 * run through this lab's own projection.
 *
 * The output is checked in, so the site has no build step and no dependency at run time.
 * Re-run this only to change the resolution or the extent:
 *
 *   cd tools && npm install world-atlas topojson-client && node build-map.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const topojson = require("topojson-client");

/* Must match js/journey.js, or the cities will not sit on their coasts. */
const LON0 = -8, LAT1 = 46.5, K = 20, SQUEEZE = Math.cos(38 * Math.PI / 180);
const px = (lon) => (lon - LON0) * SQUEEZE * K;
const py = (lat) => (LAT1 - lat) * K;

/* The view, in degrees. Land is clipped to exactly this, so it reaches the border cleanly
   instead of trailing off into a Europe we are not drawing. */
const VIEW = { w: -8, e: 37, s: 29.5, n: 46.5 };

/* How much shape to keep. Tolerance is in projected units, so 0.35 is about a third of a
   map pixel — fine enough that the Peloponnese and the Bosphorus survive, coarse enough
   that the file stays small. Rings smaller than MIN_AREA go: without that cut the Aegean
   alone contributes several hundred specks that render as dirt. */
const TOLERANCE = 0.35;
const MIN_AREA = 1.2;

/* ── Sutherland–Hodgman, clipping each ring against the four edges of the view ───────── */

function clip(ring, edge, value, keepGreater) {
  const inside = (p) => (keepGreater ? p[edge] >= value : p[edge] <= value);
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const ain = inside(a), bin = inside(b);
    if (ain) out.push(a);
    if (ain !== bin) {
      const t = (value - a[edge]) / (b[edge] - a[edge]);
      const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      p[edge] = value;
      out.push(p);
    }
  }
  return out;
}

function clipToView(ring) {
  let r = ring;
  r = clip(r, 0, VIEW.w, true);
  if (!r.length) return r;
  r = clip(r, 0, VIEW.e, false);
  if (!r.length) return r;
  r = clip(r, 1, VIEW.s, true);
  if (!r.length) return r;
  return clip(r, 1, VIEW.n, false);
}

/* ── Douglas–Peucker ─────────────────────────────────────────────────────────────────── */

function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  const last = pts.length - 1;
  keep[0] = keep[last] = 1;

  /* A closed ring starts and ends on the same point, so the baseline from first to last
     has no length and every point measures zero distance from it — which collapses the
     whole island to two points. Anchor such a ring on its farthest point first and
     simplify the two halves separately. */
  const stack = [];
  const closed = Math.hypot(pts[last][0] - pts[0][0], pts[last][1] - pts[0][1]) < 1e-9;
  if (closed) {
    let far = 1, best = -1;
    for (let i = 1; i < last; i++) {
      const d = Math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1]);
      if (d > best) { best = d; far = i; }
    }
    keep[far] = 1;
    stack.push([0, far], [far, last]);
  } else {
    stack.push([0, last]);
  }

  while (stack.length) {
    const [lo, hi] = stack.pop();
    let far = -1, best = tol;
    const [x1, y1] = pts[lo], [x2, y2] = pts[hi];
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    for (let i = lo + 1; i < hi; i++) {
      const d = Math.abs((pts[i][0] - x1) * dy - (pts[i][1] - y1) * dx) / len;
      if (d > best) { best = d; far = i; }
    }
    if (far > 0) { keep[far] = 1; stack.push([lo, far], [far, hi]); }
  }
  return pts.filter((_, i) => keep[i]);
}

const area = (pts) => {
  let a = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    a += pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1];
  }
  return Math.abs(a / 2);
};

/* ── build ───────────────────────────────────────────────────────────────────────────── */

const atlas = path.join(__dirname, "node_modules", "world-atlas", "land-10m.json");
if (!fs.existsSync(atlas)) {
  console.error("world-atlas is not installed. Run:\n  cd tools && npm install world-atlas topojson-client");
  process.exit(1);
}

const topo = JSON.parse(fs.readFileSync(atlas, "utf8"));
const land = topojson.feature(topo, topo.objects.land);

const rings = [];
for (const feat of (land.type === "FeatureCollection" ? land.features : [land])) {
  const geom = feat.geometry || feat;
  const polys = geom.type === "MultiPolygon" ? geom.coordinates : [geom.coordinates];
  for (const poly of polys) {
    for (const ring of poly) {
      /* Skip anything whose bounding box misses the view before doing real work. */
      let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
      for (const [lon, lat] of ring) {
        if (lon < w) w = lon; if (lon > e) e = lon;
        if (lat < s) s = lat; if (lat > n) n = lat;
      }
      if (e < VIEW.w || w > VIEW.e || n < VIEW.s || s > VIEW.n) continue;

      const clipped = clipToView(ring);
      if (clipped.length < 3) continue;
      const proj = clipped.map(([lon, lat]) => [px(lon), py(lat)]);
      const small = simplify(proj, TOLERANCE);
      if (small.length < 3 || area(small) < MIN_AREA) continue;
      rings.push(small);
    }
  }
}

rings.sort((a, b) => area(b) - area(a));

const toPath = (pts) => "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") + "Z";
const paths = rings.map(toPath);
const points = rings.reduce((n, r) => n + r.length, 0);

const out = `/* GENERATED by tools/build-map.js — do not edit by hand.
 *
 * The coastline of the Mediterranean, from Natural Earth 1:10m land data (public domain,
 * via the world-atlas package), clipped to the map's extent and projected with the same
 * equirectangular projection js/journey.js uses for the cities.
 *
 * ${rings.length} landmasses, ${points} points, simplified to ${TOLERANCE} map units.
 * Largest first, so the mainlands paint before the islands.
 */
(function (global) {
  "use strict";
  global.LAND = ${JSON.stringify(paths)};
})(typeof window !== "undefined" ? window : globalThis);
`;

const dest = path.join(__dirname, "..", "js", "journey-map.js");
fs.writeFileSync(dest, out);
console.log(`${rings.length} landmasses, ${points} points -> js/journey-map.js (${(out.length / 1024).toFixed(0)} kB)`);

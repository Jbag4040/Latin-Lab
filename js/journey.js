/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The journey: the map, the road, and where each lesson sits on it.
 *
 * The speaking trainer is a route through the empire. Each city is one lesson; a city opens
 * when the one before it is cleared. This file holds the geography and the leg structure;
 * the lessons themselves are in js/journey-leg<N>.js, which register through LJ.city().
 *
 * The map is drawn, not traced. City positions are real longitude and latitude run through
 * an equirectangular projection, so the road between them has the shape it really had, but
 * the coastline is a deliberate simplification of my own — a schematic, in the spirit of the
 * Roman itineraria, which were strip diagrams rather than survey maps.
 */
(function (global) {
  "use strict";

  /* ── projection ──────────────────────────────────────────────────────────────────── */

  /* Equirectangular, with longitude squeezed by cos(latitude) at the middle of the basin so
     the Mediterranean is not stretched sideways. Good enough for a map at this scale, and it
     keeps city, coast and road in one coordinate system. */
  const LON0 = -8, LAT1 = 46.5, K = 20, SQUEEZE = Math.cos(38 * Math.PI / 180);
  const px = (lon) => +((lon - LON0) * SQUEEZE * K).toFixed(1);
  const py = (lat) => +((LAT1 - lat) * K).toFixed(1);
  const project = (lon, lat) => [px(lon), py(lat)];

  const WIDTH = px(37), HEIGHT = py(29.5);

  /* ── the land ────────────────────────────────────────────────────────────────────── */

  /* The coastline lives in js/journey-map.js as window.LAND: a list of SVG paths built by
     tools/build-map.js from Natural Earth 1:10m data, already projected with the function
     above. It replaced a coastline drawn from memory, which read as the right shape at a
     glance and fell apart on inspection. */
  const land = () => (global.LAND || []);

  /* Classical regions, for a map that looks like a map rather than a diagram with dots.
     Placed by hand in open country, away from the road. */
  const REGIONS = [
    { name: "HISPANIA",  lon: -4.2, lat: 40.2 },
    { name: "GALLIA",    lon: 2.6,  lat: 45.4 },
    { name: "ITALIA",    lon: 12.9, lat: 43.3 },
    { name: "DALMATIA",  lon: 17.6, lat: 44.1 },
    { name: "MACEDONIA", lon: 21.9, lat: 41.4 },
    { name: "GRAECIA",   lon: 21.8, lat: 39.2 },
    { name: "ASIA",      lon: 30.4, lat: 39.2 },
    { name: "SYRIA",     lon: 36.4, lat: 34.6 },
    { name: "AEGYPTVS",  lon: 30.6, lat: 30.3 },
    { name: "CYRENAICA", lon: 21.6, lat: 31.3 },
    { name: "AFRICA",    lon: 8.8,  lat: 33.4 },
    { name: "MAVRETANIA", lon: -1.5, lat: 33.6 },
    { name: "SICILIA",   lon: 14.1, lat: 37.6 },
    { name: "SARDINIA",  lon: 9.05, lat: 40.1 },
    { name: "CRETA",     lon: 24.9, lat: 35.05 },
  ].map((r) => Object.assign(r, { at: project(r.lon, r.lat) }));

  /* ── the legs ────────────────────────────────────────────────────────────────────── */

  const LEGS = [
    { n: 1, id: "latium",  name: "Latium",             sub: "The vowels",
      blurb: "Five vowels, each with a short and a long form. Everything else in Latin pronunciation rests on hearing the difference, because the length of a vowel is what decides where the stress falls." },
    { n: 2, id: "appia",   name: "The Via Appia",      sub: "The stress rule",
      blurb: "Down the queen of roads to the sea. Latin never leaves the stress in doubt: it follows from the shape of the word, and by Beneventum you will be able to work it out for any word you meet." },
    { n: 3, id: "graecia", name: "Graecia",            sub: "The consonants",
      blurb: "Across the Adriatic, where Latin met Greek and borrowed sounds it had no letters for. This is also where the consonants English readers get wrong are put right." },
    { n: 4, id: "oriens",  name: "The East",           sub: "Longer words",
      blurb: "Through Asia to Egypt, and into words of four and five syllables, where the stress rule earns its keep." },
    { n: 5, id: "africa",  name: "Africa and Hispania", sub: "Words joined",
      blurb: "Along the African shore to Spain. Words stop being said one at a time: they run together, elide, and fall into breath groups." },
    { n: 6, id: "reditus", name: "The return",         sub: "Verse, and home",
      blurb: "Over the Alps and down to Rome, by way of the poets. Verse is where quantity stops being a detail and becomes the whole structure." },
  ];

  /* ── cities ──────────────────────────────────────────────────────────────────────── */

  const CITIES = [];
  const BY_ID = new Map();

  /* Called by each leg file. Order of registration is order along the road.

     The leg files are no longer in the eager load — they are 22 KB gzipped of drill content
     that only the speaking trainer needs — so js/data/content-index.js registers a stub for
     every city first, in road order, and the real one replaces it in place when its leg
     arrives. Replacing rather than appending is what keeps `order` meaning the same thing
     before and after, which `reached()` walks and the map draws along. */
  function city(spec) {
    const c = Object.assign({ items: [], waypoints: [] }, spec);
    c.at = project(c.lon, c.lat);
    const at = CITIES.findIndex((x) => x.id === c.id);
    if (at >= 0) { c.order = at; CITIES[at] = c; }
    else { c.order = CITIES.length; CITIES.push(c); }
    BY_ID.set(c.id, c);
    return c;
  }

  /* A city with no lesson in it yet: enough for the plan to ask whether it has been cleared,
     which needs only how many items it holds, and for the road to know how long it is. The
     coordinates are the real ones — they are in the manifest, being four numbers — so the map
     draws correctly even if a leg never loads. */
  function stub(spec) {
    const c = city({ id: spec.id, leg: spec.leg, name: spec.name, lon: spec.lon, lat: spec.lat,
      items: new Array(spec.items || 0).fill(null), stub: true });
    return c;
  }

  /* Places the road passes through that are not lessons. Drawn small, and they make the
     route read as travel rather than as a list of stops. */
  const WAYPOINTS = [
    { name: "Formiae",     lon: 13.60, lat: 41.26, after: "anxur" },
    { name: "Tarentum",    lon: 17.24, lat: 40.47, after: "beneventum" },
    { name: "Delphi",      lon: 22.50, lat: 38.48, after: "athenae" },
    { name: "Rhodus",      lon: 28.22, lat: 36.43, after: "corinthus" },
    { name: "Leptis Magna", lon: 14.29, lat: 32.63, after: "cyrene" },
    { name: "Tarraco",     lon: 1.25,  lat: 41.12, after: "corduba" },
    { name: "Massilia",    lon: 5.37,  lat: 43.30, after: "corduba" },
    { name: "Mediolanum",  lon: 9.19,  lat: 45.46, after: "corduba" },
  ].map((w) => Object.assign(w, { at: project(w.lon, w.lat) }));

  /* ── progress ────────────────────────────────────────────────────────────────────── */

  /* A city is open when the one before it has been cleared; the first is always open. This
     is the only gate in the lab, so it is deliberately gentle — see PASS below. */
  function isOpen(cityId, prog) {
    const c = BY_ID.get(cityId);
    if (!c) return false;
    if (c.order === 0) return true;
    const before = CITIES[c.order - 1];
    return !!(prog && prog[before.id] && prog[before.id].cleared);
  }

  /* Cleared at seven in ten. Not ten in ten: the grader hears syllables, and a stray cough or
     a clipped recording should not strand anybody on a city they can plainly say. */
  const PASS = 0.7;
  const needed = (c) => Math.max(1, Math.ceil(c.items.length * PASS));

  function cleared(cityId, prog) {
    const p = prog && prog[cityId];
    const c = BY_ID.get(cityId);
    return !!(p && c && (p.done || []).length >= needed(c));
  }

  /* How far along the whole road, for the progress line on the map. */
  function reached(prog) {
    let n = 0;
    for (const c of CITIES) { if (prog && prog[c.id] && prog[c.id].cleared) n++; else break; }
    return n;
  }

  global.LJ = {
    project, px, py, WIDTH, HEIGHT, land, REGIONS,
    LEGS, CITIES, BY_ID, WAYPOINTS, city, stub,
    isOpen, cleared, needed, reached, PASS,
    legOf: (c) => LEGS.find((l) => l.id === c.leg),
    citiesOfLeg: (legId) => CITIES.filter((c) => c.leg === legId),
  };
})(typeof window !== "undefined" ? window : globalThis);

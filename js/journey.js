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

  /* ── the sea ─────────────────────────────────────────────────────────────────────── */

  /* One closed ring traced around the shore of the Mediterranean, drawn as the water with the
     land left as the background behind it. That is far less work than outlining every
     country, and it cannot leave a gap between two landmasses that should meet.
     Pairs of lon, lat, running east along Africa, up the Levant, west along Asia Minor,
     round the Aegean and the Adriatic, down Italy, along Gaul and Iberia, back to the strait. */
  const SEA = [
    /* north Africa, west to east */
    -5.6, 35.9, -2.9, 35.3, 0.1, 35.9, 3.1, 36.8, 5.9, 36.9, 8.2, 37.1, 10.3, 37.3,
    11.1, 36.8, 10.7, 35.6, 11.1, 34.3, 10.1, 33.8, 10.5, 33.2, 11.5, 33.2, 13.2, 32.9,
    15.2, 32.4, 17.0, 31.1, 19.0, 30.3, 20.0, 30.9, 21.9, 32.8, 23.1, 32.6, 24.6, 32.0,
    25.1, 31.5, 27.2, 31.3, 29.9, 31.2, 31.1, 31.4, 32.3, 31.1, 34.2, 31.3,
    /* the Levant, south to north */
    34.6, 32.5, 35.0, 33.3, 35.5, 34.4, 35.9, 35.0, 36.0, 36.0, 35.7, 36.8,
    /* the south coast of Asia Minor, east to west */
    34.6, 36.8, 33.7, 36.2, 32.4, 36.2, 30.6, 36.3, 29.1, 36.2, 28.2, 36.6, 27.3, 37.0,
    27.2, 37.6, 26.4, 38.3, 26.8, 38.4, 26.4, 38.7, 27.0, 39.0, 26.2, 39.5, 26.1, 40.0,
    /* the Propontis and the Bosphorus */
    26.7, 40.4, 27.5, 40.6, 28.9, 40.9, 29.1, 41.2, 28.0, 41.3,
    /* Thrace and Greece, east to west and south */
    26.6, 40.9, 25.9, 40.8, 24.6, 40.9, 23.7, 40.5, 24.4, 40.2, 23.3, 39.9, 23.0, 40.3,
    22.6, 40.5, 22.9, 39.6, 23.4, 38.9, 24.0, 38.2, 23.7, 37.9, 23.1, 37.4, 23.2, 36.8,
    22.5, 36.4, 22.0, 36.8, 21.7, 37.6, 21.1, 38.3, 20.8, 38.9, 20.0, 39.5,
    /* up the eastern shore of the Adriatic */
    19.4, 40.3, 19.3, 41.3, 18.6, 42.4, 17.3, 42.9, 16.0, 43.5, 15.2, 44.2, 14.5, 45.0,
    13.6, 45.5, 13.1, 45.7, 12.4, 45.4,
    /* down the eastern shore of Italy, round the heel and the toe */
    12.6, 44.9, 13.5, 44.1, 14.2, 42.5, 15.1, 41.9, 16.0, 41.9, 16.9, 41.3, 17.95, 40.65,
    18.5, 40.1, 18.0, 39.8, 17.2, 40.5, 16.5, 39.8, 17.1, 38.9, 16.1, 37.9, 15.6, 38.0,
    /* up the western shore of Italy and along Gaul */
    16.0, 38.9, 15.3, 40.0, 14.9, 40.6, 14.3, 40.8, 13.6, 41.2, 12.3, 41.4, 11.3, 42.4,
    10.3, 43.0, 9.8, 44.0, 8.8, 44.4, 7.6, 43.8, 6.0, 43.1, 5.0, 43.3, 3.0, 43.1, 3.2, 42.3,
    /* down the eastern shore of Iberia to the strait, then a little of the Atlantic */
    1.3, 41.2, 0.8, 40.7, 0.2, 39.9, -0.3, 39.5, 0.0, 38.9, -0.5, 38.3, -1.3, 37.6,
    -2.9, 36.7, -4.4, 36.7, -5.35, 36.14, -6.0, 36.2, -6.5, 36.9, -7.4, 37.2,
    -7.6, 36.6, -6.9, 36.0, -5.9, 35.6,
  ];

  /* Islands sit on top of the water as land again. */
  const ISLANDS = {
    Sicilia: [15.57, 38.26, 13.36, 38.12, 12.5, 38.02, 12.44, 37.8, 13.08, 37.51,
              14.25, 37.07, 15.14, 36.69, 15.29, 37.07, 15.09, 37.5],
    Sardinia: [8.2, 41.1, 9.2, 41.2, 9.8, 40.5, 9.6, 39.2, 9.1, 39.1, 8.4, 39.1, 8.4, 40.0],
    Corsica: [8.6, 42.9, 9.4, 42.7, 9.5, 42.2, 9.3, 41.6, 9.2, 41.4, 8.6, 41.5, 8.7, 42.3],
    Creta: [23.5, 35.5, 24.8, 35.4, 25.7, 35.3, 26.3, 35.3, 26.1, 35.0, 25.1, 34.9, 24.1, 35.0, 23.5, 35.2],
    Cyprus: [32.3, 35.1, 33.5, 35.4, 34.6, 35.7, 34.0, 34.9, 33.0, 34.6, 32.3, 34.7],
    Euboea: [22.9, 38.9, 23.6, 38.6, 24.6, 38.2, 24.1, 38.0, 23.2, 38.4],
  };

  /* Turns a flat lon,lat list into an SVG path. */
  function pathOf(flat, close) {
    let d = "";
    for (let i = 0; i < flat.length; i += 2) {
      d += (i ? " L" : "M") + px(flat[i]) + " " + py(flat[i + 1]);
    }
    return d + (close === false ? "" : " Z");
  }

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

  /* Called by each leg file. Order of registration is order along the road. */
  function city(spec) {
    const c = Object.assign({ items: [], waypoints: [] }, spec);
    c.at = project(c.lon, c.lat);
    c.order = CITIES.length;
    CITIES.push(c);
    BY_ID.set(c.id, c);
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
    project, px, py, pathOf, WIDTH, HEIGHT, SEA, ISLANDS,
    LEGS, CITIES, BY_ID, WAYPOINTS, city,
    isOpen, cleared, needed, reached, PASS,
    legOf: (c) => LEGS.find((l) => l.id === c.leg),
    citiesOfLeg: (legId) => CITIES.filter((c) => c.leg === legId),
  };
})(typeof window !== "undefined" ? window : globalThis);

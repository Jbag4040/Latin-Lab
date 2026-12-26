/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* ───────────────────────────────────────────────────────────────────────────────────
 * Via Rōmāna — the lesson plan.
 *
 * Everything else in the lab is a pile of material you can enter anywhere: 199 passages
 * across four levels, 50 conversations, 24 speaking cities, two cheat sheets, a gallery
 * and a journal. That suits somebody who already knows what they need. It is no use at
 * all to somebody starting out, who has no way of telling what comes next.
 *
 * This file is the order. Twelve stages, each named for a Roman provincial capital,
 * grouped into four regions that run from a first sentence to Apuleius. A stage opens
 * when the one before it is cleared, and clearing one is defined entirely in terms of
 * work done elsewhere in the lab — so the plan stores almost nothing of its own and
 * cannot drift out of step with the rest.
 *
 * The books are deliberately left out. They are long-form reading rather than graded
 * practice, and pinning a chapter count to a stage would turn a pleasure into a chore.
 *
 * The cities are NOT the speaking journey's cities. That route runs Rome → Greece →
 * Egypt → Africa → home and is about pronunciation; this one runs the provinces and is
 * about the whole course. Keeping the two sets disjoint, apart from Rome at the end,
 * stops the two maps reading as the same map.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  /* A passage counts as done when every one of its sentences has been answered at this
     percentage or better, in the composition direction (English into Latin). Scores are kept
     per sentence, under "<passage id>.<n>#la"; this file used to look for them under the
     passage id, where nothing is ever stored, and no stage could be cleared. */
  const PASS = 80;

  /* ── rewards ──────────────────────────────────────────────────────────────────────
     Two tiers. Each stage earns an honour — the real decorations of the Roman army,
     in roughly their real order of rarity, ending with the grass crown, which was
     awarded perhaps a dozen times in the whole history of the republic. Each region
     earns a standard. Both are objects rather than ranks, which keeps them free of the
     grammatical gender a Latin title would carry. */
  const HONOURS = {
    armillae:   { name: "Armillae", english: "Arm-rings", note: "The first decoration a soldier could earn." },
    torques:    { name: "Torqu\u0113s", english: "Neck-rings", note: "Worn at the throat, taken from the Gauls who wore them first." },
    phalerae:   { name: "Phalerae", english: "Discs", note: "Nine silver discs on a harness across the chest." },
    hasta:      { name: "Hasta p\u016Bra", english: "The headless spear", note: "A spear with no point: the weapon as an honour, not a weapon." },
    vexillum:   { name: "Vexillum", english: "The small banner", note: "A square flag on a crossbar, given to officers." },
    navalis:    { name: "Cor\u014Dna n\u0101v\u0101lis", english: "The naval crown", note: "For the first man onto an enemy deck." },
    vallaris:   { name: "Cor\u014Dna v\u0101ll\u0101ris", english: "The rampart crown", note: "For the first man over an enemy palisade." },
    muralis:    { name: "Cor\u014Dna m\u016Br\u0101lis", english: "The mural crown", note: "For the first man onto the wall of a besieged city." },
    aurea:      { name: "Cor\u014Dna aurea", english: "The golden crown", note: "For killing an enemy in single combat and holding the ground." },
    civica:     { name: "Cor\u014Dna c\u012Bvica", english: "The civic crown", note: "Oak leaves, for saving the life of a fellow citizen." },
    obsidional: { name: "Cor\u014Dna obsidi\u014Dn\u0101lis", english: "The grass crown", note: "Woven from the grass of the field, by an army to the man who saved it. The rarest of them all." },
    triumphal:  { name: "Cor\u014Dna triumph\u0101lis", english: "The laurel of triumph", note: "Laurel, worn on the day of a triumph." },
  };

  const STANDARDS = {
    manipuli: { name: "Signum manipul\u012B", english: "The maniple's standard" },
    cohortis: { name: "Signum cohortis", english: "The cohort's standard" },
    aquila:   { name: "Aquila legi\u014Dnis", english: "The legion's eagle" },
    laurea:   { name: "Laurea triumph\u012B", english: "The triumphal laurel" },
  };

  /* ── regions ─────────────────────────────────────────────────────────────────────── */
  const REGIONS = [
    { id: "principia", n: "I", title: "Prīncipia", english: "Beginnings", standard: "manipuli",
      blurb: "A warm-up for rusty Latin: short passages, the everyday conversations, and the sounds of the language. Skip it if you read already." },
    { id: "provinciae", n: "II", title: "Prōvinciae", english: "The provinces", standard: "cohortis",
      blurb: "Longer sentences and the grammar behind them: purpose, indirect speech, the cases at work." },
    { id: "oriens", n: "III", title: "Iter Orientis", english: "The road east", standard: "aquila",
      blurb: "The subjunctive in earnest, and the constructions a reader meets in prose." },
    { id: "caput", n: "IV", title: "Ad caput mundī", english: "To the head of the world", standard: "laurea",
      blurb: "Everything at once: Apuleius-level passages, the whole of the Colloquia, and the journey home." },
  ];

  /* ── the twelve stages ────────────────────────────────────────────────────────────
     x, y and r place the bubble. The layout is a snake: left to right along the top
     through the western provinces, then back right to left along the bottom through the
     east and home to Rome. The bubbles grow as the work does, so the shape of the course
     is legible before a word of it is read. */
  const CITIES = [
    { id: "tarraco", region: "principia", name: "Tarracō", modern: "Tarragona", x: 120, y: 230, r: 44,
      honour: "armillae",
      lede: "The first stage. A handful of short passages, two conversations and one city of the speaking journey.",
      tasks: [
        { kind: "passages", level: 1, n: 4 },
        { kind: "talk", group: "cotidiana", n: 2 },
        { kind: "journeyCities", n: 1 },
      ] },
    { id: "narbo", region: "principia", name: "Narbō", modern: "Narbonne", x: 252, y: 160, r: 44,
      honour: "torques",
      lede: "Verbs. Read the cheat sheet through once, then put it to work on more of the level-one passages.",
      tasks: [
        { kind: "passages", level: 1, n: 9 },
        { kind: "read", page: "verbs" },
        { kind: "talk", group: "cotidiana", n: 5 },
      ] },
    { id: "massilia", region: "principia", name: "Massilia", modern: "Marseille", x: 388, y: 228, r: 44,
      honour: "phalerae",
      lede: "Finish the everyday conversations and the first leg of the speaking journey.",
      tasks: [
        { kind: "passages", level: 1, n: 15 },
        { kind: "talk", group: "cotidiana", n: 10 },
        { kind: "journeyLeg", leg: "latium" },
      ] },

    { id: "lugdunum", region: "provinciae", name: "Lugdūnum", modern: "Lyon", x: 526, y: 158, r: 49,
      honour: "hasta",
      lede: "Nouns and adjectives. The second cheat sheet, and the first of the level-two passages.",
      tasks: [
        { kind: "passages", level: 2, n: 6 },
        { kind: "read", page: "nouns" },
        { kind: "talk", group: "negotium", n: 3 },
      ] },
    { id: "colonia", region: "provinciae", name: "Colōnia", modern: "Cologne", x: 664, y: 228, r: 49,
      honour: "vexillum",
      lede: "Out in the world: travel, banking, school and the temple, with the second leg of the journey.",
      tasks: [
        { kind: "passages", level: 2, n: 14 },
        { kind: "talk", group: "negotium", n: 6 },
        { kind: "journeyLeg", leg: "appia" },
      ] },
    { id: "londinium", region: "provinciae", name: "Londinium", modern: "London", x: 802, y: 158, r: 49,
      honour: "navalis",
      lede: "The edge of the empire, and the end of the easy going. Level two finished, and Greece on the journey.",
      tasks: [
        { kind: "passages", level: 2, n: 24 },
        { kind: "talk", group: "negotium", n: 9 },
        { kind: "journeyLeg", leg: "graecia" },
      ] },

    { id: "aquileia", region: "oriens", name: "Aquileia", modern: "Aquileia", x: 886, y: 320, r: 54,
      honour: "vallaris",
      lede: "The army conversations begin, and with them the ablative absolute and the impersonal passive.",
      tasks: [
        { kind: "passages", level: 3, n: 10 },
        { kind: "talk", group: "militaris", n: 4 },
        { kind: "visit", page: "gallery" },
      ] },
    { id: "thessalonica", region: "oriens", name: "Thessalonīca", modern: "Thessaloniki", x: 760, y: 408, r: 54,
      honour: "muralis",
      lede: "Deeper into the army, and east on the journey to Ephesus and Alexandria.",
      tasks: [
        { kind: "passages", level: 3, n: 20 },
        { kind: "talk", group: "militaris", n: 8 },
        { kind: "journeyLeg", leg: "oriens" },
      ] },
    { id: "nicomedia", region: "oriens", name: "Nīcomēdīa", modern: "İzmit", x: 616, y: 462, r: 54,
      honour: "aurea",
      lede: "The last of the army, and the first of the arena. Level three finished.",
      tasks: [
        { kind: "passages", level: 3, n: 30 },
        { kind: "talk", group: "militaris", n: 11 },
        { kind: "talk", group: "ludi", n: 3 },
      ] },

    { id: "caesarea", region: "caput", name: "Caesarēa", modern: "Caesarea", x: 470, y: 472, r: 60,
      honour: "civica",
      lede: "Level four opens: Apuleius, Seneca, Tacitus. The arena conversations, and Africa on the journey.",
      tasks: [
        { kind: "passages", level: 4, n: 12 },
        { kind: "talk", group: "ludi", n: 7 },
        { kind: "journeyLeg", leg: "africa" },
      ] },
    { id: "mediolanum", region: "caput", name: "Mediōlānum", modern: "Milan", x: 322, y: 428, r: 60,
      honour: "obsidional",
      lede: "The arena finished and the lovers begun. Look at where your own mistakes fall before the last stage.",
      tasks: [
        { kind: "passages", level: 4, n: 30 },
        { kind: "talk", group: "ludi", n: 10 },
        { kind: "talk", group: "amores", n: 5 },
        { kind: "visit", page: "journal" },
      ] },
    { id: "roma", region: "caput", name: "Rōma", modern: "Rome", x: 166, y: 372, r: 72,
      honour: "triumphal",
      lede: "All fifty conversations, the whole journey home, and fifty-five of the hardest passages in the lab.",
      tasks: [
        { kind: "passages", level: 4, n: 55 },
        { kind: "talk", group: "amores", n: 10 },
        { kind: "journeyLeg", leg: "reditus" },
      ] },
  ];

  const BY_ID = {};
  CITIES.forEach((c, i) => { BY_ID[c.id] = c; c.index = i; });
  const REGION_BY_ID = {};
  REGIONS.forEach((r, i) => { REGION_BY_ID[r.id] = r; r.index = i; });

  const citiesOf = (regionId) => CITIES.filter((c) => c.region === regionId);

  /* ── counting the work ────────────────────────────────────────────────────────────
     Everything below reads state the rest of the lab already keeps. S is a snapshot:
       best    state.best, keyed by sentence id ("<sentence id>#la" when composing)
       journey state.journey, keyed by speaking-city id
       talk    state.talk, keyed by conversation id
       visits  state.plan.visits, the only thing the plan stores for itself
     Nothing here writes. A stage cannot be "completed" except by doing the work. */

  function passagesDone(level, S) {
    const all = (global.LL && global.LL.passages) || [];
    let n = 0;
    for (const p of all) {
      if (p.book || p.level !== level) continue;
      const best = S.best || {};
      /* Sentences are numbered from one; a passage not yet expanded has no ids of its own. */
      if (p.sentences.length && p.sentences.every((s, i) => {
        const b = best[(s.id || `${p.id}.${i + 1}`) + "#la"];
        return b && b.pct >= PASS;
      })) n++;
    }
    return n;
  }

  function passagesAvailable(level) {
    const all = (global.LL && global.LL.passages) || [];
    return all.filter((p) => !p.book && p.level === level).length;
  }

  function talkDone(group, S) {
    const all = (global.TALKS || []).filter((t) => t.group === group);
    return all.filter((t) => (S.talk || {})[t.id] && (S.talk || {})[t.id].cleared).length;
  }

  function journeyCitiesDone(S) {
    const J = global.LJ;
    if (!J) return 0;
    return J.CITIES.filter((c) => J.cleared(c.id, S.journey || {})).length;
  }

  function journeyLegDone(leg, S) {
    const J = global.LJ;
    if (!J) return { done: 0, need: 0 };
    const cs = J.citiesOfLeg(leg);
    return { done: cs.filter((c) => J.cleared(c.id, S.journey || {})).length, need: cs.length };
  }

  /* One task, measured. Returns what it asks for, how far along you are, where to go to
     work on it, and whether it is finished. The view needs no knowledge of the kinds. */
  function measure(task, S) {
    switch (task.kind) {
      case "passages": {
        const done = passagesDone(task.level, S);
        return { label: `Translate ${task.n} passages at level ${task.level}`,
                 done, need: task.n, href: "#/library",
                 note: `${passagesAvailable(task.level)} available`,
                 ok: done >= task.n };
      }
      case "talk": {
        const g = (global.TALK_GROUPS || []).find((x) => x.id === task.group);
        const done = talkDone(task.group, S);
        return { label: `Finish ${task.n} conversations in ${g ? g.title : task.group}`,
                 done, need: task.n, href: "#/talk",
                 note: g ? g.english : "", ok: done >= task.n };
      }
      case "journeyCities": {
        const done = journeyCitiesDone(S);
        return { label: `Clear ${task.n} ${task.n === 1 ? "city" : "cities"} of the speaking journey`,
                 done, need: task.n, href: "#/speak", note: "", ok: done >= task.n };
      }
      case "journeyLeg": {
        const r = journeyLegDone(task.leg, S);
        const J = global.LJ;
        const leg = J && J.LEGS ? J.LEGS.find((l) => l.id === task.leg) : null;
        const legName = leg ? leg.sub : "";
        return { label: `Clear ${leg ? "leg " + leg.n + ", " + leg.name : task.leg} of the speaking journey`,
                 done: r.done, need: r.need, href: "#/speak", note: legName,
                 ok: r.need > 0 && r.done >= r.need };
      }
      case "read":
      case "visit": {
        const seen = !!(S.visits || {})[task.page];
        const where = { verbs: "#/verbs", nouns: "#/nouns", gallery: "#/gallery", journal: "#/journal" };
        const what = { verbs: "Read the verb cheat sheet", nouns: "Read the noun and adjective cheat sheet",
                       gallery: "Walk through the Antiquities gallery", journal: "Look at your journal" };
        return { label: what[task.page] || task.page, done: seen ? 1 : 0, need: 1,
                 href: where[task.page] || "#/", note: "", ok: seen };
      }
      default:
        return { label: "Unknown task", done: 0, need: 1, href: "#/", note: "", ok: false };
    }
  }

  /* A stage is cleared when every one of its tasks is. */
  function cityTasks(cityId, S) {
    const c = BY_ID[cityId];
    return c ? c.tasks.map((t) => measure(t, S)) : [];
  }
  function cleared(cityId, S) {
    const ts = cityTasks(cityId, S);
    return ts.length > 0 && ts.every((t) => t.ok);
  }

  /* Open when the one before it is cleared, or when it is the first of its region. Somebody
     who already reads Caesar should not have to earn that by way of "let there be light", so
     each region is a door in from the street. */
  function isOpen(cityId, S) {
    const c = BY_ID[cityId];
    if (!c) return false;
    if (c.index === 0 || CITIES[c.index - 1].region !== c.region) return true;
    return cleared(CITIES[c.index - 1].id, S);
  }

  /* How far along a stage you are, counted across its tasks rather than as all-or-nothing,
     so a part-finished stage shows as part-finished. */
  function cityFraction(cityId, S) {
    const ts = cityTasks(cityId, S);
    if (!ts.length) return 0;
    let got = 0;
    for (const t of ts) got += Math.min(1, t.need > 0 ? t.done / t.need : (t.ok ? 1 : 0));
    return got / ts.length;
  }

  const regionCleared = (regionId, S) => citiesOf(regionId).every((c) => cleared(c.id, S));

  /* Everything won so far, in the order it was won. */
  function earned(S) {
    const out = { honours: [], standards: [] };
    for (const c of CITIES) if (cleared(c.id, S)) out.honours.push({ city: c, honour: HONOURS[c.honour] });
    for (const r of REGIONS) if (regionCleared(r.id, S)) out.standards.push({ region: r, standard: STANDARDS[r.standard] });
    return out;
  }

  /* Where the course begins unless the learner says otherwise. The lab is for people who
     already have some Latin, so region I is a warm-up and not the front door. */
  const START = "provinciae";
  const startOf = (S) => (REGION_BY_ID[S.start] ? S.start : START);

  /* The stage to point somebody at: the first not yet cleared from where they chose to begin,
     and after that anything they skipped. */
  function current(S) {
    const from = citiesOf(startOf(S))[0].index;
    for (const c of [...CITIES.slice(from), ...CITIES.slice(0, from)]) if (!cleared(c.id, S)) return c;
    return null;
  }

  global.Plan = {
    PASS, START, startOf, REGIONS, CITIES, BY_ID, REGION_BY_ID, HONOURS, STANDARDS,
    citiesOf, measure, cityTasks, cleared, isOpen, cityFraction, regionCleared, earned, current,
    passagesDone, passagesAvailable, talkDone, journeyCitiesDone, journeyLegDone,
  };
})(typeof window !== "undefined" ? window : globalThis);

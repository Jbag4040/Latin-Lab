/* Generates js/data/games.js: 60 word finds and 120 crosswords.
 *
 * Word finds come from the hand-written themes in tools/puzzle-words.js. The letters left over
 * begin with a Latin saying. Crosswords come in three sets of forty: vocabulary from
 * tools/crossword-words.js, which shares no word with the word finds; forms
 * to be made from a dictionary entry (js/data/forms.js); and words missing from quotations
 * (js/data/vocab.js and the passages). The dice are seeded, so the same words always make the
 * same puzzles and a half-solved one is never pulled from under anybody.
 *
 *   node tools/build-games.mjs           (and --check in CI; --print to look at them)
 */
import { createRequire } from "module";
import { fileURLToPath } from "url";
import * as pathM from "path";
import { en, stems, specOf } from "./lib-latin.mjs";
const root = pathM.join(pathM.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const fs = require("fs");
const js = (f) => pathM.join(root, "js", f);
require(js("ll.js")); require(js("grammar.js"));
const E = require(js("engine.js"));
require(js("review.js")); require(js("words.js"));
for (const f of fs.readdirSync(js("data")).filter((f) => /^(batch|classics|forms|vocab)/.test(f)).sort()) require(pathM.join(js("data"), f));
const { THEMES, SAYINGS } = require("./puzzle-words.js"), { LISTS } = require("./crossword-words.js");
const LL = globalThis.LL, LW = globalThis.LW;

let seed = 1;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const k = Math.floor(rnd() * (i + 1)); [b[i], b[k]] = [b[k], b[i]]; } return b; };
const caps = (w) => w.normalize("NFD").replace(/[^A-Za-z]/g, "").toUpperCase().replace(/J/g, "I");
const die = (m) => { console.error("build-games: " + m); process.exit(1); };

/* Real words the dictionary happens not to have. */
const VOUCHED = new Set(["gustatio", "natatio", "russata", "pilula", "pronomen", "meles"]);
if (THEMES.length !== 60 || SAYINGS.length !== 60) die(`${THEMES.length} themes and ${SAYINGS.length} sayings, not sixty`);
if (LISTS.length !== 40) die(`${LISTS.length} crossword lists, not forty`);
/* No word is asked for in a word find and in a crossword too. */
const FOUND = new Set(THEMES.flatMap((t) => t.words.map(([w]) => caps(w)))), listed = new Set();
for (const t of LISTS) for (const [w] of t.words) { const k = caps(w); if (FOUND.has(k)) die(`${w} (${t.la}) is in a word find`); if (listed.has(k)) die(`${w} is in two crossword lists`); listed.add(k); }
for (const t of [...THEMES, ...LISTS]) for (const [w, m] of t.words) {
  if (!m) die(`${w} has no meaning`);
  if (/^[A-Z]/.test(w) || VOUCHED.has(w)) continue;
  const a = en.parseWord(w);
  if (![...(a.results || []), ...(a.uniqueResults || [])].length) die(`${w} (${t.la}) is not in the dictionary`);
}

/* ───────── word finds ───────── */
const EIGHT = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
const FILL = "AAAAAABBCCCDDDEEEEEEEEFGHIIIIIIIILLLMMMNNNNNOOOOPPQRRRRRSSSSSTTTTTTUUUUUVVX";
function hitsOf(grid, word) {
  const n = grid.length, hits = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (grid[r][c] === word[0]) for (const [dr, dc] of EIGHT) {
    let i = 1; while (i < word.length && grid[r + dr * i] && grid[r + dr * i][c + dc * i] === word[i]) i++;
    if (i === word.length) hits.push([r, c, dr, dc]);
  }
  return hits;
}
function wordFind(theme, saying, k) {
  const level = Math.floor(k / 20) + 1, n = 13 + level, dirs = level === 1 ? EIGHT.slice(0, 4) : EIGHT;
  let list = theme.words.map(([w, m]) => ({ show: w, w: caps(w), m })).filter((x) => x.w.length >= 3 && x.w.length <= n);
  /* A palindrome (seges) is found twice over, and so is a word inside another either way round. */
  const back = (w) => [...w].reverse().join("");
  list = list.filter((x) => x.w !== back(x.w));
  list = list.filter((x) => !list.some((y) => y !== x && (y.w.includes(x.w) || y.w.includes(back(x.w)))));
  if (list.length < 11) die(`${theme.la} has only ${list.length} usable words`);
  const secret = caps(saying[0]);
  for (let attempt = 0; attempt < 400; attempt++) {
    const g = Array.from({ length: n }, () => Array(n).fill("")), placed = [];
    for (const x of list.slice().sort((a, b) => b.w.length - a.w.length)) {
      const spots = [];
      for (let t = 0; t < 260; t++) {
        const [dr, dc] = dirs[Math.floor(rnd() * dirs.length)], L = x.w.length - 1, r = Math.floor(rnd() * n), c = Math.floor(rnd() * n);
        const r2 = r + dr * L, c2 = c + dc * L;
        if (r2 < 0 || r2 >= n || c2 < 0 || c2 >= n) continue;
        let share = 0, ok = true;
        for (let i = 0; i <= L && ok; i++) { const v = g[r + dr * i][c + dc * i]; if (v === x.w[i]) share++; else if (v) ok = false; }
        if (ok && share <= L) spots.push({ r, c, dr, dc, s: share + rnd() * 1.5 });
      }
      if (!spots.length) break;
      const p = spots.sort((a, b) => b.s - a.s)[0];
      for (let i = 0; i < x.w.length; i++) g[p.r + p.dr * i][p.c + p.dc * i] = x.w[i];
      placed.push([x.show, x.m, p.r, p.c, p.dr, p.dc]);
    }
    if (placed.length < list.length) continue;
    const free = []; g.forEach((row, r) => row.forEach((v, c) => { if (!v) free.push([r, c]); }));
    if (free.length < secret.length) continue;
    free.forEach(([r, c], i) => { g[r][c] = i < secret.length ? secret[i] : FILL[Math.floor(rnd() * FILL.length)]; });
    /* Short words turn up by accident in the filling; re-roll a letter of each accident. */
    const spare = new Set(free.slice(secret.length).map(([r, c]) => r * 100 + c)), mine = new Map(placed.map((p) => [caps(p[0]), p]));
    let clean = false;
    for (let fix = 0; fix < 400 && !clean; fix++) {
      clean = true;
      for (const x of list) {
        const p = mine.get(x.w);
        const extra = hitsOf(g, x.w).find((q) => q.join() !== p.slice(2).join());
        if (!extra) continue;
        clean = false;
        const cells = [...x.w].map((_, i) => [extra[0] + extra[2] * i, extra[1] + extra[3] * i]).filter(([r, c]) => spare.has(r * 100 + c));
        if (!cells.length) { fix = 1e9; break; }
        const [r, c] = cells[Math.floor(rnd() * cells.length)];
        g[r][c] = FILL[Math.floor(rnd() * FILL.length)];
      }
    }
    if (!clean) continue;
    const order = theme.words.map((w) => w[0]);
    placed.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
    return { id: `f${k + 1}`, la: theme.la, en: theme.en, level, grid: g.map((r) => r.join("")), words: placed, saying };
  }
  die(`could not lay out ${theme.la}`);
}

/* ───────── crosswords ───────── */
const W = 15, H = 13;
function tryGrid(pool, want) {
  const g = new Map(), key = (r, c) => r * 100 + c, put = [];
  let r0 = 0, r1 = 0, c0 = 0, c1 = 0;
  const at = (r, c) => g.get(key(r, c));
  const fits = (w, r, c, down) => {
    const dr = down ? 1 : 0, dc = down ? 0 : 1, L = w.length;
    const R1 = Math.max(r1, r + dr * (L - 1)), C1 = Math.max(c1, c + dc * (L - 1)), R0 = Math.min(r0, r), C0 = Math.min(c0, c);
    if (R1 - R0 >= H || C1 - C0 >= W) return -1;
    if (at(r - dr, c - dc) || at(r + dr * L, c + dc * L)) return -1;
    let cross = 0;
    for (let i = 0; i < L; i++) {
      const y = r + dr * i, x = c + dc * i, v = at(y, x);
      if (v) { if (v.ch !== w[i] || v[down ? "d" : "a"]) return -1; cross++; }
      else if (at(y + dc, x + dr) || at(y - dc, x - dr)) return -1;
    }
    return cross ? cross * 10 - ((R1 - R0) * (C1 - C0) - (r1 - r0) * (c1 - c0)) * 0.12 : -1;
  };
  const lay = (x, r, c, down) => {
    for (let i = 0; i < x.w.length; i++) { const y = r + (down ? i : 0), z = c + (down ? 0 : i), v = at(y, z) || { ch: x.w[i] }; v[down ? "d" : "a"] = 1; g.set(key(y, z), v); }
    r1 = Math.max(r1, r + (down ? x.w.length - 1 : 0)); c1 = Math.max(c1, c + (down ? 0 : x.w.length - 1)); r0 = Math.min(r0, r); c0 = Math.min(c0, c);
    put.push([x, r, c, down ? 1 : 0]);
  };
  const order = shuffle(pool), first = order.findIndex((x) => x.w.length >= 7 && x.w.length <= 12);
  const lead = order.splice(Math.max(0, first), 1)[0];
  lay(lead, 40, 40, 0); r0 = r1 = 40; c0 = 40; c1 = 40 + lead.w.length - 1;
  let left = order;
  for (let pass = 0; pass < 3 && put.length < want; pass++) {
    const later = [];
    for (const x of left) {
      if (put.length >= want) break;
      let best = null;
      for (const [k, v] of g) for (let i = 0; i < x.w.length; i++) if (v.ch === x.w[i]) {
        const r = Math.floor(k / 100), c = k % 100;
        for (const down of [0, 1]) { const y = r - (down ? i : 0), z = c - (down ? 0 : i), s = fits(x.w, y, z, down); if (s > -1e9 && s !== -1 && (!best || s > best.s)) best = { s, y, z, down }; }
      }
      if (best) lay(x, best.y, best.z, best.down); else later.push(x);
    }
    left = later;
  }
  let crossings = 0; for (const v of g.values()) if (v.a && v.d) crossings++;
  return { put, r0, c0, h: r1 - r0 + 1, w: c1 - c0 + 1, crossings, score: put.length * 12 + crossings * 5 - (r1 - r0 + 1) * (c1 - c0 + 1) * 0.12 };
}
/* No line may show the answer to another clue on the same grid. */
function apart(list) {
  const kept = [];
  for (const x of list) if (!kept.some((k) => k.line.has(x.w) || x.line.has(k.w))) kept.push(x);
  return kept;
}
function crossword(id, la, enT, level, pool, want) {
  const uniq = [...new Map(pool.map((x) => [x.w, x])).values()].filter((x) => x.w.length >= 3 && x.w.length <= W);
  if (uniq.length < want + 3) die(`${id} ${enT}: only ${uniq.length} words to choose from`);
  let best = null;
  const quoted = !!uniq[0].line;
  for (let t = 0; t < 260 || (t < 1500 && best.put.length < want - 2); t++) { const g = tryGrid(quoted ? apart(shuffle(uniq)) : uniq, want); if (!best || g.score > best.score) best = g; }
  if (best.put.length < 12) die(`${id} ${enT}: placed only ${best.put.length} of ${want}`);
  const words = best.put.map(([x, r, c, d]) => [x.w, r - best.r0, c - best.c0, d, x.clue]).sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
  return { id, la, en: enT, level, w: best.w, h: best.h, words, used: best.put.map(([x]) => x) };
}

/* Set one: vocabulary, one list to a puzzle. */
const crosswords = LISTS.map((t, i) => {
  seed = 4000 + i;
  return crossword(`x${i + 1}`, t.la, t.en, 1, t.words.map(([w, m]) => ({ w: caps(w), clue: m[0].toUpperCase() + m.slice(1) })), 16);
});

/* Set two: make the form. The clue is a dictionary entry and a parse. */
const made = new Map();
for (const id in LL.forms) for (const r of LL.forms[id]) for (const [w, what] of r[4]) {
  const k = caps(w) + "|" + what;
  if (w.length >= 4 && w.length <= 12 && what.length < 72 && !made.has(k)) made.set(k, { w: caps(w), head: r[3], what, clue: `${r[3]}: ${what}` });
}
const headOf = (h) => caps(h.split(/[ ,(]/)[0]);
const all = [...made.values()].filter((x) => !FOUND.has(x.w) && !FOUND.has(headOf(x.head)) && !listed.has(x.w)
  && !/^present participle, .*ablative singular/.test(x.what));   // -e or -i: both are Latin, so neither is a fair answer
const noun = (x) => /\((m|f|n|m\.\/f)\.?/.test(x.head), verb = (x) => /person|infinitive|imperative|participle|gerundive/.test(x.what), adj = (x) => !noun(x) && !verb(x);
const N1 = (x) => noun(x) && /[^i]ae? \(/.test(x.head) && /ae \(/.test(x.head), N2 = (x) => noun(x) && /[^r]i \(|ri \(/.test(x.head) && !/ei \(/.test(x.head), N3 = (x) => noun(x) && /is \(/.test(x.head);
const conj = (re, no) => (x) => verb(x) && re.test(x.head.split(", ")[1] || "") && !(no && no.test(x.head.split(", ")[0]));
const finite = (x) => /person/.test(x.what), part = (x) => /participle|gerundive/.test(x.what), says = (re) => (x) => re.test(x.what), both = (...t) => (x) => t.every((f) => f(x));
/* The narrow ones choose their words first; the numbers they are printed under are the order here. */
const GRAMMAR = [
  ["Declinatio prima", "First declension", N1],
  ["Declinatio secunda", "Second declension", N2],
  ["Neutra secundae", "Second-declension neuters", both(N2, (x) => /\(n/.test(x.head))],
  ["Declinatio tertia", "Third declension", N3],
  ["Neutra tertiae", "Third-declension neuters", both(N3, (x) => /\(n/.test(x.head))],
  ["Feminina tertiae", "Third-declension feminines", both(N3, (x) => /\(f/.test(x.head))],
  ["Masculina tertiae", "Third-declension masculines", both(N3, (x) => /\(m/.test(x.head))],
  ["Casus genetivus", "Genitives", both(noun, says(/^genitive/))],
  ["Casus accusativus", "Accusatives", both(noun, says(/accusative/))],
  ["Dativus et ablativus", "Datives and ablatives", both(noun, says(/^(dative|ablative)/))],
  ["Pluralia", "Plural nouns", both(noun, (x) => /plural$/.test(x.what) && !/singular/.test(x.what))],
  ["Singularia", "Singular nouns", both(noun, (x) => /singular$/.test(x.what) && !/plural/.test(x.what))],
  ["Adiectiva in us", "Adjectives in -us, -a, -um", (x) => adj(x) && /^\S+us,/.test(x.head)],
  ["Adiectiva tertiae", "Third-declension adjectives", (x) => adj(x) && !/^\S+(us|r),/.test(x.head)],
  ["Adiectiva pluralia", "Plural adjectives", both(adj, (x) => /plural/.test(x.what) && !/singular/.test(x.what))],
  ["Adiectiva varia", "Adjectives of all kinds", adj],
  ["Coniugatio prima", "First conjugation", conj(/ar[ei]$/)],
  ["Coniugatio secunda", "Second conjugation", conj(/er[ei]$/, /[^e]or?$/)],
  ["Coniugatio tertia", "Third conjugation", conj(/(ere|[^e]i)$/, /e(o|or)$/)],
  ["Coniugatio quarta et irregulares", "Fourth conjugation and irregulars", (x) => verb(x) && !/([ae]re|[ae]ri)$/.test(x.head.split(", ")[1] || "") ],
  ["Tempus praesens", "The present indicative", both(finite, says(/present.*indicative/))],
  ["Praesens iterum", "The present indicative again", both(finite, says(/present.*indicative/))],
  ["Tempus imperfectum", "The imperfect", both(finite, says(/imperfect.*indicative/))],
  ["Tempus futurum", "The future", both(finite, says(/future .*indicative/), (x) => !/future perfect/.test(x.what))],
  ["Tempus perfectum", "The perfect", both(finite, says(/(^|, )perfect.*indicative/))],
  ["Coniunctivus praesens", "The present subjunctive", says(/present.*subjunctive/)],
  ["Coniunctivi ceteri", "Other subjunctives", (x) => /subjunctive/.test(x.what) && !/present/.test(x.what)],
  ["Coniunctivi mixti", "Subjunctives of every tense", says(/subjunctive/)],
  ["Genus passivum", "Passive verbs", both(finite, says(/passive/))],
  ["Infinitiva", "Infinitives", says(/infinitive/)],
  ["Imperativa et infinitiva", "Imperatives and infinitives", says(/imperative|infinitive/)],
  ["Participia perfecta", "Perfect participles", says(/perfect participle/)],
  ["Participia praesentia", "Present participles", says(/present participle/)],
  ["Participia varia", "Participles and gerundives", part],
  ["Prima et secunda persona", "First and second persons", says(/(1st|2nd) person/)],
  ["Tertia persona", "Third persons", says(/3rd person singular/)],
  ["Tertia persona pluralis", "Third persons plural", says(/3rd person plural/)],
  ["Verba varia", "Verbs of all kinds", verb],
  ["Nomina varia", "Nouns of all kinds", noun],
  ["Omnia mixta", "Everything at once", () => true],
];
const spent = new Set();
const setTwo = [];
GRAMMAR.map(([la, enT, test], i) => ({ la, enT, test, i, room: new Set(all.filter(test).map((x) => x.head)).size })).sort((a, b) => a.room - b.room || a.i - b.i).forEach(({ la, enT, test, i }) => {
  seed = 7000 + i;
  let pool = all.filter((x) => test(x) && !spent.has(x.w));
  /* One form to a dictionary word, or the clues start answering one another. */
  pool = [...new Map(shuffle(pool).map((x) => [x.head, x])).values()].slice(0, 46);
  const c = crossword(`x${i + 41}`, la, enT, 2, pool, 15);
  c.used.forEach((x) => spent.add(x.w));
  setTwo[i] = c;
});
crosswords.push(...setTwo);

/* Set three: the missing word, in the author's own line. */
const quotes = [];
const byId = new Map(), specs = new Map();
for (const raw of LL.passages) if (!raw.book) raw.sentences.forEach((s, i) => specs.set(s.id || `${raw.id}.${i + 1}`, s.parts.map((t) => (Array.isArray(t) ? specOf(t) : ""))));
/* Whole English words only: the answer key also lists stems such as "cultivat*". */
const WHOLE = new Set(Object.values(LL.vocab).flatMap((v) => v.m.toLowerCase().split(/[^a-z]+/)));
/* What the word means here: the passage's own English for it, found by way of the dictionary.
 * A chunk can hold two words, so take the group that agrees with the dictionary best. */
function sense(v, spec) {
  const known = stems(v.m), first = v.m.split(/[;,]/)[0].replace(/\s*\(.*$/, "").replace(/\/.*/, "").trim();
  let best = null;
  for (const group of String(spec).split(/ ~~? /)[0].split(" & ")) {
    const alts = group.split("|").filter((x) => !x.includes("*")).map((x) => x.trim()).filter((x) => x.length > 2 && x.toLowerCase().split(/[^a-z]+/).every((w) => w.length < 4 || WHOLE.has(w)));
    const hit = alts.filter((x) => { const t = [...stems(x)]; return t.length && t.every((w) => known.has(w)); });
    if (hit.length && (!best || hit.length / alts.length > best.rate)) best = { rate: hit.length / alts.length, hit };
  }
  return best && best.rate >= 0.15 ? best.hit.slice(0, 2).join(", ") : first;
}
/* Read through by hand: where the dictionary's sense is not the author's. */
const PLAIN = { CREVIT: "grow", EFFICIT: "produce", NAVALIA: "dockyards", SUPERUM: "those above", EVADERE: "climb out", SENSI: "feel, realize", POPOSCIT: "demand", ERROR: "trick, deception",
  GESTAS: "done, achieved", MOENIA: "walls", VIGET: "thrive", SOCII: "companion", IUDICES: "juror", REGIONIBUS: "region", OPINIONIBUS: "opinion", MORES: "customs, morals", MEDITARIS: "practice, compose",
  CEDE: "yield", CEDANT: "yield", EXTITISSE: "come into being", APERUIT: "open up, reveal", INFECTOS: "tainted", CASIBUS: "disaster", OPERAE: "effort, trouble", OBTINUERAT: "hold", REFERAM: "recount",
  REQUIRIS: "ask", INSTANS: "loom over", CONSTAT: "it is agreed", PICTURA: "painting", STUDENT: "be keen on", SOLITUDINEM: "desert, emptiness", PULCHERRIMUS: "most handsome", DULCIUS: "sweeter",
  EXEGI: "complete", ACCEDO: "agree with", PROCURATOREM: "governor", OBIECERIT: "throw in the way", NOBILITATE: "noble birth", RELIQUA: "remaining", INFERRET: "bring in", INCLUSI: "shut in",
  RECURSAT: "keep rushing back", NASCITUR: "be born", VENIS: "vein", ASTRA: "star", OBSTIPUI: "be struck dumb", ERUERINT: "overthrow", ADQUIRIT: "gain",
  MOLLIUS: "more softly", FACILE: "easily", DECORUM: "fitting", IMPOTENS: "raging", LONGIUS: "farther off", INSTANTIS: "threaten", PATERE: "lie open",
  ENITERE: "strive", STUDIA: "study, pursuit", AUSPICE: "protector, guide", AUFERRE: "rob", MIRATI: "admire", EXTREMA: "last days", FLAGITIA: "shameful acts",
  GEREBAT: "carry", DIFFERUNT: "differ", INDUCTUS: "lead on", ARTIBUS: "skill", INSTITUTIS: "custom", COMMEANT: "come and go", PARATUR: "prepare",
  MUTATAS: "changed", SPONTE: "accord, free will", NOVIT: "know", TEGIT: "cover", PARUM: "too little", MERIDIATUM: "take a siesta", AEQUORA: "sea",
  DEFUTUTA: "worn out in bed", NECESSE: "necessary", ACRIUS: "more closely, more keenly", HORRENTI: "bristling", OCCIDERE: "set, go down", CAPAX: "roomy", PERDITUM: "lost",
  PATIENS: "able to endure", RAPIDE: "swiftly", MULTANDUM: "punish", DISCEDENS: "go away", GIGNAMUR: "be born", EXCIDEBAT: "slip away", DORMIRE: "be asleep",
  VINDICA: "claim, set free", MILITARE: "be a soldier", LICERE: "be permitted", DESTITUAT: "desert", FALSO: "wrongly", MATURE: "soon, early", EDITA: "raised high",
  NOBILISSIMUS: "most noble", DITISSIMUS: "richest", LAETAS: "lush, joyful", SPATIA: "expanse, span", CAUTIBUS: "crag", SUBIECTIS: "the conquered", REGNA: "reign",
  CONSTITIT: "halt", FAVENT: "be favorable", POTENTIORA: "more powerful", TUTISSIMUS: "safest", GENTES: "people, nation", HIEMES: "winter", SPIRITU: "blast of air",
  RECESSIT: "withdraw", NUNTIA: "messenger", LINGUIS: "tongue", SILENT: "be silent", AUDENTIS: "the daring", COACTA: "drive, compel", PEROSUS: "loathing",
  SEDENS: "sit", PARES: "get ready", ARBOR: "tree", CONVALUERE: "grow strong", SENTIS: "notice, perceive", SPECTAT: "gaze at", BEATISSIMI: "most blessed",
  PRODERE: "betray", VICTA: "conquered", OBSTAT: "stand in the way", IMPONERE: "impose", FORSAN: "perhaps", PUBLICI: "public", SUPREMA: "highest",
  SUMMAE: "greatest", FATA: "fate", SOLVITUR: "loosen, thaw",
  SEGETES: "crops", DIVISA: "divided", RECTIUS: "more rightly, better", PROFESSI: "claim, declare", RIDES: "laugh", ACRIS: "sharp, biting" };
/* "Eclogues 10.69; Georgics 1.145, 3.284" is no help in a clue: give the titles alone. */
const source = (w) => (/;|\d,? and |\d, \d/.test(w) ? [...new Set(w.split(/;| and /).map((x) => x.replace(/[\d.,\u2013\s]+$/g, "").replace(/\s\d.*$/, "").trim()).filter(Boolean))].join(" and ") : w);
for (const raw of LL.passages) { const p = E.expandPassage(raw); if (!p.book) p.sentences.forEach((s) => byId.set(s.id, { p, s })); }
for (const key in LL.vocab) {
  const v = LL.vocab[key];
  for (const [sid, pi, form] of v.c) {
    const { p, s } = byId.get(sid);
    /* Enough of the line to know it by: the chunk, and its neighbours until there are five words. */
    let a = pi, b = pi; const size = () => s.parts.slice(a, b + 1).map((x) => x.la).join(" ").split(/\s+/).length;
    while (size() < 5 && (a > 0 || b < s.parts.length - 1)) { if (b < s.parts.length - 1) b++; else a--; }
    const text = s.parts.slice(a, b + 1).map((x) => x.la).join(" ").replace(/[,;:.]+$/, "");
    const g = LW.gap(text, form, E.laTokens);
    if (!g || (text.match(/\(/g) || []).length !== (text.match(/\)/g) || []).length || text.length > 74 || (text.match(new RegExp(`(?<!\\p{L})${form}`, "giu")) || []).length > 1) continue;
    const blank = [g.before, `${g.open}____${g.tail}`, g.after].filter(Boolean).join(" ");
    quotes.push({ w: caps(g.answer), author: p.author, sid, key, line: new Set(text.split(/[^\p{L}]+/u).filter(Boolean).map(caps).filter((x) => x !== caps(g.answer))), clue: `${blank} (${PLAIN[caps(g.answer)] || sense(v, (specs.get(sid) || [])[pi])}) \u2014 ${source(p.work)}` });
  }
}
const AUTHORS = [["Virgil", 7], ["Horace", 6], ["Cicero", 4], ["Tacitus", 3], ["Julius Caesar", 3], ["Livy", 2], ["Ovid", 4], ["Catullus", 3], ["Pliny the Younger", 2], ["Lucretius", 1], ["Sallust", 2], ["Phaedrus", 1], ["Seneca", 1], ["Juvenal", 1]];
let n = 81;
for (const [author, times] of AUTHORS) {
  const used = new Set();
  for (let t = 0; t < times; t++) {
    seed = 9000 + n;
    const mine = shuffle(quotes.filter((q) => q.author === author && !used.has(q.key) && q.w.length >= 3 && q.w.length <= 12 && !FOUND.has(q.w)));
    const pool = [...new Map(mine.map((x) => [x.key, x])).values()].slice(0, 44);
    const roman = ["", " I", " II", " III", " IV", " V", " VI", " VII"][times > 1 ? t + 1 : 0];
    const name = author.replace("Julius ", "");
    const c = crossword(`x${n}`, ({ Virgil: "Vergilius", Horace: "Horatius", Livy: "Livius", Ovid: "Ovidius", Caesar: "Caesar", Sallust: "Sallustius", "Pliny the Younger": "Plinius", Juvenal: "Iuvenalis" }[name] || name) + roman, `Lines from ${name}${roman}`, 3, pool, 14);
    c.used.forEach((x) => used.add(x.key));
    crosswords.push(c); n++;
  }
}
/* Labelled, like the frank passages, so nobody opens or prints one by surprise. */
const FRANK = /Lupanar|Convicia|Amores/, OBSCENE = /^(PEDICABO|IRRUMABO|PATHICE|CINAEDE|GLUBIT|DEFUTUTA|FUTUT|FUTUE|MENTULA|CUNN)/;
crosswords.forEach((c) => { if (FRANK.test(c.la) || c.words.some(([w, , , , clue]) => OBSCENE.test(w) || /irrumabo|pathice|glubit|futut/i.test(clue))) c.frank = 1; delete c.used; });
if (crosswords.length !== 120) die(`${crosswords.length} crosswords`);
const finds = THEMES.map((t, k) => { seed = 100 + k; return wordFind(t, SAYINGS[k], k); });

finds.forEach((f) => { if (FRANK.test(f.la)) f.frank = 1; });
const row = (x) => JSON.stringify(x);
const body = `/* GENERATED by tools/build-games.mjs; do not edit by hand.
 * finds: grid rows; words as [Latin, meaning, row, column, row step, column step]; the saying in
 * the unused letters. crosswords: words as [answer, row, column, 1 if down, clue]. */
(function (g) { (g.LL = g.LL || { passages: [], books: [] }).games = {
finds: [
${finds.map(row).join(",\n")}
],
crosswords: [
${crosswords.map(row).join(",\n")}
] }; })(typeof window !== "undefined" ? window : globalThis);
`;
const OUT = pathM.join(js("data"), "games.js");
if (process.argv.includes("--print")) for (const c of crosswords) {
  const g = Array.from({ length: c.h }, () => Array(c.w).fill("\u00b7"));
  for (const [w, r, col, d] of c.words) [...w].forEach((ch, i) => { g[r + (d ? i : 0)][col + (d ? 0 : i)] = ch; });
  console.log(`\n${c.id} ${c.en} (${c.words.length} words, ${c.w}x${c.h})\n${g.map((r) => r.join(" ")).join("\n")}\n${c.words.map((w) => `${w[0]}: ${w[4]}`).join("\n")}`);
}
if (process.argv.includes("--check")) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, "utf8") !== body) { console.error("js/data/games.js is stale: run node tools/build-games.mjs"); process.exit(1); }
  console.log(`games.js is current: ${finds.length} word finds, ${crosswords.length} crosswords.`);
} else { fs.writeFileSync(OUT, body); console.log(`wrote ${finds.length} word finds and ${crosswords.length} crosswords (${(body.length / 1024).toFixed(0)} KB)`); }

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Generates js/data/games.js: 120 crosswords and 120 word finds, each in three sets of forty that
 * grow harder and longer.
 *
 *              easy                     medium                        hard
 * crosswords   vocabulary, 16 words     forms, 24 words, 19 x 19      quotations and bare forms, 32, 23 x 23
 * word finds   14 x 14, Latin given     18 x 18, English only         22 x 22, the form has to be made
 *
 * Word lists are by hand (tools/puzzle-words.js, tools/crossword-words.js); forms are made and
 * checked by tools/inflect.mjs; quotations come from the passages through js/data/vocab.js. No
 * answer is used in both kinds of puzzle. The dice are seeded, so the same words always make the
 * same puzzles and a half-solved one is never pulled from under anybody.
 *
 *   node tools/build-games.mjs           (and --check in CI; --print to look at them)
 */
import { createRequire } from "module";
import { fileURLToPath } from "url";
import * as pathM from "path";
import { en, stems, specOf } from "./lib-latin.mjs";
import { formsOf } from "./inflect.mjs";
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
const VOUCHED = new Set(["gustatio", "natatio", "russata", "pilula", "pronomen", "meles", "recitatio", "fascinum", "lararium", "odeum", "luctatio", "pharus", "moretum", "lippitudo", "gangraena", "splen", "perspicuitas"]);
if (THEMES.length !== 80 || SAYINGS.length !== 120) die(`${THEMES.length} themes and ${SAYINGS.length} sayings, not 80 and 120`);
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
  const level = Math.floor(k / 40) + 1, n = [14, 18, 22][level - 1], most = [14, 22, 28][level - 1], dirs = level === 1 ? EIGHT.slice(0, 4) : EIGHT;
  let list = theme.words.map(([w, m]) => ({ show: w, w: caps(w), m })).filter((x) => x.w.length >= 3 && x.w.length <= n);
  /* A palindrome (seges) is found twice over, and so is a word inside another either way round. */
  const back = (w) => [...w].reverse().join("");
  list = list.filter((x) => x.w !== back(x.w));
  list = list.filter((x) => !list.some((y) => y !== x && (y.w.includes(x.w) || y.w.includes(back(x.w)))));
  if (list.length > most) { const keep = new Set(shuffle(list).slice(0, most)); list = list.filter((x) => keep.has(x)); }
  if (list.length < [11, 20, 26][level - 1]) die(`${theme.la} has only ${list.length} usable words`);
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
    return { id: `${k < 40 ? "f" : "w"}${k + 1}`, la: theme.la, en: theme.en, level, grid: g.map((r) => r.join("")), words: placed, saying };
  }
  die(`could not lay out ${theme.la}`);
}

/* ───────── crosswords ───────── */
let W = 15, H = 13;                                  // set before each set of crosswords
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
    return cross ? cross * 10 - ((R1 - R0) * (C1 - C0) - (r1 - r0) * (c1 - c0)) * (W > 15 ? 0.05 : 0.12) : -1;
  };
  const lay = (x, r, c, down) => {
    for (let i = 0; i < x.w.length; i++) { const y = r + (down ? i : 0), z = c + (down ? 0 : i), v = at(y, z) || { ch: x.w[i] }; v[down ? "d" : "a"] = 1; g.set(key(y, z), v); }
    r1 = Math.max(r1, r + (down ? x.w.length - 1 : 0)); c1 = Math.max(c1, c + (down ? 0 : x.w.length - 1)); r0 = Math.min(r0, r); c0 = Math.min(c0, c);
    put.push([x, r, c, down ? 1 : 0]);
  };
  const order = shuffle(pool), first = order.findIndex((x) => x.w.length >= 7 && x.w.length <= W - 3);
  const lead = order.splice(Math.max(0, first), 1)[0];
  lay(lead, 40, 40, 0); r0 = r1 = 40; c0 = 40; c1 = 40 + lead.w.length - 1;
  let left = order;
  for (let pass = 0; pass < (W > 15 ? 6 : 3) && put.length < want; pass++) {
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
  return { put, r0, c0, h: r1 - r0 + 1, w: c1 - c0 + 1, crossings, score: put.length * 12 + crossings * 5 - (r1 - r0 + 1) * (c1 - c0 + 1) * (W > 15 ? 0.06 : 0.12) };
}
/* No line may show the answer to another clue on the same grid. */
function apart(list) {
  const kept = [];
  for (const x of list) if (!kept.some((k) => (k.line && k.line.has(x.w)) || (x.line && x.line.has(k.w)))) kept.push(x);
  return kept;
}
function crossword(id, la, enT, level, pool, want) {
  const uniq = [...new Map(pool.map((x) => [x.w, x])).values()].filter((x) => x.w.length >= 3 && x.w.length <= W);
  if (uniq.length < want + 3) die(`${id} ${enT}: only ${uniq.length} words to choose from`);
  let best = null;
  const quoted = uniq.some((x) => x.line);
  const tries = [260, 110, 90][level - 1];
  for (let t = 0; t < tries || (t < (level === 1 ? 1500 : tries * 3) && best.put.length < want - (level === 1 ? 2 : 1)); t++) { const g = tryGrid(quoted ? apart(shuffle(uniq)) : uniq, want); if (!best || g.score > best.score) best = g; }
  if (best.put.length < [12, 20, 28][level - 1]) die(`${id} ${enT}: placed only ${best.put.length} of ${want}`);
  const words = best.put.map(([x, r, c, d]) => [x.w, r - best.r0, c - best.c0, d, x.clue]).sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
  return { id, la, en: enT, level, w: best.w, h: best.h, words, used: best.put.map(([x]) => x) };
}

/* Set one: vocabulary, one list to a puzzle. */
const crosswords = LISTS.map((t, i) => {
  seed = 4000 + i;
  return crossword(`x${i + 1}`, t.la, t.en, 1, t.words.map(([w, m]) => ({ w: caps(w), clue: m[0].toUpperCase() + m.slice(1) })), 16);
});

/* ───────── forms ─────────
   A form is asked for once in the whole collection, and never of a word from the word lists. */
const spent = new Set([...FOUND, ...listed]);
const FORMS = formsOf(Object.keys(LL.vocab)).filter((x) => { x.up = caps(x.w); return x.up.length <= 14 && !FOUND.has(caps(x.first)); });
/* A form with two parses is still one answer, but not if the clue could mean another spelling. */
const N = (f) => (x) => x.pos === "N" && f(x), V = (f) => (x) => x.pos === "V" && f(x), A = (f) => (x) => x.pos === "ADJ" && f(x);
const fin = (t, m, v) => V((x) => x.per && (!t || t.includes(x.t)) && (!m || x.m === m) && (!v || x.v === v)), part = (re) => V((x) => x.part && re.test(x.part));
const yes = () => true, present = (x) => x.per && ["PRES", "IMPF", "FUT"].includes(x.t) && x.m === "IND";
const pick = (test, many, size) => {
  /* One form to a dictionary word, or the clues start answering one another. */
  const pool = [...new Map(shuffle(FORMS.filter((x) => !spent.has(x.up) && test(x))).map((x) => [x.first, x])).values()].filter((x) => x.up.length <= size);
  return [...new Map(pool.map((x) => [x.up, x])).values()].slice(0, many);
};
const FORTY = (list, what) => { if (list.length !== 40) die(`${list.length} ${what}, not forty`); return list; };
const MEDIUM = FORTY([
  ["Declinatio prima", "First declension", N((x) => x.decl === 1)],
  ["Declinatio secunda", "Second declension", N((x) => x.decl === 2)],
  ["Declinationes prima et secunda", "First and second declensions", N((x) => x.decl <= 2)],
  ["Declinatio tertia", "Third declension", N((x) => x.decl === 3)],
  ["Feminina tertiae", "Third-declension feminines", N((x) => x.decl === 3 && x.g === "f")],
  ["Masculina et neutra tertiae", "Third-declension masculines and neuters", N((x) => x.decl === 3 && x.g !== "f")],
  ["Tertia quarta quinta", "Third, fourth and fifth declensions", N((x) => x.decl >= 3)],
  ["Casus accusativus", "Accusatives", N((x) => x.c === "ACC")],
  ["Casus dativus et ablativus", "Datives and ablatives", N((x) => x.c === "DAT" || x.c === "ABL")],
  ["Pluralia", "Plural nouns", N((x) => x.num === "P")],
  ["Singularia", "Singular nouns", N((x) => x.num === "S")],
  ["Nomina varia", "Nouns of all kinds", N(yes)],
  ["Adiectiva masculina", "Masculine adjectives", A((x) => x.g === "m")],
  ["Adiectiva feminina", "Feminine adjectives", A((x) => x.g === "f")],
  ["Adiectiva pluralia", "Plural adjectives", A((x) => x.num === "P")],
  ["Adiectiva singularia", "Singular adjectives", A((x) => x.num === "S")],
  ["Adiectiva varia", "Adjectives of all kinds", A(yes)],
  ["Nomina et adiectiva", "Nouns and adjectives", (x) => x.pos !== "V"],
  ["Coniugatio prima", "First conjugation", V((x) => present(x) && x.conj === 1)],
  ["Coniugatio secunda", "Second conjugation", V((x) => present(x) && x.conj === 2)],
  ["Coniugatio tertia", "Third conjugation", V((x) => present(x) && x.conj === 3)],
  ["Coniugatio quarta et mixta", "Fourth and mixed conjugations", V((x) => x.per && x.m === "IND" && x.conj >= 4)],
  ["Coniugationes prima et secunda", "First and second conjugations", V((x) => present(x) && x.conj <= 2)],
  ["Coniugationes tertia et quarta", "Third and fourth conjugations", V((x) => present(x) && x.conj >= 3)],
  ["Tempus praesens", "The present", fin(["PRES"], "IND", "ACTIVE")],
  ["Praesens iterum", "The present again", fin(["PRES"], "IND")],
  ["Tempus imperfectum", "The imperfect", fin(["IMPF"], "IND", "ACTIVE")],
  ["Imperfectum iterum", "The imperfect again", fin(["IMPF"], "IND")],
  ["Tempus futurum", "The future", fin(["FUT"], "IND", "ACTIVE")],
  ["Futurum iterum", "The future again", fin(["FUT"], "IND")],
  ["Tempus perfectum", "The perfect", fin(["PERF"], "IND")],
  ["Perfectum iterum", "The perfect again", fin(["PERF"], "IND")],
  ["Praesens et futurum", "Present or future?", fin(["PRES", "FUT"], "IND")],
  ["Imperfectum et perfectum", "Imperfect or perfect?", fin(["IMPF", "PERF"], "IND")],
  ["Prima persona", "First persons", V((x) => present(x) && x.per === "1")],
  ["Secunda persona", "Second persons", V((x) => present(x) && x.per === "2")],
  ["Tertia persona", "Third persons", V((x) => present(x) && x.per === "3")],
  ["Participia praesentia", "Present participles", part(/^present/)],
  ["Verba varia", "Verbs of all kinds", V((x) => x.per && x.m === "IND" && x.t !== "PLUP" && x.t !== "FUTP")],
  ["Omnia mixta", "Everything at once", (x) => x.pos !== "V" || (x.per && x.m === "IND" && x.t !== "FUTP")],
], "medium crosswords");
W = 19; H = 19;
MEDIUM.forEach(([la, enT, test], i) => {
  seed = 7000 + i;
  const c = crossword(`y${i + 41}`, la, enT, 2, pick(test, 80, 13).map((x) => ({ w: x.up, clue: `${x.head}: ${x.what}` })), 24);
  c.used.forEach((x) => spent.add(x.w));
  crosswords.push(c);
});

/* The hard word finds: the headword and a parse; make the form, then find it. */
const HARD = FORTY([
  ["Plusquamperfectum", "The pluperfect", fin(["PLUP"], "IND")],
  ["Plusquamperfectum iterum", "The pluperfect again", fin(["PLUP"], "IND")],
  ["Futurum exactum", "The future perfect", fin(["FUTP"], "IND")],
  ["Futurum exactum iterum", "The future perfect again", fin(["FUTP"], "IND")],
  ["Tempora perfecta", "The whole perfect system", fin(["PERF", "PLUP", "FUTP"])],
  ["Tempora perfecta iterum", "The perfect system again", fin(["PERF", "PLUP", "FUTP"])],
  ["Coniunctivus praesens", "The present subjunctive", fin(["PRES"], "SUB", "ACTIVE")],
  ["Praesens coniunctivi iterum", "The present subjunctive again", fin(["PRES"], "SUB")],
  ["Praesens coniunctivi tertium", "The present subjunctive once more", fin(["PRES"], "SUB")],
  ["Coniunctivus imperfectus", "The imperfect subjunctive", fin(["IMPF"], "SUB", "ACTIVE")],
  ["Imperfectum coniunctivi iterum", "The imperfect subjunctive again", fin(["IMPF"], "SUB")],
  ["Coniunctivus plusquamperfectus", "The pluperfect subjunctive", fin(["PLUP"], "SUB")],
  ["Plusquamperfectum coniunctivi iterum", "The pluperfect subjunctive again", fin(["PLUP"], "SUB")],
  ["Coniunctivi mixti", "Subjunctives of every tense", fin(null, "SUB")],
  ["Coniunctivi mixti iterum", "More subjunctives of every tense", fin(null, "SUB")],
  ["Praesens an coniunctivus", "Indicative or subjunctive?", fin(["PRES"])],
  ["Indicativus an coniunctivus", "Which mood?", fin(["IMPF", "PLUP"])],
  ["Genus passivum", "The passive", fin(null, null, "PASSIVE")],
  ["Genus passivum iterum", "The passive again", fin(null, null, "PASSIVE")],
  ["Genus passivum tertium", "The passive once more", fin(null, null, "PASSIVE")],
  ["Passiva et deponentia", "Passives and deponents", V((x) => x.dep || x.v === "PASSIVE")],
  ["Passiva et deponentia iterum", "Passives and deponents again", V((x) => x.dep || x.v === "PASSIVE")],
  ["Infinitiva et coniunctivi", "Infinitives and subjunctives", V((x) => x.m === "INF" || (x.m === "SUB" && x.t === "PLUP"))],
  ["Participia perfecta", "Perfect participles", part(/^perfect/)],
  ["Participia perfecta iterum", "Perfect participles again", part(/^perfect/)],
  ["Participia futura", "Future participles", part(/^future/)],
  ["Participia futura iterum", "Future participles again", part(/^future/)],
  ["Gerundiva", "Gerundives", part(/^gerundive/)],
  ["Gerundiva iterum", "Gerundives again", part(/^gerundive/)],
  ["Participia praesentia", "Present participles", part(/^present/)],
  ["Participia mixta", "Participles of every kind", part(/./)],
  ["Participia mixta iterum", "More participles of every kind", part(/./)],
  ["Coniugatio prima", "First conjugation from end to end", V((x) => x.conj === 1)],
  ["Coniugatio secunda", "Second conjugation from end to end", V((x) => x.conj === 2)],
  ["Coniugatio tertia", "Third conjugation from end to end", V((x) => x.conj === 3)],
  ["Coniugatio quarta et mixta", "Fourth and mixed conjugations from end to end", V((x) => x.conj >= 4)],
  ["Casus obliqui", "Nouns out of the nominative", N((x) => x.c !== "NOM")],
  ["Adiectiva", "Adjectives", A(yes)],
  ["Verba varia", "Any form of any verb", V(yes)],
  ["Omnia mixta", "Any form of anything", yes],
], "hard word finds");
const hardFinds = HARD.map(([la, en, test], i) => {
  seed = 5000 + i;
  const f = wordFind({ la, en, words: pick(test, 34, 14).map((x) => [x.w, `${x.first}: ${x.brief}`]) }, SAYINGS[80 + i], 80 + i);
  f.words.forEach((w) => spent.add(caps(w[0])));
  return f;
});
const inFinds = new Set([...FOUND, ...hardFinds.flatMap((f) => f.words.map((w) => caps(w[0])))]);

/* Set three: missing words in one author's lines, crossed with forms to be made from a bare headword. */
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
  IACTATUS: "toss about", DOLENS: "resent, grieve", CONVENIAT: "be right, suit", LACRIMAE: "tear", CARPITUR: "consume", PATET: "stand open", CONSUERUNT: "be accustomed", ADGREDIOR: "undertake", PENDUNT: "pay", FORTISSIMI: "bravest", PRAELATA: "preferred", STATO: "fixed, appointed", PROMISSA: "hanging long", IMPERITANTE: "rule", PROFANUM: "uninitiated", OBSTA: "resist", VECTUS: "carried", NOTAT: "mark down", CONSILIA: "plan", CONCEPIT: "conceive", VERIUS: "more truly", VELOCIUS: "swifter", AUDENTIOR: "bolder", AUFEREBATUR: "take away", URGENDO: "press on", FORMOSISSIMUS: "most beautiful", SEVERIORUM: "rather stern", ORBE: "circle, world", FLECTENTEM: "bend", NITI: "strive", ATTENDERES: "listen closely",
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
W = 23; H = 23;
const TOUGH = (x) => x.pos === "V" ? (x.m === "SUB" || x.m === "INF" || x.v === "PASSIVE" || x.v === "DEP" || x.t === "PLUP" || x.t === "FUTP" || !!x.part) : x.c !== "NOM" && x.pos === "N";
for (const [author, times] of AUTHORS) {
  const used = new Set();
  for (let t = 0; t < times; t++) {
    seed = 9000 + n;
    const mine = shuffle(quotes.filter((q) => q.author === author && !used.has(q.key) && q.w.length >= 4 && q.w.length <= 14 && !inFinds.has(q.w) && !spent.has(q.w)));
    const lines = apart([...new Map(mine.map((x) => [x.key, x])).values()]).slice(0, Math.max(26, Math.min(40, Math.ceil(mine.length / (times - t)))));
    const roman = ["", " I", " II", " III", " IV", " V", " VI", " VII"][times > 1 ? t + 1 : 0];
    const name = author.replace("Julius ", "");
    const forms = pick(TOUGH, 26, 14).map((x) => ({ w: x.up, bare: true, clue: `${x.first}: ${x.what}` }));
    const c = crossword(`y${n}`, ({ Virgil: "Vergilius", Horace: "Horatius", Livy: "Livius", Ovid: "Ovidius", Caesar: "Caesar", Sallust: "Sallustius", "Pliny the Younger": "Plinius", Juvenal: "Iuvenalis" }[name] || name) + roman, `${name}${roman}`, 3, [...lines, ...forms], 32);
    c.used.forEach((x) => { if (x.bare) spent.add(x.w); else used.add(x.key); });
    crosswords.push(c); n++;
  }
}
/* Labelled, like the frank passages, so nobody opens or prints one by surprise. */
const FRANK = /Lupanar|Convicia|Amores/, OBSCENE = /^(PEDICABO|IRRUMABO|PATHICE|CINAEDE|GLUBIT|DEFUTUTA|FUTUT|FUTUE|MENTULA|CUNN)/;
crosswords.forEach((c) => { if (FRANK.test(c.la) || c.words.some(([w, , , , clue]) => OBSCENE.test(w) || /irrumabo|pathice|glubit|futut/i.test(clue))) c.frank = 1; delete c.used; });
if (crosswords.length !== 120) die(`${crosswords.length} crosswords`);
const finds = [...THEMES.map((t, k) => { seed = 100 + k; return wordFind(t, SAYINGS[k], k); }), ...hardFinds];

finds.forEach((f) => { if (FRANK.test(f.la)) f.frank = 1; });
const row = (x) => JSON.stringify(x);
const body = `/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* GENERATED by tools/build-games.mjs; do not edit by hand.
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

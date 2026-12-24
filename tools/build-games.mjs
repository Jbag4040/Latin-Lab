/* Generates js/data/games.js: sixty word finds and sixty crosswords.
 *
 * Word finds come from the hand-written themes in tools/puzzle-words.js. The letters left over
 * begin with a Latin saying. Crosswords come in three sets of twenty: themed vocabulary; forms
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
const { THEMES, SAYINGS } = require("./puzzle-words.js");
const LL = globalThis.LL, LW = globalThis.LW;

let seed = 1;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const k = Math.floor(rnd() * (i + 1)); [b[i], b[k]] = [b[k], b[i]]; } return b; };
const caps = (w) => w.normalize("NFD").replace(/[^A-Za-z]/g, "").toUpperCase().replace(/J/g, "I");
const die = (m) => { console.error("build-games: " + m); process.exit(1); };

/* Real words the dictionary happens not to have. */
const VOUCHED = new Set(["gustatio", "natatio", "russata", "pilula"]);
if (THEMES.length !== 60 || SAYINGS.length !== 60) die(`${THEMES.length} themes and ${SAYINGS.length} sayings, not sixty`);
for (const t of THEMES) for (const [w, m] of t.words) {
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
  for (let t = 0; t < 260; t++) { const g = tryGrid(quoted ? apart(shuffle(uniq)) : uniq, want); if (!best || g.score > best.score) best = g; }
  if (best.put.length < want - 2) die(`${id} ${enT}: placed only ${best.put.length} of ${want}`);
  const words = best.put.map(([x, r, c, d]) => [x.w, r - best.r0, c - best.c0, d, x.clue]).sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
  return { id, la, en: enT, level, w: best.w, h: best.h, words, used: best.put.map(([x]) => x) };
}

/* Set one: two themes to a puzzle, put together because they belong together. */
const PAIRS = [["In schola", "Libri"], ["In foro", "In urbe"], ["Domus", "Ad cenam"], ["Familia", "Nuptiae"], ["Corpus", "Medicina"], ["Tempus", "Tempestas"],
  ["Animalia", "Aves"], ["Arbores", "In agris"], ["In mari", "Itinera"], ["Artifices", "Pecunia"], ["Legio", "Bellum"], ["Arena", "Circus"], ["Theatrum", "Poetae"],
  ["Res publica", "Iudicium"], ["Sacra", "Di deaeque"], ["Inferi", "Mors"], ["Amor", "Lupanar"], ["Convicia", "Scelera"], ["Vitia", "Virtutes"], ["Stoici", "Epicurus"]];
const theme = (la) => THEMES.find((t) => t.la === la) || die(`no theme ${la}`);
const crosswords = PAIRS.map(([a, b], i) => {
  seed = 4000 + i;
  const pool = [...theme(a).words, ...theme(b).words].map(([w, m]) => ({ w: caps(w), clue: m[0].toUpperCase() + m.slice(1) }));
  return crossword(`c${i + 1}`, `${a} \u00b7 ${b}`, `${theme(a).en} \u00b7 ${theme(b).en}`, 1, pool, 16);
});

/* Set two: make the form. The clue is a dictionary entry and a parse. */
const made = new Map();
for (const id in LL.forms) for (const r of LL.forms[id]) for (const [w, what] of r[4]) {
  const k = caps(w) + "|" + what;
  if (w.length >= 4 && w.length <= 12 && what.length < 72 && !made.has(k)) made.set(k, { w: caps(w), head: r[3], what, clue: `${r[3]}: ${what}` });
}
const all = [...made.values()];
const noun = (x) => /\((m|f|n|m\.\/f)\.?/.test(x.head), verb = (x) => /person|infinitive|imperative|participle|gerundive/.test(x.what), adj = (x) => !noun(x) && !verb(x);
const GRAMMAR = [
  ["Declinatio prima et secunda", "First and second declension", (x) => noun(x) && /(ae|i) \((f|m|n|m\.\/f)\.\)$/.test(x.head)],
  ["Declinatio secunda iterum", "First and second declension again", (x) => noun(x) && /(ae|i) \((f|m|n|m\.\/f)\.\)$/.test(x.head)],
  ["Declinatio tertia", "Third declension", (x) => noun(x) && /is \(/.test(x.head)],
  ["Declinatio tertia iterum", "Third declension again", (x) => noun(x) && /is \(/.test(x.head)],
  ["Casus obliqui", "Genitives, datives and ablatives", (x) => noun(x) && /^(genitive|dative|ablative)/.test(x.what)],
  ["Pluralia", "Plural nouns", (x) => noun(x) && /plural$/.test(x.what) && !/singular/.test(x.what)],
  ["Adiectiva", "Adjectives", adj],
  ["Adiectiva iterum", "Adjectives again", adj],
  ["Tempus praesens", "The present indicative", (x) => /person.*present.*indicative/.test(x.what)],
  ["Tempora duratura", "Imperfect and future", (x) => /person.*(imperfect|future ).*indicative/.test(x.what) && !/future perfect/.test(x.what)],
  ["Perfecta", "The perfect and pluperfect", (x) => /person.*(, perfect|pluperfect).*indicative/.test(x.what) || /perfect active infinitive/.test(x.what)],
  ["Modus coniunctivus", "The present subjunctive", (x) => /present.*subjunctive/.test(x.what)],
  ["Coniunctivi ceteri", "Subjunctives of every tense", (x) => /subjunctive/.test(x.what)],
  ["Genus passivum", "Passives", (x) => /passive/.test(x.what)],
  ["Infinitiva et imperativa", "Infinitives and imperatives", (x) => /infinitive|imperative/.test(x.what)],
  ["Prima persona", "First persons", (x) => /1st person/.test(x.what)],
  ["Tertia persona", "Third persons", (x) => /3rd person/.test(x.what)],
  ["Verba varia", "Verbs of all kinds", verb],
  ["Nomina varia", "Nouns of all kinds", noun],
  ["Omnia mixta", "Everything at once", () => true],
];
const spent = new Set();
GRAMMAR.forEach(([la, enT, test], i) => {
  seed = 7000 + i;
  let pool = all.filter((x) => test(x) && !spent.has(x.w));
  /* One form to a dictionary word, or the clues start answering one another. */
  pool = [...new Map(shuffle(pool).map((x) => [x.head, x])).values()].slice(0, 46);
  const c = crossword(`c${i + 21}`, la, enT, 2, pool, 15);
  c.used.forEach((x) => spent.add(x.w));
  crosswords.push(c);
});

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
const AUTHORS = [["Virgil", 4], ["Horace", 4], ["Cicero", 2], ["Tacitus", 2], ["Julius Caesar", 1], ["Livy", 2], ["Ovid", 2], ["Catullus", 1], ["Lucretius", 1], ["Sallust", 1]];
let n = 41;
for (const [author, times] of AUTHORS) {
  const used = new Set();
  for (let t = 0; t < times; t++) {
    seed = 9000 + n;
    const mine = shuffle(quotes.filter((q) => q.author === author && !used.has(q.key) && q.w.length >= 3 && q.w.length <= 12));
    const pool = [...new Map(mine.map((x) => [x.key, x])).values()].slice(0, 44);
    const roman = ["", " I", " II", " III", " IV"][times > 1 ? t + 1 : 0];
    const name = author.replace("Julius ", "");
    const c = crossword(`c${n}`, ({ Virgil: "Vergilius", Horace: "Horatius", Livy: "Livius", Ovid: "Ovidius", Caesar: "Caesar", Sallust: "Sallustius" }[name] || name) + roman, `Lines from ${name}${roman}`, 3, pool, 14);
    c.used.forEach((x) => used.add(x.key));
    crosswords.push(c); n++;
  }
}
/* Labelled, like the frank passages, so nobody opens or prints one by surprise. */
const FRANK = /Lupanar|Convicia/, OBSCENE = /^(PEDICABO|IRRUMABO|PATHICE|CINAEDE|GLUBIT|FUTU|MENTULA|CUNN)/;
crosswords.forEach((c) => { if (FRANK.test(c.la) || c.words.some(([w, , , , clue]) => OBSCENE.test(w) || /irrumabo|pathice|glubit/i.test(clue))) c.frank = 1; delete c.used; });
if (crosswords.length !== 60) die(`${crosswords.length} crosswords`);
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

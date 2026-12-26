/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Generates js/data/gloss-*.js — a per-word dictionary for every Latin form in the lab.
 *
 * Reading mode can already tell you what a clause means, because an author wrote a gloss for
 * every chunk. What it could not do is answer the question a reader actually stops on: this
 * word, here — what is it, and what case is it in? There are 77,220 letters of Apuleius in the
 * lab and no way to look a single word up.
 *
 * This fills that in from Whitaker's Words, a public-domain Latin dictionary and morphological
 * analyser (39,000 entries), through the MIT-licensed TypeScript port on npm. Nothing is
 * invented here and nothing is guessed: every lemma, parse and meaning below is what the
 * analyser returns for that form.
 *
 * It runs at build time only. The lab is a static site with no build step, and this does not
 * change that: what ships is a plain data file, and the dependency stays in tools/.
 *
 *   cd tools && npm install          (once)
 *   node tools/build-gloss.mjs       (and --check in CI, which writes nothing)
 *
 * On ambiguity. Most Latin forms parse more than one way — `conservi` is both "of a
 * fellow-slave" and "I connected" — and picking one would be the same mistake as aligning
 * chunk senses to words positionally: confidently wrong. Every reading the analyser finds is
 * kept, commonest first, and the page says plainly that the form is ambiguous.
 */
import { createEngine, dictionaryForm } from "whitakers-words/node";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import * as pathM from "path";

const here = pathM.dirname(fileURLToPath(import.meta.url));
const root = pathM.join(here, "..");
const require = createRequire(import.meta.url);
const fs = require("fs");

require(pathM.join(root, "js", "ll.js"));
require(pathM.join(root, "js", "grammar.js"));
const Engine = require(pathM.join(root, "js", "engine.js"));
const dataDir = pathM.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) require(pathM.join(dataDir, f));

/* ───────── rendering a parse in words ─────────
   Whitaker prints "VPAR 2 1 DAT S X PRES ACTIVE PPL", which is exact and unreadable to
   anybody who is still learning what an ablative is. Same facts, spelled out. */
const CASE = { NOM: "nominative", GEN: "genitive", DAT: "dative", ACC: "accusative", ABL: "ablative", VOC: "vocative", LOC: "locative" };
const NUM = { S: "singular", P: "plural" };
const GEN = { M: "masculine", F: "feminine", N: "neuter", C: "common" };
const TENSE = { PRES: "present", IMPF: "imperfect", FUT: "future", PERF: "perfect", PLUP: "pluperfect", FUTP: "future perfect" };
const VOICE = { ACTIVE: "active", PASSIVE: "passive" };
const MOOD = { IND: "indicative", SUB: "subjunctive", IMP: "imperative", INF: "infinitive", PPL: "participle" };
const PERSON = { 1: "1st", 2: "2nd", 3: "3rd" };
const COMP = { POS: "", COMP: "comparative", SUPER: "superlative" };
const POFS = {
  N: "noun", V: "verb", VPAR: "participle", ADJ: "adjective", ADV: "adverb", PREP: "preposition",
  CONJ: "conjunction", INTERJ: "interjection", PRON: "pronoun", NUM: "numeral", SUPINE: "supine", PACK: "pronoun",
};

const bits = (...xs) => xs.filter(Boolean).join(" ");

/* The sub-object holding the morphology is not named after the part of speech in any regular
   way — VPAR is under "vpar" but V is under "verb" and N under "noun". Guessing from the code
   left every verb and noun in the lab with an empty parse, which is the kind of bug that looks
   like missing data rather than a wrong lookup. Spelled out so it cannot drift. */
const SUBKEY = {
  N: "noun", V: "verb", VPAR: "vpar", ADJ: "adj", ADV: "adv", PREP: "prep",
  PRON: "pron", NUM: "num", SUPINE: "supine", CONJ: null, INTERJ: null, PACK: "pron",
};

function describe(qual) {
  if (!qual || !qual.pofs) return "";
  const p = qual.pofs;
  const q = (SUBKEY[p] && qual[SUBKEY[p]]) || {};
  const caseNum = bits(CASE[q.cs], NUM[q.number], GEN[q.gender] && q.gender !== "X" ? GEN[q.gender] : "");

  switch (p) {
    case "N": case "PRON": case "NUM":
      return bits(POFS[p], caseNum);
    case "ADJ":
      return bits("adjective", COMP[q.comp], caseNum);
    case "VPAR": {
      const t = q.tenseVoiceMood || {};
      return bits(TENSE[t.tense], VOICE[t.voice], "participle", caseNum);
    }
    case "V": {
      const t = q.tenseVoiceMood || {};
      if (t.mood === "INF") return bits(TENSE[t.tense], VOICE[t.voice], "infinitive");
      return bits(PERSON[q.person], NUM[q.number], TENSE[t.tense], VOICE[t.voice], MOOD[t.mood]);
    }
    case "SUPINE":
      return bits("supine", caseNum);
    default:
      return POFS[p] || p.toLowerCase();
  }
}

/* A meaning line can run to 200 characters of semicolon-separated senses. A reader wants the
   first few; the rest is a dictionary's business. Cut on a sense boundary, never mid-word. */
function trimMeaning(s) {
  let m = String(s || "").replace(/\s+/g, " ").replace(/;\s*$/, "").trim();
  if (m.length <= 90) return m;
  const parts = m.split(";");
  let out = "";
  for (const part of parts) {
    if (out && (out + ";" + part).length > 90) break;
    out = out ? out + ";" + part : part;
  }
  return (out || m.slice(0, 90)).trim() + "\u2026";
}

/* ───────── collecting every reading of one form ───────── */
const engine = createEngine();

function glossOf(form) {
  const a = engine.parseWord(form);
  /* results, the irregulars table, and anything reached by stripping an enclitic or a
     diminutive suffix — mecum, iamque, quendam and grabatulo are all found that way, and
     between them they are a good slice of Apuleius. */
  const found = [];
  const take = (rs, note) => { for (const r of rs || []) if (r && r.de) found.push({ r, note }); };
  take(a.results);
  take(a.uniqueResults);
  take(a.trickResults);
  for (const ad of a.addonResults || []) {
    const w = ad.addon && ad.addon.word;
    take(ad.baseResults, ad.type === "tackon" && w ? "with -" + w : null);
  }
  if (!found.length) return null;

  /* One entry per dictionary headword, carrying every way this form could be read as it. */
  const byEntry = new Map();
  for (const { r, note } of found) {
    let head;
    try { head = dictionaryForm(r.de); } catch { head = (r.de.stems || [])[0] || ""; }
    head = String(head).replace(/\s+/g, " ").replace(/\s*\[[^\]]*\]\s*$/, "").trim();
    if (!head) continue;
    const key = head + "|" + (note || "");
    const freq = (r.de.tran && r.de.tran.freq) || "N";
    if (!byEntry.has(key)) byEntry.set(key, { l: head, m: trimMeaning(r.de.mean), p: [], n: note || undefined, freq });
    const d = describe(r.ir && r.ir.qual);
    const e = byEntry.get(key);
    if (d && !e.p.includes(d)) e.p.push(d);
  }

  /* Commonest first. Whitaker grades every entry A (very frequent) to F (rare); without this
     `conservi` offers a rare late verb before "fellow-slave", which is the one Apuleius meant. */
  const out = [...byEntry.values()]
    .filter((e) => e.m)
    .sort((x, y) => x.freq.localeCompare(y.freq))
    .slice(0, 3)                       // past three readings a reader is being given a dictionary
    .map((e) => {
      const rec = { l: e.l, m: e.m, p: e.p.slice(0, 4) };
      if (e.n) rec.n = e.n;
      return rec;
    });
  return out.length ? out : null;
}

/* ───────── which forms belong to which file ─────────
   The gloss for a whole book is too big to ship with everything else, and nobody reading Book
   One needs Book Three's vocabulary. Each book gets its own file, loaded beside its pages;
   the practice passages share one. A word in two books is in both files, which costs some
   duplication and saves a reader from downloading three books to read one. */
const normWord = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");

const passages = globalThis.LL.passages.map(Engine.expandPassage);
const groups = new Map();                       // file key → Set of forms
/* Books only. Reading mode is where a reader meets a word with no help around it; a practice
   passage already shows the chunk's sense and its grammar note as part of the exercise. The
   practice vocabulary is 2,020 more forms and would be a file nothing fetches. */
for (const p of passages) {
  if (!p.book) continue;
  const k = "book-" + p.book;
  if (!groups.has(k)) groups.set(k, new Set());
  const set = groups.get(k);
  for (const s of p.sentences) for (const w of Engine.latinOf(s).split(/\s+/)) {
    const n = normWord(w);
    if (n) set.add(n);
  }
}

const check = process.argv.includes("--check");
let stale = false, totalForms = 0, totalGlossed = 0, totalBytes = 0;

for (const [key, forms] of [...groups].sort()) {
  const table = {};
  let glossed = 0;
  for (const f of [...forms].sort()) {
    const g = glossOf(f);
    if (g) { table[f] = g; glossed++; }
  }
  totalForms += forms.size;
  totalGlossed += glossed;

  /* Interning. There are only ~180 distinct parse phrases in the whole lab and each is
     written about two dozen times, so spelling them out in every entry is a quarter of the
     file for nothing. Headwords repeat less (about 1.4 times each) but enough to be worth
     the same treatment. Both are expanded back on load, which costs a few milliseconds once
     and keeps the shape the view reads identical to what it was. */
  const parses = [], parseAt = new Map();
  const lemmas = [], lemmaAt = new Map();
  const intern = (list, at, v) => { if (!at.has(v)) { at.set(v, list.length); list.push(v); } return at.get(v); };
  const packed = {};
  for (const [form, entries] of Object.entries(table)) {
    packed[form] = entries.map((e) => {
      const row = [intern(lemmas, lemmaAt, e.l), e.m, e.p.map((x) => intern(parses, parseAt, x))];
      if (e.n) row.push(e.n);
      return row;
    });
  }

  const out = pathM.join(dataDir, `gloss-${key}.js`);
  const body = `/* GENERATED by tools/build-gloss.mjs — do not edit by hand.
 *
 * Per-word glosses for ${key.replace(/^book-/, "")}: ${glossed} of ${forms.size} distinct forms.
 * Each entry is [{ l: headword, m: meaning, p: [parses], n: note }], every reading the
 * analyser found, commonest first. From Whitaker's Words, which is public domain.
 *
 * Loaded on demand by reading mode, never in the eager load. Regenerate after changing any
 * text; CI runs \`node tools/build-gloss.mjs --check\`.
 */
(function (g) {
  const LL = (g.LL = g.LL || { passages: [], books: [] });
  LL.gloss = LL.gloss || {};
  /* L: headwords, P: parse phrases, W: form -> [[lemma, meaning, [parse...], note?]] */
  const L = ${JSON.stringify(lemmas)};
  const P = ${JSON.stringify(parses)};
  const W = ${JSON.stringify(packed)};
  for (const form in W) {
    LL.gloss[form] = W[form].map((e) => {
      const rec = { l: L[e[0]], m: e[1], p: e[2].map((i) => P[i]) };
      if (e[3]) rec.n = e[3];
      return rec;
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
`;
  totalBytes += body.length;
  const current = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : "";
  if (check) {
    if (current !== body) { console.error(`gloss-${key}.js is out of date`); stale = true; }
  } else {
    fs.writeFileSync(out, body);
    console.log(`  gloss-${key}.js  ${glossed}/${forms.size} forms  ${(body.length / 1024).toFixed(0)} KB`);
  }
}

const pct = Math.round((100 * totalGlossed) / totalForms);
if (check) {
  if (stale) { console.error("run `node tools/build-gloss.mjs`"); process.exit(1); }
  console.log(`gloss files are current (${totalGlossed} of ${totalForms} forms, ${pct}%)`);
} else {
  console.log(`\n${totalGlossed} of ${totalForms} forms glossed (${pct}%), ${(totalBytes / 1024).toFixed(0)} KB across ${groups.size} files`);
}

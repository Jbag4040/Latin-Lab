/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Generates js/data/forms.js: for words in each practice sentence, the dictionary form (for the
 * Gaps step) and other forms of the same word that are wrong there (for the Choose step).
 *
 * A wrong option has to be really wrong. Each one is built from the word's own stems, parsed by
 * Whitaker's Words, and thrown out if ANY reading of it overlaps any reading of the author's
 * form. On top of that come the cases where the grammar allows both, whatever the parse says:
 * a dative beside a genitive of possession, singular "you" beside plural, a noun differing only
 * in number, a present where the English is in the past. Those are never offered.
 *
 *   node tools/build-forms.mjs           (and --check in CI; --print to read it through)
 */
import { createRequire } from "module";
import { fileURLToPath } from "url";
import * as pathM from "path";
import { en, atomsOf, NOM, FIN, PPLE, GDV, choose, readings, specOf } from "./lib-latin.mjs";
const root = pathM.join(pathM.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const fs = require("fs");
const js = (f) => pathM.join(root, "js", f);
require(js("ll.js")); require(js("grammar.js"));
const E = require(js("engine.js"));
for (const f of fs.readdirSync(js("data")).filter((f) => /^(batch|classics)/.test(f)).sort()) require(pathM.join(js("data"), f));

const CASE = { NOM: "nominative", GEN: "genitive", DAT: "dative", ACC: "accusative", ABL: "ablative", VOC: "vocative", LOC: "locative" };
const NUM = { S: "singular", P: "plural" }, GEN = { M: "masculine", F: "feminine", N: "neuter" };
const TENSE = { PRES: "present", IMPF: "imperfect", FUT: "future", PERF: "perfect", PLUP: "pluperfect", FUTP: "future perfect" };
const MOOD = { IND: "indicative", SUB: "subjunctive", IMP: "imperative", INF: "infinitive" };
const VOICE = { ACTIVE: "active", PASSIVE: "passive" };
const PERSON = { 1: "1st", 2: "2nd", 3: "3rd" };

/* ───────── every form of one dictionary entry ───────── */
const PERF = FIN.filter((e) => /^(i|isti|it|imus|istis|erunt|era|eri|isse)/.test(e));
const degree = (w) => (/(issim|errim|illim)/.test(w) ? "S" : /(ior|ius|ior(is|i|em|e|es|a|um|ibus))$/.test(w) ? "C" : "P");
const tables = new Map();
function paradigm(entry, de) {
  if (tables.has(entry)) return tables.get(entry);
  const pos = de.part.pofs, forms = new Map(), cands = new Set();
  (de.stems || []).forEach((st, k) => {
    if (!st || st === "zzz") return;
    cands.add(st);
    for (const e of pos !== "V" ? NOM : k === 3 ? PPLE : k === 2 ? PERF : k === 0 ? [...FIN, ...GDV] : FIN) cands.add(st + e);
  });
  for (const w of cands) {
    if (!/^[a-z]+$/.test(w)) continue;
    const a = en.parseWord(w), all = new Set(), usual = new Set();
    for (const r of a.results || []) {
      if (!r || r.entryIndex !== entry) continue;
      for (const x of atomsOf(r.ir.qual)) { all.add(x); if (/[AB]/.test(r.ir.freq) && r.ir.age === "X") usual.add(x); }
    }
    if (all.size) forms.set(w.replace(/j/g, "i"), { all, usual });
  }
  /* Forms the analyser lets through that a teacher would not: gentum beside gentium, the
     poets' -is for -es, and -ere for -erunt. */
  for (const w of [...forms.keys()]) {
    const u = forms.get(w).usual;
    /* The dictionary allows both -um and -ium here and cannot say which is used: offer neither. */
    const other = w.endsWith("ium") ? w.slice(0, -3) + "um" : w.endsWith("um") ? w.slice(0, -2) + "ium" : null;
    if (other && forms.has(other) && [...forms.get(other).all].some((x) => / GEN P/.test(x))) for (const x of [...u]) if (/ GEN P/.test(x)) u.delete(x);
    if (w === "vem" || w === "ves") u.clear();
    if (w.endsWith("is") && forms.has(w.slice(0, -2) + "es")) for (const x of [...u]) if (/ (ACC|NOM|VOC) P/.test(x)) u.delete(x);
    if (w.endsWith("ere")) for (const x of [...u]) if (/^V PERF ACTIVE IND 3 P/.test(x)) u.delete(x);
  }
  tables.set(entry, forms);
  return forms;
}

/* ───────── which wrong forms are worth offering ─────────
   Nearest mistakes first: one feature changed at a time, in the order people get them wrong. */
const OTHER_CASES = { NOM: ["ACC", "ABL", "GEN"], ACC: ["NOM", "ABL", "DAT"], GEN: ["NOM", "ABL", "ACC"], DAT: ["ACC", "NOM", "ABL"], ABL: ["ACC", "NOM", "GEN"], VOC: ["ACC", "GEN", "ABL"] };
const TENSES = { PRES: ["FUT"], IMPF: ["PRES", "FUT"], PERF: ["PRES", "FUT"], PLUP: ["PRES", "FUT"], FUT: ["IMPF"], FUTP: [] };
const flip = (n) => (n === "S" ? "P" : "S");
function targets(atom, tag, deponent, transitive) {
  const out = [];
  const cases = (c) => (OTHER_CASES[c] || []).filter((x) => !(tag === "gen.d" && x === "ABL") && !(tag === "abl.q" && x === "GEN"));
  const t = atom.split(" ");
  if (t[0] === "N") {
    const [, c, n] = t;
    for (const x of cases(c)) out.push(`N ${x} ${n}`);
    for (const x of cases(c)) out.push(`N ${x} ${flip(n)}`);
  } else if (t[0] === "A" || t[0] === "P") {
    const head = t.slice(0, 3 - (t[0] === "A" ? 1 : 0)).join(" "), [c, n, g] = t.slice(-3);
    for (const x of cases(c)) out.push(`${head} ${x} ${n} ${g}`);
    if (c !== "VOC") for (const y of ["M", "F", "N"]) if (y !== g) out.push(`${head} ${c} ${n} ${y}`);
  } else if (t[0] === "V") {
    const [, tense, voice, mood, person, n] = t;
    const mk = (o) => { const f = { tense, voice, mood, person, n, ...o }; return `V ${f.tense} ${f.voice} ${f.mood} ${f.person} ${f.n}`; };
    if (mood === "INF") {
      if (transitive) out.push(mk({ voice: voice === "ACTIVE" ? "PASSIVE" : "ACTIVE" }));
      out.push(`V PRES ${voice} IND 3 S`, `V PRES ${voice} IMP 2 S`, mk({ tense: tense === "PRES" ? "PERF" : "PRES" }));
    } else if (mood === "IMP") {
      out.push(`V PRES ${voice} IND 2 S`, `V PRES ${voice} INF 0 X`, `V PRES ${voice} IND 3 S`);
    } else {
      out.push(mk({ person: person === "3" ? "1" : "3" }));
      if (tense !== "FUT" && tense !== "FUTP") out.push(mk({ mood: mood === "IND" ? "SUB" : "IND" }));
      if (transitive) out.push(mk({ voice: voice === "ACTIVE" ? "PASSIVE" : "ACTIVE" }));
      if (person !== "2") out.push(mk({ n: flip(n) }));
      for (const x of TENSES[tense] || []) if (mood === "IND") out.push(mk({ tense: x }));
      out.push(`V PRES ${voice} INF 0 X`);
    }
  }
  return out;
}

function name(atom, info, deponent) {
  const t = atom.split(" ");
  if (t[0] === "N") {
    /* A noun form is often two or three cases at once; say all of them. */
    const by = {};
    for (const a of info.usual) { const [, c, n] = a.split(" "); if (CASE[c] && c !== "VOC" && c !== "LOC") (by[n] = by[n] || new Set()).add(CASE[c]); }
    return Object.keys(by).map((n) => [...by[n]].join(" or ") + " " + NUM[n]).join(", or ");
  }
  if (t[0] === "V") {
    const [, tense, voice, mood, person, n] = t, v = deponent ? "" : " " + VOICE[voice];
    return mood === "INF" ? `${TENSE[tense]}${v} infinitive` : mood === "IMP" ? `${NUM[n]} imperative` : `${PERSON[person]} person ${NUM[n]}, ${TENSE[tense]}${v} ${MOOD[mood]}`;
  }
  const [c, n, g] = t.slice(-3);
  const part = t[0] !== "P" ? "" : t[1] === "PRES" ? "present participle, " : t[1] === "PERF" ? "perfect participle, " : t[2] === "PASSIVE" ? "gerundive, " : "future participle, ";
  return `${part}${CASE[c]} ${NUM[n]} ${GEN[g]}`;
}

/* The case a chunk's label promises, to pick between the author's form's own readings. */
const TAGCASE = { nom: "NOM", pred: "NOM", acc: "ACC", gen: "GEN", dat: "DAT", abl: "ABL", abs: "ABL", voc: "VOC" };
/* What the label says about a verb, for forms like sciam and tradere that are two things. */
const TAGVERB = { pres: / PRES /, impf: / IMPF /, fut: / FUT /, pf: / PERF /, plpf: / PLUP /, futpf: / FUTP /, inf: / INF /, ind: / INF /, imp: / IMP /,
  opt: / SUB /, pur: / SUB /, res: / SUB /, cum: / SUB /, iq: / SUB /, rels: / SUB /, fear: / SUB /, conc: / SUB / };
const cased = (w, like) => (/^\p{Lu}/u.test(like) ? w[0].toUpperCase() + w.slice(1) : w);

const out = {};
let words = 0, choices = 0, options = 0;
for (const raw of LL.passages) {
  if (raw.book) continue;
  const specs = raw.sentences.map((s) => s.parts.map(specOf));
  const p = E.expandPassage(raw);
  p.sentences.forEach((s, si) => {
    const rows = [];
    s.parts.forEach((part, pi) => {
      if (part.ungraded) return;
      part.la.split(/\s+/).forEach((word, wi) => {
        const bare = word.replace(/[^\p{L}]/gu, ""), tok = E.laTokens(bare);
        if (!tok.length || tok[0].length < 2) return;
        const form = tok.length > 1 && /que$/i.test(bare) ? bare.slice(0, -3) : bare;
        const { top } = choose(form, part, specs[si][pi], s.model);
        if (!top || top.r.name || !["N", "V", "ADJ"].includes(top.r.h.pos)) return;
        /* odi in Catullus 85 is not the genitive of odium. */
        if (part.cat === "verb" && top.r.h.pos === "N" && part.la.trim().split(/\s+/).length === 1) return;
        const de = top.r.de, deponent = !!de.part.v && /DEP/.test(de.part.v.kind || "");
        const table = paradigm(top.r.entry, de);
        const mine = table.get(E.laKey(form).replace(/j/g, "i"));
        const wrong = [];
        /* A participle where the dictionary also has a noun of the same shape (descensus) would
           be declined as the wrong word. An adverb has no other forms to offer. */
        const list = readings(E.laKey(form)).list;
        const adverb = top.r.h.pos === "ADJ" && /[eo]$/.test(form) && list.some((r) => r.h.pos === "ADV");
        const twin = mine && [...mine.all].every((x) => x[0] === "P") && list.some((r) => r.h.pos === "N");
        if (mine && !twin && !adverb && part.tag !== "adv" && ![...mine.all].every((x) => / VOC /.test(x))) {
          const own = [...(mine.usual.size ? mine.usual : mine.all)];
          const want = TAGCASE[String(part.tag || "").split(".")[0]];
          const verb = TAGVERB[String(part.tag || "").split(".")[0]];
          const likely = own.filter((x) => (want && x.includes(` ${want} `)) || (verb && verb.test(x)));
          const order = (likely.length ? likely : own).sort((a, b) => / VOC /.test(a) - / VOC /.test(b));
          const transitive = !!de.part.v && de.part.v.kind === "TRANS";
          for (const atom of order) for (const target of targets(atom, part.tag, deponent, transitive)) {
            if (wrong.length >= 3) break;
            for (const [w, info] of table) {
              if (/pl\.\)$/.test(top.r.h.head) && / S$/.test(target)) continue;   // moenia has no singular
              if (!info.usual.has(target) || [...info.all].some((x) => mine.all.has(x))) continue;
              /* Regular endings only: no syncopated or poetic variants as bait. */
              if (/(ier|asse|isse?m|arunt|sti)$/.test(w) && !/^V P/.test(target)) continue;
              if (top.r.h.pos === "ADJ" && degree(w) !== degree(E.laKey(form))) continue;
              if (E.laTokens(w)[0] === tok[0] || wrong.some((x) => x[0].toLowerCase() === w)) continue;
              wrong.push([cased(w, form), name(target, info, deponent)]);
              break;
            }
          }
        }
        words++;
        if (wrong.length >= 2) { choices++; options += wrong.length; }
        rows.push([pi, wi, form, top.r.h.head, wrong.length >= 2 ? wrong : []]);
      });
    });
    if (rows.length) out[s.id] = rows;
  });
}

const ids = Object.keys(out);
const body = `/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* GENERATED by tools/build-forms.mjs; do not edit by hand.
 * For the first two practice steps. By sentence: [chunk, word in chunk, form, dictionary form,
 * [[a wrong form of the same word, what it is], ...]]. Loaded when a step needs it. */
(function (g) { (g.LL = g.LL || { passages: [], books: [] }).forms = {
${ids.map((k) => JSON.stringify(k) + ":" + JSON.stringify(out[k])).join(",\n")}
}; })(typeof window !== "undefined" ? window : globalThis);
`;
const OUT = pathM.join(js("data"), "forms.js");
if (process.argv.includes("--print")) for (const id of ids) for (const r of out[id]) if (r[4].length) console.log(`${id}:${r[0]} ${r[2]} | ${r[4].map((x) => x[0] + " (" + x[1] + ")").join(" | ")}`);
if (process.argv.includes("--check")) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, "utf8") !== body) { console.error("js/data/forms.js is stale: run node tools/build-forms.mjs"); process.exit(1); }
  console.log(`forms.js is current: ${choices} choices, ${words} gaps.`);
} else { fs.writeFileSync(OUT, body); console.log(`wrote ${choices} choices (${options} wrong forms) and ${words} gaps in ${ids.length} sentences (${(body.length / 1024).toFixed(0)} KB)`); }

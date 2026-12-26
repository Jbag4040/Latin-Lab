/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the generators share: reading a form with Whitaker's Words, choosing which dictionary
 * word a form is in its sentence, and the endings from which forms are built and then checked.
 * Used by build-alts, build-vocab and build-forms. Nothing here ships. */
import { createEngine, dictionaryForm } from "whitakers-words/node";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const E = require("../js/engine.js");
require("../js/review.js"); require("../js/words.js");
const LW = globalThis.LW;
export const en = createEngine();

/* A parse as a list of single facts, with "common" and "any" genders spelled out, so that
   "covers everything the author's form can be" is plain set inclusion. */
export function atomsOf(q) {
  const g = (x) => (x === "X" || !x ? ["M", "F", "N"] : x === "C" ? ["M", "F"] : [x]);
  if (q.pofs === "N") return [`N ${q.noun.cs} ${q.noun.number}`];
  if (q.pofs === "ADJ") return g(q.adj.gender).map((x) => `A ${q.adj.comp} ${q.adj.cs} ${q.adj.number} ${x}`);
  if (q.pofs === "VPAR") { const t = q.vpar.tenseVoiceMood; return g(q.vpar.gender).map((x) => `P ${t.tense} ${t.voice} ${q.vpar.cs} ${q.vpar.number} ${x}`); }
  if (q.pofs === "V") { const t = q.verb.tenseVoiceMood; return [`V ${t.tense} ${t.voice} ${t.mood} ${q.verb.person} ${q.verb.number}`]; }
  return [];
}

export const NOM = "a ae am arum is as us i o um orum os e em es ium ibus ia ei erum ebus uum u ua er ior ius ioris iorem iore iorum ioribus iora iores issimus issima issimum issimi issimo issimam issimae".split(" ");
export const FIN = [];
for (const v of ["", "a", "e", "i", "ia", "ie", "iu", "u", "ba", "aba", "eba", "ieba", "abi", "ebi", "abu", "ebu", "ab", "eb", "are", "ere", "ire", "re", "era", "eri", "isse", "er"])
  for (const p of ["", "o", "m", "s", "t", "mus", "tis", "nt", "r", "ris", "tur", "mur", "mini", "ntur", "re", "ri", "te", "to", "or"]) FIN.push(v + p);
for (const p of ["i", "isti", "it", "imus", "istis", "erunt", "ere", "isse"]) FIN.push(p);
for (const v of ["a", "e", "ie"]) for (const p of ["ns", "ntis", "nti", "ntem", "nte", "ntes", "ntium", "ntibus", "ntia"]) FIN.push(v + p);
export const PPLE = ["", "ur"].flatMap((x) => NOM.map((n) => x + n)), GDV = ["and", "end", "iend"].flatMap((x) => NOM.map((n) => x + n));


/* Entries the analyser builds for irregular verbs, old spellings, and words whose dictionary
   sense is not the one a Roman author would need glossed. */
const REJECT = /^(zzz|deterioro|zzzus|loco|laboro|vireo|attulo|vulto|vultiso|arbos|absto|aemulo|coacto|vitrum|vis, viris|romanus|mementoo|satisus|mille|nisus|inquiam|inquit|postumus|silvanus|melioro|impendeo|quotus|secundo|incitatus|continuo|daedalus|decima|cuius|attamen)\b/;

const STOP = new Set("the and for with that this from his her its one any not out off into upon also very make made have has had such like which who when esp usu etc pass person thing things".split(" "));
export const stems = (s) => new Set(String(s).toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.slice(0, 5)));
const OPEN = new Set(["N", "V", "VPAR", "ADJ", "ADV"]);

const cache = new Map();
export function readings(form) {
  if (!cache.has(form)) {
    const a = en.parseWord(form), by = new Map();
    let closed = false;
    for (const r of [...(a.results || []), ...(a.uniqueResults || [])]) {
      if (!r || !r.de || !r.de.mean) continue;
      const pos = r.de.part.pofs;
      if (!OPEN.has(pos)) { closed = true; continue; }
      let l; try { l = String(dictionaryForm(r.de)).replace(/\s+/g, " ").replace(/\s*\[[^\]]*\]\s*$/, "").trim(); } catch { continue; }
      const h = LW.headword(l), first = E.laKey(h.head.split(/[ ,]/)[0]).replace(/j/g, "i").replace(/v/g, "u");
      const freq = (r.de.tran && r.de.tran.freq) || "N";
      /* absum turns up twice, as abfui and afui: one word, two spellings. */
      const id = first + "|" + h.pos;
      const old = by.get(id);
      if (REJECT.test(h.head)) continue;
      if (!old || freq < old.freq) by.set(id, { entry: r.entryIndex, de: r.de, l, h, first, freq, m: r.de.mean, name: /[A-Z]/.test(h.head) });
    }
    cache.set(form, { closed, list: [...by.values()] });
  }
  return cache.get(form);
}


/** The English a chunk accepts, whichever of the two data formats it is written in. */
export const specOf = (t) => (Array.isArray(t) ? t[1] : [t.concept, t.hint, t.accept && t.accept.source.replace(/\\\w/g, " ")].join(" "));

/**
 * Which dictionary word is this form, here? The chunk lists the English that counts as right
 * for it, so the reading whose meaning turns up there is the one the author meant.
 */
export function choose(form, part, rawSpec, model) {
  /* qui is also "you are able"; nobody has ever met it that way. */
  if (/^qu(i|is|o|a|ae|am|em|id|od|ibus|os|as)$/i.test(form)) return { found: true, top: null };
  const { closed, list } = readings(E.laKey(form));
  if (!list.length) return { found: false, top: null };
  const strict = stems(rawSpec), spec = stems(rawSpec + " " + model);
  const score = (r) => { const m = stems(r.m); let n = 0; for (const x of m) n += strict.has(x) ? 2 : spec.has(x) ? 1 : 0; return n; };
  /* Any reading that fits the chunk will do for sense; between those, the commoner word wins,
     or candida comes out as a rare verb "to whiten" because that fits too. */
  const all = list.map((r) => ({ r, n: score(r) })).filter((x) => x.n);
  const fits = all.some((x) => x.n >= 2) ? all.filter((x) => x.n >= 2) : all;
  const order = part.cat === "verb" ? ["V", "ADJ", "N", "ADV"] : ["ADJ", "ADV", "N", "V"];
  const kind = (x) => order.indexOf(x.r.h.pos);
  fits.sort((a, b) => (a.r.freq < b.r.freq ? -1 : a.r.freq > b.r.freq ? 1 : (kind(a) === 3) - (kind(b) === 3) || b.n - a.n || kind(a) - kind(b)));
  const top = fits[0], rival = fits[1];
  const settled = top && !(closed && top.n < 2) && !(rival && rival.r.freq === top.r.freq && rival.n === top.n && rival.r.h.pos === top.r.h.pos);
  return { found: true, top: settled ? top : null };
}

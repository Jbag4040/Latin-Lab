/* Generates js/data/alts.js: which other Latin words are as good as the author's.
 *
 * Composing is marked against the author's own wording, so *cur* for *quare* used to be marked
 * missing however right it was. This file is what lets the lab say "good Latin; Catullus wrote
 * quare" instead.
 *
 * The groups below are hand-chosen words that take the same construction and, for nouns, have
 * the same gender, so swapping one for another leaves the rest of the sentence alone. The forms
 * are not hand-written: every candidate is built and then parsed by Whitaker's Words, and it is
 * offered only if it can be EVERYTHING the author's form can be in that chunk. Where the
 * author's form is ambiguous and the synonym only covers one of the readings, it is dropped.
 * A missing alternative costs the learner a press of the override button; a wrong one would
 * teach bad Latin, so every doubt is settled by leaving the word out.
 *
 *   node tools/build-alts.mjs            (and --check in CI, which writes nothing)
 */
import { createEngine, dictionaryForm } from "whitakers-words/node";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import * as pathM from "path";

const here = pathM.dirname(fileURLToPath(import.meta.url));
const root = pathM.join(here, "..");
const require = createRequire(import.meta.url);
const fs = require("fs");
const OUT = pathM.join(root, "js", "data", "alts.js");
require(pathM.join(root, "js", "ll.js"));
require(pathM.join(root, "js", "grammar.js"));
const E = require(pathM.join(root, "js", "engine.js"));
const dataDir = pathM.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => /^(batch|classics)/.test(f)).sort()) require(pathM.join(dataDir, f));

const VERBS = `puto existimo arbitror reor|amo diligo|interficio occido neco|requiro quaero rogo|timeo metuo vereor
nescio ignoro|relinquo desero|cano canto|vinco supero|deleo everto|aedifico struo exstruo|invenio reperio
appello nomino !voco|servo conservo|ardeo flagro|aufero adimo eripio|oro precor|gaudeo laetor|sileo taceo
possum queo|festino propero|celo occulto|narro memoro|ostendo monstro demonstro|video cerno|pello expello
morior pereo|laudo celebro|excrucio crucio|rapio abripio|cogito reputo`;
const NOUNS = `uxor coniunx|mare pelagus aequor|gladius ensis|amnis fluvius|proelium certamen|metus timor
terra tellus|femina mulier|periculum discrimen|scelus facinus|sidus astrum|maeror luctus|servus famulus
poeta vates|adulescens iuvenis|adulescentia iuventus|donum munus|latro praedo|turba multitudo
principium initium exordium|contubernalis sodalis|gens natio|somnus sopor|odor|tempestas procella`;
const ADJS = `omnis cunctus universus|pulcher formosus|beatus felix|miser infelix|saevus crudelis|celer velox
clarus illustris insignis|antiquus vetus vetustus priscus|gratus iucundus|cupidus avidus|maestus tristis
dulcis suavis|ignarus nescius inscius|sapiens prudens|candidus albus`;
/* Words that do not inflect, or a form that swaps for a form. "a > b" is one-way. */
const FIXED = `fortasse forsitan forsan|igitur ergo itaque|nec neque|seu sive|tunc tum|interea interim
statim protinus|velut veluti sicut|quasi tamquam|olim quondam|valde admodum|nequiquam frustra|iterum rursus
denique postremo|nimis nimium|cito celeriter velociter|quia quoniam|quamquam etsi|haud > non|quia > quod
paene > prope|fere > ferme|id > hoc|eius > huius|eum > hunc|eam > hanc|eos > hos|eas > has|eorum > horum
sed > verum|nisi > ni|nam > namque|certe > profecto`;
/* Safe only under these tags: quare is also "therefore". */
const TAGGED = { quest: { quare: ["cur", "quamobrem"], cur: ["quare", "quamobrem"] }, iq: { quare: ["cur", "quamobrem"], cur: ["quare", "quamobrem"] } };

/* A member marked ! may stand in for the others but is never itself replaced: voco is as often
   "summon" as "call". */
/* Forms the analyser allows that no teacher would: archaic, unattested, or another verb. */
const NEVER = new Set(["moriendam", "nectus", "mortuuram", "ostendier", "quiet", "gentum", "occasus", "appelluntur", "pelage", "pelaga", "adulescentum", "diligaui"]);
/* Places where a synonym that is fine elsewhere is not: Sallust's pulchrum is "honourable",
   and Cicero's facinus, scelus is a climax that depends on the order of the two. */
const NOT_HERE = new Set(["sallust-noble-to-serve.1:0", "cicero-verres-crucifixion.1:0", "cicero-verres-crucifixion.1:2"]);
/* One bad form in an otherwise good list: the wrong case for that sentence. */
const DROP = { "lucan-civil-war.1:3": "facinore", "virgil-name-will-remain.1:0": "amnis" };
/* Heads two verbs share, and the conjugation meant. */
const CONJ = { diligo: 3, appello: 1 };
const FAMILY = { V: ["V", "VPAR"], ADJ: ["ADJ", "N", "VPAR"], N: ["N"] };
const PRONOUN = new Set(["id", "eius", "eum", "eam", "eos", "eas", "eorum"]);
const degree = (w) => (/(issim|errim|illim)/.test(w) ? "S" : /(ior|ius|ior(is|i|em|e|es|a|um|ibus))$/.test(w) ? "C" : "P");

const split = (s) => s.split(/[|\n]/).map((g) => g.trim()).filter(Boolean);
const en = createEngine();
const cache = new Map();
const headOf = (de) => { try { return E.laKey(dictionaryForm(de).split(/[ ,]/)[0]).replace(/j/g, "i").replace(/v/g, "u"); } catch { return ""; } };
function parses(w) {
  if (!cache.has(w)) {
    const a = en.parseWord(w), out = [];
    for (const r of [...(a.results || []), ...(a.uniqueResults || [])]) {
      if (!r || !r.de || !r.ir) continue;
      const q = r.ir.qual, atoms = atomsOf(q);
      const v = r.de.part.v && r.de.part.v.con && r.de.part.v.con.which;
      if (CONJ[headOf(r.de)] && v && v !== CONJ[headOf(r.de)]) continue;
      out.push({ head: headOf(r.de), pofs: r.de.part.pofs, gender: r.de.part.n && r.de.part.n.gender, atoms });
    }
    cache.set(w, out);
  }
  return cache.get(w);
}
/* A parse as a list of single facts, with "common" and "any" genders spelled out, so that
   "covers everything the author's form can be" is plain set inclusion. */
function atomsOf(q) {
  const g = (x) => (x === "X" || !x ? ["M", "F", "N"] : x === "C" ? ["M", "F"] : [x]);
  if (q.pofs === "N") return [`N ${q.noun.cs} ${q.noun.number}`];
  if (q.pofs === "ADJ") return g(q.adj.gender).map((x) => `A ${q.adj.comp} ${q.adj.cs} ${q.adj.number} ${x}`);
  if (q.pofs === "VPAR") { const t = q.vpar.tenseVoiceMood; return g(q.vpar.gender).map((x) => `P ${t.tense} ${t.voice} ${q.vpar.cs} ${q.vpar.number} ${x}`); }
  if (q.pofs === "V") { const t = q.verb.tenseVoiceMood; return [`V ${t.tense} ${t.voice} ${t.mood} ${q.verb.person} ${q.verb.number}`]; }
  return [];
}
/* Deponents are passive in form and active in sense, and the analyser reports the form. */
const DEP = new Set(["arbitror", "reor", "uereor", "precor", "laetor", "morior"]);
const sense = (atom, head) => {
  if (!/^[VP]/.test(atom)) return atom;
  let a = atom.replace(" X ", " ACTIVE ");
  if (DEP.has(head)) a = a.replace("PASSIVE", "ACTIVE");
  return a;
};
const fold = (s) => s.replace(/j/g, "i").replace(/v/g, "u");

const NOM = "a ae am arum is as us i o um orum os e em es ium ibus ia ei erum ebus uum u ua er ior ius ioris iorem iore iorum ioribus iora iores issimus issima issimum issimi issimo issimam issimae".split(" ");
const FIN = [];
for (const v of ["", "a", "e", "i", "ia", "ie", "iu", "u", "ba", "aba", "eba", "ieba", "abi", "ebi", "abu", "ebu", "ab", "eb", "are", "ere", "ire", "re", "era", "eri", "isse", "er"])
  for (const p of ["", "o", "m", "s", "t", "mus", "tis", "nt", "r", "ris", "tur", "mur", "mini", "ntur", "re", "ri", "te", "to", "or"]) FIN.push(v + p);
for (const p of ["i", "isti", "it", "imus", "istis", "erunt", "ere", "isse"]) FIN.push(p);
for (const v of ["a", "e", "ie"]) for (const p of ["ns", "ntis", "nti", "ntem", "nte", "ntes", "ntium", "ntibus", "ntia"]) FIN.push(v + p);
const PPLE = ["", "ur"].flatMap((x) => NOM.map((n) => x + n)), GDV = ["and", "end", "iend"].flatMap((x) => NOM.map((n) => x + n));

/* Every form of a headword that the analyser recognises, by what it can be. */
function formsOf(head, kind) {
  const h = fold(head), forms = new Map();
  const entries = [];
  const a = en.parseWord(head);
  for (const r of [...(a.results || []), ...(a.uniqueResults || [])])
    if (r && r.de && headOf(r.de) === h && r.de.part.pofs === kind) entries.push(r.de);
  if (!entries.length) throw new Error(`no ${kind} entry for ${head}`);
  const cands = new Set([head]);
  for (const de of entries) (de.stems || []).forEach((st, k) => {
    if (!st || st === "zzz") return;
    cands.add(st);
    /* A verb's stems are present, infinitive, perfect and participle; each takes only its own endings. */
    for (const e of kind !== "V" ? NOM : k === 3 ? PPLE : k === 0 ? [...FIN, ...GDV] : FIN) cands.add(st + e);
  });
  for (const w of cands) {
    const atoms = new Set(parses(w).filter((p) => p.head === h && p.pofs === kind).flatMap((p) => p.atoms.map((x) => sense(x, h))));
    if (atoms.size && !NEVER.has(E.laKey(w))) forms.set(w, atoms);
  }
  return { head: h, forms, gender: new Set(entries.map((d) => d.part.n && d.part.n.gender)) };
}

const lex = [];
for (const [src, kind] of [[VERBS, "V"], [NOUNS, "N"], [ADJS, "ADJ"]])
  for (const g of split(src)) {
    const members = g.split(/\s+/).map((w) => Object.assign(formsOf(w.replace("!", ""), kind), { only: w[0] === "!" }));
    if (kind === "N") for (const m of members.slice(1)) {
      const ok = (x, y) => x === y || x === "C" || y === "C" || x === "X" || y === "X";
      if (![...m.gender].some((x) => [...members[0].gender].some((y) => ok(x, y)))) throw new Error(`${m.head} and ${members[0].head} differ in gender`);
    }
    lex.push({ kind, members });
  }
const fixed = new Map();
const addFixed = (a, b) => fixed.set(a, [...(fixed.get(a) || []), b]);
for (const g of split(FIXED)) {
  if (g.includes(">")) { const [a, b] = g.split(">").map((x) => fold(x.trim())); addFixed(a, b); }
  else { const ws = g.split(/\s+/).map(fold); for (const a of ws) for (const b of ws) if (a !== b) addFixed(a, b); }
}

/* What a chunk's tag says its case can be. */
function caseFilter(tag) {
  const t = String(tag || "");
  const m = { nom: ["NOM"], pred: ["NOM", "ACC"], acc: ["ACC"], gen: ["GEN"], dat: ["DAT"], abl: ["ABL"], abs: ["ABL"], voc: ["VOC"], prep: ["ACC", "ABL"] }[t.split(".")[0]];
  return m ? (atom) => { const c = (atom.match(/ (NOM|GEN|DAT|ACC|ABL|VOC|LOC) /) || [])[1]; return !c || m.includes(c); } : () => true;
}

const out = {};
let words = 0;
for (const p0 of LL.passages) {
  const p = E.expandPassage(p0);
  if (p.book) continue;
  for (const s of p.sentences) s.parts.forEach((part, i) => {
    if (part.ungraded || part.tag === "idiom") return;   // a set phrase is not open to synonyms
    const toks = E.laTokens(part.la).filter((w) => w !== "que");
    const map = {};
    for (const w of toks) {
      const alts = new Set((TAGGED[part.tag] && TAGGED[part.tag][w]) || []);
      const own = parses(w);
      const kinds = new Set(own.map((x) => x.pofs));
      /* postremo in Catullus 101 is an adjective, not "finally". */
      if (PRONOUN.has(w) || ![...kinds].some((k) => ["N", "ADJ", "V", "VPAR"].includes(k))) for (const x of fixed.get(w) || []) alts.add(x);
      if (NOT_HERE.has(`${s.id}:${i}`)) continue;
      for (const { kind, members } of lex) {
        const mine = members.find((m) => own.some((o) => o.head === m.head && o.pofs === kind));
        if (!mine || mine.only) continue;
        /* amor is "love" before it is "I am loved": if the form can be another part of speech,
           only the chunk's own label may settle it. */
        const alone = [...kinds].every((k) => FAMILY[kind].includes(k));
        if (!alone && !(kind === "V" ? part.cat === "verb" && toks.length === 1 : kind === "N" && part.cat === "case")) continue;
        if (own.some((o) => o.pofs === kind && o.head !== mine.head)) continue;
        let need = [...new Set(own.filter((o) => o.head === mine.head && o.pofs === kind).flatMap((o) => o.atoms.map((x) => sense(x, mine.head))))];
        const cf = caseFilter(part.tag);
        const byCase = need.filter(cf);
        if (byCase.length) need = byCase;
        if (kind === "ADJ") {
          /* A noun in the same chunk that it could agree with settles number, case and gender. */
          const agree = new Set();
          for (const n of toks) if (n !== w && parses(n).every((o) => o.pofs === "N")) for (const o of parses(n))
            for (const at of o.atoms) { const [, c, num] = at.split(" "); for (const g of o.gender === "C" ? ["M", "F"] : [o.gender]) agree.add(`${c} ${num} ${g}`); }
          const narrowed = need.filter((x) => agree.has(x.split(" ").slice(2).join(" ")));
          if (narrowed.length) need = narrowed;
        }
        /* videtur is "seems", which cernitur is not, and crevi belongs to a different sense. */
        if (/^(uideo|cerno)$/.test(mine.head) && need.some((x) => /PASSIVE|PERF|PLUP|FUTP/.test(x))) continue;
        /* amans is "a lover" and ars amandi a title; diligo only serves for the finite verb. */
        if (/^(amo|diligo)$/.test(mine.head) && need.some((x) => x[0] === "P")) continue;
        const plural = need.some((x) => / P( |$)/.test(x));
        if (!need.length) continue;
        for (const m of members) if (m !== mine) {
          if (plural && kind === "N" && /^(tellus|pelagus)$/.test(m.head)) continue;
          for (const [f, has] of m.forms) {
            if (!need.every((x) => has.has(x))) continue;
            if (kind === "ADJ" && degree(f) !== degree(w)) continue;
            /* -is for -es in the plural, and -e for -i in an adjective, are left to the poets. */
            if (kind !== "V" && plural && need.some((x) => /(ACC|NOM|VOC) P/.test(x)) && f.endsWith("is")) continue;
            if (kind === "ADJ" && need.some((x) => / ABL S/.test(x)) && f.endsWith("e")) continue;
            alts.add(E.laTokens(f)[0]);
          }
        }
      }
      alts.delete(w);
      alts.delete(DROP[`${s.id}:${i}`]);
      if (alts.size) { map[w] = [...alts].sort(); words++; }
    }
    if (Object.keys(map).length) out[`${s.id}:${i}`] = map;
  });
}

/* Which dictionary words each form in the passages belongs to. "Right word, wrong form" is
   checked against this, because no rule about endings can tell pater from patere. */
const heads = new Map(), lemmas = {};
for (const p of LL.passages) if (!p.book) for (const s of p.sentences) for (const part of s.parts)
  for (const w of E.laTokens(part.la)) {
    if (w === "que" || lemmas[w]) continue;
    const ids = new Set(parses(w).filter((o) => o.head).map((o) => {
      const k = o.head + "|" + (o.pofs === "VPAR" ? "V" : o.pofs);
      if (!heads.has(k)) heads.set(k, heads.size);
      return heads.get(k);
    }));
    if (ids.size) lemmas[w] = [...ids];
  }

const rows = Object.keys(out).map((k) => `${JSON.stringify(k)}:${JSON.stringify(out[k])}`).join(",\n");
const body = `/* GENERATED by tools/build-alts.mjs; do not edit by hand.
 * For a chunk of a practice passage, other Latin words that are as good as the author's,
 * already in the matching form. The groups they come from are in the generator.
 * LL.lemmas maps each form in the passages to numbers standing for its dictionary words:
 * two forms that share a number are forms of one word. */
(function (g) { const LL = (g.LL = g.LL || { passages: [], books: [] });
LL.alts = {
${rows}
};
LL.lemmas = ${JSON.stringify(lemmas)};
})(typeof window !== "undefined" ? window : globalThis);
`;
if (process.argv.includes("--print")) for (const k in out) console.log(k, JSON.stringify(out[k]));
if (process.argv.includes("--check")) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, "utf8") !== body) { console.error("js/data/alts.js is stale: run node tools/build-alts.mjs"); process.exit(1); }
  console.log(`alts.js is current: ${words} words in ${Object.keys(out).length} chunks.`);
} else { fs.writeFileSync(OUT, body); console.log(`wrote alternatives for ${words} words in ${Object.keys(out).length} chunks`); }

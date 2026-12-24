/* Generates js/data/vocab.js: the words worth learning in each practice passage.
 *
 * Most Latin forms can belong to more than one dictionary word, and a card with the wrong one
 * on it teaches something false. The passages carry the answer: every chunk lists the English
 * that counts as right for it, so the reading whose dictionary meaning turns up in that list is
 * the one the author meant. A form that this does not settle is left out.
 *
 * Also left out: names, prepositions, pronouns, conjunctions, and the couple of hundred words
 * that anybody reading Caesar has long since met (BASIC below).
 *
 *   node tools/build-vocab.mjs           (and --check in CI; --print to read it through)
 */
import { createEngine, dictionaryForm } from "whitakers-words/node";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import * as pathM from "path";
const root = pathM.join(pathM.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const fs = require("fs");
const js = (f) => pathM.join(root, "js", f);
require(js("ll.js")); require(js("grammar.js"));
const E = require(js("engine.js"));
require(js("review.js")); require(js("words.js"));
const LW = globalThis.LW;
for (const f of fs.readdirSync(js("data")).filter((f) => /^(batch|classics)/.test(f)).sort()) require(pathM.join(js("data"), f));

const BASIC = new Set(`sum possum volo nolo malo eo fero facio fio do dico habeo video venio audio scio nescio amo
credo capio duco mitto pono teneo sto scribo lego vivo mors morior puto rogo peto quaero debeo iubeo timeo inquam aio
homo vir femina puer puella deus dea rex regina populus urbs terra mare caelum bellum pax amor vita res dies nox annus tempus
locus pars manus oculus pater mater filius filia frater soror amicus servus dominus miles hostis dux corpus animus nomen verbum
via domus aqua ignis arma causa lex virtus consul civis civitas
magnus parvus bonus malus multus omnis totus solus unus primus alius alter novus longus altus noster meus tuus suus vester nullus
non iam nunc tum tunc semper saepe bene male sic ita tam quam etiam quoque hic ibi ubi diu numquam cur satis magis maxime tamen
minus plus nihil nil nemo multum primum nec neque num quo qua qui quare cum hac ante contra super quando quasi quidem ergo`.split(/\s+/).map((w) => w.replace(/v/g, "u")));
/* Entries the analyser builds for irregular verbs, old spellings, and words whose dictionary
   sense is not the one a Roman author would need glossed. */
const REJECT = /^(zzz|zzzus|loco|laboro|vireo|attulo|vulto|vultiso|arbos|absto|aemulo|coacto|vitrum|vis, viris|romanus|mementoo|satisus|mille|nisus|inquiam|inquit|postumus|silvanus|melioro|impendeo|quotus|secundo|incitatus|continuo|daedalus|decima|cuius|attamen)\b/;

/* Where the dictionary's wording would not help anybody. */
const MEANING = {
  "sponte|N": "of one's own accord, willingly", "iuvenis, iuvenis (m.)|ADJ": "young man, youth",
  "deliciae, deliciarum (f. pl.)|N": "darling, pet; delight, pleasure",
};
const en = createEngine();
const STOP = new Set("the and for with that this from his her its one any not out off into upon also very make made have has had such like which who when esp usu etc pass person thing things".split(" "));
const stems = (s) => new Set(String(s).toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.slice(0, 5)));
const OPEN = new Set(["N", "V", "VPAR", "ADJ", "ADV"]);

const cache = new Map();
function readings(form) {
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
      if (!old || freq < old.freq) by.set(id, { l, h, first, freq, m: r.de.mean, name: /[A-Z]/.test(h.head) });
    }
    cache.set(form, { closed, list: [...by.values()] });
  }
  return cache.get(form);
}

const vocab = {};
let seen = 0, unsettled = [];
for (const raw of LL.passages) {
  if (raw.book) continue;
  const specs = raw.sentences.map((s) => s.parts.map((t) => (Array.isArray(t) ? t[1] : [t.concept, t.hint, t.accept && t.accept.source.replace(/\\\w/g, " ")].join(" "))));
  const p = E.expandPassage(raw);
  p.sentences.forEach((s, si) => s.parts.forEach((part, pi) => {
    for (const word of part.la.split(/\s+/)) {
      const bare = word.replace(/[^\p{L}]/gu, "");
      const tok = E.laTokens(bare);
      if (!tok.length || tok[0].length < 3) continue;
      const form = tok.length > 1 && /que$/i.test(bare) ? bare.slice(0, -3) : bare;
      const { closed, list } = readings(E.laKey(form));
      if (!list.length) continue;
      seen++;
      const spec = stems(specs[si][pi] + " " + s.model);
      const strict = stems(specs[si][pi]);
      const score = (r) => { const m = stems(r.m); let n = 0; for (const x of m) n += strict.has(x) ? 2 : spec.has(x) ? 1 : 0; return n; };
      /* Any reading that fits the chunk will do for sense; between those, the commoner word
         wins, or candida comes out as a rare verb "to whiten" because that fits too. */
      const all = list.map((r) => ({ r, n: score(r) })).filter((x) => x.n);
      const fits = all.some((x) => x.n >= 2) ? all.filter((x) => x.n >= 2) : all;
      const order = part.cat === "verb" ? ["V", "ADJ", "N", "ADV"] : ["ADJ", "ADV", "N", "V"];
      const kind = (x) => order.indexOf(x.r.h.pos);
      fits.sort((a, b) => (a.r.freq < b.r.freq ? -1 : a.r.freq > b.r.freq ? 1 : (kind(a) === 3) - (kind(b) === 3) || b.n - a.n || kind(a) - kind(b)));
      const top = fits[0], rival = fits[1];
      if (!top || (closed && top.n < 2) || (rival && rival.r.freq === top.r.freq && rival.n === top.n && rival.r.h.pos === top.r.h.pos)) { unsettled.push(form); continue; }
      if (top.r.name || BASIC.has(top.r.first)) continue;
      const key = top.r.h.head + "|" + top.r.h.pos;
      const v = vocab[key] || (vocab[key] = { h: top.r.h.head, m: "", c: [] });
      if (MEANING[key]) v.m = MEANING[key];
      if (!v.m) {
        /* The senses this passage uses go first; the rest follow, within reason. */
        const senses = LW.tidy(top.r.m).split("; ").filter(Boolean);
        const hit = (x) => [...stems(x)].some((w) => strict.has(w));
        const inOrder = [...senses.filter(hit), ...senses.filter((x) => !hit(x))];
        v.m = inOrder.reduce((a, x) => (a && (a + "; " + x).length > 90 ? a : a ? a + "; " + x : x), "");
      }
      if (!v.m) { delete vocab[key]; continue; }
      if (!v.c.some(([sid]) => sid === s.id)) v.c.push([s.id, pi, form]);
    }
  }));
}

const keys = Object.keys(vocab).sort();
const body = `/* GENERATED by tools/build-vocab.mjs; do not edit by hand.
 * ${keys.length} words from the practice passages: h the headword, m its meaning (Whitaker's Words, public
 * domain), c where it occurs, as [sentence id, chunk, form]. Loaded with the Words page. */
(function (g) { (g.LL = g.LL || { passages: [], books: [] }).vocab = {
${keys.map((k) => JSON.stringify(k) + ":" + JSON.stringify(vocab[k])).join(",\n")}
}; })(typeof window !== "undefined" ? window : globalThis);
`;
const OUT = pathM.join(js("data"), "vocab.js");
if (process.argv.includes("--print")) { for (const k of keys) console.log(vocab[k].h, "=", vocab[k].m, "  <", vocab[k].c[0][2]); console.log("\nUNSETTLED", [...new Set(unsettled)].join(" ")); }
if (process.argv.includes("--check")) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, "utf8") !== body) { console.error("js/data/vocab.js is stale: run node tools/build-vocab.mjs"); process.exit(1); }
  console.log(`vocab.js is current: ${keys.length} words.`);
} else { fs.writeFileSync(OUT, body); console.log(`wrote ${keys.length} words from ${seen} running words (${(body.length / 1024).toFixed(0)} KB)`); }

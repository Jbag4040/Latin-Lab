/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Content audit: finds over-permissive specs, duplicate Latin, and suspicious chunks.
// Run: node tools/audit.js [--dump]
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const Engine = require(path.join(root, "js", "engine.js"));
const dataDir = path.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) require(path.join(dataDir, f));

const passages = globalThis.LL.passages.map(Engine.expandPassage);
const sents = [];
for (const p of passages) for (const s of p.sentences) sents.push({ p, s });

const STOP = "the a an and or but of to in on for with by from as is are was were be been this that these those it he she they we i you his her their my your not no so then when where which who whom what all some any more most very much many few one two three first second third thing things man men god gods king time now here there good great";

const out = [];
const add = (kind, id, msg) => out.push({ kind, id, msg });

/* 1. duplicate / near-duplicate Latin across sentences */
const seen = new Map();
for (const { p, s } of sents) {
  const key = Engine.latinOf(s).toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
  if (seen.has(key)) add("DUP-LATIN", s.id, `same Latin as ${seen.get(key)}`);
  else seen.set(key, s.id);
}
/* duplicate first 5 words (likely the same line split differently) */
const seen5 = new Map();
for (const { s } of sents) {
  const k = Engine.latinOf(s).toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/).slice(0, 5).join(" ");
  if (k.split(" ").length === 5) {
    if (seen5.has(k)) add("DUP-OPEN", s.id, `opens like ${seen5.get(k)}: "${k}"`);
    else seen5.set(k, s.id);
  }
}

/* 2. decoy test: does a part accept an unrelated sentence's model translation? */
const models = sents.map((x) => Engine.norm(x.s.model));
for (let i = 0; i < sents.length; i++) {
  const { s } = sents[i];
  s.parts.forEach((part, pi) => {
    if (part.ungraded) return;
    let hits = 0;
    for (let j = 0; j < models.length; j++) {
      if (j === i) continue;
      if (part.accept.test(models[j])) hits++;
    }
    const pct = Math.round((100 * hits) / (models.length - 1));
    if (pct >= 25) add("LOOSE", s.id, `[${pi}] "${part.la}" accepts ${pct}% of other models — spec too broad`);
  });
}

/* 2b. English -> Latin: a chunk whose Latin words are common enough to turn up unbidden */
const latins = sents.map((x) => Engine.laTokens(Engine.latinOf(x.s)));
for (let i = 0; i < sents.length; i++) {
  const { s } = sents[i];
  s.parts.forEach((part, pi) => {
    if (part.ungraded) return;          // not graded in either direction, so not a way in
    const want = Engine.expectedTokens(part);
    if (!want.length) return;
    let hits = 0;
    for (let j = 0; j < latins.length; j++) {
      if (j === i) continue;
      if (want.every((w) => latins[j].includes(w))) hits++;
    }
    const pct = Math.round((100 * hits) / (latins.length - 1));
    if (pct >= 25) add("LOOSE-LA", s.id, `[${pi}] "${part.la}" is satisfied by ${pct}% of other passages' Latin`);
  });
}

/* 3. stopword-soup test: how much of a sentence passes on function words alone.
   The engine refuses to score an answer far longer than the model, which is what the bag
   always is, so a sentence only fails here if the bag scores AND slips past that guard —
   the case where a learner could really collect marks without translating. The guard is
   asserted rather than assumed: if it ever stops firing on the bag, these come back. */
for (const { s } of sents) {
  const g = Engine.gradeSentence(s, STOP);
  if (g.percent >= 34 && !g.padded) {
    add("SOUP", s.id, `scores ${g.percent}% on a bag of common words, and the length guard does not catch it`);
  }
}

/* 3b. the guard itself: a real translation must never be mistaken for padding. Every model
   answer is the most verbose correct answer the lab endorses, so if the guard would reject
   one of those, it is set too tight and would be rejecting learners too. */
for (const { s } of sents) {
  const g = Engine.gradeSentence(s, s.model);
  if (g.padded) add("PAD-TIGHT", s.id, `the length guard rejects this sentence's own model answer`);
}

/* 4. huge alternative lists: unreviewable, and in practice a long list is where a gloss
   belonging to some OTHER sense of the word goes unnoticed.

   Only specs generated from a spec string are counted. The engine builds those as either
   "(?:a|b|c)" or "^(?=.*(?:a|b))(?=.*(?:c|d))", so every "|" in the source really is one more
   thing the chunk will accept. A hand-written accept regex is a different shape — typically
   a list of words required within a few characters of a second word — and counting its
   alternations the same way reads a deliberately tight spec as a wide-open one. */
const generated = (re) => re.source.startsWith("(?:") || re.source.startsWith("^(?=.*(?:");
for (const { s } of sents) {
  s.parts.forEach((part, pi) => {
    if (part.ungraded || !generated(part.accept)) return;
    // widest single group: three tight groups are fine, one group of 25 is a free pass
    const widest = Math.max(...part.accept.source.split("(?=.*").map((g) => (g.match(/\|/g) || []).length + 1));
    if (widest > 20) add("BLOAT", s.id, `[${pi}] "${part.la}" widest group has ~${widest} alternatives`);
  });
}

/* 5. model much shorter than the Latin, or vice versa (possible truncated translation) */
for (const { s } of sents) {
  const la = Engine.latinOf(s).split(/\s+/).length;
  const en = s.model.split(/\s+/).length;
  if (en < la * 0.8) add("SHORT-MODEL", s.id, `Latin ${la} words vs English ${en} — model may be incomplete`);
  if (en > la * 2.2 + 4) add("LONG-MODEL", s.id, `Latin ${la} words vs English ${en} — model may translate Latin that is not shown`);
}

/* 6. parts whose Latin is a single enclitic/particle but graded */
for (const { s } of sents) {
  s.parts.forEach((part, pi) => {
    if (part.ungraded) return;
    if (/^[^ ]{1,3}[.,;:!?]?$/.test(part.la)) add("TINY", s.id, `[${pi}] graded chunk is just "${part.la}"`);
  });
}

/* 7. duplicate passage titles */
const titles = new Map();
for (const p of passages) {
  const t = p.title.toLowerCase();
  if (titles.has(t)) add("DUP-TITLE", p.id, `same title as ${titles.get(t)}`);
  else titles.set(t, p.id);
}

/* 8. blurb/afterword sanity */
for (const p of passages) {
  if (p.blurb.length < 40) add("THIN-BLURB", p.id, `blurb is ${p.blurb.length} chars`);
  if (/\bnc-\b/.test(p.id)) {/* fine */}
}

const order = ["DUP-LATIN", "DUP-OPEN", "DUP-TITLE", "LONG-MODEL", "SHORT-MODEL", "LOOSE-LA", "LOOSE", "PAD-TIGHT", "SOUP", "BLOAT", "TINY", "THIN-BLURB"];
out.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
for (const o of out) console.log(`${o.kind.padEnd(12)} ${o.id.padEnd(34)} ${o.msg}`);
console.log(`\n${out.length} findings across ${sents.length} sentences, ${passages.length} passages`);
const counts = {};
for (const o of out) counts[o.kind] = (counts[o.kind] || 0) + 1;
console.log(counts);

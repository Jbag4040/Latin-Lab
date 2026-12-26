/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for marking a Latin answer: what is accepted besides the author's own words, what is
 * said about a wrong one, and what a hint gives away.
 *
 * Run with: node tests/composetest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const js = path.join(__dirname, "..", "js");
require(path.join(js, "ll.js"));
require(path.join(js, "grammar.js"));
const E = require(path.join(js, "engine.js"));
for (const f of fs.readdirSync(path.join(js, "data")).filter((f) => /^(batch|classics|alts)/.test(f)).sort()) require(path.join(js, "data", f));
const LL = globalThis.LL;
LL.passages.forEach(E.expandPassage);

let problems = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { console.log("FAIL " + m); problems++; } };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);
const sentence = (id) => { for (const p of LL.passages) for (const s of p.sentences) if (s.id === id) return s; throw new Error("no sentence " + id); };
const mark = (id, answer) => E.gradeSentenceLatin(sentence(id), answer);
const statuses = (r) => r.results.map((x) => x.status).join();

/* ───────── good Latin that is not the author's ───────── */
{
  const r = mark("catullus-85.2", "Cur hoc faciam forsitan rogas");
  eq(r.percent, 100, "a sentence of sound synonyms is right");
  eq(statuses(r), "alt,alt,alt,alt", "and is reported as other words, not as the author's");
  eq(r.results[0].swaps[0].join(), "cur,quare", "naming both words");
  eq(mark("catullus-85.2", "Cur hoc facio forsitan rogas").results[1].status, "wrong", "a synonym does not excuse a wrong form beside it");
  eq(mark("catullus-85.2", "Quare id faciam fortasse rogo").results[3].status, "miss", "a synonym in the wrong person is not accepted");
  eq(mark("phaedrus-flatterer.1", "gaudent").results[1].status, "wrong", "the author's word in the wrong form is still a form error");
}

/* No alternative may be a form of the very word it replaces, belong to another chunk's work, or
   point at a chunk that does not exist. */
{
  let n = 0;
  for (const p of LL.passages) for (const s of p.sentences) s.parts.forEach((part, i) => {
    const a = LL.alts[`${s.id}:${i}`];
    if (!a) return;
    n++;
    const want = E.expectedTokens(part);
    for (const w in a) {
      ok(want.includes(w), `${s.id}:${i} offers alternatives for ${w}, which is not in it`);
      for (const x of a[w]) ok(E.laTokens(x).join() === x, `${s.id}:${i} offers ${x}, which the marker would never see in that spelling`);
    }
  });
  eq(n, Object.keys(LL.alts).length, "every entry points at a real chunk");
  ok(n > 150, "and there are enough of them to matter");
}

/* ───────── prepositions ───────── */
{
  eq(mark("phaedrus-wolf-lamb.1", "agnus et lupus siti compulsi venerant ad rivum eundem").percent, 100, "the clauses may come in any order");
  eq(mark("phaedrus-wolf-lamb.1", "ad eundem rivum lupus et agnus venerant siti compulsi").percent, 100, "and so may the words inside one");
  const r = mark("phaedrus-wolf-lamb.1", "agnus rivum compulsi eundem et siti ad venerant lupus");
  eq(r.results[0].status, "wrong", "a preposition adrift from its noun is caught");
  ok(/drifted/.test(r.results[0].msg), "and the message says so");
}

/* ───────── what is said about a wrong word ───────── */
{
  const yes = "humanum humani|servos servorum|amat amant|amavit amabo|dominum domino|virtute virtutem|capere capiunt|audivit audire|timeo timebat|navi navem|homo hominis|genus generis";
  const no = "initio in|mater pater|pater patere|sedes sed|nonne non|facilis facit|regina regio|dominus domus|adhuc ad|parvus pares|inter in|quidam quid";
  const f = (w) => E.laTokens(w)[0];
  for (const x of yes.split("|")) { const [a, b] = x.split(" "); ok(E.sameWord(f(a), f(b)), `${a} and ${b} are forms of one word`); }
  for (const x of no.split("|")) { const [a, b] = x.split(" "); ok(!E.sameWord(f(a), f(b)), `${a} and ${b} are not`); }
  const r = mark("nc-genesis-light.1", "Sub initium creavit Deus caelum et terram").results[0];
  ok(!/wrong form/.test(r.msg || ""), "initium is never called a wrong form of in");
  ok(/spelling/.test(mark("catullus-85.3", "Nescio, sed fieri sentio et excruccior").results[4].msg || ""), "a slip of the finger is called a spelling");
}

/* ───────── a hint gives the grammar and not the word ───────── */
{
  let leaks = 0;
  for (const p of LL.passages) for (const s of p.sentences) for (const part of s.parts) {
    if (part.ungraded) continue;
    checks++;
    const want = E.expectedTokens(part).filter((w) => w.length > 2 && w !== "que");
    const shown = E.maskHint(part), label = part.tag ? shown.split(" \u2014 ")[0] : "";
    const said = E.laTokens(shown.slice(label.length));
    if (want.some((w) => said.includes(w))) { leaks++; if (leaks < 5) console.log(`  ${s.id}: ${shown}`); }
  }
  eq(leaks, 0, "no hint contains a word of the answer");
  ok(/subjunctive/.test(E.maskHint(sentence("catullus-85.2").parts[1])), "and what is left still helps");
}

/* ───────── labels ───────── */
{
  const ids = new Set([...LL.passages.map((p) => p.id), "golden-ass-2", "golden-ass-3"]);
  for (const id in LL.frank) ok(ids.has(id), `the explicit label ${id} points at something`);
}

console.log(`${checks} checks`);
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); }
console.log("All good.");

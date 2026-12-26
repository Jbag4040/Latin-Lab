/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the practice steps: what is taken out of a sentence, the options offered, and the
 * marking. The dangerous failure here is a "wrong" option that is right, so that is checked for
 * every option in the lab.
 *
 * Run with: node tests/stepstest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const js = path.join(__dirname, "..", "js");
for (const f of ["ll.js", "grammar.js"]) require(path.join(js, f));
const E = require(path.join(js, "engine.js"));
require(path.join(js, "steps.js"));
for (const f of fs.readdirSync(path.join(js, "data")).filter((f) => /^(batch|classics|alts|forms|book-)/.test(f)).sort()) require(path.join(js, "data", f));
const { LL, LSteps: T } = globalThis;

let problems = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { if (problems < 30) console.log("FAIL " + m); problems++; } };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);
const all = LL.passages.flatMap((p) => { const x = E.expandPassage(p); return x.sentences.map((s) => ({ p: x, s })); });
const byId = new Map(all.map((x) => [x.s.id, x.s]));

/* ───────── the data ───────── */
let choices = 0;
for (const id in LL.forms) {
  const s = byId.get(id);
  ok(!!s, `${id} is a sentence`);
  if (!s) continue;
  for (const r of LL.forms[id]) {
    const [pi, wi, form, head, wrong] = r;
    const word = s.parts[pi] && s.parts[pi].la.split(/\s+/)[wi];
    ok(word && word.toLowerCase().includes(form.toLowerCase()), `${id}: ${form} stands where it is said to`);
    ok(head && !/zzz|[\[\]]/.test(head), `${id}: ${form} has a dictionary form`);
    ok(wrong.length === 0 || (wrong.length >= 2 && wrong.length <= 3), `${id}: ${form} has two or three wrong forms or none`);
    if (wrong.length) choices++;
    const keys = [form, ...wrong.map((x) => x[0])].map((w) => E.laTokens(w).join(" "));
    eq(new Set(keys).size, keys.length, `${id}: the options for ${form} are all different to the marker`);
    for (const [w, what] of wrong) {
      ok(/^\p{L}+$/u.test(w) && what && !/undefined/.test(what), `${id}: ${w} is a word with a description (${what})`);
      const m = E.evalPartLatin({ la: form, cat: "case", why: "" }, E.laTokens(w), null, (LL.alts || {})[`${id}:${pi}`]);
      ok(!E.isRight(m), `${id}: ${w} is offered as wrong and the marker would take it for ${form}`);
    }
  }
}
ok(choices > 1500, "there are enough words with real alternatives");
/* Forms the generator offered before its rules were tightened. */
{
  const every = new Set(Object.values(LL.forms).flat().flatMap((r) => r[4].map((x) => x[0].toLowerCase())));
  for (const w of ["gentum", "omnum", "artum", "vem", "ves", "laudium", "moene"]) ok(!every.has(w), `${w} is not a form of anything`);
}

/* ───────── every sentence, every step ───────── */
let reach = [0, 0, 0, 0];
for (const { p, s } of all) {
  const rows = LL.forms[s.id];
  if (!p.book) {
    const chosen = T.pick(s, rows);
    ok(chosen.length <= T.MAX, `${s.id}: no more than ${T.MAX} gaps`);
    if (chosen.length) {
      reach[1]++;
      const lay = T.layout(s, chosen);
      eq(lay.filter((x) => !x.text).length, chosen.length, `${s.id}: every chosen word is taken out`);
      eq(lay.map((x) => x.text || x.pre + x.row[2] + x.post).join(" ").toLowerCase(), E.latinOf(s).split(/\s+/).join(" ").toLowerCase(), `${s.id}: and the sentence goes back together`);
      ok(T.markChoices(chosen, chosen.map((r) => r[2])).every((x) => x.ok), `${s.id}: the right choices are right`);
      ok(T.markGaps(E, s, chosen, chosen.map((r) => r[2])).every((x) => x.ok), `${s.id}: the author's words fill the gaps`);
      ok(!T.markGaps(E, s, chosen, chosen.map((r) => r[4][0][0])).some((x) => x.ok), `${s.id}: and the wrong forms do not`);
      const o = T.options(chosen[0], s.id);
      eq(o.filter((x) => x[1] === null).length, 1, `${s.id}: one right option`);
      eq(JSON.stringify(o), JSON.stringify(T.options(chosen[0], s.id)), `${s.id}: in an order that stays put`);
    }
  }
  const out = T.clauses(s);
  if (out.length) {
    reach[3]++;
    ok(out.length < s.parts.filter((x) => !x.ungraded).length, `${s.id}: some of the Latin is left standing`);
    ok(T.markClauses(E, s, out, out.map((i) => s.parts[i].la)).every((x) => x.ok), `${s.id}: the author's clauses are right`);
    ok(!T.markClauses(E, s, out, out.map(() => "")).some((x) => x.ok), `${s.id}: empty ones are not`);
  }
}
const practice = all.filter((x) => !x.p.book).length;
ok(reach[1] > practice * 0.9, `most practice sentences can be taken from the first step (${reach[1]} of ${practice})`);
ok(reach[3] > all.length * 0.9, `most sentences have clauses to leave out (${reach[3]} of ${all.length})`);
/* The right answer must not favour one place in the row. */
{
  const at = [0, 0, 0, 0];
  for (const { s } of all) for (const r of T.pick(s, LL.forms[s.id])) if (r[4].length === 3) at[T.options(r, s.id).findIndex((x) => x[1] === null)]++;
  const total = at.reduce((a, b) => a + b, 0);
  ok(at.every((n) => n > total * 0.15 && n < total * 0.35), `the right option is spread evenly (${at.join(", ")})`);
}
/* What the learner is told. */
{
  const s = byId.get("phaedrus-wolf-lamb.1"), rows = LL.forms[s.id].filter((r) => r[2] === "lupus");
  const [m] = T.markGaps(E, s, rows, ["lupum"]);
  ok(!m.ok && /accusative singular/.test(m.note), "a known wrong form is named for what it is");
  const alt = byId.get("catullus-85.2");
  const [c] = T.markClauses(E, alt, [0], ["cur"], LL.alts);
  ok(c.ok && c.swaps, "a synonym is accepted in a clause, and said to be one");
}

console.log(`${checks} checks`);
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); }
console.log("All good.");

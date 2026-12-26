/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the Latin diff (js/diff.js).
 *
 * The diff is shown next to a mark the learner has just been given, which makes disagreeing
 * with that mark the worst thing it can do. If the grader accepted `uirum` for `virum` and the
 * diff then paints it red, the learner has been told two different things about one word and
 * has no way to know which is right. So the folding the engine does is checked here as a
 * property of the diff, not left as a coincidence of them sharing a function.
 *
 * Run with: node tests/difftest.js
 */
"use strict";
const path = require("path");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const Engine = require(path.join(root, "js", "engine.js"));
require(path.join(root, "js", "diff.js"));
const D = globalThis.LDiff;

let problems = 0, checks = 0;
const fail = (m) => { console.log("FAIL " + m); problems++; };
const ok = (c, m) => { checks++; if (!c) fail(m); };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

const cmp = (mine, theirs) => D.compare(mine, theirs, Engine.laTokens);
/* A compact rendering, so a failure shows the alignment rather than a count. */
const show = (r) => r.ops.map((o) => o.op === "same" ? o.mine
  : o.op === "changed" ? `[${o.mine}>${o.theirs}]`
  : o.op === "extra" ? `(+${o.mine})` : `(-${o.theirs})`).join(" ");

const MODEL = "In principio creavit Deus caelum et terram.";

/* ───────── the straightforward cases ───────── */
{
  const same = cmp(MODEL, MODEL);
  ok(same.exact, "an identical answer is exact");
  eq(same.same, 7, "with every word matched");
  eq(show(same), MODEL, "and nothing marked");

  const dropped = cmp("In principio creavit Deus caelum terram.", MODEL);
  eq(dropped.missing, 1, "a dropped word is reported missing");
  eq(dropped.changed + dropped.extra, 0, "and nothing else");
  ok(/\(-et\)/.test(show(dropped)), "naming the word that is missing");
  ok(!dropped.exact, "and the answer is not exact");

  const added = cmp("In principio creavit Deus et caelum et terram.", MODEL);
  eq(added.extra, 1, "a word that is not in the model is reported extra");
  eq(added.missing, 0, "and nothing is missing");

  const empty = cmp("", MODEL);
  eq(empty.missing, 7, "an empty answer is missing everything");
  eq(empty.same, 0, "and matches nothing");
  eq(empty.words, 0, "with no words of its own");
}

/* ───────── the pairing that makes it readable ─────────
 * One word in the wrong form is what a Latin learner does. Left unpaired it reads as two
 * separate faults, and the two words it is actually about end up in different lists.
 */
{
  const form = cmp("In principio creavit Dominum caelum et terram.", MODEL);
  eq(form.changed, 1, "a word in the wrong place in the wrong form is one change, not two faults");
  eq(form.extra + form.missing, 0, "so it is neither extra nor missing");
  ok(/\[Dominum>Deus\]/.test(show(form)), "and both words are named together");

  /* An ending is the whole subject, so it must not be folded away. */
  const ending = cmp("In principio creavit Deo caelum et terram.", MODEL);
  eq(ending.changed, 1, "a wrong ending is a change — endings are never folded");

  /* Pairing must not reach across a gap and invent a relationship. */
  const apart = cmp("Deus principio creavit caelum et terram In.", MODEL);
  checks++;
  if (apart.changed > 2) fail(`words moved far apart should not all pair up (got ${apart.changed} changes)`);

  /* Two genuinely separate faults stay separate. */
  const two = cmp("In principio fecit Deus caelum et mare.", MODEL);
  eq(two.changed, 2, "two words in the wrong form are two changes");
  eq(two.same, 5, "and the rest still match");
}

/* ───────── the folding must agree with the grader ─────────
 * This is the property that matters: anything the engine treats as the same word, the diff
 * must too, or the diff contradicts the mark shown beside it.
 */
{
  const pairs = [
    ["uirum", "virum", "u and v are one letter in Latin"],
    ["Iuppiter", "Juppiter", "and so are i and j"],
    ["creauit", "creavit", "in the middle of a word too"],
    ["quicquid", "quidquid", "a spelling the engine already folds"],
    ["consili", "consilii", "and a contracted genitive"],
    ["DEUS", "deus", "capitals are not a difference"],
    ["terram,", "terram", "nor is punctuation"],
  ];
  for (const [a, b, why] of pairs) {
    checks += 2;
    const sameTokens = JSON.stringify(Engine.laTokens(a)) === JSON.stringify(Engine.laTokens(b));
    if (!sameTokens) { fail(`the engine itself does not fold ${a}/${b} — ${why}`); continue; }
    const r = cmp(a, b);
    if (!r.exact) fail(`the diff disagrees with the grader on ${a}/${b}: ${why}`);
  }

  /* The other side of the same coin: a real difference must still show. */
  for (const [a, b] of [["dominum", "domino"], ["amat", "amant"], ["rex", "regis"]]) {
    checks++;
    if (cmp(a, b).exact) fail(`${a} and ${b} are different words and must not be folded together`);
  }
}

/* ───────── every alignment accounts for every word ─────────
 * A diff that silently drops a word would understate the difference, and the learner would be
 * shown an answer closer to the model than what they wrote.
 */
{
  const rand = (seed) => { let x = seed; return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648; };
  const r = rand(11);
  const pool = "in principio creavit deus caelum et terram lux erat nox dies unus".split(" ");
  let bad = 0;
  for (let t = 0; t < 400; t++) {
    const mk = () => Array.from({ length: 1 + Math.floor(r() * 9) }, () => pool[Math.floor(r() * pool.length)]).join(" ");
    const a = mk(), b = mk();
    const d = cmp(a, b);
    /* Every word of mine is in exactly one op that carries it, and the same for theirs. */
    const mineSeen = d.ops.filter((o) => o.op === "same" || o.op === "changed" || o.op === "extra").length;
    const theirsSeen = d.ops.filter((o) => o.op === "same" || o.op === "changed" || o.op === "missing").length;
    if (mineSeen !== a.split(" ").length) bad++;
    if (theirsSeen !== b.split(" ").length) bad++;
    if (d.same + d.changed + d.extra !== d.words) bad++;
  }
  checks += 1;
  eq(bad, 0, "across 400 random pairs, every word is accounted for exactly once on both sides");
}

/* ───────── a real passage, end to end ───────── */
{
  const theirs = "Ac dum is, ientaculum ambulatorium, prata quae praeterit ore in latus detorto pronus affectat.";
  const mine = "Ac dum is ientaculum ambulatorium prata quas praeterit ore in latere detorto pronus affectat.";
  const d = cmp(mine, theirs);
  eq(d.changed, 2, "two forms wrong in a real sentence (quas/quae, latere/latus)");
  eq(d.extra + d.missing, 0, "and nothing added or dropped");
  ok(d.same >= 11, "with the rest of the sentence matched");
  ok(!d.exact, "so it is not exact");
}

/* ───────── nothing throws on nothing ───────── */
{
  for (const [a, b] of [[null, null], [undefined, MODEL], [MODEL, ""], ["   ", "  "]]) {
    checks++;
    try { cmp(a, b); } catch (e) { fail(`compare(${JSON.stringify(a)}, ${JSON.stringify(b)}) threw: ${e.message}`); }
  }
  eq(cmp(null, null).ops.length, 0, "two empty answers align to nothing");
  ok(cmp("  ", " ").exact, "and count as exact rather than as a difference");
}

console.log(problems ? `diff: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);

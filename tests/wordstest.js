/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for vocabulary review: the word list, the choice of words, the gap, and the timetable.
 *
 * Run with: node tests/wordstest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const js = path.join(__dirname, "..", "js");
for (const f of ["ll.js", "grammar.js"]) require(path.join(js, f));
const E = require(path.join(js, "engine.js"));
for (const f of ["review.js", "words.js"]) require(path.join(js, f));
for (const f of fs.readdirSync(path.join(js, "data")).filter((f) => /^(batch|classics|alts|vocab)/.test(f)).sort()) require(path.join(js, "data", f));
const { LL, LW, LR } = globalThis;
const DAY = LR.DAY, T0 = 1.8e12;

let problems = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { console.log("FAIL " + m); problems++; } };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

/* ───────── headwords ───────── */
{
  const h = (l) => LW.headword(l).head;
  eq(h("absolvo, absolvere, absolvi, absolutus V (3rd) TRANS"), "absolvo, absolvere, absolvi, absolutus", "a verb keeps its principal parts and loses its codes");
  eq(h("abstinentia, abstinentiae N (1st) F"), "abstinentia, abstinentiae (f.)", "a noun carries its gender");
  eq(h("acerbus, acerba -um, acerbior -or -us, acerbissimus -a -um ADJ"), "acerbus, acerba, acerbum", "an adjective sheds its comparison");
  eq(h("acer, acris -e, acrior -or -us, acerrimus -a -um ADJ"), "acer, acris, acre", "a three-ending third declension adjective is spelled out");
  eq(h("accurate, accuratius, accuratissime ADV"), "accurate", "an adverb is one word");
  eq(h("consensio, consensionis N (3rd) M"), "consensio, consensionis (f.)", "a known slip of gender is put right");
  ok(LW.keyOf("labor, laboris N (3rd) M") !== LW.keyOf("labor, labi, lapsus sum V (3rd) DEP"), "labor the noun and labor the verb are two cards");
}

/* ───────── the word list ───────── */
{
  const sentences = new Map();
  for (const raw of LL.passages) { const p = E.expandPassage(raw); p.sentences.forEach((s) => sentences.set(s.id, s)); }
  const words = Object.entries(LL.vocab);
  ok(words.length > 900, "there are enough words to be worth having");
  for (const [key, v] of words) {
    ok(v.h && v.m && !/[\[\]_]|zzz|\bTRANS\b|\d(st|nd|rd|th)\)/.test(v.h + v.m), `${key}: a clean headword and meaning, not dictionary housekeeping`);
    ok(!/[A-Z]/.test(v.h), `${key}: a name is not vocabulary`);
    for (const [sid, pi, form] of v.c) {
      const s = sentences.get(sid);
      ok(s && s.parts[pi], `${key}: ${sid}:${pi} exists`);
      const g = s && LW.gap(E.latinOf(s), form, E.laTokens);
      ok(!!g, `${key}: ${form} can be found in ${sid}`);
      if (!g) continue;
      /* The gap must rebuild the sentence, and the marker must take the author's own word. */
      eq([g.before, g.open + g.answer + g.tail, g.after].filter(Boolean).join(" "), E.latinOf(s).split(/\s+/).join(" "), `${sid}: the gap puts back what it took out`);
      eq(E.evalPartLatin({ la: g.answer, why: "" }, E.laTokens(g.answer), null).status, "ok", `${sid}: ${g.answer} is right in its own gap`);
    }
  }
  /* A few that the generator has got wrong before. */
  const met = (form) => words.filter(([, v]) => v.c.some((c) => c[2].toLowerCase() === form)).map(([, v]) => v.h.split(",")[0]).join();
  eq(met("candida"), "candidus", "candida is the adjective, not a rare verb");
  eq(met("latro"), "latro", "latro is the brigand");
}

/* ───────── choosing ───────── */
{
  const words = { a: { c: [["s1", 0, "x"]] }, b: { c: [["s2", 1, "x"]] }, c: { c: [["s3", 0, "x"]] }, d: { c: [["s9", 0, "x"]] } };
  const attempted = new Map([["s1", 10], ["s2", 5], ["s3", 20]]);
  eq(LW.fresh({}, words, attempted, new Set()).join(), "c,a,b", "newest work first, and nothing from a sentence never attempted");
  eq(LW.fresh({}, words, attempted, new Set(["s2:1"])).join(), "b,c,a", "a word from a clause that went wrong jumps the queue");
  eq(LW.fresh({ c: {} }, words, attempted, new Set()).join(), "a,b", "a word already met is not new");
  const many = Array.from({ length: 30 }, (_, i) => "k" + i);
  eq(LW.run([], many, 0).length, LW.NEW_A_DAY, "new words stop at the day's allowance");
  eq(LW.run([], many, 6).length, LW.NEW_A_DAY - 6, "counting those already met today");
  eq(LW.run(many.slice(0, 10), many.slice(10), 0).length, LW.RUN, "what is owed comes first and new words fill the run");
  eq(LW.run(many, [], 0).length, LW.RUN, "a backlog is served a run at a time");
}

/* ───────── the gap ───────── */
{
  const g = LW.gap("Dixitque Deus: Fiat lux.", "Dixit", E.laTokens);
  eq(g.answer + "|" + g.tail, "Dixit|que", "an enclitic stays on the page");
  const h = LW.gap("Dixitque Deus: Fiat lux.", "lux", E.laTokens);
  eq(h.answer + "|" + h.tail, "lux|.", "so does the punctuation");
  eq(LW.gap("Fiat lux.", "tenebrae", E.laTokens), null, "a word that is not there makes no gap");
  eq(LW.kind({ reps: 1 }, h), "recall", "a young word is asked for its meaning");
  eq(LW.kind({ reps: 2 }, h), "gap", "an older one goes back in its sentence");
  eq(LW.kind({ reps: 5 }, null), "recall", "but not without a sentence to put it in");
}

/* ───────── the timetable ───────── */
{
  const v = {};
  LW.answer(v, "w", true, T0);
  eq(v.w.due, T0 + 3 * DAY, "known at first sight: three days");
  LW.answer(v, "x", false, T0);
  ok(LR.isDue(v.x, T0), "missed: still owed");
  LW.answer(v, "x", true, T0 + 60000);
  eq(v.x.due, T0 + 60000 + DAY, "then right in the same run: tomorrow, not in ten minutes");
  eq(v.x.reps, 0, "and it does not count as a recall");
  LW.answer(v, "x", true, v.x.due);
  eq(v.x.reps, 1, "the next day it does");
  for (let i = 0; i < 6; i++) if (v.x.due) LW.answer(v, "x", true, v.x.due);
  ok(LW.known(v.x), "and it settles at the top of the ladder");
  LW.settle(v, "y", T0);
  eq(LW.counts(v, T0 + 999 * DAY).graduated, 2, "a word the learner knows already never comes back");
  eq(LW.due(v, T0 + 3 * DAY).join(), "w", "only what is owed is due");
}

/* ───────── saving from a book ───────── */
{
  const v = {};
  const entry = { l: "crudus, cruda -um, crudior -or -us, crudissimus -a -um ADJ", m: "raw;  bloody/bleeding; [~ x => y]; crude" };
  const key = LW.save(v, entry, { la: "crudum vulnus", en: "raw, wound", w: "crudum" }, T0);
  eq(v[key].saved.m, "raw; bloody/bleeding; crude", "a saved word carries a tidy meaning");
  ok(LR.isDue(v[key], T0), "and is ready to be met");
  LW.answer(v, key, true, T0);
  LW.save(v, entry, { la: "", en: "", w: "" }, T0 + 5);
  eq(v[key].reps, 2, "saving it twice does not start it again");
}

console.log(`${checks} checks`);
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); }
console.log("All good.");

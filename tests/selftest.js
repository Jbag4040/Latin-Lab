/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Run with: node tests/selftest.js            (add --dump to write tools/latin-dump.json for tools/verify-latin.py)
// Verifies the content in both directions: tags valid, every model translation earns 100%,
// the author's own Latin earns 100%, junk earns 0%,
// ids unique, and reports the library size per difficulty.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const Engine = require(path.join(root, "js", "engine.js"));
const dataDir = path.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) require(path.join(dataDir, f));

let failures = 0, checks = 0;
const fail = (m) => { failures++; console.error("  FAIL: " + m); };
const passages = globalThis.LL.passages;
const ids = new Set();
const byLevel = { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] };
const dump = [];

for (const p0 of passages) {
  let p;
  try { p = Engine.expandPassage(p0); } catch (e) { fail(`${p0.id}: ${e.message}`); continue; }
  if (ids.has(p.id)) fail(`duplicate passage id ${p.id}`);
  ids.add(p.id);
  for (const k of ["title", "author", "work", "date", "type", "level", "blurb"]) if (!p[k]) fail(`${p.id}: missing ${k}`);
  if (![1, 2, 3, 4].includes(p.level)) fail(`${p.id}: level must be 1-4`);
  if (!["history", "fiction"].includes(p.type)) fail(`${p.id}: bad type`);
  if (!p.sentences.length) fail(`${p.id}: no sentences`);
  if (byLevel[p.level]) { byLevel[p.level][0]++; byLevel[p.level][1] += p.sentences.length; }

  for (const s of p.sentences) {
    if (ids.has(s.id)) fail(`duplicate sentence id ${s.id}`);
    ids.add(s.id);
    s.parts.forEach((part, i) => {
      if (!part.la) fail(`${s.id}[${i}] empty Latin`);
      if (!["vocab", "verb", "case", "syntax"].includes(part.cat)) fail(`${s.id}[${i}] bad cat`);
      if (!part.ungraded && !(part.accept instanceof RegExp)) fail(`${s.id}[${i}] accept must be RegExp`);
    });
    if (!s.parts.some((x) => !x.ungraded)) fail(`${s.id}: no graded parts`);
    checks++;
    const g = Engine.gradeSentence(s, s.model);
    if (g.percent !== 100) {
      const missed = g.results.map((r, i) => (r.status === "ok" || r.status === "skip" ? null : `${i}:${s.parts[i].la}(${r.status})`)).filter(Boolean);
      fail(`${s.id}: model scored ${g.percent}% — missed ${missed.join(", ")}  | model: ${s.model}`);
    }
    checks++;
    const junk = Engine.gradeSentence(s, "banana pineapple xylophone");
    if (junk.percent > 0) fail(`${s.id}: junk scored ${junk.percent}%`);
    // English -> Latin: the author's own Latin must score 100%, and nonsense 0%
    checks++;
    const la = Engine.gradeSentenceLatin(s, Engine.latinOf(s));
    if (la.percent !== 100) {
      const missed = la.results.map((r, i) => (r.status === "ok" || r.status === "skip" ? null : `${i}:${s.parts[i].la}(${r.status})`)).filter(Boolean);
      fail(`${s.id}: own Latin scored ${la.percent}% — missed ${missed.join(", ")}`);
    }
    checks++;
    const laJunk = Engine.gradeSentenceLatin(s, "banana pineapple xylophone");
    if (laJunk.percent > 0) fail(`${s.id}: junk Latin scored ${laJunk.percent}%`);
    for (const t of s.tests || []) {
      checks++;
      const r = Engine.gradeSentence(s, t.ans);
      for (const idx of t.wrong) if (r.results[idx].status === "ok") fail(`${s.id}: "${t.ans}" should flag part ${idx} (${s.parts[idx].la})`);
    }
    dump.push({ pid: p.id, sid: s.id, latin: Engine.latinOf(s), author: p.author, work: p.work, level: p.level });
  }
}

/* ───────── the length guard ─────────
 * Chunks are matched anywhere in the answer, so a wide enough net catches them all without
 * translating anything. The guard answers that by length rather than content, which means it
 * has to be checked from both sides: it must stop the net, and it must never stop a real
 * translation. The second is the dangerous half — a guard set too tight silently marks
 * correct work as uncounted, and nobody would report it as a bug, they would just leave.
 */
{
  const STOP = "the a an and or but of to in on for with by from as is are was were be been this that these those it he she they we i you his her their my your not no so then when where which who whom what all some any more most very much many few one two three first second third thing things man men god gods king time now here there good great";

  let caught = 0, wouldHaveScored = 0;
  for (const p of passages) for (const s of p.sentences) {
    checks++;
    /* 1. the model answer is the most verbose correct answer this lab endorses. If the guard
          rejects one of those, it is rejecting learners too. */
    if (Engine.gradeSentence(s, s.model).padded) fail(`${s.id}: the length guard rejects its own model answer`);

    /* 2. the bag must not be able to score. It is allowed to match chunks — that is the
          weakness being defended against — but it must not come back as a scored attempt. */
    const bag = Engine.gradeSentence(s, STOP);
    if (bag.percent >= 34) {
      wouldHaveScored++;
      if (!bag.padded) fail(`${s.id}: a bag of common words scores ${bag.percent}% and is not caught as padding`);
      else caught++;
    }
  }
  /* If this ever reaches zero the test above has quietly stopped proving anything, because
     a bag that no longer scores on any sentence would pass it vacuously. */
  if (!wouldHaveScored) fail("the stopword bag no longer scores on any sentence — this test has stopped testing anything");
  checks++;

  /* 3. the boundary itself, so the constants cannot drift without someone noticing. */
  const { PAD_FACTOR, PAD_ALLOWANCE, isPadded } = Engine;
  checks += 6;
  if (isPadded(10, 4)) fail("a 10-word answer to a 4-word model is wordy, not padding");
  if (isPadded(4 * PAD_FACTOR + PAD_ALLOWANCE, 4)) fail("the limit itself must be allowed");
  if (!isPadded(4 * PAD_FACTOR + PAD_ALLOWANCE + 1, 4)) fail("one word past the limit is padding");
  if (isPadded(100, 0)) fail("a sentence with no model cannot be judged for padding");
  if (isPadded(0, 10)) fail("an empty answer is not padding");
  if (!isPadded(75, 5)) fail("the 75-word bag against a 5-word model must count as padding");
}

/* ───────── every suite actually runs in CI ─────────
 * This lives here, in the suite CI runs first, because the thing it guards against is a suite
 * that nobody runs — and a check for that is no use in a file nobody runs either.
 *
 * It has caught itself twice already. `readtest` and `glosstest` were both written, both
 * passing, and both absent from the workflow for days: the deploy was green the whole time
 * and reading mode had no coverage at all. A test that is not wired up is worse than no test,
 * because it looks like coverage on the way past.
 */
{
  const wf = path.join(root, ".github", "workflows", "pages.yml");
  if (fs.existsSync(wf)) {
    const yml = fs.readFileSync(wf, "utf8");
    const suites = fs.readdirSync(path.join(root, "tests")).filter((f) => f.endsWith(".js"));
    for (const f of suites) {
      checks++;
      if (!yml.includes("tests/" + f)) fail(`tests/${f} is never run in CI — add "- run: node tests/${f}" to .github/workflows/pages.yml`);
    }
    /* The generated files have the same hazard from the other side: a manifest that is not
       verified drifts quietly and miscounts in the browser rather than failing anything. */
    for (const gate of ["build-books-index.js --check", "build-content-index.js --check"]) {
      checks++;
      if (!yml.includes(gate)) fail(`CI does not run \`node tools/${gate}\``);
    }
  }
}

const totalP = passages.length;
const totalS = Object.values(byLevel).reduce((n, x) => n + x[1], 0);
console.log("Library:");
Engine.TIERS.forEach((t) => console.log(`  ${t.level} ${t.name.padEnd(13)} ${String(byLevel[t.level][0]).padStart(4)} passages  ${String(byLevel[t.level][1]).padStart(4)} sentences`));
console.log(`  total         ${String(totalP).padStart(4)} passages  ${String(totalS).padStart(4)} sentences  (Expert = ${totalP ? Math.round((100 * byLevel[4][0]) / totalP) : 0}% of passages)`);
console.log(`${checks} checks`);
if (process.argv.includes("--dump")) { fs.writeFileSync(path.join(root, "tools", "latin-dump.json"), JSON.stringify(dump)); console.log("wrote tools/latin-dump.json"); }
if (failures) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log("All good.");

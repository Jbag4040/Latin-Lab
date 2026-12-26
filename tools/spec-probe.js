/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A bench for tightening a single spec.
 *
 * `tools/audit.js` says a spec is too broad; it does not say what to replace it with. Trying
 * a replacement by editing data and re-running the whole audit is slow and loses the detail
 * that matters: which other sentences a spec is wrongly accepting, and whether a narrower
 * version still accepts the model it belongs to.
 *
 * Usage:
 *   node tools/spec-probe.js <sentence-id> <part-index>            inspect
 *   node tools/spec-probe.js <sentence-id> <part-index> "<spec>"   try a replacement
 *
 * It reports: the Latin chunk, the model, the current spec, how many other models the spec
 * accepts and a sample of them, and — with a replacement — whether the chunk's own model
 * still passes, which is the thing a tightening must never break.
 */
"use strict";
const path = require("path");
const fs = require("fs");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const Engine = require(path.join(root, "js", "engine.js"));
const dataDir = path.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) require(path.join(dataDir, f));

const [, , wantId, wantIdxRaw, replacement] = process.argv;
if (!wantId) {
  console.log("usage: node tools/spec-probe.js <sentence-id> <part-index> [\"new spec\"]");
  process.exit(1);
}
const wantIdx = parseInt(wantIdxRaw, 10);

const passages = globalThis.LL.passages.map(Engine.expandPassage);
const sents = [];
for (const p of passages) for (const s of p.sentences) sents.push({ p, s });

const mine = sents.find((x) => x.s.id === wantId);
if (!mine) { console.log(`no sentence with id ${wantId}`); process.exit(1); }
const part = mine.s.parts[wantIdx];
if (!part) { console.log(`${wantId} has no part ${wantIdx} (it has ${mine.s.parts.length})`); process.exit(1); }

const models = sents.map((x) => Engine.norm(x.s.model));
const myModel = Engine.norm(mine.s.model);

/* How many OTHER sentences' models a given matcher accepts — the audit's decoy test, but
   reported with examples so you can see what it is letting through. */
function decoy(re) {
  const hits = [];
  for (let j = 0; j < sents.length; j++) {
    if (sents[j].s.id === wantId) continue;
    if (re.test(models[j])) hits.push(sents[j].s.model);
  }
  return { pct: Math.round((100 * hits.length) / (sents.length - 1)), hits };
}

console.log(`\n${wantId} [${wantIdx}]  —  ${mine.p.title} (${mine.p.author})`);
console.log(`  Latin chunk : ${part.la}`);
console.log(`  model       : ${mine.s.model}`);
console.log(`  spec        : ${part.spec === undefined ? "(raw regex)" : JSON.stringify(part.spec)}`);
console.log(`  accepts     : ${part.accept}`);

const before = decoy(part.accept);
console.log(`\n  decoy rate  : ${before.pct}% of other models (${before.hits.length} of ${sents.length - 1})`);
before.hits.slice(0, 6).forEach((m) => console.log(`      · ${m}`));
if (before.hits.length > 6) console.log(`      … and ${before.hits.length - 6} more`);

if (replacement !== undefined) {
  /* Build the same matcher the data layer would build for this spec string, so what is
     measured here is exactly what would ship. */
  let trial;
  try { trial = Engine.parseSpec(replacement).accept; }
  catch (e) { console.log(`\n  that spec does not compile: ${e.message}`); process.exit(2); }
  const after = decoy(trial);
  const ownStillPasses = trial.test(myModel);
  console.log(`\n  TRYING      : ${JSON.stringify(replacement)}`);
  console.log(`  accepts     : ${trial}`);
  console.log(`  decoy rate  : ${before.pct}%  →  ${after.pct}%`);
  console.log(`  own model   : ${ownStillPasses ? "still passes ✓" : "NO LONGER PASSES ✗  — this tightening is wrong"}`);
  if (after.hits.length && after.hits.length <= 6) after.hits.forEach((m) => console.log(`      still: ${m}`));
  process.exit(ownStillPasses ? 0 : 1);
}

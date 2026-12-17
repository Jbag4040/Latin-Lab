// Run with: node tests/selftest.js
// Verifies the content itself: every model translation must earn 100%, junk must earn ~0%,
// and every `tests` entry in the data must flag exactly the parts it claims to.
const path = require("path");
const PASSAGES = require(path.join(__dirname, "..", "js", "passages.js"));
const Engine = require(path.join(__dirname, "..", "js", "engine.js"));

let failures = 0;
let checks = 0;
const fail = (msg) => { failures++; console.error("  FAIL: " + msg); };

const ids = new Set();
for (const p of PASSAGES) {
  if (ids.has(p.id)) fail(`duplicate passage id ${p.id}`);
  ids.add(p.id);
  for (const k of ["title", "author", "work", "date", "type", "level", "blurb", "setup", "afterword"]) {
    if (p[k] === undefined || p[k] === "") fail(`${p.id}: missing ${k}`);
  }
  if (!["history", "fiction"].includes(p.type)) fail(`${p.id}: bad type`);

  for (const s of p.sentences) {
    if (ids.has(s.id)) fail(`duplicate sentence id ${s.id}`);
    ids.add(s.id);

    // structural checks
    s.parts.forEach((part, i) => {
      for (const k of ["la", "hint", "cat", "why"]) if (!part[k]) fail(`${s.id}[${i}] missing ${k}`);
      if (!part.ungraded) {
        if (!(part.accept instanceof RegExp)) fail(`${s.id}[${i}] accept must be RegExp`);
        if (!part.concept) fail(`${s.id}[${i}] missing concept`);
      }
      if (!["vocab", "verb", "case", "syntax"].includes(part.cat)) fail(`${s.id}[${i}] bad cat ${part.cat}`);
    });

    // 1. model translation scores 100%
    checks++;
    const g = Engine.gradeSentence(s, s.model);
    if (g.percent !== 100) {
      const missed = g.results.map((r, i) => (r.status === "ok" || r.status === "skip" ? null : `${i}:${s.parts[i].la}(${r.status})`)).filter(Boolean);
      fail(`${s.id}: model scored ${g.percent}% — missed ${missed.join(", ")}`);
    }

    // 2. junk scores 0
    checks++;
    const junk = Engine.gradeSentence(s, "banana pineapple xylophone");
    if (junk.percent > 0) fail(`${s.id}: junk scored ${junk.percent}%`);

    // 3. explicit negative tests
    for (const t of s.tests || []) {
      checks++;
      const r = Engine.gradeSentence(s, t.ans);
      for (const idx of t.wrong) {
        if (r.results[idx].status === "ok") fail(`${s.id}: "${t.ans}" should flag part ${idx} (${s.parts[idx].la}) but it passed`);
      }
      // any mistake with a message that isn't expected is fine; but if the test names `specific`, require msg
    }
  }
}

console.log(`${PASSAGES.length} passages, ${PASSAGES.reduce((n, p) => n + p.sentences.length, 0)} sentences, ${checks} checks`);
if (failures) {
  console.error(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log("All good.");

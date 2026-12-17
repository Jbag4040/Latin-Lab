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

const totalP = passages.length;
const totalS = Object.values(byLevel).reduce((n, x) => n + x[1], 0);
console.log("Library:");
Engine.TIERS.forEach((t) => console.log(`  ${t.level} ${t.name.padEnd(13)} ${String(byLevel[t.level][0]).padStart(4)} passages  ${String(byLevel[t.level][1]).padStart(4)} sentences`));
console.log(`  total         ${String(totalP).padStart(4)} passages  ${String(totalS).padStart(4)} sentences  (Expert = ${totalP ? Math.round((100 * byLevel[4][0]) / totalP) : 0}% of passages)`);
console.log(`${checks} checks`);
if (process.argv.includes("--dump")) { fs.writeFileSync(path.join(root, "tools", "latin-dump.json"), JSON.stringify(dump)); console.log("wrote tools/latin-dump.json"); }
if (failures) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log("All good.");

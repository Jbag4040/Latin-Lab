/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/*
 * Spec linter. An alternative is redundant when another alternative in the same group
 * already matches it ("remain*" makes "will remain" and "shall remain" dead weight,
 * because accept patterns are searched anywhere in the answer). Removing them changes
 * no grading outcome and makes what a chunk really accepts visible.
 *
 *   node tools/lint-specs.js          report only
 *   node tools/lint-specs.js --write  rewrite js/data/*.js in place
 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const dataDir = path.join(root, "js", "data");
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort();
for (const f of files) require(path.join(dataDir, f));

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function altRx(a) {
  a = a.trim();
  const r = esc(a).replace(/\\\*/g, "\\w*").replace(/\s+/g, "[\\s-]+");
  return new RegExp("\\b" + r + (a.endsWith("*") ? "" : "\\b"), "i");
}

/** Drop alternatives that another kept alternative already matches. */
function cleanGroup(alts) {
  const seen = new Set(), uniq = [];
  for (const a of alts) { const k = a.toLowerCase(); if (!seen.has(k)) { seen.add(k); uniq.push(a); } }
  // General patterns (shorter, or stems) absorb specific ones; test every pair.
  const keep = [];
  for (const a of uniq) {
    const covered = uniq.some((b) => b !== a && altRx(b).test(a) && !(altRx(a).test(b) && b.length > a.length));
    if (!covered) keep.push(a);
  }
  return keep.length ? keep : [uniq[0]];
}

function cleanSpec(spec) {
  if (spec === "-") return spec;
  let s = spec, tail = "";
  let i = s.indexOf(" ~~ ");
  if (i >= 0) { tail = s.slice(i) + tail; s = s.slice(0, i); }
  i = s.indexOf(" ~ ");
  if (i >= 0) { tail = s.slice(i) + tail; s = s.slice(0, i); }
  const groups = s.split(" & ").map((g) => cleanGroup(g.split("|").map((x) => x.trim()).filter(Boolean)));
  return groups.map((g) => g.join("|")).join(" & ") + tail;
}

/* Collect raw specs straight off the unexpanded tuples. */
const edits = new Map(); // old spec -> new spec
let parts = 0, changed = 0, dropped = 0;
for (const p of globalThis.LL.passages) {
  if (!p.v2) continue;
  for (const s of p.sentences) for (const t of s.parts) {
    const spec = t[1];
    parts++;
    const next = cleanSpec(spec);
    if (next !== spec) {
      changed++;
      dropped += spec.split("|").length - next.split("|").length;
      if (!edits.has(spec)) edits.set(spec, next);
      if (process.env.LINT_VERBOSE) console.log(`\n- ${t[0]}\n  OLD ${spec}\n  NEW ${next}`);
    }
  }
}

console.log(`${changed} of ${parts} specs carry redundant alternatives (${dropped} alternatives are dead weight)`);
if (changed && !process.argv.includes("--write")) {
  console.error("Run `node tools/lint-specs.js --write` to drop them (grading is unaffected).");
  process.exitCode = 1;
}

if (process.argv.includes("--write")) {
  let touched = 0;
  for (const f of files) {
    const fp = path.join(dataDir, f);
    let text = fs.readFileSync(fp, "utf8"), before = text;
    for (const [oldS, newS] of edits) {
      if (oldS === newS) continue;
      text = text.split('"' + oldS + '"').join('"' + newS + '"');
    }
    if (text !== before) { fs.writeFileSync(fp, text); touched++; console.log("  rewrote " + f); }
  }
  console.log(`${touched} file(s) rewritten`);
}

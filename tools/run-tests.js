/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The one command: `npm test`.
 *
 * The lab has no build step and its suites are plain Node scripts, so for a long time running
 * them meant knowing all fifteen names or writing a shell loop — and linux-lab, next door,
 * has had `npm test` all along. This is that, and it finds the suites rather than listing
 * them, so a new one is picked up the moment it exists.
 *
 * The tool gates run too, because several of them check that a generated file is still in
 * step with the data it was generated from, and a stale manifest is exactly the kind of fault
 * that passes every suite and then quietly miscounts in the browser.
 *
 * One suite has a dependency: tests/glosstest.js checks the per-word dictionary, which needs
 * `npm install` in tools/. Rather than failing for someone who has not run that, it is
 * reported as skipped with the command to enable it — a skipped check that says so is honest;
 * a failing one for a missing optional dependency just teaches people to ignore red.
 *
 *   node tools/run-tests.js            run everything
 *   node tools/run-tests.js --quiet    only the summary and any failures
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const quiet = process.argv.includes("--quiet");
const hasDict = fs.existsSync(path.join(root, "tools", "node_modules", "whitakers-words"));

/* Suites, discovered. Slowest-first would finish sooner on a failure, but alphabetical means
   the output reads the same every time, which matters more when you are comparing two runs. */
const suites = fs.readdirSync(path.join(root, "tests"))
  .filter((f) => f.endsWith(".js")).sort()
  .map((f) => ({ name: f.replace(/\.js$/, ""), cmd: ["node", path.join("tests", f)],
    needsDict: f === "glosstest.js" }));

/* The gates that are not suites: two generated manifests, the dictionary, the spec linter and
   the content audit. The audit only reports, so its findings never fail a run. */
const gates = [
  { name: "books manifest", cmd: ["node", "tools/build-books-index.js", "--check"] },
  { name: "content manifest", cmd: ["node", "tools/build-content-index.js", "--check"] },
  { name: "dictionary", cmd: ["node", "tools/build-gloss.mjs", "--check"], needsDict: true },
  { name: "alternatives", cmd: ["node", "tools/build-alts.mjs", "--check"], needsDict: true },
  { name: "word list", cmd: ["node", "tools/build-vocab.mjs", "--check"], needsDict: true },
  { name: "word forms", cmd: ["node", "tools/build-forms.mjs", "--check"], needsDict: true },   // two or three minutes
  { name: "puzzles", cmd: ["node", "tools/build-games.mjs", "--check"], needsDict: true },
  { name: "spec linter", cmd: ["node", "tools/lint-specs.js"] },
  { name: "content audit", cmd: ["node", "tools/audit.js"], reportOnly: true },
];

let failed = 0, skipped = 0, ran = 0;
const lines = [];

function run(job) {
  if (job.needsDict && !hasDict) {
    skipped++;
    lines.push(`  ${job.name.padEnd(18)} skipped — needs \`npm install\` in tools/`);
    return;
  }
  const r = spawnSync(job.cmd[0], job.cmd.slice(1), { cwd: root, encoding: "utf8" });
  ran++;
  const out = ((r.stdout || "") + (r.stderr || "")).trim();
  const last = out.split("\n").filter(Boolean).pop() || "";
  if (r.status === 0 || job.reportOnly) {
    lines.push(`  ${job.name.padEnd(18)} ${job.reportOnly ? last : "ok"}`);
  } else {
    failed++;
    lines.push(`  ${job.name.padEnd(18)} FAILED`);
    /* The whole output of a failure, indented. Trimming it to a line is how a real failure
       gets mistaken for a flaky one. */
    for (const l of out.split("\n")) lines.push("      " + l);
  }
}

if (!quiet) console.log("suites");
const suiteStart = lines.length;
suites.forEach(run);
if (!quiet) { console.log(lines.slice(suiteStart).join("\n")); console.log("\ngates"); }
const gateStart = lines.length;
gates.forEach(run);
if (!quiet) console.log(lines.slice(gateStart).join("\n"));

if (quiet && failed) console.log(lines.filter((l) => /FAILED|^ {6}/.test(l)).join("\n"));

const parts = [`${ran} checks run`];
if (skipped) parts.push(`${skipped} skipped`);
parts.push(failed ? `${failed} FAILED` : "all green");
console.log(`\n${parts.join(", ")}`);
if (skipped && !failed) console.log("(run `npm install --prefix tools` to include the dictionary checks)");
process.exit(failed ? 1 : 0);

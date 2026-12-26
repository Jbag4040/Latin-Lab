/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/*
 * Rewrite one chunk's spec safely: node tools/setspec.js <<'JSON'
 * [{"la":"Obstipui,","spec":"new|spec"}, ...]
 * Matches on the Latin chunk (which must occur exactly once across js/data), so a spec
 * string shared by other chunks is never touched by accident.
 */
const fs = require("fs"), path = require("path");
const dataDir = path.join(__dirname, "..", "js", "data");
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".js"));
const input = JSON.parse(fs.readFileSync(0, "utf8"));
let ok = 0;
for (const { la, spec } of input) {
  const needle = '["' + la + '", "';
  const hits = [];
  for (const f of files) {
    const text = fs.readFileSync(path.join(dataDir, f), "utf8");
    let i = -1;
    while ((i = text.indexOf(needle, i + 1)) >= 0) hits.push({ f, i });
  }
  if (hits.length !== 1) { console.error(`SKIP "${la}" — found ${hits.length} times`); continue; }
  const { f, i } = hits[0];
  const fp = path.join(dataDir, f);
  const text = fs.readFileSync(fp, "utf8");
  const start = i + needle.length;
  const end = text.indexOf('"', start);
  if (end < 0) { console.error(`SKIP "${la}" — unterminated spec`); continue; }
  fs.writeFileSync(fp, text.slice(0, start) + spec + text.slice(end));
  ok++;
}
console.log(`${ok}/${input.length} specs rewritten`);

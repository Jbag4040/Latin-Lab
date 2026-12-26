/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Delete whole passages by id: node tools/rm-passage.js id1 id2 ...  (paren-balanced, not regex) */
const fs = require("fs"), path = require("path");
const dataDir = path.join(__dirname, "..", "js", "data");
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".js"));
for (const id of process.argv.slice(2)) {
  let done = false;
  for (const f of files) {
    const fp = path.join(dataDir, f);
    let text = fs.readFileSync(fp, "utf8");
    const needle = 'P("' + id + '",';
    const at = text.indexOf(needle);
    if (at < 0) continue;
    // walk back to the start of the line (and over any comment line directly above)
    let start = text.lastIndexOf("\n", at) + 1;
    // balance parentheses from P(
    let i = text.indexOf("(", at), depth = 0, inStr = null;
    for (; i < text.length; i++) {
      const c = text[i];
      if (inStr) { if (c === "\\") i++; else if (c === inStr) inStr = null; continue; }
      if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
      if (c === "(") depth++;
      else if (c === ")") { depth--; if (!depth) break; }
    }
    let end = i + 1;
    if (text[end] === ",") end++;
    while (end < text.length && /[ \t\r\n]/.test(text[end])) end++;
    fs.writeFileSync(fp, text.slice(0, start) + text.slice(end));
    console.log(`removed ${id} from ${f}`);
    done = true;
    break;
  }
  if (!done) console.error(`NOT FOUND ${id}`);
}

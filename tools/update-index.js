/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Regenerates the <script> tags for js/data/*.js inside index.html (between the DATA markers).
// Run after adding or removing a data file:  node tools/update-index.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const files = fs.readdirSync(path.join(root, "js", "data")).filter((f) => f.endsWith(".js")).sort();
const tags = files.map((f) => `  <script src="js/data/${f}"></script>`).join("\n");
const file = path.join(root, "index.html");
let html = fs.readFileSync(file, "utf8");
html = html.replace(/  <script src="js\/data\/classics-v1\.js"><\/script>\n/, "");
if (!html.includes("<!--/DATA-->")) html = html.replace("<!--DATA-->", "<!--DATA-->\n<!--/DATA-->");
html = html.replace(/<!--DATA-->[\s\S]*?<!--\/DATA-->/, `<!--DATA-->\n${tags}\n  <!--/DATA-->`);
fs.writeFileSync(file, html);
console.log(`index.html lists ${files.length} data files`);

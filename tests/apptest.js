/* The installed app: what Android needs to offer it, and an offline copy with nothing missing.
 *   node tests/apptest.js          (--write refreshes the file list in sw.js) */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), read = (f) => fs.readFileSync(path.join(root, f), "utf8");
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.error("FAIL " + m); } };
const html = read("index.html"), app = read("js/app.js");
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(d + "/" + e.name) : [d + "/" + e.name]));
const named = new Set([...html.matchAll(/(?:src|href)="((?:js|css|img)\/[^"?]+)/g)].map((m) => m[1]));
const vendor = walk("js/vendor").filter((f) => f.endsWith(".js"));
const stamps = Object.fromEntries(vendor.flatMap((f) => [...read(f).matchAll(/from '\.\/([\w-]+\.js)(\?v=\d+)?'/g)].map((m) => [path.posix.join(path.posix.dirname(f), m[1]), m[2] || ""])));
const later = [...walk("js").filter((f) => f.endsWith(".js") && !f.startsWith("js/vendor/") && !named.has(f)).map((f) => f + "?"),
  ...vendor.map((f) => f + (stamps[f] || "")),
  ...walk("img").filter((f) => !f.startsWith("img/app/") && read("js/games-view.js").includes(`"${path.basename(f, ".svg")}"`)).map((f) => f + (((read("js/games-view.js").match(/\.svg(\?v=\d+)/) || [])[1]) || "")),
  "img/app/icon-192.png"];
const list = later.sort().map((f) => `  ${JSON.stringify(f)},`).join("\n"), sw = read("sw.js"), m = sw.match(/\/\*FILES\*\/\n([\s\S]*?)\/\*\/FILES\*\//);
if (process.argv.includes("--write")) { fs.writeFileSync(path.join(root, "sw.js"), sw.replace(m[0], () => `/*FILES*/\n${list}\n/*/FILES*/`)); console.log(`sw.js lists ${later.length} files`); process.exit(0); }
ok(m && m[1].trim() === list.trim(), "sw.js lists every file the app fetches later (run node tests/apptest.js --write)");
for (const f of [...named, ...later]) ok(fs.existsSync(path.join(root, f.split("?")[0])), f + " exists");
const vs = new Set([...html.matchAll(/\?v=(\d+)/g)].map((x) => x[1])); ok(vs.size === 1, "index.html uses one version number");
ok(/VERSION \? `\$\{src\}\?\$\{VERSION\}`/.test(app), "files fetched later carry the version");

const man = JSON.parse(read("manifest.webmanifest"));
ok(html.includes('rel="manifest"') && man.name && man.start_url === "./" && man.scope === "./" && man.display === "standalone", "the manifest is complete");
const size = (f) => { const b = fs.readFileSync(path.join(root, f)); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; };
for (const i of [...man.icons, ...man.screenshots]) ok(size(i.src) === i.sizes, `${i.src} is ${i.sizes}`);
for (const p of ["any", "maskable"]) for (const s of ["192x192", "512x512"]) ok(man.icons.some((i) => i.purpose === p && i.sizes === s), `${p} icon at ${s}`);
for (const s of man.shortcuts) ok(new RegExp(`"${s.url.slice(4)}"`).test(app), s.name + " shortcut goes somewhere");
console.log(`${n - bad} of ${n} app checks passed`); process.exit(bad ? 1 : 0);

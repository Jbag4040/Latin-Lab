/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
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
  "img/app/badge-192.png"];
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
/* ── what may run on somebody else's device ──
   The page's own policy, and the publishing workflow, are the two things standing between a bad
   package or a tampered server and every learner's phone. Loosening either should be a decision. */
const policy = Object.fromEntries((html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || ["", ""])[1].split(";").map((d) => { const [k, ...v] = d.trim().split(/\s+/); return [k, v]; }));
ok((policy["script-src"] || []).join(" ") === "'self' 'wasm-unsafe-eval'", "scripts come from this site only");
ok((policy["default-src"] || []).join() === "'none'" && (policy["object-src"] || []).join() === "'none'" && (policy["base-uri"] || []).join() === "'none'", "everything not named is refused");
ok(html.indexOf("Content-Security-Policy") < html.indexOf("<link") && !/<script(?![^>]*\bsrc="js\/)[^>]*>/.test(html) && !/\son\w+="/.test(html), "the policy comes first, and there is no inline script");
const ours = walk("js").filter((f) => f.endsWith(".js") && !f.startsWith("js/vendor/transformers/"));
for (const f of ours) ok(!/\beval\(|new Function|document\.write|insertAdjacentHTML|outerHTML|srcdoc/.test(read(f)), f + " builds no code or markup out of text");
ok(ours.filter((f) => /innerHTML/.test(read(f))).join() === "js/art.js,js/icons.js", "only the two files of fixed drawings use innerHTML");
const sum = require("crypto").createHash("sha384").update(fs.readFileSync(path.join(root, "js/vendor/transformers/transformers.min.js"))).digest("base64");
ok(sum === "1ADlDqSOVQN+xbi6802sdzjukvR/CFMYsTmIFcJaOFxvgS2m9qTq+czAgXaIbnKc", "the speech library is the published file, unaltered");
const flow = read(".github/workflows/pages.yml").replace(/\r/g, ""), testJob = flow.slice(flow.indexOf("  test:"), flow.indexOf("  build:"));
ok(/\npermissions:\n  contents: read\n\n/.test(flow) && !/write/.test(testJob) && /npm ci [^\n]*--ignore-scripts/.test(testJob), "the job that installs packages cannot publish");
ok(/sed -i -E "s\/\\\?v=/.test(flow), "every publish gets its own version, so the app always updates");
console.log(`${n - bad} of ${n} app checks passed`); process.exit(bad ? 1 : 0);

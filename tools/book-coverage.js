/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks that a book's pages reproduce the source chapters with nothing dropped.
 *
 * selftest proves every page's Latin is graded correctly and verify-latin.py proves each
 * sentence exists in Perseus. Neither notices a clause quietly left out between two
 * paragraphs, which is the easiest mistake to make when cutting a chapter into pages and
 * the hardest to see by eye.
 *
 * This strips everything but letters (case, macrons, u/v, i/j, punctuation) and compares
 * the whole run of a book's Latin against the whole run of the source chapters.
 *
 *   node tests/selftest.js --dump
 *   python3 tools/extract-apuleius.py 3
 *   node tools/book-coverage.js ga-3 3 1 5      # id prefix, book number, first ch, last ch
 */
"use strict";

const fs = require("fs");
const path = require("path");

const [prefix, bookNo, from, to] = process.argv.slice(2);
if (!prefix || !bookNo) {
  console.error("usage: node tools/book-coverage.js <id-prefix> <book> [firstCh] [lastCh]");
  process.exit(2);
}

const HERE = path.dirname(path.dirname(require.resolve("./book-coverage.js")));
const dumpPath = path.join(HERE, "tools", "latin-dump.json");
const srcPath = path.join(HERE, "tools", `apuleius-book${bookNo}.json`);

for (const [p, how] of [[dumpPath, "node tests/selftest.js --dump"],
                        [srcPath, `python3 tools/extract-apuleius.py ${bookNo}`]]) {
  if (!fs.existsSync(p)) { console.error(`missing ${path.basename(p)} — run: ${how}`); process.exit(2); }
}

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/j/g, "i").replace(/v/g, "u").replace(/[^a-z]/g, "");

/* Corrections we print in place of a corrupt Perseus reading. Each is also listed in
   tools/verify-skip.txt with its reason; they are applied to the source side here so the
   comparison is about coverage, not about those known divergences. */
const FIXES = [
  ["qua maximi; patebat", "qua maxime patebat"],   /* ga-1-p29.1 */
  ["prater", "praeter"],                            /* ga-1-p48.2 */
  ["Milo I risu", "Milo risu"],                     /* ga-2-p26.2 */
  ["mercedi I destinaverat", "mercedi destinaverat"], /* ga-2-p31.2 */
  ["Neci mora", "Nec mora"],                        /* ga-2-p36.1 */
  ["Nee tamen", "Nec tamen"],                       /* ga-2-p47.1 */
  ["nee cunctatus", "nec cunctatus"],               /* ga-2-p70.1 */
  ["punieantibus", "punicantibus"],                 /* ga-3-p1.1 */
  ["latronse", "latrones"],                        /* ga-3-p15.2 */
  ["neci unquam", "nec unquam"],                    /* ga-3-p27.1 */
  ["obtulit a nam", "obtulit nam"],                 /* ga-3-p27.2 */
  ["refero a Tibi", "refero Tibi"],                 /* ga-3-p28.1 */
  ["cernerent", "cernerem"],                        /* ga-3-p41.2 */
  ["ilia corpora", "illa corpora"],                 /* ga-3-p45.1 */
  ["neci istud", "nec istud"],                       /* ga-3-p60.2 */
  ["mei considera", "mei considero"],                /* ga-3-p64.1 */
];

const dump = JSON.parse(fs.readFileSync(dumpPath, "utf8"));
const chapters = JSON.parse(fs.readFileSync(srcPath, "utf8"));

const rows = dump.filter((r) => r.pid && r.pid.startsWith(prefix + "-"));
if (!rows.length) { console.error(`no paragraphs found with pid starting "${prefix}-"`); process.exit(1); }

const lo = from ? Number(from) : 1;
const hi = to ? Number(to) : chapters[chapters.length - 1].ch;
const wanted = chapters.filter((c) => c.ch >= lo && c.ch <= hi);

let source = wanted.map((c) => c.text).join(" ");
for (const [bad, good] of FIXES) source = source.split(bad).join(good);

const ours = norm(rows.map((r) => r.latin).join(" "));
const theirs = norm(source);

console.log(`${rows.length} paragraphs against ${wanted.length} chapters (${lo}\u2013${hi})`);
console.log(`  ours   ${ours.length} letters`);
console.log(`  source ${theirs.length} letters`);

if (ours === theirs) { console.log("Exact match \u2014 nothing dropped, nothing added."); process.exit(0); }

let i = 0;
while (i < Math.min(ours.length, theirs.length) && ours[i] === theirs[i]) i++;
console.log(`\nDiverges at letter ${i}:`);
console.log(`  ours   \u2026${ours.slice(Math.max(0, i - 60), i)}[HERE]${ours.slice(i, i + 80)}\u2026`);
console.log(`  source \u2026${theirs.slice(Math.max(0, i - 60), i)}[HERE]${theirs.slice(i, i + 80)}\u2026`);
process.exit(1);

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the generated books manifest (js/data/books-index.js).
 *
 * The books are no longer in the eager load: the browser gets this manifest, and the 302 KB of
 * page data arrives only when a book route asks for it. That makes the manifest a second,
 * smaller copy of facts the data files already hold — page ids, how many composing units each
 * page has, which file to fetch — and a second copy is a thing that can drift.
 *
 * Drift here is quiet and nasty. If a page id is wrong the shelf scores a page that does not
 * exist. If a sentence count is wrong the review queue counts work nobody can reach, so a badge
 * says 3 due and the run finds nothing. Neither would throw. So every id and every count is
 * checked against the real passages, and `tools/build-books-index.js --check` runs in CI to
 * catch the simpler failure of forgetting to regenerate at all.
 *
 * Run with: node tests/booksindextest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const Engine = require(path.join(root, "js", "engine.js"));
const dataDir = path.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) require(path.join(dataDir, f));

let problems = 0, checks = 0;
const fail = (m) => { console.log("FAIL " + m); problems++; };
const ok = (c, m) => { checks++; if (!c) fail(m); };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

const index = globalThis.LL.bookIndex || [];
const passages = globalThis.LL.passages.map(Engine.expandPassage);
const bookPages = passages.filter((p) => p.book);

/* ───────── the manifest covers every book, and only real ones ───────── */
{
  const realBooks = [...new Set(bookPages.map((p) => p.book))].sort();
  const listed = index.map((b) => b.id).sort();
  eq(listed.join(" "), realBooks.join(" "), "the manifest lists exactly the books that exist");
  ok(index.length === 3, `all three books are listed (saw ${index.length})`);

  /* Registered once, not twice. The manifest and the data files both know about a book, and an
     earlier version of this listed each of them on the shelf twice. */
  const ids = globalThis.LL.books.map((b) => b.id);
  eq(ids.length, new Set(ids).size, "no book is registered twice");
}

/* ───────── every page id and count matches the real data ───────── */
{
  let pages = 0, units = 0;
  for (const b of index) {
    const real = bookPages.filter((p) => p.book === b.id).sort((x, y) => x.page - y.page);
    checks++;
    if ((b.pages || []).length !== real.length) {
      fail(`${b.id}: manifest has ${(b.pages || []).length} pages, the data has ${real.length}`);
      continue;
    }
    b.pages.forEach(([pid, n], i) => {
      pages++; units += n;
      checks += 2;
      if (pid !== real[i].id) fail(`${b.id} page ${i + 1}: manifest says ${pid}, the data says ${real[i].id}`);
      if (n !== real[i].sentences.length) {
        fail(`${b.id} ${pid}: manifest says ${n} units, the page has ${real[i].sentences.length}`);
      }
    });
  }
  eq(pages, 206, "all 206 pages are in the manifest");
  eq(units, 412, "and all 412 composing units are accounted for");
}

/* ───────── the sentence ids the manifest implies are the real ones ─────────
   This is what lets the review queue count a chunk in a book that is not loaded: ids are
   `<page id>.<n>`. If that ever stopped being true the queue would count nothing and the
   failure would look like the user's work disappearing. */
{
  const realIds = new Set();
  for (const p of bookPages) for (const s of p.sentences) realIds.add(s.id);

  const implied = new Set();
  for (const b of index) for (const [pid, n] of b.pages) for (let i = 1; i <= n; i++) implied.add(`${pid}.${i}`);

  eq(implied.size, realIds.size, "the manifest implies as many sentence ids as there are");
  const missing = [...realIds].filter((id) => !implied.has(id));
  const extra = [...implied].filter((id) => !realIds.has(id));
  eq(missing.length, 0, `every real book sentence is implied by the manifest${missing.length ? " — missing " + missing.slice(0, 3).join(", ") : ""}`);
  eq(extra.length, 0, `and the manifest implies no sentence that does not exist${extra.length ? " — e.g. " + extra.slice(0, 3).join(", ") : ""}`);
}

/* ───────── what the shelf needs before a book is fetched ───────── */
{
  for (const b of index) {
    checks += 4;
    if (!b.src) fail(`${b.id}: no src, so the loader has nothing to fetch`);
    else if (!fs.existsSync(path.join(root, b.src))) fail(`${b.id}: src ${b.src} does not exist`);
    if (!b.title) fail(`${b.id}: no title, so the shelf cannot name it`);
    if (!b.author) fail(`${b.id}: no author`);
    if (!b.blurb) fail(`${b.id}: no blurb`);
  }
  /* The eager load must not quietly grow the books back. */
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const b of index) {
    checks++;
    if (html.includes(b.src)) fail(`${b.id}: ${b.src} is in index.html, so it is not deferred at all`);
  }
  checks++;
  if (!html.includes("js/data/books-index.js")) fail("index.html does not load the manifest");
}

/* ───────── and the manifest is actually up to date ───────── */
{
  checks++;
  try {
    execFileSync("node", [path.join(root, "tools", "build-books-index.js"), "--check"], { stdio: "pipe" });
  } catch (e) {
    fail("books-index.js is out of date — run `node tools/build-books-index.js`");
  }
}

console.log(problems ? `books index: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);

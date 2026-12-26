/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for reading mode (js/read.js).
 *
 * The thing that must not break here is the text itself. Reading mode rebuilds each page out
 * of its graded chunks, so if that rebuilding ever drops, duplicates or reorders a word, a
 * reader is shown an Apuleius that Apuleius did not write — and unlike a grading bug, nothing
 * would fail and nobody would necessarily notice. So the whole corpus is checked word for
 * word against the text the rest of the lab prints, not a sample of it.
 *
 * Run with: node tests/readtest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
require(path.join(root, "js", "ll.js"));
require(path.join(root, "js", "grammar.js"));
const Engine = require(path.join(root, "js", "engine.js"));
require(path.join(root, "js", "read.js"));
const R = globalThis.LRead;
const dataDir = path.join(root, "js", "data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) require(path.join(dataDir, f));

let problems = 0, checks = 0;
const fail = (m) => { console.log("FAIL " + m); problems++; };
const ok = (c, m) => { checks++; if (!c) fail(m); };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

const passages = globalThis.LL.passages.map(Engine.expandPassage);
const books = passages.filter((p) => p.book);

/* ─────────────────────────────────────────────────────────────────────────────────
 * The text survives the round trip — every paragraph of every book.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  let paragraphs = 0, wordsSeen = 0;
  for (const p of books) {
    for (const s of p.sentences) {
      paragraphs++;
      checks++;
      const rebuilt = R.text(s);
      if (rebuilt !== Engine.latinOf(s)) {
        fail(`${s.id}: reading mode rebuilds different text than the lab prints`);
        continue;
      }
      /* Every word must belong to exactly one chunk, and the chunks must be walked in
         order — a word attributed to the wrong clause glosses to the wrong thing. */
      const ws = R.words(s);
      wordsSeen += ws.length;
      let last = -1, bad = false;
      for (const x of ws) {
        if (x.pi < last) bad = true;
        last = Math.max(last, x.pi);
      }
      if (bad) fail(`${s.id}: words are not in chunk order`);
      if (ws.filter((x) => x.firstOfChunk).length !== s.parts.length) {
        fail(`${s.id}: every chunk should start exactly one word`);
      }
    }
  }
  ok(paragraphs === 412, `all 412 book paragraphs were checked (saw ${paragraphs})`);
  ok(wordsSeen > 12000, `and all ~12,910 running words (saw ${wordsSeen})`);
  /* If the books ever move out of eager load this test would silently check nothing. */
  ok(books.length > 200, `the books are loaded (saw ${books.length} pages)`);
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * Every word a reader can tap has something to show. A tap that opens an empty panel
 * is worse than a word that is not tappable.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  let glosses = 0, noSense = 0, noLabel = 0;
  for (const p of books) {
    for (const s of p.sentences) {
      for (let pi = 0; pi < s.parts.length; pi++) {
        const g = R.gloss(s, pi);
        glosses++;
        if (!g) { fail(`${s.id} chunk ${pi}: no gloss at all`); continue; }
        if (!g.senses.length) noSense++;
        if (!g.label) noLabel++;
        if (!g.words) fail(`${s.id} chunk ${pi}: a chunk with no words`);
      }
    }
  }
  checks += 3;
  eq(noSense, 0, "every book chunk has at least one English sense to show");
  eq(noLabel, 0, "every book chunk has a grammar label");
  ok(glosses === 2351, `every one of the 2,351 book chunks was glossed (saw ${glosses})`);
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * The shape of a gloss, on a chunk whose data is known.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  const page = passages.find((p) => p.id === "ga-1-p4");
  ok(!!page, "the sample page is still in the corpus");
  if (page) {
    const s = page.sentences[0];
    const g = R.gloss(s, 3);                       // "ore in latus detorto"
    eq(g.la, "ore in latus detorto", "the gloss names its own chunk");
    eq(g.label, "ablative absolute", "and the grammatical label");
    eq(g.cat, "syntax", "and the category");
    eq(g.words, 4, "and how many words it covers");
    eq(g.senses.length, 3, "the senses are split apart rather than printed with their joiners");
    eq(g.senses[0][0], "mouth", "first sense, first alternative");
    eq(g.senses[0][1], "muzzle", "first sense, second alternative");
    ok(/Ablative absolute/.test(g.why), "the grammar note comes through");
    ok(!/[+/]/.test(g.senses.join(" ")), "no joiner punctuation leaks into a sense");

    /* This is the case that rules out word-level glossing from this data: four Latin words,
       three senses. Lining them up positionally would gloss `in` as "twist / turn". */
    ok(g.words > g.senses.length, "a chunk can have more words than senses, so senses are not per-word");

    const ws = R.words(s);
    eq(ws[0].w, "Ac", "the first word of the paragraph");
    eq(ws[0].pi, 0, "belongs to the first chunk");
    ok(ws[0].firstOfChunk, "and starts it");
    eq(ws[1].w, "dum", "punctuation stays attached to its own word, so `dum` is bare");
    eq(ws[2].w, "is,", "and `is,` keeps its comma");
    eq(ws[2].pi, 0, "all three are the same chunk");
    ok(!ws[2].firstOfChunk, "but only the first word starts it");
    eq(ws[3].pi, 1, "the next word opens the next chunk");
  }
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * Moving through a book.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  const pages = books.filter((p) => p.book === "golden-ass").sort((a, b) => a.page - b.page);
  ok(pages.length === 58, `Book 1 has its 58 pages (saw ${pages.length})`);

  const first = R.neighbours(pages, pages[0].id);
  eq(first.i, 0, "the first page knows where it is");
  eq(first.prev, null, "and has nothing before it");
  eq(first.next.id, pages[1].id, "and the second page after it");

  const mid = R.neighbours(pages, pages[5].id);
  eq(mid.prev.id, pages[4].id, "a middle page looks back");
  eq(mid.next.id, pages[6].id, "and forward");
  eq(mid.total, pages.length, "and knows how long the book is");

  const last = R.neighbours(pages, pages[pages.length - 1].id);
  eq(last.next, null, "the last page has nothing after it");
  ok(last.prev !== null, "but something before it");

  const missing = R.neighbours(pages, "no-such-page");
  eq(missing.i, -1, "an unknown page is reported as unknown");
  eq(missing.prev, null, "rather than guessed at");
  eq(missing.next, null, "in either direction");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * Malformed input: this runs on whatever the data files hold, so it must not throw.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  eq(R.words({}).length, 0, "a sentence with no parts yields no words");
  eq(R.text({ parts: [] }), "", "and no text");
  eq(R.gloss({ parts: [] }, 0), null, "asking for a chunk that is not there gives nothing");
  eq(R.gloss({ parts: [{ la: "x" }] }, 9), null, "nor one past the end");
  const bare = R.gloss({ parts: [{ la: "quid" }] }, 0);
  eq(bare.senses.length, 0, "a chunk with no concept has no senses rather than an empty one");
  eq(bare.label, "", "and an empty label rather than undefined");
  eq(R.chunkCount({ parts: [1, 2, 3] }), 3, "chunk count");
  eq(R.chunkCount({}), 0, "of a sentence with no parts");
}

console.log(problems ? `read: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);

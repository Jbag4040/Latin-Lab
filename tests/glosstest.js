/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the per-word dictionary (js/data/gloss-book-*.js, tools/build-gloss.mjs).
 *
 * The dictionary is generated, so the interesting failures are not in its content — that comes
 * from Whitaker's Words and is as right as Whitaker is. They are in the joins: the key a word
 * is looked up by, the files being fetched at all, and the table still matching the text after
 * someone edits a page. A gloss that silently stops resolving looks exactly like a word the
 * dictionary never had, which is a thing that happens 2% of the time anyway, so nothing would
 * look wrong.
 *
 * Run with: node tests/glosstest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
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

const gloss = globalThis.LL.gloss || {};
const books = globalThis.LL.passages.map(Engine.expandPassage).filter((p) => p.book);

/* ───────── the files are there and loaded ───────── */
{
  const files = fs.readdirSync(dataDir).filter((f) => /^gloss-book-/.test(f));
  eq(files.length, 3, "one dictionary file per book");
  /* The books share most of their vocabulary, so the union of the three files is well under
     their sum: 6,119 distinct forms across the books, of which about 5,970 are glossed. */
  ok(Object.keys(gloss).length > 5500, `and together they hold the vocabulary (${Object.keys(gloss).length} forms)`);

  /* Each book's manifest entry must point at a file that exists, or reading mode fetches a
     404 and silently has no dictionary. */
  for (const b of globalThis.LL.bookIndex || []) {
    checks += 2;
    if (!b.gloss) { fail(`${b.id}: the manifest names no dictionary`); continue; }
    if (!fs.existsSync(path.join(root, b.gloss))) fail(`${b.id}: ${b.gloss} does not exist`);
  }

  /* And they must stay out of the eager load — they are 1.1 MB. */
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const f of files) {
    checks++;
    if (html.includes(f)) fail(`${f} is in index.html, so every visitor downloads it`);
  }
}

/* ───────── the lookup key matches the text as printed ─────────
   This is the join that matters. The table is built from normalised forms; the view looks up
   the word as Apuleius printed it, commas, capitals and all. If those two ever disagree the
   dictionary is there and never answers. */
{
  let looked = 0, found = 0;
  const missing = [];
  for (const p of books) {
    for (const s of p.sentences) {
      for (const x of R.words(s)) {
        looked++;
        if (R.word(x.w)) found++;
        else if (missing.length < 8) missing.push(x.w);
      }
    }
  }
  const pct = Math.round((100 * found) / looked);
  checks += 2;
  ok(looked > 12000, `every running word in the books was looked up (${looked})`);
  ok(pct >= 93, `and ${pct}% resolved through the key the view actually uses` + (pct < 93 ? ` — missing e.g. ${missing.join(", ")}` : ""));

  /* Punctuation and capitals must not defeat a lookup — that was the whole risk. */
  eq(R.wordKey("detorto,"), "detorto", "a trailing comma is stripped");
  eq(R.wordKey("Ac"), "ac", "a capital is folded");
  eq(R.wordKey("‘Immo"), "immo", "and an opening quote");
  ok(!!R.word("detorto,"), "so a word with its punctuation still resolves");
  ok(!!R.word("Ac"), "and a capitalised one");
}

/* ───────── every entry is usable ───────── */
{
  let entries = 0, noLemma = 0, noMeaning = 0, longMeaning = 0, badParse = 0;
  for (const form of Object.keys(gloss)) {
    for (const e of gloss[form]) {
      entries++;
      if (!e.l) noLemma++;
      if (!e.m) noMeaning++;
      if (e.m && e.m.length > 100) longMeaning++;
      if (!Array.isArray(e.p)) badParse++;
    }
  }
  checks += 4;
  eq(noLemma, 0, "every entry names a dictionary headword");
  eq(noMeaning, 0, "and gives a meaning — an entry with neither is a blank panel");
  eq(badParse, 0, "and carries a parse list, even an empty one");
  eq(longMeaning, 0, "no meaning runs past the length the panel is built for");
  ok(entries > Object.keys(gloss).length, "ambiguous forms carry more than one reading");
}

/* ───────── the readings are ordered and spelled out ───────── */
{
  /* The bug this caught: the morphology sub-object is under "verb" for V and "noun" for N but
     "vpar" for VPAR, so guessing the key from the part of speech left every verb and noun in
     the lab with an empty parse — which reads as missing data, not a wrong lookup. */
  const verb = R.word("praeterit");
  ok(verb && verb[0].p.length > 0, "a verb form has its parse spelled out, not left empty");
  ok(verb && /indicative/.test(verb[0].p[0]), "in words rather than Whitaker's codes");
  const noun = R.word("prata");
  ok(noun && noun[0].p.some((x) => /nominative|accusative/.test(x)), "and so does a noun");

  /* Latin is full of forms that read more than one way — about a third of the vocabulary in
     these books. All of them are kept rather than one being chosen for the reader. */
  const amb = R.word("accessi");
  ok(amb && amb.length > 1, "an ambiguous form keeps every reading rather than picking one");
  const many = Object.keys(gloss).filter((k) => gloss[k].length > 1).length;
  ok(many > 1500, `and that is the normal case, not an edge one (${many} forms read more than one way)`);
  ok(gloss[Object.keys(gloss).find((k) => gloss[k].length > 1)].length <= 3, "capped at three, past which it is a dictionary rather than a gloss");

  /* Enclitics and the like resolve through the analyser's addon paths. */
  const enc = R.word("mecum");
  ok(enc && enc[0].n, "an enclitic form is glossed and says what was stripped");
  ok(!!R.word("quendam"), "and so is a packon like quendam");
}

/* ───────── the dictionary matches the text it was built from ─────────
   Regenerating is a separate command from editing a page, so this is the check that catches
   the two drifting apart. */
{
  checks++;
  try {
    execFileSync("node", [path.join(root, "tools", "build-gloss.mjs"), "--check"], { stdio: "pipe" });
  } catch (e) {
    const why = fs.existsSync(path.join(root, "tools", "node_modules", "whitakers-words"))
      ? "the dictionary is out of date — run `node tools/build-gloss.mjs`"
      : "cannot check the dictionary: run `npm install` in tools/ first";
    fail(why);
  }
}

/* ───────── the view survives a missing dictionary ─────────
   A book whose dictionary fails to fetch must still read, with the clause glosses it always
   had. Nothing here may assume the table is present. */
{
  const saved = globalThis.LL.gloss;
  delete globalThis.LL.gloss;
  checks += 3;
  if (R.word("detorto") !== null) fail("with no dictionary loaded, a lookup must return null");
  if (R.haveDictionary() !== false) fail("and the view must be told there is none");
  const s = books[0].sentences[0];
  try { R.gloss(s, 0); } catch (e) { fail("the clause gloss must still work without a dictionary: " + e.message); }
  globalThis.LL.gloss = saved;
  checks++;
  ok(R.haveDictionary(), "and it comes back when the table is restored");
}

console.log(problems ? `gloss: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);

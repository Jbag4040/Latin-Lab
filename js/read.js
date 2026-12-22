/* ───────────────────────────────────────────────────────────────────────────────────
 * Reading mode: turning a book page back into prose you can read.
 *
 * Every page of the three books in this lab is stored the same way a practice passage is —
 * paragraphs cut into graded chunks, each chunk carrying an English sense, a grammar tag and
 * a note. That is the right shape for translating a page and the wrong shape for reading one.
 * Until now the only way through 412 paragraphs of Apuleius was to translate every one of
 * them for XP, which is a fine exercise and a poor way to read a novel.
 *
 * This file turns that data back into continuous Latin with the glosses still attached: each
 * word knows which chunk it came from, so tapping it can show what that clause means and what
 * it is doing grammatically. Nothing here is invented — every gloss is text an author already
 * wrote for the chunk — and nothing here is scored.
 *
 * On the grain of a gloss. The obvious wish is to gloss a single word: tap *horrenti* and be
 * told it is the ablative singular of *horrens*. The data cannot honestly support that. A
 * chunk's `concept` does decompose into groups — "and / now + while / as + he / the horse" —
 * and it is tempting to line those groups up with the Latin words, which for `Ac dum is` would
 * even be right. But the groups are written to match the ENGLISH model in English order, and
 * Latin word order is free: in `ore in latus detorto` three groups cover four words, and *in*
 * has none of its own. Lining them up positionally would produce glosses that are confidently
 * wrong, which is worse for a reader than a gloss that is honestly coarser. So a tap answers
 * for the whole chunk — on average five or six words, a clause — and says so.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  /* Chunks join with a single space to give the printed Latin; `tests/readtest.js` asserts
     that for all 412 paragraphs, so splitting on whitespace is lossless in both directions. */
  const WS = /\s+/;

  /**
   * Every word of a sentence, in order, tagged with the chunk it belongs to.
   * Punctuation stays attached to its word, as it is in the stored Latin, so the rendered
   * page reads exactly as the stored text does.
   *
   * → [{ w: "dum", pi: 0, firstOfChunk: false }]
   */
  function words(sentence) {
    const out = [];
    (sentence.parts || []).forEach((part, pi) => {
      const ws = String(part.la || "").trim().split(WS).filter(Boolean);
      ws.forEach((w, i) => out.push({ w, pi, firstOfChunk: i === 0 }));
    });
    return out;
  }

  /** The printed Latin of a sentence, rebuilt from its words — the inverse of the above. */
  const text = (sentence) => words(sentence).map((x) => x.w).join(" ");

  /**
   * What a tap shows. Everything comes from the chunk; nothing is derived or guessed.
   *
   * `concept` arrives as "mouth / muzzle + side / sideways + twist / turn": alternatives
   * within a sense are separated by " / ", and the senses a chunk needs are joined with
   * " + ". It is split back apart here so the view can lay the senses out as a list rather
   * than printing the punctuation at a reader.
   */
  function gloss(sentence, pi) {
    const part = (sentence.parts || [])[pi];
    if (!part) return null;
    const senses = String(part.concept || "").split(" + ")
      .map((g) => g.split(" / ").map((x) => x.trim()).filter(Boolean))
      .filter((g) => g.length);
    return {
      la: part.la,
      senses,                       // [["mouth","muzzle"], ["side","sideways"], …]
      label: part.hint || "",       // "ablative absolute", "present tense"
      why: part.why || "",          // the grammar note behind that label
      cat: part.cat || "",          // verb | case | syntax | vocab
      words: words(sentence).filter((x) => x.pi === pi).length,
      ungraded: !!part.ungraded,
    };
  }

  /** How many chunks a sentence has, for "clause 3 of 7" style positioning. */
  const chunkCount = (sentence) => (sentence.parts || []).length;

  /**
   * Pages of a book in reading order, with the neighbours a reader needs to keep going.
   * `pages` is whatever the app already holds for the book, so this makes no assumption
   * about how they are stored or sorted beyond what it is given.
   */
  function neighbours(pages, id) {
    const i = pages.findIndex((p) => p.id === id);
    if (i < 0) return { i: -1, prev: null, next: null, total: pages.length };
    return { i, prev: i > 0 ? pages[i - 1] : null, next: i < pages.length - 1 ? pages[i + 1] : null, total: pages.length };
  }

  global.LRead = { words, text, gloss, chunkCount, neighbours };
})(typeof window !== "undefined" ? window : globalThis);

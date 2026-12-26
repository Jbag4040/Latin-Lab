/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* ───────────────────────────────────────────────────────────────────────────────────
 * Lining up what you wrote against what the author wrote.
 *
 * Composing into Latin, the lab marks a chunk at a time: did this clause contain the right
 * words in the right forms. That is the right grain for scoring and the wrong grain for the
 * question you actually have afterwards, which is "so what did I put that he didn't". A chunk
 * marked wrong tells you a clause missed; it does not tell you that you wrote *dominum* where
 * he wrote *domino*, or that you left out *quidem* altogether.
 *
 * This aligns the two word by word so the answer can be seen rather than inferred.
 *
 * Two decisions worth stating.
 *
 * It aligns on the engine's own folded key, not on the letters. Latin manuscripts and editions
 * disagree about u/v and i/j, and `js/engine.js` already decided those are not errors — the
 * grader folds them before matching. A diff that showed *uirum* against *virum* as a mistake
 * would be contradicting the mark the learner just got, which is worse than showing nothing.
 * What it does not fold is endings, because an ending is the whole subject.
 *
 * It reports whole words, never characters. A character diff of *dominum* against *domino*
 * marks "um" and "o" and reads as a typo; the learner's actual mistake was a case, which is a
 * fact about the word. Showing the words side by side says that; showing the letters hides it.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  /* Longest common subsequence over two token lists, by length. The inputs here are one
     sentence against one sentence — tens of words, not thousands — so the straightforward
     table is the right call: it is exact, it is obvious, and at this size it is instant. */
  function lcs(a, b) {
    const n = a.length, m = b.length;
    const T = [];
    for (let i = 0; i <= n; i++) T.push(new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
      }
    }
    return T;
  }

  /**
   * Walk the table into a list of operations.
   *
   *   { op: "same",    mine, theirs }   the same word in both
   *   { op: "changed", mine, theirs }   a word where a word should be, but not that word
   *   { op: "extra",   mine }           a word you wrote that is not in the model
   *   { op: "missing",        theirs }  a word in the model that you did not write
   *
   * `changed` is not something LCS produces — it comes out as an extra next to a missing.
   * They are paired up afterwards because that is what the mistake usually is: one word in the
   * right place in the wrong form. Left unpaired, the commonest error in the lab would read as
   * two unrelated faults, and the two words it is actually about would be in different lists.
   */
  function align(mineTokens, theirsTokens, mineWords, theirsWords) {
    const T = lcs(mineTokens, theirsTokens);
    const out = [];
    let i = 0, j = 0;
    while (i < mineTokens.length && j < theirsTokens.length) {
      if (mineTokens[i] === theirsTokens[j]) {
        out.push({ op: "same", mine: mineWords[i], theirs: theirsWords[j] });
        i++; j++;
      } else if (T[i + 1][j] >= T[i][j + 1]) {
        out.push({ op: "extra", mine: mineWords[i] });
        i++;
      } else {
        out.push({ op: "missing", theirs: theirsWords[j] });
        j++;
      }
    }
    while (i < mineTokens.length) out.push({ op: "extra", mine: mineWords[i++] });
    while (j < theirsTokens.length) out.push({ op: "missing", theirs: theirsWords[j++] });
    return pair(out);
  }

  /* An extra immediately beside a missing is one word in the wrong form far more often than
     it is two separate faults. Only adjacent runs are paired, and only one for one: pairing
     across a gap would start inventing relationships between words that have none. */
  function pair(ops) {
    const out = [];
    for (let k = 0; k < ops.length; k++) {
      const a = ops[k], b = ops[k + 1];
      if (a && b && ((a.op === "extra" && b.op === "missing") || (a.op === "missing" && b.op === "extra"))) {
        const mine = a.op === "extra" ? a.mine : b.mine;
        const theirs = a.op === "missing" ? a.theirs : b.theirs;
        out.push({ op: "changed", mine, theirs });
        k++;
      } else out.push(a);
    }
    return out;
  }

  /**
   * Compare a learner's Latin with the author's.
   * `tokenise` is handed in rather than imported so this file stays pure and the folding
   * stays in one place — js/engine.js, which is also what did the marking.
   */
  function compare(mine, theirs, tokenise) {
    const words = (s) => String(s || "").trim().split(/\s+/).filter(Boolean);
    const mw = words(mine), tw = words(theirs);
    /* Tokenising a word at a time keeps each token lined up with the word it came from. The
       engine splits an enclitic into two tokens (`-que`), so a word can yield more than one;
       the first is used for the alignment and the whole word is what gets shown. */
    const key = (w) => { const t = tokenise(w); return t.length ? t.join("-") : w.toLowerCase(); };
    const ops = align(mw.map(key), tw.map(key), mw, tw);

    let same = 0, changed = 0, extra = 0, missing = 0;
    for (const o of ops) {
      if (o.op === "same") same++;
      else if (o.op === "changed") changed++;
      else if (o.op === "extra") extra++;
      else missing++;
    }
    return { ops, same, changed, extra, missing, words: mw.length, theirWords: tw.length,
      exact: changed === 0 && extra === 0 && missing === 0 };
  }

  global.LDiff = { compare, align, lcs, pair };
})(typeof window !== "undefined" ? window : globalThis);

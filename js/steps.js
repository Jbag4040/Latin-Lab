/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* ───────────────────────────────────────────────────────────────────────────────────
 * The first three practice steps: what to take out of a sentence, and how to mark what goes
 * back in. No DOM; js/steps-view.js draws it.
 *
 *   1  Choose   the sentence with up to four words out, each to be picked from forms of itself
 *   2  Gaps     the same words, to be typed from the dictionary form
 *   3  Clause   half the clauses out, to be written from their English
 *
 * Steps 1 and 2 take out the same words, so that the second asks for what the first showed.
 * That is the point of a step: a little less help with the same thing.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";
  const MAX = 4;

  /* Verbs and case endings before indeclinable odds and ends, one word to a clause until every
     clause has given one, and only words the Choose step can offer real alternatives for. */
  function pick(s, rows) {
    const graded = s.parts.filter((x) => !x.ungraded).length;
    const want = Math.min(MAX, Math.max(1, Math.ceil(graded * 0.7)));
    const weight = (r) => { const c = s.parts[r[0]].cat; return (c === "verb" ? 3 : c === "syntax" ? 2.5 : c === "case" ? 2 : 1) + Math.min(r[2].length, 9) / 20; };
    const pool = (rows || []).filter((r) => r[4].length >= 2 && s.parts[r[0]]).sort((a, b) => weight(b) - weight(a) || a[0] - b[0] || a[1] - b[1]);
    const out = [], used = new Set();
    for (const r of pool) if (out.length < want && !used.has(r[0])) { out.push(r); used.add(r[0]); }
    for (const r of pool) if (out.length < want && !out.includes(r)) out.push(r);
    return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }

  /** The sentence as words, with the chosen ones marked: [{ text } | { gap, pre, post, row }]. */
  function layout(s, chosen) {
    const out = [];
    s.parts.forEach((part, pi) => part.la.split(/\s+/).forEach((w, wi) => {
      const gap = chosen.findIndex((r) => r[0] === pi && r[1] === wi);
      if (gap < 0) { out.push({ text: w, pi }); return; }
      const row = chosen[gap], at = w.toLowerCase().indexOf(row[2].toLowerCase());
      out.push({ gap, pi, row, pre: w.slice(0, at), post: w.slice(at + row[2].length) });
    }));
    return out;
  }

  /* The right form among the wrong ones, in an order that depends on the sentence and not on
     the moment, so that redrawing the page does not move the buttons. */
  function options(row, seed) {
    const all = [[row[2], null], ...row[4]];
    let x = 7;
    for (const c of seed + row[2]) x = (x * 31 + c.charCodeAt(0)) % 9973;
    return all.map((o, i) => [((x + 17) * (i + 3) * 7919) % 9973, o]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  }

  /** Which clauses to take out: every other one, from whichever start removes more Latin. */
  function clauses(s) {
    const g = s.parts.map((x, i) => (x.ungraded ? -1 : i)).filter((i) => i >= 0);
    if (g.length < 2) return [];
    const size = (l) => l.reduce((n, i) => n + s.parts[i].la.length, 0);
    const a = g.filter((_, k) => k % 2 === 0), b = g.filter((_, k) => k % 2 === 1);
    return size(b) > size(a) ? b : a;
  }

  /** Can this sentence be practised at this step at all? */
  const available = (s, step, rows) => (step === 3 ? clauses(s).length > 0 : pick(s, rows).length > 0);

  const pctOf = (right, total) => (total ? Math.round((100 * right) / total) : 0);

  /* ───────── marking ─────────
     Each returns [{ ok, mine, right, note }] in order. */
  function markChoices(chosen, picks) {
    return chosen.map((r, i) => {
      const mine = picks[i], bad = r[4].find((x) => x[0] === mine);
      return { ok: mine === r[2], mine, right: r[2], note: bad ? bad[1] : "" };
    });
  }
  function markGaps(E, s, chosen, typed) {
    return chosen.map((r, i) => {
      const toks = E.laTokens(typed[i] || ""), part = s.parts[r[0]];
      const res = toks.length ? E.evalPartLatin({ la: r[2], cat: part.cat, why: "" }, toks.slice(0, 2), null) : { status: "miss" };
      const known = r[4].find((x) => E.laTokens(x[0])[0] === toks[0]);
      return { ok: res.status === "ok" && toks.length <= 2, mine: (typed[i] || "").trim(), right: r[2],
        note: known ? known[1] : "", kind: /wrong form/.test(res.msg || "") ? "form" : /spelling/.test(res.msg || "") ? "spelling" : "" };
    });
  }
  function markClauses(E, s, out, typed, alts) {
    return out.map((pi, i) => {
      const part = s.parts[pi], res = E.evalPartLatin(part, E.laTokens(typed[i] || ""), null, (alts || {})[`${s.id}:${pi}`]);
      return { ok: E.isRight(res), mine: (typed[i] || "").trim(), right: part.la, note: res.msg || "", swaps: res.swaps };
    });
  }

  global.LSteps = { MAX, pick, layout, options, clauses, available, pctOf, markChoices, markGaps, markClauses };
})(typeof window !== "undefined" ? window : globalThis);

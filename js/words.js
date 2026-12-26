/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* ───────────────────────────────────────────────────────────────────────────────────
 * Vocabulary review: what to ask, when, and how to mark it. No DOM.
 *
 * The words are never a list handed down from outside. They come from passages the learner has
 * already worked on, or from a word saved in reading mode, so every card can show the sentence
 * it was met in. js/data/vocab.js says which words a passage holds; it is loaded with the
 * Words page and is not needed to count what is due.
 *
 * A word is asked two ways. While it is young the Latin is shown and the meaning recalled, and
 * the learner says honestly whether it came. Once it has come back twice the sentence is shown
 * with a hole in it and the word has to be typed, in the right form, which is the skill the
 * rest of the lab is about and is marked by the same engine.
 *
 * The timetable is the review ladder's (js/review.js), with one difference: a word missed and
 * then got right in the same run comes back tomorrow, not in ten minutes. A run is short, and
 * a badge that refills while you are still on the page teaches you to ignore it.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";
  const LR = global.LR;

  const RUN = 12;          // cards in one run
  const NEW_A_DAY = 8;     // words met for the first time, per day
  const GAP_AT = 2;        // clean recalls before the sentence is shown with a hole in it

  /* "absolvo, absolvere, absolvi, absolutus V (3rd) TRANS" → the part a person would say, and
     the part of speech. The two together are the word's key, so that a word saved from the
     Golden Ass and the same word met in Caesar are one card. */
  /* Where the dictionary's own form is one no Roman used, or its gender is a slip. */
  const FIXED = {
    "audo, audere": "audeo, audere, ausus sum", "coepio, coepere, coepi, coeptus": "coepi, coepisse, coeptus",
    "necesseus, necessea, necesseum": "necesse", "spons, spontis (f.)": "sponte", "consensio, consensionis (m.)": "consensio, consensionis (f.)",
    "armum, armi (n.)": "arma, armorum (n. pl.)", "castrum, castri (n.)": "castra, castrorum (n. pl.)",
    "moene, moenis (n.)": "moenia, moenium (n. pl.)", "tenebra, tenebrae (f.)": "tenebrae, tenebrarum (f. pl.)",
    "divitia, divitiae (f.)": "divitiae, divitiarum (f. pl.)", "delicia, deliciae (f.)": "deliciae, deliciarum (f. pl.)",
    "inferia, inferiae (f.)": "inferiae, inferiarum (f. pl.)", "singulus, singula, singulum": "singuli, singulae, singula",
    "iuvenis, iuvene": "iuvenis, iuvenis (m.)",
  };
  function headword(l) {
    const m = String(l || "").match(/^(.*?)\s+(V|N|ADJ|ADV|NUM|PRON|PREP|CONJ|INTERJ|PACK)\b(.*)$/);
    if (!m) return { head: String(l || "").trim(), pos: "" };
    const gender = m[2] === "N" ? (m[3].match(/\b([MFNC])\b/) || [])[1] : "";
    const g = { M: " (m.)", F: " (f.)", N: " (n.)", C: " (m./f.)" }[gender] || "";
    /* Adjectives and adverbs come with their comparison spelled out, which nobody learns by. */
    let head = m[1].replace(/\s*,\s*-(?=,|$)/g, "").replace(/\(ii\)/g, "");
    if (m[2] === "ADJ") {
      head = head.replace(/^(\S+), (\S+?) -um,.*$/, (_, a, b) => `${a}, ${b}, ${b.replace(/a$/, "um")}`)
        .replace(/^(\S+), (\S+?)is -e,.*$/, "$1, $2is, $2e").replace(/,? \S+ior -or -us.*$/, "")
        .replace(/^(\S+), \1, /, "$1, ").replace(/^(\S+), \(gen\.\), (\S+)$/, "$1, $2 (gen.)");
    }
    /* The passages write consonantal i as i, so the cards do too. */
    head = head.replace(/\(i\)/g, "i").replace(/j/g, "i").replace(/J/g, "I");

    if (m[2] === "ADV") head = head.split(",")[0];
    head = head.replace(/,\s*$/, "").trim() + g;
    return { head: FIXED[head] || head, pos: m[2] };
  }
  const keyOf = (l) => { const h = headword(l); return h.head + "|" + h.pos; };

  /** Tidy a dictionary's meaning for a card: its first few senses, without its housekeeping. */
  const tidy = (m) => String(m || "").replace(/^\|+/, "").replace(/\[[^\]]*(\]|$);?/g, "").replace(/\(L\+S\)/g, "").replace(/\b[A-Z]:(?=\S)/g, "").replace(/_/g, " ").replace(/\s+/g, " ").replace(/\s*;\s*/g, "; ").replace(/\u2026$/, "").replace(/^[;,\s]+|[;,\s]+$/g, "").trim();

  const known = (rec) => !!rec && LR.isGraduated(rec);
  const counts = (vocab, now) => LR.counts(vocab, null, now);

  /** Words owed today, most overdue first. */
  const due = (vocab, now) => LR.dueChunks(vocab, null, now).map((r) => r.sid);

  /**
   * Words not yet met, from sentences already attempted, newest work first. `words` is
   * LL.vocab; `attempted` is a Map of sentence id → when, and `missed` a Set of
   * "<sentence id>:<chunk>" still on the review ladder: a word from a clause that went wrong
   * is the one worth having.
   */
  function fresh(vocab, words, attempted, missed) {
    const out = [];
    for (const key in words || {}) {
      if (vocab[key]) continue;
      let at = -1, bad = false;
      for (const [sid, pi] of words[key].c) {
        if (!attempted.has(sid)) continue;
        at = Math.max(at, attempted.get(sid));
        if (missed && missed.has(`${sid}:${pi}`)) bad = true;
      }
      if (at >= 0) out.push({ key, at, bad });
    }
    return out.sort((a, b) => b.bad - a.bad || b.at - a.at || (a.key < b.key ? -1 : 1)).map((x) => x.key);
  }

  /** One run: what is owed, then new words up to what is left of today's allowance. */
  function run(dueKeys, freshKeys, metToday) {
    const owed = dueKeys.slice(0, RUN);
    const room = Math.max(0, Math.min(RUN - owed.length, NEW_A_DAY - (metToday || 0)));
    return owed.concat(freshKeys.slice(0, room));
  }

  /** How this word is asked now. A hole needs a sentence the learner has already worked on. */
  const kind = (rec, ctx) => (rec && rec.reps >= GAP_AT && ctx ? "gap" : "recall");

  /* ───────── the hole in the sentence ─────────
     The word is found by its folded form. An enclitic stays on the page, since it is not part
     of the word being asked for. */
  function gap(text, form, tokenise) {
    const want = tokenise(form)[0];
    const ws = String(text).split(/\s+/);
    const i = ws.findIndex((w) => tokenise(w)[0] === want);
    if (i < 0) return null;
    const bare = ws[i].replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
    const enclitic = tokenise(ws[i]).length > 1 && /que$/i.test(bare) ? "que" : "";
    return {
      before: ws.slice(0, i).join(" "),
      open: (ws[i].match(/^[^\p{L}]+/u) || [""])[0],
      answer: enclitic ? bare.slice(0, -3) : bare,
      tail: enclitic + (ws[i].match(/[^\p{L}]+$/u) || [""])[0],
      after: ws.slice(i + 1).join(" "),
    };
  }

  /* ───────── recording ───────── */
  const DAY = LR.DAY;
  function record(vocab, key, now, extra) {
    if (!vocab[key]) vocab[key] = Object.assign(LR.blank(key, 0, now), extra || {});
    return vocab[key];
  }
  function answer(vocab, key, right, now) {
    const isNew = !vocab[key] || !vocab[key].last;
    const rec = record(vocab, key, now);
    if (!right) return LR.onMiss(rec, now);
    LR.onPass(rec, now);
    /* Known at first sight is some evidence already; asking again tomorrow would be a chore. */
    if (isNew) { rec.reps = 2; rec.due = now + LR.LADDER[2] * DAY; }
    else if (!rec.reps) rec.due = now + DAY;
    return rec;
  }
  /** "I know this one": settled, and out of the way for good. */
  function settle(vocab, key, now) {
    const rec = record(vocab, key, now);
    rec.reps = LR.GRADUATED; rec.due = null; rec.last = now;
    return rec;
  }
  /** Saved from reading mode, carrying its own clause because books are not always loaded. */
  function save(vocab, entry, ctx, now) {
    const key = keyOf(entry.l);
    if (!vocab[key]) record(vocab, key, now, { saved: { h: headword(entry.l).head, m: tidy(entry.m), la: ctx.la, en: ctx.en, w: ctx.w } });
    return key;
  }

  global.LW = { RUN, NEW_A_DAY, GAP_AT, headword, keyOf, tidy, known, counts, due, fresh, run, kind, gap, answer, settle, save };
})(typeof window !== "undefined" ? window : globalThis);

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/*
 * Latin Lab — grading engine (no DOM; runs in the browser and in Node tests).
 *
 * Grading is deliberately transparent: each chunk of Latin has a pattern for acceptable
 * English, plus patterns for known mistakes. It is keyword-based, not a language model,
 * so it can be wrong; the UI lets learners override.
 *
 * Two data formats are understood:
 *   v1 (detailed objects, now only in js/data/classics-v1.js) and
 *   v2 (compact tuples + grammar tags, see ll.js / grammar.js / data/*.js).
 */
(function (root) {
  const cache = new WeakMap();
  const getG = () => (root.LL && root.LL.G) || {};

  function ci(re) {
    let c = cache.get(re);
    if (!c) { c = new RegExp(re.source, "i"); cache.set(re, c); }
    return c;
  }

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* ───────── v2 spec compiler ───────── */
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  /**
   * `*` after letters means "any ending" (stem match), anywhere in the alternative: "single* out".
   * A space in an alternative matches a space or a hyphen, so "fellow slave*" also accepts
   * "fellow-slaves" and authors need not spell out both.
   */
  function altRe(a) {
    a = a.trim();
    const r = esc(a).replace(/\\\*/g, "\\w*").replace(/\s+/g, "[\\s-]+");
    return "\\b" + r + (a.endsWith("*") ? "" : "\\b");
  }
  const groupRe = (alts) => "(?:" + alts.map(altRe).join("|") + ")";
  const splitAlts = (s) => s.split("|").map((x) => x.trim()).filter(Boolean);

  /** Spec grammar:  alt|alt* & alt|alt  ~ trapsAfterAccept  ~~ trapsBeforeAccept   ('-' = ungraded) */
  function parseSpec(spec) {
    let s = spec, firstStr = null, afterStr = null;
    let i = s.indexOf(" ~~ ");
    if (i >= 0) { firstStr = s.slice(i + 4); s = s.slice(0, i); }
    i = s.indexOf(" ~ ");
    if (i >= 0) { afterStr = s.slice(i + 3); s = s.slice(0, i); }
    const groups = s.split(" & ").map(splitAlts);
    if (!groups.length || groups.some((g) => !g.length)) throw new Error("bad spec: " + spec);
    const accept = groups.length === 1
      ? new RegExp(groupRe(groups[0]), "i")
      : new RegExp("^" + groups.map((g) => "(?=.*" + groupRe(g) + ")").join(""), "i");
    // Wildcards are matching syntax, not something to show a reader: strip them
    // all, not merely a trailing one, or a cue reads "work* out".
    const concept = groups.map((g) => g.slice(0, 2).map((x) => x.replace(/\*/g, "").replace(/\s+/g, " ").trim()).join(" / ")).join(" + ");
    const trap = (str) => (str ? new RegExp(groupRe(splitAlts(str)), "i") : null);
    return { accept, concept, after: trap(afterStr), first: trap(firstStr) };
  }

  const firstSentence = (t) => { const m = t.match(/^.*?[.!?](?:\s|$)/); return (m ? m[0] : t).trim(); };

  function expandPart(t) {
    const G = getG();
    const [la, spec, tag, note, extra] = t;
    const tg = G[tag];
    if (!tg) throw new Error(`unknown grammar tag "${tag}" on "${la}"`);
    const hint = tg.label + (note ? " — " + note : "");
    const why = (extra ? extra + " " : "") + tg.why;
    if (spec === "-" || spec.startsWith("- ")) {
      return { la, hint, concept: spec.slice(2).trim(), cat: tg.cat, ungraded: true, why, tag };
    }
    const p = parseSpec(spec);
    const fill = (tpl) => tpl.replace("{label}", tg.label).replace("{why1}", firstSentence(tg.why)).replace("{e}", p.concept);
    const tpl = tg.trap || G._trap[tg.cat];
    const mistakes = [];
    if (p.first) mistakes.push({ first: true, re: p.first, msg: fill(tpl) });
    if (p.after) mistakes.push({ re: p.after, msg: fill(tpl) });
    return { la, hint, concept: p.concept, cat: tg.cat, accept: p.accept, mistakes, why, tag };
  }

  function expandPassage(p) {
    if (p._x) return p;
    if (p.v2) {
      p.sentences = p.sentences.map((s, i) => ({
        id: `${p.id}.${i + 1}`,
        model: s.model,
        parts: s.parts.map(expandPart),
      }));
    }
    p._x = true;
    return p;
  }

  const latinOf = (sentence) => sentence.parts.map((x) => x.la).join(" ");

  /* ───────── grading ───────── */
  function evalPart(part, answer) {
    const tips = [];
    if (part.ungraded) return { status: "skip", tips };
    const mistakes = part.mistakes || [];
    const hit = (m) => { const mm = answer.match(ci(m.re)); return mm ? m.msg.replace("{m}", mm[0]) : null; };

    for (const m of mistakes) {
      if (m.first) { const msg = hit(m); if (msg) return { status: "wrong", msg, tips }; }
    }
    if (ci(part.accept).test(answer)) {
      for (const t of part.tips || []) {
        const found = ci(t.re).test(answer);
        if (t.absent ? !found : found) tips.push(t.msg);
      }
      return { status: "ok", tips };
    }
    for (const m of mistakes) {
      if (!m.first) { const msg = hit(m); if (msg) return { status: "wrong", msg, tips }; }
    }
    return { status: "miss", tips };
  }

  const wordCount = (s) => (norm(s).match(/[a-z0-9']+/g) || []).length;

  /**
   * Chunks are matched anywhere in the answer, so an answer that skips a clause can still
   * collect the chunks whose keywords happen to appear elsewhere. `thin` flags an answer far
   * shorter than a full translation; the UI says so rather than silently handing out credit.
   *
   * `padded` is the opposite failure, and the more dangerous one. Because every chunk is
   * looked for anywhere in the answer, a wide enough net catches them all: a bag of the
   * seventy-five commonest English words scores 50% on most of the short epigrams in this
   * lab and 100% on at least one. No spec can defend against that — immo really does mean
   * "no", so refusing "no" would mark a correct answer wrong. What gives the game away is
   * not which words were written but how many: a seventy-five word answer to a five-word
   * line is not a translation, whatever it contains. An answer past three times the model's
   * length plus four words is treated as not an attempt — the marking is still shown, so the
   * feedback is not withheld, but nothing is scored or recorded until it is cut down. The
   * four-word allowance keeps the shortest models workable: the shortest here is four words,
   * giving a limit of sixteen, which no plausible translation of a four-word line reaches.
   */
  const PAD_FACTOR = 3, PAD_ALLOWANCE = 4;
  const isPadded = (words, modelWords) => modelWords > 0 && words > modelWords * PAD_FACTOR + PAD_ALLOWANCE;
  function gradeSentence(sentence, rawAnswer) {
    const answer = norm(rawAnswer);
    const results = sentence.parts.map((p) => evalPart(p, answer));
    const graded = results.filter((r) => r.status !== "skip");
    const right = graded.filter((r) => r.status === "ok").length;
    const words = wordCount(rawAnswer), modelWords = wordCount(sentence.model);
    const coverage = modelWords ? words / modelWords : 1;
    const percent = graded.length ? Math.round((100 * right) / graded.length) : 0;
    return { results, right, total: graded.length, percent, words, modelWords, coverage,
      thin: coverage < 0.6 && percent >= 50, padded: isPadded(words, modelWords) };
  }

  /* ───────── English → Latin: matching a Latin answer ─────────
   * Latin word order is free, so a chunk's words are looked for anywhere in the answer and
   * never in sequence. What is graded is whether the learner produced the right words in the
   * right forms. Spelling conventions the learner cannot be expected to guess (macrons, u/v,
   * i/j, quicquid/quidquid, consili/consilii) are folded away; endings are not.
   */
  const laKey = (s) => String(s || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();

  /** Words ending in -que that are not noun + enclitic. */
  const QUE_WHOLE = new Set(["atque", "neque", "namque", "itaque", "usque", "denique", "quoque",
    "quisque", "quaeque", "quodque", "quemque", "cuiusque", "uterque", "utraque", "utrumque",
    "quinque", "undique", "ubique", "plerumque", "cumque", "quacumque", "quicumque", "absque",
    "susque", "plerique", "aeque", "que"]);

  const CONNECTIVE = new Set(["que", "et", "atque", "ac"]);

  function foldWord(w) {
    let x = w.replace(/j/g, "i").replace(/v/g, "u");
    if (x === "nihil") x = "nil";
    x = x.replace("quicqu", "quidqu").replace("uolg", "uulg").replace("uolt", "uult").replace("uoln", "uuln");
    x = x.replace(/ii$/, "i");
    return x;
  }

  /** Split a trailing enclitic -que into its own token, so "armaque" and "arma que" agree. */
  function laTokens(s) {
    const out = [];
    for (const raw of laKey(s).split(" ")) {
      if (!raw) continue;
      const w = foldWord(raw);
      if (w.length > 4 && w.endsWith("que") && !QUE_WHOLE.has(w)) { out.push(w.slice(0, -3), "que"); }
      else out.push(w);
    }
    return out.map((w) => (CONNECTIVE.has(w) ? "que" : w));
  }

  const sharedPrefix = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };

  /** Edit distance, abandoned once it passes `max`. */
  function within(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return false;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      let best = i;
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (row[j] < best) best = row[j];
      }
      if (best > max) return false;
      prev = row;
    }
    return prev[b.length] <= max;
  }

  /* ───────── is it the same word? ─────────
     "Right word, wrong form" is a claim about what the learner knows, so it has to be true.
     Sharing a few opening letters is not enough: initio is not a form of in, and mater is not a
     form of pater. Two words count as forms of one another when they share a stem and what
     follows it is, on both sides, something Latin really uses as an ending. */
  const FIXED_WORDS = new Set(("a ab abs ac ad adhuc aliquid ante apud at atque aut autem circa contra cum cur de deinde denique donec dum e enim ergo et " +
    "etiam etsi ex extra fere forsan forsitan fortasse haud hic hinc iam ibi id igitur immo in inde infra inter interea intra ita itaque iterum modo mox nam " +
    "namque ne nec nemo neque nihil nil nisi non nondum nonne num numquam nunc ob olim paene per post postea prae praeter pro prope propter quam quamquam quando " +
    "quare quasi qui quia quid quidam quidem quis quo quod quondam quoniam quoque saepe satis sed semper seu si sic sicut simul sine siue statim sub super supra " +
    "tam tamen tamquam tandem tot trans tum tunc ubi ue uel uelut ueluti uix ultra umquam unde usque ut uti").split(" "));
  const ENDINGS = (() => {
    const out = new Set(("a ae am arum as is us i o um orum os e em es ium ibus ia ei erum ebus uum u ua er r x s " +
      "ior ius ioris iori iorem iore iores iorum ioribus iora issimus issima issimum issimi issimo issimae issimam issimos issimas issimis issimorum issimarum " +
      "iter ter eris eri ere era oris ori orem ore ores ora oribus " +
      "cis ci cem ce ces cum cibus gis gi gem ge ges gum gibus tis ti tem te tes tum tibus dis di dem de des dum dibus " +
      "nis ni nem ne nes num nibus inis ini inem ine ines inum inibus ina ros ri ro ra rum ras rae ram").split(" "));
    const person = ["", "o", "m", "s", "t", "mus", "tis", "nt", "r", "or", "ris", "re", "tur", "mur", "mini", "ntur", "ri", "te", "to", "nto"];
    for (const v of ["", "a", "e", "i", "ia", "ie", "iu", "u", "ba", "aba", "eba", "ieba", "bi", "abi", "ebi", "bu", "abu", "ebu", "b", "ab", "eb", "re", "are", "ere", "ire", "era", "eri", "isse"])
      for (const p of person) out.add(v + p);
    for (const k of ["", "u", "au", "iu", "eu", "s", "x"])
      for (const p of ["i", "isti", "it", "imus", "istis", "erunt", "ere", "isse", "eram", "eras", "erat", "erant", "erim", "eris", "erit", "erint", "issem", "isset", "issent"]) out.add(k + p);
    const adj = ["us", "a", "um", "i", "ae", "o", "am", "os", "as", "is", "orum", "arum", "e"];
    for (const k of ["t", "at", "it", "et", "s", "ur", "tur", "atur", "itur", "sur", "nd", "and", "end", "iend"]) for (const p of adj) out.add(k + p);
    for (const k of ["", "a", "e", "ie"]) for (const p of ["ns", "ntis", "nti", "ntem", "nte", "ntes", "ntium", "ntibus", "ntia"]) out.add(k + p);
    return out;
  })();

  /** Two forms of one word? The stem has to be at least three letters. */
  function sameWord(got, want) {
    if (got === want) return true;
    if (FIXED_WORDS.has(got) || FIXED_WORDS.has(want)) return false;
    /* Where the dictionary knows both words it decides: no rule tells pater from patere. */
    const known = (root.LL && root.LL.lemmas) || {};
    if (known[got] && known[want]) return known[got].some((x) => known[want].includes(x));
    const n = sharedPrefix(got, want);
    /* The point where the letters part is often inside the ending (seru-os, seru-orum), so the
       stem is allowed to stop a little earlier than that. */
    for (let i = n; i >= Math.max(3, n - 2); i--) if (ENDINGS.has(got.slice(i)) && ENDINGS.has(want.slice(i))) return true;
    return false;
  }

  /** A slip of the finger in a longer word. Short words are too close to one another to say. */
  const misspelt = (got, want) => !FIXED_WORDS.has(got) && !FIXED_WORDS.has(want)
    && want.length >= 6 && got.slice(0, 2) === want.slice(0, 2) && within(got, want, want.length >= 10 ? 2 : 1);

  /* ───────── prepositions ─────────
     Word order is free, but not that free: a preposition belongs to its noun. It has to have a
     word of its own phrase within the next three, which leaves room for "in tota rerum natura". */
  const PREPS = new Set("a ab ad apud de e ex in inter intra ob per praeter pro propter sine sub trans".split(" "));
  function strayPreposition(tokens, words) {
    for (const p of words) {
      if (!PREPS.has(p)) continue;
      const rest = words.filter((w) => w !== p && w !== "que");
      if (!rest.length || !tokens.includes(p)) continue;
      const kept = tokens.some((t, i) => t === p && tokens.slice(i + 1, i + 4).some((x) => rest.includes(x)));
      if (!kept) return p;
    }
    return null;
  }

  /* ───────── hints ─────────
     A hint costs XP and is supposed to give the grammar, not the word. Many notes open with the
     very form being asked for, so those words are blanked while the answer is still to come. */
  const BLANK = "\u2026";
  function maskHint(part) {
    const hint = String(part.hint || "");
    const at = hint.indexOf(" \u2014 ");
    const head = part.tag && at >= 0 ? hint.slice(0, at + 3) : "";
    const want = new Set(expectedTokens(part).filter((w) => w.length > 2 && w !== "que"));
    return head + hint.slice(head.length).replace(/[A-Za-z\u00C0-\u024F]+/g, (w) => (laTokens(w).some((t) => want.has(t)) ? BLANK : w));
  }

  /** Expected Latin tokens for a chunk, cached on the part. */
  function expectedTokens(part) {
    if (!part._la) part._la = laTokens(part.la);
    return part._la;
  }

  function evalPartLatin(part, tokens, elsewhere, alts) {
    /* A chunk marked ungraded with `-` is skipped here as well as in the reading direction.
       It used to be graded when composing, on the reasoning that the learner does still have
       to write the word — but every one of these chunks is a bare connective (et, est, sed),
       so the point was free, and a free point inflates the score it is added to. The flag
       says ungraded without naming a direction, and now it means that in both. The chunk's
       tokens still go into `elsewhere` below, since that is about telling chunks apart
       rather than scoring them. */
    if (part.ungraded) return { status: "skip", tips: [] };
    const want = expectedTokens(part);
    if (!want.length) return { status: "skip", tips: [] };
    const missing = want.filter((w) => !tokens.includes(w));
    const stray = (words) => {
      if (strayPreposition(expectedTokens(part), want)) return null;   // the author split it too
      const p = strayPreposition(tokens, words);
      return p && { status: "wrong", tips: [], msg: `The words are right, but \u201c${p}\u201d has drifted away from its noun. Latin word order is free; a preposition still stands with its phrase: \u201c${part.la.replace(/[.,;:!?]+$/, "")}\u201d.` };
    };
    if (!missing.length) return stray(want) || { status: "ok", tips: [] };

    /* Good Latin that is not this author's. js/data/alts.js holds, for each word, others that
       take the same construction in the same form; if they cover everything that is missing,
       the chunk is right, and the learner is told which word the author chose. */
    if (alts) {
      const swaps = [];
      for (const w of missing) {
        const hit = (alts[w] || []).find((a) => tokens.includes(a) && !want.includes(a) && !(elsewhere && elsewhere.has(a)));
        if (hit) swaps.push([hit, w]);
      }
      if (swaps.length === missing.length) {
        const used = want.map((w) => { const s = swaps.find((x) => x[1] === w); return s ? s[0] : w; });
        return stray(used) || { status: "alt", tips: [], swaps };
      }
    }
    // A word whose stem matches but whose ending does not is a form error, not a vocabulary gap.
    const nearly = [], typos = [];
    for (const w of missing) {
      // A token that belongs to another chunk of this sentence is not a botched form of this one.
      const free = tokens.filter((t) => t !== w && !want.includes(t) && !(elsewhere && elsewhere.has(t)));
      const form = free.find((t) => sameWord(t, w));
      if (form) { nearly.push([form, w]); continue; }
      const slip = free.find((t) => misspelt(t, w));
      if (slip) typos.push([slip, w]);
    }
    if (nearly.length) {
      const list = nearly.map(([got, w]) => `“${got}” for “${w}”`).join(", ");
      return { status: "wrong", tips: [], msg: `Right word, wrong form: you wrote ${list}. ${firstSentence(part.why)}` };
    }
    if (typos.length) {
      const list = typos.map(([got, w]) => `\u201c${got}\u201d for \u201c${w}\u201d`).join(", ");
      return { status: "wrong", tips: [], msg: `Check the spelling: you wrote ${list}.` };
    }
    return { status: "miss", tips: [] };
  }

  /** A chunk that earned its mark, in the author's words or in others as good. */
  const isRight = (r) => r.status === "ok" || r.status === "alt";

  function gradeSentenceLatin(sentence, rawAnswer) {
    const tokens = laTokens(rawAnswer);
    const elsewhere = new Set();
    for (const p of sentence.parts) for (const w of expectedTokens(p)) elsewhere.add(w);
    const alts = (root.LL && root.LL.alts) || {};
    const results = sentence.parts.map((p, i) => evalPartLatin(p, tokens, elsewhere, alts[`${sentence.id}:${i}`]));
    const graded = results.filter((r) => r.status !== "skip");
    const right = graded.filter(isRight).length;
    const words = tokens.length, modelWords = laTokens(latinOf(sentence)).length;
    const coverage = modelWords ? words / modelWords : 1;
    const percent = graded.length ? Math.round((100 * right) / graded.length) : 0;
    return { results, right, total: graded.length, percent, words, modelWords, coverage,
      thin: coverage < 0.6 && percent >= 50, padded: isPadded(words, modelWords) };
  }

  /** Flavour text. Tone: dry, adult, kind enough. */
  function verdict(percent) {
    if (percent === 100) return ["Flawless.", "Cicero would hire you as a speechwriter."];
    if (percent >= 80) return ["Strong work.", "Just a few stray barbarians in your syntax."];
    if (percent >= 60) return ["Respectable, for a provincial.", "The legion is still standing. Check what slipped through."];
    if (percent >= 30) return ["Half a victory.", "Read the notes below, then go again. Rome wasn’t translated in a day."];
    return ["Ave atque… oh dear.", "The lions of grammar had a good afternoon. Read the notes and try again; you’ll improve fast."];
  }

  /* ───────── progression ───────── */
  const TIERS = [
    { level: 1, name: "Beginner", blurb: "Warm-up: famous one-liners, if your Latin is rusty." },
    { level: 2, name: "Intermediate", blurb: "You can read Caesar with a dictionary. Real prose, subordinate clauses." },
    { level: 3, name: "Advanced", blurb: "You are at home with Cicero or Virgil. Periods, subjunctives, poetry." },
    { level: 4, name: "Expert", blurb: "Full-length passages, dense syntax, the authors at their hardest." },
  ];
  const XP_PER_PART = [10, 12, 15, 20];
  const HINT_COST = [2, 3, 4, 5];

  const RANKS = [
    [0, "Tiro", "recruit"], [250, "Miles", "legionary"], [800, "Optio", "junior officer"], [2000, "Centurio", "centurion"],
    [4500, "Tribunus", "tribune"], [9000, "Legatus", "legate"], [16000, "Consul", "consul"], [28000, "Imperator", "commander"],
  ];
  function rankFor(xp) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i][0]) idx = i;
    const next = RANKS[idx + 1] || null;
    return { name: RANKS[idx][1], gloss: RANKS[idx][2], floor: RANKS[idx][0], next: next ? { at: next[0], name: next[1] } : null };
  }

  const API = { norm, wordCount, parseSpec, isPadded, PAD_FACTOR, PAD_ALLOWANCE, expandPart, expandPassage, latinOf, evalPart, gradeSentence,
    laKey, laTokens, expectedTokens, sameWord, maskHint, isRight, evalPartLatin, gradeSentenceLatin, verdict, rankFor, RANKS, TIERS, XP_PER_PART, HINT_COST };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.Engine = API;
})(typeof window !== "undefined" ? window : globalThis);

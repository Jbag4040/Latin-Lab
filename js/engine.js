/*
 * Latin Lab — grading engine (no DOM; runs in the browser and in Node tests).
 *
 * Grading is deliberately transparent: each chunk of Latin has a pattern for acceptable
 * English, plus patterns for known mistakes. It is keyword-based, not a language model,
 * so it can be wrong; the UI lets learners override.
 *
 * Two data formats are understood:
 *   v1 (detailed objects, see passages.js) and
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
    const concept = groups.map((g) => g.slice(0, 2).map((x) => x.replace(/\*$/, "")).join(" / ")).join(" + ");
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
    if (spec === "-") return { la, hint, concept: "", cat: tg.cat, ungraded: true, why, tag };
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
   */
  function gradeSentence(sentence, rawAnswer) {
    const answer = norm(rawAnswer);
    const results = sentence.parts.map((p) => evalPart(p, answer));
    const graded = results.filter((r) => r.status !== "skip");
    const right = graded.filter((r) => r.status === "ok").length;
    const words = wordCount(rawAnswer), modelWords = wordCount(sentence.model);
    const coverage = modelWords ? words / modelWords : 1;
    const percent = graded.length ? Math.round((100 * right) / graded.length) : 0;
    return { results, right, total: graded.length, percent, words, modelWords, coverage, thin: coverage < 0.6 && percent >= 50 };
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
    { level: 1, name: "Beginner", blurb: "Short sentences, core grammar, famous lines." },
    { level: 2, name: "Intermediate", blurb: "Longer sentences, subordinate clauses, real prose." },
    { level: 3, name: "Advanced", blurb: "Periodic sentences, subjunctives, poetry and rhetoric." },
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

  const API = { norm, wordCount, parseSpec, expandPart, expandPassage, latinOf, evalPart, gradeSentence, verdict, rankFor, RANKS, TIERS, XP_PER_PART, HINT_COST };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.Engine = API;
})(typeof window !== "undefined" ? window : globalThis);

/*
 * Latin Lab — grading engine (no DOM; runs in the browser and in Node tests).
 *
 * Grading is deliberately transparent: each chunk of Latin has a pattern for
 * acceptable English, plus patterns for known mistakes. This is keyword-based,
 * not a language model, so it can be wrong; the UI lets learners override.
 */
(function (root) {
  const cache = new WeakMap();

  function ci(re) {
    if (!re) return null;
    let c = cache.get(re);
    if (!c) {
      c = new RegExp(re.source, "i");
      cache.set(re, c);
    }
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

  /** @returns {{status:'ok'|'wrong'|'miss'|'skip', msg?:string, tips:string[]}} */
  function evalPart(part, answer) {
    const tips = [];
    if (part.ungraded) return { status: "skip", tips };
    const mistakes = part.mistakes || [];

    for (const m of mistakes) {
      if (m.first && ci(m.re).test(answer)) return { status: "wrong", msg: m.msg, tips };
    }
    if (ci(part.accept).test(answer)) {
      for (const t of part.tips || []) {
        const hit = ci(t.re).test(answer);
        if (t.absent ? !hit : hit) tips.push(t.msg);
      }
      return { status: "ok", tips };
    }
    for (const m of mistakes) {
      if (!m.first && ci(m.re).test(answer)) return { status: "wrong", msg: m.msg, tips };
    }
    return { status: "miss", tips };
  }

  function gradeSentence(sentence, rawAnswer) {
    const answer = norm(rawAnswer);
    const results = sentence.parts.map((p) => evalPart(p, answer));
    const graded = results.filter((r) => r.status !== "skip");
    const right = graded.filter((r) => r.status === "ok").length;
    return {
      results,
      right,
      total: graded.length,
      percent: graded.length ? Math.round((100 * right) / graded.length) : 0,
    };
  }

  /** Flavour text. Tone: dry, adult, kind enough. */
  function verdict(percent) {
    if (percent === 100) return ["Flawless.", "Cicero would hire you as a speechwriter."];
    if (percent >= 80) return ["Strong work.", "Just a few stray barbarians in your syntax."];
    if (percent >= 60) return ["Respectable, for a provincial.", "The legion is still standing. Check what slipped through."];
    if (percent >= 30) return ["Half a victory.", "Read the notes below, then go again. Rome wasn’t translated in a day."];
    return ["Ave atque… oh dear.", "The lions of grammar had a good afternoon. Read the notes and try again; you’ll improve fast."];
  }

  const RANKS = [
    [0, "Tiro", "recruit"],
    [100, "Miles", "legionary"],
    [300, "Optio", "junior officer"],
    [600, "Centurio", "centurion"],
    [1000, "Tribunus", "tribune"],
    [1600, "Legatus", "legate"],
    [2400, "Consul", "consul"],
    [3500, "Imperator", "commander"],
  ];

  function rankFor(xp) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i][0]) idx = i;
    const next = RANKS[idx + 1] || null;
    return {
      name: RANKS[idx][1],
      gloss: RANKS[idx][2],
      floor: RANKS[idx][0],
      next: next ? { at: next[0], name: next[1] } : null,
    };
  }

  const API = { norm, evalPart, gradeSentence, verdict, rankFor, RANKS };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.Engine = API;
})(typeof window !== "undefined" ? window : globalThis);

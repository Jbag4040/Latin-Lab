/* Latin Lab — registry and authoring helpers (loaded before any data file). */
(function (g) {
  const LL = (g.LL = g.LL || { passages: [] });
  /** Register passages. */
  LL.add = (arr) => { LL.passages.push(...arr); };
  /** Sentence: S(model, parts). Part: [latin, spec, tag, note?, why?] */
  LL.S = (model, parts) => ({ model, parts });
  /**
   * Passage: P(id, level 1-4, title, author, work, date, 'h'|'f', blurb, sentences, afterword?)
   * 'h' = history & prose, 'f' = fiction & poetry.
   */
  LL.P = (id, level, title, author, work, date, type, blurb, sentences, after) => ({
    id, level, title, author, work, date,
    type: type === "f" ? "fiction" : "history",
    blurb, setup: blurb, afterword: after || "", sentences, v2: true,
  });
})(typeof window !== "undefined" ? window : globalThis);

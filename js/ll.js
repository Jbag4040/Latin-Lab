/* Latin Lab — registry and authoring helpers (loaded before any data file). */
(function (g) {
  const LL = (g.LL = g.LL || { passages: [], books: [] });
  LL.books = LL.books || [];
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
  /**
   * A whole work, read page by page. Pages are ordinary passages, so grading, hints,
   * the journal and XP all work unchanged; they simply also know their book and place.
   * meta: { id, title, latinTitle, author, work, date, type, level, blurb, about, pages }
   */
  LL.book = (meta, pages) => {
    LL.books.push(meta);
    pages.forEach((p, i) => {
      p.book = meta.id; p.page = i + 1;
      // meta.unit = "paragraph" makes each graded unit a whole paragraph rather
      // than a single sentence; it only changes what the app calls them.
      if (meta.unit) p.unit = meta.unit;
    });
    LL.add(pages);
  };
})(typeof window !== "undefined" ? window : globalThis);

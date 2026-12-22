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
    /* The manifest (js/data/books-index.js) registers every book's metadata up front so the
       shelf and the nav work before any page data exists. When the book's own file arrives it
       calls through here with the same id, and the fuller entry replaces the stub rather than
       sitting beside it — otherwise the shelf would list each book twice. */
    const at = LL.books.findIndex((b) => b.id === meta.id);
    if (at >= 0) LL.books[at] = meta; else LL.books.push(meta);
    pages.forEach((p, i) => {
      p.book = meta.id; p.page = i + 1;
      // meta.unit = "paragraph" makes each graded unit a whole paragraph rather
      // than a single sentence; it only changes what the app calls them.
      if (meta.unit) p.unit = meta.unit;
    });
    LL.add(pages);
  };
})(typeof window !== "undefined" ? window : globalThis);

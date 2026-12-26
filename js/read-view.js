/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* ───────────────────────────────────────────────────────────────────────────────────
 * Reading mode — the page you can actually read.
 *
 * A book page here is a practice passage like any other, which means the only way through
 * the three books was to translate all 412 paragraphs for XP. This view is the other way:
 * the Latin as continuous prose, every word tappable for what its clause means and what it
 * is doing grammatically, the English a click away, and nothing scored or recorded. The
 * practice path is untouched; this sits beside it.
 *
 * Why nothing is recorded. The lab charges XP for hints, and that cost is what keeps a hint
 * honest. A free gloss inside a scored attempt would quietly empty that out. Keeping reading
 * mode entirely outside the scoring — no XP, no best score, no review entries — means the
 * glosses can be free without the practice side having to defend itself against them.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  /* Which chunk is open, kept outside the render. Every tap calls route(), which rebuilds
     this view from scratch, so a variable declared inside the function would be back to null
     by the time the new DOM appeared and nothing would ever open. It is scoped to a page id
     as well, so walking to the next page does not arrive with a panel already open on a
     clause the reader has not seen. */
  let openOn = null;      // the page the open chunk belongs to
  let openKey = null;     // "<sentence index>:<chunk index>"

  global.ReadView = function (h, X, pageId) {
    const R = global.LRead;
    const page = X.passage(pageId);
    const root = h("div", { class: "read" });

    if (!page || !page.book) {
      root.append(h("div", { class: "empty" }, "That page is not part of a book.",
        h("div", { class: "btns", style: "justify-content:center" },
          h("a", { class: "btn", href: "#/books" }, "Back to the shelf"))));
      return root;
    }

    const book = X.book(page.book) || {};
    const pages = X.pagesOf(page.book);
    const nb = R.neighbours(pages, page.id);
    const unit = page.unit || "paragraph";

    /* One panel at a time: two open on a page of prose is noise, and the reader has to look
       away from the text to read either of them. */
    if (openOn !== page.id) { openOn = page.id; openKey = null; }

    root.append(
      h("div", { class: "crumb" },
        h("a", { href: `#/book/${page.book}` }, "\u2190 " + (book.title || "Book")),
        h("span", { class: "crumb-page" }, `${unit === "paragraph" ? "Page" : "Page"} ${page.page} of ${nb.total}`)),
      h("header", { class: "read-head" },
        h("p", { class: "eyebrow" }, "Reading \u00b7 nothing is scored"),
        h("h1", {}, page.title),
        h("div", { class: "byline" }, `${page.author} \u00b7 ${page.work}`)));

    /* The toggles are the whole of the reading UI: show me the English, or don't. They are
       remembered for the session only — a preference about how to read one book is not
       something to write into a profile. */
    const prefs = X.readPrefs();
    const bar = h("div", { class: "read-bar" });
    const toggle = (key, label, title) => {
      const b = h("button", {
        class: "chip" + (prefs[key] ? " on" : ""), type: "button", title,
        "aria-pressed": prefs[key] ? "true" : "false",
        onclick: () => { prefs[key] = !prefs[key]; X.route(); },
      }, label);
      return b;
    };
    bar.append(
      toggle("english", "English", "Show each paragraph's translation under the Latin"),
      toggle("marks", "Clause marks", "Show where one clause ends and the next begins"),
      h("span", { class: "grow" }),
      h("a", { class: "btn ghost small", href: `#/passage/${page.id}` }, "Translate this page \u2192"));
    root.append(bar);

    const body = h("div", { class: "read-body" + (prefs.marks ? " marked" : "") });

    page.sentences.forEach((s, si) => {
      const para = h("p", { class: "read-para", lang: "la" });
      const ws = R.words(s);
      const openChunk = openKey ? openKey.split("|")[0] : null;

      ws.forEach((x, wi) => {
        if (wi) para.append(document.createTextNode(" "));
        /* The key names the chunk AND the word, so the panel can answer for both: the word is
           what the reader pointed at, the chunk is what the lab can explain. */
        const key = `${si}:${x.pi}|${x.w}`;
        const span = h("span", {
          class: "rw" + (x.firstOfChunk ? " chunk-start" : "")
            + (openChunk === `${si}:${x.pi}` ? " open" : "")
            + (openKey === key ? " tapped" : ""),
          role: "button", tabindex: "0",
          "aria-expanded": openKey === key ? "true" : "false",
          onclick: () => { openKey = openKey === key ? null : key; X.route(); },
          onkeydown: (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openKey = openKey === key ? null : key; X.route(); }
            if (e.key === "Escape" && openKey) { openKey = null; X.route(); }
          },
        }, x.w);
        para.append(span);
      });

      const block = h("div", { class: "read-block" }, para);

      /* The gloss opens under the paragraph it belongs to rather than floating over the
         text: a popover would cover the words the reader is trying to read, and on a phone
         it would cover most of them. */
      if (openKey && openKey.startsWith(si + ":")) {
        const parts = openKey.slice(String(si).length + 1).split("|");
        const pi = parseInt(parts[0], 10);
        const tapped = parts[1] || "";
        const g = R.gloss(s, pi);
        if (g) {
          const senses = h("div", { class: "g-senses" });
          g.senses.forEach((alts) => senses.append(h("span", { class: "g-sense" }, alts.join(" / "))));
          /* The word the reader actually pointed at, from the dictionary generated by
             tools/build-gloss.mjs. Several entries means the form is genuinely ambiguous —
             `conservi` really is both "of a fellow-slave" and "I connected" — so all of them
             are shown, commonest first, rather than one being chosen for the reader. */
          const dict = R.word(tapped);
          const panel = h("div", { class: "gloss", role: "region" });
          if (dict) {
            const wordBox = h("div", { class: "g-word" });
            wordBox.append(h("div", { class: "g-wtop" },
              h("b", { lang: "la" }, tapped.replace(/[^\p{L}]+$/u, "")),
              dict.length > 1 ? h("span", { class: "g-amb" }, `${dict.length} readings`) : null));
            dict.forEach((e) => {
              wordBox.append(h("div", { class: "g-entry" },
                h("div", { class: "g-lemma", lang: "la" }, e.l, e.n ? h("span", { class: "g-note" }, e.n) : null),
                e.p.length ? h("div", { class: "g-parse" }, e.p.join("  \u00b7  ")) : null,
                h("div", { class: "g-mean" }, e.m),
                /* The one thing a reader can choose to keep. The clause goes with the word, so
                   it can be reviewed without fetching the book again. */
                X.canSaveWord(e.l) ? h("button", {
                  class: "btn ghost small g-save", type: "button", disabled: X.hasWord(e.l),
                  onclick: () => { X.saveWord(e, { la: g.la, en: g.senses.map((a) => a[0]).join(", "), w: tapped.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "") }); X.route(); },
                }, X.hasWord(e.l) ? "In your words" : "Learn this word") : null));
            });
            panel.append(wordBox);
          } else if (R.haveDictionary()) {
            panel.append(h("p", { class: "g-nodict" },
              "No dictionary entry for this form \u2014 usually a name. The clause is below."));
          }

          panel.append(
            h("div", { class: "g-top" },
              h("b", { lang: "la" }, g.la),
              h("span", { class: "g-tag " + (g.cat || "") }, g.label),
              h("button", {
                class: "g-close", type: "button", "aria-label": "Close",
                onclick: () => { openKey = null; X.route(); },
              }, "\u00d7")),
            senses,
            g.why ? h("p", { class: "g-why" }, g.why) : null,
            /* Said plainly, because a reader who taps one word and is given six words'
               worth of meaning should know that is what happened. */
            h("p", { class: "g-scope" }, g.words === 1
              ? "This gloss is for this word."
              : `The gloss above is for the whole clause \u2014 ${g.words} words, not just the one you tapped.`));
          block.append(panel);
        }
      }

      if (prefs.english) block.append(h("p", { class: "read-en" }, s.model));
      body.append(block);
    });

    root.append(body);

    if (page.afterword) root.append(h("div", { class: "read-after" }, h("p", {}, page.afterword)));

    root.append(h("nav", { class: "read-nav" },
      nb.prev ? h("a", { class: "btn ghost", href: `#/read/${nb.prev.id}` }, "\u2190 " + nb.prev.title) : h("span", {}),
      h("a", { class: "btn ghost small", href: `#/book/${page.book}` }, "All pages"),
      nb.next ? h("a", { class: "btn", href: `#/read/${nb.next.id}` }, nb.next.title + " \u2192") : h("span", {})));

    return root;
  };
})(typeof window !== "undefined" ? window : globalThis);

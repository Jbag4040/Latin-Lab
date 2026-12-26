/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The Words page: #/words, #/words/run and #/words/from/<passage id>.
 * What to ask and how to schedule it is js/words.js; this only draws it. */
(function (global) {
  "use strict";
  const LW = global.LW, LR = global.LR;

  /* The run in hand. It is not saved: each answer is recorded as it is given, so leaving in the
     middle loses nothing but your place. */
  let R = null;

  function put(root, ...kids) { root.replaceChildren(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false)); return root; }

  /** What a card says about a word, from the passage list or from the record of a saved one. */
  function entryOf(X, key) {
    const rec = X.vocab()[key], v = (global.LL.vocab || {})[key];
    let ctx = null;
    if (v) {
      const met = v.c.filter(([sid]) => X.attempted.has(sid)).sort((a, b) => X.attempted.get(b[0]) - X.attempted.get(a[0]))[0];
      const hit = met && X.sentence(met[0]);
      if (hit) ctx = { la: X.E.latinOf(hit.sentence), en: hit.sentence.model, w: met[2], part: hit.sentence.parts[met[1]],
        cite: `${hit.passage.author}, ${hit.passage.work}`, alts: ((global.LL.alts || {})[`${met[0]}:${met[1]}`]) };
    }
    if (!ctx && rec && rec.saved) ctx = { la: rec.saved.la, en: rec.saved.en, w: rec.saved.w, clause: true };
    if (v) return { h: v.h, m: v.m, ctx };
    return rec && rec.saved ? { h: rec.saved.h, m: rec.saved.m, ctx } : null;
  }

  function start(X, only) {
    const now = Date.now(), vocab = X.vocab();
    let keys;
    if (only) {
      keys = Object.keys(global.LL.vocab).filter((k) => !LW.known(vocab[k]) && !(vocab[k] && !LR.isDue(vocab[k], now))
        && global.LL.vocab[k].c.some(([sid]) => sid.replace(/\.\d+$/, "") === only || (X.sentence(sid) || { passage: {} }).passage.id === only)).slice(0, LW.RUN);
    } else {
      keys = LW.run(LW.due(vocab, now), LW.fresh(vocab, global.LL.vocab, X.attempted, X.missed), X.daily().met);
      if (!keys.length) { X.daily().noWords = true; X.save(); }
    }
    keys = keys.filter((k) => entryOf(X, k));
    R = { from: only || null, queue: keys, total: keys.length, seen: new Set(), missed: [], shown: false, typed: "", verdict: null, hint: false };
  }

  global.WordsView = function (h, X, a, b) {
    const root = h("div", { class: "words" });
    const go = (hash) => { location.hash = hash; };

    /* ───────── the front page ───────── */
    function overview() {
      R = null;
      const now = Date.now(), vocab = X.vocab(), c = LW.counts(vocab, now);
      const fresh = LW.fresh(vocab, global.LL.vocab, X.attempted, X.missed).length;
      const room = Math.max(0, Math.min(fresh, LW.NEW_A_DAY - (X.daily().met || 0)));
      const next = LR.nextDueAt(vocab, null, now);
      const mine = Object.keys(vocab).filter((k) => !LW.known(vocab[k])).map((k) => [k, entryOf(X, k)]).filter(([, e]) => e)
        .sort((x, y) => x[1].h.localeCompare(y[1].h));
      return put(root, X.tabs(),
        X.banner(X.art, { overlay: true, eyebrow: "Review", title: "Your words",
          text: "From the sentences you have worked on, and any you save while reading. First the meaning, then the word itself, back in its sentence." }),
        h("div", { class: "revstats" },
          h("div", { class: "revstat" + (c.due ? " hot" : "") }, h("b", {}, String(c.due)), h("span", {}, "due now")),
          h("div", { class: "revstat" }, h("b", {}, String(c.learning)), h("span", {}, "learning")),
          h("div", { class: "revstat" }, h("b", {}, String(c.graduated)), h("span", {}, "known")),
          h("div", { class: "revstat" }, h("b", {}, String(fresh)), h("span", {}, "waiting to be met"))),
        c.due || room
          ? h("div", { class: "btns" }, h("a", { class: "btn", href: "#/words/run" },
              c.due ? `Review ${Math.min(c.due, LW.RUN)} ${Math.min(c.due, LW.RUN) === 1 ? "word" : "words"}` : `Meet ${room} new ${room === 1 ? "word" : "words"}`))
          : h("p", { class: "lede" }, !X.attempted.size && !mine.length
              ? "Nothing here yet. Translate a passage in either direction and its words will be waiting."
              : fresh ? "That is today\u2019s new words done. More tomorrow."
              : next !== null ? `Nothing owed. The next word comes back ${LR.whenWord(next, now)}.` : "Nothing waiting. The next passage you work on will bring more."),
        !X.attempted.size && !mine.length ? h("div", { class: "btns" }, h("a", { class: "btn", href: "#/library" }, "Find a passage")) : null,
        mine.length ? h("details", { class: "wlist" }, h("summary", {}, `The ${mine.length} you are learning`),
          h("ul", {}, mine.map(([k, e]) => h("li", {},
            h("b", { lang: "la" }, e.h), h("span", {}, e.m),
            h("button", { class: "linklike dark", type: "button", "aria-label": `I know ${e.h}`, onclick: () => { LW.settle(vocab, k, Date.now()); X.save(); X.route(); } }, "I know it"))))) : null,
        X.iconRail("review"));
    }

    /* ───────── one card ───────── */
    function card() {
      const key = R.queue[0], e = entryOf(X, key), vocab = X.vocab(), rec = vocab[key];
      const fresh = !rec || !rec.last;
      const g = e.ctx && LW.gap(e.ctx.la, e.ctx.w, X.E.laTokens);
      const kind = LW.kind(rec, g);
      const redraw = () => { draw(); };

      /* Recorded once, on the way out of the card, so that "count it" can still change it. */
      const leave = (right, how) => {
        const now = Date.now();
        if (how === "settle") LW.settle(vocab, key, now);
        else if (how === "helped") { rec.last = now; rec.due = now + LR.DAY; }
        else LW.answer(vocab, key, right, now);
        if (!R.seen.has(key)) { R.seen.add(key); X.done(fresh); } else X.save();
        R.queue.shift();
        if (!right) { R.queue.push(key); if (!R.missed.includes(key)) R.missed.push(key); }
        Object.assign(R, { shown: false, typed: "", verdict: null, hint: false });
        redraw();
      };

      const line = (hole) => h("p", { class: "wline", lang: "la" }, g.before ? g.before + " " : "", g.open, hole, g.tail, g.after ? " " + g.after : "");
      const cite = e.ctx && e.ctx.cite ? h("p", { class: "wcite" }, e.ctx.cite) : null;
      const head = h("div", { class: "whead" },
        h("span", {}, R.seen.has(key) ? "Once more" : `${Math.min(R.seen.size + 1, R.total)} of ${R.total}`),
        h("span", {}, fresh ? "New word" : kind === "gap" ? "Fill the gap" : "Meaning"));
      const panel = h("section", { class: "panel wcard" });

      if (kind === "recall") {
        put(panel, head,
          h("h2", { class: "wword", lang: "la" }, e.h),
          g ? line(h("mark", {}, g.answer)) : null, cite,
          R.shown
            ? [h("div", { class: "wback" }, h("p", { class: "wmean" }, e.m), e.ctx ? h("p", { class: "wen" }, (e.ctx.clause ? "Here: " : "") + e.ctx.en) : null),
               h("div", { class: "btns" },
                 h("button", { class: "btn ghost", type: "button", onclick: () => leave(false) }, "Missed it"),
                 h("button", { class: "btn wgo", type: "button", onclick: () => leave(true) }, "Knew it"),
                 h("span", { class: "grow" }),
                 h("button", { class: "linklike dark", type: "button", title: "Take it out of review for good", onclick: () => leave(true, "settle") }, "I know this one already"))]
            : [h("p", { class: "wask" }, "What does it mean here? Say it to yourself, then look."),
               h("div", { class: "btns" }, h("button", { class: "btn wgo", type: "button", onclick: () => { R.shown = true; redraw(); } }, "Show the meaning"))]);
        return panel;
      }

      const v = R.verdict;
      const input = h("input", { class: "wgap", type: "text", lang: "la", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
        "aria-label": "The missing word", size: String(Math.max(8, g.answer.length + 2)), oninput: (ev) => { R.typed = ev.target.value; } });
      input.value = R.typed;
      const check = (ev) => {
        ev.preventDefault();
        const toks = X.E.laTokens(R.typed);
        if (!toks.length) { input.focus(); return; }
        const r = X.E.evalPartLatin({ la: g.answer, why: "" }, toks.slice(0, 2), null, e.ctx.alts);
        R.verdict = toks.length > 2 ? { status: "miss" } : r;
        redraw();
      };
      const right = v && X.E.isRight(v);
      put(panel, head,
        h("p", { class: "wen" }, (e.ctx.clause ? "The clause: " : "") + e.ctx.en),
        v ? line(h("mark", { class: right ? "ok" : "bad" }, g.answer)) : null,
        v ? null : h("form", { onsubmit: check }, line(input),
          h("p", { class: "wask" }, "Missing: ", h("b", {}, e.m)),
          R.hint ? h("p", { class: "whint", lang: "la" }, e.h) : null,
          h("div", { class: "btns" }, h("button", { class: "btn", type: "submit" }, "Check"),
            R.hint ? null : h("button", { class: "btn ghost", type: "button", onclick: () => { R.hint = true; redraw(); } }, "Show the dictionary form"),
            h("button", { class: "btn ghost", type: "button", onclick: () => { R.verdict = { status: "miss", gave: true }; redraw(); } }, "I don\u2019t know"))),
        cite,
        v ? [h("div", { class: "wback " + (right ? "ok" : "bad"), role: "status" },
               h("p", { class: "wmean" }, v.status === "ok" ? "Right." : v.status === "alt" ? `Good Latin. The author wrote ${g.answer}.`
                 : v.gave ? `It is ${g.answer}.`
                 : /wrong form/.test(v.msg || "") ? `The right word in the wrong form: you wrote ${R.typed.trim()}, the sentence needs ${g.answer}.`
                 : /spelling/.test(v.msg || "") ? `Nearly: you wrote ${R.typed.trim()}, it is spelled ${g.answer}.`
                 : `You wrote ${R.typed.trim()}. The word is ${g.answer}.`),
               h("p", {}, h("b", { lang: "la" }, e.h), " \u2014 ", e.m),
               !right && e.ctx.part && e.ctx.part.why ? h("p", { class: "wcite" }, e.ctx.part.why) : null,
               right && R.hint ? h("p", { class: "wcite" }, "You had the dictionary form, so it comes back tomorrow without counting as recalled.") : null),
             h("div", { class: "btns" },
               h("button", { class: "btn wgo", type: "button", onclick: () => leave(!!right, right && R.hint ? "helped" : null) }, "Next"),
               right || v.gave ? null : h("button", { class: "btn ghost small", type: "button", onclick: () => leave(true) }, "My word fits too: count it"))] : null);
      return panel;
    }

    /* ───────── the end of a run ───────── */
    function finished() {
      const clean = R.total - R.missed.length, more = LW.counts(X.vocab(), Date.now()).due;
      return h("section", { class: "panel complete" },
        h("div", { class: "big" }, R.total ? "Satis est." : "Nothing to ask."),
        h("p", {}, !R.total ? (R.from ? "You already have every word from this passage." : "No words are owed, and today\u2019s new ones are done.")
          : R.missed.length ? `${R.total} ${R.total === 1 ? "word" : "words"}. ${clean} came straight away.` : `${R.total} ${R.total === 1 ? "word" : "words"}, and every one came straight away.`),
        R.missed.length ? h("ul", { class: "wmissed" }, R.missed.map((k) => { const e = entryOf(X, k); return e ? h("li", {}, h("b", { lang: "la" }, e.h), " ", e.m) : null; })) : null,
        h("div", { class: "btns", style: "justify-content:center" },
          more ? h("button", { class: "btn", type: "button", onclick: () => { start(X); if (a === "from") go("#/words/run"); else draw(); } }, "Another run") : null,
          h("a", { class: more ? "btn ghost" : "btn", href: "#/" }, "Back to today"),
          h("a", { class: "btn ghost", href: "#/words" }, "Your words")));
    }

    function draw() {
      put(root, h("div", { class: "crumb" }, h("a", { href: "#/words" }, "\u2190 Your words")), R.queue.length ? card() : finished());
      requestAnimationFrame(() => (root.querySelector(".wgap") || root.querySelector(".wgo"))?.focus({ preventScroll: true }));
      return root;
    }

    if (a !== "run" && a !== "from") return overview();
    /* Come fresh to a run unless one is already under way from the same place. */
    if (!R || (a === "from" ? R.from !== b : R.from) || !R.queue.length) start(X, a === "from" ? b : null);
    return draw();
  };
})(typeof window !== "undefined" ? window : globalThis);

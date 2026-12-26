/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The Games section: #/games, #/games/crossword/<n>, #/games/wordfind/<n>, and the printed sheets.
 *
 * Every grid is an SVG, on the page and on paper, because browsers leave backgrounds out when
 * they print and would lose the squares. The drawing behind it is made of ordinary images for
 * the same reason. */
(function (global) {
  "use strict";
  const G = global.LGames, NS = "http://www.w3.org/2000/svg";
  const LEVELS = {
    crossword: [["Easy", "About 16 words. English clues, Latin answers, one subject to a puzzle."],
      ["Medium", "About 24 words on a larger grid. The clue is a dictionary entry and a parse; write the form."],
      ["Hard", "About 32 words on the largest grid. Words missing from an author\u2019s lines, crossed with forms to be made from the headword alone."]],
    wordfind: [["Easy", "14 by 14 letters, about 14 words, all reading forwards. The Latin is listed."],
      ["Medium", "18 by 18 letters, 22 words, in all eight directions. The list is in English only."],
      ["Hard", "22 by 22 letters, 28 words, in all eight directions. The list gives a headword and a parse: work out the form, then find it."]],
  };
  const NAMES = { crossword: ["Crossword", "Crosswords"], wordfind: ["Word find", "Word finds"] };
  const setOf = (kind) => (kind === "crossword" ? global.LL.games.crosswords : global.LL.games.finds);

  const svg = (tag, attrs, ...kids) => { const n = document.createElementNS(NS, tag); for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]); n.append(...kids.filter((k) => k !== null && k !== undefined)); return n; };

  /* ───────── the drawing ───────── */
  function scene(h) {
    const img = (src, cls) => h("img", { src: "img/" + src + ".svg?v=2", class: cls, alt: "", "aria-hidden": "true", draggable: "false" });
    return [img("college", "gs-college"), ...["tl", "tr", "bl", "br"].map((c) => img("laurel", "gs-laurel " + c)), img("cicero", "gs-bust")];
  }

  /* ───────── the grids ───────── */
  const S = 36;
  function crossGrid(g, cw, o) {
    const root = svg("svg", { viewBox: `-2 -2 ${cw.w * S + 4} ${cw.h * S + 4}`, class: "gg gg-cross", role: "img", "aria-label": `Crossword, ${cw.words.length} words` });
    for (const [id, c] of g.cells) {
      const x = c.c * S, y = c.r * S, ch = o.answers ? c.ch : (o.fill || {})[id] || "";
      const cls = "sq" + (o.word && o.word.cells.includes(id) ? " in" : "") + (o.at === id ? " at" : "") + (o.bad && o.bad.has(id) ? " bad" : "");
      root.append(svg("g", { class: cls, "data-id": id },
        svg("rect", { x, y, width: S, height: S }),
        c.n ? svg("text", { x: x + 3, y: y + 10.5, class: "num" }, String(c.n)) : null,
        ch ? svg("text", { x: x + S / 2, y: y + S / 2 + 9, class: "let" }, ch) : null));
    }
    return root;
  }
  function findGrid(wf, o) {
    const n = wf.grid.length;
    const root = svg("svg", { viewBox: `-3 -3 ${n * S + 6} ${n * S + 6}`, class: "gg gg-find", role: "img", "aria-label": `Word find, ${n} by ${n} letters` });
    const pill = (a, b, cls) => svg("line", { x1: (a[1] + 0.5) * S, y1: (a[0] + 0.5) * S, x2: (b[1] + 0.5) * S + 0.01, y2: (b[0] + 0.5) * S, class: cls });
    root.append(svg("rect", { x: 0, y: 0, width: n * S, height: n * S, class: "frame" }));
    (o.found || []).forEach((i) => { const c = G.cellsOf(wf.words[i]); root.append(pill(c[0], c[c.length - 1], "ring")); });
    if (o.drag) root.append(pill(o.drag[0], o.drag[1], "ring now"));
    wf.grid.forEach((row, r) => [...row].forEach((ch, c) => root.append(svg("text", { x: (c + 0.5) * S, y: (r + 0.5) * S + 7.5, class: "let" }, ch))));
    if (o.cursor) root.append(svg("rect", { x: o.cursor[1] * S + 2, y: o.cursor[0] * S + 2, width: S - 4, height: S - 4, class: "cursor" }));
    return root;
  }

  /* ───────── on paper ───────── */
  const lengths = (s) => s.split(/\s+/).map((w) => w.replace(/[^A-Za-z]/g, "").length).join(", ");
  /* The larger crosswords take two sheets, the grid and then its clues, so that neither is cramped. */
  function sheets(h, kind, p, n, answers) {
    const head = (extra) => h("header", { class: "gs-head" },
      h("p", {}, `${NAMES[kind][0]} ${n} \u00b7 ${LEVELS[kind][p.level - 1][0]}${extra || ""}${answers ? " \u00b7 answers" : ""}`), h("h2", { lang: "la" }, p.la), p.en ? h("p", {}, p.en) : null);
    const page = (cls, ...kids) => h("section", { class: `gsheet print ${kind} ${cls}` }, scene(h), ...kids, h("footer", {}, "Latin Lab"));
    if (kind === "crossword") {
      const g = G.build(p), big = p.level > 1;
      const col = (title, ws) => h("div", {}, h("h3", {}, title), h("ol", {}, ws.map((w) => h("li", {}, h("b", {}, String(w.n)), h("span", {}, w.clue, answers && !big ? h("strong", {}, " " + w.answer) : ` (${w.answer.length})`)))));
      const clues = h("div", { class: "gs-clues" }, col("Across", g.across), col("Down", g.down));
      const mm = big ? Math.min(172 / p.w, 176 / p.h, 9.6) * p.w : Math.min(150, (p.w / 15) * 150);
      const grid = h("div", { class: "gs-grid", style: `width:${mm.toFixed(1)}mm` }, crossGrid(g, p, { answers }));
      if (!big) return [page("", head(), grid, clues)];
      const first = page("wide", head(), grid);
      return answers ? [first] : [first, page("cluepage lv" + p.level, head(" \u00b7 clues"), clues)];
    }
    const latin = p.level === 1 || answers;
    return [page("lv" + p.level, head(), h("div", { class: "gs-grid" }, findGrid(p, { found: answers ? p.words.map((_, i) => i) : [] })),
      h("div", { class: "gs-words" }, h("ul", {}, p.words.map((w) => h("li", {}, latin ? [h("b", { lang: "la" }, w[0]), " ", p.level === 3 ? `(${w[1].split(":")[0]})` : w[1]] : [w[1], ` (${G.lettersOf(w[0]).length})`]))),
        h("p", { class: "gs-secret" }, answers ? [h("b", { lang: "la" }, p.saying[0]), ` \u2014 ${p.saying[1]} (${p.saying[2]})`]
          : `The first ${G.lettersOf(p.saying[0]).length} unused letters, read line by line, spell a Latin saying (${lengths(p.saying[0])}).`)))];
  }

  /* Build the sheets, wait for the drawings, print, and tidy away. */
  function print(h, X, jobs) {
    document.getElementById("gprint")?.remove();
    const box = h("div", { id: "gprint" }, jobs.flatMap(([kind, n, ans]) => sheets(h, kind, setOf(kind)[n - 1], n, ans)));
    document.body.append(box);
    document.body.classList.add("gprinting");
    const tidy = () => { box.remove(); document.body.classList.remove("gprinting"); global.removeEventListener("afterprint", tidy); };
    global.addEventListener("afterprint", tidy);
    Promise.all([...new Set([...box.querySelectorAll("img")].map((i) => i.src))].map((src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); }))
      .then(() => new Promise((ok) => setTimeout(ok, 60))).then(() => global.print());
  }

  /* ───────── the list ───────── */
  function index(h, X) {
    const root = h("div", { class: "games" }, X.banner(X.art, { overlay: true, eyebrow: "Otium", title: "Games",
      text: "A hundred and twenty crosswords and as many word finds, from easy to hard, with no answer shared between them. Solve them here, or print them and take a pencil." }));
    for (const kind of ["crossword", "wordfind"]) {
      const all = setOf(kind), done = all.filter((p) => (X.get(p.id) || {}).done).length;
      root.append(h("h2", {}, NAMES[kind][1], h("small", {}, ` ${done} of ${all.length} finished`)));
      for (let lv = 1; lv <= 3; lv++) {
        const [name, what] = LEVELS[kind][lv - 1], at = all.map((p, i) => i).filter((i) => all[i].level === lv);
        const ans = h("input", { type: "checkbox" });
        root.append(h("section", { class: "gset" },
          h("div", { class: "gset-head" }, h("div", {}, h("h3", {}, name), h("p", {}, what)),
            h("div", { class: "gset-print" }, h("label", { class: "check" }, ans, " with answers"),
              Array.from({ length: Math.ceil(at.length / 20) }, (_, k) => at.slice(k * 20, k * 20 + 20).map((i) => i + 1)).map((ns) => h("button", { class: "btn ghost small", type: "button", onclick: () => {
                print(h, X, [...ns.map((n) => [kind, n, false]), ...(ans.checked ? ns.map((n) => [kind, n, true]) : [])]);
              } }, `Print ${ns[0]}\u2013${ns[ns.length - 1]}`)))),
          h("ol", { class: "glist", start: String(at[0] + 1) }, at.map((i) => {
            const p = all[i];
            const st = X.get(p.id) || {};
            return h("li", {}, h("a", { href: `#/games/${kind}/${i + 1}` },
              h("span", { class: "gn" }, st.done ? X.ic("check") : String(i + 1)),
              h("span", {}, p.en, p.la !== p.en ? h("small", { lang: "la" }, p.la) : null, p.frank ? h("em", { class: "gfrank" }, "Explicit") : null),
              !st.done && (st.fill || (st.found || []).length) ? h("i", {}, "started") : null));
          }))));
      }
    }
    root.append(X.iconRail("games"));
    return root;
  }

  /* ───────── the frame round a puzzle being played ───────── */
  function frame(h, X, kind, n, p, body, tools) {
    const all = setOf(kind);
    return h("div", { class: "games gplay" },
      h("div", { class: "crumb" }, h("a", { href: "#/games" }, "\u2190 Games")),
      h("section", { class: "gsheet play " + kind }, scene(h),
        h("header", { class: "gs-head" }, h("p", {}, `${NAMES[kind][0]} ${n} \u00b7 ${LEVELS[kind][p.level - 1][0]}`), h("h1", { lang: "la" }, p.la), h("p", {}, p.en, p.frank ? " \u00b7 Explicit" : "")), body),
      h("div", { class: "btns gtools" }, tools,
        h("span", { class: "grow" }),
        h("button", { class: "btn", type: "button", onclick: () => print(h, X, [[kind, n, false]]) }, "Print"),
        h("button", { class: "btn ghost", type: "button", onclick: () => print(h, X, [[kind, n, false], [kind, n, true]]) }, "Print with answers")),
      h("div", { class: "btns" },
        n > 1 ? h("a", { class: "btn ghost small", href: `#/games/${kind}/${n - 1}` }, "\u2190 Previous") : null,
        h("span", { class: "grow" }),
        n < all.length ? h("a", { class: "btn ghost small", href: `#/games/${kind}/${n + 1}` }, "Next \u2192") : null));
  }
  const cheer = (h, gain, extra) => h("div", { class: "gwin", role: "status" }, h("b", {}, "Perfectum est."), gain ? ` +${gain} XP. ` : " ", extra || "");

  /* ───────── crossword ───────── */
  function crossword(h, X, n) {
    const cw = setOf("crossword")[n - 1], g = G.build(cw), saved = X.get(cw.id) || {};
    if (saved.solved && !saved.fill) saved.fill = Object.fromEntries([...g.cells].map(([id, c]) => [id, c.ch]));   // only the mark is kept
    const st = { fill: Object.assign({}, saved.fill), word: g.across[0] || g.words[0], at: null, bad: null, helped: !!saved.helped, won: null };
    st.at = st.word.cells[0];
    const holder = h("div", { class: "gs-grid", style: `width:${cw.level > 1 ? 100 : Math.min(100, (cw.w / 15) * 100).toFixed(1)}%;--cols:${cw.w}` }), scroller = h("div", { class: "gscroll" }, holder);
    const now = h("p", { class: "gnow", "aria-live": "polite" }), note = h("div", {});
    /* The keyboard on a phone only opens for a real field, so one sits over the grid unseen. */
    const field = h("input", { class: "gfield", type: "text", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", "aria-label": "Type a letter; arrow keys move" });
    const clueEls = new Map();
    const store = () => X.put(cw.id, Object.assign({ helped: st.helped, done: (X.get(cw.id) || {}).done }, G.solved(g, st.fill) ? { solved: 1 } : { fill: st.fill }));

    function draw() {
      holder.replaceChildren(crossGrid(g, cw, st), field);
      const c = g.cells.get(st.at);
      field.style.left = (c.c / cw.w) * 100 + "%"; field.style.top = (c.r / cw.h) * 100 + "%";
      now.replaceChildren(h("b", {}, `${st.word.n} ${st.word.down ? "down" : "across"}`), ` ${st.word.clue} (${st.word.answer.length})`);
      for (const [w, el] of clueEls) { el.classList.toggle("on", w === st.word); el.classList.toggle("full", w.cells.every((id) => st.fill[id])); }
    }
    const focus = () => {
      field.focus({ preventScroll: true });
      /* A large grid is wider than a phone: keep the square being filled in view. */
      const x = field.offsetLeft, w = scroller.clientWidth, cell = holder.clientWidth / cw.w;
      if (x < scroller.scrollLeft + cell) scroller.scrollLeft = x - cell * 2; else if (x > scroller.scrollLeft + w - cell * 2) scroller.scrollLeft = x - w + cell * 3;
    };
    function goTo(id, prefer) {
      const c = g.cells.get(id), ws = c.words.map((i) => g.words[i]);
      st.word = prefer && ws.includes(prefer) ? prefer : ws.includes(st.word) && id !== st.at ? st.word : id === st.at && ws.length > 1 ? ws.find((w) => w !== st.word) : ws.find((w) => w.down === st.word.down) || ws[0];
      st.at = id; draw(); focus();
    }
    const along = (d) => { const i = st.word.cells.indexOf(st.at) + d; if (i >= 0 && i < st.word.cells.length) st.at = st.word.cells[i]; };
    function after() {
      store();
      if (G.solved(g, st.fill) && !st.won) { st.won = true; note.replaceChildren(cheer(h, X.win(cw.id, st.helped, cw.level))); }
      draw();
    }
    function type(ch) {
      const up = ch.normalize("NFD").replace(/[^A-Za-z]/g, "").slice(-1).toUpperCase();
      if (!up) return;
      st.fill[st.at] = up; st.bad = null; along(1); after(); focus();
    }
    field.addEventListener("input", () => { const v = field.value; field.value = ""; type(v); });
    field.addEventListener("keydown", (e) => {
      const arrow = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (arrow) { e.preventDefault(); const id = G.step(g, st.at, ...arrow); if (id) { const w = g.cells.get(id).words.map((i) => g.words[i]).find((x) => x.down === !!arrow[0]); goTo(id, w); } }
      else if (e.key === "Backspace") { e.preventDefault(); st.bad = null; if (st.fill[st.at]) delete st.fill[st.at]; else { along(-1); delete st.fill[st.at]; } after(); focus(); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const l = [...g.across, ...g.down], w = l[(l.indexOf(st.word) + (e.shiftKey ? l.length - 1 : 1)) % l.length]; st.word = w; st.at = w.cells[0]; draw(); focus(); }
    });
    holder.addEventListener("click", (e) => { const sq = e.target.closest && e.target.closest(".sq"); if (sq) goTo(sq.getAttribute("data-id")); else if (e.target === field) goTo(st.at); });

    const col = (title, ws) => h("div", {}, h("h3", {}, title), h("ol", {}, ws.map((w) => {
      const b = h("button", { type: "button", onclick: () => { st.word = w; st.at = w.cells.find((id) => !st.fill[id]) || w.cells[0]; draw(); focus(); } }, h("b", {}, String(w.n)), h("span", {}, `${w.clue} (${w.answer.length})`));
      clueEls.set(w, b);
      return h("li", {}, b);
    })));
    const body = [now, scroller, note, h("div", { class: "gs-clues lv" + cw.level }, col("Across", g.across), col("Down", g.down))];
    const tools = [
      h("button", { class: "btn ghost", type: "button", onclick: () => {
        st.bad = new Set([...g.cells].filter(([id, c]) => st.fill[id] && !G.same(st.fill[id], c.ch)).map(([id]) => id));
        const left = [...g.cells].filter(([id]) => !st.fill[id]).length;
        X.toast(st.bad.size ? `${st.bad.size} wrong, marked in red.` : left ? `Nothing wrong so far. ${left} squares to go.` : "All correct."); draw(); focus();
      } }, "Check"),
      h("button", { class: "btn ghost", type: "button", onclick: () => { st.helped = true; st.word.cells.forEach((id) => { st.fill[id] = g.cells.get(id).ch; }); st.bad = null; after(); focus(); } }, "Show this word"),
      h("button", { class: "btn ghost", type: "button", onclick: () => { if (!Object.keys(st.fill).length || confirm("Clear the whole grid?")) { X.clear(cw.id); X.route(); } } }, "Start again")];
    draw();
    if (saved.done && G.solved(g, st.fill)) { st.won = true; note.replaceChildren(cheer(h, 0)); }
    return frame(h, X, "crossword", n, cw, body, tools);
  }

  /* ───────── word find ───────── */
  function wordfind(h, X, n) {
    const wf = setOf("wordfind")[n - 1], saved = X.get(wf.id) || {}, size = wf.grid.length;
    const st = { found: saved.solved ? wf.words.map((_, i) => i) : (saved.found || []).slice(), drag: null, from: null, cursor: null, latin: wf.level === 1, helped: !!saved.helped };
    const holder = h("div", { class: "gs-grid gfind", tabindex: "0", role: "application", "aria-label": "Word find grid. Drag across a word, or tap its first and last letters. With a keyboard, arrows move and Enter marks each end." });
    const list = h("div", { class: "gs-words" }), note = h("div", {});
    const store = () => X.put(wf.id, Object.assign({ helped: st.helped, done: (X.get(wf.id) || {}).done }, st.found.length === wf.words.length ? { solved: 1 } : { found: st.found }));
    function words() {
      list.replaceChildren(
        h("p", { class: "gcount" }, `${st.found.length} of ${wf.words.length} found`),
        h("ul", {}, wf.words.map((w, i) => { const got = st.found.includes(i); return h("li", { class: got ? "got" : "" }, st.latin || got ? [h("b", { lang: "la" }, w[0]), " " + w[1]] : `${w[1]} (${G.lettersOf(w[0]).length})`); })),
        h("p", { class: "gs-secret" }, st.found.length === wf.words.length
          ? ["The leftover letters begin: ", h("b", { lang: "la" }, wf.saying[0]), ` \u2014 ${wf.saying[1]} (${wf.saying[2]})`]
          : `When every word is found, the first ${G.lettersOf(wf.saying[0]).length} unused letters, read line by line, spell a Latin saying (${lengths(wf.saying[0])}).`));
    }
    const draw = () => holder.replaceChildren(findGrid(wf, st));
    function finish(quiet) {
      if (st.found.length === wf.words.length) note.replaceChildren(cheer(h, quiet ? 0 : X.win(wf.id, st.helped, wf.level)));
    }
    function tryWord(a, b) {
      const i = G.wordAt(wf, a, b);
      if (i >= 0 && !st.found.includes(i)) { st.found.push(i); store(); words(); finish(); return true; }
      return i >= 0;
    }
    const cell = (e) => {
      const box = holder.firstChild.getBoundingClientRect(), u = box.width / (size * S + 6);
      const c = Math.floor(((e.clientX - box.left) / u - 3) / S), r = Math.floor(((e.clientY - box.top) / u - 3) / S);
      return r >= 0 && c >= 0 && r < size && c < size ? [r, c] : null;
    };
    /* A drag marks a word in one go; a tap on each end does the same, for a thumb or a tremor. */
    let down = null;
    holder.addEventListener("pointerdown", (e) => { const at = cell(e); if (!at) return; e.preventDefault(); holder.setPointerCapture(e.pointerId); down = at; st.cursor = null; st.drag = [st.from || at, at]; draw(); });
    holder.addEventListener("pointermove", (e) => { if (!down) return; const at = cell(e); if (at && G.run(down, at)) { if (at[0] !== down[0] || at[1] !== down[1]) st.from = null; st.drag = [st.from || down, at]; draw(); } });
    const up = (e) => {
      if (!down) return;
      const at = cell(e) || (st.drag && st.drag[1]) || down, moved = at[0] !== down[0] || at[1] !== down[1];
      if (moved) { tryWord(down, st.drag ? st.drag[1] : at); st.from = null; st.drag = null; }
      else if (st.from && (st.from[0] !== at[0] || st.from[1] !== at[1])) { if (tryWord(st.from, at)) { st.from = null; st.drag = null; } else { st.from = at; st.drag = [at, at]; } }
      else if (st.from) { st.from = null; st.drag = null; }
      else { st.from = at; st.drag = [at, at]; }
      down = null; draw();
    };
    holder.addEventListener("pointerup", up);
    holder.addEventListener("pointercancel", () => { down = null; st.drag = null; draw(); });
    holder.addEventListener("keydown", (e) => {
      const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (d) { e.preventDefault(); const c = st.cursor || [0, 0]; st.cursor = st.cursor ? [Math.max(0, Math.min(size - 1, c[0] + d[0])), Math.max(0, Math.min(size - 1, c[1] + d[1]))] : c; if (st.from && G.run(st.from, st.cursor)) st.drag = [st.from, st.cursor]; draw(); }
      else if ((e.key === "Enter" || e.key === " ") && st.cursor) { e.preventDefault(); if (!st.from) { st.from = st.cursor; st.drag = [st.from, st.from]; } else { tryWord(st.from, st.cursor); st.from = null; st.drag = null; } draw(); }
      else if (e.key === "Escape") { st.from = null; st.drag = null; draw(); }
    });
    const latinBtn = wf.level === 1 ? null : h("button", { class: "btn ghost", type: "button", onclick: () => { st.latin = !st.latin; latinBtn.textContent = st.latin ? "Hide the Latin" : "Show the Latin"; words(); } }, "Show the Latin");
    const tools = [latinBtn,
      h("button", { class: "btn ghost", type: "button", onclick: () => { const i = wf.words.findIndex((_, k) => !st.found.includes(k)); if (i < 0) return; st.helped = true; st.found.push(i); store(); words(); draw(); finish(); X.toast(`${wf.words[i][0]}: ${wf.words[i][1]}`); } }, "Find one for me"),
      h("button", { class: "btn ghost", type: "button", onclick: () => { if (!st.found.length || confirm("Start this one again?")) { X.clear(wf.id); X.route(); } } }, "Start again")];
    draw(); words(); finish(true);
    return frame(h, X, "wordfind", n, wf, [holder, note, list], tools);
  }

  global.GamesView = function (h, X, a, b) {
    const n = parseInt(b, 10);
    if (NAMES[a] && n >= 1 && n <= setOf(a).length) return a === "crossword" ? crossword(h, X, n) : wordfind(h, X, n);
    return index(h, X);
  };
})(typeof window !== "undefined" ? window : globalThis);

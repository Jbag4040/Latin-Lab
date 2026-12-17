/* Latin Lab — UI. No framework, no build step, no network calls. */
(function () {
  "use strict";

  const PASSAGES = window.PASSAGES;
  const E = window.Engine;
  const app = document.getElementById("app");
  const statsEl = document.getElementById("stats");

  const CATS = {
    vocab: "Vocabulary",
    verb: "Verb forms (tense, person, voice)",
    case: "Cases & agreement",
    syntax: "Clauses & constructions",
  };
  const LEVELS = ["", "Beginner", "Intermediate", "Advanced"];
  const TYPES = { history: "History & letters", fiction: "Fiction & epic" };

  /* ───────── tiny DOM helper ───────── */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, "");
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }

  /* ───────── lookup tables ───────── */
  const byId = new Map(PASSAGES.map((p) => [p.id, p]));
  const sentenceIndex = new Map(); // sid -> {passage, idx}
  for (const p of PASSAGES) p.sentences.forEach((s, i) => sentenceIndex.set(s.id, { passage: p, idx: i, sentence: s }));

  /* ───────── persistence ───────── */
  const KEY = "latinlab.v1";
  const blank = () => ({ xp: 0, streak: 0, lastDay: null, best: {}, weak: {}, stats: { vocab: { r: 0, w: 0 }, verb: { r: 0, w: 0 }, case: { r: 0, w: 0 }, syntax: { r: 0, w: 0 } } });
  let state = blank();
  let canSave = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = Object.assign(blank(), JSON.parse(raw));
  } catch (e) { canSave = false; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { canSave = false; }
  }
  const dayStr = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function touchStreak() {
    const now = new Date();
    const today = dayStr(now);
    if (state.lastDay === today) return;
    const y = new Date(now); y.setDate(y.getDate() - 1);
    state.streak = state.lastDay === dayStr(y) ? state.streak + 1 : 1;
    state.lastDay = today;
  }

  /* ───────── session (in-memory, per sentence) ───────── */
  const session = {};
  const sess = (sid) => (session[sid] = session[sid] || { text: "", result: null, hints: new Set(), over: new Set(), revealed: false, openHint: null });

  /* ───────── header stats ───────── */
  function renderStats() {
    const r = E.rankFor(state.xp);
    const pct = r.next ? Math.min(100, Math.round(((state.xp - r.floor) / (r.next.at - r.floor)) * 100)) : 100;
    statsEl.replaceChildren(
      h("span", { class: "pill", title: r.next ? `${r.next.at - state.xp} XP to ${r.next.name}` : "Top rank" },
        `${r.name} · ${state.xp} XP`, h("span", { class: "rankbar", "aria-hidden": "true" }, h("i", { style: `width:${pct}%` }))),
      h("span", { class: "pill", title: "Consecutive days practiced" }, `Streak ${state.streak}`)
    );
  }

  function toast(msg) {
    const t = h("div", { class: "toast", role: "status" }, msg);
    document.body.append(t);
    setTimeout(() => t.remove(), 2400);
  }

  /* ───────── routing ───────── */
  function parse() {
    const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
    return { name: parts[0] || "library", a: parts[1], b: parts[2] };
  }
  let lastRoute = "";
  function route() {
    const r = parse();
    // Pin the sentence number into the URL so re-renders never jump to a different sentence.
    if (r.name === "passage" && byId.has(r.a) && r.b === undefined) {
      location.replace(`#/passage/${r.a}/${firstTodo(byId.get(r.a))}`);
      return;
    }
    const key = r.name + "/" + (r.a || "");
    const changed = key !== lastRoute;
    lastRoute = key;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === (r.name === "passage" ? "library" : r.name);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    let view;
    if (r.name === "passage" && byId.has(r.a)) view = passageView(byId.get(r.a), r.b);
    else if (r.name === "journal") view = journalView();
    else if (r.name === "about") view = aboutView();
    else view = libraryView();
    app.replaceChildren(view);
    renderStats();
    if (changed) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", route);

  /* ───────── library ───────── */
  const filter = { type: "all", level: 0 };
  function chipRow(label, opts, current, onPick) {
    return h("div", { class: "chips", role: "group", "aria-label": label },
      h("span", {}, label),
      opts.map(([val, text]) =>
        h("button", { class: "chip", type: "button", "aria-pressed": String(current === val), onclick: () => { onPick(val); route(); } }, text)));
  }
  function passageStats(p) {
    let done = 0, sum = 0, n = 0;
    p.sentences.forEach((s) => {
      const b = state.best[s.id];
      if (b) { n++; sum += b.pct; if (b.pct >= 60) done++; }
    });
    return { done, total: p.sentences.length, avg: n ? Math.round(sum / n) : null };
  }
  function libraryView() {
    const list = PASSAGES.filter((p) => (filter.type === "all" || p.type === filter.type) && (!filter.level || p.level === filter.level));
    const sentences = PASSAGES.reduce((n, p) => n + p.sentences.length, 0);
    return h("div", {},
      h("section", { class: "hero" },
        h("h1", {}, "Translate the real thing."),
        h("p", {}, `Real Latin from the people who wrote it: generals, orators, novelists and poets. Translate a sentence in your own words and the lab marks it chunk by chunk, showing exactly what went wrong and why. ${PASSAGES.length} passages, ${sentences} sentences, no flashcards.`)),
      h("div", { class: "filters" },
        chipRow("Genre", [["all", "All"], ["history", TYPES.history], ["fiction", TYPES.fiction]], filter.type, (v) => (filter.type = v)),
        chipRow("Level", [[0, "Any"], [1, "Beginner"], [2, "Intermediate"], [3, "Advanced"]], filter.level, (v) => (filter.level = v))),
      list.length
        ? h("div", { class: "grid" }, list.map(card))
        : h("div", { class: "empty" }, "Nothing matches those filters yet."));
  }
  function card(p) {
    const st = passageStats(p);
    return h("a", { class: "card", href: `#/passage/${p.id}` },
      h("h3", {}, p.title),
      h("div", { class: "byline" }, `${p.author} · ${p.work} · ${p.date}`),
      h("p", { class: "blurb" }, p.blurb),
      h("div", { class: "meta" },
        h("span", { class: `tag ${p.type}` }, p.type === "history" ? "History" : "Fiction"),
        h("span", { class: "level", title: LEVELS[p.level] }, "●".repeat(p.level) + "○".repeat(3 - p.level), " ", h("span", { style: "letter-spacing:0" }, LEVELS[p.level]))),
      h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(st.total), "aria-valuenow": String(st.done), "aria-label": "Sentences completed" },
        h("i", { style: `width:${(100 * st.done) / st.total}%` })),
      h("div", { class: "small" }, `${st.done}/${st.total} sentences done` + (st.avg != null ? ` · avg ${st.avg}%` : "")));
  }

  /* ───────── passage view ───────── */
  function passageView(p, idxRaw) {
    let idx = parseInt(idxRaw, 10);
    const complete = idxRaw === "done";
    if (isNaN(idx) || idx < 0 || idx >= p.sentences.length) idx = firstTodo(p);
    const root = h("div", {});
    root.append(
      h("div", { class: "crumb" }, h("a", { href: "#/" }, "← Library")),
      h("header", { class: "passage-head" },
        h("h1", {}, p.title),
        h("div", { class: "byline" }, `${p.author} · ${p.work} · ${p.date} · ${LEVELS[p.level]}`)));

    if (complete) { root.append(completeView(p)); return root; }

    root.append(idx === 0
      ? h("div", { class: "setup" }, p.setup)
      : h("details", { class: "setup" }, h("summary", {}, "Background"), h("p", { style: "margin-top:8px" }, p.setup)));

    const steps = h("ol", { class: "steps", "aria-label": "Sentences" });
    p.sentences.forEach((s, i) => {
      const b = state.best[s.id];
      steps.append(h("li", {}, h("button", {
        type: "button",
        class: b && b.pct >= 60 ? "done" : "",
        "aria-current": i === idx ? "step" : null,
        "aria-label": `Sentence ${i + 1}` + (b ? `, best ${b.pct}%` : ""),
        onclick: () => (location.hash = `#/passage/${p.id}/${i}`),
      }, String(i + 1))));
    });
    root.append(steps, sentencePanel(p, idx));
    return root;
  }
  function firstTodo(p) {
    const i = p.sentences.findIndex((s) => !state.best[s.id] || state.best[s.id].pct < 60);
    return i === -1 ? 0 : i;
  }

  function sentencePanel(p, idx) {
    const s = p.sentences[idx];
    const ss = sess(s.id);
    const checked = !!ss.result;
    const panel = h("section", { class: "panel" });

    /* Latin line */
    const line = h("p", { class: "latin", lang: "la" });
    const hintBox = h("div", { class: "hintbox", "aria-live": "polite" });
    const showHint = (i) => {
      const part = s.parts[i];
      hintBox.replaceChildren(h("span", { class: "la" }, part.la), " — ", part.hint);
    };
    if (ss.openHint != null) showHint(ss.openHint);
    else hintBox.textContent = checked ? "Tap any chunk of the Latin to jump to its explanation." : "Tap any underlined chunk for a hint. The first time you open a hint on a chunk costs 2 XP.";

    s.parts.forEach((part, i) => {
      const st = checked ? ss.result.results[i].status : null;
      const overridden = ss.over.has(i);
      const cls = "chunk" + (checked ? ` static ${overridden ? "ok" : st}` : ss.openHint === i ? " open" : "");
      const btn = h("button", {
        type: "button", class: cls,
        onclick: () => {
          if (checked) {
            const target = document.getElementById(`part-${s.id}-${i}`);
            if (target) { target.scrollIntoView({ behavior: "smooth", block: "center" }); target.querySelector("summary")?.focus({ preventScroll: true }); }
            return;
          }
          if (!part.ungraded) ss.hints.add(i);
          ss.openHint = i;
          showHint(i);
          line.querySelectorAll(".chunk").forEach((c, j) => c.classList.toggle("open", j === i));
          updateHintCount();
        },
      }, part.la);
      line.append(btn, " ");
    });
    panel.append(h("h2", {}, `Sentence ${idx + 1} of ${p.sentences.length}`), line, hintBox);

    const hintNote = h("div", { class: "hint-note" });
    const updateHintCount = () => {
      hintNote.textContent = ss.hints.size ? `Hints used: ${ss.hints.size} (−${2 * ss.hints.size} XP)` : "";
    };
    updateHintCount();
    panel.append(hintNote);

    /* input */
    const ta = h("textarea", {
      id: "answer", rows: "3", spellcheck: "true", autocomplete: "off", autocapitalize: "sentences",
      placeholder: "Write your English translation here…",
      "aria-label": "Your English translation",
      oninput: (e) => (ss.text = e.target.value),
      onkeydown: (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); doCheck(); } },
    });
    ta.value = ss.text;
    panel.append(h("label", { class: "ans", for: "answer" }, "Your translation"), ta);

    const doCheck = () => {
      if (E.norm(ss.text).split(" ").filter(Boolean).length < 2) { toast("Write a translation first."); ta.focus(); return; }
      ss.result = E.gradeSentence(s, ss.text);
      ss.over = new Set();
      recordAttempt(s, ss);
      route();
      requestAnimationFrame(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };

    const btns = h("div", { class: "btns" });
    btns.append(h("button", { class: "btn", type: "button", onclick: doCheck }, checked ? "Check again" : "Check translation"));
    if (!checked) {
      btns.append(h("button", { class: "btn ghost", type: "button", onclick: () => { ss.revealed = true; route(); } }, "Show a model translation (0 XP)"));
    }
    if (idx > 0) btns.append(h("span", { class: "grow" }), h("a", { class: "btn ghost small", href: `#/passage/${p.id}/${idx - 1}` }, "← Previous"));
    panel.append(btns);

    if (ss.revealed && !checked) panel.append(modelBox(s, "Model translation. No XP for this attempt, but you can still write your own and see what it missed."));
    if (checked) panel.append(resultView(p, idx, s, ss));
    return panel;
  }

  function modelBox(s, label) {
    return h("div", { class: "model" }, h("h3", {}, label || "A good translation"), h("p", {}, s.model));
  }

  function xpFor(res, ss) {
    const auto = res.results.filter((r, i) => r.status === "ok" && !ss.over.has(i)).length;
    const raw = 10 * auto + 5 * ss.over.size - 2 * ss.hints.size;
    return ss.revealed ? 0 : Math.max(0, raw);
  }

  function recordAttempt(s, ss) {
    touchStreak();
    const res = ss.result;
    res.results.forEach((r, i) => {
      const part = s.parts[i];
      if (r.status === "skip") return;
      const k = `${s.id}:${i}`;
      if (r.status === "ok") {
        state.stats[part.cat].r++;
        if (state.weak[k]) state.weak[k].resolved = true;
      } else {
        state.stats[part.cat].w++;
        const w = state.weak[k] || { sid: s.id, idx: i, misses: 0, resolved: false };
        w.misses++; w.resolved = false;
        state.weak[k] = w;
      }
    });
    awardXp(s, ss);
    save();
    renderStats();
  }

  function awardXp(s, ss) {
    const res = ss.result;
    const pct = Math.min(100, Math.round((100 * (res.right + ss.over.size)) / res.total));
    const xp = xpFor(res, ss);
    const prev = state.best[s.id] || { pct: 0, xp: 0, attempts: 0 };
    const gain = Math.max(0, xp - prev.xp);
    state.xp += gain;
    state.best[s.id] = { pct: Math.max(prev.pct, pct), xp: Math.max(prev.xp, xp), attempts: prev.attempts + (ss._counted === res ? 0 : 1) };
    ss._counted = res;
    ss.lastGain = gain;
  }

  function resultView(p, idx, s, ss) {
    const res = ss.result;
    const right = res.right + ss.over.size;
    const percent = Math.round((100 * right) / res.total);
    const [head, sub] = E.verdict(percent);
    const color = percent >= 80 ? "var(--good)" : percent >= 50 ? "var(--gold)" : "var(--bad)";

    const wrap = h("div", { id: "result", tabindex: "-1" });
    wrap.append(
      h("hr", { style: "border:none;border-top:1px solid var(--line);margin:22px 0 16px" }),
      h("div", { class: "result-top" },
        h("div", { class: "ring", style: `--p:${percent};--c:${color}`, role: "img", "aria-label": `${percent} percent` }, h("span", {}, percent + "%")),
        h("div", { class: "verdict" },
          h("h2", {}, head), h("p", {}, sub),
          h("div", { class: "xp" }, ss.revealed ? "Model translation was revealed: no XP this time." : ss.lastGain ? `+${ss.lastGain} XP` : "No new XP (your best score for this sentence still stands).")),
      ),
      h("p", { class: "mine" }, "You wrote: ", h("q", {}, ss.text.trim())));

    const list = h("ol", { class: "parts" });
    res.results.forEach((r, i) => {
      if (r.status === "skip") return;
      const part = s.parts[i];
      const over = ss.over.has(i);
      const status = over ? "overridden" : r.status;
      const label = over ? "Counted (your call)" : r.status === "ok" ? "Correct" : r.status === "wrong" ? "Mistake" : "Missing";
      const li = h("li", { class: `part ${status}`, id: `part-${s.id}-${i}` });
      li.append(h("header", {},
        h("span", { class: "la", lang: "la" }, part.la),
        h("span", { class: "status" }, label),
        h("span", { class: "cat" }, CATS[part.cat])));
      li.append(h("div", { class: "expect" }, "Looking for: ", h("b", {}, part.concept)));
      if (r.status === "wrong") li.append(h("div", { class: "problem" }, r.msg));
      if (r.status === "miss") li.append(h("div", { class: "problem" }, `I couldn’t find “${part.concept}” in your answer. ${part.hint}`));
      (r.tips || []).forEach((t) => li.append(h("div", { class: "tip" }, "Style note: " + t)));
      li.append(h("details", { open: r.status !== "ok" }, h("summary", {}, "Why?"), h("p", {}, part.why)));
      if (r.status !== "ok" && !over) {
        li.append(h("div", { class: "btns", style: "margin-top:6px" },
          h("button", { class: "btn ghost small", type: "button", title: "Use this if your wording is right but the grader didn’t recognize it", onclick: () => override(s, ss, i) }, "My wording is right: count it")));
      }
      list.append(li);
    });
    wrap.append(list, modelBox(s));

    const next = h("div", { class: "btns", style: "margin-top:18px" });
    next.append(h("button", { class: "btn ghost", type: "button", onclick: () => { ss.result = null; route(); document.getElementById("answer")?.focus(); } }, "Edit & try again"));
    const last = idx === p.sentences.length - 1;
    next.append(h("a", { class: "btn", href: last ? `#/passage/${p.id}/done` : `#/passage/${p.id}/${idx + 1}` }, last ? "Finish passage →" : "Next sentence →"));
    wrap.append(next);
    return wrap;
  }

  function override(s, ss, i) {
    ss.over.add(i);
    const part = s.parts[i];
    state.stats[part.cat].w = Math.max(0, state.stats[part.cat].w - 1);
    state.stats[part.cat].r++;
    const k = `${s.id}:${i}`;
    if (state.weak[k]) state.weak[k].resolved = true;
    // recompute best/xp using the override-aware formula
    const prev = state.best[s.id];
    const res = ss.result;
    const pct = Math.min(100, Math.round((100 * (res.right + ss.over.size)) / res.total));
    const xp = xpFor(res, ss);
    const gain = Math.max(0, xp - (prev ? prev.xp : 0));
    state.xp += gain;
    ss.lastGain = (ss.lastGain || 0) + gain;
    state.best[s.id] = { pct: Math.max(prev ? prev.pct : 0, pct), xp: Math.max(prev ? prev.xp : 0, xp), attempts: prev ? prev.attempts : 1 };
    save();
    route();
    document.getElementById(`part-${s.id}-${i}`)?.scrollIntoView({ block: "center" });
  }

  function completeView(p) {
    const st = passageStats(p);
    return h("section", { class: "panel complete" },
      h("div", { class: "big" }, "Perfectum est."),
      h("p", {}, `${p.title} done: ${st.done}/${st.total} sentences passed` + (st.avg != null ? `, average ${st.avg}%.` : ".")),
      h("div", { class: "setup", style: "text-align:left" }, h("b", {}, "Afterword. "), p.afterword),
      h("div", { class: "btns", style: "justify-content:center" },
        h("a", { class: "btn ghost", href: `#/passage/${p.id}/0` }, "Replay"),
        h("a", { class: "btn", href: "#/" }, "Pick another passage")));
  }

  /* ───────── journal ───────── */
  function journalView() {
    const root = h("div", {});
    root.append(h("h1", {}, "Mistake Journal"), h("p", { class: "hero" }, "Every slip is logged here, grouped by what went wrong. A mistake leaves the list once you get that chunk right."));

    const rows = Object.keys(CATS).map((k) => {
      const { r, w } = state.stats[k];
      const total = r + w;
      return { k, r, w, total, rate: total ? Math.round((100 * r) / total) : null };
    });
    const any = rows.some((x) => x.total);
    if (!any) {
      root.append(h("div", { class: "empty" }, "Nothing yet. Translate a sentence and your accuracy by skill will appear here.", h("div", { class: "btns", style: "justify-content:center" }, h("a", { class: "btn", href: "#/" }, "Start translating"))));
      return root;
    }
    root.append(h("h2", {}, "Accuracy by skill"));
    const bars = h("div", { class: "bars" });
    rows.forEach((x) => bars.append(h("div", { class: "bar" },
      h("span", {}, CATS[x.k]),
      h("div", { class: "track", "aria-hidden": "true" }, h("i", { class: "r", style: `width:${x.total ? (100 * x.r) / x.total : 0}%` }), h("i", { class: "w", style: `width:${x.total ? (100 * x.w) / x.total : 0}%` })),
      h("span", { class: "num" }, x.total ? `${x.rate}% (${x.total})` : "—"))));
    root.append(bars);

    const worst = rows.filter((x) => x.total >= 4).sort((a, b) => a.rate - b.rate)[0];
    if (worst && worst.rate < 100) root.append(h("p", {}, "Biggest weak spot so far: ", h("b", {}, CATS[worst.k]), ` (${worst.rate}% correct).`));

    const weak = Object.values(state.weak).filter((w) => !w.resolved && sentenceIndex.has(w.sid)).sort((a, b) => b.misses - a.misses);
    root.append(h("h2", {}, `To review (${weak.length})`));
    if (!weak.length) root.append(h("div", { class: "empty" }, "No open mistakes. Suspiciously good."));
    else {
      const list = h("div", { class: "weak" });
      weak.slice(0, 40).forEach((w) => {
        const { passage, idx, sentence } = sentenceIndex.get(w.sid);
        const part = sentence.parts[w.idx];
        list.append(h("div", { class: "part wrong" },
          h("header", {}, h("span", { class: "la", lang: "la" }, part.la), h("span", { class: "status" }, `missed ×${w.misses}`), h("span", { class: "cat" }, CATS[part.cat])),
          h("div", { class: "expect" }, `${passage.author}, ${passage.work} · should be: `, h("b", {}, part.concept)),
          h("details", {}, h("summary", {}, "Why?"), h("p", {}, part.why)),
          h("div", { class: "btns", style: "margin-top:6px" }, h("a", { class: "btn small", href: `#/passage/${passage.id}/${idx}` }, "Practice this sentence"))));
      });
      root.append(list);
    }
    return root;
  }

  /* ───────── about ───────── */
  function aboutView() {
    return h("div", { class: "about" },
      h("h1", {}, "About Latin Lab"),
      h("p", {}, "Latin Lab teaches Latin the slow, honest way: by translating real sentences. There are no flashcards and no gamified word-matching. You write an English translation, and the lab checks it chunk by chunk."),
      h("h2", {}, "How the marking works"),
      h("ul", {},
        h("li", {}, "Each sentence is cut into chunks (a verb, a noun phrase, a clause). Every chunk has a list of acceptable English renderings and a list of known traps: wrong tense, wrong person, false friends, ablative of respect read as ‘by’, and so on."),
        h("li", {}, "Your answer is searched for each chunk. Correct chunks turn green; mistakes turn red with a specific explanation; chunks that are simply missing say what the Latin was asking for."),
        h("li", {}, "Because it is keyword-based, not a language model, it can miss valid phrasings. If you’re confident you’re right, press ‘My wording is right: count it’. It’s an honor system."),
        h("li", {}, "The Mistake Journal tracks which kinds of errors you make most, so you can see whether you are weak on cases, verb forms, vocabulary or clause structure.")),
      h("h2", {}, "Ranks"),
      h("p", {}, "You earn XP for each chunk you get right (hints and revealing the model answer cost XP). Ranks run from ", E.RANKS.map((r) => r[1]).join(" → "), ". XP for a sentence only counts once, for your best attempt, so retrying is for learning rather than farming."),
      h("h2", {}, "Texts"),
      h("p", {}, "All passages are short excerpts of ancient Latin, in the public domain. English explanations and model translations are original. Passages are chosen from both history (Caesar, Cicero, Tacitus, Pliny, Suetonius, Augustine) and fiction and epic (Apuleius, Virgil, Ovid)."),
      h("h2", {}, "Your data"),
      h("p", {}, canSave ? "Your progress is stored only in this browser (localStorage). Nothing is sent anywhere." : "Your browser is blocking storage, so progress won’t persist after you close the tab."),
      h("div", { class: "danger" }, h("button", { class: "btn ghost", type: "button", onclick: () => {
        if (confirm("Erase all progress, XP and mistakes stored in this browser?")) { state = blank(); Object.keys(session).forEach((k) => delete session[k]); save(); route(); toast("Progress erased."); }
      } }, "Reset all progress")));
  }

  route();
})();

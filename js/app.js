/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Latin Lab — UI. No framework, no build step. The only calls out are account sync and the
   photographs; see "Your data" on the About page, and keep it true. */
(function () {
  "use strict";

  const E = window.Engine;
  const PASSAGES = window.LL.passages.map(E.expandPassage);
  const app = document.getElementById("app");
  const navEl = document.getElementById("nav");
  const statsEl = document.getElementById("stats");

  const CATS = {
    vocab: "Vocabulary",
    verb: "Verb forms (tense, person, voice)",
    case: "Cases & agreement",
    syntax: "Clauses & constructions",
  };
  const TIER_NAME = (l) => E.TIERS[l - 1].name;
  const NUMERAL = ["I", "II", "III", "IV"];
  const TYPES = { history: "History & prose", fiction: "Fiction & poetry" };
  const TYPE_ICON = { history: "shield", fiction: "lyre" };
  const NAV_ICON = { home: "column", library: "temple", books: "book", grammar: "tablet", speak: "lyre", talk: "quill", gallery: "frame", journal: "lamp", about: "owl", plan: "compass", review: "sundial", games: "laurel" };
  const STATUS_ICON = { ok: "check", alt: "check", wrong: "cross", miss: "cross", overridden: "check" };
  /**
   * What one graded unit is called here. Most passages are marked a sentence at
   * a time; a book may instead set unit:"paragraph", where you compose a whole
   * paragraph in one go. Only the wording changes — the engine is the same.
   */
  const unitOf = (p) => (p && p.unit) || "sentence";
  const unitWord = (p, n) => unitOf(p) + (n === 1 ? "" : "s");
  const Unit = (p) => { const u = unitOf(p); return u[0].toUpperCase() + u.slice(1); };

  /** A small inline icon, decorative unless a title is given. */
  const ic = (name, cls, title) => (window.Icon ? window.Icon(name, { cls, title }) : document.createTextNode(""));

  /** A banner photograph from the art programme; clicking opens its museum label. */
  const banner = (key, opts) => (window.Art ? window.Art.banner(key, opts) : document.createTextNode(""));
  /** A circular likeness, falling back to a drawn emblem where none exists. */
  const medallion = (key, fallbackIcon, cls) => (window.Art ? window.Art.medallion(key, fallbackIcon, cls) : document.createTextNode(""));

  /** The art chosen for each section of the app. */
  const SECTION_ART = {
    home: "erechtheum",
    library: "forum",
    books: "cityscape",
    journal: "couple",
    profile: "augustus",
    about: "virgil",
    gallery: "hoplite",
    verbs: "cicero",
    nouns: "seneca",
    speak: "priam",
    talk: "caesar",
    plan: "cityscape",
    review: "couple",
    words: "couple",
    games: "forum",
    login: "forum",
  };
  /** Per-tier art, so each path reads as its own room. */
  const TIER_ART = ["forum", "couple", "hoplite", "virgil"];
  /** The scene behind a passage — chosen by what it is, not who wrote it. */
  function sceneFor(p) {
    if (!p) return SECTION_ART.home;
    if (p.book) return "cityscape";
    return p.type === "history" ? "forum" : p.level >= 3 ? "priam" : "virgil";
  }

  /**
   * The icon rail: the same clickable row of destinations on every page, so a
   * reader can cross the app from anywhere without going back to the header.
   */
  function iconRail(current) {
    const items = [
      ["home", "#/", "column", "Paths"],
      ["plan", "#/plan", "compass", "Via R\u014Dm\u0101na"],
      ["library", "#/library", "temple", "Library"],
      ["books", "#/books", "book", "Books"],
      ["gallery", "#/gallery", "frame", "Antiquities"],
      ["journal", "#/journal", "lamp", "Journal"],
      ["profile", "#/profile", "wreath", "Profile"],
      ["about", "#/about", "owl", "About"],
    ].filter(([k]) => k !== "books" || BOOKS.length);
    const rail = h("nav", { class: "rail", "aria-label": "Sections" });
    for (const [k, href, icon, label] of items) {
      rail.append(h("a", { href, class: "rail-item" + (k === current ? " on" : ""), "aria-current": k === current ? "page" : null },
        h("span", { class: "rail-ico" }, ic(icon)), h("span", { class: "rail-label" }, label)));
    }
    return rail;
  }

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

  /* ───────── lookup tables ─────────
     Everything here is built once and then mutated in place rather than rebuilt, because the
     books arrive late (see "loading the books on demand" below) and half the app holds
     references to these maps. Reassigning them would leave those references pointing at the
     state of the world at startup. */
  const BOOKS = (window.LL && window.LL.books) || [];
  const bookById = new Map(BOOKS.map((b) => [b.id, b]));
  /** Book pages live in their own section, so the difficulty paths do not list them. */
  const PATH_PASSAGES = PASSAGES.filter((p) => !p.book);
  const byId = new Map(PASSAGES.map((p) => [p.id, p]));
  const sentenceIndex = new Map();
  for (const p of PASSAGES) p.sentences.forEach((s, i) => sentenceIndex.set(s.id, { passage: p, idx: i, sentence: s }));

  /* ───────── loading the books on demand ─────────
     The three Golden Ass files are 302 KB gzipped, 47% of everything this site ships, and
     nothing outside the book routes needs a word of them. They are deferred, and
     js/data/books-index.js carries the small half: each book's metadata, and for each page its
     id and how many composing units it holds.

     That is deliberately enough to answer the two questions the rest of the app asks about a
     book it has not loaded. How far through am I — because sentence ids are `<page id>.<n>` and
     progress is keyed by sentence id, so a page's score can be looked up without the page. And
     does this sentence exist — because the review queue drops entries whose sentence it cannot
     find, and a review count that fell every time you reloaded would look like lost work. */
  const BOOK_INDEX = (window.LL && window.LL.bookIndex) || [];
  const loadedBooks = new Set(PASSAGES.filter((p) => p.book).map((p) => p.book));
  const loadingBooks = new Map();
  const glossLoaded = new Set();
  const pageBook = new Map();         // page id → book id, for every book, loaded or not
  const lazySentences = new Set();    // every sentence id in a book, loaded or not
  for (const b of BOOK_INDEX) {
    for (const [pid, n] of b.pages || []) {
      pageBook.set(pid, b.id);
      for (let i = 1; i <= n; i++) lazySentences.add(`${pid}.${i}`);
    }
  }

  /* One script, fetched once. A file that will not load must not wedge a route in a spinner
     for ever, so a failure resolves false and the waiting view says so. */
  /* With the page's own version number, so that a file fetched later can never be an older one
     than the files it has to work with. */
  const VERSION = (document.querySelector('script[src*="js/app.js"]') || { src: "" }).src.split("?")[1] || "";
  const fetchScript = (src) => new Promise((done) => {
    const el = document.createElement("script");
    el.src = VERSION ? `${src}?${VERSION}` : src;
    el.onload = () => done(true);
    el.onerror = () => done(false);
    document.head.append(el);
  });

  /* ───────── the other deferred bundles ─────────
     Colloquia and the speaking journey are the same problem as the books: 80 KB gzipped
     between them, wanted on one route each. js/data/content-index.js carries the countable
     half so Via Rōmāna can still measure its conversation and journey tasks, and the content
     itself arrives here. */
  const BUNDLES = {
    words: ["js/data/vocab.js", "js/words-view.js"],
    games: ["js/data/games.js", "js/games.js", "js/games-view.js"],
    steps: ["js/data/forms.js", "js/steps.js", "js/steps-view.js"],
    talk: ["js/talk-data.js", "js/talk-view.js"],
    /* The speaking trainer brings its own machinery with it: the pronunciation engine, the
       voice picker and the two views. None of it is wanted anywhere else, and together with
       the map and the legs it is 38 KB gzipped. */
    journey: ["js/journey-map.js", "js/journey-leg1.js", "js/journey-leg2.js",
      "js/journey-leg3.js", "js/journey-leg4.js", "js/journey-leg5.js", "js/journey-leg6.js",
      "js/phon.js", "js/voices.js", "js/speak.js", "js/speak-data.js", "js/speak-view.js",
      "js/journey-view.js"],
  };
  const bundleLoaded = new Set();
  const bundleJobs = new Map();

  /** True once a bundle is really here: both its content and the view that draws it.
     Checking the content alone would call a half-loaded bundle ready — the data arrives first,
     and the route would then render "failed to load" over a perfectly good download. */
  const haveBundle = (name) => bundleLoaded.has(name)
    || (name === "games" && !!window.GamesView && !!window.LL.games)
    || (name === "steps" && !!window.StepsView && !!window.LL.forms)
    || (name === "words" && !!window.WordsView && !!window.LL.vocab)
    || (name === "talk" && !!window.TalkView && (window.TALKS || []).some((t) => !t.stub))
    || (name === "journey" && !!window.JourneyView && !!window.SpeakView
        && (window.LJ ? window.LJ.CITIES.some((c) => !c.stub) : false));

  function ensureBundle(name) {
    if (haveBundle(name)) return Promise.resolve(true);
    if (bundleJobs.has(name)) return bundleJobs.get(name);
    /* In file order: the legs register through LJ.city() and must arrive after each other to
       keep the road in sequence, so these are fetched one at a time rather than in parallel. */
    const job = (BUNDLES[name] || []).reduce(
      (chain, src) => chain.then((ok) => (ok ? fetchScript(src) : false)),
      Promise.resolve(true),
    ).then((ok) => {
      bundleJobs.delete(name);
      if (ok) bundleLoaded.add(name);
      return ok;
    });
    bundleJobs.set(name, job);
    return job;
  }

  /** A page the data for which has not arrived: just enough of one to score it. */
  const stubPage = (bookId, pid, n, page) => ({
    id: pid, book: bookId, page, stub: true,
    sentences: Array.from({ length: n }, (_, i) => ({ id: `${pid}.${i + 1}` })),
  });

  /**
   * A book's pages: the real ones once loaded, otherwise stubs carrying only an id and their
   * sentence ids. passageStats, firstTodo and bookStats touch nothing else, so the shelf shows
   * true progress for a book whose pages are still on the server.
   */
  function pagesOf(id) {
    if (loadedBooks.has(id)) return PASSAGES.filter((p) => p.book === id).sort((a, b) => a.page - b.page);
    const b = BOOK_INDEX.find((x) => x.id === id);
    return b ? (b.pages || []).map(([pid, n], i) => stubPage(id, pid, n, i + 1)) : [];
  }

  /** Does this sentence exist anywhere in the lab, including in a book not yet loaded? */
  const knownSentences = { has: (sid) => sentenceIndex.has(sid) || lazySentences.has(sid) };

  /** Fold newly arrived passages into the tables above. Safe to call more than once. */
  function reindex() {
    for (const raw of window.LL.passages) {
      if (byId.has(raw.id)) continue;
      const p = E.expandPassage(raw);
      PASSAGES.push(p);
      byId.set(p.id, p);
      p.sentences.forEach((s, i) => sentenceIndex.set(s.id, { passage: p, idx: i, sentence: s }));
      if (p.book) loadedBooks.add(p.book);
    }
    /* LL.book() replaces the manifest's stub metadata with the fuller entry, so the lookup
       has to be refreshed or the shelf keeps showing the stub. */
    for (const b of BOOKS) bookById.set(b.id, b);
  }

  /**
   * Load one book's pages. Resolves immediately if they are already here, and a second call
   * while the first is in flight waits on the same request rather than fetching twice.
   */
  function ensureBook(id) {
    if (loadedBooks.has(id)) return Promise.resolve(true);
    if (loadingBooks.has(id)) return loadingBooks.get(id);
    const meta = BOOK_INDEX.find((b) => b.id === id);
    if (!meta || !meta.src) return Promise.resolve(false);
    const job = fetchScript(meta.src).then((ok) => {
      if (ok) reindex();
      loadingBooks.delete(id);
      /* The per-word gloss rides along with the pages, since reading mode is the only thing
         that wants either. It is the larger half, so it is not waited on: the page renders as
         soon as the text is here and the glosses light up a moment later. A book with no
         gloss file, or one that fails to fetch, simply falls back to the chunk gloss. */
      if (ok && meta.gloss && !glossLoaded.has(id)) {
        glossLoaded.add(id);
        fetchScript(meta.gloss).then((gotGloss) => { if (gotGloss) route(); else glossLoaded.delete(id); });
      }
      return ok;
    });
    loadingBooks.set(id, job);
    return job;
  }

  /** The book a page belongs to, whether or not that book is loaded. */
  const bookOfPage = (pid) => (byId.get(pid) || {}).book || pageBook.get(pid) || null;

  /** A page id that exists, even if its data is still on the server. */
  const pageExists = (pid) => byId.has(pid) || pageBook.has(pid);

  /* ───────── storage ───────── */
  const REG_KEY = "latinlab.profiles.v2";
  const OLD_KEY = "latinlab.v1";
  const pk = (id) => "latinlab.p." + id;
  let canSave = true;
  const rd = (k, d) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch (e) { canSave = false; return d; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { canSave = false; } };

  const blank = () => ({
    xp: 0, streak: 0, lastDay: null, tier: null, last: null, best: {}, weak: {}, journey: {}, talk: {}, vocab: {}, voicePick: "auto", plan: { visits: {} },
    /* Compose without the chunk row. Off by default: the scaffolding is what makes the lab
       approachable, and somebody who wants it gone will go and turn it off. */
    freeCompose: false,
    /* Which gender the learner speaks Latin in. Colloquia puts words in your mouth, and a
       woman saying d\u0113fessus sum is being taught to get agreement wrong. Masculine is the
       default only because it is what the dialogues were written in. */
    persona: "m",
    /* What has been done today, for the Today card, and every day practised, for the week. */
    daily: null, days: {}, weekGoal: 4,
    /* The practice step new sentences open on, and the best result on each step. */
    step: 4, steps: {},
    stats: { vocab: { r: 0, w: 0 }, verb: { r: 0, w: 0 }, case: { r: 0, w: 0 }, syntax: { r: 0, w: 0 } },
  });

  const tidy = (st) => (window.LSync ? LSync.sane(st, blank()) : Object.assign(blank(), st));

  /* ───────── admin mode ─────────
     The hub and Linux Lab share one origin with this lab, so the maintenance login typed at
     either of them is read here out of sessionStorage. It unlocks the course and keeps this
     browser from writing anything: a reviewer can walk the whole lab without leaving a
     profile behind or disturbing a real one. It is not an account and carries no token.
     Anything that shows OTHER people's data is behind a server-side key, not this flag. */
  const ADMIN_FLAG = "labs-admin";
  const adminKind = () => { try { return sessionStorage.getItem(ADMIN_FLAG) || null; } catch (e) { return null; } };
  const clearAdmin = () => { try { sessionStorage.removeItem(ADMIN_FLAG); } catch (e) { /* nothing to clear */ } };
  const ADMIN = adminKind() === "admin";
  /* The maintenance login, accepted wherever this lab takes a typed name. The hub and Linux Lab
     check the same string the same way, so it works at whichever screen you happen to be at.
     Checked before any validation and before the lowercase, so it never reaches the account
     server, cannot be registered as a username and cannot be shut out by the rate limiter. */
  const ADMIN_LOGIN = "AMIN*3030";
  function tryMaintenance(typed) {
    if (typed !== ADMIN_LOGIN) return false;
    try { sessionStorage.setItem(ADMIN_FLAG, "admin"); } catch (e) { /* private mode */ }
    location.hash = "#/";
    location.reload();
    return true;
  }

  let reg = rd(REG_KEY, { list: [], current: null });
  let me = null;
  let state = blank();
  function loadSession() {
    if (ADMIN) {
      /* A profile that exists only in this tab. It is never added to the registry and
         never written to storage, so admin mode leaves no trace. */
      me = { id: "admin", name: "admin", admin: true };
      state = blank();
      return;
    }
    me = reg.list.find((p) => p.id === reg.current) || null;
    state = me ? tidy(rd(pk(me.id), {})) : blank();
    /* Records written before the scheduler existed carry a bare resolved flag. Bring
       them onto the ladder once, here, so nothing else has to know two shapes. */
    if (window.LR && LR.migrate(state.weak, Date.now()) && me && !ADMIN) save();
  }

  /* ───────── shared account (see js/account.js) ─────────
     A signed-in account is just a profile whose id is "acct:<username>", so every piece of
     machinery below — progress keys, the profile page, deletion — works on it unchanged.
     Progress still lives in this browser: the account server's schema belongs to Linux Lab,
     so it has nowhere to put a Latin tally yet (worker/ has the migration that would). */
  const ACCT = (id) => typeof id === "string" && id.indexOf("acct:") === 0;
  const acctUser = () => (window.LabAccount ? window.LabAccount.user() : null);

  function profileForAccount(user) {
    const id = "acct:" + user;
    let p = reg.list.find((x) => x.id === id);
    if (!p) {
      p = { id, name: user, salt: null, hash: null, acct: true, created: Date.now() };
      reg.list.push(p);
      saveReg();
    }
    return p;
  }

  /* Signing in from the other lab, or in another tab, should take effect here too. A local
     profile chosen deliberately is left alone: having an account does not mean you cannot
     also keep a browser-only profile on the same machine. */
  function syncAccount() {
    /* Registration signs you in at once, but the six recovery words are shown only once and
       only here. Stay on the login screen until they have been acknowledged. */
    if (acctHold || acctPhrase) return;
    const user = acctUser();
    if (!user) {
      if (me && ACCT(me.id)) { reg.current = null; saveReg(); loadSession(); route(); }
      return;
    }
    const wanted = "acct:" + user;
    if (me && !ACCT(me.id)) return;          // a local profile is in use; respect it
    if (reg.current === wanted) return;
    profileForAccount(user);
    reg.current = wanted; saveReg(); loadSession(); pullAndMerge(); route();
  }
  /* ───────── cross-device progress ─────────
     Signed into an account, this lab's state also lives on the account server as an opaque
     blob. Every save pushes it, batched by the auth module so a run of answers costs one
     request; signing in pulls what the account holds and merges it in with js/sync.js.

     All of it is best-effort and silent. The lab works signed out, offline, and against a
     server that is down, and in each case this does nothing at all — progress is in this
     browser either way, and interrupting somebody's practice to say a sync failed would be
     worse than the failure. */
  let syncedFor = null;      // the account whose blob has already been pulled this session

  const pushState = () => {
    if (!me || ADMIN || !ACCT(me.id) || !window.LabAccount) return;
    window.LabAccount.pushLatin(state);
  };

  function pullAndMerge() {
    if (!me || ADMIN || !ACCT(me.id) || !window.LabAccount || !window.LSync) return;
    const who = me.id;
    if (syncedFor === who) return;
    syncedFor = who;
    window.LabAccount.pullLatin().then((remote) => {
      /* The profile may have been switched while the request was in flight. */
      if (!me || me.id !== who) return;
      /* An account with nothing stored yet — a first sign-in, or the first device to sign in
         since this shipped. Upload what is here rather than returning quietly: otherwise this
         browser's progress reaches the account only when the learner next answers something,
         and signing in on a second device before that would look like it had all been lost. */
      if (!remote || !remote.data) { pushState(); return; }
      const mineAt = state.savedAt || 0;
      const merged = LSync.mergeState(state, tidy(remote.data), (remote.updated || 0) > mineAt);
      state = merged;
      save();      // saving pushes, so the account ends up holding the union
      route();
    });
  }

  const save = () => {
    if (!me || ADMIN) return;              // admin mode writes nothing, here or on the server
    state.savedAt = Date.now();
    wr(pk(me.id), state);
    pushState();
  };
  const saveReg = () => wr(REG_KEY, reg);
  loadSession();

  /* ───────── passcodes (convenience, not security) ───────── */
  async function sha(s) {
    try {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
    } catch (e) {
      let x = 2166136261;
      for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); }
      return "f" + (x >>> 0).toString(16);
    }
  }
  const rid = () => Array.from(crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(6)) : [Math.random() * 255, Math.random() * 255], (b) => Math.floor(b).toString(16).padStart(2, "0")).join("");

  function startSession(id) {
    reg.current = id; saveReg(); loadSession();
    if (location.hash !== "#/" && location.hash !== "") location.hash = "#/"; else route();
  }
  /* Where the lab chooser lives. Relative, so it is right whether this is served from
     jmayo-dev.com/Latin-Lab/, jbag4040.github.io/Latin-Lab/ or a folder on a laptop. */
  const LABS_HOME = "../#language-labs";

  function logout() {
    const leaving = me;
    reg.current = null; saveReg(); loadSession(); location.hash = "#/login"; route();
    /* Signing out of a shared account ends it for Linux Lab too, which is what someone
       pressing "sign out" means. A browser-only profile is just deselected. */
    if (leaving && ACCT(leaving.id) && window.LabAccount) window.LabAccount.signOut().then(route);
  }

  /* ───────── streak, header, toast ───────── */
  const dayStr = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function touchStreak() {
    const now = new Date(), today = dayStr(now);
    (state.days || (state.days = {}))[today] = 1;
    if (state.lastDay === today) return;
    const y = new Date(now); y.setDate(y.getDate() - 1);
    state.streak = state.lastDay === dayStr(y) ? state.streak + 1 : 1;
    state.lastDay = today;
  }

  /* ───────── today ─────────
     One short session rather than eleven doors: what is owed, something new, and something to
     read or hear. Each part counts itself wherever it is done, so arriving at the same work by
     another route still ticks it off. */
  const TODAY = { review: 5, words: 8, fresh: 3, read: 1 };
  function daily() {
    const day = dayStr(new Date());
    if (!state.daily || state.daily.day !== day) state.daily = { day, review: 0, words: 0, met: 0, fresh: 0, read: 0 };
    return state.daily;
  }
  const tick = (what) => { if (!ADMIN && me) { const d = daily(); d[what] = (d[what] || 0) + 1; } };
  /** Days practised since Monday. */
  function daysThisWeek() {
    const d = new Date(); let n = 0;
    for (let back = (d.getDay() + 6) % 7; back >= 0; back--) {
      const x = new Date(d); x.setDate(d.getDate() - back);
      if ((state.days || {})[dayStr(x)]) n++;
    }
    return n;
  }

  function renderHeader(routeName) {
    if (!me) { navEl.replaceChildren(); statsEl.replaceChildren(); return; }
    const links = [["home", "#/", "Paths"], ["plan", "#/plan", "Via R\u014Dm\u0101na"], ["library", "#/library", "Library"], ["review", "#/review", "Review"]];
    if (BOOKS.length) links.push(["books", "#/books", "Books"]);
    links.push(["grammar", "#/verbs", "Grammar"], ["speak", "#/speak", "Speaking"], ["talk", "#/talk", "Colloquia"], ["games", "#/games", "Games"], ["gallery", "#/gallery", "Antiquities"], ["journal", "#/journal", "Journal"], ["about", "#/about", "About"]);
    const active = routeName === "words" ? "review" : routeName === "passage" ? "library"
      : routeName === "verbs" || routeName === "nouns" ? "grammar"
      : routeName === "" ? "home" : routeName;
    /* The due count is the whole point of putting review in the header: a queue you have
       to remember to visit is a queue you do not visit. */
    const dueClauses = LR.counts(state.weak, knownSentences, Date.now()).due, dueWords = LW.counts(state.vocab, Date.now()).due;
    const dueNow = dueClauses + dueWords;
    navEl.replaceChildren(...links.map(([k, href, text]) => h("a", { href, "aria-current": k === active ? "page" : null },
      ic(NAV_ICON[k] || "column"), h("span", {}, text),
      /* h() skips null children, so this one is safe where the statsEl list below is not. */
      k === "review" && dueNow ? h("span", { class: "navbadge", title: `Due: ${dueClauses} chunk${dueClauses === 1 ? "" : "s"}, ${dueWords} word${dueWords === 1 ? "" : "s"}` }, String(dueNow)) : null)));
    const r = E.rankFor(state.xp);
    const pct = r.next ? Math.min(100, Math.round(((state.xp - r.floor) / (r.next.at - r.floor)) * 100)) : 100;
    /* replaceChildren takes nodes and strings, so a null argument is inserted as the text
       "null" rather than skipped — h() tolerates null children, this does not. Anything
       conditional here has to be filtered out before it is passed. */
    statsEl.replaceChildren(...[
      ADMIN ? h("button", {
        class: "pill admin", title: "Everything is unlocked and nothing is being saved. Click to leave.",
        onclick: () => { clearAdmin(); location.assign("#/"); location.reload(); },
      }, ic("lock"), "Admin \u00b7 nothing saved") : null,
      h("a", { class: "pill", href: "#/", title: "Change difficulty path" }, ic("column"), "Path: " + (state.tier ? TIER_NAME(state.tier) : "choose")),
      h("span", { class: "pill", title: r.next ? `${r.next.at - state.xp} XP to ${r.next.name}` : "Top rank" },
        ic("wreath"), `${r.name} · ${state.xp} XP`, h("span", { class: "rankbar", "aria-hidden": "true" }, h("i", { style: `width:${pct}%` }))),
      h("span", { class: "pill", title: "Consecutive days practiced" }, ic("sundial"), `Streak ${state.streak}`),
      h("a", { class: "pill me", href: "#/profile", title: ACCT(me.id) ? `Signed in as ${me.name} — the same account as Linux Lab` : "Your profile" },
        h("span", { class: "avatar sm", "aria-hidden": "true" }, me.name[0].toUpperCase()), me.name,
        ACCT(me.id) ? h("span", { class: "acct-dot", title: "Shared account", "aria-hidden": "true" }) : null),
      h("a", { class: "pill", href: LABS_HOME, title: "Switch to another lab" }, ic("compass"), "Labs"),
      h("button", { class: "pill linklike", type: "button", onclick: logout }, ACCT(me.id) ? "Sign out" : "Log out"),
    ].filter(Boolean));
  }

  function toast(msg) {
    const t = h("div", { class: "toast", role: "status" }, msg);
    document.body.append(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ───────── routing ───────── */
  function parse() {
    const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
    return { name: parts[0] || "", a: parts[1], b: parts[2] };
  }
  let lastRoute = "";
  /* Reading mode itself records nothing. What is kept, once you leave a page you spent a real
     while on, is only that you read it: that is the bookmark the Today card opens next. */
  let reading = null;
  const READ_MS = 45000;
  function noteReading(r) {
    const here = r.name === "read" && byId.has(r.a) ? r.a : null;
    if (reading && reading.id !== here) {
      if (me && !ADMIN && Date.now() - reading.at >= READ_MS) {
        (state.readPages || (state.readPages = {}))[reading.id] = Date.now();
        touchStreak(); tick("read"); save();
      }
      reading = null;
    }
    if (here && !reading) reading = { id: here, at: Date.now() };
  }
  function route() {
    const r = parse();
    noteReading(r);
    let view, name = r.name;
    reviewDir = null;
    document.body.classList.toggle("working", !!me && ["passage", "review", "words"].indexOf(r.name) >= 0);
    if (!isAdult()) { navEl.replaceChildren(); statsEl.replaceChildren(); app.replaceChildren(adultView()); return; }
    if (!me) { view = loginView(); name = "login"; }
    else if (r.name === "login") { location.replace("#/"); return; }
    /* A route that needs a book's pages renders a short waiting state and redraws when they
       land. The router stays synchronous; only the book routes ever wait, and only once. */
    else if (r.name === "passage" && pageExists(r.a) && !byId.has(r.a)) view = awaitBook(bookOfPage(r.a), r.a);
    else if (r.name === "passage" && byId.has(r.a)) {
      if (r.b === undefined) { location.replace(`#/passage/${r.a}/${firstTodo(byId.get(r.a))}`); return; }
      view = passageView(byId.get(r.a), r.b);
    }
    else if (r.name === "library") view = libraryView();
    else if (r.name === "books") view = BOOKS.length === 1 ? bookView(BOOKS[0]) : booksView();
    else if (r.name === "book" && bookById.has(r.a) && !loadedBooks.has(r.a)) view = awaitBook(r.a);
    else if (r.name === "book" && bookById.has(r.a)) view = bookView(bookById.get(r.a));
    else if (r.name === "journal") view = journalView();
    else if (r.name === "profile") view = profileView();
    else if (r.name === "about") view = aboutView();
    else if (r.name === "verbs") view = verbsView(r.a);
    else if (r.name === "nouns") view = nounsView(r.a);
    else if (r.name === "speak" && !haveBundle("journey")) view = awaitBundle("journey", "The speaking journey");
    else if (r.name === "speak") view = speakView(r.a);
    else if (r.name === "talk" && !haveBundle("talk")) view = awaitBundle("talk", "Colloquia");
    else if (r.name === "talk") view = talkView(r.a);
    else if (r.name === "words" && !haveBundle("words")) view = awaitBundle("words", "Your words");
    else if (r.name === "words") view = WordsView(h, wordHelpers(), r.a, r.b);
    else if (r.name === "games" && !haveBundle("games")) view = awaitBundle("games", "Games");
    else if (r.name === "games") view = GamesView(h, gameHelpers(), r.a, r.b);
    else if (r.name === "plan") view = planView(r.a);
    else if (r.name === "review") view = reviewView(r.b === undefined ? r.a : r.b);
    else if (r.name === "read" && pageExists(r.a) && !byId.has(r.a)) view = awaitBook(bookOfPage(r.a), r.a);
    else if (r.name === "read") view = readView(r.a);
    else if (r.name === "gallery") view = galleryView();
    else { view = homeView(); name = ""; }
    if (window.Art) {
      const p = r.name === "passage" && byId.has(r.a) ? byId.get(r.a) : null;
      window.Art.setBackdrop(p ? sceneFor(p)
        : r.name === "book" && bookById.has(r.a) ? SECTION_ART.books
        : SECTION_ART[name === "" ? "home" : name] || SECTION_ART.home);
    }
    /* The plan asks you to look at the cheat sheets, the gallery and the journal. That
       is the only thing it stores for itself, and it is recorded here rather than inside
       each view, so no view has to know the plan exists. */
    if (me && ["verbs", "nouns", "gallery", "journal"].indexOf(name) >= 0) {
      const v = (state.plan || (state.plan = { visits: {} })).visits || (state.plan.visits = {});
      if (!v[name]) { v[name] = Date.now(); save(); }
    }

    const key = name + "/" + (r.a || "");
    const changed = key !== lastRoute;
    lastRoute = key;
    app.replaceChildren(view);
    renderHeader(name);
    if (changed) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", route);

  /* ───────── adults only ─────────
     The texts are printed as their authors wrote them, obscenity included, so this is asked
     once per browser before anything else is shown. */
  const ADULT_KEY = "latinlab.adult";
  let adultNow = false;
  const isAdult = () => adultNow || rd(ADULT_KEY, 0) === 1;
  function adultView() {
    return h("div", { class: "login" },
      h("section", { class: "panel login-box gate" },
        h("p", { class: "eyebrow" }, "Before you go in"),
        h("h1", {}, "Latin Lab is for adults."),
        h("p", {}, "It prints Roman authors unexpurgated: Catullus, Martial, Petronius and Apuleius wrote about sex and violence in plain words, and the lab translates them in plain words. Passages of that kind carry an \u201cExplicit\u201d label."),
        h("div", { class: "btns" },
          h("button", { class: "btn", type: "button", onclick: () => { adultNow = true; wr(ADULT_KEY, 1); route(); } }, "I am 18 or older"),
          h("a", { class: "btn ghost", href: LABS_HOME }, "Leave"))));
  }
  const explicit = (x) => !!(x && ((window.LL.frank || {})[x.id] || (window.LL.frank || {})[x.book]));
  const frankTag = (x) => (explicit(x) ? h("span", { class: "tag frank", title: "Sexual content or strong language" }, "Explicit") : null);

  /* ───────── login ───────── */
  /* ───────── shared-account card on the login screen ─────────
     The account is Linux Lab's; this is the same sign-in, so one username works in both. */
  const ACCT_ERR = {
    userBad: "Use lowercase letters, numbers, - or _, starting with a letter or _ (max 20).",
    userTaken: "That username is taken. Try another one.",
    signinBad: "That username and password do not match.",
    recoverBad: "That recovery phrase does not match that username.",
    passShort: "Use a password of at least 8 characters.",
    tooMany: "Too many attempts. Wait about fifteen minutes and try again.",
    offline: "Can’t reach the account server. Check your connection and try again.",
    session: "Your session has expired. Sign in again.",
    bad: "Something in that request wasn’t right. Try again.",
  };
  const acctErr = (code) => ACCT_ERR[code] || "The account server had a problem. Try again in a moment.";
  let acctMode = "signin";   // signin | signup | recover
  let acctPhrase = null;     // the six words, shown once after signing up
  let acctHold = false;      // a sign-up is in flight; do not leave the login screen yet

  function accountCard(redraw) {
    const wrap = h("section", { class: "acct-card" });
    if (!window.LabAccount) return wrap;

    if (acctPhrase) {
      wrap.append(
        h("h2", {}, "Write these six words down"),
        h("p", { class: "small-note" }, "They are the only way back into the account if the password is forgotten. They are shown once."),
        h("p", { class: "phrase" }, acctPhrase),
        h("div", { class: "btns" }, h("button", { class: "btn", type: "button", onclick: () => { acctPhrase = null; syncAccount(); } }, "I’ve written them down")));
      return wrap;
    }

    const user = acctUser();
    if (user) {
      wrap.append(
        h("h2", {}, "Signed in as ", h("strong", {}, user)),
        h("p", { class: "small-note" }, "The same account as Linux Lab. Your Latin progress is saved to it, so it follows you between devices."),
        h("div", { class: "btns" },
          h("button", { class: "btn", type: "button", onclick: () => { syncAccount(); } }, "Continue as " + user),
          h("button", { class: "btn ghost", type: "button", onclick: () => { window.LabAccount.signOut().then(redraw); } }, "Sign out")));
      return wrap;
    }


    const tab = (key, label) => h("button", {
      class: "authtab", type: "button", "aria-pressed": String(acctMode === key),
      onclick: () => { acctMode = key; redraw(); },
    }, label);

    const msg = h("p", { class: "form-err", role: "alert" });
    const name = h("input", { name: "acctuser", type: "text", maxlength: "20", autocomplete: "username", autocapitalize: "off", spellcheck: "false", "aria-label": "Username", placeholder: "Username" });
    const pass = h("input", { name: "acctpass", type: "password", maxlength: "200", autocomplete: acctMode === "signin" ? "current-password" : "new-password", "aria-label": "Password", placeholder: "Password" });
    const phrase = acctMode === "recover" ? h("input", { name: "acctphrase", type: "text", autocomplete: "off", "aria-label": "Six-word recovery phrase", placeholder: "Six-word recovery phrase" }) : null;

    const busy = (on, btn) => { btn.disabled = on; btn.textContent = on ? "Working…" : btn.dataset.label; };
    const go = h("button", { class: "btn", type: "submit" }, acctMode === "signup" ? "Create account" : acctMode === "recover" ? "Reset password" : "Sign in");
    go.dataset.label = go.textContent;

    const form = h("form", {
      class: "create", onsubmit: async (e) => {
        e.preventDefault();
        msg.textContent = "";
        if (tryMaintenance(name.value.trim())) return;
        const u = name.value.trim().toLowerCase();
        if (!window.LabAccount.USER_RE.test(u)) { msg.textContent = ACCT_ERR.userBad; return; }
        if (acctMode !== "signin" && pass.value.length < window.LabAccount.MIN_PASSWORD) { msg.textContent = ACCT_ERR.passShort; return; }
        if (acctMode === "recover" && phrase.value.trim().split(/\s+/).length < 6) { msg.textContent = "Type your six-word recovery phrase."; return; }
        busy(true, go);
        acctHold = acctMode === "signup";
        try {
          if (acctMode === "signup") {
            const out = await window.LabAccount.register(u, pass.value);
            acctPhrase = out.phrase || null;
            acctHold = false;
            if (acctPhrase) redraw(); else syncAccount();
          } else if (acctMode === "recover") {
            await window.LabAccount.recover(u, phrase.value, pass.value);
            syncAccount();
          } else {
            await window.LabAccount.signIn(u, pass.value);
            syncAccount();
          }
        } catch (ex) {
          acctHold = false;
          busy(false, go);
          msg.textContent = acctErr(ex && ex.code);
        }
      },
    },
      h("div", { class: "row" }, name, pass),
      phrase ? h("div", { class: "row" }, phrase) : null,
      h("div", { class: "btns" }, go),
      msg,
      h("p", { class: "small-note" },
        acctMode === "recover"
          ? h("button", { class: "linklike dark", type: "button", onclick: () => { acctMode = "signin"; redraw(); } }, "Back to signing in")
          : h("button", { class: "linklike dark", type: "button", onclick: () => { acctMode = "recover"; redraw(); } }, "Forgot your password?")));

    wrap.append(
      h("div", { class: "authtabs", role: "group", "aria-label": "Account" }, tab("signin", "Sign in"), tab("signup", "Create account")),
      h("p", { class: "small-note" }, "One account for all the labs — the same username and password work in Linux Lab and Thai Lab. No email address is asked for."),
      form);
    return wrap;
  }

  function loginView() {
    const root = h("div", { class: "login" });
    const box = h("div", {});
    let picking = null, err = "";

    const draw = () => {
      box.replaceChildren();
      box.append(accountCard(draw), h("hr", { class: "rule" }));
      if (reg.list.filter((p) => !ACCT(p.id)).length) {
        box.append(h("h2", {}, "Who’s practicing?"));
        const list = h("div", { class: "profiles" });
        reg.list.filter((p) => !ACCT(p.id)).forEach((p) => {
          list.append(h("button", {
            class: "pcard", type: "button",
            "aria-pressed": String(picking === p.id),
            onclick: async () => {
              if (!p.hash) { startSession(p.id); return; }
              picking = p.id; err = ""; draw();
              box.querySelector("input[name=pass]")?.focus();
            },
          }, h("span", { class: "avatar" }, p.name[0].toUpperCase()), h("span", { class: "pname" }, p.name), p.hash ? h("span", { class: "lock" }, ic("lock"), "passcode") : null));
        });
        box.append(list);
        if (picking) {
          const p = reg.list.find((x) => x.id === picking);
          const pass = h("input", { name: "pass", type: "password", autocomplete: "current-password", "aria-label": `Passcode for ${p.name}`, placeholder: "Passcode" });
          const form = h("form", { class: "inline-form", onsubmit: async (e) => {
            e.preventDefault();
            if ((await sha(p.salt + pass.value)) === p.hash) startSession(p.id);
            else { err = "That passcode doesn’t match."; draw(); box.querySelector("input[name=pass]")?.focus(); }
          } },
            pass, h("button", { class: "btn", type: "submit" }, "Enter"),
            h("button", { class: "btn ghost", type: "button", onclick: () => { picking = null; err = ""; draw(); } }, "Cancel"));
          box.append(form);
          if (err) box.append(h("p", { class: "form-err", role: "alert" }, err));
          box.append(h("p", { class: "small-note" }, "Forgot it? ", h("button", { class: "linklike dark", type: "button", onclick: () => {
            if (confirm(`Delete the profile “${p.name}” and all its progress? This can’t be undone.`)) deleteProfile(p.id);
          } }, "Delete this profile"), "."));
        }
        box.append(h("hr", { class: "rule" }));
      }

      box.append(h("h2", {}, reg.list.some((p) => !ACCT(p.id)) ? "New browser-only profile" : "Or use a browser-only profile"));
      const hasOld = !!localStorage.getItem(OLD_KEY) && !localStorage.getItem(OLD_KEY + ".imported");
      const name = h("input", { name: "name", type: "text", maxlength: "24", autocomplete: "username", required: true, "aria-label": "Display name", placeholder: "Display name" });
      const pass = h("input", { name: "newpass", type: "password", autocomplete: "new-password", "aria-label": "Optional passcode", placeholder: "Passcode (optional)" });
      const imp = hasOld ? h("input", { type: "checkbox", id: "imp", checked: true }) : null;
      const msg = h("p", { class: "form-err", role: "alert" });
      const form = h("form", { class: "create", onsubmit: async (e) => {
        e.preventDefault();
        const n = name.value.trim();
        if (tryMaintenance(n)) return;
        if (n.length < 2) { msg.textContent = "Pick a name with at least 2 characters."; return; }
        if (reg.list.some((p) => p.name.toLowerCase() === n.toLowerCase())) { msg.textContent = "That name is already taken on this browser."; return; }
        if (pass.value && pass.value.length < 4) { msg.textContent = "Use at least 4 characters for a passcode, or leave it blank."; return; }
        const id = rid(), salt = rid();
        const hash = pass.value ? await sha(salt + pass.value) : null;
        reg.list.push({ id, name: n, salt, hash, created: Date.now() });
        saveReg();
        const data = imp && imp.checked ? tidy(rd(OLD_KEY, {})) : blank();
        if (imp && imp.checked) localStorage.setItem(OLD_KEY + ".imported", "1");
        wr(pk(id), data);
        startSession(id);
      } },
        h("div", { class: "row" }, name, pass),
        imp ? h("label", { class: "check", for: "imp" }, imp, " Import the progress already saved in this browser") : null,
        h("div", { class: "btns" }, h("button", { class: "btn", type: "submit" }, "Create profile and start")),
        msg);
      box.append(form);
    };
    draw();

    root.append(
      banner(SECTION_ART.login, {
        cls: "tall",
        overlay: true,
        eyebrow: "Latin composition, from the sources",
        title: "Translate the real thing.",
        text: `Latin from generals, orators, novelists and poets, at four levels. You write the Latin; the lab marks every chunk and explains every mistake. ${PASSAGES.length} passages and counting.`,
      }),
      h("section", { class: "panel login-box" }, box),
      h("p", { class: "small-note" }, "A browser-only profile is stored on this machine and nowhere else: a passcode keeps casual snoopers out on a shared computer, but it is not strong security and there is no way to recover it. An account is the one that travels — and it can be recovered with its six words. Either way, Profile → Download progress backs your work up."));
    return root;
  }

  function deleteProfile(id) {
    reg.list = reg.list.filter((p) => p.id !== id);
    if (reg.current === id) reg.current = null;
    try { localStorage.removeItem(pk(id)); } catch (e) { /* ignore */ }
    saveReg(); loadSession(); route();
  }

  /* ───────── progress helpers ───────── */
  function passageStats(p) {
    let done = 0, sum = 0, n = 0;
    p.sentences.forEach((s) => { const b = bestOf(s); if (b) { n++; sum += b.pct; if (b.pct >= 60) done++; } });
    return { done, total: p.sentences.length, avg: n ? Math.round(sum / n) : null, finished: done === p.sentences.length };
  }
  function tierStats(level) {
    const list = PATH_PASSAGES.filter((p) => p.level === level);
    let sents = 0, doneS = 0, doneP = 0, sum = 0, n = 0;
    list.forEach((p) => {
      const st = passageStats(p);
      sents += st.total; doneS += st.done; if (st.finished) doneP++;
      p.sentences.forEach((s) => { const b = bestOf(s); if (b) { sum += b.pct; n++; } });
    });
    return { passages: list.length, sentences: sents, doneS, doneP, avg: n ? Math.round(sum / n) : null };
  }
  function firstTodo(p) {
    const i = p.sentences.findIndex((s) => !bestOf(s) || bestOf(s).pct < 60);
    return i === -1 ? 0 : i;
  }
  function nextPassage(p) {
    const tier = PATH_PASSAGES.filter((x) => x.level === p.level);
    const i = tier.indexOf(p);
    return [...tier.slice(i + 1), ...tier.slice(0, i)].find((x) => !passageStats(x).finished) || null;
  }
  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

  function todayCard() {
    const d = daily();
    const due = LR.dueSentences(state.weak, knownSentences, Date.now()).length;
    const wordsDue = LW.counts(state.vocab, Date.now()).due, worked = Object.keys(state.best).length > 0;
    const tier = state.tier || 2;
    const last = state.last && sentenceIndex.get(state.last);
    const open = last && !last.passage.book && last.passage.level === tier && !passageStats(last.passage).finished ? last.passage
      : PATH_PASSAGES.find((p) => p.level === tier && !passageStats(p).finished);
    /* The first book page not yet composed; odd days read, even days listen. */
    let page = null;
    for (const b of BOOK_INDEX) if (!page) page = pagesOf(b.id).find((p) => !(state.readPages || {})[p.id]) || null;
    const talks = (window.TALK_GROUPS || []).length ? (window.TALKS || []) : [];
    const talk = talks.find((t) => t.group !== "cotidiana" && !((state.talk || {})[t.id] || {}).cleared);
    const listen = talk && (new Date().getDate() % 2 === 0 || !page);

    const steps = [
      { ok: d.review >= TODAY.review || !due, label: "Review",
        text: due ? `${Math.min(due, TODAY.review)} ${Math.min(due, TODAY.review) === 1 ? "sentence" : "sentences"} to bring back` : d.review ? "All caught up" : "Nothing owed today",
        href: due ? "#/review" : null },
      { ok: !wordsDue && (d.words >= TODAY.words || d.noWords || !worked), label: "Words",
        text: wordsDue ? `${wordsDue} due` : d.words >= TODAY.words || d.noWords ? "Done" : worked ? "New ones from what you have composed" : "Compose a passage first; its words come here",
        href: wordsDue || worked ? "#/words/run" : null },
      { ok: d.fresh >= TODAY.fresh, label: "Compose",
        text: open ? `${open.author}, ${open.title}` : `Every ${TIER_NAME(tier).toLowerCase()} passage is finished`,
        note: open ? `${Math.min(d.fresh, TODAY.fresh)} of ${TODAY.fresh} sentences` : null,
        href: open ? `#/passage/${open.id}` : "#/library" },
      listen
        ? { ok: d.read >= TODAY.read, label: "Listen", text: "One conversation, and your side of it", href: "#/talk/" + talk.id }
        : { ok: d.read >= TODAY.read, label: "Read", text: page ? "One page of the Golden Ass, nothing scored" : "A page of a book", href: page ? "#/read/" + page.id : "#/books" },
    ];
    const next = steps.find((s) => !s.ok && s.href);
    const week = daysThisWeek(), goal = state.weekGoal || 4;
    return h("section", { class: "today panel", "aria-label": "Today" },
      h("div", { class: "today-head" },
        h("h2", {}, next ? "Today, in about fifteen minutes" : "Done for today."),
        next ? h("a", { class: "btn", href: next.href }, (d.review || d.words || d.fresh || d.read) ? "Carry on" : "Start") : null),
      h("ol", { class: "today-steps" }, steps.map((s) => h("li", { class: s.ok ? "done" : "" },
        h("span", { class: "today-mark" }, s.ok ? ic("check") : null),
        h("span", {}, h("b", {}, s.label), " ", s.href ? h("a", { href: s.href }, s.text) : s.text, s.note ? h("small", {}, " \u00b7 " + s.note) : null)))),
      h("p", { class: "today-week" }, `This week: ${week} of `,
        h("select", { "aria-label": "Days a week you aim for", onchange: (e) => { state.weekGoal = Number(e.target.value); save(); route(); } },
          [2, 3, 4, 5, 6, 7].map((n) => h("option", { value: String(n), selected: n === goal }, String(n)))),
        " days", week >= goal ? ". That is the week\u2019s goal met." : "."));
  }

  /* ───────── home: choose a path ───────── */
  /* The app on a phone. Shown on the home page until it is installed or waved away. */
  const APP_KEY = "latinlab.appcard";
  const LS_HIDE_APP = () => { const A = window.LabApp; return !A || A.installed() || rd(APP_KEY, 0) || !(A.canInstall() || A.android); };
  const installHow = () => h("p", {}, "In Chrome on the phone, open the \u22ee menu, choose ", h("b", {}, "Add to Home screen"), ", then ", h("b", {}, "Install"), ".");
  const installButton = () => h("button", { class: "btn", type: "button", onclick: async () => { if (await window.LabApp.install()) toast("Installed. Look for the laurel on your home screen."); route(); } }, "Install the app");
  function appCard() {
    return h("section", { class: "card appcard" },
      h("img", { src: "img/app/badge-192.png", alt: "", width: 56, height: 56 }),
      h("div", {}, h("h3", {}, "Latin Lab as an app"), h("p", {}, "Its own icon, the full screen, and everything but the photographs and the online voices without a connection."),
        window.LabApp.canInstall() ? null : installHow(),
        h("div", { class: "btns" }, window.LabApp.canInstall() ? installButton() : null,
          h("button", { class: "btn ghost", type: "button", onclick: () => { wr(APP_KEY, 1); route(); } }, "Not now"))));
  }
  /* Never reload by itself: somebody may be in the middle of a sentence. */
  if (window.LabApp) window.LabApp.onChange(() => {
    if (!window.LabApp.update || document.querySelector(".newver")) return;
    document.body.append(h("div", { class: "newver", role: "status" }, h("span", {}, "A new version of Latin Lab is ready."),
      h("button", { class: "btn small", type: "button", onclick: () => location.reload() }, "Use it"), h("button", { class: "btn ghost small", type: "button", onclick: (e) => e.target.parentNode.remove() }, "Later")));
  });
  if (window.LabApp) window.LabApp.onChange(() => { const r = location.hash.replace(/^#\/?/, ""); if (window.scrollY < 60 && (!r || r === "about")) route(); });   // never under somebody who is reading

  function homeView() {
    const root = h("div", {});
    root.append(banner(SECTION_ART.home, {
      overlay: true,
      eyebrow: "The paths",
      title: `Salve, ${me.name}.`,
      text: state.tier ? "Today\u2019s session is below. The paths are there whenever you want to go your own way." : "The lab assumes you already have some Latin. Pick the path that sounds like you; you can switch whenever you like.",
    }));
    root.append(todayCard());
    if (!LS_HIDE_APP()) root.append(appCard());

    const last = state.last && sentenceIndex.get(state.last);
    if (last) {
      const st = passageStats(last.passage);
      if (!st.finished) root.append(h("a", { class: "resume", href: `#/passage/${last.passage.id}/${last.idx}` },
        h("span", { class: "k" }, "Continue"), h("b", {}, last.passage.title), h("span", { class: "sub" }, `${last.passage.author} · ${unitWord(last.passage, 1)} ${last.idx + 1} of ${last.passage.sentences.length}`), h("span", { class: "go" }, "→")));
    }

    const grid = h("div", { class: "tiers" });
    E.TIERS.forEach((t) => {
      const s = tierStats(t.level);
      const started = s.doneS > 0;
      grid.append(h("button", {
        class: "tier-card" + (state.tier === t.level ? " current" : ""), type: "button", "aria-pressed": String(state.tier === t.level),
        onclick: () => { state.tier = t.level; save(); go("#/library"); },
      },
        medallion(TIER_ART[t.level - 1], "temple", "tier-art"),
        h("span", { class: "numeral", "aria-hidden": "true" }, NUMERAL[t.level - 1]),
        h("h3", {}, t.name),
        h("p", {}, t.blurb),
        h("div", { class: "tier-meta" }, `${s.passages} passages · ${s.sentences} sentences`),
        h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(s.sentences), "aria-valuenow": String(s.doneS), "aria-label": `${t.name} sentences completed` }, h("i", { style: `width:${s.sentences ? (100 * s.doneS) / s.sentences : 0}%` })),
        h("div", { class: "small" }, `${s.doneS}/${s.sentences} sentences done` + (s.avg != null ? ` · avg ${s.avg}%` : "")),
        h("span", { class: "tier-go" }, state.tier === t.level ? "Current path" : started ? "Continue" : "Choose", ic("chevron"))));
    });
    root.append(grid, iconRail("home"));
    return root;
  }

  /* ───────── library ───────── */
  const view = { q: "", type: "all", hide: false };
  function chipRow(label, opts, current, onPick) {
    return h("div", { class: "chips", role: "group", "aria-label": label },
      h("span", {}, label),
      opts.map(([val, text]) => h("button", { class: "chip", type: "button", "aria-pressed": String(current === val), onclick: () => { onPick(val); route(); } }, text)));
  }
  function libraryView() {
    const tier = state.tier || 2;
    const t = E.TIERS[tier - 1];
    const s = tierStats(tier);
    const grid = h("div", { class: "grid" });
    const count = h("p", { class: "count", "aria-live": "polite" });
    const fill = () => {
      const q = view.q.trim().toLowerCase();
      const list = PATH_PASSAGES.filter((p) => p.level === tier && (view.type === "all" || p.type === view.type)
        && (!view.hide || !passageStats(p).finished)
        && (!q || (p.title + " " + p.author + " " + p.work + " " + p.blurb).toLowerCase().includes(q)));
      count.textContent = `${list.length} passage${list.length === 1 ? "" : "s"} shown`;
      grid.replaceChildren(...(list.length ? list.map(card) : [h("div", { class: "empty" }, "Nothing matches those filters.")]));
    };
    const search = h("input", { class: "search", type: "search", placeholder: "Search title, author or work…", "aria-label": "Search passages", value: view.q, oninput: (e) => { view.q = e.target.value; fill(); } });
    const hide = h("label", { class: "check" }, h("input", { type: "checkbox", checked: view.hide, onchange: (e) => { view.hide = e.target.checked; fill(); } }), " Hide finished");
    fill();
    return h("div", {},
      banner(TIER_ART[tier - 1], {
        overlay: true,
        eyebrow: `Path ${NUMERAL[tier - 1]} · the library`,
        title: `${t.name}`,
        text: `${t.blurb} ${s.passages} passages, ${s.sentences} sentences · ${s.doneP} finished.`,
      }),
      h("div", { class: "filters" },
        chipRow("Path", E.TIERS.map((x) => [x.level, x.name]), tier, (v) => { state.tier = v; save(); }),
        chipRow("Genre", [["all", "All"], ["history", TYPES.history], ["fiction", TYPES.fiction]], view.type, (v) => (view.type = v))),
      h("div", { class: "toolbar" }, search, hide, count),
      grid,
      iconRail("library"));
  }
  function card(p) {
    const st = passageStats(p);
    const art = window.Art ? window.Art.portraitFor(p.author) : null;
    return h("a", { class: "card" + (st.finished ? " done" : ""), href: `#/passage/${p.id}` },
      h("div", { class: "card-head" },
        medallion(art, TYPE_ICON[p.type], "card-art"),
        h("div", {}, h("h3", {}, p.title),
          h("div", { class: "byline" }, `${p.author} · ${p.work} · ${p.date}`))),
      h("p", { class: "blurb" }, p.blurb),
      h("div", { class: "meta" },
        h("span", { class: `tag ${p.type}` }, ic(TYPE_ICON[p.type]), p.type === "history" ? "History" : "Fiction"),
        frankTag(p),
        h("span", { class: "level" }, `${p.sentences.length} ${unitWord(p, p.sentences.length)}`),
        st.finished ? h("span", { class: "tag done" }, ic("check"), "Finished") : null),
      h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(st.total), "aria-valuenow": String(st.done), "aria-label": `${Unit(p)}s completed` }, h("i", { style: `width:${(100 * st.done) / st.total}%` })),
      h("div", { class: "small" }, `${st.done}/${st.total} done` + (st.avg != null ? ` · avg ${st.avg}%` : "")));
  }

  /* ───────── books: a whole work, read page by page ───────── */
  function bookStats(id) {
    const pages = pagesOf(id);
    let sents = 0, done = 0, donePages = 0;
    for (const p of pages) {
      const st = passageStats(p);
      sents += st.total; done += st.done; if (st.finished) donePages++;
    }
    return { pages: pages.length, sents, done, donePages };
  }

  /** Books grouped by the work they belong to, so volumes of one work read as one shelf. */
  function seriesGroups() {
    const groups = [];
    const byName = new Map();
    for (const b of BOOKS) {
      const key = b.series || null;
      if (!key) { groups.push({ series: null, books: [b] }); continue; }
      if (!byName.has(key)) { const g = { series: key, books: [] }; byName.set(key, g); groups.push(g); }
      byName.get(key).books.push(b);
    }
    for (const g of groups) g.books.sort((a, b) => (a.volume || 0) - (b.volume || 0));
    return groups;
  }

  /** One card for a book, or for one volume of a work. */
  function bookCard(b, asVolume) {
    const st = bookStats(b.id);
    const pct = st.sents ? (100 * st.done) / st.sents : 0;
    return h("a", { class: "card book-card" + (st.done && st.done === st.sents ? " done" : ""), href: `#/book/${b.id}` },
      asVolume
        ? h("div", { class: "vol-head" },
            h("span", { class: "vol-no" }, b.volumeLabel || `Book ${b.volume || ""}`),
            st.done === st.sents && st.sents ? ic("check", "vol-done") : null)
        : null,
      h("h3", {}, asVolume ? (b.latinTitle || b.work) : b.title),
      h("div", { class: "byline" }, asVolume ? `${b.work} · ${st.pages} pages` : `${b.author} · ${b.work} · ${b.date}`),
      h("p", { class: "blurb" }, b.blurb),
      asVolume ? null : h("div", { class: "meta" },
        h("span", { class: `tag ${b.type}` }, ic(TYPE_ICON[b.type]), b.type === "history" ? "History" : "Fiction"),
        h("span", { class: "level" }, `${st.pages} page${st.pages === 1 ? "" : "s"}`)),
      h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(st.sents), "aria-valuenow": String(st.done), "aria-label": "Paragraphs completed" },
        h("i", { style: `width:${pct}%` })),
      h("div", { class: "small" }, `${st.done}/${st.sents} done`),
      h("span", { class: "tier-go" }, st.done ? "Continue" : "Start", ic("chevron")));
  }

  function booksView() {
    const root = h("div", {});
    root.append(banner(SECTION_ART.books, {
      overlay: true, eyebrow: "Books", title: "Whole works",
      text: "A work taken a page at a time and in order, instead of excerpted. Pick a book to translate.",
    }));
    for (const g of seriesGroups()) {
      if (!g.series) { root.append(h("div", { class: "grid" }, g.books.map((b) => bookCard(b, false)))); continue; }
      const first = g.books[0];
      const tot = g.books.reduce((a, b) => { const st = bookStats(b.id); a.p += st.pages; a.d += st.done; a.s += st.sents; return a; }, { p: 0, d: 0, s: 0 });
      root.append(h("section", { class: "series" },
        h("header", {},
          h("p", { class: "eyebrow" }, `${first.author} · ${first.date}`),
          h("h2", {}, g.series),
          h("p", { class: "lede" }, `${g.books.length} book${g.books.length === 1 ? "" : "s"} available · ${tot.p} pages · ${tot.d}/${tot.s} paragraphs done`)),
        h("div", { class: "grid vols" }, g.books.map((b) => bookCard(b, true)))));
    }
    root.append(iconRail("books"));
    return root;
  }

  function bookView(b) {
    const pages = pagesOf(b.id);
    const st = bookStats(b.id);
    const next = pages.find((p) => !passageStats(p).finished) || pages[0];
    const root = h("div", {});
    root.append(
      banner(SECTION_ART.books, { overlay: true, eyebrow: "Book", title: b.title, text: b.blurb }),
      h("section", { class: "hero compact" },
        b.latinTitle ? h("p", { class: "latin-title", lang: "la" }, b.latinTitle) : null,
        h("p", {}, `${b.author} · ${b.work} · ${b.date} · ${TIER_NAME(b.level)} · ${st.pages} pages, ${st.sents} ${b.unit ? b.unit + "s" : "sentences"}`)),
      b.about ? h("details", { class: "setup" }, h("summary", {}, "About this book"), h("p", { style: "margin-top:8px" }, b.about)) : null,
      h("div", { class: "btns", style: "margin:12px 0" },
        next ? h("a", { class: "btn", href: `#/passage/${next.id}` }, st.done ? "Continue translating" : "Start at page 1") : null,
        /* Reading and translating are two different things to want from a novel, and the
           shelf should offer both rather than only the exercise. */
        pages.length ? h("a", { class: "btn ghost", href: `#/read/${(next || pages[0]).id}` }, ic("book"), "Read with glosses") : null,
        h("span", { class: "grow" }),
        h("span", { class: "small" }, `${st.donePages}/${st.pages} pages finished`)));
    const list = h("ol", { class: "pages" });
    pages.forEach((p) => {
      const ps = passageStats(p);
      list.append(h("li", {},
        h("a", { class: "page-row" + (ps.finished ? " done" : ""), href: `#/passage/${p.id}` },
          h("span", { class: "pno" }, ps.finished ? ic("check") : String(p.page)),
          h("span", { class: "ptitle" }, p.title, h("span", { class: "pref" }, p.work)),
          h("span", { class: "pdone" }, `${ps.done}/${ps.total}`)),
        h("a", { class: "page-read", href: `#/read/${p.id}`, title: `Read page ${p.page} with glosses` }, ic("book"))));
    });
    root.append(list);
    if (b.sourceNote) root.append(h("p", { class: "note-small" }, b.sourceNote));
    // Move between volumes of the same work without going back to the shelf.
    if (b.series) {
      const sibs = BOOKS.filter((x) => x.series === b.series).sort((x, y) => (x.volume || 0) - (y.volume || 0));
      const i = sibs.indexOf(b);
      if (sibs.length > 1) {
        const nav = h("nav", { class: "vol-nav", "aria-label": "Other books of this work" });
        nav.append(i > 0
          ? h("a", { class: "btn ghost", href: `#/book/${sibs[i - 1].id}` }, "← " + (sibs[i - 1].volumeLabel || sibs[i - 1].title))
          : h("span", {}));
        nav.append(h("a", { class: "btn ghost", href: "#/books" }, "All books"));
        nav.append(i < sibs.length - 1
          ? h("a", { class: "btn ghost", href: `#/book/${sibs[i + 1].id}` }, (sibs[i + 1].volumeLabel || sibs[i + 1].title) + " →")
          : h("span", {}));
        root.append(nav);
      }
    }
    root.append(iconRail("books"));
    return root;
  }

  /* ───────── passage view ───────── */
  const session = {};
  const sess = (sid) => { const k = sid + "|" + direction(); return (session[k] = session[k] || { text: "", result: null, hints: new Set(), over: new Set(), revealed: 0, openHint: null, step: 0, sv: null }); };
  /* Having just been shown the answer, writing it out is copying. It is marked and nothing is
     recorded, until long enough has passed that getting it right would mean something: the same
     ten minutes the review ladder uses. */
  const justSeen = (ss) => !!ss.revealed && Date.now() - ss.revealed < LR.SAME_SESSION_MS;

  function passageView(p, idxRaw) {
    const complete = idxRaw === "done";
    let idx = parseInt(idxRaw, 10);
    if (isNaN(idx) || idx < 0 || idx >= p.sentences.length) idx = firstTodo(p);
    const root = h("div", {});
    root.append(
      p.book && bookById.has(p.book)
        ? h("div", { class: "crumb" }, h("a", { href: `#/book/${p.book}` }, `← ${bookById.get(p.book).title}`),
            h("span", { class: "crumb-page" }, `Page ${p.page} of ${pagesOf(p.book).length}`))
        : h("div", { class: "crumb" }, h("a", { href: "#/library" }, `← ${TIER_NAME(p.level)} library`)),
      banner(sceneFor(p), { cls: "slim" }),
      h("header", { class: "passage-head" },
        medallion(window.Art ? window.Art.portraitFor(p.author) : null, TYPE_ICON[p.type], "head-art"),
        h("div", {},
          h("p", { class: "eyebrow" }, p.book && bookById.has(p.book) ? `Page ${p.page} of ${pagesOf(p.book).length}` : `${TIER_NAME(p.level)} path`),
          h("h1", {}, p.title),
          h("div", { class: "byline" }, `${p.author} · ${p.work} · ${p.date} · ${TIER_NAME(p.level)} · ${p.sentences.length} ${unitWord(p, p.sentences.length)}`), frankTag(p))));
    if (complete) { root.append(completeView(p)); return root; }

    root.append(idx === 0
      ? h("div", { class: "setup" }, p.setup)
      : h("details", { class: "setup" }, h("summary", {}, "Background"), h("p", { style: "margin-top:8px" }, p.setup)));

    const steps = h("ol", { class: "steps" + (unitOf(p) === "paragraph" ? " para" : ""), "aria-label": `${Unit(p)}s` });
    p.sentences.forEach((s, i) => {
      const b = bestOf(s);
      steps.append(h("li", {}, h("button", {
        type: "button", class: b && b.pct >= 60 ? "done" : "",
        "aria-current": i === idx ? "step" : null,
        "aria-label": `${Unit(p)} ${i + 1}` + (b ? `, best ${b.pct}%` : ""),
        onclick: () => (location.hash = `#/passage/${p.id}/${i}`),
      }, String(i + 1))));
    });
    root.append(steps, sentencePanel(p, idx), iconRail(p.book ? "books" : "library"));
    return root;
  }

  /* ───────── direction ─────────
   * en2la (the default) prompts with English and marks the Latin you write.
   * la2en keeps the original direction for anyone who wants to read rather than compose.
   */
  /* A review run asks each clause in the direction it was missed in, whatever the toggle says. */
  let reviewDir = null;
  const direction = () => reviewDir || state.dir || "en2la";
  const isToLatin = () => direction() === "en2la";

  /**
   * Progress is kept per direction: reading a sentence and composing it are different
   * achievements. la2en keeps the bare sentence id so progress saved before now survives.
   */
  const bestKey = (s, dir) => ((dir || (isToLatin() ? "en2la" : "la2en")) === "en2la" ? s.id + "#la" : s.id);
  const bestOf = (s, dir) => state.best[bestKey(s, dir)];

  /** The English cue for a chunk: what this piece of the sentence has to say. */
  function cueOf(part) {
    if (part.concept) return part.concept;
    const label = (part.hint || "").split(" — ")[0];
    return label || "this chunk";
  }

  /* ───────── practice steps ─────────
     Five ways at the same sentence, each with less given than the last. The first three are
     practice and live in js/steps.js; four and five are composition as it always was, with the
     chunk row and without it. Reviews go straight to composition: a clause comes back because it
     was missed there, and only writing it settles that. */
  const STEPS = [[1, "Choose", "Pick the right form of each word"], [2, "Gaps", "Type the missing words from their dictionary forms"],
    [3, "Clause", "Write the missing clauses"], [4, "Sentence", "Write it all, with an English cue for each clause"], [5, "Free", "Write it from the English alone"]];
  const homeStep = () => (state.freeCompose ? 5 : state.step || 4);
  function stepOf(p, ss) {
    if (ss.review || !isToLatin()) return state.freeCompose ? 5 : 4;
    const n = ss.step || homeStep();
    return p.book && n < 3 ? 3 : n;      // the books have no word data for the first two
  }
  function setStep(ss, n, asHome) {
    ss.step = n; ss.sv = null; ss.result = null;
    if (asHome) { state.step = n === 5 ? 4 : n; state.freeCompose = n === 5; save(); }
    route();
  }
  function stepBar(p, s, ss, now) {
    const done = (state.steps || {})[s.id] || {};
    return h("div", { class: "stepbar", role: "group", "aria-label": "Practice step" },
      STEPS.filter(([n]) => !p.book || n >= 3).map(([n, label, title]) => h("button", {
        class: "stepbtn", type: "button", title, "aria-pressed": String(n === now),
        onclick: () => setStep(ss, n, true),
      }, h("i", {}, String(n)), label, done[n] === 100 ? ic("check") : null)));
  }

  function directionToggle() {
    const set = (v) => {
      if ((state.dir || "en2la") === v) return;
      state.dir = v; save();
      // The draft, hints and result belong to the direction they were made in.
      for (const k of Object.keys(session)) delete session[k];
      route();
    };
    const mk = (v, text, title) => h("button", {
      class: "chip", type: "button", title, "aria-pressed": String((state.dir || "en2la") === v),
      onclick: () => set(v),
    }, text);
    return h("div", { class: "chips dir", role: "group", "aria-label": "Direction" },
      h("span", {}, ic("compass"), "Direction"),
      mk("en2la", "English → Latin", "You are given the English and write the Latin"),
      mk("la2en", "Latin → English", "You are given the Latin and write the English"));
  }

  function sentencePanel(p, idx, nav) {
    const s = p.sentences[idx];
    const ss = sess(s.id);
    const checked = !!ss.result;
    const panel = h("section", { class: "panel" });
    ss.review = !!nav;
    const lv = p.level;

    const toLatin = isToLatin();

    if (idx > 0) {
      panel.append(h("div", { class: "earlier", lang: "la" }, h("span", { class: "k" }, "Earlier: "), p.sentences.slice(0, idx).map((x) => E.latinOf(x)).join(" ")));
    }

    panel.append(h("h2", {}, ic(toLatin ? "quill" : "scroll", "h2-icon", toLatin ? "Composing" : "Reading"), `${Unit(p)} ${idx + 1} of ${p.sentences.length}`), reviewDir ? null : directionToggle());

    // The prompt: the English to render into Latin, or the Latin to render into English.
    const longUnit = unitOf(p) === "paragraph";
    const line = h("p", { class: (toLatin ? "prompt-en" : "latin") + (longUnit ? " many" : ""), lang: toLatin ? "en" : "la" });
    const hintBox = h("div", { class: "hintbox", "aria-live": "polite" });
    const hintNote = h("div", { class: "hint-note" });
    const updateHintCount = () => { hintNote.textContent = ss.hints.size ? `Hints used: ${ss.hints.size} (−${E.HINT_COST[lv - 1] * ss.hints.size} XP)` : ""; };
    const showHint = (i) => {
      const part = s.parts[i];
      // Going into Latin, the Latin itself is the answer, so a hint gives the parse, not the word.
      hintBox.replaceChildren(toLatin
        ? h("span", { class: "cue" }, cueOf(part))
        : h("span", { class: "la" }, part.la), " — ", toLatin ? E.maskHint(part) : part.hint);
    };

    /* Free composition: the chunk row is the scaffolding, and for somebody who has outgrown it
       it is also the answer. It gives the number of clauses, what each one means and the order
       Latin puts them in — which between them is most of the work of composing. Hidden, the
       prompt is the English and nothing else, which is what writing Latin actually is. It
       comes back the moment the answer is checked, because then it is the marking. */
    const step = stepOf(p, ss);
    const free = step === 5 && toLatin && !checked;
    if (toLatin && !ss.review) panel.append(stepBar(p, s, ss, step));
    if (toLatin && step < 4) {
      if (haveBundle("steps")) panel.append(StepsView(h, stepHelpers(p, idx), { p, s, ss, step }));
      else {
        panel.append(h("p", { class: "lede" }, "Fetching the word forms\u2026"));
        ensureBundle("steps").then((ok) => { if (ok) route(); else { toast("Could not load the practice steps."); setStep(ss, 4); } });
      }
      return panel;
    }

    if (toLatin) {
      panel.append(h("p", { class: "prompt-label" }, longUnit ? "Put this whole paragraph into Latin:" : "Put this into Latin:"),
        h("blockquote", { class: "prompt-en" + (longUnit ? " para" : ""), lang: "en" }, s.model));
      if (!free) line.append(h("span", { class: "k" }, "Chunks, in Latin word order: "));
    }

    if (!free) s.parts.forEach((part, i) => {
      const st = checked ? ss.result.results[i].status : null;
      const cls = "chunk" + (checked ? ` static ${ss.over.has(i) || st === "alt" ? "ok" : st}` : ss.openHint === i ? " open" : "");
      line.append(h("button", {
        type: "button", class: cls, lang: toLatin && !checked ? "en" : "la",
        onclick: () => {
          if (checked) {
            const target = document.getElementById(`part-${s.id}-${i}`);
            if (target) { target.scrollIntoView({ behavior: "smooth", block: "center" }); target.querySelector("summary")?.focus({ preventScroll: true }); }
            return;
          }
          if (toLatin || !part.ungraded) ss.hints.add(i);
          ss.openHint = i; showHint(i);
          line.querySelectorAll(".chunk").forEach((c, j) => c.classList.toggle("open", j === i));
          updateHintCount();
        },
        // Once checked, the Latin is no longer a secret, so show it on the chunk either way.
      }, toLatin && !checked ? cueOf(part) : part.la), " ");
    });

    if (free) {
      /* nothing to tap */
      hintBox.textContent = `${s.parts.length} clauses in the Latin. Nothing else until you check.`;
    }
    else if (ss.openHint != null) showHint(ss.openHint);
    else if (checked) hintBox.textContent = "Tap any chunk to jump to its explanation.";
    else hintBox.textContent = toLatin
      ? `Tap a chunk for its grammar: which form the Latin needs. The first tap on a chunk costs ${E.HINT_COST[lv - 1]} XP.`
      : `Tap any underlined chunk for a hint. The first hint on a chunk costs ${E.HINT_COST[lv - 1]} XP.`;

    panel.append(line, hintBox, hintNote);
    updateHintCount();

    const ta = h("textarea", {
      id: "answer", rows: unitOf(p) === "paragraph" ? "9" : "4", spellcheck: String(!toLatin), autocomplete: "off", autocapitalize: "sentences",
      lang: toLatin ? "la" : "en",
      placeholder: toLatin ? "Write your Latin here…" : "Write your English translation here…",
      "aria-label": toLatin ? "Your Latin" : "Your English translation",
      oninput: (e) => (ss.text = e.target.value),
      onkeydown: (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); doCheck(); } },
    });
    ta.value = ss.text;
    panel.append(h("label", { class: "ans", for: "answer" }, toLatin ? "Your Latin" : "Your translation"), ta);
    if (toLatin) panel.append(h("p", { class: "note-small" }, "Macrons are optional, and u/v and i/j are treated the same. Word order is free, though a preposition stays with its noun: endings are what count."));

    const doCheck = () => {
      if (E.norm(ss.text).split(" ").filter(Boolean).length < 2) { toast(toLatin ? "Write some Latin first." : "Write a translation first."); ta.focus(); return; }
      ss.copied = justSeen(ss);
      ss.result = toLatin ? E.gradeSentenceLatin(s, ss.text) : E.gradeSentence(s, ss.text);
      ss.dir = toLatin ? "en2la" : "la2en";
      ss.over = new Set();
      /* A padded answer is shown its marking but is not an attempt: no XP, no best score, no
         streak — and, above all, no entries in the review queue. Recording misses for an
         answer nobody meant as a translation would fill tomorrow's review with chunks the
         learner never really got wrong. */
      if (!ss.result.padded && !ss.copied) { recordAttempt(s, ss, lv); returnTomorrow(s, ss); }
      state.last = s.id; save();
      route();
      requestAnimationFrame(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };

    const btns = h("div", { class: "btns" });
    btns.append(h("button", { class: "btn", type: "button", onclick: doCheck }, checked ? "Check again" : toLatin ? "Check my Latin" : "Check translation"));
    if (!checked) btns.append(h("button", { class: "btn ghost", type: "button", onclick: () => { ss.revealed = Date.now(); route(); } },
      toLatin ? "Show the Latin (0 XP)" : "Show a model translation (0 XP)"));
    if (idx > 0) btns.append(h("span", { class: "grow" }), h("a", { class: "btn ghost small", href: `#/passage/${p.id}/${idx - 1}` }, "← Previous"));
    panel.append(btns);
    if (ss.revealed && !checked) {
      panel.append(modelBox(s, toLatin
        ? "The Latin. Writing it now is copying, so it will be marked but not counted. Come back in ten minutes and do it from memory."
        : "Model translation. For the next ten minutes your answer will be marked but not counted."));
    }
    if (checked) panel.append(resultView(p, idx, s, ss, lv, nav));
    return panel;
  }

  /* What the steps need from the rest of the lab. */
  function stepHelpers(p, idx) {
    const s = p.sentences[idx], ss = sess(s.id);
    return {
      E, ic, route, seen: () => { ss.stepped = Date.now(); },
      cue: cueOf,
      next: (n) => setStep(ss, n),
      onward: idx < p.sentences.length - 1 ? { href: `#/passage/${p.id}/${idx + 1}`, label: `Next ${unitWord(p, 1)} \u2192` } : { href: `#/passage/${p.id}/done`, label: "Finish passage \u2192" },
      /* A step pays a share of what composing would, once, for its best result. It is not a
         best score and does not finish the sentence: only writing it does that. */
      record: (n, pct, parts) => {
        touchStreak();
        const all = state.steps || (state.steps = {}), mine = all[s.id] || (all[s.id] = {});
        const worth = (x) => Math.round(((x || 0) / 100) * parts * E.XP_PER_PART[p.level - 1] * [0, 0.2, 0.3, 0.4][n]);
        const gain = Math.max(0, worth(pct) - worth(mine[n]));
        mine[n] = Math.max(mine[n] || 0, pct);
        state.xp += gain; state.last = s.id;
        save(); renderHeader("passage");
        return gain;
      },
    };
  }

  /* A sentence written straight after climbing its steps was written with most of it fresh in
     mind. It counts, and it comes back tomorrow without the steps, which is the real test. */
  function returnTomorrow(s, ss) {
    if (!ss.stepped || Date.now() - ss.stepped > LR.SAME_SESSION_MS * 3) return;
    ss.stepped = 0;
    const now = Date.now(), tomorrow = (rec) => { rec.reps = 0; rec.last = now; rec.due = now + LR.DAY; };
    /* Clauses already on the ladder that were right this time wait for the unaided test too;
       help just before does not make it a recall. Any still wrong stay due now. */
    let any = false;
    s.parts.forEach((x, i) => {
      const rec = state.weak[LR.keyOf(s.id, i, ss.dir)];
      if (rec) { any = true; if (E.isRight(ss.result.results[i])) tomorrow(rec); }
    });
    if (!any) {
      const i = s.parts.reduce((a, x, j) => (!x.ungraded && (a < 0 || x.la.length > s.parts[a].la.length) ? j : a), -1);
      if (i < 0) return;
      tomorrow(state.weak[LR.keyOf(s.id, i, ss.dir)] = LR.blank(s.id, i, now, ss.dir));
    }
    ss.back = true;
    save();
  }

  const modelBox = (s, label) => isToLatin()
    ? h("div", { class: "model" }, h("h3", {}, label || "The Latin"), h("p", { lang: "la" }, E.latinOf(s)))
    : h("div", { class: "model" }, h("h3", {}, label || "A good translation"), h("p", {}, s.model));

  function xpFor(res, ss, lv) {
    const per = E.XP_PER_PART[lv - 1], hc = E.HINT_COST[lv - 1];
    const auto = res.results.filter((r, i) => E.isRight(r) && !ss.over.has(i)).length;
    const raw = per * auto + Math.round(per / 2) * ss.over.size - hc * ss.hints.size;
    return ss.copied ? 0 : Math.max(0, raw);
  }

  function recordAttempt(s, ss, lv) {
    touchStreak();
    tick(ss.review ? "review" : "fresh");
    const now = Date.now();
    ss.result.results.forEach((r, i) => {
      const part = s.parts[i];
      if (r.status === "skip") return;
      const k = LR.keyOf(s.id, i, ss.dir);
      if (E.isRight(r)) {
        state.stats[part.cat].r++;
        /* Only chunks you have already missed are tracked, so a first-time pass
           schedules nothing — the queue stays a list of your actual weak spots. */
        if (state.weak[k]) LR.onPass(state.weak[k], now);
      } else {
        state.stats[part.cat].w++;
        LR.onMiss(state.weak[k] || (state.weak[k] = LR.blank(s.id, i, now, ss.dir)), now);
      }
    });
    awardXp(s, ss, lv);
    save();
    renderHeader(parse().name);
  }

  function awardXp(s, ss, lv) {
    const res = ss.result;
    const pct = Math.min(100, Math.round((100 * (res.right + ss.over.size)) / res.total));
    const xp = xpFor(res, ss, lv);
    const key = bestKey(s, ss.dir);
    const prev = state.best[key] || { pct: 0, xp: 0, attempts: 0 };
    const gain = Math.max(0, xp - prev.xp);
    state.xp += gain;
    /* `at` is when the best score was reached, which the cross-device merge uses to break ties. */
    state.best[key] = { pct: Math.max(prev.pct, pct), xp: Math.max(prev.xp, xp), attempts: prev.attempts + 1, at: pct > prev.pct || !prev.at ? Date.now() : prev.at };
    ss.lastGain = gain;
  }

  function resultView(p, idx, s, ss, lv, nav) {
    const res = ss.result;
    const toLatin = (ss.dir || (isToLatin() ? "en2la" : "la2en")) === "en2la";
    const right = res.right + ss.over.size;
    const percent = Math.round((100 * right) / res.total);
    /* A padded answer gets its marking but no verdict: congratulating somebody on 100% for a
       word bag, and then saying underneath that it was not scored, would be two messages that
       contradict each other. The ring shows a dash for the same reason. */
    const [head, sub] = res.padded
      ? ["Not scored", "This is longer than a translation. Trim it and check again."]
      : E.verdict(percent);
    const color = res.padded ? "var(--ink-2)" : percent >= 80 ? "var(--good)" : percent >= 50 ? "var(--gold)" : "var(--bad)";

    const wrap = h("div", { id: "result", tabindex: "-1" });
    wrap.append(
      h("hr", { class: "rule" }),
      h("div", { class: "result-top" },
        h("div", { class: "ring-wrap" },
          !res.padded && percent >= 80 ? ic("wreath", "ring-wreath") : null,
          h("div", { class: "ring", style: `--p:${res.padded ? 0 : percent};--c:${color}`, role: "img",
            "aria-label": res.padded ? "not scored" : `${percent} percent` },
            h("span", {}, res.padded ? "\u2014" : percent + "%"))),
        h("div", { class: "verdict" }, h("h2", {}, head), h("p", {}, sub),
          h("div", { class: "xp" }, res.padded ? "Nothing recorded for this attempt."
            : ss.copied ? "Not counted: the answer had just been shown. Try it from memory in ten minutes."
            : ss.lastGain ? `+${ss.lastGain} XP` : "No new XP (your best score for this sentence still stands)."))),
      h("p", { class: "mine" }, "You wrote: ", h("q", { lang: toLatin ? "la" : "en" }, ss.text.trim())));

    if (res.padded) {
      wrap.append(h("p", { class: "thin padded" },
        h("b", {}, "Not scored: "),
        `you wrote ${res.words} words where the full ${toLatin ? "Latin" : "translation"} runs to about ${res.modelWords}. `,
        "Chunks are matched anywhere in what you wrote, so an answer this long collects marks by covering the ground rather than by translating. ",
        "The marking below still stands \u2014 trim it to a real translation and check again to score it."));
    }

    /* Composing into Latin, the mark is per clause, which does not answer the question you
       have at this point: what did I put that he did not. A word-by-word alignment does. It is
       only shown going into Latin, because that is the direction with one right answer to
       line up against — an English translation has many, and marking a learner's good wording
       as "changed" against the lab's would be wrong in a way that is hard to argue with. */
    if (toLatin && window.LDiff && !res.padded && ss.text.trim()) {
      /* A synonym that has just been marked right is not struck out in red underneath: for the
         comparison it counts as the word it stands in for. */
      const same = new Map(res.results.flatMap((r) => (r.status === "alt" ? r.swaps : [])));
      const d = LDiff.compare(ss.text, E.latinOf(s), (w) => E.laTokens(w).map((t) => same.get(t) || t));
      if (!d.exact) {
        const row = h("p", { class: "dline", lang: "la" });
        d.ops.forEach((o, i) => {
          if (i) row.append(document.createTextNode(" "));
          if (o.op === "same") row.append(h("span", {}, o.mine));
          else if (o.op === "changed") row.append(h("span", { class: "d-was", title: "you wrote this" }, o.mine),
            h("span", { class: "d-arrow", "aria-hidden": "true" }, "\u2192"),
            h("span", { class: "d-is", title: "the author wrote this" }, o.theirs));
          else if (o.op === "extra") row.append(h("span", { class: "d-extra", title: "not in the original" }, o.mine));
          else row.append(h("span", { class: "d-missing", title: "you left this out" }, o.theirs));
        });
        const bits = [];
        if (d.changed) bits.push(`${d.changed} ${d.changed === 1 ? "word" : "words"} different`);
        if (d.missing) bits.push(`${d.missing} left out`);
        if (d.extra) bits.push(`${d.extra} not in the original`);
        wrap.append(h("div", { class: "diff" },
          h("div", { class: "d-top" }, h("b", {}, "Against the original"), h("span", { class: "d-sum" }, bits.join(" \u00b7 "))),
          row,
          /* Said out loud, because a learner looking at a red word needs to know the lab is
             not claiming it is wrong Latin — only that it is not what this author wrote. */
          h("p", { class: "d-note" }, "This is what the author wrote, not the only correct Latin. Your clause marks above are the score; this is for comparison.")));
      }
    }

    // Chunks are found anywhere in the answer, so a part-translation can still collect marks.
    if (res.thin) {
      wrap.append(h("p", { class: "thin" },
        h("b", {}, "Heads up: "),
        `your answer is ${res.words} words where the full ${toLatin ? "Latin" : "translation"} runs to about ${res.modelWords}. `,
        "Chunks are matched anywhere in what you wrote, so a clause you left out can still score if its words turn up elsewhere. Check that every clause is actually there."));
    }

    if (ss.back) wrap.append(h("p", { class: "thin" }, "You built this one up step by step, so it will come back tomorrow without the steps."));
    else if (toLatin && !ss.review && !res.padded && percent < 60) wrap.append(h("div", { class: "thin ladder" },
      h("p", {}, "A lot of this got away. You can build the sentence up instead: ", p.book ? "a clause at a time, then the whole." : "choose the forms, fill the gaps, finish the clauses, then write it."),
      h("button", { class: "btn small", type: "button", onclick: () => { ss.text = ""; setStep(ss, p.book ? 3 : 1); } }, "Take it in steps")));

    const list = h("ol", { class: "parts" });
    res.results.forEach((r, i) => {
      if (r.status === "skip") return;
      const part = s.parts[i];
      const over = ss.over.has(i);
      const status = over ? "overridden" : r.status;
      const label = over ? "Counted (your call)" : r.status === "alt" ? "Good Latin" : r.status === "ok" ? "Correct" : r.status === "wrong" ? "Mistake" : "Missing";
      const li = h("li", { class: `part ${status}${status === "alt" ? " ok" : ""}`, id: `part-${s.id}-${i}` });
      li.append(h("header", {}, h("span", { class: "la", lang: "la" }, part.la), h("span", { class: "status" }, ic(STATUS_ICON[status] || STATUS_ICON[r.status]), label), h("span", { class: "cat" }, CATS[part.cat])));
      li.append(toLatin
        ? h("div", { class: "expect" }, "For: ", h("b", {}, cueOf(part)), " → ", h("b", { lang: "la" }, part.la))
        : h("div", { class: "expect" }, "Looking for: ", h("b", {}, part.concept)));
      if (r.status === "alt") li.append(h("div", { class: "tip" },
        "Right, in other words: ", r.swaps.flatMap(([mine, his], k) => [k ? "; " : "", h("q", { lang: "la" }, mine), " is as good here as ", h("q", { lang: "la" }, his)]), `, which is what ${p.author.replace(/ \(.*/, "")} wrote.`));
      if (r.status === "wrong") li.append(h("div", { class: "problem" }, r.msg));
      if (r.status === "miss") {
        const hint = String(part.hint || "").replace(/\.+$/, "");
        li.append(h("div", { class: "problem" }, toLatin
          ? `Nothing in your Latin matched “${part.la}”. Hint: ${hint}.`
          : `I couldn’t find “${part.concept}” in your answer. Hint: ${hint}.`));
      }
      (r.tips || []).forEach((t) => li.append(h("div", { class: "tip" }, "Style note: " + t)));
      li.append(h("details", { open: !E.isRight(r) }, h("summary", {}, "Why?"), h("p", {}, part.why)));
      if (!E.isRight(r) && !over && !res.padded && !ss.copied) {
        li.append(h("div", { class: "btns", style: "margin-top:6px" },
          h("button", { class: "btn ghost small", type: "button", title: "Use this if your answer is right but the grader didn’t recognize it", onclick: () => override(s, ss, i, lv) }, toLatin ? "My Latin is right: count it" : "My wording is right: count it")));
      }
      list.append(li);
    });
    wrap.append(list, modelBox(s));

    const next = h("div", { class: "btns", style: "margin-top:18px" });
    next.append(h("button", { class: "btn ghost", type: "button", onclick: () => { ss.result = null; route(); document.getElementById("answer")?.focus(); } }, "Edit & try again"));
    if (nav) next.append(h("a", { class: "btn", href: nav.href }, nav.label));
    else {
      const last = idx === p.sentences.length - 1;
      next.append(h("a", { class: "btn", href: last ? `#/passage/${p.id}/done` : `#/passage/${p.id}/${idx + 1}` }, last ? "Finish passage →" : `Next ${unitWord(p, 1)} →`));
    }
    wrap.append(next);
    return wrap;
  }

  function override(s, ss, i, lv) {
    ss.over.add(i);
    const part = s.parts[i];
    state.stats[part.cat].w = Math.max(0, state.stats[part.cat].w - 1);
    state.stats[part.cat].r++;
    const k = LR.keyOf(s.id, i, ss.dir);
    /* An override is the person telling the grader it was wrong, so it counts as a
       recall — on the same terms as any other, including the same-sitting rule, which
       is what stops a sentence being graduated by overriding it four times running. */
    if (state.weak[k]) LR.onPass(state.weak[k], Date.now());
    const key = bestKey(s, ss.dir);
    const prev = state.best[key];
    const res = ss.result;
    const pct = Math.min(100, Math.round((100 * (res.right + ss.over.size)) / res.total));
    const xp = xpFor(res, ss, lv);
    const gain = Math.max(0, xp - (prev ? prev.xp : 0));
    state.xp += gain;
    ss.lastGain = (ss.lastGain || 0) + gain;
    state.best[key] = { pct: Math.max(prev ? prev.pct : 0, pct), xp: Math.max(prev ? prev.xp : 0, xp), attempts: prev ? prev.attempts : 1, at: prev && pct <= prev.pct && prev.at ? prev.at : Date.now() };
    save();
    route();
    document.getElementById(`part-${s.id}-${i}`)?.scrollIntoView({ block: "center" });
  }

  function completeView(p) {
    const st = passageStats(p);
    // Inside a book the sequel is the next page, not some other passage at this level.
    const inBook = p.book && bookById.has(p.book);
    const pages = inBook ? pagesOf(p.book) : null;
    const nxt = inBook ? pages[pages.findIndex((x) => x.id === p.id) + 1] || null : nextPassage(p);
    return h("section", { class: "panel complete" },
      h("div", { class: "big-wrap" }, ic("laurel", "big-sprig l"), h("div", { class: "big" }, "Perfectum est."), ic("laurel", "big-sprig r")),
      h("p", {}, `${st.done}/${st.total} ${unitWord(p, st.total)} passed` + (st.avg != null ? `, average ${st.avg}%.` : ".")),
      h("div", { class: "cols" },
        h("div", {}, h("h3", {}, "The Latin"), h("p", { lang: "la", class: "full" }, p.sentences.map((s) => E.latinOf(s)).join(" "))),
        h("div", {}, h("h3", {}, "A good translation"), h("p", { class: "full" }, p.sentences.map((s) => s.model).join(" ")))),
      p.afterword ? h("div", { class: "setup", style: "text-align:left" }, h("b", {}, "Afterword. "), p.afterword) : null,
      h("div", { class: "btns", style: "justify-content:center" },
        h("a", { class: "btn ghost", href: `#/passage/${p.id}/0` }, "Replay"),
        inBook ? null : h("a", { class: "btn ghost", href: `#/words/from/${p.id}` }, "Learn its words"),
        nxt ? h("a", { class: "btn", href: `#/passage/${nxt.id}` }, inBook ? `Next page: ${nxt.title} →` : "Next passage →") : null,
        inBook
          ? h("a", { class: nxt ? "btn ghost" : "btn", href: `#/book/${p.book}` }, nxt ? "Contents" : "Back to the book")
          : h("a", { class: nxt ? "btn ghost" : "btn", href: "#/library" }, "Back to library")));
  }

  /* ───────── journal ───────── */
  function journalView() {
    const root = h("div", {});
    root.append(banner(SECTION_ART.journal, { overlay: true, eyebrow: "The record", title: "Mistake Journal",
      text: "Every slip is logged here. A mistake is due at once, then tomorrow, then at widening gaps, and leaves for good once you have recalled it six times running." }));
    /* Review comes first, and above the early return below: what you owe today is the
       half of this page you can act on, and it must not be hidden behind a check meant
       for the accuracy chart. */
    const now = Date.now();
    const c = LR.counts(state.weak, knownSentences, now);
    if (c.total) {
      root.append(h("h2", {}, "Review"));
      root.append(h("div", { class: "revstats" },
        h("div", { class: "revstat" + (c.due ? " hot" : "") }, h("b", {}, String(c.due)), h("span", {}, "due now")),
        h("div", { class: "revstat" }, h("b", {}, String(c.learning)), h("span", {}, "on the ladder")),
        h("div", { class: "revstat" }, h("b", {}, String(c.graduated)), h("span", {}, "settled"))));
      if (c.due) {
        root.append(h("div", { class: "btns", style: "margin-bottom:14px" },
          h("a", { class: "btn", href: "#/review" }, `Review ${c.due} now \u2192`)));
      } else if (c.learning) {
        root.append(h("p", { class: "lede" }, `Nothing due. The next chunk comes back ${LR.whenWord(LR.nextDueAt(state.weak, knownSentences, now), now)}.`));
      }
    }

    const rows = Object.keys(CATS).map((k) => {
      const { r, w } = state.stats[k]; const total = r + w;
      return { k, r, w, total, rate: total ? Math.round((100 * r) / total) : null };
    });
    if (!rows.some((x) => x.total)) {
      root.append(h("div", { class: "empty" }, "Nothing yet. Translate a sentence and your accuracy by skill will appear here.", h("div", { class: "btns", style: "justify-content:center" }, h("a", { class: "btn", href: "#/library" }, "Start translating"))), iconRail("journal"));
      /* Note this returns before the accuracy chart but after the review block above, so
         somebody with reviews owed and no graded chunks yet still sees them. */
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

    /* The detail: every chunk owed today, worst first. Only the due ones — the whole
       pile would be a wall you cannot act on, which is what it used to be. */
    /* Counting uses knownSentences, but this list draws each chunk's Latin, so it can only
       show the ones whose text is in memory. A book that is not loaded is named instead of
       being silently dropped, which is the difference between "nothing to do" and "there is
       more, behind a download". */
    const weak = LR.dueChunks(state.weak, sentenceIndex, now);
    const weakAway = LR.dueChunks(state.weak, knownSentences, now).length - weak.length;
    if (weak.length) root.append(h("h2", {}, "Due today"));
    if (weakAway > 0) {
      root.append(h("p", { class: "lede" },
        `${weakAway} more ${weakAway === 1 ? "chunk is" : "chunks are"} due in a book that is not open yet. `,
        h("a", { href: "#/review" }, "Start the review"), " and it will be fetched."));
    }
    if (!weak.length && !c.learning && !c.graduated) root.append(h("div", { class: "empty" }, "No open mistakes. Suspiciously good."));
    else {
      const list = h("div", { class: "weak" });
      weak.slice(0, 40).forEach((w) => {
        const { passage, idx, sentence } = sentenceIndex.get(w.sid);
        const part = sentence.parts[w.idx];
        list.append(h("div", { class: "part wrong" },
          h("header", {}, h("span", { class: "la", lang: "la" }, part.la), h("span", { class: "status" }, w.misses ? `missed ×${w.misses}` : "built in steps"), h("span", { class: "cat" }, CATS[part.cat])),
          h("div", { class: "expect" }, `${passage.author}, ${passage.work} · ${TIER_NAME(passage.level)} · should be: `, h("b", {}, part.concept)),
          h("details", {}, h("summary", {}, "Why?"), h("p", {}, part.why)),
          h("div", { class: "btns", style: "margin-top:6px" }, h("a", { class: "btn small", href: `#/passage/${passage.id}/${idx}` }, "Practice this sentence"))));
      });
      root.append(list);
    }
    root.append(iconRail("journal"));
    return root;
  }

  /* ───────── review ─────────
     The queue is a snapshot, held here and not saved. Recomputing it between sentences
     would reshuffle the list under you: answering the first sentence settles its chunks,
     the queue shrinks, and "next" would land somewhere you have not been. Taking the
     order once, at the start, means the run you were shown is the run you get. */
  let reviewQueue = null;

  function buildReviewQueue() {
    reviewQueue = LR.dueSentences(state.weak, knownSentences, Date.now()).map((q) => ({ sid: q.sid, dir: q.dir }));
    return reviewQueue;
  }

  /* Puzzles keep their own state: what has been filled in, and when each was finished. */
  const GAME_XP = { x: [30, 45, 70], f: [15, 25, 45] };
  function gameHelpers() {
    const all = state.games || (state.games = {});
    return Object.assign(helpers(SECTION_ART.games), {
      get: (id) => all[id] || null,
      put: (id, rec) => { all[id] = Object.assign({}, rec, { at: Date.now() }); save(); },
      clear: (id) => { const done = (all[id] || {}).done; if (done) all[id] = { done, at: Date.now() }; else delete all[id]; save(); },
      /* Finished for the first time, and without the answers being shown: a little XP. */
      win: (id, helped, level) => {
        const rec = all[id] || (all[id] = {}), first = !rec.done;
        rec.done = rec.done || Date.now(); rec.at = Date.now();
        const gain = first && !helped ? GAME_XP[/^[xy]/.test(id) ? "x" : "f"][level - 1] : 0;
        state.xp += gain; touchStreak(); save(); renderHeader("games");
        return gain;
      },
    });
  }

  /* Clauses and words are two halves of one habit, so they share a place in the header. */
  function reviewTabs(current) {
    const n = { review: LR.dueSentences(state.weak, knownSentences, Date.now()).length, words: LW.counts(state.vocab, Date.now()).due };
    return h("div", { class: "gtabs", role: "group", "aria-label": "Review" },
      ...[["review", "#/review", "Sentences"], ["words", "#/words", "Words"]].map(([k, href, label]) =>
        h("a", { class: "gtab", href, "aria-current": k === current ? "page" : null }, label + (n[k] ? ` (${n[k]})` : ""))));
  }

  /* What the Words page needs to know about the rest of the lab. */
  function wordHelpers() {
    const attempted = new Map(), missed = new Set();
    for (const k in state.best) {
      const sid = k.replace(/#la$/, "");
      if (sentenceIndex.has(sid)) attempted.set(sid, Math.max(attempted.get(sid) || 0, state.best[k].at || 1));
    }
    for (const k in state.weak) if (LR.valid(state.weak[k]) && !LR.isGraduated(state.weak[k])) missed.add(k.replace(/@en$/, ""));
    return Object.assign(helpers(SECTION_ART.words), {
      E, tabs: () => reviewTabs("words"), attempted, missed,
      vocab: () => (state.vocab || (state.vocab = {})),
      sentence: (sid) => sentenceIndex.get(sid) || null,
      daily, done: (isNew) => { touchStreak(); tick("words"); if (isNew) tick("met"); save(); renderHeader("words"); },
    });
  }

  function reviewView(nRaw) {
    const root = h("div", {}, reviewTabs("review"));
    const c = LR.counts(state.weak, knownSentences, Date.now());

    if (nRaw === "done") {
      root.append(banner(SECTION_ART.review, { overlay: true, eyebrow: "Review", title: "Done for now",
        text: c.due ? `${c.due} still due — go again whenever you like.` : "Everything due today is answered." }));
      root.append(h("div", { class: "btns" },
        c.due ? h("a", { class: "btn", href: "#/review" }, "Keep going →") : null,
        h("a", { class: "btn ghost", href: "#/journal" }, "See the journal"),
        h("a", { class: "btn ghost", href: "#/library" }, "Back to the library")), iconRail("review"));
      return root;
    }

    let n = parseInt(nRaw, 10);
    if (isNaN(n) || n < 0) n = 0;
    if (n === 0 || !reviewQueue) buildReviewQueue();

    if (!reviewQueue.length) {
      const next = LR.nextDueAt(state.weak, knownSentences, Date.now());
      root.append(banner(SECTION_ART.review, { overlay: true, eyebrow: "Review", title: "Nothing due",
        text: next !== null ? `The next chunk comes back ${LR.whenWord(next, Date.now())}.`
          : "Nothing is waiting. Miss something and it will appear here." }));
      if (c.learning || c.graduated) {
        root.append(h("p", { class: "lede" },
          `${c.learning} on the ladder, ${c.graduated} settled for good.`));
      }
      root.append(h("div", { class: "btns" },
        h("a", { class: "btn", href: "#/library" }, "Find something to translate"),
        h("a", { class: "btn ghost", href: "#/journal" }, "See the journal")), iconRail("review"));
      return root;
    }

    if (n >= reviewQueue.length) { location.replace("#/review/done"); return root; }

    const { sid, dir } = reviewQueue[n];
    reviewDir = dir;
    /* The queue can hold a sentence from a book whose pages have not been fetched: it was
       counted from the manifest. Fetch it when the run reaches it rather than skipping it,
       which would quietly drop exactly the work the reader is here to redo. */
    if (!sentenceIndex.has(sid) && pageBook.has(sid.replace(/\.\d+$/, ""))) {
      return awaitBook(pageBook.get(sid.replace(/\.\d+$/, "")), sid.replace(/\.\d+$/, ""));
    }
    const entry = sentenceIndex.get(sid);
    if (!entry) { location.replace(`#/review/${n + 1}`); return root; }
    const { passage, idx } = entry;

    root.append(
      h("div", { class: "crumb" }, h("a", { href: "#/journal" }, "← Journal"),
        h("span", { class: "crumb-page" }, `${n + 1} of ${reviewQueue.length} due`)),
      banner(SECTION_ART.review, { cls: "slim" }),
      h("header", { class: "passage-head" },
        medallion(window.Art ? window.Art.portraitFor(passage.author) : null, TYPE_ICON[passage.type], "head-art"),
        h("div", {},
          h("p", { class: "eyebrow" }, "Review"),
          h("h1", {}, passage.title),
          h("div", { class: "byline" }, `${passage.author} · ${passage.work} · ${TIER_NAME(passage.level)}`))));

    /* Which chunks put this sentence in the queue, so the run has a point you can see
       rather than feeling like the same passage served up again at random. */
    const owed = (state.weak ? Object.values(state.weak) : [])
      .filter((w) => w && w.sid === entry.sentence.id && LR.dirOf(w) === dir && LR.isDue(w, Date.now()));
    if (owed.length) {
      root.append(h("p", { class: "lede" }, "Back because of ",
        /* Composing, the Latin is the answer, so the reminder is in English. */
        h("b", dir === "en2la" ? {} : { lang: "la" }, owed.map((w) => { const part = entry.sentence.parts[w.idx]; return part ? (dir === "en2la" ? cueOf(part) : part.la.replace(/[.,;:!?]+$/, "")) : "?"; }).join(", ")), "."));
    }

    root.append(h("div", { class: "steps-note" }, `${Unit(passage)} ${idx + 1} of ${passage.sentences.length}`));
    root.append(sentencePanel(passage, idx, {
      href: n + 1 >= reviewQueue.length ? "#/review/done" : `#/review/${n + 1}`,
      label: n + 1 >= reviewQueue.length ? "Finish review →" : "Next due →",
    }), iconRail("review"));
    return root;
  }

  /* ───────── profile ───────── */
  function profileView() {
    const r = E.rankFor(state.xp);
    const root = h("div", { class: "about" });
    root.append(
      banner(SECTION_ART.profile, { overlay: true, eyebrow: "Your standing", title: me.name, text: `${r.name} (${r.gloss}) · ${state.xp} XP · streak ${state.streak} day${state.streak === 1 ? "" : "s"}` }),
      h("div", { class: "profile-head" },
        h("span", { class: "avatar-ring" }, ic("wreath", "ring-wreath"), h("span", { class: "avatar lg" }, me.name[0].toUpperCase())),
        h("div", {}, h("h1", {}, me.name), h("p", { class: "lede" }, `${r.name} (${r.gloss}) · ${state.xp} XP · streak ${state.streak} day${state.streak === 1 ? "" : "s"}`))),
      h("h2", {}, "Progress by path"));
    const ul = h("ul", {});
    E.TIERS.forEach((t) => { const s = tierStats(t.level); ul.append(h("li", {}, `${t.name}: ${s.doneP}/${s.passages} passages finished, ${s.doneS}/${s.sentences} sentences` + (s.avg != null ? `, average ${s.avg}%` : ""))); });
    root.append(ul);

    root.append(h("h2", {}, "Back up or move your progress"),
      h("p", {}, ACCT(me.id) ? "Your progress is saved to your account and in this browser. You can also download it as a file." : "This profile lives only in this browser. Download it as a file to keep a backup or to continue on another device."),
      h("div", { class: "btns" },
        h("button", { class: "btn", type: "button", onclick: () => {
          const blob = new Blob([JSON.stringify({ app: "latinlab", version: 2, name: me.name, state }, null, 1)], { type: "application/json" });
          const a = h("a", { href: URL.createObjectURL(blob), download: `latinlab-${me.name.replace(/[^\w-]+/g, "_")}.json` });
          document.body.append(a); a.click(); a.remove();
        } }, "Download progress"),
        h("label", { class: "btn ghost" }, "Import progress…", h("input", { type: "file", accept: "application/json,.json", hidden: true, onchange: (e) => {
          const f = e.target.files[0]; if (!f) return;
          f.text().then((t) => {
            const d = JSON.parse(t);
            if (!d || d.app !== "latinlab" || !d.state || typeof d.state.best !== "object") throw new Error("bad file");
            if (!confirm("Replace this profile’s progress with the file’s contents?")) return;
            state = tidy(d.state); save(); route(); toast("Progress imported.");
          }).catch(() => toast("That doesn’t look like a Latin Lab progress file."));
        } }))));

    const pass = h("input", { type: "password", autocomplete: "new-password", placeholder: "New passcode", "aria-label": "New passcode" });
    root.append(h("h2", {}, "Passcode"),
      h("p", {}, me.hash ? "This profile has a passcode." : "This profile has no passcode."),
      h("form", { class: "inline-form", onsubmit: async (e) => {
        e.preventDefault();
        if (pass.value.length < 4) { toast("Use at least 4 characters."); return; }
        me.salt = rid(); me.hash = await sha(me.salt + pass.value); saveReg(); toast("Passcode saved."); route();
      } }, pass, h("button", { class: "btn", type: "submit" }, me.hash ? "Change passcode" : "Set passcode"),
        me.hash ? h("button", { class: "btn ghost", type: "button", onclick: () => { me.hash = null; saveReg(); toast("Passcode removed."); route(); } }, "Remove passcode") : null));

    root.append(h("div", { class: "danger" },
      h("button", { class: "btn ghost", type: "button", onclick: () => { if (confirm("Erase XP, streak and mistakes for this profile?")) { state = blank(); save(); route(); toast("Progress erased."); } } }, "Reset my progress"), " ",
      h("button", { class: "btn ghost", type: "button", onclick: () => { if (confirm(`Delete the profile “${me.name}” entirely? This can’t be undone.`)) deleteProfile(me.id); } }, "Delete this profile")));
    root.append(iconRail("profile"));
    return root;
  }

  /* ───────── about ───────── */
  function aboutView() {
    const nS = PATH_PASSAGES.reduce((n, p) => n + p.sentences.length, 0);
    return h("div", { class: "about" },
      banner(SECTION_ART.about, { overlay: true, eyebrow: "About", title: "Latin Lab", text: "What this is, and how the marking works." }),
      h("p", {}, `Latin Lab teaches Latin the slow, honest way: by composing real sentences. ${PASSAGES.length} passages and ${nS} sentences across four difficulty paths. It is written for adults who already have some Latin: roughly, anyone who can read Caesar with a dictionary. You are given the English, you write the Latin, and the lab checks it chunk by chunk against what the author actually wrote.`),
      h("h2", {}, "Direction"),
      h("p", {}, "Every sentence works both ways, and the toggle sits above the answer box. ",
        h("b", {}, "English → Latin"), " is the default: composition, where getting the endings right is the whole exercise. ",
        h("b", {}, "Latin → English"), " gives you the Latin to read instead, which is gentler and useful when a passage is new to you."),
      h("h2", {}, "How the marking works"),
      h("ul", {},
        h("li", {}, "Each sentence is cut into chunks (a verb, a noun phrase, a clause). Every chunk carries a grammar explanation, and in the reading direction a set of acceptable English renderings plus traps: wrong tense, wrong case role, false friends."),
        h("li", {}, "Writing Latin, a chunk is right when you produce its words in the right forms. Word order is not graded, because Latin word order is free, except that a preposition has to stay with its noun. Macrons are optional and u/v and i/j count as the same letters, so only the endings you chose are being tested."),
        h("li", {}, "Use a word the author used but inflect it wrongly, and the lab says so: it names the form you wrote, the form it wanted, and why."),
        h("li", {}, "Correct chunks turn green; mistakes turn red with a specific explanation; chunks that are missing say what was being asked for."),
        h("li", {}, "The target is the author\u2019s wording, but common synonyms in the matching form are accepted: write cur for quare and you get the mark, and are told which one the author chose. The list is not complete, so if a good answer is marked missing, press \u2018My Latin is right: count it\u2019. It\u2019s an honor system."),
        h("li", {}, "A sentence can be taken in five steps: choose the right forms, fill the gaps from the dictionary form, write the missing clauses, write the sentence with a cue for each clause, write it from the English alone. The first three are practice: they earn a little XP but do not finish the sentence, and one you have built up that way comes back the next day without the help."),
        h("li", {}, "The Mistake Journal tracks which kinds of errors you make most.")),
      h("h2", {}, "On your phone"),
      window.LabApp && window.LabApp.installed() ? h("p", {}, "You are using the installed app. ", window.LabApp.offline ? "The whole lab is saved on this phone, so it opens without a connection." : "Open it once with a connection and the whole lab is saved for use without one.")
        : h("div", {}, h("p", {}, "Latin Lab installs as an app on Android, and then works without a connection. Your progress is the same in the app as in Chrome on that phone; sign in to share it with other devices."),
          window.LabApp && window.LabApp.canInstall() ? installButton() : installHow()),
      h("h2", {}, "Games"),
      h("p", {}, "A hundred and twenty crosswords and as many word finds, to solve here or print, each in three sets of forty. Crosswords go from vocabulary, through forms made from a dictionary entry, to words missing from the passages\u2019 own lines. Word finds go from Latin lists, through English ones, to forms you must work out before you can look for them. The college, the laurel and the bust of Cicero behind them were drawn for the lab."),
      h("h2", {}, "Words"),
      h("p", {}, "The lab does not hand you a frequency list. The words under Review come from sentences you have already worked on, and from any word you save while reading a book. At first you are shown the word and asked for its meaning; once it has come back twice, you are shown its sentence with a gap and asked to type it in the right form. Headwords and meanings come from Whitaker\u2019s Words, and a word whose sense the lab could not settle is left out."),
      h("h2", {}, "Books"),
      h("p", {}, "The paths are excerpts: a famous sentence, a short passage, chosen for what it teaches. A book is the opposite — one work taken in order, page by page, including the parts nobody quotes. Pages behave like any other passage, but they run in sequence and keep their own progress, and finishing one offers you the next."),
      h("h2", {}, "Speaking"),
      h("p", {}, "The Speaking section asks for the microphone so it can hear you say a line. The expected pronunciation is worked out from the spelling — Latin is regular enough that the sounds, the syllable breaks and the stress all follow from the letters and the macrons — and your recording is measured for how many syllables it had and which one you leaned on."),
      h("p", {}, "The recording is analysed in this browser and then discarded. It is never uploaded, never saved, and no score from it is stored. The optional sound-by-sound check downloads a speech model once and runs it here too; the audio still goes nowhere."),
      h("h2", {}, "The four paths"),
      h("ul", {}, E.TIERS.map((t) => h("li", {}, h("b", {}, t.name + ". "), t.blurb))),
      h("h2", {}, "Ranks"),
      h("p", {}, "You earn XP for each chunk you get right; harder paths pay more, and hints or revealing the model cost XP. Ranks run ", E.RANKS.map((r) => r[1]).join(" → "), ". XP for a sentence counts once, for your best attempt."),
      h("h2", {}, "Texts"),
      h("p", {}, "All passages are ancient Latin, in the public domain, from historians, orators, letter-writers, novelists, poets and playwrights. Spelling follows the common classroom style (u/v, i/j normalized). English prompts, hints and explanations are original."),
      h("h2", {}, "The pictures"),
      h("p", {}, "Every photograph in the app is a Greek or Roman object or site, and every one is clickable: it opens with a museum label giving the object, its date, where it is now, who photographed it and under what licence. They are public-domain or freely licensed files held by Wikimedia Commons rather than copies kept here. Where the collection has no genuine likeness of an author, you get a drawn emblem instead of somebody else's portrait. ",
        h("a", { href: "#/gallery" }, "See all of them in the Antiquities room"), "."),
      h("h2", {}, "Your data"),
      h("p", {}, canSave ? "A browser-only profile is stored in this browser and nowhere else. If you sign in to an account, your username and your progress are also kept on the lab\u2019s own server so they can follow you between devices. The photographs are loaded from Wikimedia Commons, which therefore sees your network address, and the optional speech model comes from Hugging Face and jsDelivr. There are no adverts, no analytics and no tracking. Passcodes are a convenience lock, not real security." : "Your browser is blocking storage, so progress won’t persist after you close the tab."),
      iconRail("about"));
  }

  /* ───────── antiquities: the whole art programme, with labels ───────── */
  /* ───────── verb cheat sheet (#/verbs) ─────────
     Paradigms and techniques live in js/verbs.js; this only lays them out. The tables are
     generated there from ending sets, and tests/verbtest.js pins them to known forms. */
  /* The two reference pages share one nav entry, so they carry their own switch. */
  function grammarTabs(current) {
    const tabs = [["verbs", "#/verbs", "Verbs"], ["nouns", "#/nouns", "Nouns & adjectives"]];
    return h("div", { class: "gtabs", role: "group", "aria-label": "Reference" },
      ...tabs.map(([k, href, label]) =>
        h("a", { class: "gtab", href, "aria-current": k === current ? "page" : null }, label)));
  }

  function conjTable(rows, caption) {
    const V = window.VERBS;
    return h("div", { class: "vtable-wrap" },
      h("table", { class: "vtable" },
        h("caption", {}, caption),
        h("thead", {}, h("tr", {},
          h("th", { scope: "col" }, "Tense"),
          ...V.PERSON_LABELS.map((p) => h("th", { scope: "col" }, p)))),
        h("tbody", {}, ...rows.map(([tense, forms]) =>
          h("tr", {},
            h("th", { scope: "row" }, tense),
            ...forms.map((f) => h("td", {}, f)))))));
  }

  function verbsView(which) {
    const V = window.VERBS;
    if (!V) return h("div", { class: "wrap" }, h("p", {}, "The verb tables failed to load."));

    const conj = V.CONJ.find((c) => c.key === which) || V.CONJ[0];
    const built = V.build(conj);

    const jump = (id, text) => h("a", { class: "vjump", href: "#" + id, onclick: (e) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState(null, "", "#/verbs" + (which ? "/" + which : "")); }
    } }, text);

    const sec = (id, title, ...kids) =>
      h("section", { class: "vsec", id }, h("h2", {}, title), ...kids);

    /* ── techniques ── */
    const hackCards = V.HACKS.map((hk) => h("article", { class: "hack", id: "hack-" + hk.id },
      h("h3", {}, hk.title),
      h("p", {}, hk.body),
      hk.rows ? h("dl", { class: "hackrows" },
        ...hk.rows.flatMap(([a, b]) => [h("dt", {}, a), h("dd", {}, b)])) : null,
      hk.after ? h("p", { class: "hackafter" }, hk.after) : null));

    /* ── conjugation picker ── */
    const picker = h("div", { class: "vpick", role: "group", "aria-label": "Conjugation" },
      ...V.CONJ.map((c) => h("a", {
        class: "vpickbtn", href: "#/verbs/" + c.key,
        "aria-current": c.key === conj.key ? "true" : null,
      }, h("strong", {}, c.name), h("span", {}, c.label))));

    return h("div", { class: "wrap verbs" },
      banner(SECTION_ART.verbs, {
        cls: "tall", overlay: true,
        eyebrow: "Reference",
        title: "Verbs, and how to hold them in your head",
        text: "Every tense of every conjugation, and the tricks that mean you do not have to memorise them all one by one.",
      }),

      grammarTabs("verbs"),

      h("nav", { class: "vnav", "aria-label": "On this page" },
        jump("v-tables", "Paradigms"),
        jump("v-nonfinite", "Infinitives & participles"),
        jump("v-irregular", "Irregular verbs"),
        jump("v-sequence", "Sequence of tenses"),
        jump("v-hacks", "Techniques")),

      sec("v-tables", "The paradigms",
        h("p", { class: "lede" }, "Pick a conjugation. Macrons are marked here because the length of a vowel is often the only thing separating two tenses; the reading passages are unmacronised, as the manuscripts are."),
        picker,
        h("p", { class: "ppline" },
          h("span", { class: "pplabel" }, "Principal parts"),
          h("strong", {}, conj.pp.join(", ")),
          h("span", { class: "ppgloss" }, conj.gloss)),
        conjTable(built.indicative.active, "Indicative active"),
        conjTable(built.indicative.passive, "Indicative passive"),
        conjTable(built.subjunctive.active, "Subjunctive active"),
        conjTable(built.subjunctive.passive, "Subjunctive passive")),

      sec("v-nonfinite", "Infinitives, participles and the rest",
        h("div", { class: "vtable-wrap" },
          h("table", { class: "vtable two" },
            h("thead", {}, h("tr", {},
              h("th", { scope: "col" }, "Form"), h("th", { scope: "col" }, "Active"), h("th", { scope: "col" }, "Passive"))),
            h("tbody", {}, ...built.nonFinite.map(([label, a, b]) =>
              h("tr", {}, h("th", { scope: "row" }, label), h("td", {}, a), h("td", {}, b))))))),

      sec("v-irregular", "The irregular verbs you cannot avoid",
        h("p", { class: "lede" }, "These carry more text than any regular paradigm. Present indicative given in full; the rest behaves once you have the principal parts."),
        h("div", { class: "irrgrid" }, ...V.IRREGULAR.map((v) =>
          h("article", { class: "irr" },
            h("h3", {}, v.v, h("span", { class: "irrgloss" }, v.gloss)),
            h("p", { class: "irrpp" }, v.pp),
            h("ol", { class: "irrforms" }, ...v.pres.map((f, i) =>
              h("li", {}, h("span", { class: "irrp" }, V.PERSON_LABELS[i]), f))),
            h("p", { class: "irrnote" }, v.note))))),

      sec("v-sequence", "Sequence of tenses",
        h("p", { class: "lede" }, V.SEQUENCE.note),
        h("div", { class: "vtable-wrap" },
          h("table", { class: "vtable two" },
            h("thead", {}, h("tr", {},
              h("th", { scope: "col" }, "Sequence"), h("th", { scope: "col" }, "Main verb"),
              h("th", { scope: "col" }, "Same time or later"), h("th", { scope: "col" }, "Earlier"))),
            h("tbody", {}, ...V.SEQUENCE.rows.map((r) =>
              h("tr", {}, h("th", { scope: "row" }, r[0]), ...r.slice(1).map((x) => h("td", {}, x)))))))),

      sec("v-hacks", "Techniques",
        h("p", { class: "lede" }, "Ways of getting the system into your head that are quicker than brute force."),
        h("div", { class: "hacks" }, ...hackCards)),

      iconRail("verbs"));
  }

  /* ───────── noun & adjective cheat sheet (#/nouns) ───────── */
  function caseTable(forms, cases, caption) {
    return h("table", { class: "vtable ntable" },
      caption ? h("caption", {}, caption) : null,
      h("thead", {}, h("tr", {},
        h("th", { scope: "col" }, "Case"),
        h("th", { scope: "col" }, "Singular"),
        h("th", { scope: "col" }, "Plural"))),
      h("tbody", {}, ...cases.map((c, i) =>
        h("tr", {},
          h("th", { scope: "row" }, c),
          h("td", {}, forms[i]),
          h("td", {}, forms[i + 6])))));
  }

  function wideTable(head, rows) {
    return h("div", { class: "vtable-wrap" },
      h("table", { class: "vtable two" },
        h("thead", {}, h("tr", {}, ...head.map((x) => h("th", { scope: "col" }, x)))),
        h("tbody", {}, ...rows.map((r) =>
          h("tr", {}, h("th", { scope: "row" }, r[0]), ...r.slice(1).map((x) => h("td", {}, x)))))));
  }

  function nounsView(which) {
    const N = window.NOUNS;
    if (!N) return h("div", { class: "wrap" }, h("p", {}, "The declension tables failed to load."));

    const adj = N.ADJ.find((a) => a.key === which) || N.ADJ[0];
    const sec = (id, title, ...kids) => h("section", { class: "vsec", id }, h("h2", {}, title), ...kids);
    const jump = (id, text) => h("a", { class: "vjump", href: "#" + id, onclick: (e) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } }, text);

    /* declension cards */
    const declCards = N.NOUNS.map((n) => h("article", { class: "dcard" },
      h("h3", {}, n.head, h("span", { class: "dgloss" }, n.gloss)),
      h("p", { class: "dmeta" },
        h("span", { class: "dchip" }, n.name),
        h("span", { class: "dchip" }, "gen. " + n.gen),
        h("span", { class: "dchip" }, n.gender)),
      caseTable(N.decline(n.stem, n.set, n.nom || null), N.CASES),
      h("p", { class: "irrnote" }, n.note)));

    /* adjective picker + the six-column table */
    const picker = h("div", { class: "vpick", role: "group", "aria-label": "Adjective type" },
      ...N.ADJ.map((a) => h("a", {
        class: "vpickbtn", href: "#/nouns/" + a.key,
        "aria-current": a.key === adj.key ? "true" : null,
      }, h("strong", {}, a.name), h("span", {}, a.head.split(",")[0]))));

    const g = ["m", "f", "n"].map((k) => N.decline(adj[k][0], adj[k][1], adj[k][2] || null));
    const adjRows = N.CASES.map((c, i) => [c, g[0][i], g[1][i], g[2][i], g[0][i + 6], g[1][i + 6], g[2][i + 6]]);

    /* pronouns */
    const pronCards = N.PRONOUNS.map((p) => h("article", { class: "pcard2" },
      h("h3", {}, p.head, h("span", { class: "dgloss" }, p.gloss)),
      wideTable(["Case"].concat(p.cols), p.rows),
      h("p", { class: "irrnote" }, p.note)));

    /* what the cases do */
    const useBlocks = N.USES.map((u) => h("article", { class: "ucard" },
      h("h3", {}, u.c),
      h("dl", { class: "uses" }, ...u.uses.flatMap(([name, lat, en]) => [
        h("dt", {}, name),
        h("dd", {}, h("span", { class: "ulat" }, lat), h("span", { class: "uen" }, en)),
      ]))));

    const hackCards = N.HACKS.map((hk) => h("article", { class: "hack", id: "nhack-" + hk.id },
      h("h3", {}, hk.title),
      h("p", {}, hk.body),
      hk.rows ? h("dl", { class: "hackrows" }, ...hk.rows.flatMap(([a, b]) => [h("dt", {}, a), h("dd", {}, b)])) : null,
      hk.after ? h("p", { class: "hackafter" }, hk.after) : null));

    return h("div", { class: "wrap verbs nouns" },
      banner(SECTION_ART.nouns, {
        cls: "tall", overlay: true,
        eyebrow: "Reference",
        title: "Nouns, adjectives and the work the cases do",
        text: "Five declensions, the adjectives that have to agree with them, and the endings that tell you what a word is doing in its sentence.",
      }),

      grammarTabs("nouns"),

      h("nav", { class: "vnav", "aria-label": "On this page" },
        jump("n-decl", "Declensions"),
        jump("n-adj", "Adjectives"),
        jump("n-comp", "Comparison"),
        jump("n-pron", "Pronouns"),
        jump("n-cases", "What the cases do"),
        jump("n-hacks", "Techniques")),

      sec("n-decl", "The five declensions",
        h("p", { class: "lede" }, "Learn each noun as the dictionary gives it, nominative and genitive together: the genitive is the form that tells you how the word behaves."),
        h("div", { class: "dgrid" }, ...declCards)),

      sec("n-adj", "Adjectives",
        h("p", { class: "lede" }, "An adjective agrees with its noun in case, number and gender — not in declension. A second declension adjective on a third declension noun is perfectly ordinary."),
        picker,
        h("p", { class: "ppline" },
          h("span", { class: "pplabel" }, "Dictionary form"),
          h("strong", {}, adj.head),
          h("span", { class: "ppgloss" }, adj.gloss)),
        wideTable(["Case", "m. sg.", "f. sg.", "n. sg.", "m. pl.", "f. pl.", "n. pl."], adjRows),
        h("p", { class: "irrnote" }, adj.note)),

      sec("n-comp", "Comparison, and adverbs",
        h("p", { class: "lede" }, N.COMPARISON.note),
        wideTable(["Positive", "Comparative", "Superlative", "Meaning"], N.COMPARISON.regular),
        h("p", { class: "irrnote" }, N.COMPARISON.declension),
        h("h3", { class: "subh" }, "Spelling changes"),
        wideTable(["Group", "Superlative", "Example"], N.COMPARISON.spelling),
        h("h3", { class: "subh" }, "The irregular handful"),
        wideTable(["Positive", "Comparative", "Superlative", "Meaning"], N.COMPARISON.irregular),
        h("h3", { class: "subh" }, "Adverbs"),
        h("p", { class: "lede" }, N.ADVERBS.note),
        wideTable(["Source", "Ending", "Example"], N.ADVERBS.rows),
        wideTable(["Positive", "Comparative", "Superlative", "Meaning"], N.ADVERBS.irregular)),

      sec("n-pron", "Pronouns",
        h("p", { class: "lede" }, "Irregular, short, and everywhere. These repay learning as whole paradigms more than any noun does."),
        h("div", { class: "pgrid" }, ...pronCards)),

      sec("n-cases", "What the cases do",
        h("p", { class: "lede" }, "The ending tells you the case; this tells you what the case is for. Most of reading Latin is running down these lists quickly."),
        h("div", { class: "ugrid" }, ...useBlocks)),

      sec("n-hacks", "Techniques",
        h("p", { class: "lede" }, "Patterns that cover many forms at once, so you memorise rules instead of tables."),
        h("div", { class: "hacks" }, ...hackCards)),

      iconRail("nouns"));
  }

  /**
   * The speaking trainer lives in js/speak-view.js, which needs a microphone and an optional
   * model download and so keeps its own state between redraws. It is handed the same helpers
   * the other views use, so the page matches the rest of the lab.
   */
  /* The speaking section has three screens: the map (#/speak), one city's lesson
     (#/speak/<city>), and the old free drills (#/speak/practice). */
  const readPrefs = { english: false, marks: false };

  /* The helpers every one of the newer views is handed. */
  const helpers = (art) => ({
    ic, banner, medallion, iconRail, art, toast,
    progress: () => (state.journey || (state.journey = {})),
    talkProgress: () => (state.talk || (state.talk = {})),
    best: () => (state.best || (state.best = {})),
    canSaveWord: (l) => ["N", "V", "ADJ", "ADV"].indexOf(LW.headword(l).pos) >= 0,
    hasWord: (l) => !!(state.vocab || {})[LW.keyOf(l)],
    saveWord: (entry, ctx) => { LW.save(state.vocab || (state.vocab = {}), entry, ctx, Date.now()); save(); toast("Added to your words."); },
    planStart: () => (state.plan || {}).start,
    setPlanStart: (id) => { (state.plan || (state.plan = { visits: {} })).start = id; save(); route(); },
    tick: (what) => { touchStreak(); tick(what); save(); },
    planVisits: () => ((state.plan || (state.plan = { visits: {} })).visits || (state.plan.visits = {})),
    isAdmin: () => ADMIN,
    passage: (id) => byId.get(id) || null,
    book: (id) => bookById.get(id) || null,
    pagesOf,
    route: () => route(),
    /* Reading-mode toggles live for the session only. How somebody wants to read one book
       this evening is not a standing preference, and writing it to the profile would also
       mean reading mode wrote something, which is exactly what it promises not to do. */
    readPrefs: () => readPrefs,
    voicePick: () => state.voicePick || "auto",
    setVoicePick: (v) => { state.voicePick = v; save(); },
    persona: () => (state.persona === "f" ? "f" : "m"),
    setPersona: (v) => { state.persona = v === "f" ? "f" : "m"; save(); },
    save,
  });

  /* Via Rōmāna: the plan, and one stage. */
  function planView(a) {
    if (!window.PlanView) return h("div", { class: "wrap" }, h("p", {}, "The plan failed to load."));
    const X = helpers(SECTION_ART.plan || SECTION_ART.home);
    if (!a) return window.PlanView(h, X);
    if (window.Plan && window.Plan.BY_ID[a]) return window.PlanCityView(h, X, a);
    location.replace("#/plan"); return h("div", {});
  }

  /* Shown for the moment a book's pages are in flight. It is deliberately plain: on a fast
     connection it is never seen, and on a slow one a skeleton of a page nobody has read yet
     would be noise. */
  function awaitBook(bookId, pageId) {
    const meta = bookById.get(bookId) || {};
    const root = h("div", { class: "wrap loading-book" });
    if (!bookId) { location.replace("#/books"); return root; }
    root.append(
      h("p", { class: "eyebrow" }, "Loading"),
      h("h1", {}, meta.title || "The book"),
      h("p", { class: "lede" }, "Fetching the pages\u2026"));
    ensureBook(bookId).then((ok) => {
      if (ok && (!pageId || byId.has(pageId))) { route(); return; }
      /* Either the file failed or it does not hold the page that was asked for. Say which
         rather than redrawing into the same waiting state for ever. */
      root.replaceChildren(
        h("p", { class: "eyebrow" }, "Not loaded"),
        h("h1", {}, meta.title || "That book"),
        h("p", { class: "lede" }, ok
          ? "That page is not part of this book."
          : "The pages could not be fetched. Check your connection and try again."),
        h("div", { class: "btns" },
          h("button", { class: "btn", type: "button", onclick: () => route() }, "Try again"),
          h("a", { class: "btn ghost", href: "#/books" }, "Back to the shelf")));
    });
    return root;
  }

  /* Shown while Colloquia or the speaking journey is in flight. Same shape as awaitBook: on
     a fast connection it is never seen. */
  function awaitBundle(name, title) {
    const root = h("div", { class: "wrap loading-book" });
    root.append(
      h("p", { class: "eyebrow" }, "Loading"),
      h("h1", {}, title),
      h("p", { class: "lede" }, "Fetching the lessons\u2026"));
    ensureBundle(name).then((ok) => {
      if (ok) { route(); return; }
      root.replaceChildren(
        h("p", { class: "eyebrow" }, "Not loaded"),
        h("h1", {}, title),
        h("p", { class: "lede" }, "That could not be fetched. Check your connection and try again."),
        h("div", { class: "btns" },
          h("button", { class: "btn", type: "button", onclick: () => route() }, "Try again"),
          h("a", { class: "btn ghost", href: "#/" }, "Back to the paths")));
    });
    return root;
  }

  /* Reading mode: a book page as prose, with its glosses and no scoring. */
  function readView(a) {
    if (!window.ReadView || !window.LRead) return h("div", { class: "wrap" }, h("p", {}, "Reading mode failed to load."));
    if (!a) { location.replace("#/books"); return h("div", {}); }
    return window.ReadView(h, helpers(SECTION_ART.books), a);
  }

  /* Colloquia: the list, and one conversation. */
  function talkView(a) {
    if (!window.TalkView) return h("div", { class: "wrap" }, h("p", {}, "Colloquia failed to load."));
    const X = helpers(SECTION_ART.talk);
    if (!a) return window.TalkView(h, X);
    if ((window.TALKS || []).some((t) => t.id === a)) return window.TalkOneView(h, X, a);
    location.replace("#/talk"); return h("div", {});
  }

  function speakView(a) {
    const X = () => helpers(SECTION_ART.speak);
    if (window.LJ && window.JourneyView && a !== "practice") {
      if (!a) return window.JourneyView(h, X());
      if (window.LJ.BY_ID.has(a)) return window.CityView(h, X(), a);
      location.replace("#/speak"); return h("div", {});
    }
    if (!window.SpeakView) {
      return h("div", { class: "wrap" },
        banner(SECTION_ART.speak, { cls: "tall", overlay: true, eyebrow: "Practice", title: "Speaking Latin aloud" }),
        h("p", { class: "lede" }, "The speaking trainer failed to load."));
    }
    return window.SpeakView(h, X());
  }

  function galleryView() {
    const keys = window.Art ? window.Art.keys() : [];
    const grid = h("div", { class: "art-grid" });
    keys.forEach((k) => grid.append(window.Art.tile(k)));
    return h("div", {},
      banner(SECTION_ART.gallery, { overlay: true, eyebrow: "Antiquities", title: "The collection",
        text: `${keys.length} Greek and Roman objects and sites, shown throughout the app. Click any of them for its full label.` }),
      grid,
      h("p", { class: "note-small" }, "Files are hotlinked from Wikimedia Commons under the licence shown on each label; they are not stored in this repository. If a picture cannot load, a drawn panel stands in its place."),
      iconRail("gallery"));
  }

  /* A shared-account session, here or set in the other lab, decides who is practicing. */
  if (window.LabAccount) {
    window.LabAccount.onChange(syncAccount);
    const u = acctUser();
    if (u && !me) { profileForAccount(u); reg.current = "acct:" + u; saveReg(); loadSession(); }
    /* Signed out in the other lab since this tab last ran: do not reopen their account. */
    else if (!u && me && ACCT(me.id)) { reg.current = null; saveReg(); loadSession(); }
    /* Opening the lab already signed in should pull too, not only signing in from here. */
    pullAndMerge();
  }

  route();
})();

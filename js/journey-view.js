/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The journey's two screens: the map, and a city's lesson.
 *
 * app.js calls window.JourneyView(h, X) for the map and window.CityView(h, X, id) for a
 * lesson. X carries the same helpers the other views use, plus the profile's progress object
 * and a save function, since clearing a city has to persist.
 */
(function (global) {
  "use strict";

  const SVGNS = "http://www.w3.org/2000/svg";
  function sv(tag, props, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid) el.append(kid);
    return el;
  }

  /* replaceChildren is a DOM method, not h(): it turns a null child into the text "null"
     rather than skipping it. Everything that paints a root goes through this. */
  function put(root, ...kids) {
    root.replaceChildren(...kids.flat().filter((k) => k != null && k !== false));
    return root;
  }

  /* ── the map ─────────────────────────────────────────────────────────────────────── */

  /* The map is always the whole basin.
   *
   * It used to zoom to the current leg, which was a mistake twice over: the four cities of
   * Latium sit within half a degree of each other and still collided at any useful zoom,
   * and the coastline here is a deliberate schematic whose straight facets are honest at
   * basin scale and merely crude close up. So the map does what a map is for — showing
   * where you are in the empire — and the list underneath does the navigating. */
  function drawMap(LJ, prog, opts) {
    const o = Object.assign({ current: null, onPick: null }, opts || {});
    const reached = LJ.reached(prog);
    const box = [0, 0, LJ.WIDTH, LJ.HEIGHT];

    /* Nine of the twenty-four cities are within a day's ride of Rome, and at basin scale
       they land on top of one another. Markers are therefore relaxed apart until none
       overlaps, and a hairline runs back to the true position of any that moved far. The
       map is a schematic and says so; an unreadable knot would be worse than a nudge. */
    const MIN_GAP = 17;
    const pos = LJ.CITIES.map((c) => [c.at[0], c.at[1]]);
    for (let pass = 0; pass < 80; pass++) {
      let moved = false;
      for (let i = 0; i < pos.length; i++) {
        for (let j = i + 1; j < pos.length; j++) {
          let dx = pos[j][0] - pos[i][0], dy = pos[j][1] - pos[i][1];
          let d = Math.hypot(dx, dy);
          if (d >= MIN_GAP) continue;
          if (d < 0.01) { dx = (i % 2 ? 1 : -1) * 0.5; dy = 0.5; d = 0.71; }
          const push = ((MIN_GAP - d) / 2) / d;
          pos[i][0] -= dx * push; pos[i][1] -= dy * push;
          pos[j][0] += dx * push; pos[j][1] += dy * push;
          moved = true;
        }
      }
      if (!moved) break;
    }

    const road = pos.map((p, i) => ({ x: p[0], y: p[1], done: i <= reached }));
    const line = (from, to) => `M${from.x} ${from.y} L${to.x} ${to.y}`;

    /* Water first as a flat ground, then every landmass painted on top of it. */
    const kids = [
      sv("rect", { x: box[0], y: box[1], width: box[2], height: box[3], class: "jm-sea" }),
      ...LJ.land().map((d) => sv("path", { d, class: "jm-isle" })),
      ...LJ.REGIONS.map((r) => sv("text", { x: r.at[0], y: r.at[1], class: "jm-region" },
        document.createTextNode(r.name))),
    ];

    /* The road: travelled behind you, dashed ahead. */
    for (let i = 0; i < road.length - 1; i++) {
      kids.push(sv("path", {
        d: line(road[i], road[i + 1]),
        class: "jm-road" + (i + 1 <= reached ? " done" : ""),
      }));
    }

    /* Waypoints: places the road passes but does not stop at. One whose city is not on the
       road yet belongs to a leg still being built, so it is left off rather than floating
       beside a road that does not exist. */
    for (const w of LJ.WAYPOINTS) {
      if (w.after && !LJ.BY_ID.has(w.after)) continue;
      kids.push(sv("circle", { cx: w.at[0], cy: w.at[1], r: 2.4, class: "jm-way" }));
    }

    /* Cities. The one you are at goes last so its label always wins a collision. */
    const placed = LJ.REGIONS.map((r) => [r.at[0] - r.name.length * 2.6, r.at[1] - 6, r.name.length * 5.2, 12]);
    LJ.CITIES.forEach((c, i) => {
      const open = LJ.isOpen(c.id, prog);
      const done = !!(prog[c.id] && prog[c.id].cleared);
      const here = c.id === o.current;
      const cls = "jm-city" + (done ? " done" : open ? " open" : " shut") + (here ? " here" : "");
      const g = sv("g", { class: cls, tabindex: open ? "0" : null, role: open ? "button" : null,
        "aria-label": open ? `${c.name} — ${c.teaches}` : `${c.name} — not yet reached` });
      g.append(sv("title", {}, document.createTextNode(`${i + 1}. ${c.name} — ${c.teaches}`)));
      const [cx, cy] = pos[i];
      /* A thread back to where the city actually is, when the marker had to move. */
      if (Math.hypot(cx - c.at[0], cy - c.at[1]) > 4) {
        g.append(sv("line", { x1: c.at[0], y1: c.at[1], x2: cx, y2: cy, class: "jm-tether" }));
        g.append(sv("circle", { cx: c.at[0], cy: c.at[1], r: 1.2, class: "jm-true" }));
      }
      g.append(sv("circle", { cx, cy, r: here ? 9 : 7.5, class: "jm-dot" }));
      /* Numbered rather than named. Twenty-four names cannot be fitted onto a basin this
         size without most of them colliding, and a number that is always legible beats a
         name that is usually missing — the list underneath carries the same numbers. */
      g.append(sv("text", { x: cx, y: cy + 2.6, class: "jm-num" },
        document.createTextNode(String(i + 1))));
      /* Only the city you are at is named, and only if the name fits. Everything else is
         identified by its number. */
      if (!here) { kids.push(g); return; }
      const w = c.name.length * 5.6 + 8, hgt = 12;
      const spots = [
        [cx + 12, cy - 6],     /* right  */
        [cx - 12 - w, cy - 6], /* left   */
        [cx - w / 2, cy - 20], /* above  */
        [cx - w / 2, cy + 11], /* below  */
      ];
      const hits = (bx) => placed.some((q) => bx[0] < q[0] + q[2] && bx[0] + bx[2] > q[0] &&
                                              bx[1] < q[1] + q[3] && bx[1] + bx[3] > q[1]);
      let spot = null;
      for (const sp of spots) {
        const bx = [sp[0], sp[1], w, hgt];
        /* Keep it on the map as well as clear of its neighbours. */
        if (bx[0] < 2 || bx[0] + bx[2] > LJ.WIDTH - 2 || bx[1] < 2 || bx[1] + bx[3] > LJ.HEIGHT - 2) continue;
        if (!hits(bx)) { spot = bx; break; }
      }
      if (!spot) spot = [cx + 12, cy - 6, w, hgt];
      placed.push(spot);
      g.append(sv("text", { x: spot[0], y: spot[1] + 9.5, class: "jm-label" }, document.createTextNode(c.name)));
      if (open && o.onPick) {
        g.style.cursor = "pointer";
        g.addEventListener("click", () => o.onPick(c));
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); o.onPick(c); } });
      }
      kids.push(g);
    });

    return sv("svg", {
      viewBox: box.join(" "), class: "jm",
      role: "img", "aria-label": "The route through the Roman empire",
    }, ...kids);
  }

  /* ── screen one: the map and the itinerary ───────────────────────────────────────── */

  global.JourneyView = function (h, X) {
    const LJ = global.LJ;
    const prog = X.progress();
    const root = h("div", { class: "wrap journey" });

    /* Which leg to show: the one you are on. */
    const reached = LJ.reached(prog);
    const at = LJ.CITIES[Math.min(reached, LJ.CITIES.length - 1)];
    let focus = at ? at.leg : LJ.LEGS[0].id;

    const go = (c) => { location.hash = "#/speak/" + c.id; };

    function mapCard() {
      return h("figure", { class: "jm-wrap" },
        drawMap(LJ, prog, { current: at ? at.id : null, onPick: go }),
        h("figcaption", {},
          h("span", {}, "Numbered as in the list below. Coastline from Natural Earth (public domain). Crowded cities are nudged apart, with a thread back to where they really are."),
          h("span", { class: "jm-key" },
            h("i", { class: "k done" }), " travelled ",
            h("i", { class: "k open" }), " open ",
            h("i", { class: "k shut" }), " ahead")));
    }

    function legList() {
      return h("div", { class: "jlegs" }, ...LJ.LEGS.map((leg) => {
        const cs = LJ.citiesOfLeg(leg.id);
        if (!cs.length) return null;
        const doneN = cs.filter((c) => prog[c.id] && prog[c.id].cleared).length;
        const anyOpen = cs.some((c) => LJ.isOpen(c.id, prog));
        return h("section", { class: "jleg" + (leg.id === focus ? " on" : "") + (anyOpen ? "" : " shut") },
          h("header", { onclick: () => { focus = leg.id; draw(); } },
            h("span", { class: "jleg-n" }, roman(leg.n)),
            h("div", {},
              h("h3", {}, leg.name, h("small", {}, leg.sub)),
              h("p", {}, leg.blurb)),
            h("span", { class: "jleg-count" }, doneN + "/" + cs.length)),
          h("ol", { class: "jcities" }, ...cs.map((c) => {
            const open = LJ.isOpen(c.id, prog);
            const done = !!(prog[c.id] && prog[c.id].cleared);
            const p = prog[c.id] || {};
            return h("li", { class: done ? "done" : open ? "open" : "shut" },
              open
                ? h("a", { href: "#/speak/" + c.id },
                    h("i", { class: "jc-n" }, String(c.order + 1)),
                    h("b", {}, c.name), h("span", { class: "jc-teach" }, c.teaches),
                    h("span", { class: "jc-state" },
                      done ? X.ic("check") : null,
                      done ? "cleared" : (p.done || []).length
                        ? `${(p.done || []).length} of ${c.items.length}`
                        : `${c.items.length} to say`))
                : h("span", {},
                    h("i", { class: "jc-n" }, String(c.order + 1)),
                    h("b", {}, c.name), h("span", { class: "jc-teach" }, c.teaches),
                    h("span", { class: "jc-state" }, X.ic("padlock"), "ahead")));
          })));
      }).filter(Boolean));
    }

    function draw() {
      const next = LJ.CITIES.find((c) => LJ.isOpen(c.id, prog) && !(prog[c.id] && prog[c.id].cleared));
      put(root,
        X.banner(X.art, { cls: "tall", overlay: true,
          eyebrow: "Speaking",
          title: "Iter \u2014 the journey",
          text: "Twenty-four cities along the roads and sea lanes of the empire, each one a lesson in saying Latin aloud. The road opens as you go." }),
        h("div", { class: "jtop" },
          h("p", { class: "lede" },
            `${LJ.reached(prog)} of ${LJ.CITIES.length} cities behind you.`,
            next ? h("span", {}, " Next: ", h("a", { href: "#/speak/" + next.id }, next.name), ".") : " The road is finished."),
          h("a", { class: "btn ghost small", href: "#/speak/practice" }, "Free practice")),
        mapCard(),
        legList(),
        X.iconRail("speak"));
      return root;
    }
    return draw();
  };

  const roman = (n) => ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"][n] || String(n);

  /* ── screen two: one city, one lesson ────────────────────────────────────────────── */

  global.CityView = function (h, X, id) {
    const LJ = global.LJ, Phon = global.Phon, Speak = global.Speak;
    const c = LJ.BY_ID.get(id);
    const prog = X.progress();

    if (!c) return h("div", { class: "wrap" }, h("p", {}, "No such city."));
    if (!LJ.isOpen(c.id, prog)) {
      return h("div", { class: "wrap" },
        h("p", { class: "lede" }, `${c.name} is further along the road. Clear the city before it first.`),
        h("a", { class: "btn", href: "#/speak" }, "Back to the map"));
    }

    const mine = prog[c.id] || (prog[c.id] = { done: [], cleared: false });
    const root = h("div", { class: "wrap city" });

    const ui = { i: 0, phase: "idle", rhythm: null, phones: null, error: null };
    /* A sounds lesson cannot be marked on the sound itself without the optional model, so it
       is marked on rhythm and honesty about that is printed on the page. */
    const soundsOnly = c.graded === "sounds";

    const item = () => c.items[ui.i];
    const shown = (t) => String(t).replace(/=/g, "");
    const isDone = (k) => mine.done.indexOf(k) !== -1;

    function markDone(k) {
      if (!isDone(k)) {
        mine.done.push(k);
        if (!mine.cleared && mine.done.length >= LJ.needed(c)) {
          mine.cleared = true;
          ui.justCleared = true;
        }
        X.save();
      }
    }

    /* ── recording ───────────────────────────────────────────────────────────────── */

    async function record() {
      ui.error = null; ui.rhythm = null; ui.phones = null;
      if (!(await Speak.micAvailable())) {
        ui.error = "This browser cannot record audio. Chrome, Edge, Firefox and Safari all can, on a page served over https.";
        return draw();
      }
      try { await Speak.start(); ui.phase = "recording"; draw(); }
      catch (err) {
        ui.error = /denied|NotAllowed/i.test(String(err && err.name) + String(err && err.message))
          ? "The microphone was blocked. Allow it for this site in your browser\u2019s address bar, then try again."
          : "The microphone could not be opened: " + (err && err.message ? err.message : err);
        ui.phase = "idle"; draw();
      }
    }

    async function finish() {
      ui.phase = "scoring"; draw();
      try {
        const audio = await Speak.stop();
        const r = Speak.scoreRhythm(audio, item().text, Speak.SAMPLE_RATE);
        ui.rhythm = r;
        if (Speak.modelReady() && !r.silent) {
          try { ui.phones = await Speak.scorePhones(audio, item().text); } catch (e) { ui.phones = null; }
        }
        /* What counts as said: the syllables were right, and the stress too wherever the
           grader judged it. A "sounds" lesson is one whose *subject* needs the model — that
           is no reason to stop marking the rhythm, which is gradeable on every word here.
           Nothing in this test depends on the optional model. */
        const ok = r.countOk && (!r.stressJudged || r.stressOk);
        if (ok) markDone(ui.i);
      } catch (err) {
        ui.error = "The recording could not be read: " + (err && err.message ? err.message : err);
      }
      ui.phase = "done"; draw();
    }

    function step(d) {
      if (ui.phase === "recording") { try { Speak.stop(); } catch (e) {} }
      ui.i = Math.max(0, Math.min(c.items.length - 1, ui.i + d));
      ui.phase = "idle"; ui.rhythm = null; ui.phones = null; ui.error = null; ui.justCleared = false;
      draw();
    }

    /* ── pieces ──────────────────────────────────────────────────────────────────── */

    function target() {
      const it = item();
      const words = Phon.sentence(it.text);
      const r = Phon.rhythm(it.text);
      /* An elided run is shown as it is written, not as it is divided: the syllables of
         "multum_ille" are mul-til-le, which is the truth about the sound but not about the
         page. The division is given underneath instead. */
      const anyElision = words.some((w) => w.elided);
      const verse = c.metre && c.metre !== "prose";
      return h("div", { class: "spk-target" },
        h("div", { class: "spk-latin" }, ...words.map((w, i) =>
          h("span", { class: "spk-word" },
            w.elided
              ? h("span", { class: "spk-elide" }, w.written)
              : h("span", {}, ...w.syllables.map((s, k) =>
                  /* In verse the stress is not what the metre is built from, and the city
                     says so; marking it under every word would contradict the lesson. The
                     quantities below carry the information instead. */
                  h("span", { class: "spk-syl" + (k === w.stress && !verse ? " on" : "") }, s.text))),
            i < words.length - 1 ? h("span", { class: "spk-gap" }, " ") : null))),
        c.metre ? scansion(words) : null,
        h("p", { class: "spk-gloss" }, it.gloss || ""),
        h("p", { class: "spk-ipa" }, "/" + words.map((w) => w.ipa).join(" ") + "/"),
        it.note ? h("p", { class: "spk-note" }, X.ic("scroll"), it.note) : null,
        it.pair ? h("p", { class: "spk-pair" }, "Contrast with ",
          h("button", { class: "linklike", type: "button", onclick: () => {
            const k = c.items.findIndex((x) => x.text === it.pair);
            if (k >= 0) { ui.i = k; ui.phase = "idle"; ui.rhythm = null; ui.error = null; draw(); }
          } }, it.pair)) : null,
        h("p", { class: "spk-count" },
          r.count + (r.count === 1 ? " syllable" : " syllables") + " \u00b7 ",
          verse && !anyElision
            ? "weights marked above"
            : anyElision
            ? h("span", {}, "run together as ", h("strong", {},
                words.map((w) => w.syllables.map((x) => x.text).join("-")).join(" ")))
            : words.length > 1 ? "stress on each underlined syllable"
            : h("span", {}, "stress on ", h("strong", {}, words[0].syllables[words[0].stress].text))));
    }

    /* Quantities, for the verse cities: a heavy syllable is one with a long vowel or shut in
       by a consonant, and in verse that weight is the whole structure \u2014 the metre is built
       from it, not from the stress. */
    function scansion(words) {
      const all = [];
      words.forEach((w, i) => {
        w.syllables.forEach((syl) => all.push(syl));
        if (i < words.length - 1) all.push(null);
      });
      return h("div", { class: "spk-scan", "aria-label": "syllable quantities" },
        ...all.map((syl) => syl === null
          ? h("span", { class: "scan-gap" })
          : h("span", { class: "scan-syl" },
              h("i", { class: "q " + (syl.heavy ? "long" : "short") }, syl.heavy ? "\u2014" : "\u222A"),
              h("b", {}, syl.text))));
    }

    function controls() {
      const rec = ui.phase === "recording";
      return h("div", { class: "spk-controls" },
        h("button", { class: "btn spk-rec" + (rec ? " live" : ""), type: "button",
          onclick: rec ? finish : record, disabled: ui.phase === "scoring" ? "" : null },
          rec ? X.ic("check") : X.ic("lamp"),
          rec ? "Stop and score" : ui.phase === "scoring" ? "Listening\u2026" : "Record"),
        Speak.canSpeak()
          ? h("button", { class: "btn ghost", type: "button", onclick: () => Speak.speak(item().text) }, X.ic("lyre"), "Hear it")
          : null,
        h("button", { class: "btn ghost", type: "button", onclick: () => step(1),
          disabled: ui.i >= c.items.length - 1 ? "" : null }, "Skip"));
    }

    function verdict() {
      if (ui.error) return h("p", { class: "spk-err" }, X.ic("cross"), ui.error);
      const r = ui.rhythm;
      if (!r) return null;
      if (r.silent) {
        return h("div", { class: "spk-report" },
          h("p", { class: "spk-err" }, X.ic("cross"),
            "Nothing came through. Check the microphone is the one you are speaking into, and say it a little louder."));
      }
      const lines = [];
      lines.push(h("li", { class: r.countOk ? "ok" : "bad" }, X.ic(r.countOk ? "check" : "cross"),
        r.countOk ? `${r.expected} syllables, as it should have.`
          : `You said ${r.heard}; this has ${r.expected}. ` +
            (r.heard < r.expected ? "Give every vowel its own beat." : "Something extra crept in \u2014 often a vowel pushed into a consonant cluster.")));

      if (r.multiword) {
        lines.push(h("li", { class: "info" }, X.ic("scroll"),
          "Stress is graded on single words only: in a phrase, which word you lean on is emphasis, not error."));
      } else if (r.countOk) {
        const want = r.syllables[r.wantedStress], got = r.syllables[r.heardStress];
        lines.push(h("li", { class: r.stressOk ? "ok" : "bad" }, X.ic(r.stressOk ? "check" : "cross"),
          r.stressOk
            ? h("span", {}, "Stress on ", h("strong", {}, want.text), ", which is right.")
            : h("span", {}, "The loudest syllable was ", h("strong", {}, got ? got.text : "?"),
                "; it should be ", h("strong", {}, want ? want.text : "?"), ". ", why(r))));
      }

      /* The honest footnote on a sounds lesson. */
      if (soundsOnly && !ui.phones) {
        lines.push(h("li", { class: "info" }, X.ic("owl"),
          "This city is about a sound, and sounds are only machine-checked with the optional model loaded. " +
          "What is marked here is the rhythm. Use \u201cHear it\u201d and the note to judge the sound itself."));
      }

      return h("div", { class: "spk-report" },
        h("h3", {}, isDone(ui.i) ? "Said" : "Not yet"),
        h("ul", { class: "spk-lines" }, ...lines),
        ui.phones ? phoneReport(ui.phones) : null,
        ui.justCleared ? clearedCard() : nextBtn());
    }

    function why(r) {
      if (r.expected < 3) return "A word of two syllables is always stressed on the first.";
      const pen = r.syllables[r.syllables.length - 2];
      if (!pen) return "";
      if (pen.heavy) {
        return pen.long
          ? "The next-to-last syllable has a long vowel, so it is heavy and takes the stress."
          : "The next-to-last syllable is closed by a consonant, so it is heavy and takes the stress.";
      }
      return "The next-to-last syllable is light, so the stress moves back one further.";
    }

    function phoneReport(p) {
      return h("div", { class: "spk-phones" },
        h("h4", {}, `Sounds: ${p.score}% matched`),
        h("div", { class: "spk-row" }, ...p.marks.map((m) =>
          h("span", { class: "spk-ph" + (m.ok ? " ok" : " bad"),
            title: m.ok ? "matched" : m.got ? "heard " + m.got : "not heard" }, m.want))));
    }

    function nextBtn() {
      if (ui.i >= c.items.length - 1) return null;
      return h("div", { class: "spk-controls" },
        h("button", { class: "btn", type: "button", onclick: () => step(1) }, "Next", X.ic("chevron")));
    }

    function clearedCard() {
      const nxt = LJ.CITIES[c.order + 1];
      return h("div", { class: "jcleared" },
        h("h3", {}, X.ic("wreath"), c.name + " is behind you"),
        h("p", {}, `${mine.done.length} of ${c.items.length} said. `,
          nxt ? `The road runs on to ${nxt.name}.` : "That is the last city on the road."),
        h("div", { class: "spk-controls" },
          nxt ? h("a", { class: "btn", href: "#/speak/" + nxt.id }, "On to " + nxt.name) : null,
          h("a", { class: "btn ghost", href: "#/speak" }, "Back to the map")));
    }

    function dots() {
      return h("ol", { class: "jdots", "aria-label": "Items in this lesson" },
        ...c.items.map((it, k) => h("li", {},
          h("button", {
            class: "jdot" + (isDone(k) ? " done" : "") + (k === ui.i ? " on" : ""),
            /* the "=" that marks an enclitic join is for the analysis, never for the reader */
            type: "button", title: shown(it.text), "aria-label": shown(it.text),
            onclick: () => { ui.i = k; ui.phase = "idle"; ui.rhythm = null; ui.phones = null; ui.error = null; draw(); },
          }))));
    }

    function draw() {
      const leg = LJ.legOf(c);
      const n = mine.done.length, need = LJ.needed(c);
      put(root,
        h("nav", { class: "jcrumb" },
          h("a", { href: "#/speak" }, X.ic("compass"), "The journey"),
          h("span", {}, "\u203a"), h("span", {}, leg ? leg.name : ""),
          h("span", {}, "\u203a"), h("b", {}, c.name)),

        h("header", { class: "jhead" },
          h("div", {},
            h("h1", {}, c.name, c.modern && c.modern !== c.name ? h("small", {}, c.modern) : null),
            h("p", { class: "jteach" }, c.teaches)),
          h("div", { class: "jprog", title: `${n} of ${c.items.length} said; ${need} clears the city` },
            h("div", { class: "jbar" }, h("i", { style: `width:${Math.min(100, (n / need) * 100)}%` })),
            h("span", {}, mine.cleared ? "cleared" : `${n} / ${need}`))),

        h("p", { class: "lede" }, c.lede),
        c.note ? h("p", { class: "jnote" }, X.ic("scroll"), c.note) : null,

        h("div", { class: "spk-stage" }, target(), controls(), verdict()),
        dots(),

        h("div", { class: "jfoot" },
          h("button", { class: "btn ghost small", type: "button", onclick: () => step(-1),
            disabled: ui.i === 0 ? "" : null }, "Previous"),
          h("span", {}, `${ui.i + 1} of ${c.items.length}`),
          h("button", { class: "btn ghost small", type: "button", onclick: () => step(1),
            disabled: ui.i >= c.items.length - 1 ? "" : null }, "Next")),

        mine.cleared && !ui.justCleared ? clearedCard() : null,
        X.iconRail("speak"));
      return root;
    }
    return draw();
  };

  global.JourneyMap = drawMap;
})(typeof window !== "undefined" ? window : globalThis);

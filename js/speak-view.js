/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The speaking trainer's view (#/speak), kept out of app.js because it is a page of its own
 * with its own state: a microphone, a recording in flight, and an optional model download.
 *
 * app.js calls window.SpeakView(h, helpers) and gets a node back. The helpers it passes are the
 * same ones its other views use, so this page looks like the rest of the lab.
 */
(function (global) {
  "use strict";

  global.SpeakView = function (h, X) {
    const SETS = global.SPEAK_SETS || [];
    const Phon = global.Phon, Speak = global.Speak;
    if (!Phon || !Speak || !SETS.length) {
      return h("div", { class: "wrap" }, h("p", {}, "The speaking trainer failed to load."));
    }

    /* Page state. Deliberately not persisted: a recording is never stored, and neither is a
       score derived from one. What survives a visit is the practice itself. */
    const ui = {
      set: SETS[0],
      item: SETS[0].items[0],
      phase: "idle",        /* idle | recording | scoring | done */
      rhythm: null,
      phones: null,
      error: null,
      aiState: global.Speak.modelReady() ? "ready" : "off",   /* off | loading | ready | failed */
      aiPct: 0,
      aiError: null,
    };

    const root = h("div", { class: "wrap speak" });

    const analysis = (text) => Phon.word ? Phon.rhythm(text) : null;

    /* h() builds HTML elements; the loudness chart needs the SVG namespace. */
    function sv(tag, props, ...kids) {
      const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [k, v] of Object.entries(props || {})) {
        if (v == null || v === false) continue;
        el.setAttribute(k, v === true ? "" : v);
      }
      for (const kid of kids.flat()) if (kid) el.append(kid);
      return el;
    }

    /* ── pieces ──────────────────────────────────────────────────────────────────── */

    /* The target, shown as syllables with the stressed one marked, because that is the thing
       being graded and the learner should be able to see it before they speak. */
    function targetCard() {
      const r = analysis(ui.item.text);
      const words = Phon.sentence(ui.item.text);
      return h("div", { class: "spk-target" },
        h("div", { class: "spk-latin" }, ...words.map((w, i) =>
          h("span", { class: "spk-word" },
            ...w.syllables.map((s, k) =>
              h("span", { class: "spk-syl" + (k === w.stress ? " on" : "") }, s.text)),
            i < words.length - 1 ? h("span", { class: "spk-gap" }, " ") : null))),
        h("p", { class: "spk-gloss" }, ui.item.gloss || ""),
        h("p", { class: "spk-ipa" }, "/" + words.map((w) => w.ipa).join(" ") + "/"),
        ui.item.note ? h("p", { class: "spk-note" }, X.ic("scroll"), ui.item.note) : null,
        ui.item.pair ? h("p", { class: "spk-pair" },
          "Contrast with ",
          h("button", {
            class: "linklike", type: "button",
            onclick: () => {
              const found = ui.set.items.find((x) => x.text === ui.item.pair);
              if (found) { ui.item = found; reset(); }
            },
          }, ui.item.pair)) : null,
        h("p", { class: "spk-count" },
          r.count + (r.count === 1 ? " syllable" : " syllables") + " \u00b7 ",
          words.length > 1
            ? "stress on each underlined syllable"
            : h("span", {}, "stress on ", h("strong", {}, words[0].syllables[words[0].stress].text))));
    }

    function setPicker() {
      return h("div", { class: "gtabs", role: "group", "aria-label": "Drill" },
        ...SETS.map((s) => h("button", {
          class: "gtab", type: "button",
          "aria-current": s.id === ui.set.id ? "page" : null,
          onclick: () => { ui.set = s; ui.item = s.items[0]; reset(); },
        }, s.name)));
    }

    function itemPicker() {
      return h("div", { class: "spk-items" },
        ...ui.set.items.map((it) => h("button", {
          class: "spk-chip" + (it === ui.item ? " on" : ""), type: "button",
          onclick: () => { ui.item = it; reset(); },
        }, it.text)));
    }

    /* ── recording ───────────────────────────────────────────────────────────────── */

    async function record() {
      ui.error = null; ui.rhythm = null; ui.phones = null;
      if (!(await Speak.micAvailable())) {
        ui.error = "This browser cannot record audio. Chrome, Edge, Firefox and Safari all can, on a page served over https.";
        return draw();
      }
      try {
        await Speak.start();
        ui.phase = "recording";
        draw();
      } catch (err) {
        ui.error = /denied|NotAllowed/i.test(String(err && err.name) + String(err && err.message))
          ? "The microphone was blocked. Allow it for this site in your browser\u2019s address bar, then try again."
          : "The microphone could not be opened: " + (err && err.message ? err.message : err);
        ui.phase = "idle";
        draw();
      }
    }

    async function finish() {
      ui.phase = "scoring";
      draw();
      try {
        const audio = await Speak.stop();
        ui.rhythm = Speak.scoreRhythm(audio, ui.item.text, Speak.SAMPLE_RATE);
        /* Per-phone scoring only when the model is already in memory \u2014 this is not the
           moment to start a large download. */
        if (Speak.modelReady() && !ui.rhythm.silent) {
          try { ui.phones = await Speak.scorePhones(audio, ui.item.text); }
          catch (err) { ui.phones = null; ui.aiError = String(err && err.message ? err.message : err); }
        }
      } catch (err) {
        ui.error = "The recording could not be read: " + (err && err.message ? err.message : err);
      }
      ui.phase = "done";
      draw();
    }

    function reset() {
      if (ui.phase === "recording") { try { Speak.stop(); } catch (e) {} }
      ui.phase = "idle"; ui.rhythm = null; ui.phones = null; ui.error = null;
      draw();
    }

    function controls() {
      const rec = ui.phase === "recording";
      return h("div", { class: "spk-controls" },
        h("button", {
          class: "btn spk-rec" + (rec ? " live" : ""), type: "button",
          onclick: rec ? finish : record,
          disabled: ui.phase === "scoring" ? "" : null,
        }, rec ? X.ic("check") : X.ic("lamp"),
           rec ? "Stop and score" : ui.phase === "scoring" ? "Listening\u2026" : "Record"),
        Speak.canSpeak() ? h("button", {
          class: "btn ghost", type: "button", onclick: () => Speak.speak(ui.item.text),
        }, X.ic("lyre"), "Hear it") : null,
        ui.rhythm || ui.error ? h("button", { class: "btn ghost", type: "button", onclick: reset }, "Clear") : null);
    }

    /* ── the report ──────────────────────────────────────────────────────────────── */

    /* Why the stress falls where it does. The three branches of the rule need three different
       explanations, and giving the penult rule for a word of two syllables — which has no
       antepenult to move back to — would teach the wrong thing. */
    function why(r) {
      if (r.expected < 3) return "A word of two syllables is always stressed on the first; Latin has no other option.";
      /* The rule turns on the weight of the PENULT, not of the syllable that ends up stressed.
         In aud-i-ō the stressed syllable is heavy, but it is stressed because the penult is
         light — so reading the weight off the stressed syllable would give the wrong reason. */
      const pen = r.syllables[r.syllables.length - 2];
      if (!pen) return "";
      if (pen.heavy) {
        return pen.long
          ? "The next-to-last syllable has a long vowel, so it is heavy and takes the stress."
          : "The next-to-last syllable is closed by a consonant, so it is heavy and takes the stress.";
      }
      return "The next-to-last syllable is light — a short vowel in an open syllable — so the stress moves back one further.";
    }

    function verdict() {
      if (ui.error) return h("p", { class: "spk-err" }, X.ic("cross"), ui.error);
      if (!ui.rhythm) return null;
      const r = ui.rhythm;

      if (r.silent) {
        return h("div", { class: "spk-report" },
          h("p", { class: "spk-err" }, X.ic("cross"),
            "Nothing came through. Check that the microphone is the one you are speaking into, and say the line a little louder."));
      }

      const lines = [];
      lines.push(h("li", { class: r.countOk ? "ok" : "bad" },
        X.ic(r.countOk ? "check" : "cross"),
        r.countOk
          ? `${r.expected} syllables, as the word has.`
          : `You said ${r.heard} ${r.heard === 1 ? "syllable" : "syllables"}; this has ${r.expected}. ` +
            (r.heard < r.expected ? "A syllable ran into its neighbour \u2014 give each vowel its own beat."
                                  : "Something extra crept in, often a vowel inserted into a consonant cluster.")));

      if (r.multiword) {
        const words = Phon.sentence(ui.item.text);
        lines.push(h("li", { class: "info" }, X.ic("scroll"),
          `Stress is graded on single words only: in a phrase, which of the ${words.length} words you lean on ` +
          "hardest is emphasis rather than a mistake. Aim for the underlined syllable in each."));
      } else if (r.countOk) {
        const want = r.syllables[r.wantedStress], got = r.syllables[r.heardStress];
        lines.push(h("li", { class: r.stressOk ? "ok" : "bad" },
          X.ic(r.stressOk ? "check" : "cross"),
          r.stressOk
            ? h("span", {}, "Stress on ", h("strong", {}, want.text), ", which is right.")
            : h("span", {}, "The loudest syllable was ", h("strong", {}, got ? got.text : "?"),
                 "; it should be ", h("strong", {}, want ? want.text : "?"), ". ", why(r))));
      }

      /* Pace, offered as information rather than a pass or a fail: there is no correct
         speed, only a range in which the syllables stay distinct. */
      const per = r.perSecond;
      lines.push(h("li", { class: "info" }, X.ic("sundial"),
        `${r.seconds.toFixed(1)}s, about ${per.toFixed(1)} syllables a second. ` +
        (per > 6 ? "Quick \u2014 slow down until every vowel has its full length."
         : per < 1.6 ? "Slow and clear, which is the right way to learn it."
         : "A natural pace.")));

      return h("div", { class: "spk-report" },
        h("h3", {}, r.countOk && (r.stressOk || r.multiword) ? "That was right" : "Close"),
        h("ul", { class: "spk-lines" }, ...lines),
        envelopeChart(r),
        ui.phones ? phoneReport(ui.phones) : null);
    }

    /* What the microphone heard, drawn as loudness over time with the detected nuclei marked,
       so a disputed syllable count can be checked by eye instead of taken on faith. */
    function envelopeChart(r) {
      const env = r.envelope || [];
      if (!env.length) return null;
      const W = 640, H = 90;
      let peak = 0;
      for (const v of env) if (v > peak) peak = v;
      if (peak <= 0) return null;
      const step = W / env.length;
      let d = "";
      for (let i = 0; i < env.length; i++) {
        const x = (i * step).toFixed(2), y = (H - (env[i] / peak) * (H - 8) - 2).toFixed(2);
        d += (i ? " L" : "M") + x + " " + y;
      }
      const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, class: "spk-svg", "aria-hidden": "true", preserveAspectRatio: "none" },
        sv("path", { d: d + ` L${W} ${H} L0 ${H} Z`, class: "spk-fill" }),
        sv("path", { d, class: "spk-line" }),
        ...(r.peaks || []).map((p, k) => sv("line", {
          x1: p * step, x2: p * step, y1: 0, y2: H,
          class: "spk-peak" + (k === r.heardStress ? " loud" : ""),
        })));
      return h("figure", { class: "spk-chart" },
        svg,
        h("figcaption", {}, `Loudness over time. ${(r.peaks || []).length} ${(r.peaks || []).length === 1 ? "peak" : "peaks"} found; the thicker line is the loudest.`));
    }

    function phoneReport(p) {
      return h("div", { class: "spk-phones" },
        h("h4", {}, `Sounds: ${p.score}% matched`),
        h("p", { class: "spk-phonelede" }, "Each expected sound, checked against what the model heard. Vowel length is judged by the timing above, not here."),
        h("div", { class: "spk-row" }, ...p.marks.map((m) =>
          h("span", { class: "spk-ph" + (m.ok ? " ok" : " bad"), title: m.ok ? "matched" : m.got ? "heard " + m.got : "not heard" },
            m.want))),
        p.marks.some((m) => !m.ok)
          ? h("p", { class: "spk-fix" }, "Work on: ",
              ...p.marks.filter((m) => !m.ok).map((m, i, a) =>
                h("span", {}, h("code", {}, m.want), m.got ? ` (heard ${m.got})` : " (not heard)", i < a.length - 1 ? ", " : "")))
          : null);
    }

    /* ── the optional model ──────────────────────────────────────────────────────── */

    async function enableAI() {
      ui.aiState = "loading"; ui.aiPct = 0; ui.aiError = null;
      draw();
      try {
        await Speak.loadModel((e) => {
          if (e && typeof e.progress === "number") {
            const pct = Math.round(e.progress);
            if (pct !== ui.aiPct) { ui.aiPct = pct; paintProgress(); }
          }
        });
        ui.aiState = "ready";
      } catch (err) {
        ui.aiState = "failed";
        ui.aiError = String(err && err.message ? err.message : err);
      }
      draw();
    }

    /* Updating the bar without redrawing the page, so a long download does not fight with
       anything the learner is doing meanwhile. */
    function paintProgress() {
      const bar = root.querySelector(".spk-bar i");
      const lab = root.querySelector(".spk-pct");
      if (bar) bar.style.width = ui.aiPct + "%";
      if (lab) lab.textContent = ui.aiPct + "%";
    }

    function aiPanel() {
      const s = ui.aiState;
      return h("section", { class: "spk-ai" },
        h("h3", {}, X.ic("owl"), "Sound-by-sound scoring"),
        s === "ready"
          ? h("p", {}, "Loaded. Each recording is now also checked sound by sound against the expected pronunciation.")
          : s === "loading"
          ? h("div", {},
              h("p", {}, "Downloading the speech model. It is cached afterwards, so this happens once."),
              h("div", { class: "spk-bar", role: "progressbar" }, h("i", { style: `width:${ui.aiPct}%` })),
              h("p", { class: "spk-pct" }, ui.aiPct + "%"))
          : s === "failed"
          ? h("div", {},
              h("p", { class: "spk-err" }, X.ic("cross"), "The model could not be loaded. ",
                h("span", { class: "muted" }, ui.aiError || "")),
              h("p", {}, "The rhythm and stress checks above do not need it and still work."),
              h("button", { class: "btn ghost", type: "button", onclick: enableAI }, "Try again"))
          : h("div", {},
              h("p", {}, "Rhythm and stress are measured on this page already, with nothing to download. " +
                "For a check of the individual sounds, a speech model can run here in the browser."),
              h("ul", { class: "spk-facts" },
                h("li", {}, X.ic("check"), "Runs on your device. The recording is never uploaded."),
                h("li", {}, X.ic("check"), "Free, and no account or key."),
                h("li", {}, X.ic("scroll"), "About 320 MB the first time, then cached."),
                h("li", {}, X.ic("scroll"), "Trained on many languages, not on Latin \u2014 it reports the sounds it hears, and the lab supplies the Latin.")),
              h("button", { class: "btn", type: "button", onclick: enableAI }, "Load the model")),
      );
    }

    /* ── assembly ────────────────────────────────────────────────────────────────── */

    function draw() {
      /* filter: replaceChildren renders a null child as the text "null". */
      root.replaceChildren(...[
        X.banner(X.art, {
          cls: "tall", overlay: true,
          eyebrow: "Practice",
          title: "Speaking Latin aloud",
          text: "Latin was read aloud even in private. Say a line, and the lab checks how many syllables you gave it and which one you leaned on \u2014 the two things that make Latin sound like Latin.",
        }),

        setPicker(),
        h("p", { class: "lede spk-lede" }, ui.set.lede),
        itemPicker(),

        h("div", { class: "spk-stage" },
          targetCard(),
          controls(),
          verdict()),

        h("details", { class: "spk-how" },
          h("summary", {}, "How the scoring works, and what it cannot tell you"),
          h("p", {}, "The lab works out the expected pronunciation from the spelling: Latin is regular enough that the sounds, " +
            "the syllable boundaries and the stress all follow from the letters and the macrons. Your recording is measured " +
            "for loudness over time; syllables appear as peaks, so they can be counted, and the loudest is taken as the stressed one."),
          h("p", {}, "That is a real check of the two mistakes that matter most \u2014 the wrong number of syllables, and the stress " +
            "in the wrong place. It is not a check of whether your vowels have the right colour, or whether your r is trilled. " +
            "Loading the sound-by-sound model adds a check of the individual consonants and vowels."),
          h("p", {}, "No recording leaves your device, and none is kept: the audio is analysed and discarded. " +
            "Nothing about this page is sent anywhere."),
          Speak.canSpeak()
            ? h("p", {}, "The \u201cHear it\u201d button uses a voice built into your device. There is no Latin voice, so it reads " +
                "the words with Italian values \u2014 useful for rhythm and stress, misleading for c, v and ae.")
            : null),

        aiPanel(),
        X.iconRail("verbs"),
      ].filter((k) => k != null && k !== false));
      return root;
    }

    return draw();
  };
})(typeof window !== "undefined" ? window : globalThis);

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Colloquia: the list of dialogues, and one dialogue being worked through.
 *
 * The interaction is drag-and-drop, with two things worth saying about it.
 *
 * First, HTML5 drag-and-drop does not work on touch screens — dragstart never fires on a
 * phone. So dragging is the enhancement and tapping is the mechanism: a card is a button,
 * tapping it plays it, and the drag handlers do the same thing by another route. Keyboard
 * users get the same button.
 *
 * Second, the lab grades endings and not word order everywhere else, so a drag-to-arrange
 * exercise would teach the opposite of what the engine believes. What you drag is a whole
 * reply, and the wrong replies are wrong in their forms.
 */
(function (global) {
  "use strict";

  function put(root, ...kids) {
    root.replaceChildren(...kids.flat().filter((k) => k != null && k !== false));
    return root;
  }

  /* ── the list ────────────────────────────────────────────────────────────────────── */

  /* Pair each group with its dialogues, in the table's order. Anything whose group is
     missing from the table is gathered at the end under a plain heading, so a typo in a
     group name costs you a tidy page and not a dialogue. */
  function sections(TALKS) {
    const table = global.TALK_GROUPS || [];
    const out = [];
    const seen = new Set();
    for (const g of table) {
      const list = TALKS.filter((t) => t.group === g.id);
      list.forEach((t) => seen.add(t.id));
      if (list.length) out.push([g, list]);
    }
    const rest = TALKS.filter((t) => !seen.has(t.id));
    if (rest.length) out.push([{ id: "_rest", title: "Cetera", english: "The rest", blurb: "" }, rest]);
    return out;
  }

  global.TalkView = function (h, X) {
    const TALKS = global.TALKS || [];
    const prog = X.talkProgress();
    const root = h("div", { class: "wrap talks" });

    const done = TALKS.filter((t) => prog[t.id] && prog[t.id].cleared).length;

    return put(root,
      X.banner(X.art, { cls: "tall", overlay: true,
        eyebrow: "Speaking",
        title: "Colloquia",
        text: "Short exchanges to listen to and answer. You hear a line, and you choose your reply \u2014 the wrong answers are all wrong in a way worth knowing." }),
      h("p", { class: "lede" },
        done === TALKS.length
          ? "All of them answered. They are worth going back through with the Latin hidden."
          : `${done} of ${TALKS.length} finished.`),

      personaPicker(h, X),

      /* Fifty cards in one column is a wall. They are shown by section instead, each with
         its own count so you can see where you are inside it. A dialogue carrying a group
         that is not in the table would simply disappear, so anything unplaced is collected
         into a last section rather than silently dropped. */
      ...sections(TALKS).map(([g, list]) => {
        const cleared = list.filter((t) => prog[t.id] && prog[t.id].cleared).length;
        return h("section", { class: "tk-group" },
          h("div", { class: "tk-group-head" },
            h("h2", {}, g.title, h("small", {}, g.english)),
            h("span", { class: "tk-group-count" + (cleared === list.length ? " all" : "") },
              cleared === list.length ? X.ic("check") : null,
              `${cleared} of ${list.length}`)),
          g.blurb ? h("p", { class: "tk-group-blurb" }, g.blurb) : null,
          h("div", { class: "tk-list" }, ...list.map((t) => {
            const p = prog[t.id] || {};
            return h("a", { class: "tk-card" + (p.cleared ? " done" : ""), href: "#/talk/" + t.id },
              h("div", { class: "tk-card-top" },
                h("h3", {}, t.title, h("small", {}, t.english)),
                p.cleared
                  ? h("span", { class: "tk-score" }, X.ic("check"), `${p.first || 0}/${t.turns.length} first time`)
                  : h("span", { class: "tk-score muted" }, `${t.turns.length} turns`)),
              h("p", {}, t.blurb),
              h("p", { class: "tk-with" }, "With ", h("b", {}, t.other), " \u00b7 level ", String(t.level)));
          })));
      }),
      X.iconRail("speak"));
  };

  /* ── one dialogue ────────────────────────────────────────────────────────────────── */

  /* Which gender the learner speaks in. It changes only the lines that show it — three
     dialogues in everyday life and the world, two among the lovers. The army and the arena
     stay masculine whichever way this is set: there the learner is a recruit at the levy or
     a gladiator in the school, and a woman in either is not a kinder dialogue, it is a
     different and untrue one. */
  function personaPicker(h, X) {
    const cur = X.persona();
    const opt = (val, label, title) => h("button", {
      class: "chip" + (cur === val ? " on" : ""), type: "button", title,
      "aria-pressed": String(cur === val),
      onclick: () => { if (cur !== val) { X.setPersona(val); X.route(); } },
    }, label);
    return h("div", { class: "tk-persona" },
      h("span", { class: "k" }, "You answer as:"),
      opt("m", "masculine", "dēfessus sum"),
      opt("f", "feminine", "dēfessa sum"),
      h("p", { class: "tk-persona-note" },
        "Your own lines agree with you. The army and the arena keep the masculine: there you are a recruit or a gladiator."));
  }

  global.TalkOneView = function (h, X, id) {
    const TALKS = global.TALKS || [];
    const V = global.Voices;
    const t = TALKS.find((x) => x.id === id);
    if (!t) return h("div", { class: "wrap" }, h("p", {}, "No such conversation."));

    const prog = X.talkProgress();
    const mine = prog[t.id] || (prog[t.id] = { cleared: false, first: 0 });
    const root = h("div", { class: "wrap talk" });

    /* Voices arrive asynchronously: getVoices() is empty until the speech engine has
       loaded them. The page is drawn either way and redrawn when they turn up. */
    let canHear = !!(V && V.available());

    /* With no voice installed at all the listening half is impossible, so the text shows
       from the start instead of hiding something nobody can hear. */
    const ui = {
      i: 0,
      reveal: !canHear,
      placed: null,          /* the option currently in the slot */
      wrong: [],             /* options already tried and rejected on this turn */
      firstTry: 0,
      log: [],               /* what has been said so far */
      done: false,
      spoke: false,
    };

    const turn = () => t.turns[ui.i];


    /* Options are shuffled once per turn so the right answer does not sit in one place.
       Seeded off the turn index so a redraw does not reshuffle under the user's hand. */
    function order(n, seed) {
      const a = [...Array(n).keys()];
      let s = seed * 9301 + 49297;
      for (let i = a.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
    let shuffled = order(turn().options.length, ui.i + 1);

    /* Which of the six is talking: the dialogue's own casting unless the reader has
       chosen one for everything. */
    const chosen = () => {
      const pick = X.voicePick();
      return pick && pick !== "auto" ? pick : (t.voice || "m1");
    };
    const speak = () => { if (canHear && V.speak(said(turn()), chosen())) ui.spoke = true; };

    /* ── playing a card ──────────────────────────────────────────────────────────── */

    function play(k) {
      if (ui.placed || ui.wrong.indexOf(k) !== -1) return;
      const opt = turn().options[k];
      ui.placed = k;
      if (opt.ok) {
        if (!ui.wrong.length) ui.firstTry++;
      } else {
        ui.wrong.push(k);
        /* The card goes back to the hand, marked, so the reason can be read beside it. */
        setTimeout(() => { ui.placed = null; draw(); }, 10);
      }
      draw();
    }

    function next() {
      /* Written here rather than on the answer: a turn joins the transcript when you leave
         it, so the one on the table is never also in the record above. */
      const opt = ui.placed != null ? turn().options[ui.placed] : null;
      if (opt && opt.ok) {
        ui.log.push({ said: said(turn()), saidGloss: turn().gloss, reply: line(opt), replyGloss: opt.gloss });
      }
      if (ui.i >= t.turns.length - 1) {
        ui.done = true;
        mine.cleared = true;
        X.tick("read");
        if (ui.firstTry > (mine.first || 0)) mine.first = ui.firstTry;
        X.save();
      } else {
        ui.i++;
        shuffled = order(turn().options.length, ui.i + 1);
        ui.placed = null; ui.wrong = [];
        if (ui.spoke) setTimeout(speak, 250);
      }
      draw();
    }

    function restart() {
      ui.i = 0; ui.placed = null; ui.wrong = []; ui.firstTry = 0; ui.log = []; ui.done = false;
      shuffled = order(turn().options.length, 1);
      draw();
    }

    /* ── pieces ──────────────────────────────────────────────────────────────────── */

    function transcript() {
      if (!ui.log.length) return null;
      return h("ol", { class: "tk-log" }, ...ui.log.map((l) =>
        h("li", {},
          h("p", { class: "tk-them" }, h("b", {}, t.other), l.said,
            h("i", {}, l.saidGloss)),
          h("p", { class: "tk-you" }, h("b", {}, "you"), l.reply,
            l.replyGloss ? h("i", {}, l.replyGloss) : null))));
    }

    /* Colloquia is the one place in the lab that puts Latin in the learner's mouth rather
       than asking them for it, so it is the one place that has to know whether they are
       speaking as a man or a woman. A line carries a feminine form only where the speaker's
       own gender shows; everywhere else there is nothing to choose and these return the
       line unchanged. The army and the arena are deliberately left masculine: there the
       learner is a recruit or a gladiator, and that is the setting, not an assumption. */
    const fem = () => X.persona() === "f";
    const line = (o) => (fem() && o.fem ? o.fem : o.text);
    const said = (t2) => (fem() && t2.femSay ? t2.femSay : t2.say);
    const because = (o) => (fem() && o.femWhy ? o.femWhy : o.why);

    function prompt() {
      const d = turn();
      return h("div", { class: "tk-prompt" },
        h("div", { class: "tk-who" }, X.ic("lyre"), t.other, " says:"),
        h("div", { class: "tk-say" + (ui.reveal ? "" : " hidden") },
          ui.reveal ? h("span", { class: "tk-latin" }, said(d)) : h("span", { class: "tk-veil" }, "\u2014 listen \u2014")),
        ui.reveal ? h("p", { class: "tk-gloss" }, d.gloss) : null,
        h("div", { class: "tk-prompt-btns" },
          canHear
            ? h("button", { class: "btn", type: "button", onclick: speak }, X.ic("lyre"), "Listen")
            : h("p", { class: "tk-novoice" }, X.ic("scroll"),
                "No voice is installed that can read this, so the Latin is shown."),
          canHear
            ? h("button", { class: "btn ghost small", type: "button",
                onclick: () => { ui.reveal = !ui.reveal; draw(); } },
                ui.reveal ? "Hide the Latin" : "Show the Latin")
            : null),
        canHear ? voicePicker() : null);
    }

    /* The six speakers, with the dialogue's own first. Changing it here changes it
       everywhere, because a reader who dislikes a voice dislikes it in every dialogue. */
    function voicePicker() {
      const pick = X.voicePick();
      const now = chosen();
      const set = (val) => { X.setVoicePick(val); draw(); setTimeout(speak, 60); };
      return h("details", { class: "tk-voices" },
        h("summary", {},
          X.ic("lyre"), "Voice: ",
          h("b", {}, (V.PERSONAS.find((p) => p.id === now) || {}).name || "—"),
          pick === "auto" ? h("span", { class: "muted" }, " (this conversation’s own)") : null),
        h("div", { class: "tk-voice-grid" },
          ...V.list().map((p) => h("button", {
            class: "tk-voice" + (p.id === now ? " on" : ""),
            type: "button", onclick: () => set(p.id),
          },
            h("b", {}, p.name),
            h("i", {}, p.note),
            h("span", { class: "tk-voice-src" }, V.describe(p.id))))),
        pick !== "auto"
          ? h("button", { class: "btn ghost small", type: "button", onclick: () => set("auto") },
              "Back to each conversation’s own voice")
          : null,
        h("p", { class: "tk-voice-note" }, X.ic("scroll"),
          "There is no Latin voice on any platform — nobody has recorded enough spoken Latin to build one. " +
          "These are the voices your device has, chosen for the languages that do Latin least harm: Italian first, " +
          "for its doubled consonants, then Spanish for its five clean vowels. Where your device has fewer than six " +
          "suitable voices, some of these are the same voice at a different pitch and pace. " +
          "They keep their own habits: an Italian voice softens c and g before e and i, says v as in vine and ae as e. " +
          "The Speaking section teaches the classical sounds, and where the two disagree, follow that."));
    }

    function slot() {
      const opt = ui.placed != null ? turn().options[ui.placed] : null;
      const good = opt && opt.ok;
      const el = h("div", {
        class: "tk-slot" + (good ? " ok" : "") + (ui.placed != null && !good ? " bad" : ""),
        "aria-label": "Your reply",
        ondragover: (e) => { e.preventDefault(); el.classList.add("over"); },
        ondragleave: () => el.classList.remove("over"),
        ondrop: (e) => {
          e.preventDefault();
          el.classList.remove("over");
          const k = Number(e.dataTransfer.getData("text/plain"));
          if (!Number.isNaN(k)) play(k);
        },
      });
      put(el, good
        ? h("div", { class: "tk-reply" },
            h("span", { class: "tk-latin" }, line(opt)),
            opt.gloss ? h("i", {}, opt.gloss) : null,
            h("p", { class: "tk-why ok" }, X.ic("check"), because(opt)))
        : h("span", { class: "tk-slot-hint" }, "Drop your reply here, or just tap one"));
      return el;
    }

    function hand() {
      const d = turn();
      return h("div", { class: "tk-hand" }, ...shuffled.map((k) => {
        const o = d.options[k];
        const rejected = ui.wrong.indexOf(k) !== -1;
        const taken = ui.placed === k && o.ok;
        if (taken) return null;
        const card = h("button", {
          class: "tk-opt" + (rejected ? " no" : ""),
          type: "button",
          draggable: rejected ? "false" : "true",
          disabled: rejected ? "" : null,
          onclick: () => play(k),
          ondragstart: (e) => e.dataTransfer.setData("text/plain", String(k)),
        },
          h("span", { class: "tk-latin" }, line(o)),
          rejected ? h("p", { class: "tk-why no" }, X.ic("cross"), because(o)) : null);
        return card;
      }));
    }

    function ending() {
      const n = t.turns.length;
      return h("div", { class: "tk-end" },
        h("h3", {}, X.ic("wreath"), "Conversation finished"),
        h("p", {}, `${ui.firstTry} of ${n} answered first time.`,
          ui.firstTry === n ? " Nothing to correct." : " The ones you missed are worth saying aloud."),
        h("div", { class: "spk-controls" },
          h("button", { class: "btn", type: "button", onclick: restart }, "Again"),
          canHear && ui.reveal
            ? h("button", { class: "btn ghost", type: "button",
                onclick: () => { restart(); ui.reveal = false; draw(); } }, "Again, without the text")
            : null,
          h("a", { class: "btn ghost", href: "#/talk" }, "Back to the list")));
    }

    function draw() {
      put(root,
        h("nav", { class: "jcrumb" },
          h("a", { href: "#/talk" }, X.ic("compass"), "Colloquia"),
          h("span", {}, "\u203a"), h("b", {}, t.title)),
        h("header", { class: "jhead" },
          h("div", {},
            h("h1", {}, t.title, h("small", {}, t.english)),
            h("p", { class: "jteach" }, "With ", t.other)),
          h("div", { class: "jprog" },
            h("div", { class: "jbar" }, h("i", { style: `width:${(ui.i / t.turns.length) * 100}%` })),
            h("span", {}, ui.done ? "finished" : `turn ${ui.i + 1} of ${t.turns.length}`))),
        transcript(),
        ui.done ? ending() : h("div", { class: "tk-stage" },
          prompt(),
          slot(),
          hand(),
          ui.placed != null && turn().options[ui.placed].ok
            ? h("div", { class: "spk-controls" },
                h("button", { class: "btn", type: "button", onclick: next },
                  ui.i >= t.turns.length - 1 ? "Finish" : "Next", X.ic("chevron")))
            : null),
        X.iconRail("speak"));
      return root;
    }
    /* Subscribed last of all. ready() calls its callback synchronously when the voices
       are already loaded, and that callback runs draw(), which reads every function and
       binding in this closure — so it cannot be set up before they exist. */
    if (V) {
      V.ready(() => {
        const now = V.available();
        if (now === canHear) return;
        canHear = now;
        ui.reveal = !now;
        draw();
      });
    }

    return draw();
  };
})(typeof window !== "undefined" ? window : globalThis);

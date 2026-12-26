/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Draws the first three practice steps inside the exercise panel. What is asked and how it is
 * marked is js/steps.js; what it is worth is the app's business (X.record). */
(function (global) {
  "use strict";
  const T = global.LSteps;

  global.StepsView = function (h, X, { p, s, ss, step }) {
    const E = X.E, root = h("div", { class: "stepbox step" + step });
    const rows = (global.LL.forms || {})[s.id];
    const strip = (w) => w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");

    if (!T.available(s, step, rows)) {
      root.append(h("p", { class: "lede" }, step === 3 ? "This one is a single clause, so there is nothing to leave out." : "There is nothing in this sentence with other forms to choose between."),
        h("div", { class: "btns" }, h("button", { class: "btn", type: "button", onclick: () => X.next(step === 3 ? 4 : 3) }, step === 3 ? "Write the sentence" : "On to the clauses")));
      return root;
    }
    if (!ss.sv || ss.sv.step !== step) ss.sv = { step, val: {}, res: null, gain: 0, hint: {} };
    const V = ss.sv, chosen = step < 3 ? T.pick(s, rows) : null, out = step === 3 ? T.clauses(s) : null;
    const n = step < 3 ? chosen.length : out.length;
    /* Picking a form redraws only this box, so the page stays where it is and the keyboard stays
       on the button that was just pressed. */
    const redraw = (sel) => {
      const next = global.StepsView(h, X, { p, s, ss, step });
      root.replaceWith(next);
      if (sel) next.querySelector(sel)?.focus({ preventScroll: true });
    };
    const ready = () => Object.keys(V.val).filter((k) => String(V.val[k] || "").trim()).length;

    root.append(h("p", { class: "prompt-label" }, ["", "Choose the form each gap needs:", "Type the missing words in the right form:", "Write the missing clauses:"][step]),
      h("blockquote", { class: "prompt-en", lang: "en" }, s.model));

    const check = (ev) => {
      if (ev) ev.preventDefault();
      if (!ready()) return;
      V.res = step === 1 ? T.markChoices(chosen, V.val) : step === 2 ? T.markGaps(E, s, chosen, V.val) : T.markClauses(E, s, out, V.val, global.LL.alts);
      const pct = T.pctOf(V.res.filter((r) => r.ok).length, n);
      X.seen();
      V.gain = X.record(step, pct, n);
      X.route();
    };

    /* ───────── the sentence, with what is out marked by number ───────── */
    const line = h("p", { class: "stepline", lang: "la" });
    const put = (i, inner) => h("span", { class: "sgap" + (V.res ? (V.res[i].ok ? " ok" : " bad") : V.val[i] ? " set" : "") }, h("i", {}, String(i + 1)), inner);
    if (step < 3) T.layout(s, chosen).forEach((x) => {
      if (x.text) { line.append(x.text, " "); return; }
      line.append(x.pre, put(x.gap, V.res ? x.row[2] : step === 1 && V.val[x.gap] ? V.val[x.gap] : "\u2003\u2003"), x.post, " ");
    });
    else s.parts.forEach((part, pi) => {
      const i = out.indexOf(pi);
      if (i < 0) line.append(part.la, " "); else line.append(put(i, V.res ? part.la : "\u2003\u2003\u2003"), " ");
    });
    root.append(line);

    /* ───────── after checking ───────── */
    if (V.res) {
      const right = V.res.filter((r) => r.ok).length;
      const list = h("ol", { class: "stepnotes", role: "status" });
      V.res.forEach((r, i) => {
        const part = s.parts[step < 3 ? chosen[i][0] : out[i]];
        const say = r.ok ? (r.swaps ? `Good Latin. The author wrote ${r.right}` : "")
          : step === 3 ? (r.mine ? r.note || "That is not it." : "Left empty.")
          : !r.mine ? "Left empty."
          : r.note ? `You ${step === 1 ? "chose" : "wrote"} ${r.mine}: ${r.note}.`
          : r.kind === "spelling" ? `Nearly: you wrote ${r.mine}.` : r.kind === "form" ? `You wrote ${r.mine}, the right word in another form.` : `You wrote ${r.mine}.`;
        list.append(h("li", { class: r.ok ? "ok" : "bad" },
          h("p", {}, h("b", { lang: "la" }, step < 3 ? r.right : strip(r.right)), say ? " \u2014 " + say : ""),
          r.ok ? null : h("p", { class: "wcite" }, `${part.hint}. ${part.why}`)));
      });
      const go = step === 3 ? "Write the sentence" : step === 2 ? "Next step: the clauses" : "Next step: fill the gaps";
      root.append(
        h("p", { class: "steptop" }, h("b", {}, right === n ? "All right." : `${right} of ${n}.`), V.gain ? h("span", { class: "xp" }, ` +${V.gain} XP`) : ""),
        list,
        h("div", { class: "btns" },
          h("button", { class: "btn", type: "button", onclick: () => X.next(step + 1) }, go),
          right === n ? null : h("button", { class: "btn ghost", type: "button", onclick: () => { ss.sv = null; X.route(); } }, "Try again"),
          h("span", { class: "grow" }),
          h("a", { class: "btn ghost small", href: X.onward.href }, X.onward.label)));
      return root;
    }

    /* ───────── the questions ───────── */
    const form = h("form", { class: "stepform", onsubmit: check });
    const btn = h("button", { class: "btn", type: "submit" }, "Check");
    const sync = () => { btn.disabled = step === 1 ? ready() < n : !ready(); };
    if (step === 1) chosen.forEach((r, i) => {
      form.append(h("div", { class: "stepq", role: "group", "aria-label": `Gap ${i + 1}` }, h("i", {}, String(i + 1)),
        h("div", { class: "stepopts", lang: "la" }, T.options(r, s.id).map(([w]) => h("button", {
          class: "chip", type: "button", "aria-pressed": String(V.val[i] === w),
          "data-k": `${i}-${w}`, onclick: () => { V.val[i] = w; redraw(`[data-k="${i}-${w}"]`); },
        }, w)))));
    });
    else for (let i = 0; i < n; i++) {
      const part = s.parts[step === 2 ? chosen[i][0] : out[i]];
      const id = `step-${i}`;
      const input = h("input", { id, type: "text", lang: "la", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
        oninput: (e) => { V.val[i] = e.target.value; sync(); } });
      input.value = V.val[i] || "";
      form.append(h("div", { class: "stepq" }, h("i", {}, String(i + 1)), h("div", { class: "stepfield" },
        h("label", { for: id }, step === 2 ? h("span", { lang: "la" }, chosen[i][3]) : X.cue(part)),
        input,
        V.hint[i] ? h("p", { class: "wcite" }, E.maskHint(part)) : h("button", { class: "linklike dark", type: "button", onclick: () => { V.hint[i] = true; redraw("#" + id); } }, "Which form?"))));
    }
    sync();
    form.append(h("div", { class: "btns" }, btn,
      step === 1 || p.book ? null : h("button", { class: "btn ghost", type: "button", onclick: () => X.next(step - 1) }, "Give me more help")));
    root.append(form);
    return root;
  };
})(typeof window !== "undefined" ? window : globalThis);

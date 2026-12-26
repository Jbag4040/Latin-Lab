/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* ───────────────────────────────────────────────────────────────────────────────────
 * Via Rōmāna — the views.
 *
 * Two of them: the whole plan as a bubble diagram, and one stage. The diagram is drawn
 * as an SVG rather than laid out in HTML because the connecting line between stages is
 * the point of it — it is what makes the thing read as a route and not as a list.
 *
 * It is deliberately not the coastline map the speaking journey uses. That one shows
 * where places are; this one shows what order to do things in, and a real map would
 * actively mislead, since the order here has nothing to do with distance.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  /* h() filters nulls out of its children; replaceChildren does not, and turns a null
     into the literal text "null". Everything that empties a node goes through here. */
  function put(root, ...kids) {
    root.replaceChildren(...kids.filter((k) => k !== null && k !== undefined && k !== false));
    return root;
  }

  const SVG = "http://www.w3.org/2000/svg";
  const el = (name, attrs, ...kids) => {
    const n = document.createElementNS(SVG, name);
    for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    for (const k of kids) if (k !== null && k !== undefined && k !== false) n.append(k);
    return n;
  };

  const WIDTH = 1000, HEIGHT = 600;

  /* The snapshot the Plan module measures against. */
  function snapshot(X) {
    return { best: X.best(), journey: X.progress(), talk: X.talkProgress(), visits: X.planVisits(), start: X.planStart() };
  }

  /* In admin mode every stage is open, so the whole course can be walked for review without
     doing 199 passages first. Only the gate is lifted: a stage still reads as cleared or not
     from the real work, so the page shows an honest picture of what has actually been done.
     Plan itself stays pure — the override lives here, in the view. */
  function openFor(P, X) {
    return X.isAdmin && X.isAdmin() ? (() => true) : ((id, S) => P.isOpen(id, S));
  }

  /* ── the diagram ─────────────────────────────────────────────────────────────────
     One bubble per stage, joined in order. A bubble has three states — locked, open and
     cleared — and a ring around it showing how much of it is done, so a half-finished
     stage is visible at a glance rather than only on its own page. */
  function diagram(P, S, X) {
    const isOpen = openFor(P, X);
    const g = el("svg", {
      class: "pl-map", viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
      role: "img", "aria-label": "The twelve stages of the plan, joined in order from Tarraco to Rome",
    });

    /* The route, drawn first so the bubbles sit on top of it. Each segment is solid up to
       the last cleared stage and faint after it. */
    for (let i = 0; i < P.CITIES.length - 1; i++) {
      const a = P.CITIES[i], b = P.CITIES[i + 1];
      const live = P.cleared(a.id, S);
      g.append(el("line", {
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        class: "pl-link" + (live ? " live" : ""),
      }));
    }

    /* Region labels. The first attempt put each one near the mean of its own bubbles,
       which looked reasonable and was not: the plan snakes back on itself, so regions I
       and IV share a corner, as do II and III, and the labels landed on top of each
       other. They are pinned to the top and bottom margins instead, at the horizontal
       mean of their cities, which cannot collide because the route only visits the top
       strip twice and the bottom strip twice. */
    for (const r of P.REGIONS) {
      const cs = P.citiesOf(r.id);
      if (!cs.length) continue;
      const mx = cs.reduce((a, c) => a + c.x, 0) / cs.length;
      const my = cs.reduce((a, c) => a + c.y, 0) / cs.length;
      const done = P.regionCleared(r.id, S);
      g.append(el("text", {
        x: mx, y: my < HEIGHT / 2 ? 46 : HEIGHT - 22,
        class: "pl-region" + (done ? " done" : ""), "text-anchor": "middle",
      }, `${r.n} \u00b7 ${r.title} \u00b7 ${r.english}`));
    }

    for (const c of P.CITIES) {
      const open = isOpen(c.id, S);
      const done = P.cleared(c.id, S);
      const frac = P.cityFraction(c.id, S);
      const cls = done ? "done" : open ? "open" : "locked";

      const node = el("g", {
        class: "pl-node " + cls, tabindex: open ? "0" : null,
        role: open ? "link" : null,
        "aria-label": `${c.index + 1}. ${c.name}${done ? ", cleared" : open ? "" : ", locked"}`,
      });
      if (open) {
        const go = () => { location.hash = "#/plan/" + c.id; };
        node.addEventListener("click", go);
        node.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      }

      node.append(el("circle", { cx: c.x, cy: c.y, r: c.r, class: "pl-bub" }));

      /* The progress ring. A circle drawn from the top, with the dash pattern cut to the
         fraction done — nothing clever, and it degrades to an empty ring at zero. */
      if (open && !done && frac > 0) {
        const rr = c.r - 5;
        const circ = 2 * Math.PI * rr;
        node.append(el("circle", {
          cx: c.x, cy: c.y, r: rr, class: "pl-ring",
          "stroke-dasharray": `${(circ * frac).toFixed(2)} ${circ.toFixed(2)}`,
          transform: `rotate(-90 ${c.x} ${c.y})`,
        }));
      }

      node.append(el("text", { x: c.x, y: c.y - c.r * 0.22, class: "pl-num", "text-anchor": "middle" },
        done ? "\u2713" : String(c.index + 1)));
      node.append(el("text", { x: c.x, y: c.y + c.r * 0.34, class: "pl-name", "text-anchor": "middle" }, c.name));
      g.append(node);
    }
    return g;
  }

  /* ── the plan ────────────────────────────────────────────────────────────────────── */
  global.PlanView = function (h, X) {
    const P = global.Plan;
    const isOpen = openFor(P, X);
    const root = h("div", { class: "wrap plan" });
    if (!P) return put(root, h("p", {}, "The plan failed to load."));

    const S = snapshot(X);
    const cleared = P.CITIES.filter((c) => P.cleared(c.id, S)).length;
    const now = P.current(S);
    const won = P.earned(S);

    return put(root,
      X.banner(X.art, { cls: "tall", overlay: true,
        eyebrow: "The course",
        title: "Via R\u014Dm\u0101na",
        text: "Everything in the lab, in the order it is worth doing. Twelve stages, up to Apuleius. Begin at whichever region suits your Latin; after that, each stage opens when the one before it is cleared." }),

      h("p", { class: "lede" },
        cleared === P.CITIES.length
          ? "Every stage cleared. There is nothing left in the plan \u2014 the books are waiting."
          : `${cleared} of ${P.CITIES.length} stages cleared.`),

      h("div", { class: "chips pl-start", role: "group", "aria-label": "Where to begin" },
        h("span", {}, "Begin at"),
        ...P.REGIONS.map((r) => h("button", {
          class: "chip", type: "button", title: r.blurb, "aria-pressed": String(P.startOf(S) === r.id),
          onclick: () => X.setPlanStart(r.id),
        }, `${r.n} \u00b7 ${r.english}`))),

      h("div", { class: "pl-mapwrap" }, diagram(P, S, X)),

      now
        ? h("div", { class: "pl-now" },
            h("div", {},
              h("span", { class: "pl-now-tag" }, "Where you are"),
              h("h2", {}, `${now.index + 1}. ${now.name}`, h("small", {}, now.modern)),
              h("p", {}, now.lede)),
            h("a", { class: "btn", href: "#/plan/" + now.id }, "Open this stage"))
        : null,

      /* The regions as a list under the picture, so the plan is readable without it. */
      h("div", { class: "pl-regions" }, ...P.REGIONS.map((r) => {
        const cs = P.citiesOf(r.id);
        const n = cs.filter((c) => P.cleared(c.id, S)).length;
        const full = n === cs.length;
        return h("section", { class: "pl-region-card" + (full ? " done" : "") },
          h("div", { class: "pl-region-head" },
            h("h3", {}, `${r.n} \u00b7 ${r.title}`, h("small", {}, r.english)),
            h("span", { class: "pl-count" + (full ? " all" : "") }, full ? X.ic("check") : null, `${n} of ${cs.length}`)),
          h("p", { class: "pl-region-blurb" }, r.blurb),
          h("ol", { class: "pl-steps" }, ...cs.map((c) => {
            const done = P.cleared(c.id, S);
            const open = isOpen(c.id, S);
            const inner = [
              h("span", { class: "pl-step-n" }, done ? X.ic("check") : String(c.index + 1)),
              h("span", { class: "pl-step-name" }, c.name, h("small", {}, c.modern)),
              h("span", { class: "pl-step-reward" }, P.HONOURS[c.honour].name),
            ];
            return h("li", { class: "pl-step " + (done ? "done" : open ? "open" : "locked") },
              open ? h("a", { href: "#/plan/" + c.id }, ...inner)
                   : h("span", { class: "pl-step-lock", title: "Clear the stage before this one" }, ...inner));
          })),
          h("p", { class: "pl-standard" + (full ? " won" : "") },
            full ? X.ic("check") : null,
            full ? "Won: " : "On finishing this region: ",
            h("b", {}, P.STANDARDS[r.standard].name),
            " \u00b7 ", P.STANDARDS[r.standard].english));
      })),

      /* What you have won. Empty until the first stage falls, rather than a row of grey
         placeholders, which only advertises how far there is to go. */
      won.honours.length
        ? h("section", { class: "pl-case" },
            h("h2", {}, "Honours won"),
            h("div", { class: "pl-honours" }, ...won.honours.map(({ city, honour }) =>
              h("div", { class: "pl-honour" },
                h("h4", {}, honour.name, h("small", {}, honour.english)),
                h("p", {}, honour.note),
                h("p", { class: "pl-honour-for" }, "For ", h("b", {}, city.name))))),
            won.standards.length
              ? h("p", { class: "pl-standards-won" }, "Standards: ",
                  ...won.standards.map(({ standard }, i) => h("span", {}, i ? ", " : "", h("b", {}, standard.name))))
              : null)
        : null,

      X.iconRail("plan"));
  };

  /* ── one stage ───────────────────────────────────────────────────────────────────── */
  global.PlanCityView = function (h, X, id) {
    const P = global.Plan;
    const isOpen = openFor(P, X);
    const root = h("div", { class: "wrap plan-city" });
    if (!P) return put(root, h("p", {}, "The plan failed to load."));
    const c = P.BY_ID[id];
    if (!c) return put(root, h("p", {}, "No such stage."));

    const S = snapshot(X);
    const open = isOpen(c.id, S);
    const done = P.cleared(c.id, S);
    const tasks = P.cityTasks(c.id, S);
    const region = P.REGION_BY_ID[c.region];
    const honour = P.HONOURS[c.honour];
    const prev = c.index > 0 ? P.CITIES[c.index - 1] : null;

    return put(root,
      h("p", { class: "crumb" }, h("a", { href: "#/plan" }, "\u2190 Via R\u014Dm\u0101na"),
        " \u00b7 ", `${region.n} \u00b7 ${region.title}`),

      h("header", { class: "pl-city-head" },
        h("span", { class: "pl-city-n" }, String(c.index + 1)),
        h("div", {},
          h("h1", {}, c.name, h("small", {}, c.modern)),
          h("p", { class: "pl-city-lede" }, c.lede))),

      !open
        ? h("div", { class: "pl-locked" },
            h("p", {}, "This stage is not open yet.",
              prev ? h("span", {}, " Clear ", h("a", { href: "#/plan/" + prev.id }, prev.name), " first.") : null))
        : h("div", {},
            h("ul", { class: "pl-tasks" }, ...tasks.map((t) =>
              h("li", { class: "pl-task" + (t.ok ? " done" : "") },
                h("span", { class: "pl-task-mark" }, t.ok ? X.ic("check") : null),
                h("div", { class: "pl-task-body" },
                  h("p", { class: "pl-task-label" }, t.label),
                  t.note ? h("p", { class: "pl-task-note" }, t.note) : null,
                  h("div", { class: "pl-bar" },
                    h("span", { style: `width:${Math.min(100, t.need ? (t.done / t.need) * 100 : 0).toFixed(1)}%` })),
                  h("p", { class: "pl-task-count" }, `${Math.min(t.done, t.need)} of ${t.need}`)),
                t.ok ? null : h("a", { class: "btn small ghost", href: t.href }, "Go")))),

            h("div", { class: "pl-prize" + (done ? " won" : "") },
              h("h3", {}, done ? "Won" : "On clearing this stage"),
              h("p", { class: "pl-prize-name" }, honour.name, h("small", {}, honour.english)),
              h("p", {}, honour.note))),

      h("p", { class: "pl-nav" },
        prev ? h("a", { class: "btn ghost", href: "#/plan/" + prev.id }, "\u2190 ", prev.name) : null,
        c.index < P.CITIES.length - 1 && done
          ? h("a", { class: "btn", href: "#/plan/" + P.CITIES[c.index + 1].id }, P.CITIES[c.index + 1].name, " \u2192")
          : null),

      X.iconRail("plan"));
  };
})(typeof window !== "undefined" ? window : globalThis);

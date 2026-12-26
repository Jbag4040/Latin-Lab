/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Latin Lab — the art programme.
 *
 * A small, curated set of Greek and Roman objects and sites, every one of them
 * either public domain or freely licensed, hotlinked from Wikimedia Commons'
 * stable Special:FilePath endpoint rather than stored in this repository.
 *
 * Every photograph in the app is clickable: it opens a lightbox carrying a
 * museum label — what the object is, when it was made, where it is now, who
 * photographed it and under what licence — plus a link to the file page.
 *
 * If a photograph cannot load (offline, or a link gone stale years from now),
 * the drawn scene behind it is what remains, and the frame stops being
 * clickable. Nothing ever renders as a broken image.
 */
(function () {
  "use strict";

  const SVGNS = "http://www.w3.org/2000/svg";
  const FILEPATH = "https://commons.wikimedia.org/wiki/Special:FilePath/";
  const FILEPAGE = "https://commons.wikimedia.org/wiki/File:";

  const src = (file, width) => FILEPATH + encodeURIComponent(file) + "?width=" + width;
  const page = (file) => FILEPAGE + encodeURIComponent(file.replace(/ /g, "_"));

  /* ── the collection ───────────────────────────────────────────────────── */

  const ART = {
    forum: {
      file: "Roman_Forum_(25854190723).jpg",
      title: "The Roman Forum",
      object: "Photograph of the site",
      date: "Rome, begun 7th c. BC",
      where: "Rome, Italy",
      by: "Alex Liivet",
      licence: "CC0 1.0 — public domain dedication",
      alt: "The ruins of the Roman Forum: standing columns, brick foundations and paved ways.",
      note: "The civic centre of the Republic — the Senate house, the law courts, and the rostra from which Cicero spoke.",
      focus: "center 40%",
    },
    erechtheum: {
      file: "Erechtheum Acropolis Athens.jpg",
      title: "The Erechtheion",
      object: "Photograph of the temple, western side",
      date: "Athens, 421–406 BC",
      where: "Acropolis, Athens",
      by: "Jebulon",
      licence: "CC0 1.0 — public domain dedication",
      alt: "The Erechtheion on the Athenian Acropolis, its Ionic columns standing against the sky.",
      note: "Built on the Acropolis in the generation after the Parthenon, on the spot where Athena and Poseidon were said to have contended for Athens.",
      focus: "center 45%",
    },
    cityscape: {
      file: "Pompeii_Fresco_002.jpg",
      title: "A painted city",
      object: "Wall painting, detail",
      date: "c. 50–40 BC",
      where: "Villa of P. Fannius Synistor, Boscoreale",
      by: "Faithful photographic reproduction",
      licence: "Public domain (PD-Art)",
      alt: "A Roman wall painting of a city in perspective: porticoes, balconies, towers and a shrine.",
      note: "Second-style wall painting, buried by Vesuvius in AD 79 — the closest thing we have to a Roman's view down a Roman street.",
      focus: "center 50%",
    },
    couple: {
      file: "MANNapoli_9058_couple_painting.jpg",
      title: "A couple with book-roll and tablet",
      object: "Wall painting",
      date: "Before AD 79",
      where: "Pompeii; now Naples, Museo Archeologico Nazionale",
      by: "Faithful photographic reproduction",
      licence: "CC0 1.0 — public domain dedication",
      alt: "A Pompeian husband and wife: he holds a papyrus roll, she a wax tablet and a stylus held to her lip.",
      note: "Long called the portrait of Terentius Neo. Both sitters display the tools of literacy — his roll, her tablet and stylus — which is the whole claim the picture is making.",
      focus: "center 30%",
    },
    virgil: {
      file: "Virgil Mosaic Bardo Museum Tunis.jpg",
      title: "Virgil between Clio and Melpomene",
      object: "Floor mosaic",
      date: "3rd c. AD",
      where: "Hadrumetum (Sousse); now Tunis, Bardo National Museum",
      by: "David Bjorgen",
      licence: "CC BY-SA 3.0",
      alt: "A mosaic of the seated poet Virgil holding an open book-roll, a muse standing on either side.",
      note: "The oldest surviving portrait of Virgil. The roll on his knees carries a line from the opening invocation of the Aeneid.",
      focus: "center 35%",
    },
    cicero: {
      file: "CiceroBust.jpg",
      title: "Cicero",
      object: "Portrait bust, after the marble",
      date: "Roman, 1st c.",
      where: "Madrid",
      by: "Photogravure published 1900",
      licence: "Public domain — copyright expired",
      alt: "A marble portrait bust of Cicero, lined and severe, turned slightly to his right.",
      note: "Consul, orator, and the reason half this library exists. Proscribed and killed in 43 BC.",
      focus: "center 25%",
    },
    caesar: {
      file: "Gaius Julius Caesar (100-44 BC).JPG",
      title: "Julius Caesar",
      object: "Portrait bust, engraved reproduction",
      date: "Published 1902, after a Roman original",
      where: "From the Perry–Castañeda Library Portrait Gallery",
      by: "H. F. Helmolt, History of the World",
      licence: "Public domain",
      alt: "A portrait bust of Julius Caesar, gaunt and close-cropped.",
      note: "Author of the plainest Latin in the library. He writes about himself in the third person throughout.",
      focus: "center 25%",
    },
    augustus: {
      file: "Augustus Bevilacqua Glyptothek Munich 317.jpg",
      title: "Augustus",
      object: "Portrait bust, the 'Augustus Bevilacqua'",
      date: "Roman, c. 30–20 BC",
      where: "Munich, Glyptothek",
      by: "Photograph released to the public domain",
      licence: "Public domain",
      alt: "A marble bust of the young Augustus wearing the civic crown of oak leaves.",
      note: "Wearing the corona civica, awarded for saving the life of a citizen. He voted himself a great many such honours.",
      focus: "center 25%",
    },
    seneca: {
      file: "Seneca.JPG",
      title: "The so-called Seneca",
      object: "Portrait bust",
      date: "Roman, after a Hellenistic original",
      where: "Naples, Museo Archeologico Nazionale",
      by: "Massimo Finizio",
      licence: "CC BY-SA 2.0 IT",
      alt: "A bronze bust of a gaunt, intense old man, long identified as Seneca.",
      note: "Identified as Seneca for centuries; now generally thought to be a Hellenistic poet, possibly Hesiod. The name has stuck anyway.",
      focus: "center 25%",
    },
    hoplite: {
      file: "Hoplitodromia Louvre CA214.jpg",
      title: "Race in armour",
      object: "Attic red-figure neck-amphora, side A",
      date: "c. 480–470 BC",
      where: "Paris, Musée du Louvre",
      by: "Marie-Lan Nguyen",
      licence: "Public domain",
      alt: "A red-figure vase painting of a runner in a helmet carrying a shield, running in the hoplitodromos.",
      note: "The hoplitodromos: a sprint run in helmet and shield, the last event added to the ancient games.",
      focus: "center 40%",
    },
    priam: {
      file: "Amphora death Priam Louvre F222.jpg",
      title: "The death of Priam",
      object: "Attic black-figure amphora, detail",
      date: "c. 520–510 BC",
      where: "Found at Vulci; Paris, Musée du Louvre",
      by: "Photograph released to the public domain",
      licence: "Public domain",
      alt: "A black-figure vase painting of Neoptolemus killing the aged king Priam at an altar.",
      note: "The night Troy fell, as Greek painters told it three centuries before Virgil told it in Book II of the Aeneid.",
      focus: "center 40%",
    },
  };

  /* Authors with a genuine likeness in the collection. Anyone else gets a drawn
   * emblem rather than a photograph of somebody else — a mosaic of Virgil is not
   * a portrait of Ovid, and labelling it so would be a lie on the page. */
  const PORTRAIT = {
    cicero: "cicero", "marcus tullius cicero": "cicero",
    caesar: "caesar", "julius caesar": "caesar", "gaius julius caesar": "caesar",
    augustus: "augustus", "augustus caesar": "augustus",
    seneca: "seneca", "seneca the younger": "seneca",
    virgil: "virgil", vergil: "virgil", "publius vergilius maro": "virgil",
  };

  /** A real likeness for this author, or null if the collection has none. */
  function portraitFor(author) {
    if (!author) return null;
    const k = String(author).toLowerCase().trim();
    if (PORTRAIT[k]) return PORTRAIT[k];
    for (const name in PORTRAIT) if (k.includes(name)) return PORTRAIT[name];
    return null;
  }

  /* ── the drawn scene that sits behind every photograph ─────────────────── */

  function drawnScene(variant) {
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", "0 0 400 140");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("class", "drawn-scene");
    svg.setAttribute("aria-hidden", "true");
    const gid = "ds" + Math.random().toString(36).slice(2, 8);
    svg.innerHTML = `
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--brand-2)"/><stop offset="1" stop-color="var(--head)"/>
      </linearGradient></defs>
      <rect width="400" height="140" fill="url(#${gid})"/>
      <circle cx="200" cy="86" r="42" fill="rgba(249,239,217,.13)"/>
      <g fill="rgba(0,0,0,.20)">
        <rect x="64" y="62" width="9" height="62"/><rect x="55" y="120" width="27" height="6"/>
        <rect x="142" y="44" width="11" height="80"/><rect x="131" y="120" width="33" height="6"/>
        <rect x="247" y="44" width="11" height="80"/><rect x="236" y="120" width="33" height="6"/>
        <rect x="327" y="62" width="9" height="62"/><rect x="318" y="120" width="27" height="6"/>
      </g>
      <g fill="none" stroke="rgba(249,239,217,.42)" stroke-width="1.8" stroke-linecap="round">
        <path d="M16 132c-2-12-1-26 3-38"/><path d="M19 116c-5-1-9-4-11-9"/><path d="M17 104c-5-1-8-4-10-8"/>
        <path d="M384 132c2-12 1-26-3-38"/><path d="M381 116c5-1 9-4 11-9"/><path d="M383 104c5-1 8-4 10-8"/>
      </g>`;
    if (variant === "tall") svg.setAttribute("viewBox", "0 0 400 280");
    return svg;
  }

  /* ── lightbox ─────────────────────────────────────────────────────────── */

  let openBox = null;

  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    for (const k in props || {}) {
      const v = props[k];
      if (v == null) continue;
      if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
      else if (k === "class") n.className = v;
      else n.setAttribute(k, v);
    }
    for (const kid of kids) if (kid != null) n.append(kid);
    return n;
  }

  function closeLightbox() {
    if (!openBox) return;
    const { node, restore } = openBox;
    openBox = null;
    document.removeEventListener("keydown", onKey, true);
    node.remove();
    document.body.classList.remove("no-scroll");
    if (restore && restore.focus) try { restore.focus(); } catch (e) { /* gone from the DOM */ }
  }

  function onKey(e) {
    if (!openBox) return;
    if (e.key === "Escape") { e.preventDefault(); closeLightbox(); return; }
    if (e.key === "Tab") {
      // keep focus inside the dialog
      const f = openBox.node.querySelectorAll("button, a[href]");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function openLightbox(key) {
    const a = ART[key];
    if (!a) return;
    closeLightbox();
    const restore = document.activeElement;

    const close = el("button", { class: "lb-close", type: "button", "aria-label": "Close", onclick: closeLightbox }, "\u00d7");
    const img = el("img", { src: src(a.file, 1400), alt: a.alt });
    const label = el("div", { class: "lb-label" },
      el("h2", {}, a.title),
      el("p", { class: "lb-object" }, a.object + " · " + a.date),
      el("p", { class: "lb-where" }, a.where),
      a.note ? el("p", { class: "lb-note" }, a.note) : null,
      el("p", { class: "lb-credit" }, a.by + " · " + a.licence),
      el("a", { class: "lb-link", href: page(a.file), target: "_blank", rel: "noopener noreferrer" }, "View the file on Wikimedia Commons"));

    const dialog = el("div", { class: "lb-dialog", role: "dialog", "aria-modal": "true", "aria-label": a.title },
      close, el("div", { class: "lb-figure" }, img), label);
    const node = el("div", { class: "lightbox", onclick: (e) => { if (e.target === node) closeLightbox(); } }, dialog);

    document.body.append(node);
    document.body.classList.add("no-scroll");
    openBox = { node, restore };
    document.addEventListener("keydown", onKey, true);
    close.focus();
  }

  /* ── frames ───────────────────────────────────────────────────────────── */

  /**
   * A banner. Returns a <figure> holding the drawn scene, the photograph over
   * it, and a museum caption. Clicking opens the lightbox; if the photograph
   * never loads, the frame quietly becomes a plain drawn panel.
   */
  function banner(key, opts) {
    opts = opts || {};
    const a = ART[key];
    const fig = el("figure", { class: "art-banner" + (opts.cls ? " " + opts.cls : "") });
    fig.append(drawnScene());
    if (!a) return fig;

    const img = el("img", {
      src: src(a.file, 1600), alt: a.alt, loading: "lazy", decoding: "async",
      style: a.focus ? "object-position:" + a.focus : null,
    });
    const btn = el("button", {
      class: "art-open", type: "button",
      "aria-label": "View " + a.title + " larger, with its museum label",
      onclick: () => openLightbox(key),
    });
    const cap = el("figcaption", {}, el("span", { class: "cap-title" }, a.title), el("span", { class: "cap-sep" }, " · "), el("span", {}, a.licence.split(" —")[0]));
    img.addEventListener("error", () => { img.remove(); btn.remove(); cap.remove(); fig.classList.add("drawn-only"); });

    fig.append(img);
    if (opts.overlay) {
      const ov = el("div", { class: "art-overlay" });
      if (opts.eyebrow) ov.append(el("p", { class: "eyebrow" }, opts.eyebrow));
      if (opts.title) ov.append(el("h1", {}, opts.title));
      if (opts.text) ov.append(el("p", { class: "art-lede" }, opts.text));
      fig.append(ov);
    }
    fig.append(btn, cap);
    return fig;
  }

  /** A circular portrait, clickable. `fallbackIcon` is drawn when no likeness exists. */
  function medallion(key, fallbackIcon, cls) {
    const a = ART[key];
    const wrap = el("span", { class: "medallion" + (cls ? " " + cls : "") });
    if (!a) {
      wrap.classList.add("emblem");
      if (window.Icon) wrap.append(window.Icon(fallbackIcon || "laurel"));
      return wrap;
    }
    const img = el("img", { src: src(a.file, 240), alt: a.alt, loading: "lazy", decoding: "async", style: a.focus ? "object-position:" + a.focus : null });
    const btn = el("button", {
      class: "art-open", type: "button",
      "aria-label": "View " + a.title + " larger, with its museum label",
      onclick: (e) => { e.preventDefault(); e.stopPropagation(); openLightbox(key); },
    });
    img.addEventListener("error", () => {
      img.remove(); btn.remove();
      wrap.classList.add("emblem");
      if (window.Icon) wrap.append(window.Icon(fallbackIcon || "laurel"));
    });
    wrap.append(img, btn);
    return wrap;
  }

  /** A gallery tile: picture plus its label, for the Antiquities page. */
  function tile(key) {
    const a = ART[key];
    const fig = el("figure", { class: "art-tile" });
    const frame = el("div", { class: "tile-frame" });
    frame.append(drawnScene());
    const img = el("img", { src: src(a.file, 600), alt: a.alt, loading: "lazy", decoding: "async", style: a.focus ? "object-position:" + a.focus : null });
    const btn = el("button", {
      class: "art-open", type: "button",
      "aria-label": "View " + a.title + " larger, with its museum label",
      onclick: () => openLightbox(key),
    });
    img.addEventListener("error", () => { img.remove(); frame.classList.add("drawn-only"); });
    frame.append(img, btn);
    fig.append(frame, el("figcaption", {},
      el("h3", {}, a.title),
      el("p", { class: "tile-object" }, a.object + " · " + a.date),
      el("p", { class: "tile-where" }, a.where)));
    return fig;
  }

  /**
   * The page backdrop: the section's artwork held behind everything at low
   * opacity and heavily softened, so the margins carry some weight instead of
   * being bare colour. It sits under the solid reading panels, so it furnishes
   * the page without touching the legibility of a single line of Latin.
   * A failed load simply leaves the plain background — nothing to handle.
   */
  let backdropKey = null;
  function setBackdrop(key) {
    const node = document.getElementById("backdrop");
    if (!node || key === backdropKey) return;
    backdropKey = key;
    const a = ART[key];
    node.style.backgroundImage = a ? `url("${src(a.file, 1200)}")` : "";
  }

  window.Art = {
    keys: () => Object.keys(ART),
    get: (k) => ART[k],
    portraitFor, banner, medallion, tile, drawnScene, setBackdrop,
    open: openLightbox, close: closeLightbox,
  };
})();

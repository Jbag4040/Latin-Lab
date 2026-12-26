/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Latin Lab — a small set of original classical line-art icons.
 * Every icon is hand-drawn SVG (no icon font, no external request).
 * Icon(name, opts) returns a ready-to-append <svg> element.
 *   opts.cls   extra class name(s)
 *   opts.title accessible label; omit for a purely decorative icon (default)
 */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";

  // Each body is drawn on a 24×24 grid, stroke-based, currentColor.
  const ICONS = {
    /* a single laurel sprig, used doubled for wreaths */
    laurel: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 21c-1-5-1-10 0-15"/>
      <path d="M12 17c-2.2-.3-3.8-1.6-4.6-3.3"/><path d="M12 13.2c-2-.4-3.4-1.6-4.1-3.1"/><path d="M12 9.6c-1.7-.5-2.9-1.5-3.5-2.8"/>
      <path d="M12 17c2.2-.3 3.8-1.6 4.6-3.3"/><path d="M12 13.2c2-.4 3.4-1.6 4.1-3.1"/><path d="M12 9.6c1.7-.5 2.9-1.5 3.5-2.8"/>
    </g>`,

    /* wreath = two laurel sprigs curved into a ring, for avatars / achievements */
    wreath: `<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3.2C6.6 4.6 3.4 8.8 3.9 13.6c.4 3.6 3 6.4 6.1 7.2"/>
      <path d="M6.2 7.4c.9.5 1.6 1.3 1.9 2.3"/><path d="M4.8 10.4c1 .3 1.8 1 2.3 1.9"/><path d="M4.6 13.6c1 0 2 .4 2.7 1.1"/><path d="M5.6 16.6c.9-.2 1.9 0 2.7.5"/>
      <path d="M12 3.2c5.4 1.4 8.6 5.6 8.1 10.4-.4 3.6-3 6.4-6.1 7.2"/>
      <path d="M17.8 7.4c-.9.5-1.6 1.3-1.9 2.3"/><path d="M19.2 10.4c-1 .3-1.8 1-2.3 1.9"/><path d="M19.4 13.6c-1 0-2 .4-2.7 1.1"/><path d="M18.4 16.6c-.9-.2-1.9 0-2.7.5"/>
    </g>`,

    /* open scroll */
    scroll: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 7.5a2 2 0 1 1 3.6-1.2V17a2 2 0 0 0 3.6 1.2"/>
      <path d="M19 16.5a2 2 0 1 1-3.6 1.2V7a2 2 0 0 0-3.6-1.2"/>
      <path d="M8.6 6.3h6.8"/><path d="M8.6 10h6.8"/><path d="M8.6 13.7h4.6"/>
    </g>`,

    /* open book, for Books / library */
    book: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 6.2c-1.6-1.3-3.6-1.9-6.4-1.9v13.4c2.8 0 4.8.6 6.4 1.9"/>
      <path d="M12 6.2c1.6-1.3 3.6-1.9 6.4-1.9v13.4c-2.8 0-4.8.6-6.4 1.9"/>
      <path d="M12 6.2v13.4"/>
    </g>`,

    /* little owl — about / wisdom */
    owl: `<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3.6c-3.6 0-6.2 2.7-6.2 6.6 0 3.2 1 5.8 2.4 7.6.6.8 1.6 1.2 2.5.8.5-.2.9-.2 1.4 0 .9.4 1.9 0 2.5-.8 1.4-1.8 2.4-4.4 2.4-7.6 0-3.9-2.6-6.6-6.2-6.6Z"/>
      <circle cx="9.4" cy="9.6" r="1.7"/><circle cx="14.6" cy="9.6" r="1.7"/>
      <circle cx="9.4" cy="9.6" r=".4" fill="currentColor" stroke="none"/><circle cx="14.6" cy="9.6" r=".4" fill="currentColor" stroke="none"/>
      <path d="M11.3 11.6 12 13l.7-1.4"/>
      <path d="M3.8 7.4c.6-1.8 1.9-3 3.6-3.6"/><path d="M20.2 7.4c-.6-1.8-1.9-3-3.6-3.6"/>
    </g>`,

    /* doric column — paths / home */
    column: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 4h14"/><path d="M5 20h14"/>
      <path d="M7 6.4h10"/><path d="M7 17.6h10"/>
      <path d="M8.4 6.6 9 17.4"/><path d="M11.3 6.6 11.5 17.4"/><path d="M14.5 6.6 14.3 17.4"/><path d="M17.2 6.6 16.6 17.4"/>
    </g>`,

    /* quill pen — composing Latin */
    quill: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19.5 4.5c-4.8.6-8.7 3-11.4 7.4-1 1.7-1.8 3.6-2.3 5.6"/>
      <path d="M19.5 4.5c.5 3.9-.6 7.2-3.1 9.9-1.6 1.7-3.6 2.9-5.9 3.6"/>
      <path d="M9.6 14.4 4.4 19.6"/>
    </g>`,

    /* lyre — fiction / poetry tag */
    lyre: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 20V9.4C6 6.4 4.9 5 4.9 5"/><path d="M18 20V9.4c0-3-1.1-4.4-1.1-4.4"/>
      <path d="M6 9.6C8 7.4 9 4.6 8.7 3"/><path d="M18 9.6c-2-2.2-3-5-2.7-6.6"/>
      <path d="M9 20h6"/><path d="M8.3 12.5h7.4"/>
      <path d="M9.4 12.5V20"/><path d="M11.1 12.1V20"/><path d="M12.9 12.1V20"/><path d="M14.6 12.5V20"/>
    </g>`,

    /* shield — history tag */
    shield: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3.4 18.6 6v5.4c0 4.4-2.8 7.5-6.6 9-3.8-1.5-6.6-4.6-6.6-9V6Z"/>
      <path d="M12 6.4v11.4"/><path d="M9 8.3h6"/>
    </g>`,

    /* torch / flame — streak */
    torch: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3.4c1.8 2 2.6 3.7 2.2 5.4-.2.8-.8 1.2-1.3 1.8-.6.7-.9 1.4-.9 2.2 0 1.1.8 1.8 1.8 1.6.9-.2 1.4-1 1.4-1.9 1.4 1.4 2 3.1 1.5 5-.6 2.4-2.8 4.1-5.3 4.1-3 0-5.4-2.3-5.4-5.3 0-3.7 2.6-5.6 3.8-7.6.9-1.6 1.2-3.5 1.2-5.3Z"/>
    </g>`,

    /* amphora — mistake journal */
    amphora: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 3.4h4"/><path d="M11 3.4v2.2"/><path d="M13 3.4v2.2"/>
      <path d="M9.4 5.6h5.2l.9 2.4c1.6.6 2.6 1.8 2.6 3.6 0 3.6-2 6.2-2 8.4 0 1.1-1 2-2.1 2h-4c-1.1 0-2.1-.9-2.1-2 0-2.2-2-4.8-2-8.4 0-1.8 1-3 2.6-3.6Z"/>
      <path d="M6.2 9.6c-1.1.3-1.9 1-1.9 2.2 0 1.9 1.6 2.6 1.6 4.6"/>
      <path d="M17.8 9.6c1.1.3 1.9 1 1.9 2.2 0 1.9-1.6 2.6-1.6 4.6"/>
    </g>`,

    /* padlock — passcode */
    lock: `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="5.2" y="10.6" width="13.6" height="9.4" rx="1.6"/>
      <path d="M8 10.6V7.8a4 4 0 0 1 8 0v2.8"/>
      <circle cx="12" cy="14.6" r="1.3" fill="currentColor" stroke="none"/><path d="M12 15.9v1.8"/>
    </g>`,

    /* laurel check — correct */
    check: `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8.4"/><path d="M8.2 12.4 10.8 15l5-6"/>
    </g>`,

    /* cross — wrong / missed */
    cross: `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8.4"/><path d="M9.3 9.3l5.4 5.4"/><path d="M14.7 9.3l-5.4 5.4"/>
    </g>`,

    /* two curved arrows — direction toggle */
    compass: `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.5 9.5a8 8 0 0 1 13.8-4.2"/><path d="M15.6 2.8l2.9 2.3-3.1 2.1"/>
      <path d="M19.5 14.5a8 8 0 0 1-13.8 4.2"/><path d="M8.4 21.2l-2.9-2.3 3.1-2.1"/>
    </g>`,

    /* comedy/tragedy mask pair — small decorative flourish */
    mask: `<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.6 6.8c0-1.8 1.6-2.8 3.6-2.8s3.6 1 3.6 2.8c0 3-1.2 5.6-1.2 7.8 0 1.6-1 2.6-2.4 2.6s-2.4-1-2.4-2.6c0-2.2-1.2-4.8-1.2-7.8Z"/>
      <circle cx="5.9" cy="7.4" r=".5" fill="currentColor"/><circle cx="8.1" cy="7.4" r=".5" fill="currentColor"/>
      <path d="M5.6 10.2c.7.5 1.7.5 2.4 0"/>
      <path d="M13.2 6.8c0-1.8 1.6-2.8 3.6-2.8s3.6 1 3.6 2.8c0 3-1.2 5.6-1.2 7.8 0 1.6-1 2.6-2.4 2.6s-2.4-1-2.4-2.6c0-2.2-1.2-4.8-1.2-7.8Z"/>
      <circle cx="15.5" cy="7.4" r=".5" fill="currentColor"/><circle cx="17.7" cy="7.4" r=".5" fill="currentColor"/>
      <path d="M15.2 9.8c.7-.5 1.7-.5 2.4 0"/>
    </g>`,

    /* temple front with pediment — the library / collections */
    temple: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3.2 21 8H3Z"/><path d="M4.4 8v9.6"/><path d="M8.2 8v9.6"/><path d="M12 8v9.6"/><path d="M15.8 8v9.6"/><path d="M19.6 8v9.6"/>
      <path d="M3 17.6h18"/><path d="M2.4 20.4h19.2"/>
    </g>`,

    /* crested Corinthian helmet — campaigns and battle narrative */
    helmet: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6.6 19.4v-6.8a5.4 5.4 0 0 1 10.8 0v6.8"/>
      <path d="M6.6 13.4h10.8"/><path d="M12 13.4v6"/>
      <path d="M12 7.2c0-2.3 1.5-3.9 3.6-4.2-.4 2 .2 3.4 1.6 4.4"/>
      <path d="M9.2 19.4h5.6"/>
    </g>`,

    /* aqueduct arches — engineering, the prose authors */
    aqueduct: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2.6 7.4h18.8"/><path d="M2.6 10h18.8"/>
      <path d="M5 20v-6.2a2.4 2.4 0 0 1 4.8 0V20"/>
      <path d="M14.2 20v-6.2a2.4 2.4 0 0 1 4.8 0V20"/>
      <path d="M2.6 20h18.8"/>
    </g>`,

    /* oil lamp with flame — study, the mistake journal */
    lamp: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.6 14.6c0-1.9 2.4-3.4 5.4-3.4h3.2c3 0 5.4 1.5 5.4 3.4 0 1.9-2.4 3.4-5.4 3.4h-3.2c-3 0-5.4-1.5-5.4-3.4Z"/>
      <path d="M18.6 13.4 21.4 12"/><path d="M10.6 11.2V9.6"/>
      <path d="M10.6 9.4c1.1-.9 1.5-2 1-3.4 1.6.8 2.3 2.1 1.8 3.5"/>
    </g>`,

    /* wax tablet and stylus — composition */
    tablet: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3.6" y="5" width="12.8" height="14" rx="1.4"/>
      <path d="M6.2 8.6h7.6"/><path d="M6.2 11.6h7.6"/><path d="M6.2 14.6h4.6"/>
      <path d="M19.4 5.6 21 7.2l-5.2 5.2-2.2.6.6-2.2Z"/>
    </g>`,

    /* denarius — coinage, the ranks */
    coin: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="5.6"/>
      <path d="M12 8.8a3.2 3.2 0 0 0 0 6.4"/><path d="M12 6.4v1"/><path d="M12 16.6v1"/>
    </g>`,

    /* legionary eagle — the standard */
    eagle: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 7.2V20"/><path d="M8.6 20h6.8"/>
      <path d="M12 7.2c-1.6-1.4-3.6-1.9-6-1.5 1 1.5 2.3 2.5 4 3"/>
      <path d="M12 7.2c1.6-1.4 3.6-1.9 6-1.5-1 1.5-2.3 2.5-4 3"/>
      <circle cx="12" cy="5" r="1.5"/>
      <path d="M8.4 11.6h7.2"/>
    </g>`,

    /* framed picture — the antiquities gallery */
    frame: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3.4" y="4.6" width="17.2" height="14.8" rx="1.4"/>
      <path d="M3.4 16 8.8 11l3.4 3.2 3-2.6 5.4 4.6"/>
      <circle cx="9" cy="8.8" r="1.3"/>
    </g>`,

    /* sundial — the streak, time kept */
    sundial: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.6 18.4h16.8"/><path d="M12 18.4V9.2"/><path d="M12 9.2 17.4 4.8"/>
      <path d="M6.4 18.4a5.6 5.6 0 0 1 11.2 0"/>
      <path d="M8.2 14.6 9 15.4"/><path d="M12 13.2v1.1"/><path d="M15.8 14.6 15 15.4"/>
    </g>`,

    /* chevron, for 'onward' affordances */
    chevron: `<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9.6 5.6 16 12l-6.4 6.4"/>
    </g>`,
  };

  function Icon(name, opts) {
    opts = opts || {};
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "icon" + (opts.cls ? " " + opts.cls : ""));
    if (opts.title) {
      svg.setAttribute("role", "img");
      const t = document.createElementNS(NS, "title");
      t.textContent = opts.title;
      svg.append(t);
    } else {
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
    }
    svg.innerHTML += ICONS[name] || "";
    return svg;
  }

  window.Icon = Icon;
  window.ICON_NAMES = Object.keys(ICONS);
})();

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Latin Lab as an app on a phone: the offline copy (sw.js), and the install button.
 * window.LabApp tells the views what to show; nothing here is needed to use the lab. */
(function (global) {
  "use strict";
  const nav = global.navigator, listeners = [];
  const QUARTER = global.LAB_CHECK_MS || 15 * 60 * 1000;
  let offer = null, warm = () => {};
  const App = global.LabApp = {
    /** Running from its own icon, not in a browser tab. */
    installed: () => global.matchMedia("(display-mode: standalone)").matches || nav.standalone === true,
    android: /Android/i.test(nav.userAgent),
    canInstall: () => !!offer,
    offline: false,
    /** A newer version is saved and waiting for a reload. */
    update: false,
    onChange: (fn) => listeners.push(fn),
    async install() { if (!offer) return false; const o = offer; offer = null; o.prompt(); const c = await o.userChoice; tell(); return c.outcome === "accepted"; },
  };
  const tell = () => listeners.forEach((fn) => fn());
  /* Chrome offers once per page; keep the offer until somebody presses the button. */
  global.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); offer = e; tell(); });
  global.addEventListener("appinstalled", () => { offer = null; warm(); tell(); });

  /* On a developer's own machine an offline copy only hides edits, so there it must be asked for:
     localStorage["latinlab.sw"] = "1". */
  const local = /^(localhost|127\.|\[::1\])/.test(global.location.host);
  let asked = false; try { asked = global.localStorage.getItem("latinlab.sw") === "1"; } catch (e) { /* no storage */ }
  if (!("serviceWorker" in nav) || (local && !asked)) return;
  warm = () => nav.serviceWorker.ready.then((r) => { if (r.active) r.active.postMessage("warm"); });
  nav.serviceWorker.addEventListener("message", (e) => { if (e.data && "offline" in e.data) { App.offline = e.data.offline; App.update = !!e.data.version && !!mine && e.data.version !== mine; tell(); } });
  /* An app is often left open for days and only brought back to the front, which loads nothing. So
     look for a new version then, at most every quarter of an hour. */
  const mine = ((global.document.currentScript || { src: "" }).src.match(/v=(\d+)/) || [])[1];
  let looked = Date.now();
  global.document.addEventListener("visibilitychange", () => { if (!global.document.hidden && Date.now() - looked > QUARTER) { looked = Date.now(); warm(); } });
  global.addEventListener("load", () => {
    nav.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(() => {
      /* Someone saving data in a browser tab has not asked for the whole lab. */
      if (App.installed() || !(nav.connection && nav.connection.saveData)) setTimeout(warm, asked ? 0 : 4000);
    }).catch(() => {});
    /* Progress lives in this browser's storage: ask Android not to clear it when space is short. */
    if (App.installed() && nav.storage && nav.storage.persist) nav.storage.persist().catch(() => {});
  });
})(window);

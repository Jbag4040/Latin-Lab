/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The installed app's offline copy.
 *
 * Every page load asks the network first, so a push to GitHub reaches the app at its next start.
 * The page then asks for "warm": the whole lab for that version (about 1.5 MB on the wire) is put
 * in one cache, and only when every file is in does it replace the copy before. So the app opens
 * offline from a complete set or not at all, never from half of one version and half of another.
 *
 * The lab shares its origin with Linux Lab. This worker's scope is this folder, and it touches
 * only caches named latinlab-*.
 */
"use strict";
const NAME = "latinlab-", DONE = "./__complete";
/* Files index.html does not name because the app fetches them when wanted. "?" marks the ones it
 * asks for with the page's version number. tests/apptest.js checks that nothing is missing. */
const LATER = [
/*FILES*/
  "img/app/badge-192.png",
  "img/cicero.svg?v=2",
  "img/college.svg?v=2",
  "img/laurel.svg?v=2",
  "js/data/book-golden-ass-2.js?",
  "js/data/book-golden-ass-3.js?",
  "js/data/book-golden-ass.js?",
  "js/data/forms.js?",
  "js/data/games.js?",
  "js/data/gloss-book-golden-ass-2.js?",
  "js/data/gloss-book-golden-ass-3.js?",
  "js/data/gloss-book-golden-ass.js?",
  "js/data/vocab.js?",
  "js/games-view.js?",
  "js/games.js?",
  "js/journey-leg1.js?",
  "js/journey-leg2.js?",
  "js/journey-leg3.js?",
  "js/journey-leg4.js?",
  "js/journey-leg5.js?",
  "js/journey-leg6.js?",
  "js/journey-map.js?",
  "js/journey-view.js?",
  "js/phon.js?",
  "js/speak-data.js?",
  "js/speak-view.js?",
  "js/speak.js?",
  "js/steps-view.js?",
  "js/steps.js?",
  "js/talk-data.js?",
  "js/talk-view.js?",
  "js/vendor/linuxlab/auth.js",
  "js/vendor/linuxlab/config.js?v=20261215143658",
  "js/vendor/linuxlab/words.js?v=20261215143658",
  "js/vendor/transformers/transformers.min.js",
  "js/voices.js?",
  "js/words-view.js?",
/*/FILES*/
];
const here = (p) => new URL(p, self.registration.scope).href;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

async function complete() {
  for (const k of (await caches.keys()).filter((k) => k.startsWith(NAME)).sort().reverse()) {
    const c = await caches.open(k); if (await c.match(here(DONE))) return c;
  }
  return null;
}
async function saved(req, loose) { const c = await complete(); return c ? c.match(req, { ignoreSearch: !!loose }) : undefined; }

async function page(req) {
  /* GitHub lets a page be reused for ten minutes without asking. Always ask: an unchanged page costs
     next to nothing, and a changed one is what we are here for. */
  const net = fetch(req.url, { cache: "no-cache" }).then((r) => (r.redirected ? fetch(req) : r));
  net.catch(() => {});
  const copy = await saved(here("./index.html"));
  if (!copy) return net;
  /* A phone on one bar should not stare at nothing: after three seconds, use the copy. */
  return Promise.race([net.then((r) => (r.ok ? r : copy)).catch(() => copy), new Promise((ok) => setTimeout(() => ok(copy), 3000))]);
}
async function asset(req, fixed) {
  if (fixed) { const hit = await caches.match(req); if (hit) return hit; }
  try { const r = await fetch(req); if (r.ok) return r; return (await saved(req, true)) || r; } catch (err) { const hit = await saved(req, true); if (hit) return hit; throw err; }
}
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === "navigate") e.respondWith(page(e.request));
  else e.respondWith(asset(e.request, u.searchParams.has("v")));
});

let job = null;
async function warm() {
  const res = await fetch(here("./"), { cache: "no-store" });
  if (!res.ok) return false;
  const html = await res.clone().text(), v = (html.match(/js\/app\.js\?v=(\d+)/) || [])[1];
  if (!v) return false;
  const live = { offline: true, version: v };
  const name = NAME + String(v).padStart(6, "0"), c = await caches.open(name);
  if (!(await c.match(here(DONE)))) {
    const want = [...html.matchAll(/(?:src|href)="((?:js|css|img)\/[^"]+|manifest\.webmanifest)"/g)].map((m) => m[1]).concat(LATER.map((p) => (p.endsWith("?") ? `${p}v=${v}` : p)));
    const queue = [...new Set(want)].map(here);
    const worker = async () => { for (let u; (u = queue.shift());) { if (await c.match(u)) continue; const r = await fetch(u, { cache: "no-cache" }); if (!r.ok) throw new Error(u); await c.put(u, r); } };
    await Promise.all([worker(), worker(), worker(), worker(), worker()]);
    await c.put(here("./index.html"), res);
    await c.put(here(DONE), new Response(v));
  }
  /* Keep one version back: a page opened before the update still asks for its own files. */
  const old = (await caches.keys()).filter((k) => k.startsWith(NAME) && k !== name).sort().reverse();
  for (const k of old.slice(1)) await caches.delete(k);
  return live;
}
self.addEventListener("message", (e) => {
  if (e.data !== "warm") return;
  job = job || warm().catch(() => false).finally(() => { job = null; });
  e.waitUntil(job.then((ok) => { if (e.source) e.source.postMessage(ok || { offline: false }); }));
});

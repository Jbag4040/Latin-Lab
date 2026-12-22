/* Shared account for the jmayo-dev labs.
 *
 * Latin Lab and Linux Lab are served from one origin, so they share one localStorage and
 * therefore one signed-in session. The account itself belongs to Linux Lab: the module in
 * js/vendor/linuxlab/ is a verbatim copy of its auth.js, so a username and password created
 * in either lab works in the other, with the same PBKDF2 derivation and the same server.
 *
 * Keep that copy in step with linux-lab/js/{auth,config,words}.js. Nothing in this file
 * reimplements the crypto, precisely so the two can never drift apart.
 *
 * This file is a classic script, like the rest of Latin Lab. It reads the session
 * synchronously (that is all the app needs to know who is signed in) and only pulls in the
 * module when an actual sign-in, registration or sign-out has to happen.
 */
(function (global) {
  "use strict";

  var SESSION_KEY = "linuxlab-session";

  /* A dynamic import() inside a classic script resolves against this file's own URL, not the
     page's, so work the path out from the script tag rather than writing a guess. */
  var HERE = (document.currentScript && document.currentScript.src) || "";
  var VENDOR = HERE
    ? new URL("vendor/linuxlab/auth.js", HERE).href
    : "./vendor/linuxlab/auth.js";

  var listeners = [];
  var authP = null;   // the lazily imported module instance
  var lastUser = null;

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function session() {
    try { return JSON.parse(read(SESSION_KEY) || "null"); } catch (e) { return null; }
  }

  /* Synchronous: who is signed in right now, or null. */
  function user() {
    var s = session();
    return (s && s.user) || null;
  }

  function announce() {
    var u = user();
    if (u === lastUser) return;
    lastUser = u;
    listeners.forEach(function (fn) { try { fn(u); } catch (e) { /* a bad listener is not our problem */ } });
  }

  /* Loads the real auth module once, on first use. */
  function auth() {
    if (!authP) {
      authP = import(VENDOR)
        .then(function (m) { return m.createAuth({ onState: announce }); })
        .catch(function (err) { authP = null; throw err; });
    }
    return authP;
  }

  var API = {
    user: user,
    signedIn: function () { return !!user(); },

    /* Resolves to "off" | "unknown" | "synced" | "offline" — whether the account server is
     * reachable. Callers use it only to word the screen honestly; nothing depends on it. */
    probe: function () {
      return auth().then(function (a) { return a.probe(); }).catch(function () { return "offline"; });
    },

    register: function (name, password) {
      return auth().then(function (a) { return a.register(name, password); })
        .then(function (r) { announce(); return r; });
    },
    signIn: function (name, password) {
      return auth().then(function (a) { return a.signIn(name, password); })
        .then(function (r) { announce(); return r; });
    },
    recover: function (name, phrase, password) {
      return auth().then(function (a) { return a.recover(name, phrase, password); })
        .then(function (r) { announce(); return r; });
    },
    signOut: function () {
      return auth().then(function (a) { return a.signOut(); })
        .catch(function () { try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ } })
        .then(announce);
    },

    /* ───────── cross-device progress ─────────
     * The account server keeps this lab's state as an opaque blob under `labs.latin`, with the
     * timestamp the client set. It refuses an older blob than the one it holds, so the worst a
     * device that has been offline can do is be told no; merging two live versions is js/sync.js's
     * job. Everything here is best-effort: the lab works signed out and offline, so a failed
     * pull or push is a no-op, never an error the learner has to deal with.
     */
    pullLatin: function () {
      if (!user()) return Promise.resolve(null);
      return auth()
        .then(function (a) { return a.pull(); })
        .then(function (p) {
          var e = p && p.labs && p.labs.latin;
          return e && typeof e === "object" ? { data: e.data || null, updated: Number(e.updated) || 0 } : null;
        })
        .catch(function () { return null; });
    },

    pushLatin: function (state, opts) {
      if (!user()) return Promise.resolve(false);
      var at = Date.now();
      return auth()
        .then(function (a) { a.push({ labs: { latin: { updated: at, data: state } } }, opts || {}); return true; })
        .catch(function () { return false; });
    },

    /* Rules, mirrored from the vendored module so the form can validate before loading it. */
    USER_RE: /^[a-z_][a-z0-9_-]{0,19}$/,
    MIN_PASSWORD: 8,

    onChange: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; },
  };

  /* A sign-in or sign-out in the other lab, in another tab, should land here too. */
  global.addEventListener("storage", function (e) {
    if (!e.key || e.key === SESSION_KEY) announce();
  });

  lastUser = user();
  global.LabAccount = API;
})(window);

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Six speakers for the conversations.
 *
 * There is no Latin text-to-speech voice. There is no such thing on any platform, because
 * nobody has recorded enough spoken Latin to build one. What a browser can offer is the
 * voices installed on the device, and the honest job here is to pick the ones that do the
 * least violence to Latin and tell the user what they are hearing.
 *
 * Which language reads Latin least badly:
 *   Italian  — real doubled consonants, which Latin needs badly (ille, annus, mittit), and
 *              the pronunciation Latin has actually been read with for centuries. It gives
 *              c and g church values before e and i, and v as our v.
 *   Spanish  — five pure vowels with no reduction, which is exactly Latin's system, and a
 *              trilled r. But no geminates at all, and c before e/i goes to s or th.
 *   Romanian, Portuguese, Catalan — further off, but nearer than English.
 * Italian first, then Spanish, and English only as a last resort.
 *
 * The six are personas, not voices: a persona is a device voice plus a pitch and a pace.
 * Where the device has six suitable voices each persona gets its own; where it has one,
 * all six use it and are told apart by pitch and speed. That is a real limitation and the
 * page says so rather than implying six recorded actors.
 */
(function (global) {
  "use strict";

  /* Ordered by how little damage the language does to Latin. */
  const LANGS = ["la", "it", "es", "ca", "ro", "pt", "gl", "fr", "en"];

  const PERSONAS = [
    { id: "m1", name: "Masculine \u00b7 steady", sex: "m", pitch: 0.90, rate: 0.84, note: "middle of the range" },
    { id: "m2", name: "Masculine \u00b7 deep",   sex: "m", pitch: 0.72, rate: 0.76, note: "lower and slower" },
    { id: "m3", name: "Masculine \u00b7 light",  sex: "m", pitch: 1.02, rate: 0.92, note: "higher and quicker" },
    { id: "f1", name: "Feminine \u00b7 steady",  sex: "f", pitch: 1.10, rate: 0.84, note: "middle of the range" },
    { id: "f2", name: "Feminine \u00b7 bright",  sex: "f", pitch: 1.30, rate: 0.92, note: "higher and quicker" },
    { id: "f3", name: "Feminine \u00b7 low",     sex: "f", pitch: 1.00, rate: 0.76, note: "lower and slower" },
  ];

  /* The Web Speech API exposes no sex for a voice, only a name, so it has to be read off
     the name. Explicit markers first, then the given names the platforms actually ship.
     Anything unrecognised stays null and is assigned on language alone. */
  const FEM_WORD = /\b(female|woman|femenin\w*|femminil\w*|f[ée]minin\w*|mujer|donna)\b/i;
  const MASC_WORD = /\b(male|man|masculin\w*|maschil\w*|hombre|uomo)\b/i;
  const FEM_NAME = ["alice", "elsa", "federica", "isabella", "giulia", "fabiola", "monica",
    "paulina", "lucia", "luciana", "conchita", "laura", "helena", "sabina", "marisol",
    "camila", "francisca", "catalina", "esperanza", "dalia", "palmira", "yolanda",
    "karina", "tatiana", "emilia", "alba", "ioana", "andreea", "joana", "ines", "zosia"];
  const MASC_NAME = ["luca", "cosimo", "diego", "jorge", "juan", "carlos", "enrique",
    "pablo", "alvaro", "paulo", "ricardo", "felipe", "mattia", "giuseppe", "rocco",
    "nicolas", "liam", "thomas", "daniel", "guy", "eddy", "gianni", "emil", "duarte",
    "mateo", "tomas", "arnau", "marcos"];

  function sexOf(voice) {
    const n = String(voice.name || "").toLowerCase();
    if (FEM_WORD.test(n)) return "f";
    if (MASC_WORD.test(n)) return "m";
    for (const w of FEM_NAME) if (n.indexOf(w) !== -1) return "f";
    for (const w of MASC_NAME) if (n.indexOf(w) !== -1) return "m";
    return null;
  }

  const langRank = (voice) => {
    const l = String(voice.lang || "").toLowerCase().replace("_", "-").split("-")[0];
    const i = LANGS.indexOf(l);
    return i === -1 ? LANGS.length : i;
  };

  /* Assigns a device voice to each persona. Pure, so tests/voicetest.js can run it against
     made-up voice lists — which is the only way to check it, since a headless browser has
     no voices at all and a real one has whatever that machine happens to have. */
  function assign(voices) {
    const usable = (voices || []).filter((v) => v && v.name).slice()
      .sort((a, b) => langRank(a) - langRank(b) || String(a.name).localeCompare(String(b.name)));

    if (!usable.length) {
      const none = {};
      for (const p of PERSONAS) none[p.id] = { persona: p, voice: null, matched: false, shift: 1 };
      return none;
    }

    /* Three passes, and the order matters. Assigning persona by persona in one pass let
       the three men, who come first, take every voice on the device before any woman was
       considered — on a machine with one male and one female voice the women ended up
       with the man's. So: everyone who can have a voice of their own sex gets one first,
       then the leftovers are shared out, then whoever is still empty re-uses the best
       match there is. */
    const out = {};
    const taken = new Set();

    for (const p of PERSONAS) {
      const pick = usable.find((v) => !taken.has(v) && sexOf(v) === p.sex);
      if (pick) { taken.add(pick); out[p.id] = pick; }
    }
    for (const p of PERSONAS) {
      if (out[p.id]) continue;
      const pick = usable.find((v) => !taken.has(v));
      if (pick) { taken.add(pick); out[p.id] = pick; }
    }
    for (const p of PERSONAS) {
      if (out[p.id]) continue;
      out[p.id] = usable.find((v) => sexOf(v) === p.sex) || usable[0];
    }

    const cast = {};
    for (const p of PERSONAS) {
      const voice = out[p.id];
      const matched = sexOf(voice) === p.sex;
      /* When the underlying voice is the wrong sex, or unknown, pitch has to carry the
         difference. It will not fool anybody, and it does make the six tellable apart. */
      const shift = matched ? 1 : (p.sex === "m" ? 0.82 : 1.18);
      cast[p.id] = { persona: p, voice, matched, shift };
    }
    return cast;
  }

  /* ── live state ──────────────────────────────────────────────────────────────────── */

  let cast = null;
  const waiting = [];

  const synth = () => (typeof global.speechSynthesis !== "undefined" ? global.speechSynthesis : null);

  function build() {
    const s = synth();
    const list = s ? (s.getVoices() || []) : [];
    if (!list.length) return false;
    cast = assign(list);
    return true;
  }

  /* getVoices() is empty until the engine has loaded them, and fires voiceschanged when it
     has. Chrome sometimes never fires it, so there is a poll behind the event as well. */
  function ready(cb) {
    if (cast) { cb(cast); return; }
    waiting.push(cb);
    if (build()) { flush(); return; }
    const s = synth();
    if (!s) { cast = assign([]); flush(); return; }
    s.addEventListener && s.addEventListener("voiceschanged", () => { if (build()) flush(); });
    let tries = 0;
    const t = setInterval(() => {
      if (cast || build()) { clearInterval(t); flush(); return; }
      if (++tries > 20) { clearInterval(t); cast = assign([]); flush(); }
    }, 150);
  }
  function flush() { while (waiting.length) waiting.shift()(cast); }

  const list = () => PERSONAS.map((p) => Object.assign({}, p, cast ? cast[p.id] : { voice: null, matched: false, shift: 1 }));
  const get = (id) => (cast && cast[id]) || null;
  const available = () => !!(cast && PERSONAS.some((p) => cast[p.id] && cast[p.id].voice));

  function speak(text, id) {
    const s = synth();
    if (!s || !cast) return false;
    const slot = cast[id] || cast[PERSONAS[0].id];
    if (!slot || !slot.voice) return false;
    const u = new global.SpeechSynthesisUtterance(text);
    u.voice = slot.voice;
    u.lang = slot.voice.lang;
    u.pitch = Math.max(0.1, Math.min(2, slot.persona.pitch * slot.shift));
    u.rate = slot.persona.rate;
    s.cancel();
    s.speak(u);
    return true;
  }

  /* What the user is actually hearing, in words, so the page never implies more than it
     has. */
  function describe(id) {
    const slot = get(id);
    if (!slot || !slot.voice) return "no voice installed";
    const lang = String(slot.voice.lang || "").split(/[-_]/)[0].toLowerCase();
    const LANG_NAME = { la: "Latin", it: "Italian", es: "Spanish", ca: "Catalan", ro: "Romanian",
      pt: "Portuguese", gl: "Galician", fr: "French", en: "English" };
    return `${slot.voice.name} \u00b7 ${LANG_NAME[lang] || slot.voice.lang}`;
  }

  global.Voices = { PERSONAS, LANGS, assign, sexOf, langRank, ready, list, get, speak, describe, available };
})(typeof window !== "undefined" ? window : globalThis);

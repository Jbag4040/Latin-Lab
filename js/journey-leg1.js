/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Leg I — Latium: the vowels.
 *
 * Four lessons within sight of Rome, before the road goes anywhere. The order is forced by
 * the engine as much as by the subject: the stress rule cannot be taught until vowel length
 * has been, and nothing can be graded on rhythm until syllable division has been.
 *
 * Every word here is macronised. An unmarked vowel is short, and that is a claim, not an
 * omission — js/phon.js reads a missing macron as a short vowel and will place the stress
 * accordingly. tests/journeytest.js pins the syllable count and stressed syllable of every
 * item below, so a macron that goes missing later shows up as a failed test rather than as
 * a learner being told their correct pronunciation is wrong.
 */
(function () {
  "use strict";
  const C = window.LJ.city;

  /* ── 1. Roma ─────────────────────────────────────────────────────────────────────── */

  C({
    id: "roma", leg: "latium", name: "Roma", modern: "Rome",
    lon: 12.50, lat: 41.90,
    teaches: "The five vowels, short",
    graded: "sounds",
    lede: "Five vowels, and each has one value. Latin does not have the drifting, swallowed vowels of English: every a is the a of father, shortened, and an unstressed vowel keeps its colour instead of collapsing into a murmur.",
    note: "The commonest English habit to break is the schwa \u2014 reducing an unstressed vowel to \u201cuh\u201d. In Latin the second vowel of bonus is a clear short u, not the vowel of famous. Say each of these with both vowels fully formed.",
    items: [
      { text: "aqua",  gloss: "water" },
      { text: "amat",  gloss: "he loves" },
      { text: "canis", gloss: "dog" },
      { text: "mare",  gloss: "sea" },
      { text: "bene",  gloss: "well" },
      { text: "tenet", gloss: "he holds" },
      { text: "genus", gloss: "kind, sort" },
      { text: "ego",   gloss: "I" },
      { text: "liber", gloss: "book" },
      { text: "timet", gloss: "he fears" },
      { text: "piscis", gloss: "fish" },
      { text: "nisi",  gloss: "unless" },
      { text: "bonus", gloss: "good", note: "Both vowels clear: BO-nus, never BO-nuhs." },
      { text: "novus", gloss: "new" },
      { text: "rogat", gloss: "he asks" },
      { text: "modus", gloss: "measure, way" },
      { text: "lupus", gloss: "wolf" },
      { text: "humus", gloss: "ground" },
      { text: "puer",  gloss: "boy", note: "Two syllables: PU-er. The u is a vowel of its own, not part of a glide." },
      { text: "super", gloss: "above" },
    ],
  });

  /* ── 2. Ostia ────────────────────────────────────────────────────────────────────── */

  C({
    id: "ostia", leg: "latium", name: "Ostia", modern: "Ostia Antica",
    lon: 12.29, lat: 41.75,
    teaches: "Long vowels, and the pairs they distinguish",
    graded: "sounds",
    lede: "Rome\u2019s harbour, where everything arriving in the city was weighed and measured. Vowels are measured too: a long vowel is the same sound held about twice as long, and nothing else changes.",
    note: "These come in pairs that differ in one vowel\u2019s length and in nothing else. Romans wrote no macrons \u2014 they are a modern teaching aid \u2014 but they heard the difference, and so will anyone listening to you. Say each pair one after the other until the two are plainly different.",
    items: [
      { text: "malus",  gloss: "bad",              pair: "m\u0101lus" },
      { text: "m\u0101lus", gloss: "apple tree, mast", pair: "malus" },
      { text: "liber",  gloss: "book",             pair: "l\u012Bber" },
      { text: "l\u012Bber", gloss: "free",             pair: "liber" },
      { text: "levis",  gloss: "light in weight",  pair: "l\u0113vis" },
      { text: "l\u0113vis", gloss: "smooth",           pair: "levis" },
      { text: "os",     gloss: "bone",             pair: "\u014Ds" },
      { text: "\u014Ds",    gloss: "mouth, face",      pair: "os" },
      { text: "venit",  gloss: "he comes",         pair: "v\u0113nit", note: "Present against perfect \u2014 the only difference is the length of the e." },
      { text: "v\u0113nit", gloss: "he came",          pair: "venit" },
      { text: "fugit",  gloss: "he flees",         pair: "f\u016Bgit" },
      { text: "f\u016Bgit", gloss: "he fled",          pair: "fugit" },
      { text: "latus",  gloss: "side",             pair: "l\u0101tus" },
      { text: "l\u0101tus", gloss: "wide",             pair: "latus" },
      { text: "solum",  gloss: "ground, soil",     pair: "s\u014Dlum" },
      { text: "s\u014Dlum", gloss: "only",             pair: "solum" },
      { text: "rosa",   gloss: "a rose \u2014 subject",  pair: "ros\u0101", note: "The case ending is a length: rosa does the verb, ros\u0101 is what it is done with." },
      { text: "ros\u0101",  gloss: "by a rose",        pair: "rosa" },
      { text: "puella", gloss: "a girl \u2014 subject",  pair: "puell\u0101" },
      { text: "puell\u0101", gloss: "by a girl",       pair: "puella" },
    ],
  });

  /* ── 3. Tibur ────────────────────────────────────────────────────────────────────── */

  C({
    id: "tibur", leg: "latium", name: "Tibur", modern: "Tivoli",
    lon: 12.80, lat: 41.96,
    teaches: "Diphthongs",
    graded: "sounds",
    lede: "Up into the hills where Rome went to escape the summer. A diphthong is two vowels in one syllable: the mouth moves from the first towards the second without stopping in between, and the whole thing counts as one beat.",
    note: "The trap is ae. It is not the e of English Caesar; it is a followed by e, close to the vowel of English eye. Get that one right and the rest follow.",
    items: [
      { text: "aequus", gloss: "fair, level",  note: "Against equus, horse \u2014 the diphthong is the whole difference." },
      { text: "equus",  gloss: "horse" },
      { text: "caelum", gloss: "sky, heaven" },
      { text: "Caesar", gloss: "Caesar",       note: "KAI-sar. Hard c, and ae as one syllable." },
      { text: "saepe",  gloss: "often" },
      { text: "quaerit", gloss: "he seeks" },
      { text: "praeda", gloss: "plunder" },
      { text: "aest\u0101s", gloss: "summer" },
      { text: "aurum",  gloss: "gold" },
      { text: "audit",  gloss: "he hears" },
      { text: "causa",  gloss: "cause, case" },
      { text: "nauta",  gloss: "sailor" },
      { text: "pauper", gloss: "poor" },
      { text: "laus",   gloss: "praise",       note: "One syllable, however long it feels." },
      { text: "poena",  gloss: "penalty" },
      { text: "foedus", gloss: "treaty" },
      { text: "coepit", gloss: "he began" },
      { text: "proelium", gloss: "battle",     note: "Three syllables: proe-li-um. The oe is one, the i-u is two." },
      { text: "Eur\u014Dpa", gloss: "Europe" },
      { text: "heu",    gloss: "alas" },
    ],
  });

  /* ── 4. Praeneste ────────────────────────────────────────────────────────────────── */

  C({
    id: "praeneste", leg: "latium", name: "Praeneste", modern: "Palestrina",
    lon: 12.89, lat: 41.84,
    teaches: "Dividing a word into syllables",
    graded: "rhythm",
    lede: "The last stop before the open road, and the first lesson the lab can mark on its own. A Latin word has exactly as many syllables as it has vowels and diphthongs \u2014 no more, and none swallowed.",
    note: "From here on the trainer counts what you say. Two rules cover almost everything: a single consonant between vowels goes with the vowel after it (a-qua), and two consonants split between the syllables (puel-la). A doubled consonant is held, but it does not add a syllable.",
    items: [
      { text: "aqua",     gloss: "water",        note: "a-qua. The qu is one consonant, so it does not split." },
      { text: "mare",     gloss: "sea" },
      { text: "castra",   gloss: "camp" },
      { text: "patrem",   gloss: "father \u2014 object" },
      { text: "templum",  gloss: "temple",       note: "Two syllables. The cluster at the end adds none." },
      { text: "annus",    gloss: "year",         note: "an-nus. The doubled n is held, not doubled into an extra beat." },
      { text: "ille",     gloss: "that one" },
      { text: "mittit",   gloss: "he sends" },
      { text: "stella",   gloss: "star" },
      { text: "r\u0113x",     gloss: "king",        note: "One syllable: one vowel, however many letters." },
      { text: "p\u0101x",     gloss: "peace" },
      { text: "urbs",     gloss: "city" },
      { text: "puella",   gloss: "girl" },
      { text: "magister", gloss: "teacher" },
      { text: "fīlius",   gloss: "son",          note: "Three: f\u012B-li-us. The i and the u do not join." },
      { text: "omnia",    gloss: "all things" },
      { text: "audi\u014D",   gloss: "I hear",       note: "Three: au-di-\u014D. The au is one syllable, the i-\u014D is two." },
      { text: "puer\u012B",   gloss: "boys" },
      { text: "tenebrae", gloss: "darkness" },
      { text: "c\u014Dnsilium", gloss: "plan, counsel", note: "Four: c\u014Dn-si-li-um." },
    ],
  });
})();

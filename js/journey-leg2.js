/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Leg II — the Via Appia: the stress rule.
 *
 * Down the queen of roads from the Alban hills to the sea, following the stops Horace made
 * in Satires 1.5 — the one Roman road trip we have a first-hand account of.
 *
 * These four cities are the heart of the whole journey. Latin never leaves the stress in
 * doubt: it follows from the shape of the word, and the shape follows from the macrons. The
 * rule has exactly three branches and each gets a city:
 *
 *   two syllables            → the first                      (Aricia)
 *   three or more, heavy penult → the penult                  (Anxur, Capua)
 *   three or more, light penult → the one before it           (Beneventum)
 *
 * Heavy splits in two — a long vowel, or a short vowel shut in by consonants — and those
 * are different enough to learn apart, so Anxur takes the first and Capua the second.
 *
 * Every item is gradeable without the speech model: syllable count and stress position are
 * exactly what the envelope analysis measures. tests/journeytest.js pins all eighty.
 */
(function () {
  "use strict";
  const C = window.LJ.city;

  /* ── 5. Aricia ───────────────────────────────────────────────────────────────────── */

  C({
    id: "aricia", leg: "appia", name: "Aricia", modern: "Ariccia",
    lon: 12.67, lat: 41.72,
    teaches: "Words of two syllables",
    graded: "rhythm",
    lede: "Horace\u2019s first night out of Rome, sixteen miles down the road. The easiest branch of the rule: a word of two syllables is stressed on the first. There is no exception, and nothing to work out.",
    note: "Notice that vowel length makes no difference here. P\u0101ter and m\u0101ter are stressed the same way, and so are am\u014D and amat: in a word of two syllables the stress has nowhere else to go. Length starts to matter at the next city.",
    items: [
      { text: "R\u014Dma",  gloss: "Rome" },
      { text: "am\u014D",   gloss: "I love" },
      { text: "d\u012Bc\u014D",  gloss: "I say" },
      { text: "scr\u012Bb\u014D", gloss: "I write", note: "The scr- at the front is one syllable\u2019s worth of consonant, not two." },
      { text: "pater", gloss: "father", note: "Against m\u0101ter: both stressed on the first, though one vowel is long and the other short." },
      { text: "m\u0101ter", gloss: "mother" },
      { text: "fr\u0101ter", gloss: "brother" },
      { text: "soror", gloss: "sister" },
      { text: "deus",  gloss: "god", note: "Two syllables: DE-us." },
      { text: "terra", gloss: "earth, land" },
      { text: "ventus", gloss: "wind" },
      { text: "ignis", gloss: "fire" },
      { text: "n\u014Dmen", gloss: "name" },
      { text: "corpus", gloss: "body" },
      { text: "tempus", gloss: "time" },
      { text: "virt\u016Bs", gloss: "courage, virtue" },
      { text: "sal\u016Bs", gloss: "safety, health" },
      { text: "amor",  gloss: "love" },
      { text: "labor", gloss: "work, toil" },
      { text: "aud\u012Bs", gloss: "you hear" },
    ],
  });

  /* ── 6. Anxur ────────────────────────────────────────────────────────────────────── */

  C({
    id: "anxur", leg: "appia", name: "Anxur", modern: "Terracina",
    lon: 13.25, lat: 41.29,
    teaches: "A heavy penult: the long vowel",
    graded: "rhythm",
    lede: "The road meets the sea under the temple on the cliff. From three syllables on, the stress depends on the next-to-last syllable \u2014 the penult. If it is heavy the stress lands there, and the first way a syllable can be heavy is by having a long vowel.",
    note: "Every word here has a macron on the penult, and in every one the stress falls on it. Read the macron as an instruction: this is where the weight goes.",
    items: [
      { text: "am\u012Bcus",  gloss: "friend" },
      { text: "am\u0101re",   gloss: "to love" },
      { text: "voc\u0101re",  gloss: "to call" },
      { text: "laud\u0101re", gloss: "to praise" },
      { text: "vid\u0113re",  gloss: "to see" },
      { text: "hab\u0113re",  gloss: "to have" },
      { text: "mon\u0113re",  gloss: "to warn" },
      { text: "doc\u0113re",  gloss: "to teach" },
      { text: "aud\u012Bre",  gloss: "to hear", note: "Three syllables: the au is one, then d\u012B, then re." },
      { text: "sent\u012Bre", gloss: "to feel" },
      { text: "nat\u016Bra",  gloss: "nature" },
      { text: "fort\u016Bna", gloss: "fortune, luck" },
      { text: "reg\u012Bna",  gloss: "queen" },
      { text: "sen\u0101tus", gloss: "senate" },
      { text: "R\u014Dm\u0101nus", gloss: "Roman", note: "Two long vowels; the stress goes on the penult, not the first." },
      { text: "d\u012Bv\u012Bnus", gloss: "divine" },
      { text: "mar\u012Btus", gloss: "husband" },
      { text: "be\u0101tus",  gloss: "happy, blessed" },
      { text: "\u014Dr\u0101tor",  gloss: "speaker, orator" },
      { text: "imper\u0101tor", gloss: "commander, emperor", note: "Four syllables, and the stress still sits on the penult, because r\u0101 is long." },
    ],
  });

  /* ── 7. Capua ────────────────────────────────────────────────────────────────────── */

  C({
    id: "capua", leg: "appia", name: "Capua", modern: "Santa Maria Capua Vetere",
    lon: 14.25, lat: 41.08,
    teaches: "A heavy penult: the closed syllable",
    graded: "rhythm",
    lede: "The great city of Campania, where Horace rested and where Spartacus was trained. The second way a penult can be heavy: the vowel is short, but consonants close the syllable behind it, and that weight is enough.",
    note: "Not one vowel in these penults is long. The syllable is heavy because it ends in a consonant \u2014 mo-DES-tus, ar-GEN-tum \u2014 and a heavy penult takes the stress however the vowel is pronounced. Two consonants between vowels usually split, one to each syllable.",
    items: [
      { text: "magister", gloss: "teacher", note: "ma-GIS-ter. The s closes the penult, so the weight is there." },
      { text: "sagitta",  gloss: "arrow",   note: "A doubled consonant closes the syllable before it: sa-GIT-ta." },
      { text: "ancilla",  gloss: "maidservant" },
      { text: "columna",  gloss: "column" },
      { text: "taberna",  gloss: "shop, inn" },
      { text: "lucerna",  gloss: "oil lamp" },
      { text: "caterva",  gloss: "crowd, troop" },
      { text: "Minerva",  gloss: "Minerva" },
      { text: "fenestra", gloss: "window",  note: "fe-NES-tra. The s stays behind and the tr runs on, so the penult is still closed." },
      { text: "sepulcrum", gloss: "tomb" },
      { text: "argentum", gloss: "silver" },
      { text: "adventus", gloss: "arrival" },
      { text: "contentus", gloss: "satisfied" },
      { text: "perfectus", gloss: "finished, perfect" },
      { text: "superbus", gloss: "proud" },
      { text: "modestus", gloss: "modest, restrained" },
      { text: "honestus", gloss: "honourable" },
      { text: "venustus", gloss: "charming" },
      { text: "triumphus", gloss: "triumph", note: "Three syllables: tri-UM-phus. The i and the u do not join." },
      { text: "experimentum", gloss: "trial, proof", note: "Five syllables, and the rule does not care: the penult is closed, so that is where the stress goes." },
    ],
  });

  /* ── 8. Beneventum ───────────────────────────────────────────────────────────────── */

  C({
    id: "beneventum", leg: "appia", name: "Beneventum", modern: "Benevento",
    lon: 14.78, lat: 41.13,
    teaches: "A light penult, and muta cum liquida",
    graded: "rhythm",
    lede: "The last of Horace\u2019s inland stops. The third branch, and the one English speakers get wrong: when the penult is light \u2014 a short vowel in an open syllable \u2014 the stress skips back one further, to the antepenult.",
    note: "The sting is in the last five words. A stop followed by l or r \u2014 tr, cr, br, gr \u2014 can run forward into the next syllable instead of splitting, which leaves the penult open and light. So it is TE-nebrae and LA-crima, not te-NE-brae. Grammarians called it muta cum liquida: a mute with a liquid.",
    items: [
      { text: "domina",  gloss: "mistress of the house", note: "DO-mi-na. The penult mi is short and open, so the stress moves back." },
      { text: "dominus", gloss: "master" },
      { text: "f\u0113mina",  gloss: "woman" },
      { text: "animus",  gloss: "mind, spirit" },
      { text: "\u012Bnsula",  gloss: "island, apartment block" },
      { text: "f\u012Blia",   gloss: "daughter" },
      { text: "gl\u014Dria",  gloss: "glory" },
      { text: "memoria", gloss: "memory",  note: "Four syllables, penult still light: me-MO-ri-a." },
      { text: "vict\u014Dria", gloss: "victory" },
      { text: "imperium", gloss: "command, empire" },
      { text: "per\u012Bculum", gloss: "danger" },
      { text: "discipulus", gloss: "pupil" },
      { text: "agricola", gloss: "farmer", note: "a-GRI-co-la. The gr runs forward, and the penult co is light." },
      { text: "integer", gloss: "whole, untouched" },
      { text: "celeber", gloss: "crowded, famous" },
      { text: "patria",  gloss: "native land", note: "The tr runs forward: PA-tri-a, three syllables." },
      { text: "lacrima", gloss: "tear" },
      { text: "cerebrum", gloss: "brain" },
      { text: "volucris", gloss: "bird" },
      { text: "tenebrae", gloss: "darkness", note: "TE-ne-brae. Say it te-NE-brae and the word stops sounding Latin." },
    ],
  });
})();

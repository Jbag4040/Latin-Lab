/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Leg III — Graecia: the consonants.
 *
 * Across the Adriatic from Brundisium, the crossing every Roman going east had to make.
 * This leg is about the letters that look familiar and are not: c and g, which never
 * soften; v, which is a w; s, which never buzzes; and the sounds Latin had no letters for
 * at all and borrowed from Greek along with the words.
 *
 * All four are "sounds" lessons: the thing being taught is a consonant, and a consonant is
 * only machine-checked with the optional model loaded. The rhythm is still marked on every
 * item, and every word here is chosen so its stress follows a rule already taught on the
 * Via Appia — the point is to put a new sound into a shape the learner can already hold.
 */
(function () {
  "use strict";
  const C = window.LJ.city;

  /* ── 9. Brundisium ───────────────────────────────────────────────────────────────── */

  C({
    id: "brundisium", leg: "graecia", name: "Brundisium", modern: "Brindisi",
    lon: 17.94, lat: 40.63,
    teaches: "c and g are always hard",
    graded: "sounds",
    lede: "The end of the Via Appia and the port for Greece, where Horace\u2019s journey stopped and this one keeps going. Before the crossing, the single most useful consonant rule in Latin: c is always k and g is always the g of go, whatever follows.",
    note: "Church Latin softens both before e, i, ae and oe \u2014 Cicero as CHEE-che-ro. Restored classical pronunciation does not: it is KIK-e-ro. The same goes for qu, which is a k with rounded lips, and for gu after n, which is the same with voice.",
    items: [
      { text: "Cicer\u014D", gloss: "Cicero", note: "KIK-e-ro. Both c hard, and the stress on the antepenult." },
      { text: "centum",  gloss: "a hundred", note: "KEN-tum, the ancestor of cent and century." },
      { text: "c\u0113na",    gloss: "dinner" },
      { text: "c\u012Bvis",   gloss: "citizen" },
      { text: "circus",  gloss: "ring, racecourse", note: "KIR-kus: both c the same sound." },
      { text: "decem",   gloss: "ten" },
      { text: "medicus", gloss: "doctor" },
      { text: "g\u0113ns",    gloss: "clan, people", note: "Hard g, as in get. One syllable." },
      { text: "regit",   gloss: "he rules" },
      { text: "agit",    gloss: "he drives, does" },
      { text: "magis",   gloss: "more" },
      { text: "gelidus", gloss: "icy cold" },
      { text: "quis",    gloss: "who?", note: "One syllable. The qu is a single sound." },
      { text: "quattuor", gloss: "four", note: "Three syllables: QUAT-tu-or." },
      { text: "qu\u012Bnque",  gloss: "five" },
      { text: "relinquit", gloss: "he leaves behind" },
      { text: "ant\u012Bquus", gloss: "ancient" },
      { text: "lingua",  gloss: "tongue, language", note: "The gu after n is the voiced twin of qu: LIN-gwa." },
      { text: "sanguis", gloss: "blood" },
      { text: "languidus", gloss: "faint, listless" },
    ],
  });

  /* ── 10. Dyrrachium ──────────────────────────────────────────────────────────────── */

  C({
    id: "dyrrachium", leg: "graecia", name: "Dyrrachium", modern: "Durr\u00EBs",
    lon: 19.45, lat: 41.32,
    teaches: "v as w, i as y, s never buzzing",
    graded: "sounds",
    lede: "Landfall in Illyria, at the head of the Via Egnatia. Three more letters that mislead: v was not our v, the letter i does double duty as a consonant, and s never turns into a z.",
    note: "Latin had no separate letter for the consonant y-sound \u2014 i served for both, and you tell them apart by position: before another vowel at the start of a word or between vowels, i is a consonant. The Romans wrote VENIT and IAM; the shapes v and j were invented much later.",
    items: [
      { text: "v\u012Bta",   gloss: "life", note: "WEE-ta." },
      { text: "v\u012Bvit",  gloss: "he lives", note: "Both v are w: WEE-wit." },
      { text: "v\u014Dx",    gloss: "voice" },
      { text: "vincit", gloss: "he conquers" },
      { text: "servus", gloss: "slave" },
      { text: "v\u012Bnum",  gloss: "wine" },
      { text: "vir",    gloss: "man", note: "One syllable, and it begins like English we." },
      { text: "volvit", gloss: "he turns, rolls" },
      { text: "iam",    gloss: "now, already", note: "YAM. One syllable." },
      { text: "iubet",  gloss: "he orders" },
      { text: "i\u016Bdex",  gloss: "judge" },
      { text: "Iuppiter", gloss: "Jupiter", note: "YUP-pi-ter. The doubled p is held." },
      { text: "maior",  gloss: "greater", note: "Between vowels the i is still a consonant: MY-yor." },
      { text: "cuius",  gloss: "whose", note: "Two syllables: CU-ius." },
      { text: "i\u0101nua",  gloss: "door" },
      { text: "m\u0113nsa",  gloss: "table", note: "Voiceless s, as in hiss, never the z of rose." },
      { text: "miser",  gloss: "wretched" },
      { text: "n\u0101sus",  gloss: "nose" },
      { text: "c\u0101sus",  gloss: "fall, chance, case" },
      { text: "Asia",   gloss: "Asia", note: "A-si-a, three syllables, and the s does not buzz." },
    ],
  });

  /* ── 11. Athenae ─────────────────────────────────────────────────────────────────── */

  C({
    id: "athenae", leg: "graecia", name: "Athenae", modern: "Athens",
    lon: 23.73, lat: 37.98,
    teaches: "The Greek aspirates: ch, ph, th, rh",
    graded: "sounds",
    lede: "Athens, and the reason half of these letters exist. Latin borrowed Greek words faster than it borrowed sounds, so it wrote h after a consonant to mark a breath the Roman alphabet had no sign for.",
    note: "An aspirate is the plain consonant with a puff of air after it \u2014 ch is k with a breath, ph is p with a breath, th is t with a breath. None of them is the English sound the spelling suggests: ph is not f, th is not the sound in think, ch is not the sound in church. The h in rh is not pronounced at all.",
    items: [
      { text: "Ath\u0113nae", gloss: "Athens" },
      { text: "the\u0101trum", gloss: "theatre", note: "t with a breath, then the long \u0101 takes the stress." },
      { text: "th\u0113saurus", gloss: "treasure, store" },
      { text: "thermae", gloss: "hot baths" },
      { text: "cithara", gloss: "lyre", note: "Hard c, then the aspirate: KI-tha-ra." },
      { text: "philosophia", gloss: "philosophy", note: "Two aspirated p, neither of them an f." },
      { text: "philosophus", gloss: "philosopher", note: "Five syllables in the noun, four here, and the stress shifts: phi-LO-so-phus." },
      { text: "Philippus", gloss: "Philip" },
      { text: "amphora", gloss: "two-handled jar" },
      { text: "elephantus", gloss: "elephant" },
      { text: "chorus",  gloss: "dance, chorus", note: "k with a breath: KHO-rus, never CH as in church." },
      { text: "schola",  gloss: "school, lecture" },
      { text: "machina", gloss: "machine, device" },
      { text: "pulcher", gloss: "beautiful" },
      { text: "Achill\u0113s", gloss: "Achilles" },
      { text: "bracchium", gloss: "arm" },
      { text: "rh\u0113tor",  gloss: "teacher of rhetoric", note: "The h is silent: just r." },
      { text: "rh\u0113torica", gloss: "rhetoric" },
      { text: "Rhodus",  gloss: "Rhodes" },
      { text: "rhythmus", gloss: "rhythm, measure", note: "Three Greek imports in one word: rh, y and th." },
    ],
  });

  /* ── 12. Corinthus ───────────────────────────────────────────────────────────────── */

  C({
    id: "corinthus", leg: "graecia", name: "Corinthus", modern: "Corinth",
    lon: 22.93, lat: 37.94,
    teaches: "y and z, and the clusters gn and x",
    graded: "sounds",
    lede: "Across the isthmus, and the last of the borrowings. Y and z are not Latin letters at all: Rome added them to the end of the alphabet to spell Greek words, and used them for nothing else.",
    note: "Y is the vowel of French tu or German \u00FC \u2014 lips rounded for u while the tongue says i. Z was a buzzed double consonant, roughly dz. Two home-grown clusters belong here too: gn is not our gn but ng-n, and x is simply k plus s.",
    items: [
      { text: "Corinthus", gloss: "Corinth" },
      { text: "Aegyptus", gloss: "Egypt" },
      { text: "tyrannus", gloss: "absolute ruler" },
      { text: "lyra",     gloss: "lyre" },
      { text: "myrtus",   gloss: "myrtle" },
      { text: "Olympus",  gloss: "Olympus" },
      { text: "syllaba",  gloss: "syllable" },
      { text: "hymnus",   gloss: "hymn" },
      { text: "physica",  gloss: "natural science" },
      { text: "z\u014Dna",     gloss: "belt, zone", note: "A buzzed dz at the front, not our plain z." },
      { text: "gaza",     gloss: "treasure" },
      { text: "Byzantium", gloss: "Byzantium", note: "Both borrowed letters in one name." },
      { text: "zephyrus", gloss: "west wind" },
      { text: "dignus",   gloss: "worthy", note: "DING-nus. The g before n is a velar nasal." },
      { text: "signum",   gloss: "sign, standard" },
      { text: "r\u0113gnum",   gloss: "kingdom" },
      { text: "cogn\u014Dscit", gloss: "he learns, recognises" },
      { text: "l\u016Bx",      gloss: "light", note: "One syllable, ending k-s." },
      { text: "maximus",  gloss: "greatest" },
      { text: "exemplum", gloss: "example, sample" },
    ],
  });
})();

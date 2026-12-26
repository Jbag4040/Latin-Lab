/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Leg IV — the East: longer words.
 *
 * Through Asia to Egypt and back along the African shore. The rule was settled on the Via
 * Appia; this leg puts weight on it. Four and five syllables, where getting the stress
 * wrong is most audible; compounds, where a prefix has collided with a root and left a
 * doubled consonant behind; enclitics, which break the rule in the one way it is broken;
 * and held double consonants, which is where the weight came from in the first place.
 *
 * Ephesus, Antiochia and Alexandria are rhythm lessons and fully graded. Cyrene is both:
 * holding a long consonant is a sound, but what it does to the stress is measurable.
 */
(function () {
  "use strict";
  const C = window.LJ.city;

  /* ── 13. Ephesus ─────────────────────────────────────────────────────────────────── */

  C({
    id: "ephesus", leg: "oriens", name: "Ephesus", modern: "Efes",
    lon: 27.37, lat: 37.95,
    teaches: "Four and five syllables",
    graded: "rhythm",
    lede: "The great city of Asia, where the library of Celsus still stands. Long words are where the stress rule stops being an exercise: in a word of five syllables there are three plausible places to put the accent and only one right one.",
    note: "The method never changes, however long the word. Find the next-to-last syllable. Is it heavy \u2014 long vowel, or closed by a consonant? Then stress it. Light? Then stress the one before. Nothing earlier in the word matters at all.",
    items: [
      { text: "bibliothēca", gloss: "library", note: "Five syllables, and the long ē settles it: bi-bli-o-THĒ-ca." },
      { text: "architectus", gloss: "master builder" },
      { text: "amphitheātrum", gloss: "amphitheatre" },
      { text: "cōnsuētūdō", gloss: "custom, habit" },
      { text: "calamitās", gloss: "disaster", note: "Penult mi is light, so the stress goes back: ca-LA-mi-tās." },
      { text: "dīligentia", gloss: "carefulness" },
      { text: "immortālis", gloss: "undying" },
      { text: "necessārius", gloss: "necessary" },
      { text: "auctōritās", gloss: "authority, influence" },
      { text: "lībertātem", gloss: "freedom — object" },
      { text: "magnitūdō", gloss: "greatness, size" },
      { text: "multitūdō", gloss: "crowd, great number" },
      { text: "sollicitūdō", gloss: "anxiety" },
      { text: "imperātōrēs", gloss: "commanders" },
      { text: "adulēscentia", gloss: "youth" },
      { text: "opportūnitās", gloss: "a favourable moment" },
      { text: "disciplīna", gloss: "training, discipline" },
      { text: "experientia", gloss: "experience" },
      { text: "intellegentia", gloss: "understanding", note: "Six syllables. Count to the penult and stop thinking about the rest." },
      { text: "benevolentia", gloss: "goodwill" },
    ],
  });

  /* ── 14. Antiochia ───────────────────────────────────────────────────────────────── */

  C({
    id: "antiochia", leg: "oriens", name: "Antiochia", modern: "Antakya",
    lon: 36.16, lat: 36.20,
    teaches: "Prefixes, and the consonants they collide with",
    graded: "rhythm",
    lede: "The third city of the empire, where the roads from Asia met the sea. Latin builds verbs by bolting a preposition onto the front, and when the two consonants meet the prefix usually gives way and becomes the one after it.",
    note: "ad + ferō is not adferō but afferō; in + ponō is impōnō; con + ligō is colligō; sub + cēdō is succēdō. The doubled consonant that results is a real doubling \u2014 held, not skated over \u2014 and it closes the syllable before it, which often decides where the stress lands.",
    items: [
      { text: "accipit",  gloss: "he receives", note: "ad + capit. Doubled c, and the root vowel weakens from a to i." },
      { text: "afferō",   gloss: "I bring to", note: "ad + ferō." },
      { text: "offerō",   gloss: "I offer", note: "ob + ferō." },
      { text: "efferō",   gloss: "I carry out" },
      { text: "differō",  gloss: "I scatter, postpone" },
      { text: "colligit", gloss: "he gathers", note: "con + legit." },
      { text: "corrumpit", gloss: "he ruins, corrupts" },
      { text: "impōnit",  gloss: "he places upon", note: "in + pōnit: the n becomes m before p." },
      { text: "imperat",  gloss: "he commands" },
      { text: "cōnficit", gloss: "he completes", note: "con + facit, with the root vowel weakened." },
      { text: "cōnsistit", gloss: "he halts, takes a stand" },
      { text: "attingit", gloss: "he touches, reaches" },
      { text: "appellat", gloss: "he calls, names" },
      { text: "succēdit", gloss: "he follows, succeeds" },
      { text: "suscipit", gloss: "he undertakes" },
      { text: "dēscendit", gloss: "he climbs down" },
      { text: "interficit", gloss: "he kills" },
      { text: "reficit",  gloss: "he repairs" },
      { text: "perficit", gloss: "he finishes" },
      { text: "ēgreditur", gloss: "he goes out" },
    ],
  });

  /* ── 15. Alexandria ──────────────────────────────────────────────────────────────── */

  C({
    id: "alexandria", leg: "oriens", name: "Alexandria", modern: "Alexandria",
    lon: 29.92, lat: 31.20,
    teaches: "Enclitics, and the stress they pull",
    graded: "rhythm",
    lede: "The library city, and the one place the stress rule bends. Three little words \u2014 -que (and), -ne (the question mark), -ve (or) \u2014 are not written separately: they are stuck onto the back of the word before them, and they drag the accent with them.",
    note: "The accent goes onto the last syllable of the host word, whatever that syllable weighs. Arma plus -que is ar-MA-que, though arma on its own is AR-ma. The last six words here only look the same: quoque, neque, atque, itaque, dēnique and undique are single words, not compounds, so they keep the ordinary rule. ITaque against arMAque is the whole lesson.",
    items: [
      { text: "arma=que",  gloss: "and arms", note: "ar-MA-que. On its own it would be AR-ma." },
      { text: "Rōma=que",  gloss: "and Rome" },
      { text: "terra=que", gloss: "and the land" },
      { text: "aqua=que",  gloss: "and water" },
      { text: "dea=que",   gloss: "and the goddess" },
      { text: "fīlia=que", gloss: "and the daughter", note: "Four syllables, and the accent lands on the small one: fī-li-A-que." },
      { text: "virum=que", gloss: "and the man", note: "From the first line of the Aeneid." },
      { text: "populus=que", gloss: "and the people", note: "As in Senātus Populusque Rōmānus \u2014 SPQR." },
      { text: "senātus=que", gloss: "and the senate" },
      { text: "bona=que",  gloss: "and good things" },
      { text: "tū=ne",     gloss: "you? — asking", note: "-ne turns a statement into a question." },
      { text: "vidēs=ne",  gloss: "do you see?" },
      { text: "potes=ne",  gloss: "are you able?" },
      { text: "audīs=ne",  gloss: "do you hear?" },
      { text: "quoque",    gloss: "also", note: "Not a compound: one word, ordinary rule, QUO-que." },
      { text: "neque",     gloss: "and not" },
      { text: "atque",     gloss: "and also" },
      { text: "itaque",    gloss: "and so, therefore", note: "I-ta-que, stressed on the first. Compare ar-MA-que." },
      { text: "dēnique",   gloss: "finally" },
      { text: "undique",   gloss: "from all sides" },
    ],
  });

  /* ── 16. Cyrene ──────────────────────────────────────────────────────────────────── */

  C({
    id: "cyrene", leg: "oriens", name: "Cyrene", modern: "Shahhat",
    lon: 21.86, lat: 32.82,
    teaches: "Double consonants, held",
    graded: "both",
    lede: "The Greek city on the African shore, and the last stop before the long coast west. A doubled consonant in Latin is held about twice as long as a single one \u2014 it is a real difference in duration, the way a long vowel is, and English speakers skate over it.",
    note: "It is not only a matter of sound. A doubled consonant closes the syllable in front of it, which makes that syllable heavy, which can move the stress. The last two words show it: puella and aquila are both three syllables, and they are stressed differently for no other reason than the doubled l.",
    items: [
      { text: "bellum",  gloss: "war", note: "Hold the l: bel-lum, not belum." },
      { text: "flamma",  gloss: "flame" },
      { text: "gemma",   gloss: "jewel, bud" },
      { text: "summus",  gloss: "highest" },
      { text: "puppis",  gloss: "stern of a ship" },
      { text: "currit",  gloss: "he runs" },
      { text: "ossa",    gloss: "bones" },
      { text: "nummus",  gloss: "coin" },
      { text: "villa",   gloss: "country house" },
      { text: "cella",   gloss: "storeroom, shrine" },
      { text: "mollis",  gloss: "soft" },
      { text: "ferrum",  gloss: "iron" },
      { text: "gutta",   gloss: "drop" },
      { text: "vacca",   gloss: "cow" },
      { text: "collum",  gloss: "neck" },
      { text: "littera", gloss: "letter of the alphabet", note: "Held t, and the stress still on the first: LIT-te-ra." },
      { text: "callidus", gloss: "clever, cunning" },
      { text: "committit", gloss: "he entrusts, commits", note: "Two doublings in one word, both held." },
      { text: "puella",  gloss: "girl", pair: "aquila", note: "The doubled l makes the penult heavy, so it takes the stress: pu-EL-la." },
      { text: "aquila",  gloss: "eagle", pair: "puella", note: "No doubling, so the penult stays light and the stress moves back: A-qui-la." },
    ],
  });
})();

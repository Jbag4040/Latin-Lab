/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Drills for the speaking trainer (#/speak).
 *
 * Everything here is macronised, because js/phon.js cannot place the stress without knowing
 * vowel length, and the whole point of the trainer is to say the right syllable loudest. The
 * reading passages are unmacronised Perseus text, so they are not offered here yet.
 *
 * The order is deliberate: quantity first, because the length of a vowel is the thing English
 * speakers drop and the thing the stress rule depends on; then the consonants Classical
 * pronunciation handles differently from the church Latin most people have heard; then
 * phrases, sentences and the paradigm chants the verb cheat sheet recommends saying aloud.
 */
(function () {
  "use strict";

  const SETS = [
    {
      id: "quantity",
      name: "Vowel quantity",
      lede: "Minimal pairs: the same letters, a different length, a different word. Hold the long vowel about twice as long \u2014 it is a duration, not a change of quality.",
      items: [
        { text: "malus", gloss: "bad", pair: "m\u0101lus" },
        { text: "m\u0101lus", gloss: "apple tree, mast", pair: "malus" },
        { text: "liber", gloss: "book", pair: "l\u012Bber" },
        { text: "l\u012Bber", gloss: "free", pair: "liber" },
        { text: "levis", gloss: "light in weight", pair: "l\u0113vis" },
        { text: "l\u0113vis", gloss: "smooth", pair: "levis" },
        { text: "os", gloss: "bone", pair: "\u014Ds" },
        { text: "\u014Ds", gloss: "mouth, face", pair: "os" },
        { text: "venit", gloss: "he comes", pair: "v\u0113nit" },
        { text: "v\u0113nit", gloss: "he came", pair: "venit" },
        { text: "populus", gloss: "people", pair: "p\u014Dpulus" },
        { text: "p\u014Dpulus", gloss: "poplar tree", pair: "populus" },
        { text: "rosa", gloss: "a rose \u2014 nominative", pair: "ros\u0101" },
        { text: "ros\u0101", gloss: "by a rose \u2014 ablative", pair: "rosa" },
        { text: "puella", gloss: "a girl \u2014 nominative", pair: "puell\u0101" },
        { text: "puell\u0101", gloss: "by a girl \u2014 ablative", pair: "puella" },
      ],
    },
    {
      id: "sounds",
      name: "Classical consonants",
      lede: "The sounds that separate restored Classical pronunciation from the church Latin most people have heard: c and g always hard, v as English w, s never buzzing.",
      items: [
        { text: "Caesar", gloss: "Caesar", note: "Hard c and the diphthong ae: KAI-sar, not SEE-zar." },
        { text: "Cicer\u014D", gloss: "Cicero", note: "Both c hard: KIK-e-ro." },
        { text: "c\u012Bvis", gloss: "citizen", note: "KEE-wis." },
        { text: "v\u0113n\u012B, v\u012Bd\u012B, v\u012Bc\u012B", gloss: "I came, I saw, I conquered", note: "Three v as w, three long i." },
        { text: "magnus", gloss: "great", note: "The g before n is a velar nasal: MANG-nus." },
        { text: "quis", gloss: "who?", note: "qu is one sound, a k with lip rounding." },
        { text: "iam", gloss: "now, already", note: "Initial i before a vowel is a consonant: YAM." },
        { text: "maior", gloss: "greater", note: "The i between vowels is also /j/: MY-yor." },
        { text: "r\u0113x", gloss: "king", note: "x is /ks/, and the syllable is closed: REKS." },
        { text: "philosophia", gloss: "philosophy", note: "Greek ph is an aspirated p, not an f." },
        { text: "rosa, rosae", gloss: "a rose, of a rose", note: "s is always voiceless \u2014 never a z sound." },
        { text: "aqua", gloss: "water", note: "A-kwa, two syllables." },
      ],
    },
    {
      id: "phrases",
      name: "Everyday phrases",
      lede: "Short enough to get right, long enough to need a rhythm.",
      items: [
        { text: "salv\u0113", gloss: "hello" },
        { text: "salv\u0113, am\u012Bce", gloss: "hello, friend" },
        { text: "quid agis?", gloss: "how are you?" },
        { text: "gr\u0101ti\u0101s tibi ag\u014D", gloss: "thank you" },
        { text: "fest\u012Bn\u0101 lent\u0113", gloss: "make haste slowly" },
        { text: "carpe diem", gloss: "seize the day" },
        { text: "c\u014Dgit\u014D ergo sum", gloss: "I think, therefore I am" },
        { text: "ad astra per aspera", gloss: "to the stars through hardships" },
        { text: "n\u014Dl\u012B m\u0113 tangere", gloss: "do not touch me" },
        { text: "quid n\u014Dminis tibi est?", gloss: "what is your name?" },
      ],
    },
    {
      id: "sentences",
      name: "Lines worth knowing",
      lede: "Longer stretches, where the stresses have to fall into a pattern rather than land one at a time.",
      items: [
        { text: "arma virumque can\u014D", gloss: "I sing of arms and the man", note: "Virgil, Aeneid 1.1." },
        { text: "Gallia est omnis d\u012Bv\u012Bsa in part\u0113s tr\u0113s", gloss: "All Gaul is divided into three parts", note: "Caesar, Gallic War 1.1." },
        { text: "al\u0113a iacta est", gloss: "the die is cast", note: "Attributed to Caesar at the Rubicon." },
        { text: "qu\u014D \u016Bsque tandem ab\u016Bt\u0113re patienti\u0101 nostr\u0101", gloss: "How long will you go on abusing our patience?", note: "Cicero, In Catilinam 1.1." },
        { text: "At ego tibi serm\u014Dne ist\u014D M\u012Bl\u0113si\u014D vari\u0101s f\u0101bul\u0101s c\u014Dnseram", gloss: "But I would string together various tales for you in that Milesian style", note: "Apuleius, Metamorphoses 1.1 \u2014 the opening of the book this lab reads." },
      ],
    },
    {
      id: "paradigms",
      name: "Paradigm chants",
      lede: "Endings are a rhythm before they are a rule. Say these until they have a tune \u2014 the tune is what surfaces when you need the ending in a hurry.",
      items: [
        { text: "am\u014D am\u0101s amat am\u0101mus am\u0101tis amant", gloss: "love \u2014 present active" },
        { text: "sum es est sumus estis sunt", gloss: "be \u2014 present" },
        { text: "am\u0101bam am\u0101b\u0101s am\u0101bat", gloss: "I was loving \u2014 imperfect" },
        { text: "puella puellae puellae puellam puell\u0101", gloss: "girl \u2014 first declension singular" },
        { text: "r\u0113x r\u0113gis r\u0113g\u012B r\u0113gem r\u0113ge", gloss: "king \u2014 third declension singular" },
        { text: "bonus bona bonum", gloss: "good \u2014 three genders" },
      ],
    },
  ];

  window.SPEAK_SETS = SETS;
})();

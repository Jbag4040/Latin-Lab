/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Leg V — Africa and Hispania: words joined.
 *
 * West along the African shore and across to Spain. Up to now every item has been a single
 * word, and single words are the easy case: the lab can mark the syllables and the stress
 * and say something definite about both. From here the items are phrases and sentences,
 * where only the syllable count is gradeable — in a phrase, which word a speaker leans on
 * is emphasis rather than error, so the lab says so instead of inventing a verdict.
 *
 * Madauros is the hinge. Elision is the one thing about connected Latin that changes what
 * the lab counts: a final vowel disappears before a following vowel, and the line is a
 * syllable shorter than the spelling suggests. Items that elide are marked with "_" in
 * the source; see js/phon.js.
 */
(function () {
  "use strict";
  const C = window.LJ.city;

  /* ── 17. Carthago ────────────────────────────────────────────────────────────────── */

  C({
    id: "carthago", leg: "africa", name: "Carthago", modern: "Tunis",
    lon: 10.32, lat: 36.85,
    teaches: "Two and three words together",
    graded: "rhythm",
    lede: "Rome\u2019s old enemy, rebuilt as a Roman city and the second in the western empire. The first phrases: short enough to get right, long enough to need a shape rather than a series of separate efforts.",
    note: "From here the lab marks the syllable count and leaves the stress to you. Each word keeps its own accent \u2014 that does not change in company \u2014 but which word you lean on hardest is a matter of what you mean, and no machine should mark that wrong. Say these as one movement, not as two words with a gap.",
    items: [
      { text: "bonus vir",      gloss: "a good man" },
      { text: "magnus r\u0113x",     gloss: "a great king" },
      { text: "pr\u012Bma l\u016Bx",      gloss: "first light, dawn" },
      { text: "nox longa",      gloss: "a long night" },
      { text: "ars longa",      gloss: "art is long" },
      { text: "v\u012Bta brevis",    gloss: "life is short" },
      { text: "pater meus",     gloss: "my father" },
      { text: "f\u012Blia mea",      gloss: "my daughter" },
      { text: "magna terra",    gloss: "a great land" },
      { text: "longa via",      gloss: "a long road" },
      { text: "bellum longum",  gloss: "a long war" },
      { text: "domina nostra",  gloss: "our mistress" },
      { text: "in for\u014D",        gloss: "in the forum" },
      { text: "ad urbem",       gloss: "towards the city", note: "No elision here: ad ends in a consonant." },
      { text: "per viam",       gloss: "along the road" },
      { text: "post bellum",    gloss: "after the war" },
      { text: "ante port\u0101s",    gloss: "before the gates" },
      { text: "sub arbore",     gloss: "under a tree" },
      { text: "sine tim\u014Dre",    gloss: "without fear" },
      { text: "magna cum laude", gloss: "with great praise" },
    ],
  });

  /* ── 18. Madauros ────────────────────────────────────────────────────────────────── */

  C({
    id: "madauros", leg: "africa", name: "Madauros", modern: "M\u2019Daourouch",
    lon: 7.87, lat: 36.07,
    teaches: "Elision",
    graded: "rhythm",
    lede: "Inland to the town where Apuleius was born \u2014 the author of the book this lab reads page by page. Here is the rule that makes written Latin and spoken Latin different lengths: a word ending in a vowel, or in a vowel plus m, loses that ending before a word beginning with a vowel or h.",
    note: "Multum ille is said mult\u2019 ille, three syllables and not four. The h does not block it, because h was barely a sound. Each phrase below is shown as it is written, with the join underlined; underneath is how many syllables it actually has. Count them as you say it.",
    items: [
      { text: "multum_ille",   gloss: "much, that man", note: "Virgil\u2019s second line. Written four syllables, said in three." },
      { text: "atque_ego",     gloss: "and I" },
      { text: "monstrum_horrendum", gloss: "a dreadful monster", note: "The h gives way as readily as a vowel." },
      { text: "magna_est",     gloss: "she is great" },
      { text: "v\u012Bta_est",      gloss: "it is life" },
      { text: "causa_erat",    gloss: "it was the reason" },
      { text: "R\u014Dma_ant\u012Bqua",  gloss: "ancient Rome" },
      { text: "forum_est",     gloss: "it is the forum" },
      { text: "templum_altum", gloss: "a high temple" },
      { text: "bellum_est",    gloss: "it is war" },
      { text: "s\u014Dla_erat",     gloss: "she was alone" },
      { text: "d\u012Bcere_aude\u014D",  gloss: "I dare to speak" },
      { text: "t\u0113_am\u014D",        gloss: "I love you", note: "Two syllables in all: t\u2019 am\u014D." },
      { text: "quae_est",      gloss: "who is she", note: "Both words collapse into one syllable." },
      { text: "ille_hom\u014D",     gloss: "that man" },
      { text: "aqua_alta",     gloss: "deep water" },
      { text: "bona_h\u014Dra",     gloss: "a good hour" },
      { text: "ante_ocul\u014Ds",   gloss: "before the eyes" },
      { text: "saepe_aud\u012Bv\u012B",  gloss: "I have often heard" },
      { text: "n\u016Blla_est",     gloss: "there is none" },
    ],
  });

  /* ── 19. Gades ───────────────────────────────────────────────────────────────────── */

  C({
    id: "gades", leg: "africa", name: "Gades", modern: "C\u00E1diz",
    lon: -6.29, lat: 36.53,
    teaches: "A whole sentence, in breath groups",
    graded: "rhythm",
    lede: "The far west, beyond the pillars of Hercules, where the Romans thought the world ran out. Whole sentences now \u2014 and a sentence is not said in one breath but in groups, with the sense deciding where the breaks fall.",
    note: "Say each of these straight through once, then again with a small pause where the sense turns. Several have elisions in them; the lab counts what you should actually have said, so if your number comes out one too many, look for the join.",
    items: [
      { text: "v\u0113n\u012B v\u012Bd\u012B v\u012Bc\u012B", gloss: "I came, I saw, I conquered", note: "Three groups of two, and Caesar meant them to sound identical." },
      { text: "carpe diem",       gloss: "seize the day" },
      { text: "dum sp\u012Br\u014D sp\u0113r\u014D",  gloss: "while I breathe, I hope" },
      { text: "fest\u012Bn\u0101 lent\u0113",     gloss: "make haste slowly" },
      { text: "tempus fugit",     gloss: "time flees" },
      { text: "ad astra per aspera", gloss: "to the stars through hardships" },
      { text: "s\u012B v\u012Bs p\u0101cem par\u0101 bellum", gloss: "if you want peace, prepare for war" },
      { text: "n\u014Dn omnia possumus omn\u0113s", gloss: "we cannot all do everything" },
      { text: "gutta cavat lapidem", gloss: "the drop hollows the stone" },
      { text: "labor omnia vincit", gloss: "work conquers all" },
      { text: "v\u012Bta brevis ars longa", gloss: "life is short, art is long" },
      { text: "n\u014Dn d\u016Bcor d\u016Bc\u014D",     gloss: "I am not led, I lead" },
      { text: "audent\u0113s fort\u016Bna iuvat", gloss: "fortune favours the bold", note: "No elision before iuvat: that i is a consonant." },
      { text: "in v\u012Bn\u014D v\u0113rit\u0101s",    gloss: "in wine, truth" },
      { text: "alea iacta_est",   gloss: "the die is cast", note: "One elision at the end, so it is a syllable shorter than it looks." },
      { text: "c\u014Dgit\u014D_erg\u014D sum",    gloss: "I think, therefore I am" },
      { text: "err\u0101re_h\u016Bm\u0101num_est", gloss: "to err is human", note: "Two elisions in four words." },
      { text: "n\u014Dsce t\u0113_ipsum",     gloss: "know yourself" },
      { text: "panem_et circ\u0113ns\u0113s", gloss: "bread and circuses" },
      { text: "dulce_et dec\u014Drum_est", gloss: "it is sweet and fitting" },
    ],
  });

  /* ── 20. Corduba ─────────────────────────────────────────────────────────────────── */

  C({
    id: "corduba", leg: "africa", name: "Corduba", modern: "C\u00F3rdoba",
    lon: -4.78, lat: 37.89,
    teaches: "Seneca aloud",
    graded: "rhythm",
    lede: "Up the Baetis to the town that produced the elder Seneca, the younger Seneca and Lucan. Seneca wrote to be said: short clauses, a turn at the end, nothing you cannot get through in one breath. Reading him aloud is the point of the exercise, not a side effect of it.",
    note: "These are his own sentences, and they are built in pieces. Find the piece before you find the words: Seneca writes a short clause, a pause, and then the clause that overturns it. The last few here are ordinary Latin sayings, for contrast.",
    items: [
      { text: "d\u012Bsce gaud\u0113re",  gloss: "learn to be glad", note: "Seneca, Letters 23." },
      { text: "v\u012Bvere m\u012Blit\u0101re_est", gloss: "to live is to be a soldier", note: "Letters 96." },
      { text: "homin\u0113s dum docent discunt", gloss: "men learn while they teach", note: "Letters 7." },
      { text: "dum differtur v\u012Bta tr\u0101nscurrit", gloss: "while it is put off, life runs past", note: "Letters 1." },
      { text: "\u014Dtium sine litter\u012Bs mors est", gloss: "leisure without books is death", note: "Letters 82. No elision: mors ends in a consonant." },
      { text: "n\u014Dn v\u012Btae sed scholae discimus", gloss: "we learn not for life but for school", note: "Letters 106 \u2014 written as a complaint." },
      { text: "t\u014Dta v\u012Bta discendum_est mor\u012B", gloss: "all one\u2019s life one must learn to die", note: "On the Shortness of Life 7." },
      { text: "n\u0113m\u014D l\u012Bber est qu\u012B corpor\u012B servit", gloss: "no one is free who is a slave to his body", note: "Letters 92." },
      { text: "longum_iter est per praecepta", gloss: "the way by rules is long", note: "Letters 6." },
      { text: "breve_et effic\u0101x per exempla", gloss: "short and effective by examples", note: "Letters 6, the other half." },
      { text: "omnia_ali\u0113na sunt", gloss: "everything is someone else\u2019s", note: "Letters 1." },
      { text: "tempus tantum nostrum_est", gloss: "time alone is ours", note: "Letters 1, and the turn it leads to." },
      { text: "n\u014Dn est ad astra mollis \u0113 terr\u012Bs via", gloss: "there is no soft road from earth to the stars", note: "Hercules Furens \u2014 and no elision anywhere in it." },
      { text: "magna_est v\u0113rit\u0101s",  gloss: "truth is great" },
      { text: "d\u012Bvide_et imper\u0101", gloss: "divide and rule" },
      { text: "aquila n\u014Dn capit musc\u0101s", gloss: "an eagle does not catch flies" },
      { text: "verba volant scr\u012Bpta manent", gloss: "words fly away, writings remain" },
      { text: "pr\u012Bmum n\u014Dn noc\u0113re", gloss: "first, do no harm" },
      { text: "n\u0101t\u016Bram_expell\u0101s furc\u0101 tamen \u016Bsque recurret", gloss: "drive nature out with a pitchfork, and back she comes", note: "Horace, not Seneca \u2014 the longest line on the journey so far." },
      { text: "omnia m\u016Btantur n\u014Ds et m\u016Bt\u0101mur", gloss: "all things change, and we change with them" },
    ],
  });
})();

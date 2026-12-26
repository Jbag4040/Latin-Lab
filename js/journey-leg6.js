/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Leg VI — the return: verse, and home.
 *
 * Over the Alps and down through Cisalpine Gaul to Rome, by way of the poets. Three of
 * these cities are chosen for who was born in them: Catullus at Verona, Virgil at Mantua,
 * Cicero at Arpinum.
 *
 * Verse is where everything in the journey comes together. It is not built from stress at
 * all but from quantity — the long and short syllables that Leg I spent four cities
 * teaching — and it will not come out right unless the elisions of Leg V are made too.
 * Cities with a `metre` show the weight of every syllable above the text; the lab works it
 * out from the macrons, the same way it works out the stress.
 *
 * Grading stays honest: these are multi-word items, so the lab marks the syllable count
 * and leaves the rest alone. For a hexameter that is a real test, because the count only
 * comes right if the elisions were made.
 */
(function () {
  "use strict";
  const C = window.LJ.city;

  /* ── 21. Verona ──────────────────────────────────────────────────────────────────── */

  C({
    id: "verona", leg: "reditus", name: "Verona", modern: "Verona",
    lon: 10.99, lat: 45.44,
    teaches: "Catullus: the hendecasyllable",
    graded: "rhythm", metre: "hendecasyllable", syllables: 11,
    lede: "Down out of the Alps to Catullus\u2019 home town. His favourite line is the hendecasyllable \u2014 eleven syllables, every one of them counted, which makes it the best possible test of whether you are eliding properly.",
    note: "Every line here has exactly eleven syllables. If the lab counts twelve, you have missed an elision; if it counts ten, you have run two syllables together that should have stayed apart. The marks above the text show the weight of each syllable: \u2014 for heavy, \u222A for light.",
    items: [
      { text: "v\u012Bv\u0101mus mea Lesbia_atque_am\u0113mus", gloss: "let us live, my Lesbia, and let us love", note: "Catullus 5.1. Two elisions in a row, and without both the line will not fit.", line: true },
      { text: "s\u014Dl\u0113s occidere_et red\u012Bre possunt", gloss: "suns can set and rise again", note: "Catullus 5.4.", line: true },
      { text: "n\u014Db\u012Bs cum semel occidit brevis l\u016Bx", gloss: "when once our brief light has set", note: "Catullus 5.5. No elision at all in this one.", line: true },
      { text: "nox est perpetua_\u016Bna dormienda", gloss: "there is one unending night to be slept", note: "Catullus 5.6.", line: true },
      { text: "d\u0101 m\u012B b\u0101sia m\u012Blle deinde centum", gloss: "give me a thousand kisses, then a hundred", note: "Catullus 5.7.", line: true },
      { text: "dein m\u012Blle_altera dein secunda centum", gloss: "then another thousand, then a second hundred", note: "Catullus 5.8.", line: true },
      { text: "r\u016Bm\u014Dr\u0113s=que senum sev\u0113ri\u014Drum", gloss: "and the mutterings of stern old men", line: true, note: "Catullus 5.2, with an enclitic in the first word." },
      { text: "\u014Dd\u012B_et am\u014D", gloss: "I hate and I love", note: "Catullus 85.1 \u2014 the opening of an elegiac couplet, not a hendecasyllable." },
      { text: "pl\u016Bs qu\u0101m s\u0113_atque su\u014Ds am\u0101vit omn\u0113s", gloss: "whom she loved more than herself and all her own", line: true, note: "Catullus 58.3." },
      { text: "passer d\u0113liciae meae puellae", gloss: "sparrow, my girl\u2019s darling", note: "Catullus 2.1.", line: true },
      { text: "l\u016Bgete_\u014D Vener\u0113s Cup\u012Bdin\u0113sque", gloss: "mourn, you Venuses and Cupids", note: "Catullus 3.1.", line: true },
      { text: "qu\u0101re_id faciam fortasse requ\u012Bris", gloss: "you ask, perhaps, why I do it", note: "Catullus 85.1.", line: true },
      { text: "omn\u0113s \u016Bnius aestim\u0113mus assis", gloss: "let us reckon them all worth a penny", line: true, note: "Catullus 5.3." },
      { text: "v\u012Bv\u0101mus atque_am\u0113mus", gloss: "let us live and let us love" },
      { text: "mea puella", gloss: "my girl" },
      { text: "mille_et altera mille", gloss: "a thousand and another thousand" },
      { text: "brevis l\u016Bx", gloss: "a brief light" },
      { text: "nox perpetua", gloss: "unending night" },
      { text: "\u014Dd\u012B_atque_am\u014D", gloss: "I hate and I love", note: "Two elisions in three words: three syllables in all." },
      { text: "s\u014Dl\u0113s red\u012Bre possunt", gloss: "suns can return" },
    ],
  });

  /* ── 22. Mantua ──────────────────────────────────────────────────────────────────── */

  C({
    id: "mantua", leg: "reditus", name: "Mantua", modern: "Mantua",
    lon: 10.79, lat: 45.16,
    teaches: "Virgil: the dactylic hexameter",
    graded: "rhythm", metre: "hexameter",
    lede: "A short ride west to Virgil\u2019s country. The hexameter is six feet of either a dactyl \u2014 one heavy syllable then two light \u2014 or a spondee, two heavy. All dactyls gives seventeen syllables, all spondees twelve, and a real line is somewhere between.",
    note: "Start with the single words: \u014Dmnia and c\u0101rmina are dactyls on their own, and you can feel the shape in one word before you try it in a line. Then the lines. The weights shown above the text are what the metre is made of \u2014 stress has nothing to do with it.",
    items: [
      { text: "\u014Dmnia",   gloss: "all things", note: "A dactyl in one word: heavy, light, light." },
      { text: "c\u0101rmina",  gloss: "songs" },
      { text: "l\u012Btora",   gloss: "shores" },
      { text: "t\u0113mpora",  gloss: "times" },
      { text: "virt\u016Bs",   gloss: "courage", note: "A spondee: heavy, heavy." },
      { text: "R\u014Dm\u0101",     gloss: "Rome" },
      { text: "mont\u0113s",   gloss: "mountains" },
      { text: "c\u0101str\u012Bs",  gloss: "in camp" },
      { text: "arma virumque can\u014D Tr\u014Diae qu\u012B pr\u012Bmus ab \u014Dr\u012Bs", gloss: "I sing of arms and the man, who first from the shores of Troy", note: "Aeneid 1.1, and not one elision in it.", line: true },
      { text: "T\u012Btyre t\u016B patulae recub\u0101ns sub tegmine f\u0101g\u012B", gloss: "Tityrus, you lying back under the cover of a spreading beech", note: "Eclogues 1.1.", line: true },
      { text: "tantae m\u014Dlis erat R\u014Dm\u0101nam condere gentem", gloss: "so great a labour it was to found the Roman race", note: "Aeneid 1.33.", line: true },
      { text: "omnia vincit Amor et n\u014Ds c\u0113d\u0101mus Am\u014Dr\u012B", gloss: "Love conquers all; let us too yield to Love", note: "Eclogues 10.69.", line: true },
      { text: "sunt lacrimae r\u0113rum_et mentem mort\u0101lia tangunt", gloss: "there are tears for things, and mortal matters touch the heart", note: "Aeneid 1.462.", line: true },
      { text: "flectere s\u012B neque\u014D super\u014Ds Acheronta mov\u0113b\u014D", gloss: "if I cannot bend the gods above, I shall stir up Hell", note: "Aeneid 7.312.", line: true },
      { text: "f\u0113l\u012Bx qu\u012B potuit r\u0113rum cogn\u014Dscere caus\u0101s", gloss: "happy the man who could learn the causes of things", note: "Georgics 2.490.", line: true },
      { text: "forsan et haec \u014Dlim meminisse iuv\u0101bit", gloss: "perhaps one day it will be a joy to remember even this", note: "Aeneid 1.203.", line: true },
      { text: "t\u016B n\u0113 c\u0113de mal\u012Bs sed contr\u0101_audentior \u012Bt\u014D", gloss: "do not yield to troubles, but go against them more boldly", note: "Aeneid 6.95.", line: true },
      { text: "\u012Bnfandum r\u0113g\u012Bna iub\u0113s renov\u0101re dol\u014Drem", gloss: "beyond words, O queen, is the grief you bid me revive", note: "Aeneid 2.3.", line: true },
      { text: "quidquid id est time\u014D Dana\u014Ds et d\u014Dna ferent\u0113s", gloss: "whatever it is, I fear the Greeks even bearing gifts", note: "Aeneid 2.49.", line: true },
      { text: "\u014D fort\u016Bn\u0101t\u014Ds nimium sua s\u012B bona n\u014Drint", gloss: "too fortunate, if only they knew their own blessings", note: "Georgics 2.458.", line: true },
    ],
  });

  /* ── 23. Arpinum ─────────────────────────────────────────────────────────────────── */

  C({
    id: "arpinum", leg: "reditus", name: "Arpinum", modern: "Arpino",
    lon: 13.61, lat: 41.65,
    teaches: "Cicero: the shape of a sentence",
    graded: "rhythm", metre: "prose",
    lede: "South-east of Rome, in the hill town that produced both Marius and Cicero. Cicero built sentences to be spoken: a long run of clauses held in suspense, and then a close. He chose the last few words of a clause for their weight, not their sense \u2014 the ear expects a shape there, and he gave it one.",
    note: "Say these as periods, not as word lists: hold the sense open and let it shut at the end. The marks show the weight of each syllable, which is what Cicero was arranging. The closes he favoured are built of heavy syllables with a light one or two among them, and you can hear the pattern repeat across these endings.",
    items: [
      { text: "qu\u014D_\u016Bsque tandem_ab\u016Bt\u0113re Catil\u012Bna patienti\u0101 nostr\u0101", gloss: "how far, Catiline, will you go on abusing our patience?", note: "Against Catiline 1.1 \u2014 the most famous opening in Latin." },
      { text: "\u014D tempora_\u014D m\u014Dr\u0113s", gloss: "oh, the times! oh, the manners!", note: "Against Catiline 1.2." },
      { text: "c\u012Bvis R\u014Dm\u0101nus sum", gloss: "I am a Roman citizen", note: "Against Verres." },
      { text: "c\u0113dant arma togae", gloss: "let arms yield to the toga", note: "On Duties 1.77." },
      { text: "summum i\u016Bs summa_ini\u016Bria", gloss: "the highest justice is the highest wrong", note: "On Duties 1.33." },
      { text: "silent enim l\u0113g\u0113s inter arma", gloss: "for the laws fall silent among weapons", note: "For Milo 11." },
      { text: "salv\u012Bs l\u0113gibus", gloss: "with the laws intact" },
      { text: "historia magistra v\u012Btae", gloss: "history, the teacher of life", note: "On the Orator 2.36." },
      { text: "n\u014Dn n\u014Db\u012Bs s\u014Dlum n\u0101t\u012B sumus", gloss: "we are not born for ourselves alone", note: "On Duties 1.22." },
      { text: "patria_est commisc\u0113nda", gloss: "the fatherland must be bound together" },
      { text: "qu\u012B sentit amat", gloss: "he who feels, loves" },
      { text: "esse quam vid\u0113r\u012B", gloss: "to be rather than to seem" },
      { text: "v\u012Bvere_est c\u014Dgit\u0101re", gloss: "to live is to think", note: "Tusculan Disputations 5.38." },
      { text: "nesc\u012Bre_autem quid antequam n\u0101tus s\u012Bs acciderit", gloss: "to be ignorant of what happened before you were born", note: "Orator 120, the first half." },
      { text: "id est semper esse puerum", gloss: "that is to be a child for ever", note: "Orator 120, the close \u2014 say it as one falling movement." },
      { text: "\u014Drati\u014D n\u0113 longior fiat", gloss: "so that the speech may not run on too long" },
      { text: "cum dign\u012Bt\u0101te_\u014Dtium", gloss: "peace with honour", note: "For Sestius 98." },
      { text: "s\u012B v\u012Bs m\u0113 fl\u0113re dolendum_est", gloss: "if you want me to weep, you must grieve first", note: "Horace, on the same principle." },
      { text: "n\u016Bllum magnum ingenium sine mixt\u016Br\u0101 d\u0113mentiae", gloss: "no great genius without a touch of madness" },
      { text: "ipse s\u0113 nesciat", gloss: "let him not know himself" },
    ],
  });

  /* ── 24. Roma ────────────────────────────────────────────────────────────────────── */

  C({
    id: "roma-reditus", leg: "reditus", name: "Roma", modern: "the return",
    lon: 12.50, lat: 41.90,
    teaches: "Everything, together",
    graded: "both",
    lede: "Back where the road started, and nothing left to introduce. Every item here comes from a rule learned somewhere along the way, in no particular order and with nothing said about which is which.",
    note: "If one of them catches you out, the city that taught it is on the map. The point of the journey was never the individual words; it was that you can now meet a Latin word you have never seen, look at its macrons, and know how it is said.",
    items: [
      { text: "m\u0101lus",   gloss: "apple tree", note: "Ostia: the long vowel." },
      { text: "aequus",  gloss: "fair", note: "Tibur: the diphthong." },
      { text: "tenebrae", gloss: "darkness", note: "Beneventum: a stop and a liquid run forward." },
      { text: "magister", gloss: "teacher", note: "Capua: the closed penult." },
      { text: "fort\u016Bna", gloss: "fortune", note: "Anxur: the long penult." },
      { text: "Cicer\u014D",  gloss: "Cicero", note: "Brundisium: hard c, twice." },
      { text: "c\u012Bvis",   gloss: "citizen", note: "Dyrrachium: v is w." },
      { text: "philosophus", gloss: "philosopher", note: "Athenae: the aspirates." },
      { text: "Aegyptus", gloss: "Egypt", note: "Corinthus: the borrowed y." },
      { text: "biblioth\u0113ca", gloss: "library", note: "Ephesus: five syllables, one rule." },
      { text: "accipit", gloss: "he receives", note: "Antiochia: ad plus capit." },
      { text: "arma=que", gloss: "and arms", note: "Alexandria: the enclitic pulls the accent." },
      { text: "puella",  gloss: "girl", pair: "aquila", note: "Cyrene: the doubled l makes the penult heavy." },
      { text: "aquila",  gloss: "eagle", pair: "puella" },
      { text: "magna cum laude", gloss: "with great praise", note: "Carthago: three words, one movement." },
      { text: "multum_ille", gloss: "much, that man", note: "Madauros: the elision." },
      { text: "v\u0113n\u012B v\u012Bd\u012B v\u012Bc\u012B", gloss: "I came, I saw, I conquered", note: "Gades: three groups of two." },
      { text: "d\u012Bsce gaud\u0113re", gloss: "learn to be glad", note: "Corduba: Seneca." },
      { text: "\u014Dd\u012B_et am\u014D", gloss: "I hate and I love", note: "Verona: Catullus." },
      { text: "arma virumque can\u014D", gloss: "I sing of arms and the man", note: "Mantua: where the road ends, and the Aeneid begins." },
    ],
  });
})();

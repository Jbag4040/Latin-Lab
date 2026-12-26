/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Noun, adjective and pronoun paradigms for the cheat sheet (#/nouns).
 *
 * Same approach as js/verbs.js: ending sets plus stems, assembled by build(). Declensions are
 * regular enough below the nominative that generating them is safe, and it keeps the noun and
 * adjective tables in step with each other, which matters because an adjective is only a noun
 * ending wearing a different hat. The third declension nominative singular is the exception
 * and is always given explicitly.
 *
 * tests/nountest.js pins every ending set to forms written out by hand.
 */
(function () {
  "use strict";

  const CASES = ["Nominative", "Genitive", "Dative", "Accusative", "Ablative", "Vocative"];

  /* ── ending sets ───────────────────────────────────────────────────────────────────
     Each is twelve slots: six singular cases then six plural. A null means the slot takes
     the bare nominative (the third declension, where the nominative is unpredictable). */

  const END = {
    d1:   ["a", "ae", "ae", "am", "ā", "a",            "ae", "ārum", "īs", "ās", "īs", "ae"],
    d2m:  ["us", "ī", "ō", "um", "ō", "e",             "ī", "ōrum", "īs", "ōs", "īs", "ī"],
    d2r:  [null, "ī", "ō", "um", "ō", null,            "ī", "ōrum", "īs", "ōs", "īs", "ī"],
    d2n:  ["um", "ī", "ō", "um", "ō", "um",            "a", "ōrum", "īs", "a", "īs", "a"],
    d3c:  [null, "is", "ī", "em", "e", null,           "ēs", "um", "ibus", "ēs", "ibus", "ēs"],
    d3n:  [null, "is", "ī", null, "e", null,           "a", "um", "ibus", "a", "ibus", "a"],
    d3i:  [null, "is", "ī", "em", "e", null,           "ēs", "ium", "ibus", "ēs", "ibus", "ēs"],
    d3in: [null, "is", "ī", null, "ī", null,           "ia", "ium", "ibus", "ia", "ibus", "ia"],
    d4m:  ["us", "ūs", "uī", "um", "ū", "us",          "ūs", "uum", "ibus", "ūs", "ibus", "ūs"],
    d4n:  ["ū", "ūs", "ū", "ū", "ū", "ū",              "ua", "uum", "ibus", "ua", "ibus", "ua"],
    d5:   ["ēs", "ēī", "ēī", "em", "ē", "ēs",          "ēs", "ērum", "ēbus", "ēs", "ēbus", "ēs"],
    /* Adjectives of the third declension are i-stems with -ī in the ablative singular. */
    a3mf: ["is", "is", "ī", "em", "ī", "is",           "ēs", "ium", "ibus", "ēs", "ibus", "ēs"],
    a3n:  ["e", "is", "ī", "e", "ī", "e",              "ia", "ium", "ibus", "ia", "ibus", "ia"],
    /* Comparatives decline as third declension consonant stems, not i-stems. */
    cmpMf:["ior", "iōris", "iōrī", "iōrem", "iōre", "ior",  "iōrēs", "iōrum", "iōribus", "iōrēs", "iōribus", "iōrēs"],
    cmpN: ["ius", "iōris", "iōrī", "ius", "iōre", "ius",    "iōra", "iōrum", "iōribus", "iōra", "iōribus", "iōra"],
  };

  /* Sets whose nominative and accusative must match, by the neuter rule. */
  const NEUTER = ["d2n", "d3n", "d3in", "d4n", "a3n", "cmpN"];

  /* Build twelve forms from a stem and an ending set.
   *
   * `nom` is an irregular nominative singular — rēx for rēg-, ingēns for ingent-. Where it is
   * given it overrides the nominative whether or not the set leaves that slot open, because
   * a one-termination adjective has a nominative its own endings cannot predict. The vocative
   * follows the nominative outside the second declension, and in a neuter set so does the
   * accusative singular. */
  function decline(stem, set, nom, nomPl) {
    const neuter = NEUTER.indexOf(set) !== -1;
    return END[set].map((e, i) => {
      if (nom && (i === 0 || i === 5 || (neuter && i === 3))) return nom;
      if (e !== null) return stem + e;
      if (i === 6 && nomPl) return nomPl;
      return nom;
    });
  }

  /* ── nouns ─────────────────────────────────────────────────────────────────────────── */

  const NOUNS = [
    { key: "1", name: "First", gen: "-ae", gender: "feminine",
      head: "puella, puellae", gloss: "girl", stem: "puell", set: "d1",
      note: "Nearly all feminine. The exceptions are jobs held by men: nauta, agricola, poēta, pīrāta, incola." },
    { key: "2m", name: "Second, -us", gen: "-ī", gender: "masculine",
      head: "dominus, dominī", gloss: "master", stem: "domin", set: "d2m",
      note: "The vocative singular is the one place Latin keeps a separate form: domine." },
    { key: "2r", name: "Second, -r", gen: "-ī", gender: "masculine",
      head: "puer, puerī", gloss: "boy", stem: "puer", set: "d2r", nom: "puer",
      note: "Some keep the e (puer, puerī), some drop it (ager, agrī). The genitive tells you which." },
    { key: "2n", name: "Second, neuter", gen: "-ī", gender: "neuter",
      head: "bellum, bellī", gloss: "war", stem: "bell", set: "d2n",
      note: "Neuter: nominative and accusative are the same, and the plural of both ends in -a." },
    { key: "3c", name: "Third, consonant", gen: "-is", gender: "m. / f.",
      head: "rēx, rēgis", gloss: "king", stem: "rēg", set: "d3c", nom: "rēx",
      note: "The nominative is unpredictable; the genitive gives you the stem. Learn both or you have nothing." },
    { key: "3n", name: "Third, neuter", gen: "-is", gender: "neuter",
      head: "corpus, corporis", gloss: "body", stem: "corpor", set: "d3n", nom: "corpus",
      note: "Same endings as the consonant stems, with the neuter rule laid over the top." },
    { key: "3i", name: "Third, i-stem", gen: "-is", gender: "m. / f.",
      head: "cīvis, cīvis", gloss: "citizen", stem: "cīv", set: "d3i", nom: "cīvis",
      note: "Genitive plural -ium is the tell. An i-stem has the same syllable count in nominative and genitive (cīvis, cīvis), or a stem ending in two consonants (urbs, urbis)." },
    { key: "3in", name: "Third, i-stem neuter", gen: "-is", gender: "neuter",
      head: "mare, maris", gloss: "sea", stem: "mar", set: "d3in", nom: "mare",
      note: "Neuters in -e, -al and -ar. Ablative singular -ī, nominative and accusative plural -ia." },
    { key: "4", name: "Fourth", gen: "-ūs", gender: "masculine",
      head: "manus, manūs", gloss: "hand", stem: "man", set: "d4m",
      note: "Mostly masculine, but manus and domus are feminine. Easily mistaken for the second declension until you check the genitive." },
    { key: "4n", name: "Fourth, neuter", gen: "-ūs", gender: "neuter",
      head: "cornū, cornūs", gloss: "horn", stem: "corn", set: "d4n",
      note: "Rare. Nearly everything in the singular is cornū." },
    { key: "5", name: "Fifth", gen: "-eī", gender: "feminine",
      head: "diēs, diēī", gloss: "day", stem: "di", set: "d5",
      note: "Feminine except diēs, which is usually masculine. After a consonant the e shortens: rēs, reī." },
  ];

  /* ── adjectives ────────────────────────────────────────────────────────────────────── */

  const ADJ = [
    { key: "12", name: "First and second", head: "bonus, bona, bonum", gloss: "good",
      m: ["bon", "d2m"], f: ["bon", "d1"], n: ["bon", "d2n"],
      note: "Second declension endings for masculine and neuter, first declension for feminine. Nothing new to learn." },
    { key: "12r", name: "First and second, -er", head: "pulcher, pulchra, pulchrum", gloss: "beautiful",
      m: ["pulchr", "d2r", "pulcher"], f: ["pulchr", "d1"], n: ["pulchr", "d2n"],
      note: "The masculine nominative keeps the -er; everything else works off the stem pulchr-." },
    { key: "3-3", name: "Third, three endings", head: "ācer, ācris, ācre", gloss: "sharp, keen",
      m: ["ācr", "a3mf", "ācer"], f: ["ācr", "a3mf"], n: ["ācr", "a3n"],
      note: "Only the masculine nominative singular differs from the feminine. In practice you learn one extra word." },
    { key: "3-2", name: "Third, two endings", head: "fortis, forte", gloss: "brave, strong",
      m: ["fort", "a3mf"], f: ["fort", "a3mf"], n: ["fort", "a3n"],
      note: "The commonest kind. One form serves masculine and feminine, another the neuter." },
    { key: "3-1", name: "Third, one ending", head: "ingēns, ingentis", gloss: "huge",
      m: ["ingent", "a3mf", "ingēns"], f: ["ingent", "a3mf", "ingēns"], n: ["ingent", "a3n", "ingēns"],
      note: "One nominative for all three genders, so the dictionary gives the genitive to show the stem." },
  ];

  /* ── comparison ────────────────────────────────────────────────────────────────────── */

  const COMPARISON = {
    note: "The comparative means \u2018-er\u2019, \u2018rather \u2014\u2019 or \u2018too \u2014\u2019; the superlative means \u2018-est\u2019, \u2018very \u2014\u2019 or \u2018most \u2014\u2019. Context decides which.",
    regular: [
      ["altus, -a, -um", "altior, altius", "altissimus, -a, -um", "high"],
      ["fortis, forte", "fortior, fortius", "fortissimus, -a, -um", "brave"],
      ["ingēns, ingentis", "ingentior, ingentius", "ingentissimus, -a, -um", "huge"],
    ],
    spelling: [
      ["Adjectives in -er", "superlative in -errimus", "pulcher \u2192 pulcherrimus; ācer \u2192 ācerrimus"],
      ["Six adjectives in -lis", "superlative in -limus", "facilis, difficilis, similis, dissimilis, gracilis, humilis \u2192 facillimus"],
    ],
    irregular: [
      ["bonus", "melior, melius", "optimus", "good"],
      ["malus", "peior, peius", "pessimus", "bad"],
      ["magnus", "maior, maius", "maximus", "great"],
      ["parvus", "minor, minus", "minimus", "small"],
      ["multus", "plūs", "plūrimus", "much, many"],
    ],
    declension: "A comparative declines as a third declension consonant stem: altior, altiōris, altiōrī, altiōrem, altiōre. A superlative declines like bonus.",
  };

  const ADVERBS = {
    note: "An adverb is made from the adjective, and its comparative is simply the neuter singular of the comparative adjective.",
    rows: [
      ["From 1st / 2nd declension", "-ē", "lātus \u2192 lātē"],
      ["From 3rd declension", "-iter", "fortis \u2192 fortiter"],
      ["From stems in -nt", "-nter", "prūdēns \u2192 prūdenter"],
      ["Comparative", "neuter sg. of the comparative", "fortius, lātius"],
      ["Superlative", "-issimē", "fortissimē, lātissimē"],
    ],
    irregular: [
      ["bene", "melius", "optimē", "well"],
      ["male", "peius", "pessimē", "badly"],
      ["magnopere", "magis", "maximē", "greatly"],
      ["parum", "minus", "minimē", "little"],
      ["multum", "plūs", "plūrimum", "much"],
    ],
  };

  /* ── pronouns, written out: they are too irregular to generate ─────────────────────── */

  const PRONOUNS = [
    { key: "ego", head: "ego, tū", gloss: "I, you",
      cols: ["1 sg.", "2 sg.", "1 pl.", "2 pl."],
      rows: [
        ["Nominative", "ego", "tū", "nōs", "vōs"],
        ["Genitive", "meī", "tuī", "nostrum / nostrī", "vestrum / vestrī"],
        ["Dative", "mihi", "tibi", "nōbīs", "vōbīs"],
        ["Accusative", "mē", "tē", "nōs", "vōs"],
        ["Ablative", "mē", "tē", "nōbīs", "vōbīs"],
      ],
      note: "No third person personal pronoun: Latin uses is, ea, id. The genitives nostrum and vestrum are partitive (\u2018of us\u2019), nostrī and vestrī objective." },
    { key: "se", head: "suī", gloss: "himself, herself, itself, themselves",
      cols: ["Singular and plural"],
      rows: [
        ["Nominative", "\u2014"],
        ["Genitive", "suī"],
        ["Dative", "sibi"],
        ["Accusative", "sē (sēsē)"],
        ["Ablative", "sē (sēsē)"],
      ],
      note: "Reflexive: refers back to the subject of its own clause. One set of forms for every gender and number." },
    { key: "is", head: "is, ea, id", gloss: "he, she, it; that",
      cols: ["m. sg.", "f. sg.", "n. sg.", "m. pl.", "f. pl.", "n. pl."],
      rows: [
        ["Nominative", "is", "ea", "id", "eī (iī)", "eae", "ea"],
        ["Genitive", "eius", "eius", "eius", "eōrum", "eārum", "eōrum"],
        ["Dative", "eī", "eī", "eī", "eīs", "eīs", "eīs"],
        ["Accusative", "eum", "eam", "id", "eōs", "eās", "ea"],
        ["Ablative", "eō", "eā", "eō", "eīs", "eīs", "eīs"],
      ],
      note: "The workhorse. Also the ordinary way of saying \u2018his\u2019 or \u2018her\u2019 when the owner is not the subject: eius liber." },
    { key: "hic", head: "hic, haec, hoc", gloss: "this, these",
      cols: ["m. sg.", "f. sg.", "n. sg.", "m. pl.", "f. pl.", "n. pl."],
      rows: [
        ["Nominative", "hic", "haec", "hoc", "hī", "hae", "haec"],
        ["Genitive", "huius", "huius", "huius", "hōrum", "hārum", "hōrum"],
        ["Dative", "huic", "huic", "huic", "hīs", "hīs", "hīs"],
        ["Accusative", "hunc", "hanc", "hoc", "hōs", "hās", "haec"],
        ["Ablative", "hōc", "hāc", "hōc", "hīs", "hīs", "hīs"],
      ],
      note: "Near the speaker: \u2018this one here\u2019. Note haec doing duty in three places." },
    { key: "ille", head: "ille, illa, illud", gloss: "that, those",
      cols: ["m. sg.", "f. sg.", "n. sg.", "m. pl.", "f. pl.", "n. pl."],
      rows: [
        ["Nominative", "ille", "illa", "illud", "illī", "illae", "illa"],
        ["Genitive", "illīus", "illīus", "illīus", "illōrum", "illārum", "illōrum"],
        ["Dative", "illī", "illī", "illī", "illīs", "illīs", "illīs"],
        ["Accusative", "illum", "illam", "illud", "illōs", "illās", "illa"],
        ["Ablative", "illō", "illā", "illō", "illīs", "illīs", "illīs"],
      ],
      note: "Away from the speaker. The -īus genitive and -ī dative are shared by a small group: ūnus, sōlus, tōtus, alius, alter, uter, neuter, nūllus." },
    { key: "qui", head: "quī, quae, quod", gloss: "who, which, that",
      cols: ["m. sg.", "f. sg.", "n. sg.", "m. pl.", "f. pl.", "n. pl."],
      rows: [
        ["Nominative", "quī", "quae", "quod", "quī", "quae", "quae"],
        ["Genitive", "cuius", "cuius", "cuius", "quōrum", "quārum", "quōrum"],
        ["Dative", "cui", "cui", "cui", "quibus", "quibus", "quibus"],
        ["Accusative", "quem", "quam", "quod", "quōs", "quās", "quae"],
        ["Ablative", "quō", "quā", "quō", "quibus", "quibus", "quibus"],
      ],
      note: "The relative. It takes its gender and number from the word it refers back to, and its case from the job it does in its own clause \u2014 the single most useful rule for reading a long sentence." },
  ];

  /* ── what the cases do ─────────────────────────────────────────────────────────────── */

  const USES = [
    { c: "Nominative", uses: [
      ["Subject", "rēx venit", "the king comes"],
      ["Predicate after sum", "rēx est bonus", "the king is good"],
    ] },
    { c: "Genitive", uses: [
      ["Possession", "liber rēgis", "the king's book"],
      ["Partitive, \u2018of\u2019", "pars mīlitum", "part of the soldiers"],
      ["Description", "vir magnae virtūtis", "a man of great courage"],
      ["Objective", "amor patriae", "love of one's country"],
      ["Value, charge", "magnī aestimāre", "to value highly"],
    ] },
    { c: "Dative", uses: [
      ["Indirect object", "librum rēgī dat", "he gives the book to the king"],
      ["Possession, with sum", "est mihi liber", "I have a book"],
      ["With certain verbs", "rēgī crēdit, pāret, nocet", "trusts, obeys, harms the king"],
      ["With certain adjectives", "similis patrī", "like his father"],
      ["Agent, with the gerundive", "mihi faciendum est", "it must be done by me"],
    ] },
    { c: "Accusative", uses: [
      ["Direct object", "rēgem videt", "he sees the king"],
      ["Place to which", "ad urbem it", "he goes to the city"],
      ["Extent of time or space", "trēs hōrās mānsit", "he stayed three hours"],
      ["Subject of indirect statement", "dīcit rēgem venīre", "he says the king is coming"],
    ] },
    { c: "Ablative", uses: [
      ["Means or instrument", "gladiō pugnat", "he fights with a sword"],
      ["Agent, ā / ab + person", "ā rēge interfectus", "killed by the king"],
      ["Manner, cum", "cum cūrā", "with care"],
      ["Separation, source", "urbe cessit", "he withdrew from the city"],
      ["Comparison", "melior frātre", "better than his brother"],
      ["Time when or within", "tertiā hōrā", "at the third hour"],
      ["Place where, in", "in urbe", "in the city"],
      ["Absolute", "urbe captā", "once the city had been taken"],
    ] },
    { c: "Vocative", uses: [
      ["Direct address", "ō rēx", "O king"],
    ] },
    { c: "Locative", uses: [
      ["Towns, small islands, a few nouns", "Rōmae, domī, rūrī, humī", "at Rome, at home, in the country, on the ground"],
    ] },
  ];

  /* ── techniques ────────────────────────────────────────────────────────────────────── */

  const HACKS = [
    {
      id: "genitive",
      title: "The genitive singular is the declension",
      body: "A dictionary gives you two forms because the second one is the one that tells you everything. The nominative is a poor guide and sometimes an outright lie: manus looks second declension and is fourth.",
      rows: [
        ["-ae", "first: puella, puellae"],
        ["-ī", "second: dominus, dominī"],
        ["-is", "third: rēx, rēgis"],
        ["-ūs", "fourth: manus, manūs"],
        ["-eī / -ēī", "fifth: rēs, reī"],
      ],
    },
    {
      id: "abl-vowels",
      title: "Five declensions, five ablative vowels, in order",
      body: "The ablative singular is the bare stem vowel of its declension, and taken in order they spell out the declensions themselves. It is the quickest way to place an isolated ablative.",
      rows: [
        ["-ā", "first: puellā"],
        ["-ō", "second: dominō"],
        ["-e", "third: rēge"],
        ["-ū", "fourth: manū"],
        ["-ē", "fifth: diē"],
      ],
      after: "Third declension i-stems and third declension adjectives take -ī instead: marī, fortī.",
    },
    {
      id: "neuter",
      title: "The neuter rule, once, for three declensions",
      body: "In every neuter noun and adjective in the language, the nominative and accusative are identical, and in the plural both end in -a. That one sentence removes a quarter of the forms you would otherwise memorise.",
      rows: [
        ["bellum", "nom. and acc. sg. bellum; nom. and acc. pl. bella"],
        ["corpus", "nom. and acc. sg. corpus; nom. and acc. pl. corpora"],
        ["mare", "nom. and acc. sg. mare; nom. and acc. pl. maria"],
      ],
    },
    {
      id: "databl",
      title: "Dative and ablative plural are always the same",
      body: "Every declension, no exceptions. And there are only two shapes in the whole language: -īs in the first and second, -ibus everywhere else. A word ending in -īs or -ibus is one of those two cases, and you work out which from the sentence.",
      rows: [
        ["-īs", "puellīs, dominīs, bellīs"],
        ["-ibus", "rēgibus, maribus, manibus"],
        ["-ēbus", "diēbus \u2014 the fifth declension's version of the same ending"],
      ],
    },
    {
      id: "endings-tell",
      title: "Some endings only ever mean one thing",
      body: "A handful of endings are nearly unambiguous, and spotting them lets you place a word before you have identified the noun at all.",
      rows: [
        ["-m", "accusative singular, almost always"],
        ["-rum", "genitive plural"],
        ["-ium / -uum / -um", "genitive plural in the third, fourth and third-consonant"],
        ["-bus", "dative or ablative plural"],
        ["-ārum / -ōrum", "and the gender comes free: feminine, masculine or neuter"],
      ],
    },
    {
      id: "agreement",
      title: "Adjectives agree in three things, and declension is not one",
      body: "An adjective matches its noun in case, number and gender. It does not have to belong to the same declension, and often does not. rēx bonus is a third declension noun with a second declension adjective, and it is perfectly ordinary.",
      rows: [
        ["rēx bonus", "3rd declension noun, 1st/2nd declension adjective"],
        ["puella fortis", "1st declension noun, 3rd declension adjective"],
        ["corpora ingentia", "both neuter plural, different declensions"],
      ],
    },
    {
      id: "relative",
      title: "The relative pronoun splits its loyalties",
      body: "quī takes its gender and number from the word it refers back to, and its case from the job it does inside its own clause. Get this and long sentences come apart cleanly; miss it and they stay a wall.",
      rows: [
        ["rēx quem videō", "quem is masculine singular from rēx, accusative because it is the object of videō"],
        ["puellae quae veniunt", "quae is feminine plural from puellae, nominative because it is the subject of veniunt"],
      ],
    },
    {
      id: "istem",
      title: "How to recognise an i-stem",
      body: "The third declension splits in two, and the difference shows up in four forms. You can spot an i-stem from the dictionary entry before you meet any of them.",
      rows: [
        ["Same syllables", "cīvis, cīvis \u2014 nominative and genitive have the same count"],
        ["Two consonants", "urbs, urbis \u2014 stem ends in a consonant cluster"],
        ["Neuters in -e, -al, -ar", "mare, animal, exemplar"],
        ["The tells", "genitive plural -ium; neuter ablative singular -ī and plural -ia"],
      ],
    },
    {
      id: "gender",
      title: "Gender runs with the declension, mostly",
      body: "Three declensions give gender away for free. The third does not, which is why third declension nouns have to be learned with their gender attached.",
      rows: [
        ["First", "feminine \u2014 except nauta, agricola, poēta, incola"],
        ["Second in -us", "masculine; in -um, neuter"],
        ["Third", "any of the three. Learn it with the word."],
        ["Fourth", "masculine \u2014 except manus and domus"],
        ["Fifth", "feminine \u2014 except diēs"],
      ],
    },
    {
      id: "comparison",
      title: "Two suffixes carry all comparison",
      body: "-ior for the comparative, -issimus for the superlative, onto the stem of the adjective. The comparative declines as a third declension consonant stem, the superlative like bonus. The irregular handful are the same words that go irregular in English.",
      rows: [
        ["altus", "altior, altius \u2014 altissimus"],
        ["bonus", "melior \u2014 optimus (good, better, best)"],
        ["magnus", "maior \u2014 maximus"],
        ["Comparative, no \u2018quam\u2019", "take the ablative: melior frātre, \u2018better than his brother\u2019"],
      ],
    },
    {
      id: "chunks",
      title: "Read the endings before the words",
      body: "In a Latin sentence the endings carry the structure and the words carry the subject matter. On a hard sentence, go through once reading only the endings \u2014 nominative, accusative, ablative, verb \u2014 and sketch the shape. Then fill in the vocabulary. You will guess fewer words wrong, because the grammar has already told you what each one has to be.",
    },
    {
      id: "pairs",
      title: "Learn nouns in their two forms, out loud",
      body: "puella, puellae. rēx, rēgis. corpus, corporis. Never the nominative alone \u2014 it is the one form that does not tell you how the word behaves. Said as a pair they take about as long to learn and carry all the information.",
    },
  ];

  window.NOUNS = { CASES, END, decline, NOUNS, ADJ, COMPARISON, ADVERBS, PRONOUNS, USES, HACKS };
})();

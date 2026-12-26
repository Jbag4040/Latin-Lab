/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Verb paradigms and learning techniques for the cheat sheet (#/verbs).
 *
 * The tables are generated from stems and ending sets rather than typed out, for two reasons:
 * five conjugations across every tense, voice and mood is about five hundred forms, and typed
 * by hand they drift out of agreement with each other. Generated, a correction to an ending
 * set fixes every table at once. tests/verbtest.js asserts a spread of known forms.
 *
 * Macrons are marked here even though the passages are not macronised: a chart that does not
 * distinguish amābō from amabō is not much use for learning, whereas a reading text without
 * them is what the manuscripts give you.
 */
(function () {
  "use strict";

  /* ── ending sets ───────────────────────────────────────────────────────────────────── */

  const E = {
    act:        ["ō", "s", "t", "mus", "tis", "nt"],          // the shape of every active tense
    actM:       ["m", "s", "t", "mus", "tis", "nt"],          // …except where 1sg is -m
    pass:       ["r", "ris", "tur", "mur", "minī", "ntur"],
    perf:       ["ī", "istī", "it", "imus", "istis", "ērunt"],
    plup:       ["eram", "erās", "erat", "erāmus", "erātis", "erant"],
    futp:       ["erō", "eris", "erit", "erimus", "eritis", "erint"],
    perfSubj:   ["erim", "erīs", "erit", "erīmus", "erītis", "erint"],
    plupSubj:   ["issem", "issēs", "isset", "issēmus", "issētis", "issent"],
    impf:       ["bam", "bās", "bat", "bāmus", "bātis", "bant"],
    impfP:      ["bar", "bāris", "bātur", "bāmur", "bāminī", "bantur"],
    futB:       ["bō", "bis", "bit", "bimus", "bitis", "bunt"],
    futBP:      ["bor", "beris", "bitur", "bimur", "biminī", "buntur"],
    futE:       ["am", "ēs", "et", "ēmus", "ētis", "ent"],
    futEP:      ["ar", "ēris", "ētur", "ēmur", "ēminī", "entur"],
    subjE:      ["em", "ēs", "et", "ēmus", "ētis", "ent"],    // 1st conjugation present subj.
    subjEP:     ["er", "ēris", "ētur", "ēmur", "ēminī", "entur"],
    subjA:      ["am", "ās", "at", "āmus", "ātis", "ant"],    // every other conjugation
    subjAP:     ["ar", "āris", "ātur", "āmur", "āminī", "antur"],
    impfSubj:   ["em", "ēs", "et", "ēmus", "ētis", "ent"],    // onto the infinitive less its -e
    impfSubjP:  ["er", "ēris", "ētur", "ēmur", "ēminī", "entur"],
    sumPerf:    ["sum", "es", "est", "sumus", "estis", "sunt"],
    sumPlup:    ["eram", "erās", "erat", "erāmus", "erātis", "erant"],
    sumFutp:    ["erō", "eris", "erit", "erimus", "eritis", "erunt"],
    sumSubj:    ["sim", "sīs", "sit", "sīmus", "sītis", "sint"],
    sumImpfSubj:["essem", "essēs", "esset", "essēmus", "essētis", "essent"],
  };

  const add = (stem, endings) => endings.map((e) => stem + e);

  /* ── the five models ───────────────────────────────────────────────────────────────── */

  const CONJ = [
    {
      key: "1", name: "First", label: "-āre", gloss: "to love",
      pp: ["amō", "amāre", "amāvī", "amātum"],
      presAct:  ["amō", "amās", "amat", "amāmus", "amātis", "amant"],
      presPass: ["amor", "amāris", "amātur", "amāmur", "amāminī", "amantur"],
      impfStem: "amā", futKind: "b", futStem: "amā",
      subjStem: "am", subjKind: "e",
      inf: "amāre", infPass: "amārī",
      perfStem: "amāv", sup: "amāt",
      presPart: "amāns, amantis", gerund: "amand",
      imperative: ["amā", "amāte"],
    },
    {
      key: "2", name: "Second", label: "-ēre", gloss: "to warn",
      pp: ["moneō", "monēre", "monuī", "monitum"],
      presAct:  ["moneō", "monēs", "monet", "monēmus", "monētis", "monent"],
      presPass: ["moneor", "monēris", "monētur", "monēmur", "monēminī", "monentur"],
      impfStem: "monē", futKind: "b", futStem: "monē",
      subjStem: "mone", subjKind: "a",
      inf: "monēre", infPass: "monērī",
      perfStem: "monu", sup: "monit",
      presPart: "monēns, monentis", gerund: "monend",
      imperative: ["monē", "monēte"],
    },
    {
      key: "3", name: "Third", label: "-ere", gloss: "to rule",
      pp: ["regō", "regere", "rēxī", "rēctum"],
      presAct:  ["regō", "regis", "regit", "regimus", "regitis", "regunt"],
      presPass: ["regor", "regeris", "regitur", "regimur", "regiminī", "reguntur"],
      impfStem: "regē", futKind: "e", futStem: "reg",
      subjStem: "reg", subjKind: "a",
      inf: "regere", infPass: "regī",
      perfStem: "rēx", sup: "rēct",
      presPart: "regēns, regentis", gerund: "regend",
      imperative: ["rege", "regite"],
    },
    {
      key: "3io", name: "Third -iō", label: "-ere", gloss: "to take",
      pp: ["capiō", "capere", "cēpī", "captum"],
      presAct:  ["capiō", "capis", "capit", "capimus", "capitis", "capiunt"],
      presPass: ["capior", "caperis", "capitur", "capimur", "capiminī", "capiuntur"],
      impfStem: "capiē", futKind: "e", futStem: "capi",
      subjStem: "capi", subjKind: "a",
      inf: "capere", infPass: "capī",
      perfStem: "cēp", sup: "capt",
      presPart: "capiēns, capientis", gerund: "capiend",
      imperative: ["cape", "capite"],
    },
    {
      key: "4", name: "Fourth", label: "-īre", gloss: "to hear",
      pp: ["audiō", "audīre", "audīvī", "audītum"],
      presAct:  ["audiō", "audīs", "audit", "audīmus", "audītis", "audiunt"],
      presPass: ["audior", "audīris", "audītur", "audīmur", "audīminī", "audiuntur"],
      impfStem: "audiē", futKind: "e", futStem: "audi",
      subjStem: "audi", subjKind: "a",
      inf: "audīre", infPass: "audīrī",
      perfStem: "audīv", sup: "audīt",
      presPart: "audiēns, audientis", gerund: "audiend",
      imperative: ["audī", "audīte"],
    },
  ];

  /* ── building a full paradigm from one model ───────────────────────────────────────── */

  function build(c) {
    const infStem = c.inf.slice(0, -1);                    // amāre → amār, regere → reger
    const ppp = c.sup + "us";                              // amātum → amātus
    const pppPl = c.sup + "ī";                             // …and the plural agrees
    const pppShort = c.sup + "us, -a, -um";
    /* The compound passives are a participle plus sum, and the participle agrees with the
       subject: amātus sum but amātī sumus. Masculine is shown; feminine and neuter take
       -a / -um and -ae / -a. */
    const compound = (aux) => aux.map((x, i) => (i < 3 ? ppp : pppPl) + " " + x);

    return {
      indicative: {
        active: [
          ["Present", c.presAct],
          ["Imperfect", add(c.impfStem, E.impf)],
          ["Future", c.futKind === "b" ? add(c.futStem, E.futB) : add(c.futStem, E.futE)],
          ["Perfect", add(c.perfStem, E.perf)],
          ["Pluperfect", add(c.perfStem, E.plup)],
          ["Future perfect", add(c.perfStem, E.futp)],
        ],
        passive: [
          ["Present", c.presPass],
          ["Imperfect", add(c.impfStem, E.impfP)],
          ["Future", c.futKind === "b" ? add(c.futStem, E.futBP) : add(c.futStem, E.futEP)],
          ["Perfect", compound(E.sumPerf)],
          ["Pluperfect", compound(E.sumPlup)],
          ["Future perfect", compound(E.sumFutp)],
        ],
      },
      subjunctive: {
        active: [
          ["Present", add(c.subjStem, c.subjKind === "e" ? E.subjE : E.subjA)],
          ["Imperfect", add(infStem, E.impfSubj)],
          ["Perfect", add(c.perfStem, E.perfSubj)],
          ["Pluperfect", add(c.perfStem, E.plupSubj)],
        ],
        passive: [
          ["Present", add(c.subjStem, c.subjKind === "e" ? E.subjEP : E.subjAP)],
          ["Imperfect", add(infStem, E.impfSubjP)],
          ["Perfect", compound(E.sumSubj)],
          ["Pluperfect", compound(E.sumImpfSubj)],
        ],
      },
      nonFinite: [
        ["Present infinitive", c.inf, c.infPass],
        ["Perfect infinitive", c.perfStem + "isse", ppp + " esse"],
        ["Future infinitive", c.sup + "ūrus esse", c.sup + "um īrī"],
        ["Present participle", c.presPart, "\u2014"],
        ["Perfect participle", "\u2014", pppShort],
        ["Future participle", c.sup + "ūrus, -a, -um", "\u2014"],
        ["Gerundive", "\u2014", c.gerund + "us, -a, -um"],
        ["Imperative", c.imperative.join(" · "), "\u2014"],
        ["Gerund", c.gerund + "ī, -ō, -um, -ō", "\u2014"],
        ["Supine", c.sup + "um, " + c.sup + "ū", "\u2014"],
      ],
    };
  }

  /* ── irregulars worth knowing cold ─────────────────────────────────────────────────── */

  const IRREGULAR = [
    { v: "sum", gloss: "be", pp: "sum, esse, fuī, futūrus",
      pres: ["sum", "es", "est", "sumus", "estis", "sunt"],
      note: "No passive. The future participle futūrus is the only one it has." },
    { v: "possum", gloss: "be able", pp: "possum, posse, potuī, —",
      pres: ["possum", "potes", "potest", "possumus", "potestis", "possunt"],
      note: "pot- before a vowel, pos- before s. Takes a plain infinitive: possum īre." },
    { v: "eō", gloss: "go", pp: "eō, īre, iī (īvī), itum",
      pres: ["eō", "īs", "it", "īmus", "ītis", "eunt"],
      note: "The stem is i-, which becomes e- before a, o and u. Imperfect ībam, future ībō." },
    { v: "ferō", gloss: "carry, bear", pp: "ferō, ferre, tulī, lātum",
      pres: ["ferō", "fers", "fert", "ferimus", "fertis", "ferunt"],
      note: "Third conjugation with the vowel dropped in places. Three unrelated stems: fer-, tul-, lāt-." },
    { v: "volō", gloss: "want", pp: "volō, velle, voluī, —",
      pres: ["volō", "vīs", "vult", "volumus", "vultis", "volunt"],
      note: "No imperative, no passive. Present subjunctive velim, velīs, velit…" },
    { v: "nōlō", gloss: "not want", pp: "nōlō, nōlle, nōluī, —",
      pres: ["nōlō", "nōn vīs", "nōn vult", "nōlumus", "nōn vultis", "nōlunt"],
      note: "nōlī / nōlīte plus an infinitive is how Latin says \u2018do not\u2019: nōlī tangere." },
    { v: "mālō", gloss: "prefer", pp: "mālō, mālle, māluī, —",
      pres: ["mālō", "māvīs", "māvult", "mālumus", "māvultis", "mālunt"],
      note: "magis + volō, \u2018want more\u2019. Same shape as nōlō." },
    { v: "fīō", gloss: "become, be made", pp: "fīō, fierī, factus sum",
      pres: ["fīō", "fīs", "fit", "fīmus", "fītis", "fīunt"],
      note: "Serves as the passive of faciō. Active endings, passive meaning \u2014 the mirror of a deponent." },
  ];

  /* ── the techniques ────────────────────────────────────────────────────────────────── */

  const HACKS = [
    {
      id: "parts",
      title: "Learn four principal parts, never one",
      body: "Every form in the language comes out of the four parts, and each one unlocks a different block of the verb. Learning amō alone buys you almost nothing; learning all four buys you the whole verb.",
      rows: [
        ["amō", "1st sg. present. Gives the present stem and tells you it is a verb."],
        ["amāre", "The infinitive. Gives the conjugation, the imperative, and the entire imperfect subjunctive."],
        ["amāvī", "Drop the -ī for the perfect stem amāv-. Gives six tenses on its own."],
        ["amātum", "Drop the -um for the supine stem amāt-. Gives every participle, the passive perfect system, the gerund and the supine."],
      ],
    },
    {
      id: "two-stems",
      title: "A verb is two halves that barely speak to each other",
      body: "Present, imperfect and future are built on the present stem. Perfect, pluperfect and future perfect are built on the perfect stem, and they use their own endings. Once you see a perfect stem you can stop looking for the conjugation: amāvī, monuī, rēxī and audīvī all take the same endings from there on.",
      rows: [
        ["Present system", "present stem + tense sign + the ordinary endings"],
        ["Perfect system", "perfect stem + -ī, -istī, -it, -imus, -istis, -ērunt and their relatives"],
      ],
    },
    {
      id: "infinitive-trick",
      title: "The best shortcut in the language",
      body: "The imperfect subjunctive is the present infinitive with personal endings stuck on the end. No stem changes, no exceptions \u2014 it works for the irregular verbs too, which is where most paradigm charts give up.",
      rows: [
        ["amāre + m", "amārem"],
        ["regere + m", "regerem"],
        ["esse + m", "essem"],
        ["ferre + m", "ferrem"],
        ["velle + m", "vellem"],
      ],
      after: "The pluperfect subjunctive does the same thing with the perfect infinitive: amāvisse + m = amāvissem.",
    },
    {
      id: "signs",
      title: "Read the tense sign, not the whole word",
      body: "Latin marks tense in the middle of the word. Train your eye on the infix and you can place a verb before you have finished reading it.",
      rows: [
        ["-bā-", "imperfect: amābam, regēbat"],
        ["-b- + i/u", "future, 1st and 2nd conjugation: amābō, monēbis"],
        ["-ē- (1sg -am)", "future, 3rd and 4th: regam, regēs, audiet"],
        ["-erā-", "pluperfect: amāveram"],
        ["-eri-", "future perfect, or perfect subjunctive: amāverit"],
        ["-rē-", "imperfect subjunctive: amārem, regeret"],
        ["-issē-", "pluperfect subjunctive: amāvisset"],
      ],
    },
    {
      id: "endings",
      title: "Two sets of endings, not twelve",
      body: "Almost every tense in the language uses one of two sets. Learn them as a rhythm, out loud, and the rest is stems.",
      rows: [
        ["Active", "-ō / -m, -s, -t, -mus, -tis, -nt"],
        ["Passive", "-r, -ris, -tur, -mur, -minī, -ntur"],
        ["Perfect active", "-ī, -istī, -it, -imus, -istis, -ērunt \u2014 the one set that goes its own way"],
      ],
    },
    {
      id: "subj-vowel",
      title: "The subjunctive vowel swap",
      body: "In the present subjunctive the first conjugation gives up its -a- and takes -e-; everyone else takes -a-. That single swap is the whole formation rule.",
      rows: [
        ["1st: amat", "amet"],
        ["2nd: monet", "moneat"],
        ["3rd: regit", "regat"],
        ["3rd -iō: capit", "capiat"],
        ["4th: audit", "audiat"],
      ],
    },
    {
      id: "participles",
      title: "Four suffixes, four participles",
      body: "Latin has exactly four participles and each one wears a different suffix. Spotting the suffix gives you the tense and the voice at once.",
      rows: [
        ["-ns, -ntis", "present active \u2014 \u2018loving\u2019"],
        ["-tus / -sus", "perfect passive \u2014 \u2018having been loved\u2019"],
        ["-ūrus", "future active \u2014 \u2018about to love\u2019"],
        ["-ndus", "gerundive \u2014 \u2018needing to be loved\u2019"],
      ],
      after: "Note the two gaps: no present passive participle and no perfect active participle. Deponents quietly fill the second gap, which is much of what makes them useful.",
    },
    {
      id: "deponents",
      title: "Deponents: passive clothes, active meaning",
      body: "A deponent has laid aside its active forms. loquor is passive in every ending and means \u2018I speak\u2019. Treat the form as passive when you parse it and as active when you translate it.",
      rows: [
        ["loquor, loquī, locūtus sum", "speak"],
        ["sequor, sequī, secūtus sum", "follow"],
        ["patior, patī, passus sum", "suffer, allow"],
        ["conor, conārī, conātus sum", "try"],
        ["morior, morī, mortuus sum", "die"],
      ],
      after: "Their perfect participle is active in sense: locūtus = \u2018having spoken\u2019. That is the perfect active participle the rest of the language lacks.",
    },
    {
      id: "frequency",
      title: "Learn the common verbs before the regular ones",
      body: "A small group of verbs carries an enormous share of any real text, and most of them are irregular. Knowing these cold is worth more than a fifth conjugation paradigm you can look up.",
      rows: [
        ["sum, possum", "be, be able"],
        ["dīcō, faciō, ferō", "say, do, bring"],
        ["eō, veniō, mittō", "go, come, send"],
        ["habeō, dō, videō", "have, give, see"],
        ["volō, capiō, agō", "want, take, drive"],
      ],
    },
    {
      id: "hooks",
      title: "Hang new verbs on English you already own",
      body: "English borrowed most of its formal vocabulary from the Latin supine stem, so the fourth principal part is usually the one that looks familiar. Use the derivative as the hook and the Latin as the thing hooked.",
      rows: [
        ["videō, vīsum", "vision, evident, provide"],
        ["dīcō, dictum", "dictate, verdict, edict"],
        ["dūcō, ductum", "conduct, induce, aqueduct"],
        ["ferō, lātum", "transfer, relate, collate"],
        ["capiō, captum", "capture, recipient, accept"],
        ["agō, āctum", "agent, action, exact"],
      ],
    },
    {
      id: "reading",
      title: "Find the verb first",
      body: "Latin usually puts the verb last, and the verb carries the person, number, tense, voice and mood. Read to the end of the clause, settle the verb, and the rest of the words stop being a list and start being a sentence. It is the same move the lab asks of you chunk by chunk.",
      rows: [
        ["1", "Find the main verb and parse it."],
        ["2", "Ask who is doing it \u2014 the ending may already have told you."],
        ["3", "Take the accusative as the object, the ablative as the circumstance."],
        ["4", "Only now go back and read in order."],
      ],
    },
    {
      id: "aloud",
      title: "Say the paradigms out loud",
      body: "Endings are a rhythm before they are a rule. Chanting amō amās amat amāmus amātis amant until it has a tune puts it somewhere a silent reading never reaches, and the tune is what surfaces later when you need the ending in a hurry. Latin was a spoken language and the paradigms scan.",
    },
  ];

  /* ── sequence of tenses ────────────────────────────────────────────────────────────── */

  const SEQUENCE = {
    note: "Which subjunctive a subordinate clause takes depends on the tense of the verb it hangs from.",
    rows: [
      ["Primary", "present, future, future perfect, perfect with \u2018have\u2019",
        "Present subjunctive (same time or later)", "Perfect subjunctive (earlier)"],
      ["Secondary", "imperfect, perfect, pluperfect",
        "Imperfect subjunctive (same time or later)", "Pluperfect subjunctive (earlier)"],
    ],
  };

  const PERSONS = ["ego", "tū", "is / ea", "nōs", "vōs", "eī / eae"];
  const PERSON_LABELS = ["1 sg.", "2 sg.", "3 sg.", "1 pl.", "2 pl.", "3 pl."];

  window.VERBS = { CONJ, build, IRREGULAR, HACKS, SEQUENCE, PERSONS, PERSON_LABELS, E };
})();

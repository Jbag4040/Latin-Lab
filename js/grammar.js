/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/*
 * Latin Lab — grammar tag library.
 * Compact passages tag each chunk of Latin with a key from this table.
 * The tag supplies the category, a parse label and the explanation shown after checking.
 * `trap` (optional) overrides the default message when a known wrong rendering is detected.
 * In messages {m} = what the learner wrote, {e} = what we expected.
 */
(function (g) {
  const G = {};
  const T = (k, cat, label, why, trap) => (G[k] = { cat, label, why, trap });

  /* ── verbs ── */
  T("pres", "verb", "present tense", "Present: happening now, or a general truth (‘he sees’, ‘he is seeing’). The ending gives person and number.");
  T("impf", "verb", "imperfect tense", "Imperfect: ongoing, repeated or background action in the past (‘was doing’, ‘used to do’, ‘would do’).");
  T("fut", "verb", "future tense", "Future: action still to come (‘will do’). Latin marks it in the stem (-b-, -e-, -am) with no helper word.");
  T("pf", "verb", "perfect tense", "Perfect: a completed past action. English uses the simple past (‘came’) or ‘has/have come’. Present or imperfect renderings would be wrong.");
  T("plpf", "verb", "pluperfect tense", "Pluperfect: ‘had done’, an action already finished before another past moment.");
  T("futpf", "verb", "future perfect tense", "Future perfect: ‘will have done’, completed before a future moment. English often uses a plain present (‘if he has…’) in if- and when-clauses.");
  T("pres.p", "verb", "present passive", "Passive: the subject receives the action (‘is seen’). Look for -r, -ris, -tur, -mur, -mini, -ntur.");
  T("impf.p", "verb", "imperfect passive", "Imperfect passive: ‘was being seen’, ‘used to be seen’.");
  T("fut.p", "verb", "future passive", "Future passive: ‘will be seen’.");
  T("pf.p", "verb", "perfect passive", "Perfect passive: participle + sum, ‘has been seen / was seen’. The participle agrees with the subject in gender and number.");
  T("plpf.p", "verb", "pluperfect passive", "Pluperfect passive: ‘had been seen’ (participle + eram).");
  T("dep", "verb", "deponent verb", "Deponents have passive endings but active meaning: translate them actively (‘he follows’, never ‘he is followed’).");
  T("opt", "verb", "wish or exhortation (subjunctive)", "A subjunctive standing alone is a wish (‘may he…’), an exhortation (‘let us…’) or a polite command, not a statement of fact.");
  T("imp", "verb", "imperative", "Imperative: a direct command (‘come!’). Prohibitions use noli + infinitive or ne + subjunctive, never ne + imperative in prose.");
  T("inf", "verb", "infinitive", "Infinitive: ‘to do’. After verbs like posse, velle and debere it completes the verb (‘can do’, ‘wants to do’).");
  T("pa", "verb", "present participle", "Present participle: ‘-ing’, an action simultaneous with the main verb. It agrees with a noun like an adjective.");
  T("pp", "verb", "perfect passive participle", "Perfect passive participle: ‘having been done’ or simply ‘done’. It agrees with a noun and shows a completed, earlier action.");
  T("fp", "verb", "future participle", "Future participle: ‘about to do’, ‘intending to do’.");
  T("be", "verb", "form of esse (to be)", "Esse: ‘is, was, will be’. As a helper it builds perfect passives, and with a dative it expresses possession.");

  /* ── clause constructions ── */
  T("pur", "syntax", "purpose clause", "ut / ne + subjunctive expresses purpose: ‘so that’, ‘in order to’, ‘to’. English does not mirror the subjunctive.");
  T("res", "syntax", "result clause", "ut + subjunctive after tam, ita, tantus, adeo: ‘so… that’. It describes a consequence, not an aim.");
  T("cum", "syntax", "cum clause", "cum + subjunctive: ‘when’, ‘since’ or ‘although’. Context decides the sense; the subjunctive itself is not translated specially.");
  T("conc", "syntax", "concessive clause", "Concessive: licet, quamvis, etsi and quamquam grant a point before overturning it — ‘though’, ‘granted that’, ‘however much’. licet and quamvis take the subjunctive; quamquam takes the indicative.");
  T("caus", "syntax", "causal clause", "Causal: quod, quia and quoniam give a reason — ‘because’, ‘since’. The indicative gives the writer’s own reason; the subjunctive reports someone else’s, or one the writer does not vouch for.");
  T("iq", "syntax", "indirect question", "Indirect question: a question word + subjunctive, translated with an ordinary English verb (‘he asked what I was doing’).");
  T("cond", "syntax", "conditional clause", "si / nisi clauses: mood and tense show how real the condition is (‘if he does’, ‘if he were to’, ‘if he had’).");
  T("fear", "syntax", "fearing clause", "After verbs of fearing, ne = ‘that’ (the feared event) and ut / ne non = ‘that… not’.");
  T("rels", "syntax", "relative clause with subjunctive", "A relative clause in the subjunctive adds purpose, result or characteristic: ‘a man who would…’, ‘to…’.");
  T("ind", "syntax", "indirect statement", "Indirect statement: accusative subject + infinitive, translated ‘that X does / did’. The infinitive’s tense is relative to the main verb.");
  T("abs", "syntax", "ablative absolute", "Ablative absolute: noun + participle, both ablative, grammatically independent. Translate ‘when / after / since / although / with X having been done’.");
  T("ger", "syntax", "gerund", "Gerund: a verbal noun (‘of loving’, ‘for ruling’). It is not a participle and has no nominative.");
  T("gdv", "syntax", "gerundive", "Gerundive: ‘to be done’, ‘ought to be done’. With esse it is the passive periphrastic of obligation (‘must be done’).");
  T("sup", "syntax", "supine", "Supine in -um after a verb of motion expresses purpose (‘went to see’).");
  T("rel", "syntax", "relative pronoun", "Relative pronoun: gender and number come from its antecedent, case from its own clause (‘the man who / whom / whose’).");
  T("crel", "syntax", "connecting relative", "A relative pronoun at the start of a sentence links it to the last one: translate ‘and this / and he’, not ‘who’.");
  T("quest", "syntax", "question word", "Interrogatives (quis, cur, quo, num, nonne, -ne) shape the question: num expects ‘no’, nonne expects ‘yes’.");
  T("cmp", "syntax", "comparative", "Comparative: ‘more…’, ‘rather…’, ‘too…’. ‘Than’ is quam or the ablative of comparison.");
  T("spl", "syntax", "superlative", "Superlative: ‘most…’ or ‘very…’; with quam it means ‘as… as possible’.");
  T("quam", "syntax", "quam", "quam means ‘than’ after a comparative, ‘as’ after tam, ‘how’ in exclamations, ‘as… as possible’ with a superlative.");
  T("cor", "syntax", "correlative pair", "Correlatives work in pairs: tam… quam, non solum… sed etiam, et… et, cum… tum. Translate both halves.");
  T("poet", "syntax", "poetic word order", "Poets scatter related words. Match them by ending (adjective to noun), not by position.");

  /* ── cases ── */
  T("nom", "case", "nominative", "Nominative: the subject of the verb (or the predicate noun after ‘to be’).");
  T("acc", "case", "accusative", "Accusative: the direct object, and the case after prepositions such as ad, in (into), per, ob.");
  T("acc.d", "case", "accusative of direction", "Accusative of the place to which: ‘to’, ‘towards’. For towns and small islands no preposition is used.");
  T("acc.t", "case", "accusative of time or extent", "Accusative of duration or distance: ‘for three days’, ‘for a long way’.");
  T("acc.e", "case", "exclamatory accusative", "Accusative of exclamation: ‘Oh, the times!’");
  T("gen", "case", "genitive", "Genitive: ‘of’, showing possession or a close relation.");
  T("gen.pt", "case", "partitive genitive", "Partitive genitive: the whole from which a part is taken (‘some of the soldiers’, ‘nothing of value’).");
  T("gen.d", "case", "genitive of description", "Genitive of description: ‘a man of great courage’.");
  T("gen.o", "case", "objective genitive", "Objective genitive: the object of a feeling or action (‘fear of death’, ‘love of country’), not the one who feels it.");
  T("dat", "case", "dative", "Dative: indirect object, ‘to / for’.");
  T("dat.po", "case", "dative of possession", "Dative with esse shows possession: mihi est liber = ‘I have a book’ (literally ‘there is a book to me’).");
  T("dat.ag", "case", "dative of agent", "Dative of agent with a gerundive or perfect passive: the one by whom it must be, or has been, done.");
  T("dat.w", "case", "dative with a special verb", "Verbs like credo, noceo, parco, placeo, pareo, persuadeo, faveo and studeo take the dative. English often uses a direct object (‘please him’).");
  T("dat.a", "case", "dative of advantage or purpose", "Dative of advantage, disadvantage or purpose: ‘for the benefit of’, ‘to the harm of’, ‘as’.");
  T("abl", "case", "ablative", "Ablative: separation, means or place. Which sense applies depends on context and on any preposition.");
  T("abl.i", "case", "ablative of means", "Ablative of means or instrument: ‘by’, ‘with’, ‘by means of’, with no preposition.");
  T("abl.ag", "case", "ablative of agent", "a / ab + ablative with a passive verb names the person doing the action (‘by’).");
  T("abl.m", "case", "ablative of manner", "Ablative of manner (often with cum): ‘with courage’, ‘in a loud voice’.");
  T("abl.c", "case", "ablative of cause", "Ablative of cause: ‘because of’, ‘from’, ‘out of’ (fear, joy, grief).");
  T("abl.r", "case", "ablative of respect", "Ablative of respect: ‘in respect of’, ‘in’ (‘they differ in language’), not ‘by’ or ‘with’.");
  T("abl.s", "case", "ablative of separation", "Ablative of separation or origin: ‘from’, ‘away from’, ‘free of’, often with no preposition.");
  T("abl.cmp", "case", "ablative of comparison", "Ablative of comparison: ‘than’ after a comparative (‘braver than he’).");
  T("abl.t", "case", "ablative of time", "Ablative of time when or within which: ‘in winter’, ‘within three days’.");
  T("abl.p", "case", "ablative of place", "Ablative of place where, usually with in: ‘in the city’.");
  T("abl.q", "case", "ablative of description", "Ablative of description: ‘with long hair’, ‘of great courage’.");
  T("abl.d", "case", "ablative of degree of difference", "Ablative of degree of difference: ‘by how much’, ‘much’, ‘a little’, with comparatives.");
  T("abl.u", "case", "ablative object (utor etc.)", "Utor, fruor, fungor, potior, vescor and abutor take the ablative as their object: translate as a normal object (‘use’, ‘enjoy’).");
  T("voc", "case", "vocative", "Vocative: direct address (‘Catiline,’). Second-declension -us nouns end in -e.");
  T("loc", "case", "locative", "Locative: place where, for towns and small islands (Romae ‘at Rome’, Athenis ‘at Athens’), with no preposition.");
  T("app", "case", "apposition", "Apposition: a noun that renames another, in the same case (‘Cicero, the consul’).");
  T("pred", "case", "predicate noun or adjective", "A noun or adjective completing esse or videri, in the same case as the subject (‘he is brave’).");
  T("prep", "case", "preposition phrase", "Prepositions take the accusative or ablative. Watch in and sub: accusative = into / under (motion), ablative = in / under (position).");
  T("adj", "case", "adjective", "Adjectives agree with their noun in case, number and gender. Match the endings to find the noun, even across the line.");

  /* ── vocabulary & small words ── */
  T("n", "vocab", "noun", "Find the nominative singular in the dictionary, then use the ending for case and number.");
  T("lex", "vocab", "vocabulary", "A vocabulary point: look up the dictionary form and choose the meaning that suits the context.");
  T("adv", "vocab", "adverb", "Adverbs do not change their endings or agree with anything; they modify a verb or adjective.");
  T("conj", "vocab", "conjunction or particle", "Connectives (et, sed, nam, igitur, tamen, autem…) set the logic between clauses. Get the relationship right (contrast, cause, result).");
  T("pron", "vocab", "pronoun", "Pronouns stand in for nouns. The ending gives the case, so check whether it is subject, object or possessor.");
  T("dem", "vocab", "demonstrative", "hic = this (near me), iste = that (near you, often scornful), ille = that (far off, or ‘the famous’), is = he / that.");
  T("refl", "vocab", "reflexive", "se and suus refer back to the subject of their clause (‘himself’, ‘his own’), unlike eius (‘his’, of someone else).");
  T("int", "vocab", "intensive pronoun", "ipse = ‘himself, itself, the very’; idem = ‘the same’.");
  T("neg", "vocab", "negation", "Negatives: non, nec / neque, nemo, nihil, numquam, ne. Two negatives can reinforce or cancel.");
  T("enc", "vocab", "enclitic -que / -ve / -ne", "-que means ‘and’ and -ve ‘or’, attached to the word they join; -ne marks a question.");
  T("num", "vocab", "number", "Numbers: unus, duo, tres and the hundreds decline; the others are indeclinable.");
  T("idiom", "vocab", "idiom", "A set phrase with a special sense. Avoid translating it word for word.");

  /* default wrong-form messages by category */
  G._trap = {
    verb: "“{m}” is the wrong form here. This is the {label}: {why1} Aim for something like “{e}”.",
    case: "“{m}” doesn’t fit the case or role here. This is the {label}: {why1} Aim for something like “{e}”.",
    syntax: "“{m}” misses the construction. This is a {label}: {why1} Aim for something like “{e}”.",
    vocab: "“{m}” isn’t the meaning here. This is a {label}: {why1} Aim for something like “{e}”.",
  };

  g.LL = g.LL || { passages: [] };
  g.LL.G = G;
})(typeof window !== "undefined" ? window : globalThis);

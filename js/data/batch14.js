/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Replacements for passages that duplicated Latin already in the library. */
(function () {
  const { S, P, add } = LL;
  add([
    P("cicero-law-and-harvest", 1, "The Highest Law, the Worst Wrong", "Cicero", "De Officiis 1.33; De Oratore 2.65; Brutus 71", "c. 45 BC", "h",
      "Three short lines from Cicero that have outlived their contexts: on law pressed too far, on consequences, and on how nothing arrives finished.",
      [
        S("The highest law is the highest wrong.", [
          ["Summum ius", "highest|greatest|supreme|strictest|extreme|utmost|maximum|letter of & law|right|justice|legality", "nom", "summum ius: the letter of the law pushed to its limit"],
          ["summa iniuria.", "highest|greatest|supreme|worst|extreme|utmost|maximum & wrong|injustice|injury|outrage", "pred"],
        ]),
        S("As you sow, so shall you reap.", [
          ["Ut sementem feceris,", "as|however|in whatever way|the way & sow*|plant*|seed*|plough*|plow* ~~ because|since", "futpf", "feceris: future perfect, ‘you will have made the sowing’"],
          ["ita metes.", "so|thus|in that way|likewise|such & reap*|harvest*|gather*|mow*|cut*", "fut"],
        ]),
        S("For nothing is at once discovered and perfected.", [
          ["Nihil est enim", "nothing|no thing|not anything & for|because|indeed|since", "nom"],
          ["simul", "at once|at the same time|simultaneously|together|both|the same moment|in one go", "adv"],
          ["et inventum", "and|both & discover*|invent*|found|find|hit upon|devis*|thought of", "pp"],
          ["et perfectum.", "and|also & perfect*|finish*|complete*|polish*|brought to completion|fully formed|flawless|mature", "pp"],
        ]),
      ], "Cicero was a lawyer by trade and these lines show it: each one is an argument compressed to the point where it can be carried away whole."),

    P("livy-maharbal-rebuke", 2, "You Know How to Win", "Livy", "Ab Urbe Condita 22.51.4", "c. 27 BC", "h",
      "After Cannae, Hannibal’s cavalry commander Maharbal urges him to march on Rome. Hannibal hesitates, and Maharbal answers him with the most famous rebuke in Roman history.",
      [
        S("You know how to conquer, Hannibal; you do not know how to use a victory.", [
          ["Vincere scis,", "conquer*|win*|be victorious|gain victor*|defeat*|triumph*|overcome* & know*|understand*|can|are able|have the skill", "inf", "scire + infinitive: ‘to know how to’"],
          ["Hannibal,", "hannibal", "voc"],
          ["victoria uti", "victor*|win|triumph|success & use|using|exploit|take advantage|profit|capitali[sz]e|follow up|press|employ|turn to account", "abl.u", "uti takes the ablative: victoria is its object, not ‘by victory’"],
          ["nescis.", "do not know|don't know|know not|cannot|can't|are unable|have no idea|lack the skill|do not understand|don't understand", "pres"],
        ]),
      ], "Hannibal never did march on Rome. Livy adds that the delay of that one day is believed to have saved the city and the empire."),

    P("tacitus-without-anger", 4, "Without Anger and Without Partiality", "Tacitus", "Annales 1.1.3", "c. AD 116", "h",
      "Tacitus states his method at the end of his first chapter. The claim is famous, the sentence is a tangle of infinitives, and the final relative clause quietly explains why he can keep the promise.",
      [
        S("Hence my plan is to hand down a few things about Augustus, and his last days, then the principate of Tiberius and the rest, without anger and without partiality, the grounds for which I keep at a distance.", [
          ["Inde consilium mihi", "hence|from there|so|therefore|accordingly|thereafter|for that reason|from this & plan|purpose|intention|design|decision|resolve|proposal", "dat.po", "consilium mihi (est): dative of possession, ‘I have a plan’"],
          ["pauca de Augusto", "few|a little|some|briefly|short & augustus", "acc"],
          ["et extrema tradere,", "last|final|closing|end|latest|dying & hand down|relate|record|report|tell|pass on|transmit|recount|deliver|set down|give an account", "inf"],
          ["mox Tiberii principatum", "then|next|soon|afterwards|later|presently & tiberius & principate|reign|rule|regime|government|sovereignty|power", "acc"],
          ["et cetera,", "rest|remainder|others|other things|what followed|the sequel|and so on", "acc"],
          ["sine ira et studio,", "without|free of|with no & anger|wrath|rancor|rancour|indignation|resentment|bitterness|malice & partiality|favor|favour|bias|enthusiasm|zeal|passion|partisanship|prejudice|affection", "abl.m", "studium here is partisan enthusiasm, not ‘study’"],
          ["quorum causas", "whose|of which|whereof|for which|their & cause*|reason*|ground*|motive*|occasion*", "rel"],
          ["procul habeo.", "far|at a distance|away|remote|aloof|removed|no reason|none & have|hold|keep|am|stand|put", "pres", "procul habeo: ‘I hold at a distance’, i.e. he has no stake left to be angry about"],
        ]),
      ], "Tacitus means it literally: the men he might have resented are long dead. Whether the history that follows is in fact free of anger is a question readers have been arguing about for nineteen centuries."),

    P("virgil-what-land-not-full", 4, "What Land Is Not Full of Our Suffering?", "Virgil", "Aeneid 1.459–460", "29–19 BC", "f",
      "Aeneas, newly shipwrecked, finds the fall of Troy painted on the walls of a temple in Carthage. He stops, weeps, and asks Achates the question.",
      [
        S("He stopped and, weeping, said: ‘What place now, Achates, what region on earth is not full of our suffering?’", [
          ["Constitit et lacrimans", "stop*|stood|stand*|halt*|paused|checked & weep*|cry*|in tears|tearful|shed* tears", "pf"],
          ["quis iam locus,", "what|which & now|already|at this point|any longer & place|spot|region|land|site|part of the world", "quest"],
          ["inquit, Achate,", "say*|said|ask*|cry*|exclaim* & achates", "voc"],
          ["quae regio in terris", "what|which & region|land|country|part|area|place|quarter|corner & earth|world|lands|globe", "quest"],
          ["nostri non plena laboris?", "our|us|of ours & not|no|isn't & full|filled|crowded|replete|brimming|aware|that does not know & suffering|toil|hardship|trouble|labor|labour|distress|misery|ordeal|sorrow|struggle|plight", "gen.o", "nostri laboris: objective genitive with plena, ‘full of our suffering’"],
        ]),
      ], "The lines that follow are among the most quoted in the poem: sunt lacrimae rerum. Aeneas takes the painting of his own catastrophe as proof that he has reached a place where people can be moved by it."),

    P("cicero-virtue-in-use", 4, "Virtue Lies Wholly in Its Use", "Cicero", "De Re Publica 1.2", "54–51 BC", "h",
      "Cicero’s argument against philosophers who praise virtue and then retire from public life. The concessive clause in the middle is the hard part: he grants the objection before dismissing it.",
      [
        S("Nor indeed is it enough to possess virtue, like some skill, unless you use it — although a skill, even if you never use it, can still be retained as knowledge; virtue lies wholly in its use.", [
          ["Nec vero habere virtutem", "nor|not|neither & indeed|truly|in fact|really|moreover & have|possess|hold|own|keep & virtue|excellence|goodness|worth|merit|character", "inf"],
          ["satis est,", "enough|sufficient|adequate|suffices|all", "pres"],
          ["quasi artem aliquam,", "as if|like|as though|just as|much as & art|skill|craft|technique|discipline|profession & some|a|any", "acc"],
          ["nisi utare,", "unless|if not|except|without & use|using|employ|practice|practise|exercise|apply|exert", "cond", "utare = utaris, present subjunctive of utor"],
          ["etsi ars quidem,", "although|even if|even though|while|granted & art|skill|craft|technique|discipline & indeed|at least|certainly|it is true|admittedly|to be sure", "conj"],
          ["cum ea non utare,", "when|if|though|while & it|that|them & not|never|don't & use|using|employ|practice|practise|exercise|apply", "cum"],
          ["scientia tamen ipsa teneri potest,", "knowledge|understanding|science|theory|learning & still|nevertheless|yet|all the same|however|even so & retain*|held|hold|keep*|possess*|preserv*|maintain*|kept|grasp* & can|able|may|possible", "inf"],
          ["virtus in usu sui", "virtue|excellence|goodness|worth|merit & use|using|practice|practise|exercise|application|employment|exercising|doing|action & its|itself|her|one's", "abl.p"],
          ["tota posita est.", "wholly|entirely|altogether|completely|all|total|utterly|fully|in its entirety|whole & lie*|consist*|placed|rest*|found|situated|set|based|is|resides|depends", "pf.p"],
        ]),
      ], "Cicero wrote this while shut out of politics by the men who would soon destroy the Republic. The argument is partly a defense of his own career, which makes it no less sharp."),

    P("cicero-mind-is-the-man", 4, "Your Mind Is You", "Cicero", "De Re Publica 6.26 (Somnium Scipionis)", "54–51 BC", "h",
      "In the Dream of Scipio, the elder Africanus tells his grandson what he really is. The passage turns on a bare nominative sentence with no verb in sight, and then a scornful relative clause.",
      [
        S("You, then, strive on, and hold this: that you are not mortal, but this body is.", [
          ["Tu vero enitere", "you & indeed|truly|but|now|rather & striv*|exert*|press on|push on|make an effort|labor|labour|struggl*|keep on|persever*|try", "imp", "enitere: imperative of the deponent enitor"],
          ["et sic habeto,", "and|also & so|thus|this|as follows & hold|consider|be sure|know|understand|take it|be assured|regard|reckon|bear in mind|keep in mind", "imp", "habeto: future imperative, ‘hold this’"],
          ["non esse te mortalem,", "not|no & you & mortal|destined to die|perishable|bound to die & are|be|is", "ind", "accusative and infinitive after habeto: ‘that you are not mortal’"],
          ["sed corpus hoc.", "but|rather|instead & body|flesh|frame & this|that|the", "acc"],
        ]),
        S("For you are not the one that this shape of yours declares, but each man’s mind is the man, not that figure which can be pointed at with a finger.", [
          ["Nec enim tu is es", "nor|not|neither & for|indeed|because|you see & you & that|the one|the person|he|it|him|what", "pred"],
          ["quem forma ista declarat,", "whom|which|that|who & shape|form|appearance|figure|body|looks & that|this|your|yours & declare*|show*|reveal*|indicate*|make* plain|point*|present*|mark*|identif*|proclaim*|suggest*|express*", "rel"],
          ["sed mens cuiusque is est quisque,", "but|rather & mind|intellect|spirit|soul|thought & each|every|everyone|a man & is|the man|the person|himself|the self|the individual", "pred", "mens cuiusque is est quisque: literally ‘the mind of each is that each’"],
          ["non ea figura", "not|no|never & that|this|the & figure|shape|form|outline|body|image|appearance", "nom"],
          ["quae digito demonstrari potest.", "which|that|such as & finger & point*|indicate*|show*|demonstrat*|single* out|identif* & can|able|may|possible", "inf", "demonstrari: present passive infinitive after potest"],
        ]),
      ], "The Dream of Scipio survived the loss of the rest of De Re Publica because Macrobius wrote a commentary on it. For a thousand years it was the main channel through which Roman cosmology reached the Middle Ages."),
  ]);
})();

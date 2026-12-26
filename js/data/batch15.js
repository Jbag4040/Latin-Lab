/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
(function () {
  const { S, P, add } = LL;
  /* Unexpurgated. The English is as plain as the Latin, because a softened translation of
     Catullus 16 is a translation of something else. Everybody in these passages is an adult;
     the corpus has poems of which that is not true, and they are left out on purpose. */
  add([
    P("martial-page-and-life", 2, "Dirty Page, Clean Life", "Martial", "Epigrams 1.4.7–8", "AD 86", "f",
      "Martial asks the emperor Domitian, who was also the official censor of morals, to let a joke be a joke. It became the standard defense of every Roman who wrote about sex.",
      [
        S("A censorship can allow harmless fun: my page is naughty, my life is upright.", [
          ["Innocuos censura potest", "harmless|innocent|inoffensive|innocuous & censor*|censure & can|may|able", "poet", "the adjective opens the line and its noun closes it; censura is the office, and here the man who holds it"],
          ["permittere lusus:", "allow*|permit*|tolerat*|let & fun|play|jokes|games|jests|amusement*|frolic*|sport", "acc", "fourth declension; the adjective shows it is accusative plural"],
          ["lasciva est nobis pagina,", "page|verse*|writing|book & naughty|lewd|wanton|playful|licentious|lascivious|dirty|bawdy|smutty|risqué & my|our|me|us|i have|we have", "dat.po", "nobis: poetic plural, one man speaking"],
          ["vita proba.", "life & upright|honest|good|decent|clean|virtuous|honorable|honourable|respectable|proper|chaste|pure", "nom"],
        ]),
      ], "The defense goes back to Catullus 16, and Ovid tried it on Augustus from exile. It did not work for Ovid."),

    P("martial-neither-with-nor-without", 2, "Neither With You nor Without You", "Martial", "Epigrams 12.46", "AD 101", "f",
      "A couplet on the kind of person everyone has loved once. The first line is four adjectives in two contradictory pairs.",
      [
        S("Difficult and easy, delightful and bitter, you are the same person: I can live neither with you nor without you.", [
          ["Difficilis facilis,", "difficult|hard|awkward & easy|easygoing|agreeable", "adj"],
          ["iucundus acerbus", "delightful|pleasant|sweet|charming|lovely|agreeable|nice|enjoyable & bitter|sour|harsh|sharp|nasty", "adj"],
          ["es idem:", "same|at once|together & you|are", "int", "idem: ‘the same man’, where English says ‘at once’"],
          ["nec tecum possum vivere", "live & with you & not|neither|nor|cannot|can't", "inf", "possum serves both halves"],
          ["nec sine te.", "without you", "prep"],
        ]),
      ]),

    P("martial-thais-teeth", 2, "Bought Teeth", "Martial", "Epigrams 5.43", "AD 90", "f",
      "Dentures, and a question answered with a pair of pronouns.",
      [
        S("Thais has black teeth, Laecania snow-white ones.", [
          ["Thais habet nigros,", "thais & has|have|got & black|dark|blackened", "adj", "the noun it agrees with is held back to the end of the line"],
          ["niveos Laecania dentes.", "laecania & white|snow* & teeth|tooth", "acc"],
        ]),
        S("What is the reason? The latter has bought ones, the former her own.", [
          ["Quae ratio est?", "reason|explanation|cause|why|how come|account", "quest", "quae: interrogative adjective, agreeing with ratio"],
          ["Emptos haec habet,", "bought|purchased|paid for & latter|laecania|she|the second|one", "pp", "haec: ‘the latter’, the one just named"],
          ["illa suos.", "former|that one|thais|the first|other & own|hers", "refl", "illa: ‘the former’, further off in the sentence"],
        ]),
      ]),

    P("catullus-32-ipsitilla", 3, "An Invitation to Ipsitilla", "Catullus", "Carmen 32.1–3, 7–8", "c. 55 BC", "f",
      "A note asking a woman to ask him over for the afternoon. It opens like a love letter and ends with a noun Catullus seems to have invented for the occasion.",
      [
        S("Please, my sweet Ipsitilla, my darling, my charmer, tell me to come to you for the siesta.", [
          ["Amabo,", "please|i beg|i pray|be a dear|be a love|i ask you|i'll love you", "idiom", "a colloquial ‘please’: literally ‘I shall love you (if you do)’"],
          ["mea dulcis Ipsithilla,", "sweet*|dear* & ipsit*", "voc", "Perseus and some editors print Ipsithilla; the name is uncertain in the manuscripts"],
          ["meae deliciae, mei lepores,", "darling|delight*|sweetheart|pet|love|pleasure* & charm*|wit*|grace*|delight*", "voc", "both plural in form, addressed to one woman"],
          ["iube ad te veniam", "tell|bid|order|command|invite|ask|let & come|visit", "opt", "iube veniam: subjunctive with no ut, the conversational construction"],
          ["meridiatum.", "siesta|midday|noon|afternoon|nap|lunchtime|rest", "sup", "supine of meridiare, ‘to take a siesta’"],
        ]),
        S("But stay at home, and get ready for us nine fuckings in a row.", [
          ["Sed domi maneas", "home & stay*|remain*|wait*", "opt", "domi: locative; maneas is a polite command"],
          ["paresque nobis", "prepare*|ready|provide*|arrange*|lay on & us|me", "opt", "from parare; -que joins it to maneas"],
          ["novem continuas fututiones.", "nine & fuck*|screw*|shag* & row|continuous|consecutive|non-stop|nonstop|unbroken|straight|succession|end to end|back to back", "acc", "fututio: a noun of action from futuo, as solemnly formed as oratio"],
        ]),
      ], "Part of the joke is morphological. Latin makes grave abstract nouns in -tio (oratio, deliberatio), and Catullus runs the crudest verb he has through the same machine. Futuo is obscene but not abusive: it is the plain word, where the poets usually preferred a metaphor."),

    P("catullus-58-crossroads", 3, "Lesbia at the Crossroads", "Catullus", "Carmen 58", "c. 55 BC", "f",
      "Five lines to a man named Caelius, who may well have been her lover too. The name is said three times before the verb arrives.",
      [
        S("Caelius, our Lesbia, that Lesbia, that Lesbia whom Catullus loved, her alone, more than himself and all his own people,", [
          ["Caeli,", "caelius", "voc", "vocative of Caelius: -ius becomes -i"],
          ["Lesbia nostra, Lesbia illa,", "lesbia & our|my & that|the", "dem", "illa: ‘that famous’, the name everyone knows"],
          ["illa Lesbia, quam Catullus unam", "lesbia & catullus & whom|who|that & alone|only|one|above all|her and no other", "rel", "unam agrees with quam: ‘whom alone’"],
          ["plus quam se atque suos amavit omnes,", "more than & himself|self & loved|love & own|family|friends|kin|dear ones|his", "pf"],
        ]),
        S("now, at the crossroads and in the alleys, jerks off the descendants of great-hearted Remus.", [
          ["nunc in quadriviis et angiportis", "now & crossroad*|corner*|crossing*|junction* & alley*|backstreet*|back street*|lane*|side street*", "prep"],
          ["glubit", "jerk*|peel*|skin*|strip*|toss*|wank*|husk*|shuck*", "pres", "glubere: to strip the bark from a tree, or the skin from an animal"],
          ["magnanimi Remi nepotes.", "remus & descendant*|grandson*|heir*|sons|children|posterity|progeny & great*|noble|high-minded|magnanimous|heroic|big-hearted", "acc", "an epic phrase, dropped into an alley; editors also read magnanimos, with nepotes"],
        ]),
      ], "Glubit is a farmer’s word and appears almost nowhere else in this sense, so what exactly she is doing has been argued over since the Renaissance. The grandeur of the last line is the insult: the sons of Remus, in the back streets, one after another."),

    P("catullus-41-ameana", 3, "Ten Thousand, If You Please", "Catullus", "Carmen 41.1–4", "c. 55 BC", "f",
      "Catullus is quoted a price by the mistress of Mamurra, Caesar’s chief engineer, and makes his views known.",
      [
        S("Ameana, that fucked-out woman, has asked me for a full ten thousand,", [
          ["Ameana puella defututa", "ameana & fucked*|worn out|shagged*|screwed* & woman|girl*|tart|mistress", "pp", "defututus: de- here means ‘through to the end’. Puella is any man’s mistress in Catullus, whatever her age"],
          ["tota milia me decem", "ten thousand|10,000|10000 & me & whole|full|entire|all of|total|complete|cool", "acc", "sesterces, understood; tota: ‘no less than’"],
          ["poposcit,", "asked|demanded|charged|wanted|called for", "pf", "poscere takes two accusatives: the person and the thing"],
        ]),
        S("that woman with the rather ugly nose, girlfriend of the bankrupt from Formiae.", [
          ["ista turpiculo puella naso,", "nose & ugly|unsightly|nasty|unattractive|unfortunate|hideous & that|girl*|woman", "abl.q", "turpiculus: a diminutive of turpis, which makes it worse"],
          ["decoctoris amica Formiani.", "girlfriend|mistress|friend|lover & bankrupt|spendthrift|wastrel|defaulter & formia*", "gen", "decoctor: a man who has ‘boiled down’ his estate"],
        ]),
      ], "The bankrupt is Mamurra. Attacking a man by way of his mistress’s price list was ordinary political invective, and Suetonius says Caesar, who was stung by these poems, accepted an apology and asked Catullus to dinner."),

    P("catullus-16-threat", 4, "Poet and Poem", "Catullus", "Carmen 16.1–6", "c. 55 BC", "f",
      "Two friends have read the kissing poems and concluded that their author is soft. His answer begins with the most notorious line in Latin and turns into a serious claim about literature.",
      [
        S("I will fuck your arse and your mouth, Aurelius you bottom and Furius you pansy, who have supposed me, on the strength of my little verses, because they are a bit tender, to be not quite decent.", [
          ["Pedicabo ego vos et irrumabo,", "fuck*|sodomi*|bugger* & mouth*|face*|throat*|suck* & you|your", "fut", "two verbs Latin keeps apart and English does not: pedicare is anal, irrumare oral, and in both the subject is the one doing it"],
          ["Aureli pathice et cinaede Furi,", "aurelius & furius & bottom|pathic|passive|bugger|pervert|catamite|pansy|sodomite", "voc", "a chiasmus: name, insult, insult, name"],
          ["qui me ex versiculis meis putastis,", "me & verse*|poem*|lines & thought|supposed|judged|reckoned|considered|believed|decided|think", "rel", "putastis: contracted from putavistis"],
          ["quod sunt molliculi, parum pudicum.", "because|since|as|for being & soft*|tender*|delicate|effeminate|sensual|gentle & indecent|immodest|not quite|not very|unchaste|shameless|immoral|lacking in|insufficiently|less than|too little", "caus", "molliculus and versiculus: diminutives, mocking the charge. pudicum agrees with me, with esse understood"],
        ]),
        S("For it is right for the devoted poet himself to be chaste; there is no need for his little verses to be so.", [
          ["Nam castum esse decet", "chaste|pure|decent|clean & right|fitting|proper|ought|should|becom*|befit*|appropriate", "ind", "decet: impersonal, with accusative and infinitive"],
          ["pium poetam ipsum,", "poet & himself|self|in person|own & devoted|dutiful|pious|good|loyal|true|holy|devout", "int", "ipsum: the man, as against the work"],
          ["versiculos nihil necesse est.", "verse*|poem*|lines & no need|not necessary|not at all|unnecessary|needn't|need not|nothing|no necessity", "acc", "nihil as a strong non; castos esse carries over"],
        ]),
      ], "As sexual vocabulary goes this is precise: Roman insults turned on who did what to whom, and a freeborn man was shamed by the passive part, not by the sex of his partner. The threat answers the charge in its own currency. English editions printed the first line in Latin, or left it out, until well into the twentieth century."),

    P("ovid-corinna-noon", 3, "Corinna at Noon", "Ovid", "Amores 1.5.17–18, 23–26", "c. 16 BC", "f",
      "A hot afternoon, the shutters half closed, and a visitor. Ovid lists what he saw and then declines, very pointedly, to go on.",
      [
        S("When she stood before my eyes with her clothing laid aside, there was not a flaw anywhere on her whole body.", [
          ["Ut stetit ante oculos", "when|as & stood & eyes|me", "prep", "ut with the indicative: ‘when’"],
          ["posito velamine nostros,", "cloth*|dress|robe|garment|covering|gown|veil|tunic & aside|off|down|dropped|removed|gone|shed|discarded", "abs", "posito for deposito: the poets like the simple verb. The last word belongs with oculos, across the ablative absolute"],
          ["in toto nusquam corpore", "nowhere|anywhere|not a|no & body & whole|entire|all", "prep"],
          ["menda fuit.", "flaw*|blemish*|fault*|defect*|imperfection* & was|were", "nom"],
        ]),
        S("Why go through every detail? I saw nothing not worth praising, and I pressed her, naked, right against my body.", [
          ["Singula quid referam?", "why|what|should i & detail*|each|every*|single*|one by one|particular*|list|item*", "opt", "referam: deliberative subjunctive"],
          ["Nil non laudabile vidi", "nothing|not anything & prais*|admir*|commend* & saw|seen", "acc", "nil non: ‘nothing not’, so ‘everything’"],
          ["et nudam pressi", "naked|nude|bare & pressed|held|hugged|clasped|squeezed", "pf"],
          ["corpus ad usque meum.", "body|flesh & my|mine|me & against|to|right up|close|all the way", "acc", "ad usque: usque ad, the other way about"],
        ]),
        S("Who doesn’t know the rest? Tired out, we both rested. May my middays often turn out like that!", [
          ["Cetera quis nescit?", "who & rest|what followed|what comes next|what happened & know*", "quest"],
          ["Lassi requievimus ambo.", "tired*|weary|exhausted|spent|worn out & rest*|slept|lay & both|together|we", "pf"],
          ["Proveniant medii sic mihi saepe dies!", "midday*|noon*|middle of the day|afternoon* & often|frequently|many & may|let|i hope|would that|i wish", "opt", "proveniant: a wish, with the dative of advantage"],
        ]),
      ], "Cetera quis nescit is one of the great evasions in literature, and the reason this poem is more erotic than anything in Martial."),

    P("petronius-widow-soldier", 4, "The Widow of Ephesus", "Petronius", "Satyricon 111–112", "c. AD 60", "f",
      "A widow famous for her virtue has shut herself in her husband’s tomb to starve. A soldier guarding crucified robbers near by sees a light, brings his supper, and talks her into eating. Then he goes on talking.",
      [
        S("With the same coaxing by which the soldier had got the lady to be willing to live, he laid siege to her virtue as well.", [
          ["Quibus blanditiis impetraverat miles,", "soldier & coax*|flatter*|blandishment*|charm*|sweet talk|persuasi*|allurement*|caress* & which|same|by|with", "plpf", "quibus… isdem: the relative clause comes first, ‘by which… by the same’"],
          ["ut matrona vellet vivere,", "live|life & lady|matron|woman|wife|widow|her|she & want*|wish*|willing", "pur", "impetrare ut: ‘to get one’s request that…’"],
          ["isdem etiam pudicitiam eius", "virtue|chastity|modesty|honor|honour & same|also|too|as well|even", "acc", "isdem: for eisdem"],
          ["aggressus est.", "attack*|assail*|siege|assault*|set about|went for|advance*|laid", "dep", "a military verb, for a military man"],
        ]),
        S("Why delay any longer? The woman did not hold back even this part of her body, and the victorious soldier persuaded her on both counts.", [
          ["Quid diutius moror?", "why & long*|more|further & delay*|linger*|wait*|drag*|dwell*|keep you", "pres", "quid: ‘why’. A storyteller’s formula"],
          ["Ne hanc quidem partem corporis", "even & part & body", "neg", "ne… quidem encloses the word it stresses"],
          ["mulier abstinuit,", "woman|widow|she & hold back|abstain*|kept|keep|refrain*|withh*|starve*|fast*|denied|deny|refuse*", "pf", "abstinere: the word for her fasting, now put to other use"],
          ["victorque miles utrumque persuasit.", "soldier & victor*|conquer*|triumphant|winning & both|each|two|either & persuad*|convinc*|won|prevail*", "pf", "utrumque: both the food and the rest"],
        ]),
        S("I would rather hang up a dead man than kill a living one.", [
          ["Malo mortuum impendere", "dead|corpse|deceased & hang*|string|spend|crucify|put up|use & rather|prefer*|sooner", "inf", "impendere: to hang up, and also to spend; she means both"],
          ["quam vivum occidere.", "than & kill*|slay|let die|be the death|murder & living|live|alive", "inf"],
        ]),
      ], "While the soldier is busy, a family takes down one of his crosses, and he faces death for deserting his post. The widow offers her husband’s body to fill the gap. The town wonders the next day how a dead man climbed onto a cross."),

    P("juvenal-messalina", 4, "The Empress’s Night Shift", "Juvenal", "Satires 6.116–117, 130", "c. AD 115", "f",
      "The story Roman gossip told about Messalina, wife of the emperor Claudius, by its most ferocious teller: she waits until he is asleep and goes to work in a brothel.",
      [
        S("When his wife had noticed that her husband was asleep, daring to prefer a mat to a bed on the Palatine,", [
          ["dormire virum cum senserat uxor,", "wife & husband|man|he & asleep|sleep* & when|noticed|perceived|sensed|realized|realised|knew|saw", "ind", "cum postponed; virum dormire depends on senserat"],
          ["ausa Palatino tegetem praeferre cubili,", "dar*|bold|had the nerve|ventured & mat|rug|matting & prefer*|rather|choose|chose|put & bed|couch|bedroom|bedchamber|palat*", "pp", "ausa: from the semi-deponent audeo, so active, ‘having dared’; cubili is dative with praeferre"],
        ]),
        S("and worn out by men, but not yet satisfied, she went home.", [
          ["et lassata viris", "men & tired|worn out|exhausted|wearied|weary|spent", "pp"],
          ["necdum satiata", "still not|but not|never|unsatisfied|yet & satisfied|sated|satiated|had enough|full", "pp", "necdum: et nondum"],
          ["recessit.", "went home|withdrew|went back|left|departed|retired|returned|retreated|went away", "pf"],
        ]),
      ], "Read it as satire and not as evidence. Juvenal was writing some seventy years later, Messalina had been executed and her memory condemned, and the satire’s whole purpose is to talk a man out of marriage. That the line is so well made is why the story stuck."),
  ]);
})();

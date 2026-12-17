(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ BEGINNER ═════════════ */
    P("nc-genesis-light", 1, "Let There Be Light", "Vulgate (Jerome)", "Genesis 1:1–3", "c. AD 400", "f",
      "The first three lines of the Bible in Jerome’s Latin: some of the simplest and most influential sentences in the language.",
      [
        S("In the beginning God created heaven and earth.", [
          ["In principio", "beginning|start", "prep", "principium: ‘beginning’; in + ablative = ‘in’"],
          ["creavit", "created|made ~ creates|will create", "pf", "from creare"],
          ["Deus", "god", "nom"],
          ["caelum et terram.", "heaven*|sky|skies & earth|land", "acc", "caelum: sky, heaven"],
        ]),
        S("And God said: Let there be light.", [
          ["Dixitque", "said|spoke ~ says|will say", "pf", "dixit + -que ‘and’"],
          ["Deus:", "god", "nom"],
          ["Fiat", "let there be|let it be|let light|may there be|there be", "opt", "fiat: from fio, ‘to become, come to be’"],
          ["lux.", "light", "nom"],
        ]),
        S("And light was made.", [
          ["Et", "and", "conj"],
          ["facta est", "was made|came to be|came into being|came about|was created|appeared|there was ~ is made|will be made", "pf.p", "from fio / facere"],
          ["lux.", "light", "nom"],
        ]),
      ], "Jerome’s translation, the Vulgate, was the standard Bible of western Europe for over a thousand years, which is why so much medieval Latin sounds like this."),

    P("catullus-85", 1, "I Hate and I Love", "Catullus", "Carmen 85", "c. 55 BC", "f",
      "Two lines. A Roman poet tries to explain a love affair gone wrong and gives up in the second sentence.",
      [
        S("I hate and I love.", [
          ["Odi", "hate|loathe|detest|despise ~ hated", "pres", "odi: ‘I hate’ (perfect in form, present in meaning)", "Odi is perfect in form but present in meaning, like memini (‘I remember’) and novi (‘I know’)."],
          ["et", "and", "conj"],
          ["amo.", "love ~ loved", "pres", "from amare"],
        ]),
        S("Perhaps you ask why I do it.", [
          ["Quare", "why|wherefore|how come|for what reason", "quest"],
          ["id faciam,", "do|doing|make|making", "iq", "faciam: ‘I do’ (subjunctive in an indirect question)"],
          ["fortasse", "perhaps|maybe|possibly", "adv"],
          ["requiris.", "ask*|wonder*|inquir*|enquir*", "pres", "from requirere, ‘to ask’"],
        ]),
        S("I don’t know, but I feel it happening, and I am tortured.", [
          ["Nescio,", "don't know|do not know|know not|can't say|cannot say", "pres", "from nescire, ‘not to know’"],
          ["sed", "but", "conj"],
          ["fieri sentio", "feel* & happen*|occur*|taking place|being done|going on", "ind", "fieri: ‘to happen, to be done’"],
          ["et", "and", "conj"],
          ["excrucior.", "tortur*|tormented|agony|crucified|racked|torn apart|in torment", "pres.p", "excruciare: ‘to torture’ (the root of ‘excruciating’)"],
        ]),
      ], "Catullus (c. 84–54 BC) wrote about a woman he called Lesbia, now generally identified as Clodia Metelli. Poem 85 is the most compressed love poem in Latin."),

    P("terence-human", 1, "Nothing Human Is Alien", "Terence", "Heauton Timorumenos 77 & Phormio 454", "163 and 161 BC", "f",
      "One of the most quoted lines in Roman comedy, from a play about a meddlesome neighbor, plus a second proverb from another play.",
      [
        S("I am a human being: I think nothing human is alien to me.", [
          ["Homo", "man|human*", "nom"],
          ["sum:", "i am|i'm", "be"],
          ["humani nihil", "nothing human|nothing of human|nothing that is human|no human thing|nothing of what is human|nothing of humanity", "gen.pt", "nihil + genitive = ‘nothing of…’"],
          ["a me alienum", "alien|foreign|strange|estranged|irrelevant|unrelated", "abl.s", "alienum: ‘foreign to’ (+ a + ablative)"],
          ["puto.", "think*|consider*|believe*|deem*|hold|regard*|reckon*|judge*", "pres", "from putare"],
        ]),
        S("There are as many opinions as there are men: each has his own way.", [
          ["Quot homines,", "as many|many men|many people|so many", "cor", "quot… tot: ‘as many… so many’"],
          ["tot sententiae:", "opinion*|view*|idea*|minds|judg*|thought*|sentiment*", "cor"],
          ["suus cuique", "each has his own|each his own|to each his own|everyone has their own|everyone has his own|each person has their own|each person has his own|everybody has his own|each one's own|everyone's own", "dat.po", "suus cuique: ‘to each his own’"],
          ["mos.", "way|custom|habit|manner|style|taste", "nom", "mos, moris: ‘custom’"],
        ]),
      ]),

    /* ═════════════ INTERMEDIATE ═════════════ */
    P("phaedrus-wolf-lamb", 2, "The Wolf and the Lamb", "Phaedrus", "Fabulae 1.1", "c. AD 30", "f",
      "A fable about power and its excuses. The wolf is hungry and needs a pretext; the lamb has just enough breath left to be logical.",
      [
        S("A wolf and a lamb had come to the same stream, driven by thirst.", [
          ["Ad rivum eundem", "same & stream|brook|river|rivulet", "prep", "eundem: the same (from idem)"],
          ["lupus et agnus", "wolf & lamb", "nom"],
          ["venerant,", "had come|came|were coming|arrived ~ come|comes", "plpf", "from venire"],
          ["siti compulsi.", "thirst", "pp", "siti: ablative of cause; compulsi: ‘driven’"],
        ]),
        S("The wolf was standing upstream, and the lamb far below.", [
          ["Superior", "upstream|higher|above|upper|further up|farther up", "adj"],
          ["stabat", "was standing|stood|was stationed ~ stands", "impf"],
          ["lupus,", "wolf", "nom"],
          ["longeque inferior", "far & lower|below|downstream|further down|farther down", "adv"],
          ["agnus.", "lamb", "nom"],
        ]),
        S("Then the brigand, spurred on by his greedy throat, brought a charge of quarrel.", [
          ["Tunc", "then|thereupon|at that point", "adv"],
          ["fauce improba", "greed*|wicked|shameless|ravenous|insatiable|hungry|bold", "abl.c", "fauce: ‘by his throat’, i.e. appetite"],
          ["latro", "brigand|robber|bandit|thief|villain|ruffian", "nom", "latro: a hired soldier, then a robber"],
          ["incitatus", "spurred|urged|incited|driven|goaded|provoked|prompted|egged", "pp"],
          ["iurgii causam", "quarrel|dispute|argument|pretext|excuse|reason|ground|pretence", "acc"],
          ["intulit;", "brought|raised|made|started|picked|provoked ~ brings", "pf", "inferre: ‘to bring against’"],
        ]),
      ], "The pattern is Aesop’s, but Phaedrus, a freed slave writing in verse under Tiberius, gave the fables a political edge. The moral (the end of the fable) is that this is for those who oppress the innocent on false pretenses."),

    P("seneca-slaves", 2, "‘They Are Slaves.’ No.", "Seneca", "Epistulae 47.1", "AD 65", "h",
      "A Roman philosopher, and slave owner, argues with an imaginary objector, one word at a time.",
      [
        S("‘They are slaves.’", [
          ["Servi", "slave*", "nom"],
          ["sunt.", "are|they're", "be"],
        ]),
        S("No: they are human beings.", [
          ["Immo", "no|rather|on the contrary|nay|indeed|more precisely", "adv", "immo corrects the previous statement"],
          ["homines.", "human*|men|people|persons", "nom"],
        ]),
        S("No: they are housemates.", [
          ["Immo", "no|rather|on the contrary|nay|indeed|more precisely", "adv"],
          ["contubernales.", "housemate*|house-mate*|tentmate*|tent-mate*|comrade*|companion*|messmate*|roommate*|room-mate*", "nom", "contubernalis: those who share a tent or house"],
        ]),
        S("No: they are humble friends.", [
          ["Immo", "no|rather|on the contrary|nay|indeed|more precisely", "adv"],
          ["humiles amici.", "humble|lowly|modest & friend*", "adj"],
        ]),
        S("No: they are fellow-slaves, if you will consider that fortune has equal power over both.", [
          ["Immo", "no|rather|on the contrary|nay|indeed|more precisely", "adv"],
          ["conservi,", "fellow-slave*|fellow slave*|fellow-servant*|fellow servant*", "nom", "con- + servus"],
          ["si cogitaveris", "if you consider*|if you reflect*|if you think|if you remember|if you realize|if you will consider|if you bear in mind|if you have considered|if you've considered|if you ponder", "futpf", "cogitaveris: future perfect (‘if you will have considered’)"],
          ["tantundem", "equal*|same|as much|equally|just as much|so much", "adv"],
          ["in utrosque", "both", "prep", "in + accusative: ‘against, over’"],
          ["licere", "power|permitted|allowed|right|can|free|entitled|prevail*", "ind", "licet: it is permitted, it has the right", "Indirect statement after cogitaveris: ‘that fortune is free to act on both’."],
          ["fortunae.", "fortune|fate|luck", "dat"],
        ]),
      ], "Seneca, Nero’s tutor and one of Rome’s richest men, wrote these letters to a friend, Lucilius. This one is unusually radical for its time, though Seneca never suggested abolishing slavery."),

    /* ═════════════ ADVANCED ═════════════ */
    P("horace-carpe-diem", 3, "Seize the Day", "Horace", "Odes 1.11 (end)", "23 BC", "f",
      "The most famous advice in Latin poetry, and it is a command to a woman who keeps asking an astrologer when she will die.",
      [
        S("Be wise, strain your wine, and cut back long hope to a short span.", [
          ["Sapias,", "be wise|be sensible|show wisdom|be prudent|have sense", "opt", "sapias: present subjunctive used as a polite command"],
          ["vina liques", "strain* & wine*|clear* & wine*|decant*", "opt", "liques: from liquare, ‘to strain, clarify’"],
          ["et spatio brevi", "short & span|space|time|while|compass|moment", "abl.t"],
          ["spem longam", "long & hope*", "acc"],
          ["reseces.", "cut*|prune*|trim*|pare*|reduce*|curtail*|limit*|shorten*", "opt", "reseces: ‘cut back’ (the image is pruning a vine)"],
        ]),
        S("While we talk, envious time will have fled:", [
          ["Dum loquimur,", "while|as & talk*|speak*|chat*", "conj", "dum + present: ‘while’"],
          ["fugerit", "will have fled|will have run|will have escaped|will have flown|will have gone|will have slipped away|will be gone|has fled|has fled|has flown|has run", "futpf", "fugerit: future perfect (‘will already have fled’)"],
          ["invida aetas:", "envious|jealous|grudging|spiteful|hostile & time|age|life|years", "adj", "aetas: age, lifetime, time"],
        ]),
        S("seize the day, trusting as little as possible in tomorrow.", [
          ["carpe diem,", "seize|pluck|enjoy|harvest|grasp|pick|gather & day", "imp", "carpe: ‘pluck’, as if picking fruit"],
          ["quam minimum", "as little as possible|as little as you can|least|very little", "spl", "quam + superlative = ‘as… as possible’"],
          ["credula", "trust*|credulous|believing|relying|put* faith|having faith", "adj", "credula: ‘trusting’, agreeing with the addressee"],
          ["postero.", "tomorrow|the next day|the future|what follows|the following", "dat", "credula + dative: trusting in…"],
        ]),
      ], "Horace wrote to a woman named Leuconoe. ‘Carpe diem’ is an agricultural image, plucking the day as ripe fruit, rather than a call to reckless living."),

    P("suetonius-marble-rome", 3, "Marble for Brick", "Suetonius", "Divus Augustus 28.3", "c. AD 121", "h",
      "Augustus’s most quoted boast, about the city he rebuilt. Short, but built on a result clause and an indirect statement.",
      [
        S("He so improved the city, which was not decorated in proportion to the majesty of the empire and was exposed to floods and fires, that he could rightly boast that he left it marble, which he had received as brick.", [
          ["Urbem", "city|rome", "acc"],
          ["neque pro maiestate imperii", "not & proportion|worthy|befitting|according|suited|equal|commensurate|fitting & majesty|grandeur|greatness|dignity", "prep", "pro + ablative: ‘in proportion to, befitting’"],
          ["ornatam", "decorated|adorned|embellished|furnished|beautified", "pp"],
          ["et inundationibus incendiisque", "flood* & fire*", "dat.a", "obnoxiam takes the dative: ‘liable to’"],
          ["obnoxiam", "exposed|liable|prone|subject|vulnerable|susceptible|open", "adj"],
          ["excoluit", "improved|embellished|developed|refined|cultivated|beautified|enhanced|adorned|transformed ~ improves", "pf", "excolere: ‘to cultivate, polish’"],
          ["adeo, ut", "so|such|extent|point", "res", "adeo… ut + subjunctive: result clause"],
          ["iure", "rightly|justly|with justification|with right|properly|fairly|deservedly", "abl.m"],
          ["sit gloriatus", "boast*|brag*|glor*|pride", "res", "gloriari: deponent, ‘to boast’"],
          ["marmoream se relinquere,", "marble & leav*|left", "ind", "marmoream: agrees with urbem (understood) — ‘that he left it marble’"],
          ["quam latericiam accepisset.", "brick*|tile* & receiv*|inherit*|found|taken|accept*", "rels", "accepisset: subjunctive in a subordinate clause within indirect statement"],
        ]),
      ], "Augustus really did put up the Forum of Augustus, the Temple of Mars Ultor and much more, in marble. The ‘brick’ half is rhetoric: Rome already had plenty of stone and concrete."),

    P("virgil-laocoon", 3, "Beware of Greeks Bearing Gifts", "Virgil", "Aeneid 2.45–49", "29–19 BC", "f",
      "The warning that gave English its most-used Trojan horse proverb. The priest’s final words are better known than the speech that leads to them.",
      [
        S("Either Greeks are hidden inside this timber, or this machine was built against our walls, to look over our houses and descend on the city from above, or some trick lurks; do not trust the horse, Trojans.", [
          ["Aut hoc inclusi ligno", "either|or & hidden|concealed|shut|enclosed|inside|locked|confined & wood*|timber*|horse*", "abl.p", "inclusi: perfect passive participle, ‘shut in’"],
          ["occultantur Achivi,", "hidden|concealed|hiding|lurking & greek*|achaean*|argive*", "pres.p", "Achivi: Greeks (poetic name)"],
          ["aut haec in nostros fabricata est machina muros,", "machine|engine|contraption|device & built|made|constructed|fashioned & wall*", "pf.p", "fabricata est: ‘was built’; in + accusative: ‘against’"],
          ["inspectura domos", "look*|spy*|peer*|inspect*|survey*|see & house*|home*|dwelling*", "fp", "inspectura: future participle, ‘about to look into’ — purpose"],
          ["venturaque desuper urbi,", "come|descend|fall|arrive|drop|attack & above|from above|overhead|down & city", "fp", "ventura: future participle with -que, ‘and about to come’"],
          ["aut aliquis latet error;", "some & trick|deceit|trap|deception|mistake|ruse|error|fraud|plot|snare & lurk*|hid*|conceal*", "pres"],
          ["equo ne credite,", "horse & not|don't|do not|never|no & trust*|believe*", "imp", "ne + imperative: poetic prohibition (prose would use noli credere)"],
          ["Teucri.", "trojan*|teucrian*|people of troy|men of troy", "voc"],
        ]),
        S("Whatever it is, I fear the Greeks even when they bring gifts.", [
          ["Quicquid id est,", "whatever|whatsoever|whichever|no matter what", "idiom"],
          ["timeo", "fear*|dread*|am afraid of|am wary of|distrust*|am scared of", "pres"],
          ["Danaos", "greek*|danaan*|danaans", "acc", "Danai: another name for Greeks, from Danaus"],
          ["et dona ferentis.", "even|and & gift*|present*|offering* & bring*|bear*|carry*|offer*", "pa", "ferentis = ferentes (accusative plural, the -is ending Virgil often uses): ‘bringing’"],
        ]),
      ], "Laocoön’s warning was ignored: the Trojans dragged the horse in. In the Aeneid the priest is promptly killed by sea-serpents, which the Trojans read as a sign the horse was sacred."),

    P("tacitus-annals-1", 3, "Rome Began with Kings", "Tacitus", "Annales 1.1", "c. AD 116", "h",
      "The first sentence of Tacitus’s last and darkest work: a rapid sprint through five centuries of Roman politics.",
      [
        S("From the beginning kings held the city of Rome; Lucius Brutus established freedom and the consulship.", [
          ["Urbem Romam", "city|rome & rome|city", "acc"],
          ["a principio", "from & beginning|start|outset|origin|first", "prep"],
          ["reges", "king*", "nom"],
          ["habuere;", "had|held|ruled|governed|possessed|controlled", "pf", "habuere = habuerunt (3rd plural perfect, short form)"],
          ["libertatem et consulatum", "freedom|liberty & consulship|consulate|consul*", "acc"],
          ["L. Brutus", "brutus", "nom"],
          ["instituit.", "establish*|found*|set up|institut*|create*|introduc*|began|started ~ establishes|founds", "pf", "instituere: ‘to set up’"],
        ]),
      ], "Tacitus opens with the Republic’s origin, then moves quickly to Augustus’s seizure of power: his history is the sad sequel."),

    /* ═════════════ EXPERT ═════════════ */
    P("caesar-eagle-bearer", 4, "The Eagle at the Water’s Edge", "Julius Caesar", "De Bello Gallico 4.25", "c. 50 BC", "h",
      "Caesar’s first landing in Britain, 55 BC. The soldiers hesitate at the sight of the surf and the waiting Britons. One man doesn’t.",
      [
        S("When our soldiers hesitated, chiefly because of the depth of the sea, the man who carried the eagle of the Tenth Legion, after calling on the gods that this venture might turn out well for the legion,", [
          ["Atque nostris militibus cunctantibus,", "soldier*|men & hesitat*|wavering|delay*|holding back|reluctant|dithering|balking", "abs", "ablative absolute: ‘with our soldiers hesitating’"],
          ["maxime propter altitudinem maris,", "chiefly|mainly|especially|most of all|above all & depth|height|deepness & sea", "abl.c", "propter + accusative: ‘because of’"],
          ["qui decimae legionis aquilam gerebat,", "who|the man & carried|bore|bearing|carrying & eagle & tenth", "rel", "qui: ‘the man who’ (subject of inquit)"],
          ["obtestatus deos", "call*|invok*|appeal*|beseech*|adjur* & god*", "dep", "obtestari: deponent, ‘to call to witness’"],
          ["ut ea res legioni feliciter eveniret,", "so that|that|in order that & enterprise|venture|affair|matter|undertaking|thing & legion & well|favorably|happily|fortunately|successfully|turn out|happen|result", "pur", "ut + subjunctive after contestatus: object clause of prayer"],
        ]),
        S("‘Jump down,’ he said, ‘soldiers, unless you want to betray the eagle to the enemy; I, at any rate, will have done my duty to the Republic and the general.’", [
          ["Desilite,", "jump|leap|drop|go down|get down|dismount", "imp", "desilire: ‘to leap down’"],
          ["inquit,", "said|says|declared|cried|shouted|called ~ saying", "pf", "inquit: ‘he says’, a defective verb that interrupts direct speech"],
          ["milites,", "soldier*|comrade*|men|fellow", "voc"],
          ["nisi vultis", "unless|if you don't want|if you do not want|if you wish not|if you're not willing|if you are not willing", "cond", "nisi + indicative"],
          ["aquilam hostibus prodere;", "eagle & enem* & betray*|hand over|give up|surrender|abandon|deliver|yield", "inf", "prodere: ‘to betray, hand over’"],
          ["ego certe", "i|i at least|i, at any rate|certainly|at least|at any rate|for my part|i for one", "adv", "certe: ‘at least’"],
          ["meum rei publicae atque imperatori officium", "my & duty & republic|state|commonwealth|country & general|commander", "dat", "officium + dative of person owed"],
          ["praestitero.", "will have done|will have performed|will have fulfilled|will have discharged|will have carried out|shall have done|shall have performed|shall have fulfilled|shall have discharged|shall have carried out|will have rendered|shall have rendered|will fulfil|will fulfill|will do", "futpf", "praestitero: future perfect, ‘I shall have discharged’"],
        ]),
      ], "The eagle-bearer’s speech worked: the whole legion followed him off the ships and onto the beach. Caesar doesn’t name him, which is typical: his commentaries put the general at the center and the soldiers in the background."),

    P("livy-preface", 4, "Whether It Is Worth the Effort", "Livy", "Ab Urbe Condita, Praefatio 1", "c. 27 BC", "h",
      "One of the most famous sentence-openers in Latin historiography: a historian wonders aloud if writing Rome’s history is worth it.",
      [
        S("Whether I shall be doing anything worthwhile, if I write up the history of the Roman people from the origins of the city, I neither know well enough nor, if I did, would I dare to say, since I see that the subject is both old and widely told.", [
          ["Facturusne operae pretium sim,", "whether|if & worth* & do*|achiev*|accomplish*|contribut*|be", "iq", "facturus sim: periphrastic future subjunctive in an indirect question"],
          ["si a primordio urbis", "beginning*|origin*|foundation*|start*|outset* & city", "cond", "primordium: ‘first beginning’"],
          ["res populi Romani", "history|deeds|affairs|events|story|record|accomplishments & roman people|people of rome", "gen"],
          ["perscripserim,", "write|record|set down|narrate|chronicle|compile|relate|write up|recount", "futpf", "perscripserim: perfect subjunctive in a conditional, ‘if I write up’"],
          ["nec satis scio", "neither|nor|not & know|sure|certain & enough|well|sufficiently", "pres"],
          ["nec, si sciam,", "nor|neither|not & if & knew|know|did|was able", "cond", "si sciam: present subjunctive, ‘if I did know’"],
          ["dicere ausim,", "dare|venture|have the courage|presume|bold & say|speak|tell", "opt", "ausim: archaic form of audeam, ‘I would dare’ (potential subjunctive)"],
          ["quippe qui", "since|inasmuch|seeing that|because|given that", "rels", "quippe qui + subjunctive: causal relative clause"],
          ["cum veterem tum vulgatam", "both & old|ancient & widely|common*|well-known|popular|familiar|trite|hackneyed|worn|commonplace", "cor", "cum… tum: ‘both… and especially’"],
          ["esse rem videam,", "subject|matter|theme|topic|story|thing|business|affair & see|observe|note|perceive", "ind", "videam: subjunctive in a causal relative clause"],
        ]),
      ], "Livy goes on to say that the writing itself will be its own reward: for a while he can look away from the troubles of his own time. He wrote 142 books and, of those, 35 survive."),

    P("cicero-vivit", 4, "He Lives!", "Cicero", "In Catilinam 1.2", "63 BC", "h",
      "Cicero’s next move after ‘the consul sees’: a rhetorical question, and a devastating answer that doesn’t wait for a reply.",
      [
        S("He lives? No, he even comes into the Senate, becomes a participant in public counsel, and marks with his eyes and singles out for slaughter each one of us.", [
          ["Vivit?", "live*|alive", "pres", "short question with its answer: ‘does he live?’"],
          ["immo vero etiam", "no|indeed|nay|rather|on the contrary|more than that & even|also|actually", "adv", "immo vero etiam: ‘no, in fact even…’ (an escalating correction)"],
          ["in senatum venit,", "senate & come*|came|enter*|walk*|arrive*", "pres", "in + accusative: ‘into’"],
          ["fit publici consili particeps,", "become*|becomes|is made|take* part|share* & council|counsel|deliberation|policy|planning & participant|partaker|sharer|partner|taking part", "gen.o", "particeps takes the genitive"],
          ["notat et designat oculis", "mark*|single* out|brand*|note* & designat*|pick* out|point* out|select*|single* out & eyes", "abl.i", "oculis: ablative of means, ‘with his eyes’"],
          ["ad caedem", "slaughter|murder|massacre|killing|bloodshed|death|assassination", "prep", "ad + accusative: ‘for, to’"],
          ["unumquemque nostrum.", "each|every & one|us|of us|of ours|man", "acc", "unumquemque: ‘each single one’"],
        ]),
      ], "In real life Catiline did not murder anyone in the Senate. Cicero’s point is that the conspiracy was real and the conspirator is sitting right there."),

    P("sallust-catiline-character", 4, "A Portrait of Catiline", "Sallust", "Bellum Catilinae 5.1–2", "c. 42 BC", "h",
      "Sallust’s famous character sketch: a man with every gift except the ones that matter.",
      [
        S("Lucius Catiline, born of a noble family, had great strength of both mind and body, but a wicked and depraved character.", [
          ["L. Catilina,", "catiline|catilina", "nom"],
          ["nobili genere natus,", "noble & family|birth|stock|lineage|descent|race|house|clan & born", "abl.s", "genere: ablative of origin with natus"],
          ["fuit", "had|was|possessed ~ has", "pf", "fuit magna vi: ‘was of great strength’ (ablative of quality)"],
          ["magna vi", "great|enormous|immense|vast & strength|force|vigor|power", "abl.q"],
          ["et animi et corporis,", "both|and & mind|spirit|soul|character|intellect & body|physical", "gen", "vi animi et corporis: ‘strength of mind and body’"],
          ["sed ingenio", "but & nature|character|disposition|temperament|talent|mind|genius", "abl.q", "ingenio malo pravoque: ablative of quality"],
          ["malo pravoque.", "evil|wicked|bad|vicious|corrupt|depraved|perverse|twisted|warped", "adj"],
        ]),
        S("From youth, civil wars, slaughter, plunder and civil discord were pleasing to him, and there he trained his youth.", [
          ["Huic ab adulescentia", "to him|for him|he & youth|adolescence|boyhood|young manhood|early years", "dat", "huic: dative of reference, ‘to him’"],
          ["bella intestina, caedes, rapinae, discordia civilis", "civil|internal & war* & slaughter|killing|massacre* & plunder*|rapine|pillage|robber* & discord|strife|dissension", "nom", "asyndeton: a list with no ‘and’"],
          ["grata fuere", "pleasing|agreeable|welcome|dear|delightful|pleasant|gratifying|congenial|enjoyable", "pf", "grata fuere = grata fuerunt; the predicate adjective agrees with the nearest noun"],
          ["ibique iuventutem suam exercuit.", "there & trained|exercised|practiced|spent|occupied|occupying & youth", "pf", "exercuit: ‘trained, exercised’"],
        ]),
      ], "Sallust (86–35 BC) was himself a politician in disgrace, which gave him a sharp eye for characters like Catiline. His portrait is a template that later historians copied for centuries."),

    P("tacitus-germania-1", 4, "Where Germany Ends", "Tacitus", "Germania 1", "AD 98", "h",
      "One long sentence that draws a map: rivers, mountains and a fear-shaped frontier.",
      [
        S("Germany as a whole is separated from the Gauls, the Raetians and the Pannonians by the Rhine and Danube rivers, from the Sarmatians and Dacians by mutual fear or by mountains; the Ocean surrounds the rest.", [
          ["Germania omnis", "germany|germania & whole|all|entire", "nom"],
          ["a Gallis Raetisque et Pannoniis", "gaul* & raetian* & pannonian*", "abl.s", "a + ablative: ‘from’; -que joins Raetis"],
          ["Rheno et Danubio fluminibus,", "rhine & danube & river*", "abl.i", "ablative of means: separated ‘by’ the rivers"],
          ["a Sarmatis Dacisque", "sarmatian* & dacian*", "abl.s"],
          ["mutuo metu aut montibus", "mutual & fear & mountain*", "abl.i"],
          ["separatur;", "separate*|divided|bounded|set apart|kept apart|marked off", "pres.p", "separatur: present passive"],
          ["cetera Oceanus ambit,", "rest|remainder|other & ocean & surround*|encircle*|encompass*|embrace*|border*|wash*", "pres", "cetera: neuter plural, ‘the remaining parts’"],
        ]),
        S("It embraces broad bays and the immense stretches of islands, and some peoples and kings only recently known, whom war has revealed.", [
          ["latos sinus", "broad|wide|spacious & bay*|gulf*|inlet*|curve*", "acc"],
          ["et insularum immensa spatia", "island* & immense|vast|huge|enormous|boundless & expanse*|space*|stretch*|extent*|tract*", "gen"],
          ["complectens,", "embrac*|encompass*|enclos*|includ*|contain*|take* in|comprehend*", "pa", "complectens: present participle of the deponent complecti"],
          ["nuper cognitis quibusdam gentibus ac regibus,", "recently|lately|newly|only now & known|discovered & peoples|nations|tribes & king*", "abs", "ablative absolute: ‘some peoples and kings having recently become known’"],
          ["quos bellum aperuit.", "war & revealed|opened|uncovered|disclosed|exposed|brought to light|made known|opened up", "rel", "quos: antecedent gentibus ac regibus"],
        ]),
      ], "Tacitus never went to Germany. The book is built from other people’s accounts, and part of its purpose is moral: the ‘uncorrupted’ Germans make Romans look soft."),

    P("pliny-vesuvius-cloud", 4, "A Cloud Like a Pine Tree", "Pliny the Younger", "Epistulae 6.16.5–6", "c. AD 106", "h",
      "An eyewitness describes the eruption of Vesuvius, AD 79, from across the bay. The first scientific description of an explosive eruption.",
      [
        S("A cloud was rising, uncertain to those looking from far off from which mountain (it was later learned to be Vesuvius), whose likeness and shape no tree would express more than a pine.", [
          ["Nubes", "cloud", "nom"],
          ["incertum procul intuentibus", "uncertain|unclear|unknown|unsure & far|distance|afar|from afar & look*|watch*|gaz*|observ*|behold*", "dat", "intuentibus: dative plural participle, ‘to those looking’"],
          ["ex quo monte", "which|what & mountain", "iq", "indirect question: ‘from which mountain’"],
          ["(Vesuvium fuisse", "vesuvius & been|was", "ind", "fuisse: perfect infinitive in indirect statement"],
          ["postea cognitum est)", "later|afterwards|subsequently & learn*|known|discover*|found out|recognized|recognised|identified|realiz*|ascertained", "pf.p", "cognitum est: ‘it was learned’"],
          ["oriebatur,", "rise*|rose|ris*|arise*|appear*|emerg*|spring*|grow*", "impf", "oriri: deponent, ‘to rise’; imperfect: ongoing"],
          ["cuius similitudinem et formam", "likeness|resemblance|similarity & shape|form|appearance|figure", "gen", "cuius: connecting relative, ‘of which’"],
          ["non alia magis arbor", "no|not & tree & more", "cmp", "non alia magis… quam: ‘no other tree more than…’"],
          ["quam pinus expresserit.", "pine & express*|represent*|reproduc*|depict*|portray*|resembl*|image*|mimic*|render*|imitat*|show*", "rels", "expresserit: perfect subjunctive, potential"],
        ]),
        S("For lifted to a great height, as it were, on a very long trunk, it spread out in certain branches, I believe because it had been borne up by a fresh blast and then, as that weakened, abandoned or even overcome by its own weight, it dissolved into breadth, white at times, at times dirty and spotted, according to whether it had carried up earth or ash.", [
          ["Nam longissimo velut trunco", "very long|extremely long|longest|exceedingly long|tall & trunk|stem & as it were|like|as if|so to speak|seemed", "abl.i"],
          ["elata in altum", "lifted|raised|borne|carried|thrown|sent|hurled|shot & height|high|up|upward|aloft|sky|air", "pp", "elata: from effero, ‘lifted up’"],
          ["quibusdam ramis diffundebatur,", "certain|some & branch*|limb* & spread|diffus*|extend*|disperse*|scatter*|fan*|fork*", "impf.p", "diffundebatur: imperfect passive, ‘was spreading’"],
          ["credo", "i believe|i think|i suppose|i imagine|presumably|i assume|probably", "pres", "credo as a parenthesis"],
          ["quia recenti spiritu evecta,", "because|since & fresh|new|recent|sudden|latest & blast|breath|wind|force|gust|puff|spirit & carried|borne|lifted|swept|raised", "abl.i"],
          ["dein senescente eo destituta", "then|next & weak*|fad*|aging|declin*|dying|subsid*|abat*|exhaust*|fail* & abandon*|deserted|forsaken|left|let down|dropped", "abs", "senescente eo: ablative absolute, ‘as it grew weaker’"],
          ["aut etiam pondere suo victa", "or|even & weight & overcome|conquered|vanquished|defeated|overwhelmed|beaten|crushed", "abl.i"],
          ["in latitudinem vanescebat,", "breadth|width|wide|sideways|widthwise|laterally|sideways & vanish*|dissipat*|dissolv*|faded|fading|disappear*|thinn*|spread|disperse*|melted", "prep", "in + accusative: ‘into, in the direction of’"],
          ["candida interdum, interdum sordida et maculosa", "white|bright|pale|shining & sometimes|at times|now|at one time & dirty|dingy|grimy|filthy|murky|dark & spotted|mottled|stained|blotchy|blotched|speckled", "adj", "interdum… interdum: ‘at times… at times’"],
          ["prout terram cineremve sustulerat.", "according|depending|just as|as|in proportion & earth|soil|ground & ash*|cinder*", "plpf", "sustulerat: pluperfect, ‘it had lifted’; prout: ‘according as’"],
        ]),
      ], "The pine image is now standard in volcanology: a ‘Plinian eruption’ is named after the younger Pliny’s uncle, who died trying to rescue people, and after this letter."),

    P("virgil-aeneid-muse", 4, "Tell Me, Muse", "Virgil", "Aeneid 1.8–11", "29–19 BC", "f",
      "The invocation of the Muse, and an extraordinary question: how can gods be this angry?",
      [
        S("Muse, recall to me the causes: by what divinity wounded, or grieving at what, did the queen of the gods drive a man outstanding in piety to endure so many misfortunes, to face so many toils?", [
          ["Musa,", "muse", "voc"],
          ["mihi causas memora,", "me|my|for me & cause*|reason*|origin* & recall|remember|tell|relate|recount|speak|remind|declare|call to mind", "imp", "memora: imperative of memorare"],
          ["quo numine laeso", "what|which & divinity|godhead|deity|power|will|majesty|divine & wound*|hurt*|offend*|injur*|insult*|slight*|outrag*", "abs", "ablative absolute: ‘what divinity having been offended’"],
          ["quidve dolens", "or|what & grieving|pained|grieved|resentful|angry|hurt|sorrowing|aggrieved|sore", "pa", "-ve: ‘or’; dolens: present participle"],
          ["regina deum", "queen & god*", "nom", "deum: archaic genitive plural of deus"],
          ["tot volvere casus", "so many|many|such & misfortune*|mishap*|disaster*|calamit*|chance*|accident*|turn*|fall*|vicissitude*|trial*|hardship*|reversal*|adventure*|perils?", "inf", "volvere: ‘to roll through, undergo’"],
          ["insignem pietate virum,", "man|hero & outstanding|distinguished|remarkable|renowned|marked|conspicuous|notable|eminent|famous & piety|devotion|duty|goodness|righteousness|loyalty|dutifulness", "adj", "insignem pietate: ‘marked out by piety’"],
          ["tot adire labores", "so many|many|such & toil*|labor*|trial*|hardship*|ordeal*|task*|struggle*|work* & face|undergo|endure|approach|meet|encounter|go|undertake|visit|go through|confront", "inf"],
          ["impulerit.", "drive|compel|force|impel|push|make|move|cause|urge|induce|prompt|goad", "iq", "impulerit: perfect subjunctive (indirect question)"],
        ]),
        S("Can such anger dwell in heavenly minds?", [
          ["Tantaene", "so great|such great|so much|so mighty|such", "quest", "-ne: marks a question; tantae agrees with irae"],
          ["animis caelestibus", "heaven*|celestial|divine|gods’|god's|immortal & mind*|heart*|spirit*|soul*", "abl.p", "animis: ablative of place without preposition (poetic)"],
          ["irae?", "ang*|wrath|rage|fury|ire|resentment|passion", "nom"],
        ]),
      ], "The ‘queen of the gods’ is Juno, who hates the Trojans for reasons the poem goes on to list: a lost beauty contest, a stolen favorite, her love of Carthage. Gods who are petty are one of Virgil’s chief themes."),

    P("ovid-apollo-daphne", 4, "Apollo’s First Love", "Ovid", "Metamorphoses 1.452–456", "c. AD 8", "f",
      "The god of poetry is brought down by a bad shot from Cupid. A transformation story with a punchline and a laurel tree.",
      [
        S("Apollo’s first love was Daphne, daughter of Peneus, whom not blind chance gave him but Cupid’s savage anger.", [
          ["Primus amor Phoebi", "first|primary & love|passion & apollo|phoebus", "nom", "Phoebi: genitive, ‘of Phoebus (Apollo)’"],
          ["Daphne Peneia,", "daphne & peneus|daughter", "nom", "Peneia: ‘Peneian’, daughter of Peneus"],
          ["quem non fors ignara dedit,", "not & chance|luck|fortune|accident|fate & blind|ignorant|unwitting|unaware|unknowing|random & gave|bestowed|granted|dealt", "rel", "quem: antecedent amor (‘which love’)"],
          ["sed saeva Cupidinis ira.", "but|rather & savage|cruel|fierce|merciless|ruthless|harsh|wild|brutal & cupid & ang*|wrath|rage|fury|resentment", "nom", "dedit is understood: ‘but Cupid’s savage anger (gave it)’"],
        ]),
        S("The Delian god, proud after conquering the serpent, had recently seen him bending the ends of his bow with the string drawn back.", [
          ["Delius", "delian|apollo|phoebus|the god", "nom", "Delius: ‘the Delian’, i.e. Apollo, born on Delos"],
          ["hunc nuper,", "him|this one|that one & recently|lately|just|not long ago", "adv", "hunc: Cupid"],
          ["victa serpente", "conquer*|defeat*|slain|killed|vanquish*|over & serpent|snake|python|dragon", "abs", "ablative absolute: ‘the serpent having been conquered’"],
          ["superbus,", "proud|arrogant|exult*|haughty|swollen|elated|vain", "adj"],
          ["viderat", "seen|saw|watched|noticed ~ sees", "plpf"],
          ["adducto flectentem cornua nervo.", "bend*|flex*|curv*|draw*|stretch*|tens* & bow|horns|ends|tips", "pa", "adducto…nervo: ablative absolute (‘the string drawn back’); flectentem: present participle"],
        ]),
      ], "The story is about the limits of divine power. Apollo, proud of killing the Python, mocks Cupid’s little bow, and Cupid shoots him with the gold-tipped arrow of love, and Daphne with the lead-tipped arrow of aversion."),

    P("lucretius-venus", 4, "Hymn to Venus", "Lucretius", "De Rerum Natura 1.1–5", "c. 55 BC", "f",
      "A philosophical poem on atoms opens with a prayer to the goddess of love. Epicureanism, a materialist creed, gets its Latin voice from here.",
      [
        S("Mother of the descendants of Aeneas, delight of men and gods, nourishing Venus, who beneath the gliding stars of heaven fill the ship-bearing sea and the fruitful lands:", [
          ["Aeneadum genetrix,", "mother|ancestress|parent & descendant*|sons|children|heirs|children of aeneas|aeneas|trojan*|romans", "voc", "Aeneadum: archaic genitive plural, ‘of the Aeneadae (Romans)’"],
          ["hominum divomque voluptas,", "delight|joy|pleasure|darling|joy & men|humans|mortals & god*", "voc", "divom: archaic genitive plural of divus"],
          ["alma Venus,", "nourishing|kind|bountiful|life-giving|gracious|nurturing|fostering|cherishing & venus", "voc", "alma: ‘nourishing’, from alere"],
          ["caeli subter labentia signa", "beneath|under|below & gliding|sliding|slipping|moving|drifting|wheeling & stars|signs|constellations|heavens|sky|heaven", "abl.p", "subter + accusative: ‘beneath’; labentia: present participle of labi"],
          ["quae mare navigerum,", "which|who|you who & ship-bearing|navigable|ship-carrying|ship-bearing|sailing|ship* & sea", "rel", "quae: ‘you who’, referring to Venus"],
          ["quae terras frugiferentis", "land*|earth* & fruitful|fruit-bearing|fertile|crop-bearing|bountiful|productive|fruit-giving|crop-producing", "acc", "frugiferentis = frugiferentes (accusative plural, archaic -is ending)"],
          ["concelebras,", "fill|throng|crowd|people|haunt|visit|frequent|celebrate|animate|make lively|populate|fill with life", "pres", "concelebrare: ‘to fill with company, throng’"],
        ]),
      ], "Lucretius asks Venus for peace because he needs it to write: the book is about atoms and void, and the poem is an act of persuasion in verse to free readers from fear of death and the gods."),

    P("seneca-brevitas", 4, "Life Is Long Enough", "Seneca", "De Brevitate Vitae 1.1", "c. AD 49", "h",
      "Most people say life is too short. Seneca says it isn’t, you just waste it. His opening complaint-about-the-complaint is a classic.",
      [
        S("The greater part of mortals, Paulinus, complain about the meanness of nature, because we are born for a short span of life, because these spaces of time given to us run by so swiftly, so rapidly, to such an extent that, with very few exceptions, life abandons most people in the very preparation for living.", [
          ["Maior pars mortalium,", "greater|larger|bigger|major & part|portion|majority & mortal*|men|people|humans", "nom", "maior pars: ‘the majority’"],
          ["Pauline,", "paulinus", "voc"],
          ["de naturae malignitate", "nature & meanness|stinginess|spite|malice|ill-will|grudg*|niggard*|malignity|spitefulness|parsimony|cruelty", "prep", "de + ablative: ‘about, concerning’"],
          ["conqueritur,", "complain*|lament*|bewail*|grumbl*|moan*|protest*|gripe*", "dep", "conqueri: deponent verb"],
          ["quod in exiguum aevi", "because|that|since & short|small|slight|brief|tiny|meagre & span|portion|stretch|age|time|life|period", "prep", "exiguum aevi: ‘a small part of time’ (partitive genitive)"],
          ["gignamur,", "born|begotten|produced|created|engendered|brought forth|brought into being", "pres.p", "gigni: ‘to be born’; subjunctive in a quod-clause giving the complaint"],
          ["quod haec tam velociter,", "because|that|since & these & so swiftly|so quickly|so fast|so rapidly|so speedily", "res", "tam… adeo ut: result structure"],
          ["tam rapide", "so & rapid*|swift*|quick*|fast|hurried*|headlong|torrent*", "adv"],
          ["dati nobis temporis spatia", "given|granted|allotted|assigned & us|to us & time & space*|span*|stretch*|interval*|period*", "gen", "dati nobis temporis: ‘of time given to us’"],
          ["decurrant,", "run|slip|flow|pass|speed|rush|race|glide|hurry|elapse|fly|run out|run down|run off|pass by|run through", "res", "decurrant: subjunctive in a quod-clause of alleged reason"],
          ["adeo ut", "so|such & that|extent", "res", "adeo ut + subjunctive: ‘so that, to such an extent that’"],
          ["exceptis admodum paucis", "except*|with the exception|apart|excluding|barring|save & few|very few|a very small number", "abs", "ablative absolute: ‘a very few being excepted’"],
          ["ceteros", "rest|others|remainder|most|everyone else|everybody else", "acc"],
          ["in ipso vitae apparatu", "in & very|actual|itself|preparation|preparing|preparations|getting ready|equipment|outfitting|setting up|apparatus|trappings & life", "abl.p", "apparatus: ‘preparation, equipment’"],
          ["vita destituat.", "life & abandon*|desert*|leave|forsake*|let down|fail*|desert|leaves|abandons", "res"],
        ]),
      ], "Seneca’s answer, which follows: life is long if you know how to use it. The treatise is addressed to Paulinus, probably the official in charge of Rome’s grain supply, a man who really was busy."),
  ]);
})();

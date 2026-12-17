(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ INTERMEDIATE ═════════════ */
    P("caesar-orgetorix", 2, "The Richest Man in Helvetia", "Julius Caesar", "De Bello Gallico 1.2.1", "c. 50 BC", "h",
      "A Gallic noble gets his entrance in Caesar’s account: a short sentence with a superlative and a pair of coordinated adjectives.",
      [
        S("Among the Helvetii, by far the noblest and the richest was Orgetorix.", [
          ["Apud Helvetios", "among|with|at|in|by & helvetii|helvetians", "prep"],
          ["longe nobilissimus", "by far|far|much|easily|longe|far and away & noblest|most noble|most distinguished|most illustrious|of the highest birth|most aristocratic|highest-born|most eminent", "spl", "longe + superlative = ‘by far the…’"],
          ["fuit et ditissimus", "was|had been & richest|wealthiest|most wealthy|most rich|wealthy|most affluent", "spl"],
          ["Orgetorix.", "orgetorix", "nom"],
        ]),
        S("He, in the consulship of Marcus Messalla and Marcus Piso, led by lust for kingship, formed a conspiracy of the nobility.", [
          ["Is,", "he|this man|that man|the same", "pron"],
          ["M. Messala, M. Pisone consulibus,", "messalla & piso & consul*|consulship", "abs", "ablative absolute dating the year: ‘with Messalla and Piso as consuls’"],
          ["regni cupiditate inductus,", "kingship|kingdom|monarchy|royal power|rule|royalty|throne & desire|lust|ambition|longing|craving|greed & led|induced|driven|motivated|prompted|moved|impelled|urged|enticed|tempted|incited|swayed|stirred", "pp"],
          ["coniurationem nobilitatis fecit", "conspiracy|plot|conspiring|conspired|conjuration & nobility|nobles|aristocracy|nobles & made|formed|organi[sz]ed|started|hatched|set up|led|began|created", "pf"],
        ]),
      ]),

    P("caesar-druids", 2, "The Druids and the Draft", "Julius Caesar", "De Bello Gallico 6.14.1", "c. 50 BC", "h",
      "Caesar on the privileges of the Gallic priesthood: they don’t fight, and they don’t pay.",
      [
        S("The Druids are accustomed to stay out of war and do not pay taxes together with the rest.", [
          ["Druides", "druid*", "nom"],
          ["a bello", "war|fighting|combat|battle & away|from|out", "prep"],
          ["abesse consuerunt", "absent|keep away|stay away|stay out|be away|abstain|avoid|are away|are absent & accustomed|used|customarily|are wont|wont|usually|habitually|are in the habit|have the habit|have been accustomed|be accustomed", "pf", "consuerunt: perfect of consuesco = ‘are accustomed’ (perfect form, present meaning)"],
          ["neque tributa", "not|nor|and not & tax*|tribute*|dues|levies|contributions", "acc"],
          ["una cum reliquis", "together|along & rest|others|remainder|remaining", "prep"],
          ["pendunt.", "pay*|render*|contribute*|give*|discharge*|weigh out|owe*", "pres", "pendere: ‘to pay’ (literally ‘to weigh out’)"],
        ]),
      ]),

    P("phaedrus-fox-grapes", 2, "The Fox and the Grapes", "Phaedrus", "Fabulae 4.3", "c. AD 30", "f",
      "The original ‘sour grapes’. Phaedrus tells it in three sentences, one of which has the fox’s own direct speech.",
      [
        S("A fox, driven by hunger, was trying to reach a bunch of grapes on a high vine, leaping with all her strength.", [
          ["Fame coacta vulpes", "hunger|hungry|starv*|famine & driven|forced|compelled|constrained|impelled|urged & fox", "pp"],
          ["alta in vinea", "high|lofty|tall|up & vine|vineyard|grape-vine|grapevine", "abl.p"],
          ["uvam appetebat", "grape*|bunch|cluster & reach*|try*|trying|seek*|seeking|attempt*|strive*|strove|aim*|desire*|crave*|go for|grab*|snatch*|long* for|was trying|was reaching|was seeking|made for|was after|was going for|went for|wanted", "impf"],
          ["summis saliens viribus.", "highest|utmost|greatest|all|full|top|maximum|all her|all of her|with all & leap*|jump*|spring*|bound*|bounc* & strength|strengths|might|power|force|effort|energy|vigor", "abl.m"],
        ]),
        S("When she could not touch it, she said as she was leaving:", [
          ["Quam tangere", "which|it|them|the bunch|the grapes & touch*|reach*|grasp*|get*|seize*", "inf"],
          ["ut non potuit,", "when|as|since|because|after|as soon as|once|as when|how & not|could not|couldn't|was unable|unable|failed|cannot & able|could|was|had", "cum"],
          ["discedens ait:", "leaving|going away|departing|withdrawing|walking away|moving away|stepping away|turning away|retiring|retreating|going off|going|turning & said|says|spoke|remarked|declared|uttered|replied|exclaimed", "pa"],
        ]),
        S("‘They are not yet ripe; I don’t want to take them sour.’", [
          ["Nondum matura est;", "not yet|not now|not ripe yet|yet not & ripe|mature|ready|developed|full-grown|ripened|matured", "pred", "nondum matura est: ‘it is not yet ripe’ (the singular, agreeing with uva)"],
          ["nolo", "not want|don't want|do not want|am unwilling|refuse|will not|won't|not wish|don't wish|do not wish|not willing|not care|do not care|don't care|wouldn't want|would not want|no wish|no desire|am not willing|shall not|don't|do not", "pres", "nolo: from nolle, ‘to be unwilling’"],
          ["acerbam sumere.", "sour|unripe|bitter|tart|sharp|harsh|green|acid|acrid & take|have|eat|pick|grab|consume|swallow|seize|accept|pluck|get|taste|gather", "inf"],
        ]),
      ], "Phaedrus’s moral: those who disparage what they cannot get have this fable aimed at them."),

    P("phaedrus-flatterer", 2, "Flattery Pays No Bills", "Phaedrus", "Fabulae 1.13", "c. AD 30", "f",
      "The fable of the crow and the fox ends with its moral. This is the moral: three short clauses.",
      [
        S("Whoever enjoys being praised with deceitful words usually pays the penalty by a shameful repentance.", [
          ["Qui se laudari", "who|whoever|he who|one who|anyone who|whomever & praise*|flatter*", "rel"],
          ["gaudet verbis subdolis,", "rejoice*|delight*|enjoy*|like*|is pleased|takes pleasure|is glad|is happy|love* & words|speech|talk|language & deceitful|sly|crafty|cunning|treacherous|insincere|deceptive|false|artful|underhand|guileful|tricky|slippery", "pres", "gaudere: semi-deponent; verbis subdolis is an ablative of cause"],
          ["fere", "usually|generally|often|as a rule|commonly|nearly always|almost always|typically|mostly|for the most part|regularly|normally|frequently|more often than not|nearly|pretty much", "adv"],
          ["dat poenas", "pays|gives|suffers|pay|give|suffer|will pay & penalty|penalties|punishment|price|fine|forfeit", "pres", "dare poenas: idiom, ‘to pay the penalty’"],
          ["turpi paenitentia.", "shameful|disgraceful|base|ugly|foul|vile|dishonorable|dishonourable|humiliating & repentance|regret|remorse|penitence|contrition|sorrow|penance", "abl.m"],
        ]),
      ]),

    P("pliny-uncle-request", 2, "How My Uncle Died", "Pliny the Younger", "Epistulae 6.16.1", "c. AD 106", "h",
      "The opening of the great Vesuvius letter: Tacitus has asked for an account of Pliny the Elder’s death.",
      [
        S("You ask me to write up the death of my uncle, so that you can hand it down more truthfully to posterity.", [
          ["Petis", "ask|request|beg|seek|want|demand|desire|require|urge|beseech|entreat|petition", "pres"],
          ["ut tibi avunculi mei", "that|so that & you|to you|for you & uncle & my", "pur"],
          ["exitum scribam,", "death|end|departure|exit|demise|way out|passing|outcome|fate|going out & write|record|describe|put down|compose|set down", "pur", "scribam: subjunctive in an ut-clause after petis"],
          ["quo verius", "so that|in order that|whereby|by which|that thereby|that therefore|as that & more truthfully|more truly|more accurately|more faithfully|more correctly|truthfully|more honestly|more reliably|more exactly|in a truer way|more authentically", "pur", "quo + comparative: purpose clause, ‘so that more…’"],
          ["tradere posteris", "hand|pass|transmit|deliver|relate|report|bequeath|record|convey|give & down|on|over|to posterity|to descendants|future generations|posterity|those who come after|later generations|descendants|those to come|successors", "inf"],
          ["possis.", "can|could|be able|may|might", "pur"],
        ]),
      ]),

    P("cicero-milo-laws", 2, "Laws Fall Silent in War", "Cicero", "Pro Milone 11", "52 BC", "h",
      "A line from Cicero’s defense of a man who killed his political enemy. It is now a standard slogan in debates about emergencies.",
      [
        S("For the laws fall silent among arms.", [
          ["Silent enim", "silent|quiet|are silent|are mute|fall silent|keep silent|are still|become silent|hush|be silent|are hushed & for|indeed|because|since", "pres", "silere: ‘to be silent’"],
          ["leges", "law*", "nom"],
          ["inter arma.", "among|amid|between|in the midst of|during|in & arms|weapons|war|warfare|battle|fighting", "prep"],
        ]),
      ], "Cicero said this in 52 BC, when the court was ringed with soldiers because of the riots after the killing of Clodius."),

    P("cicero-old-age-hope", 2, "Hope for Another Year", "Cicero", "De Senectute 24", "44 BC", "h",
      "Cato, in Cicero’s dialogue, says that no one is so old that he doesn’t hope to live another year.",
      [
        S("No one is so old that he does not think he can live another year.", [
          ["Nemo enim", "no one|nobody|none|no man|not anyone", "pron"],
          ["est tam senex", "so|such & old|aged|elderly|ancient|advanced in years|old man|old a man", "adj"],
          ["qui se", "that|who|as to & himself|oneself|he|himself", "res", "qui + subjunctive: result clause, ‘so old that he…’"],
          ["annum non putet", "year|twelve months & not|never|no & think|suppose|believe|consider|reckon|expect|imagine|feel|judge|deem", "res"],
          ["posse vivere.", "can|be able|could|possible|may & live|survive|last|remain alive|go on living|stay alive|exist|carry on", "inf"],
        ]),
      ]),

    P("sallust-venal-rome", 2, "A City for Sale", "Sallust", "Bellum Iugurthinum 35.10", "c. 41 BC", "h",
      "The Numidian king Jugurtha, leaving Rome after buying off its senators, supposedly looked back at the city. Sallust’s sentence is bitter and short.",
      [
        S("He is said to have said, looking back on leaving the city, that Rome was a venal city and soon to perish, if it found a buyer.", [
          ["Urbem venalem", "city|rome|town & for sale|venal|purchasable|up for sale|that can be bought|corrupt|for sale to the highest bidder|able to be bought|available for purchase|ready to be sold|on sale|bribable|mercenary|bought|sold", "acc", "venalem: ‘for sale’, agrees with urbem"],
          ["et mature", "and|also & soon|quickly|swiftly|speedily|early|presently|in due course|before long|promptly|shortly|in good time|rapidly", "adv"],
          ["perituram,", "perish|fall|die|go to ruin|collapse|be destroyed|be ruined|be lost|doomed|about to perish|destined to perish|going to perish|likely to perish|bound to perish|sure to perish|ready to perish|fated to perish|set to perish|certain to perish|about to fall|about to die|soon to perish|to perish|going to fall|going to die", "fp", "peritura: future participle, ‘about to perish’"],
          ["si emptorem", "if|should|if only & buyer|purchaser|customer|bidder", "cond", "si + future perfect in sense"],
          ["invenerit.", "find|found|come across|get|obtain|discover|chance upon|locate|come upon|secure|meet", "futpf"],
        ]),
      ], "Sallust reports this as Jugurtha’s parting remark. The Latin is an indirect statement: ‘(that) the city (was) for sale and soon to perish’."),

    P("livy-romulus-remus", 2, "So Perish Whoever Leaps My Walls", "Livy", "Ab Urbe Condita 1.7.2", "c. 27 BC", "h",
      "The founding of Rome ends in a murder. A short line spoken by Romulus, with a future tense and a subordinate clause.",
      [
        S("So, then, may whoever else leaps over my walls perish!", [
          ["Sic deinde,", "so|thus|thus then|in this way|even so|just so & then|henceforth|from now on|afterwards|next|thereafter|hereafter|in the future|in future", "adv"],
          ["quicumque alius", "whoever|whosoever|anyone who|any who|whatever|any|whoever else|whichever & other|else|another|different", "rel"],
          ["transiliet", "leap*|jump*|vault*|cross*|spring*|bound*|skip*|clear*|hop*|hurdl*|step*", "fut"],
          ["moenia mea!", "wall*|fortification*|rampart*|defen[sc]es & my|mine", "acc"],
        ]),
      ], "Livy gives two versions of the story. In the more popular, Romulus kills his twin brother Remus after Remus jumps over the half-built walls in mockery."),

    P("suetonius-vespasian-quips", 2, "Money Doesn’t Smell", "Suetonius", "Divus Vespasianus 23", "c. AD 121", "h",
      "Vespasian’s dry sense of humor, in two quips: the urine tax, and his last words.",
      [
        S("He held the money from the first installment up to his son’s nose and asked whether it offended him with its smell.", [
          ["Pecuniam", "money|cash|coins|coin|funds|the money|it|wealth|sum", "acc"],
          ["ex prima pensione", "first|initial|the first & installment|instalment|payment|payout|portion|collection|instalments|installments|dues|proceeds|tax|rent|rental", "prep"],
          ["admovit ad nares,", "held|moved|brought|put|placed|lifted|raised|applied|pressed & up|to|near|toward|towards|against|under & nose|nostrils|nostril|noses", "pf"],
          ["sciscitans", "ask*|inquir*|enquir*|question*|wondering|wanting to know|demanding|querying|checking|testing|sounding out", "pa"],
          ["num odore offenderetur;", "whether|if|surely not|if it & smell|odor|odour|scent|stench|stink|reek & offend*|disgust*|displeas*|bother*|upset*|disturb*|repel*", "iq", "num + subjunctive: indirect question expecting ‘no’"],
        ]),
        S("‘And yet,’ he said, ‘it comes from urine.’", [
          ["Atquin,", "and yet|yet|but|nevertheless|still|but yet|and still|all the same|even so|however", "adv"],
          ["inquit,", "said|he said|says|he says|remarked", "pf"],
          ["e lotio est.", "urine|piss|lotium|bathwater|wash|stale|from|it comes|it is|it's", "prep", "lotium: stale urine, used by Roman laundrymen"],
        ]),
      ], "The whole line is a good example of Suetonius’s habit of quoting a good one-liner."),

    P("horace-fable-about-you", 2, "The Story Is About You", "Horace", "Satires 1.1.69–70", "35 BC", "f",
      "Horace on greed, and on the human talent for seeing it in other people. The punchline is addressed to the reader.",
      [
        S("Why are you laughing?", [
          ["Quid rides?", "why|what & laugh*|are you laughing|do you laugh|smile|are you smiling|do you smile|are you amused|chuckle|giggle|mock|scoff|jeer", "quest", "quid: ‘why?’, literally ‘in what respect’"],
        ]),
        S("With the name changed, the story is about you.", [
          ["Mutato nomine", "name|title|label & changed|altered|different|swapped|exchanged|substituted|switched|with the change", "abs", "ablative absolute: ‘the name having been changed’"],
          ["de te", "you|yourself|thee|you yourself|about you|of you|concerning you|regarding you|in reference to you|on you|to you|that you|as for you", "prep"],
          ["fabula narratur.", "story|tale|fable|play|narrative|myth|legend|account|drama|gossip|talk|fiction & told|narrated|related|recounted|being told|is told|is being told|is narrated|is related|is recounted|is spoken|is about|concerns", "pres.p", "narratur: present passive, ‘is told’"],
        ]),
      ]),

    P("catullus-13-dinner", 2, "Bring the Dinner, I’ll Bring the Perfume", "Catullus", "Carmen 13.1–5", "c. 55 BC", "f",
      "A dinner invitation to a friend. The catch is that the host is broke and the guest has to bring the meal. Catullus then promises something better.",
      [
        S("You will dine well at my house, Fabullus, in a few days, if the gods favor you,", [
          ["Cenabis bene,", "dine|eat|have dinner|feast|have supper|sup & well|nicely|splendidly|excellently|handsomely|richly|lavishly|sumptuously", "fut"],
          ["mi Fabulle,", "my|dear & fabullus", "voc"],
          ["apud me", "at|with|in|chez|by & me|my house|my place|my home|my", "prep", "apud me: ‘at my place’"],
          ["paucis, si tibi di favent, diebus,", "few|several|couple|some & if & you & gods|god & favor*|favour*|are kind|help|support|are friendly|smile|are well-disposed|are on your side|look kindly & days", "abl.t", "paucis diebus: ablative of time"],
        ]),
        S("if you bring with you a good and big dinner.", [
          ["si tecum attuleris", "if & with you|along|along with you|with yourself|yourself & bring|brought|bear|carry|fetch|supply|provide|contribute", "futpf", "attuleris: future perfect — ‘if you will have brought’"],
          ["bonam atque magnam cenam,", "good|fine|nice|excellent|tasty & big|large|great|ample|generous|grand|rich|huge|abundant & dinner|meal|supper|feast|banquet", "acc"],
        ]),
      ], "The poem goes on to say that Fabullus should also bring wine, wit and laughter. Catullus says that his own purse is full of cobwebs. In return he will give Fabullus some perfume that Venus and the Cupids have given his girlfriend, so fragrant that Fabullus will ask the gods to turn him into a nose."),
  ]);
})();

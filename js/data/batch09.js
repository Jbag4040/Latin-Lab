(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ EXPERT · Horace, Lucretius and the elegists ═════════════ */
    P("horace-pyrrha", 4, "Who Is the Slim Boy in the Rose Bed?", "Horace", "Odes 1.5.1–4", "23 BC", "f",
      "Horace asks his former lover Pyrrha who her new boyfriend is. A single question with the answer implied: a doomed one.",
      [
        S("What slender boy, soaked in liquid perfumes, presses you amid many a rose, Pyrrha, in a pleasant grotto?", [
          ["Quis multa gracilis", "who|what & many|much|a lot of|numerous & slender|slim|graceful|thin|elegant|delicate|trim", "quest"],
          ["te puer", "you & boy|youth|lad|young man|stripling", "nom"],
          ["in rosa", "rose*|bed of roses", "abl.p"],
          ["perfusus", "soaked|drenched|steeped|bathed|sprinkled|drowned|doused|dripping|saturated|anointed|flooded|wet|moistened|sprayed|dipped|covered|splashed", "pp"],
          ["liquidis urget odoribus", "liquid|fluid|clear|flowing|pure|moist|runny & press*|court*|woo*|embrace*|urge*|hug*|harass*|crowd*|pursue* & perfume*|scent*|fragrance*|odor*|odour*|aroma*", "pres"],
          ["grato, Pyrrha, sub antro?", "pleasant|pleasing|welcome|agreeable|charming|lovely|nice|cool|grateful|delightful & pyrrha & grotto|cave|cavern|den|bower", "voc"],
        ]),
      ]),

    P("horace-spring-returns", 4, "The Snows Have Fled", "Horace", "Odes 4.7.1–3", "13 BC", "f",
      "A spring poem that ends in a lesson about death. The first lines are a sequence of three short clauses, each with its own subject.",
      [
        S("The snows have fled, already the grass is returning to the fields and the leaves to the trees.", [
          ["Diffugere nives,", "fled|flee|fled away|have fled|have vanished|have scattered|have dispersed|have run away|have melted away|scattered|dispersed|vanished|disappeared & snow*", "pf", "diffugere = diffugerunt"],
          ["redeunt iam gramina campis", "return*|come back|coming back|are back|going back|go back & now|already & grass*|turf|herbage|green & field*|plain*", "pres"],
          ["arboribusque comae.", "tree* & leaves|foliage|hair|tresses|locks|leafy|greenery|branches", "nom", "comae: ‘hair’, used poetically of leaves"],
        ]),
      ]),

    P("horace-the-just-man", 4, "The Just and Steadfast Man", "Horace", "Odes 3.3.1–4", "23 BC", "f",
      "A statement of Stoic steadiness: neither a mob nor a tyrant shakes the right-thinking man. One sentence with four negative constructions.",
      [
        S("The man who is just and firm in his purpose is not shaken in his solid mind by the passion of citizens demanding wrong things, nor by the face of a threatening tyrant.", [
          ["Iustum et tenacem", "just|upright|righteous|fair|honest & firm|tenacious|steadfast|stubborn|resolute|steady|persistent|unyielding", "adj"],
          ["propositi virum", "purpose|resolve|aim|determination|intention|goal|resolution|design|plan & man|hero", "gen", "tenacem propositi: genitive of respect"],
          ["non civium ardor", "not|nor & citizen*|fellow-citizen* & passion|ardor|ardour|heat|fury|zeal|rage|fervor|fervour|frenzy|violence", "nom"],
          ["prava iubentium,", "wrong|crooked|perverse|bad|wicked|twisted|evil|corrupt|base|improper|unjust|distorted & order*|command*|demand*|bid*|urging|ordering|commanding|demanding", "pa"],
          ["non vultus instantis tyranni", "not|nor & face|look|expression|countenance|glare|scowl|frown|threatening look & threatening|menacing|pressing|looming|insistent|urgent|bearing down|impending|imminent|hostile|standing over|insistent|fierce|ominous & tyrant|despot", "nom"],
          ["mente quatit solida,", "mind|spirit|heart|soul|purpose|resolve & shake*|shatter*|rock*|disturb*|unsettle*|stir*|move*|agitate*|jolt* & solid|firm|steady|unshaken|sound|unyielding|unwavering|steadfast|strong|unshakable|unshakeable|stable|resolute", "pres"],
        ]),
      ]),

    P("horace-nobody-content", 4, "Why Is No One Content?", "Horace", "Satires 1.1.1–3", "35 BC", "f",
      "Horace opens the Satires with a question to his patron: why does nobody live content with the lot he got? A sentence with two nested alternative clauses.",
      [
        S("How does it happen, Maecenas, that nobody lives content with that lot which reason has given him or chance has thrown in his way?", [
          ["Qui fit,", "how|why & happen*|come about|is it|does it come|comes about|is it that|does it happen|occur*", "pres", "qui fit ut: ‘how does it come about that’"],
          ["Maecenas,", "maecenas", "voc"],
          ["ut nemo,", "that|so that|how & nobody|no one|no man|none", "res"],
          ["quam sibi sortem", "which|that|whichever|what & him|himself|for himself|to himself|for themselves & lot|portion|fate|station|condition|share|destiny|position|fortune|allotment", "rel"],
          ["seu ratio dederit", "reason|calculation|choice|judgment|judgement|plan|design|deliberation|logic|intelligence & given|gave|dealt|assigned|allotted|granted|bestowed", "pf", "dederit: perfect subjunctive in a subordinate clause within a result clause"],
          ["seu fors obiecerit,", "or|or whether|or if & chance|fortune|luck|accident|fate|hazard & thrown|cast|offered|presented|put|placed|thrust|exposed|tossed|flung|hurled|put in his way|thrown in his way|cast in his way|set|set in his way", "pf"],
          ["illa contentus vivat?", "content*|satisfied|happy|pleased|at peace|satisfied with|happy with|content with|contented|well-pleased & live*|lives|spend* his life|pass* his life", "pres"],
        ]),
      ]),

    P("horace-nil-admirari", 4, "To Be Astonished at Nothing", "Horace", "Epistulae 1.6.1–2", "c. 20 BC", "f",
      "Horace’s advice to Numicius: the one thing that can make and keep a man happy is not to be amazed by anything. A nearly Stoic line with an irony: it is itself rather admirable.",
      [
        S("To marvel at nothing is almost the one thing, Numicius, and the only thing that can make and keep a man happy.", [
          ["Nil admirari", "nothing|no thing|not & marvel|wonder|admire|be astonished|be amazed|be surprised|be impressed|be awed|be struck|be moved|be dazzled|be startled", "inf", "admirari: deponent infinitive, subject of est"],
          ["prope res est una,", "almost|nearly|virtually|practically|all but|just about|pretty much|about & thing|matter|item & one|only|single|sole|alone", "pred"],
          ["Numici,", "numicius", "voc"],
          ["solaque quae possit", "only|alone|sole|solely|single & which|that|what|one which|the one & can|may|be able|could|is able|might|would be able", "rels", "possit: subjunctive in a relative clause of characteristic"],
          ["facere et servare beatum.", "make|do|render|cause|create|produce|bring|fashion|build & keep|preserve|maintain|protect|save|retain|hold|guard|sustain|safeguard & happy|blessed|fortunate|prosperous|blissful|contented|well-off|lucky|blest", "inf"],
        ]),
      ]),

    P("lucretius-temples-serene", 4, "The Serene Temples of the Wise", "Lucretius", "De Rerum Natura 2.7–10", "c. 55 BC", "f",
      "The philosopher’s view from the top: nothing is sweeter than to hold the lofty, serene temples of the wise and to look down on those who wander. Lucretius’s image for Epicurean calm.",
      [
        S("But nothing is sweeter than to hold the lofty, serene temples well fortified by the teaching of the wise.", [
          ["sed nihil dulcius est", "but|yet|and & nothing|no thing & sweeter|more pleasant|more delightful|more pleasing|more agreeable|more welcome|more delicious|nicer|more charming|more attractive|more enjoyable|better|more satisfying & is", "cmp"],
          ["bene quam munita tenere", "well|nicely|thoroughly & than|as & fortified|defended|protected|guarded|strengthened|secured|fenced|walled|strongly built|fortify|built|made safe|shielded|reinforced & hold|possess|occupy|inhabit|keep|have|dwell in|take possession of", "inf", "bene munita: ‘well fortified’, agrees with templa"],
          ["edita doctrina", "lofty|high|raised|elevated|towering|exalted|prominent|rising|eminent|aloft|set on high|set high|towering & teaching|doctrine|learning|instruction|wisdom|philosophy|science|education|knowledge|lore", "abl.m"],
          ["sapientum", "wise|wise men|of the wise|sages|philosophers|the wise|wise people|wisdom|learned|sage|intelligent", "gen"],
          ["templa serena,", "temple*|precinct*|sanctuar*|shrine*|region*|quarter*|regions & serene|calm|peaceful|tranquil|clear|bright|cloudless|placid|untroubled|quiet|unclouded|undisturbed", "acc"],
        ]),
      ]),

    P("catullus-3-sparrow", 4, "Mourn, O Venuses and Cupids", "Catullus", "Carmen 3.1–4", "c. 55 BC", "f",
      "A funeral poem for a pet sparrow: a great deal of grief, a lot of irony and some of the tenderest lines in Latin.",
      [
        S("Mourn, O Venuses and Cupids, and all the more refined people there are: my girl’s sparrow is dead, the sparrow, my girl’s delight.", [
          ["Lugete,", "mourn|grieve|lament|weep|weep for|be sad|sorrow|cry|bewail", "imp"],
          ["o Veneres Cupidinesque,", "venus*|venuses & cupid*", "voc"],
          ["et quantum est hominum", "and|also & as many|all|as much|so many|however many|however much|as much as|all that|whatever|every one|all the & men|people|humans|human beings|persons|folk", "gen.pt", "quantum est hominum: ‘as much of men as there is’"],
          ["venustiorum:", "refined|elegant|charming|graceful|tasteful|cultured|sophisticated|more refined|more elegant|more charming|more graceful|more tasteful|more cultured|more sophisticated|more delicate|finer|more civilized|civilised|lovelier|prettier|more polished|more urbane|more witty|more delightful|more lovable|more attractive|more beautiful|more witty|more sensitive|more refined", "cmp", "venustiorum: comparative, ‘more refined’, ‘more charming’"],
          ["passer mortuus est", "sparrow & dead|died|is dead|has died|lifeless", "pred"],
          ["meae puellae,", "my & girl|girlfriend|mistress|sweetheart|lady|love|darling|lass", "gen"],
          ["passer, deliciae", "sparrow & delight|darling|pet|joy|favorite|favourite|treasure|plaything|toy|pleasure|sweetheart|fancy|amusement|apple of her eye|love|dear|sweet", "app"],
          ["meae puellae,", "my & girl|girlfriend|mistress|sweetheart|lady|love|darling|lass", "gen"],
        ]),
      ]),

    P("catullus-70-wind-and-water", 4, "Written in Wind and Running Water", "Catullus", "Carmen 70", "c. 55 BC", "f",
      "A four-line poem about promises. The conclusion has become one of the most quoted lines in Latin love poetry.",
      [
        S("My woman says she would rather marry no one than me, not even if Jupiter himself asked her.", [
          ["Nulli se dicit", "no one|nobody|none|no man|no other & herself|she|says|said & say*|claim*|declare*|states|tell*", "pres"],
          ["mulier mea", "woman|lady|girl|girlfriend|wife|mistress|lover & my|mine", "nom"],
          ["nubere malle", "marry|wed|be married|be wedded|take a husband & prefer|rather|would rather|wish rather|more willing|wants more", "inf", "malle: from malle, ‘to prefer’"],
          ["quam mihi,", "than|as|rather than & me|to me|my", "adv"],
          ["non si se", "not|never|no & if & herself|she|her", "cond"],
          ["Iuppiter ipse petat.", "jupiter|jove & himself|in person|even|very & ask*|seek*|court*|woo*|pursue*|beg*|demand*|want*|request*|beseech*", "opt", "petat: present subjunctive in a future-less-vivid condition"],
        ]),
        S("She says it: but what a woman says to a passionate lover should be written in wind and running water.", [
          ["Dicit:", "says|said|says so|she says|she says it|so she says|she claims|claims|tells|speaks", "pres"],
          ["sed mulier cupido", "but|yet & woman|lady|girl|female & passionate|eager|desirous|longing|lovesick|lustful|ardent|in love|amorous|fond|craving|eager|smitten|infatuated|desiring", "adj"],
          ["quod dicit amanti,", "what|which|that|whatever & says|speaks|tells|said & lover|the lover|one who loves|loving|in love|one in love|man in love", "rel"],
          ["in vento et rapida", "wind|breeze|air|gale & rapid|swift|quick|fast|running|racing|flowing|rushing|hurrying|speeding|turbulent|rushing|hurried", "abl.p"],
          ["scribere oportet aqua.", "write|written|to be written|should be written|ought to be written|must be written|it is right to write|one ought to write & should|ought|must|it is proper|it is fitting|it is right|one should|one ought|needs|need|it behooves|it behoves|proper|fitting|right & water|stream|flowing water|running water|waters", "inf", "oportet + infinitive: ‘it is fitting’"],
        ]),
      ]),

    P("tibullus-others-wealth", 4, "Let Another Pile Up Gold", "Tibullus", "Elegies 1.1.1–4", "c. 27 BC", "f",
      "Tibullus’s first poem declares his plan to live simply: others can fight wars and hoard gold, he will take his rest. A sentence with a jussive subjunctive and a relative clause of characteristic.",
      [
        S("Let someone else heap up wealth for himself with yellow gold and hold many acres of cultivated soil, whom constant toil terrifies with an enemy near, whose sleep the war-trumpet’s blast drives away.", [
          ["Divitias alius", "riches|wealth|treasure|fortune|rich & someone else|another|other|some other|someone|another man|let another|let someone else", "acc"],
          ["fulvo sibi congerat auro", "yellow|golden|tawny|fulvous|gold-colored|reddish|tawny-gold|gleaming & for himself|himself|to himself|for himself & heap|pile|gather|amass|accumulate|collect|stack|hoard|build up|store up|lay up|bring together & gold", "opt", "congerat: jussive subjunctive, ‘let him heap up’"],
          ["et teneat", "and & hold|possess|occupy|keep|own|have|retain|take|cultivate", "opt"],
          ["culti iugera multa soli,", "cultivated|tilled|farmed|worked|fertile|ploughed|plowed|developed|arable & acre*|iugera|jugera|plot*|field*|land & many|much|a lot of|numerous|large & soil|land|ground|earth", "acc", "iugerum: a Roman measure of land (about 5/8 of an acre)"],
          ["quem labor adsiduus", "whom|that|which|him & toil|labor|labour|work|effort|exertion|trouble & constant|continual|incessant|unremitting|ceaseless|assiduous|unceasing|persistent|steady|endless|unending|perpetual|relentless|sustained|unbroken", "rel"],
          ["vicino terreat hoste,", "near|nearby|neighboring|neighbouring|close|adjacent|at hand & terrif*|frighten*|scar*|alarm*|daunt*|terroriz*", "opt", "terreat: subjunctive of characteristic: ‘the kind who…’"],
          ["Martia cui somnos", "martial|of mars|military|war|war's|warlike|of war & whose|to whom|for whom|whom & sleep|slumber|rest|dreams", "dat"],
          ["classica pulsa fugent.", "trumpet*|bugle*|clarion|blast*|horn* & drive*|put* to flight|scare*|chase*|banish*|flee*|dispel*|rout*|driv*", "fut"],
        ]),
      ]),

    P("juvenal-poverty-hindrance", 4, "Poverty Stands in the Way", "Juvenal", "Satires 3.164–165", "c. AD 115", "h",
      "Juvenal’s Umbricius explains why he is leaving Rome: honest men with little money cannot rise there. A compact epigram with an ablative of cause and a relative clause.",
      [
        S("With difficulty do those rise whose virtues are blocked by narrow means at home.", [
          ["Haud facile", "with difficulty|hardly|scarcely|barely|not easily|only with difficulty|not readily|rarely", "adv", "haud facile: litotes, ‘not easily’"],
          ["emergunt", "rise|emerge|come up|get ahead|advance|surface|come out|escape|struggle up|climb|make progress|make their way|get out|raise themselves|rise up|come forth|break out|get on|prosper|succeed|get clear", "pres"],
          ["quorum virtutibus", "whose|of whom|those whose|those of whom|whose qualities|whose virtues|whose merits & virtue*|merit*|worth|quality|qualities|excellence|abilities|talent*|goodness|character|courage|valor|valour|skills", "rel"],
          ["obstat", "block*|stand* in the way|hinder*|obstruct*|hamper*|impede*|prevent*|oppose*|stop*|check*|thwart*|get in the way|restrict*|limit*|hold* back|bar*|are an obstacle|is an obstacle|stand* in the way of", "pres", "obstare + dative"],
          ["res angusta domi.", "means|circumstances|fortune|property|resources|estate|poverty|straitened|affairs|situation|household & narrow|slender|limited|small|scanty|poor|straitened|restricted|tight|cramped|scant|meager|meagre|constricted|modest|lean & home|at home|household|domestic", "nom"],
        ]),
      ]),
  ]);
})();

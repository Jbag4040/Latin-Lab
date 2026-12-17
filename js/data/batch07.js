(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ EXPERT · prose and later Latin ═════════════ */
    P("caesar-germans-differ", 4, "How the Germans Differ", "Julius Caesar", "De Bello Gallico 6.21.1", "c. 50 BC", "h",
      "Caesar contrasts Gallic and German customs: no druids, no sacrifices. The sentences are short, but the relative clause of characteristic is worth noticing.",
      [
        S("The Germans differ greatly from this custom.", [
          ["Germani multum", "german*|germans & much|greatly|a lot|very|considerably|widely|far|very much|a great deal|vastly|markedly|a good deal", "nom"],
          ["ab hac consuetudine", "from & this|that|such|the & custom|habit|practice|way|usage|tradition|convention|manner|way of life", "prep"],
          ["differunt.", "differ*|are different|diverge*|vary|varies|are unlike|are dissimilar|are far from", "pres"],
        ]),
        S("For they have neither druids who preside over sacred matters, nor are they keen on sacrifices.", [
          ["Nam neque druides habent,", "for|because|since & neither|nor|not|no & druid* & have|possess|own|keep", "pres"],
          ["qui rebus divinis praesint,", "who|that|which & thing*|matter*|affair*|rite*|ceremon* & divine|sacred|religious|holy & preside|oversee|direct|have charge|be in charge|be over|are in charge|take charge|have oversight|supervise|lead|officiate|take care|have authority|govern|control|preside over", "rels", "praesint: subjunctive in a relative clause of characteristic, ‘of the sort to preside’"],
          ["neque sacrificiis student.", "nor|neither|not|no & sacrific*|offerings & keen|eager|zealous|devoted|devote|interested|care|study|take trouble|pay attention|pursue|bother|concerned|attend|dedicated|strive|are eager|engage|go in for|give attention|apply|diligent", "pres", "studere takes the dative"],
        ]),
      ]),

    P("caesar-vercingetorix", 4, "Vercingetorix Takes Command", "Julius Caesar", "De Bello Gallico 7.4.1", "c. 50 BC", "h",
      "The introduction of Caesar’s greatest opponent in Gaul. A sentence with a string of appositives and a chain of subordinate clauses behind it.",
      [
        S("Vercingetorix, son of Celtillus, an Arvernian, a young man of the highest influence, whose father had held the leadership of the whole of Gaul and, for that reason, because he aimed at kingship, had been killed by his state, summoned his dependents together and easily fired them up.", [
          ["Vercingetorix,", "vercingetorix", "nom"],
          ["Celtilli filius,", "son & celtillus", "app"],
          ["Arvernus,", "arvernian|arvernus|arverni|an arvernian|from the arverni|of the arverni|of the arvernian tribe|arvernan", "app"],
          ["summae potentiae adulescens,", "highest|greatest|supreme|utmost|great & power|influence|authority|might|clout & young man|youth|young|youngster|adolescent", "app", "summae potentiae: genitive of quality, ‘of the highest power’"],
          ["cuius pater", "whose|of whom & father", "rel"],
          ["principatum Galliae totius", "leadership|supremacy|primacy|first place|chief place|principate|head|rule|command|dominion|first rank|chief position|sovereignty|pre-eminence|preeminence|power & gaul & whole|entire|all", "acc"],
          ["obtinuerat", "held|had held|possessed|had possessed|had|obtained|had obtained|maintained|had maintained|kept|had kept|occupied|had occupied|retained|had retained|had gained|gained|won|had won|had secured|secured|had attained|attained", "plpf"],
          ["et ob eam causam", "because of|on account of|for|for this|for that|on this account & this|that|reason|cause", "prep"],
          ["quod regnum appetebat,", "because|since|as|that & kingship|kingdom|monarchy|royal power|kingly power|throne|crown|royalty & aimed|sought|aspired|desired|coveted|grasped|reached|strove|was aiming|was seeking|was aspiring|was trying|craved|longed|wanted", "conj"],
          ["ab civitate erat interfectus,", "state|tribe|community|city|citizens|people|citizenry|own people & killed|slain|murdered|put to death|executed|assassinated|slaughtered", "plpf"],
          ["convocatis suis clientibus", "summoned|called together|assembled|convened|gathered|convoked|having summoned|having called|having assembled & his|own & clients|dependents|dependants|retainers|followers|adherents|vassals|supporters|liegemen", "abs"],
          ["facile incendit.", "easily|readily|without difficulty & fired|inflamed|incited|kindled|stirred|roused|excited|fired up|set on fire|stirred up|aroused|inspired|incensed|ignited|moved|enflamed|set ablaze|inspired", "pf"],
        ]),
      ], "Caesar notes that Vercingetorix had no trouble persuading his men, and the revolt of 52 BC began. Within a year he was besieged in Alesia, and in the end he surrendered to Caesar."),

    P("livy-what-to-observe", 4, "What to Look For", "Livy", "Ab Urbe Condita, Praefatio 9", "c. 27 BC", "h",
      "Livy tells his reader what to look for in the history that follows: the lives, the customs, and the arts by which the Roman empire was won. A sentence with an indirect question and a chain of subordinate clauses.",
      [
        S("Let each reader, I ask, eagerly direct his mind for himself to these things: what life, what customs there were, through what men and by what arts the empire was won and increased, at home and in war.", [
          ["Ad illa", "to|toward|towards|for|at|on|upon & those|these|the following|the things|those things|them", "prep"],
          ["mihi pro se quisque", "me|for me|my|i & each|everyone|every one|every man|everybody & for himself|for himself|according to his strength|on his own|himself|for his part|individually|personally", "pron"],
          ["acriter intendat animum,", "keenly|eagerly|sharply|attentively|closely|intently|earnestly|vigorously|strenuously|zealously|carefully|with keen attention|fiercely|actively|acutely|with all his might & direct|turn|apply|bend|focus|aim|fix|stretch|strain|exert|devote|set|give|pay|bring & mind|attention|spirit|thought|intellect", "opt", "intendat: jussive subjunctive, ‘let him direct’"],
          ["quae vita,", "what|which & life|way of life|existence|living|manner of life", "iq"],
          ["qui mores fuerint,", "what|which|what kind of & customs|morals|ways|character|conduct|habits|manners|traditions|practices|values|behavior|behaviour & were|had been|there were|existed", "iq"],
          ["per quos viros", "through|by|by means of & whom|which|what & men|persons|heroes|leaders|people", "iq"],
          ["quibusque artibus", "and|also & by|through|with & what|which|whose & arts|skills|methods|means|practices|qualities|talents|policies|ways|policies|craft|crafts", "abl.m"],
          ["domi militiaeque", "at home|home|in peace|peace & in war|war|abroad|on campaign|military|in the field|in the army|on service|military service|in the field|in battle|in the service|campaigning", "loc", "domi militiaeque: ‘at home and in the field’ (locatives)"],
          ["et partum et auctum", "won|gained|acquired|got|obtained|secured|created|produced|made & increased|extended|enlarged|expanded|grown|augmented|magnified|strengthened|developed|added to", "pp", "partum: from parere, ‘to get’"],
          ["imperium sit.", "empire|dominion|power|rule|command|sway|supremacy|sovereignty", "nom"],
        ]),
      ]),

    P("tacitus-germans-pure", 4, "A Pure and Unmixed People", "Tacitus", "Germania 4.1", "AD 98", "h",
      "Tacitus on the origins of the Germans: a long sentence of indirect statement. His theory is ethnographically dubious, and ideologically shaped.",
      [
        S("I myself agree with the opinions of those who think that the peoples of Germany, not tainted by intermarriage with other nations, have existed as a distinct, pure people, like only itself.", [
          ["Ipse eorum opinionibus accedo", "i myself|myself|i|personally & agree|assent|join|go along|side|accede|support|concur|share|come over|hold with|am inclined|adhere|subscribe|am of the view|am of the opinion|go with|incline & opinion*|view*|belief*|judgment*|judgement*|idea*|theor*", "pres"],
          ["qui Germaniae populos", "who|those who|the people who|men who|they who & germany & people*|nation*|tribes|races", "rel"],
          ["nullis aliarum nationum", "no|none|not any|without any|not|never|by none|by no & other|another|of other|of the other & nation*|people*|tribe*|races", "abl.i"],
          ["conubiis infectos", "intermarriage*|marriage*|marriages|intermarriages|wedlock|unions|marital alliances|mixed marriages|connubium|connubia|alliances & tainted|infected|polluted|contaminated|stained|defiled|corrupted|mixed|sullied|blemished|affected|marred|tinged|adulterated|spoiled", "pp"],
          ["propriam et sinceram", "distinct|separate|peculiar|own|particular|unique|independent|individual|special|distinctive|proper & pure|unmixed|unadulterated|genuine|sincere|uncontaminated|unalloyed|clean|true|untainted|unblemished|undiluted", "adj"],
          ["et tantum sui similem", "only|alone|solely|so|just|merely & like|similar|resembling|alike & itself|themselves|its own|only itself|their own|selves|himself|oneself", "adj", "similis + genitive: ‘like itself’"],
          ["gentem extitisse", "people|nation|race|tribe|stock|folk & exist*|be*|stood out|arisen|arose|emerged|come into being|appeared|originated|been|have been|have existed|have arisen|have emerged|to have existed", "inf", "exstitisse: perfect infinitive, ‘to have existed’"],
          ["arbitrantur.", "think|believe|consider|judge|suppose|hold|reckon|deem|imagine|regard|opine|are of the opinion|are of the view|take|feel|maintain", "dep", "arbitrari: deponent verb"],
        ]),
      ], "Tacitus is writing ethnography with an eye on Rome. Later centuries misused this chapter. His claim is a rhetorical one: it is not backed by any serious evidence, and modern historians reject it."),

    P("pliny-nh-god-helps", 3, "To Help Is to Be a God", "Pliny the Elder", "Naturalis Historia 2.18", "AD 77", "h",
      "Pliny the Elder’s definition of divinity: a short claim in a book on the nature of the cosmos, about men helping each other.",
      [
        S("For a mortal to help a mortal: this is a god, and this is the road to eternal glory.", [
          ["Deus est", "god|deity|divine|a god|divinity & is", "pred"],
          ["mortali iuvare mortalem,", "mortal & help|assist|aid|support|benefit|succor|succour|relieve|serve|lend a hand|to help|to assist|to aid|helping|assisting|aiding|supporting|supporting|to support|to benefit|to relieve", "inf", "mortali: dative; iuvare: infinitive as subject"],
          ["et haec", "and|also & this|that|here|it", "pron"],
          ["ad aeternam gloriam via.", "to|toward|towards|for|leading & eternal|everlasting|undying|immortal|perpetual|endless|timeless|enduring & glory|fame|renown|honor|honour & way|road|path|route|highway|course|street|avenue", "nom"],
        ]),
      ]),

    P("cicero-lamb-wolf", 3, "A Splendid Guardian of the Sheep", "Cicero", "Philippics 3.27", "44 BC", "h",
      "A sarcastic exclamation about Antony’s protection of Rome. A piece of invective in one line.",
      [
        S("Oh, what an excellent guardian of the sheep, as they say, a wolf!", [
          ["O praeclarum", "oh|o & excellent|splendid|marvelous|marvellous|fine|illustrious|glorious|brilliant|noble|admirable|magnificent|distinguished|outstanding|splendid|wonderful|famous|renowned|superb|remarkable", "adj"],
          ["custodem ovium,", "guardian|guard|keeper|protector|watchman|warden|shepherd|custodian|defender|watchdog & sheep|flock", "acc"],
          ["ut aiunt,", "as|just as & say|they say|people say|the saying goes|the proverb says|one says|so they say|it is said|as they say|as men say|as the saying goes|as it is said|as the proverb goes|as the saying has it|to quote|according to the saying", "adv"],
          ["lupum!", "wolf", "acc"],
        ]),
      ]),

    P("petronius-declaimers", 4, "Are the Declaimers Possessed?", "Petronius", "Satyricon 1.1", "c. AD 60", "f",
      "The first line of the Satyricon (what survives of it) is a complaint about teachers of rhetoric, made by the narrator Encolpius. The sentence is built from a question, a clause of mockery and a direct quotation.",
      [
        S("Are declaimers troubled by some other kind of madness, who shout: ‘I received these wounds for the public liberty’?", [
          ["Num alio genere", "surely not|can it be|is it that|whether|are|is|do|does|really|truly|then & other|another|different|some other|a different|some different|any other & kind|type|sort|class|variety|species", "quest", "num: a question expecting ‘no’"],
          ["furiarum", "madness|frenzy|fury|furies|rage|insanity|delirium|mania|lunacy|derangement|possession", "gen"],
          ["declamatores inquietantur,", "declaimer*|rhetorician*|orator*|speaker*|reciter*|speech-maker*|rhetoric & troubled|disturbed|tormented|vexed|disquieted|harassed|unsettled|agitated|plagued|afflicted|upset|bothered|distressed|haunted|driven", "pres"],
          ["qui clamant:", "who|those who|they who|men who & shout|cry|clamor|clamour|yell|call|scream|exclaim|bellow|roar|proclaim|declare|bawl", "pres"],
          ["haec vulnera", "these|those & wound*|injur*|scar*", "acc"],
          ["pro libertate publica", "for|on behalf of|in defense of|for the sake of|to defend|in the cause of & liberty|freedom|independence|public|common|state|republic|commonwealth & public|common|state|general|of the people|of the state|of all|of the republic|of the community|national|civic", "prep"],
          ["excepi?", "received|taken|suffered|taken|sustained|incurred|undergone|had|got|gotten|borne|endured|caught|accepted|have received|have taken|have suffered|have sustained|have incurred|have borne|have endured|have undergone|have got|have gotten|have caught|have accepted", "pf"],
        ]),
      ]),

    /* non-Perseus: later Latin */
    P("nc-genesis-dust", 3, "Dust You Are", "Vulgate (Jerome)", "Genesis 3:19", "c. AD 400", "f",
      "God’s sentence on Adam, the origin of the phrase ‘ashes to ashes, dust to dust’. A good sentence for studying the future passive and the relative clause.",
      [
        S("In the sweat of your face you shall eat bread, until you return to the earth from which you were taken: for you are dust, and into dust you shall return.", [
          ["In sudore vultus tui", "sweat|perspiration|toil & face|brow|countenance|forehead & your|thy", "prep"],
          ["vesceris pane,", "eat|feed|live on|feed on|eat of|dine & bread|food", "fut", "vesci: deponent + ablative"],
          ["donec revertaris", "until|till|as long as|till the time & return|go back|come back|turn back|revert", "cum", "donec + subjunctive: ‘until’"],
          ["in terram", "earth|ground|land|soil|dirt", "prep"],
          ["de qua sumptus es:", "from|out of|of & which|whom|where & taken|you were taken|you were made|you came|you were formed|you came from|you were drawn|you were fetched|you were picked|you were gathered|you are taken|you were created", "rel", "sumptus es: perfect passive, ‘you were taken’"],
          ["quia pulvis es,", "because|for|since & dust|ashes|powder", "conj"],
          ["et in pulverem", "and & into|to|unto & dust", "prep"],
          ["reverteris.", "return|go back|come back|turn back|revert|shall return|will return|shall go back|will go back|shall come back|will come back", "fut", "reverteris: future of the deponent-like revertor"],
        ]),
      ]),

    P("nc-luke-census", 3, "A Decree from Caesar Augustus", "Vulgate (Jerome)", "Luke 2:1–3", "c. AD 400", "h",
      "The opening of the Christmas story in Latin. A set of passive verbs and a purpose clause.",
      [
        S("Now it came to pass in those days that a decree went out from Caesar Augustus that the whole world should be registered.", [
          ["Factum est autem", "came to pass|happened|occurred|took place|it happened|it came to pass|became|came about|it came about|it occurred|it took place|was made|was done|it was made|it was done & now|but|and|however|moreover", "pf"],
          ["in diebus illis,", "day*|time*|period & those|these|that|the", "abl.t"],
          ["exiit edictum", "went out|came out|issued|was issued|went forth|came forth|was sent out|was published|was proclaimed|went|came & decree|edict|order|proclamation|ordinance|command|directive|announcement|mandate", "pf", "exiit: perfect of exire"],
          ["a Caesare Augusto,", "from|by|issued by|sent by|sent from|published by & caesar & augustus", "prep"],
          ["ut describeretur", "that|so that|in order that & registered|enrolled|counted|enumerated|written down|recorded|censused|inscribed|listed|taxed|numbered|described|be registered|be enrolled|be counted|be listed|be recorded|be taxed|be numbered|be censused|be inscribed|be enumerated|be written", "pur", "describeretur: imperfect passive subjunctive of purpose/content"],
          ["universus orbis.", "whole|entire|all|every|complete|universal & world|earth|globe|circle|empire|inhabited world|lands|sphere|universe", "nom"],
        ]),
      ]),

    P("nc-boethius-lament", 4, "Verses Once Written in Flourishing Study", "Boethius", "Consolatio Philosophiae 1, metrum 1", "c. AD 524", "f",
      "Boethius, imprisoned and awaiting execution, opens his Consolation with a complaint in verse: the poems he once wrote in joy now must be written in tears.",
      [
        S("I who once composed poems with flourishing study, am now compelled, alas, weeping, to enter sad measures.", [
          ["Carmina qui quondam", "poem*|song*|verse*|poetry & who|i who|he who & once|formerly|at one time|in the past|long ago|before|previously|in former times|in days gone by|of old|at some time", "acc"],
          ["studio florente", "study|zeal|enthusiasm|devotion|eagerness|diligence|pursuit & flourishing|blooming|thriving|prosperous|in bloom|in flower|vigorous|at its height|full of life|fresh|abounding|lively|blossoming|lush", "abl.i", "studio florente: ablative of attendant circumstances"],
          ["peregi,", "composed|completed|wrote|finished|accomplished|carried out|made|created|fashioned|produced|achieved|performed|carried through|went through|accomplished|brought to completion", "pf", "peregi: perfect of peragere"],
          ["flebilis heu", "weeping|tearful|mournful|lamentable|sorrowful|doleful|wretched|piteous|lamenting|in tears|plaintive|sad|woeful|grievous & alas|ah|woe|sadly|oh", "adj"],
          ["maestos cogor", "sad|mournful|sorrowful|gloomy|grieving|doleful|melancholy|dismal|dejected|unhappy|woeful|wretched & forced|compelled|obliged|driven|constrained|made|am forced|am compelled|am obliged|am driven|am constrained|am made", "pres"],
          ["inire modos.", "enter|begin|embark|commence|take up|go into|undertake|adopt|start|engage in|take on|set about|compose|sing|write|begin & measure*|rhythm*|meter*|metre*|strain*|mode*|tune*|verse*|song*|poem*|manner|ways|style|melody|melodies|tone|tones", "inf"],
        ]),
      ]),

    P("nc-descartes-cogito", 4, "I Think, Therefore I Am", "René Descartes", "Principia Philosophiae 1.7", "1644", "h",
      "Descartes’s most famous sentence in its Latin form: the first and surest certainty. The sentence is short, but it contains a reflexive purpose-clause pattern, and a pair of superlatives.",
      [
        S("Thus the thought ‘I think, therefore I am’ is the first and most certain of all that occurs to anyone who philosophizes in an orderly way.", [
          ["ita ut haec cogitatio,", "so|thus|in such a way|so that|so that this & this|that|the & thought|reflection|cogitation|idea|proposition", "res"],
          ["ego cogito,", "i & think|am thinking|reason|ponder|reflect", "pres"],
          ["ergo sum,", "therefore|so|hence|thus|accordingly|consequently & am|exist|i am", "be"],
          ["sit omnium prima", "be|is & all|of all & first|primary|foremost|chief|earliest", "res", "sit: subjunctive in an ut result clause"],
          ["et certissima,", "and|also & most certain|surest|most sure|most secure|most assured|most indubitable|most reliable|most evident|most reliable|most certain of all|most certain|most evident|most clear|most trustworthy|most dependable|most definite|most undoubted|most unquestionable|most trusted|most undeniable|most positive|most unshakable|most unshakeable|most fixed", "spl"],
          ["quae cuilibet ordine philosophanti occurrat.", "which|that|what & anyone|everyone|each|whoever|every one|any|any one & order|orderly|methodical|in order|in an orderly way|systematic|systematically|properly|in sequence & philosoph*|reason*|think* & occur*|come*|present*|arise*|appear*|offer*|strike*|meet*", "rels", "occurrat: subjunctive in a relative clause of characteristic"],
        ]),
      ]),

    P("nc-newton-hypotheses", 4, "I Do Not Feign Hypotheses", "Isaac Newton", "Principia, General Scholium", "1713", "h",
      "Newton explains what he has shown, what he has not, and what he refuses to guess. These two sentences are the best-known statement of the scientific method in Latin.",
      [
        S("Thus far I have explained the phenomena of the heavens and of our sea by the force of gravity, but I have not yet assigned the cause of gravity.", [
          ["Hactenus phaenomena", "thus far|so far|up to now|hitherto|until now|up till now|to this point|up to this point|as yet|heretofore & phenomena|appearances|observations|facts|phenomenon|appearances|events", "adv"],
          ["caelorum et maris nostri", "heaven*|sky|skies|celestial|the heavens & sea|ocean|tide* & our", "gen"],
          ["per vim gravitatis", "through|by|by means of|with|via|using & force|power|strength|action|effect|agency & gravity|gravitation|weight|heaviness", "prep"],
          ["exposui,", "explained|set out|set forth|expounded|exposed|described|presented|stated|laid out|laid bare|disclosed|expressed|have explained|have set out|have set forth|have expounded|have described|have presented|have stated|have laid out|accounted", "pf"],
          ["sed causam gravitatis", "but & cause|reason|origin|source & gravity|gravitation", "acc"],
          ["nondum assignavi.", "not yet|not now|yet|as yet|have not & assigned|attributed|ascribed|allocated|given|specified|determined|identified|have assigned|have attributed|have ascribed|have allocated|have given|have specified|have determined|have identified|pointed|assign|designated|appointed", "pf"],
        ]),
        S("I have not yet been able to deduce the reason for these properties of gravity from phenomena, and I do not feign hypotheses.", [
          ["Rationem vero", "reason|explanation|cause|account|ground|principle & truly|indeed|but|in truth|however|really|yet", "acc"],
          ["harum gravitatis proprietatum", "these|of these|such & gravity|gravitation|of gravity & property|properties|characteristic*|qualit*|attribute*|feature*", "gen"],
          ["ex phaenomenis", "from|out of|on the basis of|by & phenomena|appearance*|observation*|fact*|phenomenon", "prep"],
          ["nondum potui deducere,", "not yet|not now|yet|as yet|have not & been able|could|can|was able|have been able & deduce|derive|infer|draw|work out|trace|conclude|draw out|lead|bring down", "pf"],
          ["et hypotheses", "and|also & hypothes*|assumptions|speculations|conjectures|theories", "acc"],
          ["non fingo.", "not|do not|don't|never & feign|invent|frame|make up|devise|fabricate|contrive|imagine|pretend|form|fashion|devise|concoct|produce|propose", "pres"],
        ]),
      ], "Newton’s point is that he will say what the evidence shows (that gravity exists and obeys the inverse-square law) and stay silent on what it is."),
  ]);
})();

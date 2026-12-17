(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ BEGINNER · sayings and short lines ═════════════ */
    P("cicero-o-tempora", 1, "O Times, O Customs", "Cicero", "In Catilinam 1.2", "63 BC", "h",
      "The most famous exclamation in Roman oratory, followed by a short, cold sentence.",
      [
        S("O the times, O the customs!", [
          ["O tempora,", "times|age*|era*|days", "voc"],
          ["o mores!", "custom*|morals|ways|manners|habits|values|behavior|conduct", "voc", "mores: plural of mos, ‘custom’; it gives English ‘morals’"],
        ]),
        S("The Senate understands these things, the consul sees them; yet this man lives.", [
          ["Senatus", "senate", "nom"],
          ["haec", "these|this|it|them|all this|these things", "pron"],
          ["intellegit,", "understand*|know*|realiz*|grasp*|is aware|perceive*|see*", "pres"],
          ["consul", "consul", "nom"],
          ["videt;", "see*|notice*|perceive*", "pres"],
          ["hic tamen", "this man|he|that man|this one & yet|still|nevertheless|however", "dem"],
          ["vivit.", "live*|alive", "pres"],
        ]),
      ]),

    P("catullus-5", 1, "Let Us Live and Love", "Catullus", "Carmen 5.1–6", "c. 55 BC", "f",
      "A love poem that counts kisses and tells the gossips to stop counting. It opens with an invitation.",
      [
        S("Let us live, my Lesbia, and let us love.", [
          ["Vivamus,", "let us live|let's live|may we live", "opt", "present subjunctive in the first person plural: ‘let us…’"],
          ["mea Lesbia,", "my & lesbia", "voc"],
          ["atque amemus,", "and & love|let us love|let's love", "opt"],
        ]),
        S("And let us value all the rumors of stern old men at a single penny.", [
          ["rumoresque", "rumor*|gossip*|talk|chatter|murmur*|mutter*", "acc"],
          ["senum severiorum", "old men|elders|old people|the old|senior & stern*|strict*|severe*|stricter|harsh*|too serious", "gen", "severiorum: comparative, ‘too strict’"],
          ["omnes", "all|every", "adj"],
          ["unius aestimemus assis.", "single|one|a penny|a farthing|a cent|a copper|a halfpenny & value|worth|reckon*|count*|estimate*|esteem*|rate", "opt", "unius assis: genitive of value: ‘at the value of one as’ (a small copper coin)"],
        ]),
        S("Suns can set and return; for us, when once our brief light has set, one everlasting night must be slept.", [
          ["Soles occidere", "sun*|days & set|go down|fall|die", "inf"],
          ["et redire possunt;", "return*|come back|go back|rise again|rise & can|able|may", "pres", "possunt takes a complementary infinitive"],
          ["nobis, cum semel occidit", "us|we|for us & when|once|as soon as & once|at once|one time & set|sets|fall*|go down|goes down|died|dies", "cum", "cum semel: ‘when once’"],
          ["brevis lux,", "brief|short & light|day|life|day", "nom"],
          ["nox est perpetua", "night & everlasting|eternal|perpetual|endless|unending|continuous|permanent|one|never-ending|forever", "pred"],
          ["una dormienda.", "one|single|long|sleep & slept|must be slept|to be slept|must sleep|has to be slept", "gdv", "dormienda est: gerundive of obligation: ‘must be slept’"],
        ]),
      ], "The next lines of the poem ask for a thousand kisses, then a hundred, then another thousand, and so on until no one can count them or put the evil eye on them."),

    P("virgil-wise-sayings", 1, "Three Lines of Virgil", "Virgil", "Eclogues 10.69; Georgics 1.145–146, 3.284", "c. 37–29 BC", "f",
      "Short, proverb-like lines that have been quoted for two thousand years.",
      [
        S("Love conquers all things; let us also yield to Love.", [
          ["Omnia vincit", "all|everything & conquer*|overcome*|beat*|defeat*|win*|prevail*|master*", "pres"],
          ["Amor:", "love|cupid", "nom"],
          ["et nos", "we|us|also|too|even|let us", "pron"],
          ["cedamus", "yield|give way|give in|submit|surrender|let us yield|let us submit", "opt"],
          ["Amori.", "love|cupid", "dat", "cedere takes the dative"],
        ]),
        S("Relentless labor conquered everything.", [
          ["Labor", "labor|labour|work|toil|effort|hard work", "nom"],
          ["omnia vicit", "all|everything & conquer*|overcame|overcome|won|defeated|beat", "pf"],
          ["improbus.", "relentless|unremitting|persistent|persevering|stubborn|dogged|tireless|unceasing|ceaseless|unyielding|unflagging|incessant|unrelenting|untiring|hard|tough|stubbornly|shameless*", "adj", "improbus: ‘unrelenting’ (also ‘wicked’), agreeing with labor"],
        ]),
        S("But meanwhile time flies, flies beyond recall.", [
          ["Sed fugit", "but|yet & flee*|fly|flies|flying|flown|escape*|slip*|runs away|runs", "pres"],
          ["interea,", "meanwhile|in the meantime|meantime|all the while|in the meanwhile", "adv"],
          ["fugit", "flee*|fly|flies|flying|flown|escape*|slip*|runs away|runs", "pres"],
          ["inreparabile tempus.", "irreparable|irrecoverable|irretrievable|unrecoverable|that cannot be recovered|can't be recovered|cannot be recovered|beyond recall|which cannot be undone|that cannot be retrieved|can never be recovered & time", "adj"],
        ]),
      ]),

    P("virgil-fortune-favors", 1, "Fortune Favors the Bold", "Virgil", "Aeneid 10.284, 1.203, 6.126", "29–19 BC", "f",
      "Three more lines from the Aeneid that everyone quotes, without knowing where they come from.",
      [
        S("Fortune favors the bold.", [
          ["Audentis", "bold|daring|brave|courageous|audacious|the bold|those who dare", "acc", "audentis = audentes (accusative plural)"],
          ["fortuna", "fortune|luck|fate", "nom"],
          ["iuvat.", "help*|favor*|favour*|aid*|assist*|support*|delight*|please*|benefit*", "pres"],
        ]),
        S("Perhaps even this will one day be a pleasure to remember.", [
          ["Forsan et haec", "perhaps|maybe|possibly & even|also|and|too & this|these|all this", "adv", "forsan: ‘perhaps’"],
          ["olim", "one day|some day|someday|in time|hereafter|later|at some time|in the future|once|sometime|eventually", "adv"],
          ["meminisse", "remember*|recall*|recollect*|look back|having remembered", "inf", "meminisse: perfect infinitive, present meaning"],
          ["iuvabit.", "be a pleasure|be a joy|please|delight|help|be pleasant|give pleasure|be enjoyable|be pleasing|be delightful|be a delight|will be pleasing|be fun|be welcome|be sweet", "fut", "iuvabit: future, impersonal with an infinitive subject"],
        ]),
        S("The descent to Avernus is easy.", [
          ["Facilis", "easy|simple|effortless", "adj"],
          ["descensus", "descent|going down|way down|decline", "nom"],
          ["Averno.", "avernus|hell|underworld|the underworld|hades|the lower world", "dat", "Avernus: the entrance to the underworld; the dative of direction is poetic"],
        ]),
      ]),

    P("horace-brief-lines", 1, "Three Lines of Horace", "Horace", "Odes 3.2.13, 3.30.1, 3.30.6", "23 BC", "f",
      "Mottos of Horace: patriotism, ambition and defiance of death.",
      [
        S("It is sweet and fitting to die for one’s country.", [
          ["Dulce et decorum", "sweet|pleasant|pleasing|good & fitting|proper|honorable|glorious|seemly|beautiful|noble|right|becoming", "adj"],
          ["est", "is", "be"],
          ["pro patria", "country|fatherland|homeland|native land|nation", "prep"],
          ["mori.", "die|dying|death|to die", "inf", "mori: present infinitive of the deponent verb"],
        ]),
        S("I have completed a monument more lasting than bronze.", [
          ["Exegi", "completed|finished|built|raised|made|accomplished|constructed|erected|fashioned|carried out|have completed", "pf", "exegi: ‘I have completed’"],
          ["monumentum", "monument|memorial|tomb|memento|record|building", "acc"],
          ["aere", "bronze|brass|copper", "abl.cmp", "ablative of comparison, after perennius"],
          ["perennius.", "more lasting|more enduring|longer-lasting|more permanent|longer lasting|more durable|more everlasting|more eternal|more imperishable|lasting longer|outlasting", "cmp", "perennius: comparative"],
        ]),
        S("I shall not wholly die.", [
          ["Non omnis", "not & all|whole|wholly|entire*|completely|entirely|every part", "adj", "non omnis: ‘not all of me’"],
          ["moriar.", "die|perish", "fut", "moriar: future of the deponent morior"],
        ]),
      ]),

    P("horace-stay-calm", 1, "Stay Calm and Drink Up", "Horace", "Odes 2.3.1–2, 1.7.27, 1.37.1", "23 BC", "f",
      "Three pieces of Horatian advice: keep steady, don’t despair, and celebrate while you can.",
      [
        S("Remember to keep a steady mind in difficult times.", [
          ["Aequam memento", "even|steady|calm|level|balanced|equal|unruffled|composed & remember|keep in mind|be mindful", "imp", "memento: future imperative of memini, used as a present command"],
          ["rebus in arduis", "difficult|hard|steep|trying|adverse|difficulty|trouble|hardship & times|things|circumstances|situations|affairs", "abl.c", "rebus: ‘in things, circumstances’"],
          ["servare mentem.", "keep|preserve|maintain|hold|retain & mind|spirit|composure|temper", "inf"],
        ]),
        S("There is no need to despair with Teucer as leader and Teucer as guide.", [
          ["Nil desperandum", "nothing|no & despair*|be despaired|no need", "gdv", "nil desperandum est: ‘nothing is to be despaired of’"],
          ["Teucro duce", "teucer & leader|lead|guide|commander|command", "abs", "ablative absolute: ‘Teucer being leader’"],
          ["et auspice Teucro.", "teucer & auspice*|guide*|patron|protect*|omen*|under the auspices", "abs"],
        ]),
        S("Now we must drink, now we must beat the ground with a free foot.", [
          ["Nunc est bibendum,", "now|at last|this is the time & drink|drinking|be drunk|must be drunk|time to drink|to be drunk", "gdv", "est bibendum: gerundive/gerund of necessity, ‘it is to be drunk’"],
          ["nunc pede libero", "now & foot|feet & free|unfettered|unrestrained|unfettered", "abl.m"],
          ["pulsanda tellus.", "beat*|stamp*|strike*|pound*|dance & ground|earth|land|floor", "gdv", "pulsanda est: ‘must be struck’"],
        ]),
      ], "The last line is Horace’s celebration of the death of Cleopatra, on the news of Actium’s aftermath. ‘Pulsanda tellus’ means dancing."),

    P("ovid-brief-lines", 1, "Time, Change and Weakness", "Ovid", "Metamorphoses 15.234, 15.165, 7.20–21", "c. AD 8", "f",
      "Three of Ovid’s best-known observations about time, change and the human heart.",
      [
        S("Time, devourer of things.", [
          ["Tempus", "time", "nom"],
          ["edax", "devouring|devourer|voracious|greedy|consuming|gluttonous|all-devouring|eater|glutton|destroyer|ravenous|gnawing|all-consuming", "adj"],
          ["rerum.", "things|affairs|matters|events|everything", "gen"],
        ]),
        S("All things are changed, nothing dies.", [
          ["Omnia mutantur,", "all|everything & changed|change|are changed|being changed|alter*|transform*", "pres.p", "mutantur: present passive"],
          ["nihil interit.", "nothing & dies|perishes|is lost|passes away|is destroyed|is annihilated|vanishes|ceases|is extinguished|dies out|disappears|fades|ends|perish", "pres", "interit: from interire, ‘to perish’"],
        ]),
        S("I see the better things and approve them; I follow the worse.", [
          ["Video", "see|perceive|notice", "pres"],
          ["meliora", "better|the better|best|superior", "acc", "meliora: neuter plural comparative, ‘better things’"],
          ["proboque,", "approve|endorse|accept|praise|admire|agree|commend|favor|recognize|prove|test", "pres"],
          ["deteriora", "worse|the worse|lower|inferior|poorer|worst", "acc"],
          ["sequor.", "follow|pursue|choose|go after|chase", "pres", "sequor: deponent, ‘I follow’"],
        ]),
      ]),

    P("seneca-brief-lines", 1, "Fate, Teaching and Soldiering", "Seneca", "Epistulae 107.11, 7.8, 96.5", "AD 65", "h",
      "Three of Seneca’s slogans from his letters to Lucilius.",
      [
        S("Fate leads the willing and drags the unwilling.", [
          ["Ducunt volentem", "lead*|guide* & willing|the willing|wishing", "pres", "ducunt volentem: ‘they lead the willing one’"],
          ["fata,", "fate*|the fates|destiny|destinies", "nom"],
          ["nolentem", "unwilling|reluctant|the unwilling|not willing|not wishing", "acc"],
          ["trahunt.", "drag*|pull*|haul*|draw*|tug*", "pres"],
        ]),
        S("Men learn while they teach.", [
          ["Homines", "men|people|humans|human beings", "nom"],
          ["dum docent", "while|as|whilst|when & teach*|instruct*", "pres", "dum + present: ‘while’"],
          ["discunt.", "learn*|study*|are learning|are taught", "pres"],
        ]),
        S("To live, Lucilius, is to serve as a soldier.", [
          ["Vivere,", "live|living|to live|life", "inf"],
          ["Lucili,", "lucilius", "voc"],
          ["militare est.", "serve as a soldier|soldier|fight*|be a soldier|serve*|campaign|do military service|wage war|be on campaign|soldiering|be at war", "inf"],
        ]),
      ]),

    P("cicero-sayings-law", 1, "The People’s Safety Is the Highest Law", "Cicero", "De Legibus 3.8; De Officiis 1.77, 1.22", "c. 52 and 44 BC", "h",
      "Three lines of Cicero that echo through law, politics and ethics.",
      [
        S("Let the safety of the people be the highest law.", [
          ["Salus populi", "safety|welfare|well-being|wellbeing|health|salvation|good|security & people", "gen"],
          ["suprema lex", "highest|supreme|greatest|ultimate|final|first & law", "pred"],
          ["esto.", "let & be|shall be", "imp", "esto: future imperative of esse — the voice of Roman law"],
        ]),
        S("Let arms yield to the toga.", [
          ["Cedant arma", "yield|give way|give place|give up|submit|retreat & arms|weapons|war|military|soldiers", "opt", "cedant: 3rd person subjunctive, ‘let them yield’"],
          ["togae.", "toga|civil|peace|civilian|gown|civil government|civil authority", "dat"],
        ]),
        S("We were not born for ourselves alone.", [
          ["Non nobis solum", "not|no & ourselves|us|our & alone|only|solely|merely|just", "adv", "non… solum: ‘not only’"],
          ["nati sumus.", "born|were born|are born", "dep", "natus sum: perfect of the deponent nascor"],
        ]),
      ], "Cicero’s ‘let arms yield to the toga’ is about civilian authority over the army. His enemies mocked him for writing it so proudly."),

    P("roman-comedy-wisdom", 1, "Wolves, Fortune and Lovers", "Plautus and Terence", "Asinaria 495; Phormio 203; Andria 555", "c. 211 and 166 BC", "f",
      "Three observations from Roman comedies, none of them kind to human nature.",
      [
        S("Man is a wolf to man.", [
          ["Lupus est", "wolf & is", "pred"],
          ["homo homini,", "man|human|people & to|for & man|human", "dat", "homini: dative, ‘to man’"],
        ]),
        S("Fortune helps the brave.", [
          ["Fortis", "brave|bold|strong|courageous|daring", "acc", "fortis here is accusative plural (= fortes), the object of adiuvat"],
          ["fortuna", "fortune|luck", "nom"],
          ["adiuvat.", "help*|aid*|assist*|favor*|support*", "pres"],
        ]),
        S("The quarrels of lovers are the renewal of love.", [
          ["Amantium irae", "lover*|those who love|the loving & quarrel*|anger*|row*|fight*|rage*|wrath|tiff*", "gen", "amantium: genitive plural of a participle used as a noun"],
          ["amoris integratio", "love & renewal|restoration|renewing|refreshing|restitution|revival|rekindling|beginning again|making whole|starting over|new beginning|resumption|reestablishment|re-establishment", "nom"],
          ["est.", "is|are", "be"],
        ]),
      ]),

    P("juvenal-sharp-lines", 1, "Bread, Circuses and Guards", "Juvenal", "Satires 10.80–81, 10.356, 6.347–348", "c. AD 110–127", "h",
      "Juvenal’s satires gave us three slogans: the one about the mob, one about the body and one about the guard.",
      [
        S("Only two things does he anxiously desire: bread and circuses.", [
          ["duas tantum res", "two & only|just|merely & things|matters", "acc"],
          ["anxius optat,", "anxious*|worried|eagerly|nervous* & wish*|desire*|want*|long* for|hope* for|crave*", "pres"],
          ["panem et circenses.", "bread & circus*|games|races|shows|spectacles", "acc"],
        ]),
        S("One must pray that there be a sound mind in a sound body.", [
          ["Orandum est", "must be prayed for|should be prayed for|one should pray|pray|must pray|ought to be prayed for|should pray|we should pray|is to be prayed for|one must pray|let us pray", "gdv", "orandum est: gerundive of necessity"],
          ["ut sit", "that|so that & be", "pur"],
          ["mens sana", "mind|spirit & sound|healthy", "adj"],
          ["in corpore sano.", "body|frame & sound|healthy", "abl"],
        ]),
        S("But who is to guard the guards themselves?", [
          ["Sed quis", "but|and & who", "quest"],
          ["custodiat", "guard*|watch*|protect*|keep*|police*", "opt", "custodiat: the reading printed in the Perseus text (a deliberative subjunctive, ‘who is to guard’); the proverb usually quotes custodiet"],
          ["ipsos custodes?", "themselves|the very|very & guard*|keepers|watchmen|wardens", "acc"],
        ]),
      ]),

    P("lucretius-fear-and-calm", 1, "Nothing Comes from Nothing", "Lucretius", "De Rerum Natura 1.101, 1.155–156, 2.1–2", "c. 55 BC", "f",
      "The Epicurean poet on religion, physics and the pleasure of watching a storm from shore.",
      [
        S("Religion was able to persuade so many evils.", [
          ["Tantum religio", "so much|so great|such|so many & religion|superstition|piety", "nom"],
          ["potuit suadere", "able|could|was able|had the power & persuade*|urge*|advise*|induce*|convince*", "pf", "potuit takes an infinitive"],
          ["malorum.", "evil*|crime*|wrong*|bad|misfortune*|harm|wickedness|ill", "gen.pt", "tantum malorum: ‘so much of evils’ (partitive genitive)"],
        ]),
        S("Nothing can be created from nothing.", [
          ["Nil", "nothing|no", "pron"],
          ["posse creari", "can|be able|possible & create*|be made|be produced|be born|come to be|arise|be formed", "inf", "indirect statement: posse creari"],
          ["de nihilo.", "nothing|nought|naught", "prep"],
        ]),
        S("It is sweet, when the winds stir the waves on the great sea, to watch another’s trouble from land.", [
          ["Suave,", "sweet|pleasant|agreeable|comforting|delightful|pleasing|nice|good", "adj"],
          ["mari magno", "sea & great|big|vast|high|wide|open|deep|mighty", "abl.t", "mari magno: ablative of time/circumstance, ‘on the great sea’"],
          ["turbantibus", "disturb*|stir*|rouse*|trouble*|churn*|lash*|ruffle*", "abs", "turbantibus ventis: ablative absolute, ‘with the winds stirring’"],
          ["aequora ventis,", "wave*|sea*|plains|surface & wind*", "abl.i"],
          ["e terra", "land|shore|earth|ground|the shore", "prep"],
          ["magnum alterius", "another|someone else|other|the other|somebody else|another's|another person & great|big|large|huge", "gen", "alterius: genitive of alter"],
          ["spectare laborem.", "watch*|look at|see*|gaze|behold|observe & hardship*|trouble*|toil*|struggle*|labor*|distress|suffering|trial*", "inf"],
        ]),
      ]),

    P("martial-living-twice", 1, "Living Twice", "Martial", "Epigrams 6.70.15, 10.23.7", "c. AD 90–98", "f",
      "Two lines about what makes life worth living.",
      [
        S("Life is not merely living, but being well.", [
          ["Non est vivere,", "not|isn't & live|living|to live|life", "inf", "vivere is the subject: ‘living is not…’"],
          ["sed valere", "but & be well|being well|be healthy|health|be strong|good health|feeling well|being healthy|thriving|flourish*|being in good health|be in good health|stay healthy|be fit|being fit", "inf"],
          ["vita est.", "life", "nom"],
        ]),
        S("This is to live twice: to be able to enjoy one’s former life.", [
          ["Hoc est", "this|that|here|it & is", "dem"],
          ["vivere bis,", "live|living|to live & twice", "inf"],
          ["vita posse", "life & be able|can|to be able|being able|power|ability", "inf"],
          ["priore frui.", "former|past|earlier|previous|prior|first|before|bygone|old & enjoy*|have*|use|relish*|delight*", "dep", "frui: deponent infinitive + ablative"],
        ]),
      ]),

    P("sallust-livy-lines", 1, "Concord and Defeat", "Sallust and Livy", "Iugurtha 10.6; Catilina 54.6; Livy 5.48.9", "c. 41–20 BC", "h",
      "Two Roman historians and three maxims: how small things grow, who wins, and who loses.",
      [
        S("Small things grow by harmony; the greatest collapse by discord.", [
          ["Concordia", "concord|harmony|agreement|unity|cooperation|togetherness|accord|peace", "abl.i"],
          ["parvae res", "small|little|modest|minor|slight|humble & things|affairs|states|matters|enterprises|realms|fortunes|resources|projects", "nom"],
          ["crescunt,", "grow*|increase*|expand*|flourish*|rise*|prosper*|get bigger|become greater", "pres"],
          ["discordia", "discord|disagreement|strife|conflict|dissension|division|disunity|quarrel*|disharmony", "abl.i"],
          ["maximae", "greatest|largest|biggest|mightiest|the greatest|very great|the largest|the biggest|the mightiest|great|big|large|largest", "nom"],
          ["dilabuntur.", "fall*|collapse*|crumble*|dissolve*|decay*|go to ruin|disintegrate*|break up|break apart|come to nothing|slip*|fall apart|decline*|wither*|perish*|melt*", "dep", "dilabi: deponent, ‘to fall apart’"],
        ]),
        S("He preferred to be good rather than to seem it.", [
          ["Esse quam videri", "be|being|to be & than|rather than & seem|appear|be seen", "inf", "esse quam videri: ‘to be rather than to seem’"],
          ["bonus malebat.", "good & preferred|would rather|wanted rather|chose rather|rather wished|rather wanted|preferred", "impf", "malebat: from malle, ‘to prefer’"],
        ]),
        S("Woe to the conquered!", [
          ["Vae", "woe|alas|oh|ah|ah!|alas!|oh no|curse|pity", "int"],
          ["victis!", "conquered|defeated|vanquished|beaten|losers|those conquered|the defeated|the beaten|the vanquished", "dat", "victis: dative plural of the participle, ‘to the conquered’"],
        ]),
      ], "‘Vae victis’ is what the Gaulish chief Brennus is supposed to have said after Rome’s defeat in 390 BC, as he threw his sword onto the scale of the ransom."),

    /* non-Perseus: Vulgate and Augustine */
    P("nc-pater-noster", 1, "Our Father", "Vulgate (Jerome)", "Matthew 6:9–10", "c. AD 400", "f",
      "The best-known prayer in Christendom in its Latin form, used for a thousand years of Western worship.",
      [
        S("Our Father, who are in heaven, hallowed be your name.", [
          ["Pater noster,", "father & our", "voc"],
          ["qui es in caelis,", "who|you who & are|art & heaven*|the heavens|sky", "rel"],
          ["sanctificetur", "hallowed|sanctified|made holy|be hallowed|be sanctified|holy|be holy|be made holy|let it be hallowed|let it be sanctified", "opt", "sanctificetur: present passive subjunctive, ‘let it be hallowed’"],
          ["nomen tuum.", "name & your|thy", "nom"],
        ]),
        S("Your kingdom come; your will be done, as in heaven, so on earth.", [
          ["Adveniat", "come|arrive|let it come|be established|may it come|let come|come to us|comes", "opt", "adveniat: present subjunctive, a wish"],
          ["regnum tuum;", "kingdom|reign|rule|realm|dominion & your|thy", "nom"],
          ["fiat", "be done|let be done|be made|happen|come to pass|be accomplished|be fulfilled|come about|let it be done|let it be|may it be done|may it happen|is done|let it happen", "opt", "fiat: ‘let it be done’"],
          ["voluntas tua", "will|desire|wish & your|thy", "nom"],
          ["sicut in caelo", "as|just as|like & heaven|the heavens|sky", "cor", "sicut… et: ‘as… so’"],
          ["et in terra.", "earth|land|ground", "abl"],
        ]),
      ]),

    P("nc-psalm-22", 1, "The Lord Is My Shepherd", "Vulgate (Jerome)", "Psalm 22 (23):1–2", "c. AD 400", "f",
      "The opening of the famous psalm. The Vulgate numbering is one behind the Hebrew.",
      [
        S("The Lord rules me, and I shall lack nothing.", [
          ["Dominus", "lord", "nom"],
          ["regit me,", "rules|governs|guides|leads|shepherds|directs|rule*|govern*|lead*|guide*|tends|keeps|shepherd*|ruling|care*|steer*|looks after|cares for|take* care of", "pres"],
          ["et nihil", "and & nothing|not|nothing at all|no", "pron"],
          ["mihi deerit.", "lack|want|be missing|be wanting|be lacking|fail|will be lacking|be wanting|need|i shall want|will want|shall want|shall lack|will lack|i will lack|shall be lacking|am lacking|short of", "fut", "mihi deerit: ‘will be lacking to me’"],
        ]),
        S("He has placed me there in a pasture of green grass.", [
          ["In loco pascuae", "place|spot|location|pasture|field & pasture|grazing|feeding|meadow|green", "gen", "pascuae: genitive, ‘of pasture’"],
          ["ibi me", "there|where|in it|that place|in that place & me", "adv"],
          ["collocavit.", "place*|put|set|settle*|station*|position*|located|lain|laid|made me lie|made me rest", "pf", "collocare: ‘to place’"],
        ]),
      ]),

    P("nc-augustine-tolle-lege", 1, "Take Up and Read", "Augustine", "Confessions 1.1.1 and 8.12.29", "c. AD 397–400", "h",
      "Two moments in the Confessions: its famous opening restlessness, and the voice of a child in a garden.",
      [
        S("You have made us for yourself, and our heart is restless until it rests in you.", [
          ["Fecisti nos", "made|created|formed & us", "pf", "fecisti = fecistī (2nd person singular perfect)"],
          ["ad te", "for|to|toward & you|yourself|thee", "prep", "ad te: ‘toward you’"],
          ["et inquietum est", "restless|uneasy|troubled|unquiet|agitated|disturbed|unsettled|anxious|never at rest", "adj"],
          ["cor nostrum,", "heart|mind|spirit & our", "nom"],
          ["donec requiescat", "until|till|as long as & rest*|is at rest|find* rest|reposes|repose|find* peace", "cum", "donec + subjunctive: ‘until’"],
          ["in te.", "you|thee", "prep"],
        ]),
        S("Take up and read.", [
          ["Tolle,", "take|pick up|take up|lift", "imp", "tolle: imperative of tollere"],
          ["lege.", "read", "imp"],
        ]),
      ], "The second is the sung voice that turned Augustine to the Bible: he opened the volume of Paul’s letters on the spot, and, as he says, the doubts of his conversion vanished."),
  ]);
})();

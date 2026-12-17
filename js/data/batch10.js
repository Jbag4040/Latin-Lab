(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ INTERMEDIATE ═════════════ */
    P("caesar-britons-woad", 2, "Blue-Painted Britons", "Julius Caesar", "De Bello Gallico 5.14.2", "c. 50 BC", "h",
      "Caesar’s famous note on the Britons’ appearance in battle. The blue color is woad (vitrum), though he does not explain how it was used.",
      [
        S("All the Britons, however, dye themselves with woad, which produces a blue color.", [
          ["Omnes vero se", "all|every & but|however|indeed|truly|in fact & themselves", "pron"],
          ["Britanni vitro inficiunt,", "briton* & woad|vitrum|dye|dyed|glastum|blue dye & dye|stain|color|colour|paint|tint|stain|dip|smear|soak", "pres"],
          ["quod caeruleum efficit colorem.", "which|that|since & blue|dark blue|bluish|cerulean|sky-blue & produce*|make*|cause*|create*|give* & color|colour|hue|shade", "rel"],
        ]),
      ]),

    P("phaedrus-frog-ox", 2, "The Poor Man Who Imitated the Powerful", "Phaedrus", "Fabulae 1.24.1", "c. AD 30", "f",
      "The moral of the fable of the frog and the ox, which opens the poem: a single clause with a dum-clause set inside it.",
      [
        S("The poor man, while he wants to imitate the powerful, perishes.", [
          ["Inops,", "poor|needy|helpless|destitute|weak|powerless|penniless|the poor|the poor man|a poor man|the needy|a needy man|the weak", "nom"],
          ["potentem", "powerful|mighty|strong|the powerful|a powerful man|rich|the rich|influential|a mighty man", "acc"],
          ["dum vult", "while|as|whilst|when|as long as & want*|wish*|try*|tries|tr*|desire*|seek*|aim*", "pres"],
          ["imitari,", "imitate|copy|mimic|emulate|ape|follow|rival", "inf"],
          ["perit.", "perish*|die*|is ruined|is destroyed|comes to grief|is lost|comes to ruin|fall*|come* to nothing|suffer*", "pres"],
        ]),
      ]),

    P("suetonius-nero-artist", 2, "What an Artist Dies in Me", "Suetonius", "Nero 49.1", "c. AD 121", "h",
      "Nero’s last line, as Suetonius records it: a single exclamation that has become a cliché of theatrical vanity.",
      [
        S("What an artist perishes in me!", [
          ["Qualis artifex", "what|what kind of|what sort of|what a|such a & artist|craftsman|artisan|maker|performer|master|artiste", "nom", "qualis: ‘what a…’ in an exclamation"],
          ["pereo!", "perish*|die*|am dying|am perishing|am being lost|am lost|am destroyed|die", "pres", "pereo: ‘I perish’ (the verb perire is a compound of ire)"],
        ]),
      ]),

    P("horace-eheu-fugaces", 2, "Alas, the Fleeting Years", "Horace", "Odes 2.14.1–2", "23 BC", "f",
      "Horace to his friend Postumus: nothing, not even piety, can delay old age. The first line has the sigh and the point.",
      [
        S("Alas, Postumus, Postumus, the fleeting years slip by.", [
          ["Eheu", "alas|ah|oh|ah me|woe|sadly|ah!|alas!", "int"],
          ["fugaces,", "fleeting|swift|passing|fugitive|fast|flying|transient|running|slipping|speeding", "adj"],
          ["Postume, Postume,", "postumus", "voc"],
          ["labuntur anni", "slip*|glide*|flow*|pass*|fall*|go by|run* by|drift*|fly* & year*", "dep", "labi: deponent, ‘to glide, slip’"],
        ]),
      ]),

    P("virgil-one-hope-for-the-defeated", 2, "The Only Safety", "Virgil", "Aeneid 2.354", "29–19 BC", "f",
      "Aeneas rallies his men in the burning city of Troy with one of the grimmest paradoxes in the poem.",
      [
        S("The only safety for the defeated is to hope for no safety.", [
          ["Una salus", "one|only|single|sole|lone|unique & safety|salvation|hope|rescue|survival|deliverance|welfare|security", "nom"],
          ["victis", "conquered|defeated|vanquished|beaten|the conquered|the defeated|the vanquished|losers|those defeated|those conquered|those who are defeated", "dat"],
          ["nullam sperare salutem.", "no|none|not any|nothing|not & hope|expect|look for|hope for|hoping|to hope & safety|salvation|rescue|survival|deliverance|welfare|security", "inf", "sperare: infinitive as subject of the sentence"],
        ]),
      ]),

    P("martial-cras-postume", 2, "Tomorrow, Always Tomorrow", "Martial", "Epigrams 5.58.1–2", "AD 90", "f",
      "A classic about procrastination: someone says he’ll start living tomorrow, and Martial asks him when tomorrow arrives. Two sentences with a question at the end.",
      [
        S("You say you will live tomorrow, always tomorrow, Postumus.", [
          ["Cras te", "tomorrow & you|yourself", "adv"],
          ["victurum,", "live|going to live|about to live|will live|shall live|to live|you will live|you shall live|you'll live|that you will live|that you'll live|that you are going to live|that you are about to live", "fp", "victurum (esse): future infinitive of vivere"],
          ["cras dicis,", "tomorrow & say|tell|declare|claim|keep saying", "pres"],
          ["Postume,", "postumus", "voc"],
          ["semper.", "always|forever|ever|all the time|constantly|continually|invariably|each time", "adv"],
        ]),
        S("Tell me, Postumus, when does that tomorrow come?", [
          ["Dic mihi,", "tell|say|speak|answer & me", "imp", "dic: irregular imperative of dicere"],
          ["cras istud,", "tomorrow & that|this|your|that tomorrow of yours|that famous|that same", "dem"],
          ["Postume,", "postumus", "voc"],
          ["quando venit?", "when|at what time|how soon|what time & come*|arrive*|get here|appear*|happen*", "quest"],
        ]),
      ]),

    P("pliny-nemo-omnibus-horis", 2, "No One Is Wise at All Hours", "Pliny the Elder", "Naturalis Historia 7.131", "AD 77", "h",
      "A sentence with an old and humane joke: even the wise are not always so. Pliny quotes it as a proverb.",
      [
        S("No mortal is wise at all hours.", [
          ["Nemo mortalium", "no|no one|nobody|none|not anyone & mortal*|human*|people|men", "pron", "mortalium: partitive genitive, ‘no one of mortals’"],
          ["omnibus horis", "all|every|each & hour*|time*|moment*", "abl.t"],
          ["sapit.", "wise|is wise|be wise|sensible|has sense|has wisdom|is sensible|thinks clearly|has good sense|has good judgment|has good judgement|is prudent|acts wisely|knows|is clever|is smart|is sane|has understanding|is intelligent|has insight|uses good sense|uses judgment|uses judgement|uses reason|is rational|is sound|has sound judgment|has sound judgement|shows sense|shows wisdom", "pres", "sapere: ‘to be wise’"],
        ]),
      ]),

    /* ═════════════ ADVANCED ═════════════ */
    P("phaedrus-fox-stork-moral", 3, "Harm No One", "Phaedrus", "Fabulae 1.26.1–2", "c. AD 30", "f",
      "The moral of the fable of the fox and the stork: you may get back what you give. The sentence rests on two gerundives and a conditional.",
      [
        S("No one is to be harmed, but if anyone does injure, the fable warns that he is to be punished with a similar law.", [
          ["Nulli nocendum,", "no one|nobody|none|not anyone & be harmed|harmed|harm|injure*|hurt|should be harmed|must be harmed|is to be harmed|one should harm|one should hurt|one must harm|one ought to harm", "gdv", "nocendum (est): gerundive of obligation with the dative, ‘harm must not be done to anyone’"],
          ["si quis vero laeserit,", "if & anyone|anybody|someone|any one|whoever & however|but|truly|indeed|really|in fact & injure*|harm*|hurt*|wrong*|offend*|damage*", "futpf"],
          ["multandum simili iure", "punish*|penaliz*|penalis*|fine*|pay|repay|requite & similar|like|same|equal|matching|comparable & law|right|rule|justice|principle|retribution|measure|manner", "gdv"],
          ["fabella admonet.", "fable|story|little tale|tale|moral & warn*|advis*|remind*|admonish*|teach*|tell*|cautions|instruct*|urge*", "pres"],
        ]),
      ]),

    P("livy-free-rome-begins", 3, "Free at Last", "Livy", "Ab Urbe Condita 2.1.1", "c. 27 BC", "h",
      "The beginning of Book 2: kings are gone and annual magistrates start. Livy’s first sentence in the Republic begins with the word ‘free’.",
      [
        S("From here on I shall relate the deeds done in peace and war by the now free Roman people.", [
          ["Liberi iam hinc", "free|freed|independent|liberated|unrestricted & now|already|at last & from here|from now|henceforth|from this point|henceforward|hereafter|on|from this time|from this time on|thereafter|here", "adj"],
          ["populi Romani", "roman & people", "gen"],
          ["res pace belloque", "deeds|affairs|events|history|achievements|actions|exploits|matters|doings|things & peace & war", "abl.t"],
          ["gestas", "done|carried out|performed|accomplished|waged|conducted|achieved|managed|transacted|carried on|gerund|fought", "pp", "gestas: perfect passive participle agreeing with res"],
        ]),
      ]),

    P("livy-cincinnatus-plow", 3, "The Farmer Across the Tiber", "Livy", "Ab Urbe Condita 3.26.8", "c. 27 BC", "h",
      "Where Cincinnatus was found when Rome summoned him to be dictator: working his four-acre farm. The picture of Roman simplicity.",
      [
        S("Quinctius, across the Tiber, right opposite the place where the dockyards are now, was working a field of four iugera, which are called the Quinctian meadows.", [
          ["Quinctius trans Tiberim,", "quinctius|cincinnatus & across|beyond|on the other side of|on the far side & tiber", "nom"],
          ["contra eum ipsum locum", "opposite|facing|against|over against|directly across from|right opposite|across from & that|the & very|same|exact|actual|precise|spot|place|site", "prep"],
          ["ubi nunc navalia sunt,", "where|in which & now|at present|today & dockyard*|shipyard*|naval|docks|ship-sheds|shipsheds|arsenal*|boathouse*|ship-houses|shipwrights|slips", "adv", "navalia: neuter plural, the Roman dockyards"],
          ["quattuor iugerum", "four & iugera|iugerum|acres|jugera|acre|jugerum", "gen", "genitive of measure: ‘of four iugera’"],
          ["colebat agrum,", "work*|cultivat*|till*|farm*|plough*|plow*|tend* & field|farm|land|acre", "impf"],
          ["quae prata Quinctia vocantur.", "which|that|these|they|what & meadow*|fields|prairies|pastures & quinctian|quinctius|of quinctius & call*|name*|known|style*", "pres"],
        ]),
      ]),

    P("horace-modus-in-rebus", 3, "There Is a Measure in Things", "Horace", "Satires 1.1.106–107", "35 BC", "f",
      "The Horatian version of moderation: there is a mean in everything, and the right thing cannot exist beyond it either way.",
      [
        S("There is a measure in things; there are fixed limits at last, on this side or beyond which right cannot stand.", [
          ["Est modus in rebus,", "there is|is & measure|limit|mean|moderation|bound|boundary|proportion|method & thing*|matters|affairs|circumstances|everything", "pres"],
          ["sunt certi denique fines,", "there are|are & fixed|certain|definite|sure|specific|set|determined|precise & finally|at last|in short|in the end|ultimately|after all|lastly|then & limit*|boundar*|bound*|border*|end*|confines", "pres"],
          ["quos ultra citraque", "which|that|whom & beyond|past|farther|further|on the far side & this side|nearer|short of|on this side|on the near side|and short", "prep", "ultra citraque: ‘beyond and short of’; ‘the preposition follows its noun’"],
          ["nequit consistere rectum.", "cannot|can't|is unable|is not able|does not exist|isn't able|not able|can not & stand|exist|stay|stop|remain|take a stand|rest|be established|find a footing|hold|consist|persist|settle|be found & right|the right|what is right|correct|proper|good|rectitude|virtue|moral|honest|fitting|just|straight|the straight|rightness", "inf"],
        ]),
      ]),

    P("catullus-31-sirmio", 3, "Sirmio, Jewel of Islands", "Catullus", "Carmen 31.1–3", "c. 56 BC", "f",
      "Catullus returns to his villa at Sirmio on Lake Garda. A relative clause modifies the island and the peninsula in two beautiful lines.",
      [
        S("Sirmio, jewel of almost-islands and islands, which each Neptune bears in clear lakes and on the vast sea,", [
          ["Paene insularum,", "almost|nearly|virtually|all but|practically|just about & island*|peninsula*|isle*", "gen", "paene insularum: ‘of the nearly-islands’, i.e. peninsulas"],
          ["Sirmio,", "sirmio|sirmione", "voc"],
          ["insularumque ocelle,", "island*|isle* & jewel|darling|little eye|apple of the eye|gem|treasure|pet|pride|eye|delight|dear|precious", "voc", "ocelle: diminutive vocative of oculus, ‘little eye, darling’"],
          ["quascumque", "whatever|whichever|all that|all those|any|those|which|that", "rel"],
          ["in liquentibus stagnis", "clear|liquid|limpid|transparent|flowing|liquefying|liquescent|fluid|pure|translucent|shimmering|crystal|shining|bright|melting|crystalline & lake*|pool*|pond*|water*|stagnant|still", "abl.p"],
          ["marique vasto", "sea|ocean|deep & vast|huge|wide|immense|boundless|great|empty|open|desolate|broad|enormous|mighty|big|spacious", "abl.p"],
          ["fert uterque Neptunus,", "bear*|carry*|bring*|hold*|support*|sustain*|contain* & each|both|either|each of the two|either of the two & neptune|god of the sea|sea god|sea-god|god of the lake", "pres"],
        ]),
      ]),

    P("cicero-history-teacher", 3, "History, Teacher of Life", "Cicero", "De Oratore 2.36", "55 BC", "h",
      "The most quoted definition of history in Latin: a list of five phrases, each in apposition, that has been repeated from ancient schools to modern syllabi.",
      [
        S("History, indeed the witness of the times, the light of truth, the life of memory, the teacher of life, the messenger of antiquity.", [
          ["Historia vero", "history|story|account & indeed|truly|in fact|moreover|certainly|yes|but|however|then", "nom"],
          ["testis temporum,", "witness|testifier|testimony|proof|evidence & time*|age*|period*|seasons|era*|epoch*", "app"],
          ["lux veritatis,", "light|lamp|beacon|brightness|torch|illumination & truth|reality|honesty", "app"],
          ["vita memoriae,", "life|living|vitality|soul & memory|remembrance|recollection|recall|record|reminiscence", "app"],
          ["magistra vitae,", "teacher|mistress|instructress|guide|schoolmistress|mentor|tutor & life|living|conduct", "app"],
          ["nuntia vetustatis.", "messenger|herald|announcer|reporter|bearer of news|envoy|bringer of news|proclaimer|ambassador & antiquity|ancient times|the past|old times|age|olden days|old age|old|former times|oldness|ancient|history|the old|archaic", "app"],
        ]),
      ]),

    P("cicero-archia-opening", 3, "If There Is Any Talent in Me", "Cicero", "Pro Archia 1.1", "62 BC", "h",
      "The classic opening of a speech: modesty, a pair of dependent clauses, and a tiny false modesty. Cicero was the best orator in Rome and he knew it.",
      [
        S("If there is any talent in me, judges, which I feel how small it is,", [
          ["Si quid est", "if & any|anything|some|something|whatever|a|any at all & is|there is|exists", "cond"],
          ["in me ingeni,", "me|myself|my & talent|ability|genius|skill|intellect|gift|capacity|mind|ingenuity|cleverness|natural ability|natural gift|natural talent|aptitude|brilliance|wit", "gen.pt", "quid ingeni: ‘any of talent’, a partitive genitive"],
          ["iudices,", "judge*|jurors|gentlemen of the jury|jury|members of the jury", "voc"],
          ["quod sentio", "which|that|what & feel|sense|know|realize|realise|perceive|am aware|understand|see|recognize|recognise", "rel"],
          ["quam sit exiguum,", "how & small|slight|little|meager|meagre|modest|tiny|limited|scant|scanty|poor|trifling|minor|short|insignificant|exiguous|puny|negligible", "iq", "quam sit: indirect exclamation, ‘how small it is’"],
        ]),
      ]),

    P("ovid-ars-amatoria-opening", 3, "If Anyone Here Doesn’t Know the Art of Loving", "Ovid", "Ars Amatoria 1.1–2", "c. 2 BC", "f",
      "The famous first two lines of Ovid’s love manual. A conditional invitation to the reader, who is expected to pretend innocence.",
      [
        S("If anyone among this people does not know the art of loving, let him read this, and, taught by the poem he has read, let him love.", [
          ["Siquis in hoc artem populo", "if|anyone|someone|somebody|anybody & art|skill|craft|technique & people|nation|crowd|folk|populace|public|multitude|community|audience", "cond"],
          ["non novit amandi,", "not|doesn't|does not|hasn't|has not|doesn’t|hasn’t & know*|familiar|learned|acquainted|knows & lov*", "cond", "novit: perfect of nosco, present meaning ‘knows’; amandi: gerund, ‘of loving’"],
          ["hoc legat", "this|that|these & read|let him read|should read|may he read|let him|let read|let her read|let them read", "opt", "legat: jussive subjunctive"],
          ["et lecto carmine", "read|having been read|once it has been read|when read|after reading|having read & poem|song|verse|poetry|work|book", "abs", "ablative absolute: ‘the poem having been read’"],
          ["doctus amet.", "taught|instructed|learned|educated|schooled|skilled|expert|well-taught|skilful|skillful|clever|knowing|coached|trained|enlightened|learning|knowledgeable & love|let him love|may he love|should love|let love", "opt"],
        ]),
      ]),

    P("sallust-same-wants", 3, "To Want the Same, to Refuse the Same", "Sallust", "Bellum Catilinae 20.4", "c. 42 BC", "h",
      "A short sentence from Catiline’s speech to his co-conspirators: friendship is agreement of wills. A definition so pure it was borrowed for centuries.",
      [
        S("For to want the same and to refuse the same, that is at last a firm friendship.", [
          ["Nam idem velle", "for|because & same|the same|identical & want|wish|desire|will|to want|to wish", "inf"],
          ["atque idem nolle,", "and|also & same|the same|identical & refuse|not want|not wish|be unwilling|dislike|reject|will not|nill|to refuse|to dislike|to reject|to be unwilling|not to want|not to wish|decline|to decline", "inf", "nolle: ‘to be unwilling’"],
          ["ea demum", "that|this|it|such & at last|finally|at length|only|just|alone|indeed|really|truly|only then|at the end|in the end", "dem"],
          ["firma amicitia est.", "firm|strong|steady|solid|stable|lasting|secure|true|real|sure|enduring|steadfast|reliable|durable|sound & friendship|amity", "nom"],
        ]),
      ]),

    P("vitruvius-firmitas", 3, "Firmness, Usefulness, Beauty", "Vitruvius", "De Architectura 1.3.2", "c. 15 BC", "h",
      "The three qualities of good architecture, as Vitruvius defined them: still the most-quoted line in the history of building.",
      [
        S("These things must be done in such a way that account is taken of strength, usefulness and beauty.", [
          ["Haec autem", "these|those|this & now|but|however|moreover|and|and so", "pron"],
          ["ita fieri debent,", "so|thus|in such a way|in this way|in this manner & be done|be made|happen|be carried out|get done|be built|be achieved|be accomplished|come about|be performed|should be done & must|ought|should|have to", "pres"],
          ["ut habeatur ratio", "that|so that|in order that & taken|had|kept|held|considered|given|shown|paid|made|have & account|regard|reckoning|consideration|reason|respect|attention|heed|plan|calculation|proportion|care", "pur"],
          ["firmitatis,", "firmness|strength|stability|durability|solidity|soundness|sturdiness|firm|robustness|permanence", "gen"],
          ["utilitatis,", "usefulness|utility|convenience|use|function|practicality|benefit|advantage|purpose|practicability|fitness|serviceability", "gen"],
          ["venustatis.", "beauty|charm|grace|elegance|attractiveness|loveliness|delight|pleasantness|good looks|aesthetic|attractive|comeliness|handsomeness|prettiness|appeal", "gen"],
        ]),
      ]),

    /* ═════════════ EXPERT ═════════════ */
    P("virgil-name-will-remain", 4, "Your Honor and Your Name Will Endure", "Virgil", "Aeneid 1.607–609", "29–19 BC", "f",
      "Aeneas, thanking Dido, makes a promise that goes beyond her: as long as the cosmos goes on, your honor will remain. The sentence is a single stack of dum-clauses.",
      [
        S("While rivers run into the sea, while shadows pass over the slopes of the mountains, while the heaven feeds the stars, your honor, name and praises will always remain.", [
          ["In freta dum fluvii current,", "sea*|strait*|channel* & while|as long as|so long as & river*|stream* & run*|flow*|will run|will flow|shall run|shall flow", "fut"],
          ["dum montibus umbrae", "while|as long as|so long as & mountain*|hill* & shadow*|shade*|shades", "abl.p"],
          ["lustrabunt convexa,", "pass over|traverse|range over|roam over|haunt|visit|survey|cross|move over|move across|travel over|wander over|light up|illuminate|circle|encircle|go over|go through|move through|pass through|wander through & slope*|hollow*|vault|vaults|curves|convex|cavities|depths|dells|valleys|ridges|heights|dome|sky|heaven|heavens", "fut", "lustrare: ‘to traverse, to survey’; convexa: neuter plural, ‘slopes, hollows, vaults’"],
          ["polus dum sidera pascet,", "heaven|sky|pole|poles|the heavens|firmament|vault of heaven & while|as long as|so long as & star*|constellation*|signs & feed*|nourish*|pasture*|sustain*", "fut"],
          ["semper honos nomenque tuum", "always|ever|forever|for ever|at all times & honor|honour|glory|praise|dignity|renown & name & your|thy", "adv"],
          ["laudesque manebunt.", "praise*|glory|glories|fame|renown|honor|honour|acclaim|laurels|commendation & remain|endure|abide|last|stay|survive|persist|continue|live on|stand|continue to be|will remain|shall remain|will endure|shall endure|will last|shall last|will abide|shall abide|will stay|shall stay|will survive|shall survive|will persist|shall persist|will continue|shall continue", "fut"],
        ]),
      ]),

    P("tacitus-agricola-lasting", 4, "Whatever We Loved in Agricola", "Tacitus", "Agricola 46.4", "AD 98", "h",
      "Tacitus’s farewell to his father-in-law is one of the most beautiful passages in Latin prose. This clause promises that what we loved about the man will outlast him.",
      [
        S("Whatever we loved in Agricola, whatever we admired, remains, and will remain in the hearts of men.", [
          ["Quidquid ex Agricola amavimus,", "whatever|whatsoever|everything|all that|all|what & from|in|of|about|from & agricola & love*|cherish*|like*|prize*", "pf"],
          ["quidquid mirati sumus,", "whatever|whatsoever|everything|all that|all|what & admire*|marvel*|wonder*|respect*|esteem*|prize*", "dep", "mirati sumus: perfect of the deponent miror"],
          ["manet", "remain*|stay*|endure*|abide*|last*|survive*|continue*|persist*|live* on", "pres"],
          ["mansurumque est", "remain|endure|abide|last|stay|survive|persist|continue|live on & will|shall|going to|about to|future|is to|is sure to|is destined", "fp", "mansurum (est): future participle, ‘about to remain’"],
          ["in animis hominum,", "mind*|heart*|soul*|spirit*|memory|memories|thoughts & men|people|humans|human*|mankind|humanity", "abl.p"],
        ]),
      ]),

    P("horace-golden-mean", 4, "The Golden Mean", "Horace", "Odes 2.10.5–8", "23 BC", "f",
      "The most famous recommendation in Latin of moderation: whoever loves the golden mean avoids both a shabby hut and an envied palace. Three verbs, one subject, and a perfect neatness.",
      [
        S("Whoever loves the golden mean is safe: he lacks the filth of a dilapidated roof, and, sober, he lacks a palace to be envied.", [
          ["Auream quisquis", "golden|gold|of gold|gilded|precious|excellent & whoever|whosoever|anyone who|he who|every one who|everyone who|whatever", "acc"],
          ["mediocritatem diligit,", "mean|middle|moderation|middle way|middle course|balance|medium|temperance|measure|happy medium|average|modest & love*|prize*|cherish*|choose*|esteem*|value*|prefer*|favour*|favor*|embrace*|cultivate*|like*|pursue*|treasure*|follow*", "pres"],
          ["tutus caret", "safe|secure|protected|free from danger|out of danger|unharmed|unhurt|careful|sure|steady & lack*|be without|is free from|is without|is spared|has no|avoids|is untroubled by|does not have|goes without|is in need of|needs|wants|misses|is devoid of|is free of|wants for", "pres", "carere + ablative: ‘to lack, be free from’"],
          ["obsoleti sordibus tecti,", "dilapidated|shabby|worn|worn-out|decayed|old|decrepit|ruinous|ramshackle|squalid|derelict|run-down|neglected|crumbling|dingy|worn out|out-of-date|obsolete & filth|squalor|dirt|grime|meanness|shabbiness|baseness|sordidness|foulness|dinginess|mean state|mean condition|neglect & roof|house|building|dwelling|hovel|hut|home|cottage|shelter", "abl.s"],
          ["caret invidenda", "lack*|be without|is free from|is without|is spared|has no|avoids|does not have|goes without & envied|be envied|enviable|to be envied|object of envy|worthy of envy|which excites envy|that excites envy|deserving envy|envy-provoking|which provokes envy|that provokes envy|causing envy|arousing envy|provoking envy|exciting envy", "gdv", "invidenda: gerundive, ‘to be envied’"],
          ["sobrius aula.", "sober|temperate|moderate|calm|prudent|clear-headed|sane|self-restrained|discreet|serene|steady|level-headed|in his right mind|wise & palace|hall|court|great house|mansion|royal court|courtyard|manor|royal hall|palatial building", "abl"],
        ]),
      ]),

    P("horace-rectius-vives", 4, "You Will Live More Rightly, Licinius", "Horace", "Odes 2.10.1–4", "23 BC", "f",
      "The opening of the Ode to Licinius is a lesson in how a sailor does best: not to sail too far out or hug the shore. A compact set of paired participles in one sentence.",
      [
        S("You will live more rightly, Licinius, by neither always pressing for the open sea nor, while you cautiously dread the storms, by hugging too closely the treacherous shore.", [
          ["Rectius vives,", "more rightly|better|more correctly|more properly|more wisely|more sensibly|more justly|more soundly|in a better way|more honestly|more happily|more securely|more safely & live|will live|you will live", "fut"],
          ["Licini,", "licinius", "voc"],
          ["neque altum", "nor|neither|not|nor by|not by & open sea|deep|deep sea|high seas|deep water|the deep|the open sea|the main|high sea|the high seas|the depths|main|depths|high", "acc"],
          ["semper urgendo", "always|ever|forever|constantly|continually & press*|pushing|pursuing|urging|driving|forcing|making for|heading for|crowding|steering|straining|hurrying|rushing|aiming|plunging|going|sailing|bearing|keeping|striving|leaning|insisting|pushing for|pushing toward|pushing towards|pressing for|pressing toward|pressing towards|heading toward|heading towards|making for the|going for|going to|always going", "ger", "urgendo: ablative of the gerund (means)"],
          ["neque, dum procellas", "nor|neither|nor by|not by & while|as long as|when & storm*|squall*|tempest*|gale*|blast*|hurricane*", "conj"],
          ["cautus horrescis,", "cautious*|careful*|wary|wisely|prudently|timid*|circumspect*|prudent|warily|guarded|watchful|heedful & dread|fear|shrink from|shudder at|tremble at|are afraid of|shiver at|are terrified of|recoil from|shy from|are scared of|are in fear of|shun|flinch from|quail at|cringe from|are alarmed by|are wary of|fear greatly|dread greatly|dread|bristle at|shudder|tremble", "pres"],
          ["nimium premendo", "too|too much|too closely|excessively|overly|unduly|too tightly|too near|too nearly|too hard|too far|over|overmuch & hug*|press*|squeez*|crowd*|keep* near|cling* to|sail* close|skirt*|hold* to|hold* close|stay* near|stick* to|lean* on|push* against|bear* on|lie* close|rest* on|border*|strain* toward|strain* towards|head* for|make* for|steer* toward|steer* towards|run* along|follow* closely|hang* around|haunt*", "ger"],
          ["litus iniquum.", "shore|coast|beach|strand|bank|seashore|littoral & treacherous|dangerous|uneven|unfair|unfavorable|unfavourable|hostile|rough|unkind|unfriendly|rocky|perilous|difficult|hazardous|risky|stormy|ill-disposed|inhospitable|unequal|steep|wicked|cruel|adverse|harsh|unsafe|menacing|tricky|forbidding", "acc"],
        ]),
      ]),
  ]);
})();

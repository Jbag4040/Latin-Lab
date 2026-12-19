/*
 * The Golden Ass, Book 3 — read page by page, a paragraph at a time.
 * Latin from the Perseus text of Apuleius, Metamorphoses (phi1212.phi002).
 * Each page carries two paragraphs, and each paragraph is one composing unit.
 */
(function () {
  const { S, P, book } = LL;

  book({
    id: "golden-ass-3",
    title: "The Golden Ass, Book Three",
    latinTitle: "Metamorphoseon Liber Tertius",
    series: "The Golden Ass",
    volume: 3,
    volumeLabel: "Book Three",
    author: "Apuleius",
    work: "Metamorphoses, Book 3",
    date: "c. AD 170",
    type: "fiction",
    level: 4,
    unit: "paragraph",
    blurb: "Lucius wakes expecting to hang for three murders. The whole town turns out to watch him tried \u2014 and the trial is not what he thinks it is.",
    about: "Book 3 opens on the morning after the killings at Milo\u2019s door. Lucius is marched to the theatre, prosecuted in form, and defends himself in form, while the entire population of Hypata laughs at a joke he has not been told. It is the funniest book of the novel and the one in which everything goes irreversibly wrong.",
    sourceNote: "Text as printed in the Perseus Digital Library. Every page here is verified against it.",
  }, [

    /* ───────────────────────── chapter 1 ───────────────────────── */

    P("ga-3-p1", 4, "The Morning After", "Apuleius", "Metamorphoses 3.1", "c. AD 170", "f",
      "Dawn comes up over a man who expects to be executed before the day is out. Lucius sits on his bed with his arms round his knees and works through the whole trial in advance.",
      [
        S("Just as Dawn, shaking her rosy arm, was riding over the sky with her reddening trappings, and night gave me back to day, torn from untroubled rest. Distress invades my mind at the recollection of the evening's crime, and so, with my feet folded and my palms clasped over my knees in alternating interlacings of the fingers, sitting squatting on the bed in that way, I was weeping abundantly, picturing now the forum and the courts, now the sentence, and finally the executioner himself.", [
          ["Commodum punicantibus phaleris Aurora roseum quatiens lacertum", "just as|exactly as|at that moment|precisely when & redden*|purpl*|crimson|glowing & trapping*|harness|ornament*|disc*|medallion* & dawn|aurora & ros*|pink & shak*|wav*|brandish*|toss* & arm", "abs", "Perseus prints the corrupt \u2018punieantibus\u2019; the standard text has punicantibus"],
          ["caelum inequitabat", "sky|heaven* & rid*|rode|driv*|drove|cours*|gallop*", "impf"],
          ["et me securae quieti revulsum nox diei reddidit.", "and & me & untroubled|carefree|easy|peaceful|secure|quiet & rest|repose|sleep|quiet|calm & torn|wrench*|ripp*|dragg*|pluck*|pull* & night & day & gav*|return*|restor*|hand*|deliver*", "pf"],
          ["Aestus invadit animum vesperni recordatione facinoris;", "distress|turmoil|heat|agitation|a surge|anguish & invad*|seiz*|rush* in|came over|com* over|attack*|overwhelm* & mind|heart|spirit|soul & evening*|last night*|yesterday & recollection|memory|remembrance|thought|recall & crime|deed|act|outrage|misdeed", "pres"],
          ["complicitis denique pedibus ac palmulis", "fold*|cross*|doubl*|tuck* & and so|finally|then|accordingly|in short & feet & and & palm*|hand*", "abs"],
          ["in alternas digitorum vicissitudines super genua connexis", "alternat*|interlock*|crossing|in turn|interchang* & finger* & interlacing*|alternation*|interweaving*|turns|changes & over|above|across|upon & knee* & clasp*|link*|join*|lock*|knit*|fasten*|bound", "abs"],
          ["sic grabatum cossim insidens", "so|in that way|thus|like that|in this way & bed|cot|pallet|couch & squat*|crouch*|hunch*|on my haunches & sit*|sat|perch*|set*|seated", "pa"],
          ["ubertim flebam,", "abundant*|copious*|freely|floods|plentiful*|bitterly & weep*|wept|cry*|cried|tears", "impf"],
          ["iam forum et iudicia, iam sententiam,", "now|at one moment|one minute|first & forum & and & court*|trial*|judgement*|judgment* & now|at another|the next|then & sentence|verdict|judgement|judgment", "acc"],
          ["ipsum denique carnificem imaginabundus.", "himself|the|very & finally|at last|last of all|in the end & executioner|hangman|torturer|headsman & pictur*|imagin*|conjur*|seeing in my mind|visualis*|visualiz*", "pa"],
        ]),
        S("Will any judge fall to me so mild and so kindly that he will be able to pronounce me innocent, smeared as I am with the gore of a triple slaughter and drenched with the blood of so many citizens? Was this the glorious journey that Diophanes the Chaldaean kept insisting I would have?", [
          ["An mihi quisquam tam mitis tamque benivolus iudex obtinget,", "will|shall|is there & me|my & any|anyone|some|a single & so & mild|gentle|lenient|soft|merciful|kind & and & kindly|well-disposed|benevolent|friendly|good-natured|favourable|favorable & judge|juror & fall|com*|be allotted|be assign*|turn up|get|be found", "quest"],
          ["qui me trinae caedis cruore perlitum", "who|that & me & triple|threefold|three & slaughter|murder*|killing*|bloodshed & gore|blood & smear*|daub*|besmear*|plaster*|stain*|cover*", "rels"],
          ["et tot civium sanguine delibutum", "and & so many|all those|that many & citizen*|townsmen|men of the town & blood & drench*|soak*|smear*|anoint*|steep*|dripping|bathed", "pp"],
          ["innocentem pronuntiare poterit?", "innocent|not guilty|guiltless|blameless & pronounc*|declar*|proclaim*|announc*|find|adjudg* & able|can|could|possibl*|power", "fut"],
          ["Hanc illam mihi gloriosam peregrinationem fore", "this & that|the & me|my & glorious|famous|splendid|illustrious|renowned|celebrated & journey|travel*|expedition|trip|voyage|wandering & would|was going to|be", "inf"],
          ["Chaldaeus Diophanes obstinate praedicabat.", "chaldaean|chaldean|the astrologer & diophanes & obstinate*|insistent*|stubborn*|doggedly|persistent*|kept & declar*|insist*|proclaim*|predict*|foretold|foretell*|announc*|promis*", "impf", "Diophanes is the fortune-teller from Book 2, who promised Lucius a famous journey. He was right, though not in the way either of them expected"],
        ]),
      ]),

    /* ───────────────────────── chapter 2 ───────────────────────── */

    P("ga-3-p2", 4, "Lictors at the Door", "Apuleius", "Metamorphoses 3.2", "c. AD 170", "f",
      "He does not have to wait long. The magistrates arrive with their men and the house fills up; two lictors take hold of him, and he does not resist.",
      [
        S("As I was turning these things over again and again with myself and wailing over my fortunes, the doors were being struck from time to time and our gateway was resounding with repeated shouting.", [
          ["Haec identidem mecum replicans", "this|these & again and again|repeatedly|over and over|time and again|continually & with myself|to myself|in my own mind|over in my mind & turn*|going over|repeat*|unfold*|revolv*|run* over|rehears*|folding back", "pa"],
          ["fortunas meas eiulabam:", "fortune*|luck|lot|circumstance* & my & wail*|lament*|howl*|cry*|cried|moan*|bewail*", "impf"],
          ["quati fores interdum", "struck|strik*|beat*|batter*|knock*|shak*|rattl* & door* & from time to time|now and then|at intervals|occasionally|meanwhile|every so often", "inf"],
          ["et frequenti clamore ianuae nostrae perstrepi;", "and & repeat*|constant|frequent|continual|incessant|insistent & shout*|clamour|clamor|uproar|yell*|noise|outcry & gateway|door*|entrance|gate & our & resound*|ring*|rang|echo*|din*|clatter*|thunder*|roar*", "inf"],
        ]),
        S("There was no delay before, with the house thrown open by a great inrush, everything was filled with magistrates and their attendants and a mixed crowd, and at once two lictors, by order of the magistrates, laying hands on me, began to drag me away \u2014 and indeed I was not resisting.", [
          ["nec mora, cum magna inruptione patefactis aedibus", "no|nor|not & delay|waiting|pause|time lost|hesitation & before|when|and then & great|mighty|huge|big|violent|massive & inrush|irruption|burst|invasion|charge|rush & open*|unbarr* & house|building|hall|the place|doors", "abs"],
          ["magistratibus eorumque ministris et turbae miscellaneae cuncta completa", "magistrate*|officials|the authorities & and & their & attendant*|servant*|officer*|men|assistant*|staff & and & crowd|mob|throng|press|multitude & mixed|miscellaneous|assorted|motley|jumbled|of all sorts & everything|all|the whole place|every part & fill*|crowd*|pack*|cramm*|thronged", "abl.i"],
          ["statimque lictores duo de iussu magistratuum", "at once|immediately|straight away|instantly|promptly & and & lictor* & two & order*|command*|bidding|instruction*|authority & magistrate*|officials|the authorities", "nom"],
          ["immissa manu trahere me sane non renitentem occipiunt.", "hands|hand|seiz*|grabb*|a grip|taking hold & drag*|haul*|pull*|lead*|march* & me & indeed|truly|certainly|to be sure|at all|really & not & resist*|struggl*|fighting back|opposing|holding back & beg*|start*|set about|proceed*", "pres"],
        ]),
      ]),

    P("ga-3-p3", 4, "Everyone Is Laughing", "Apuleius", "Metamorphoses 3.3", "c. AD 170", "f",
      "The whole town follows him down the street. Lucius, walking with his eyes on the ground, steals a sideways look and notices something he cannot account for.",
      [
        S("And the moment we set foot in the first alley, at once the whole city, poured out into the open in a remarkable press, follows after us.", [
          ["Ac dum primum angiportum insistimus,", "and & the moment|as soon as|while|once|when & first & alley|lane|side street|narrow street|passage & set foot|step*|stand*|stood|enter*|tread*|walk* into", "pres"],
          ["statim civitas omnis in publicum effusa", "at once|immediately|straight away|instantly & city|town|whole population & whole|all|entire|every & open|the street*|public & pour*|spill*|stream*|flooding|turn* out|emptied", "pp"],
          ["mira densitate nos insequitur,", "remarkable|wonderful|astonishing|extraordinary|striking|amazing & press|density|crush|throng|closeness|crowding & us & follow*|pursu*|com* after|chas*|dog*|trail*", "dep"],
        ]),
        S("And although I was walking miserably with my head already cast down to the ground, indeed to the underworld itself, nevertheless with a sidelong glance I catch sight of a thing of the very greatest astonishment: for among so many thousands of the people shouting round us there was absolutely nobody there who was not bursting with laughter.", [
          ["et quamquam capite in terram, immo ad ipsos inferos iam deiecto", "and & although|though & head & ground|earth|the dust & indeed|rather|in fact|no & very|themselves|the & underworld|the dead|hell|the shades|below & already|now & cast down|lower*|dropp*|sunk|hung|bow*|bent|flung down", "conc"],
          ["maestus incederem,", "miserabl*|sadly|gloom*|dejected*|wretched*|downcast|sorrowful* & walk*|march*|mov*|going|pac*|advanc*|step*", "impf"],
          ["obliquato tamen aspectu rem admirationis maximae conspicio;", "sidelong|sideways|slanting|out of the corner|askance|oblique & nevertheless|yet|still|however|all the same|even so & glance|look|gaze|eye|sight & thing|something|a matter|a sight & astonishment|amazement|wonder|surprise & greatest|utmost|extreme|the very & catch sight|see|saw|notic*|observ*|spot*|glimps*", "pres"],
          ["nam inter tot milia populi circumstrepentis", "for|because|and & among|amid|in the middle of|surrounded by & so many|all those|that many & thousand* & people|crowd|folk|populace & shout*|clamour*|clamor*|roar*|din*|making a noise|bawling|yelling", "gen"],
          ["nemo prorsum, qui non risu dirumperetur, aderat.", "nobody|no one|not a soul|none & absolutely|utterly|at all|downright|positively|simply & who|that & not & laugh*|mirth & burst*|splitting|breaking|dying & there|present|to be seen|in the crowd", "res"],
        ]),
      ]),

    P("ga-3-p4", 4, "Led Round and Put Up", "Apuleius", "Metamorphoses 3.4", "c. AD 170", "f",
      "He is paraded through every street like a scapegoat, set before the tribunal \u2014 and then the crowd demands the trial be moved to the theatre, because there are too many of them to fit.",
      [
        S("At last, all the streets having been wandered through, and led round corner by corner in the manner of those with whom they expiate the threats of portents with purifying atonements and victims carried about the market, I am set up before the forum and its tribunal.", [
          ["Tandem pererratis plateis omnibus", "at last|finally|at length|in the end & wander*|rov*|travers*|roam*|tramp*|been through|going through & street*|square*|thoroughfare*|avenue* & all|every|the whole", "abs"],
          ["et in modum eorum, quibus lustralibus piamentis", "and & manner|fashion|way|style|like & those|the men|them & whom|which & purif*|lustral|cleansing|expiatory & atonement*|offering*|sacrifice*|rites|propitiation*", "rels"],
          ["minas portentorum hostiis circumforaneis expiant,", "threat*|menace*|warning*|omens|the dangers & portent*|prodig*|omen*|sign*|wonder* & victim*|sacrifice*|beast*|offering* & carried about|paraded|led round|market|from street to street & expiat*|atone*|avert*|purif*|appeas*|ward*", "pres"],
          ["circumductus angulatim", "led round|march* round|paraded|taken round|carried round|conduct* round & corner by corner|from corner to corner|round every corner|street by street|at every turn", "pp"],
          ["forum eiusque tribunal astituor:", "forum & and & its & tribunal|judgement seat|judgment seat|bench|platform & set up|stationed|plac*|stood|brought|posted|made to stand", "pres"],
        ]),
        S("And now, with the magistrates seated on a lofty platform, and now with the public herald calling for silence, suddenly they all with one agreeing voice demand that the trial should be rendered in the theatre only, on account of the size of the gathering, which was in danger from the excessive density of the crush.", [
          ["iamque sublimo suggestu magistratibus residentibus,", "now|and & lofty|high|raised|elevated|towering & platform|dais|stage|seat|tribunal|bench & magistrate*|officials|the authorities & seat*|sitting|sat|took their places|settl*|in place", "abs", "Perseus prints sublimo for the usual sublimi \u2014 the ablative of sublimis"],
          ["iam praecone publico silentium clamante,", "now|and & herald|crier & public|town|official & silence|quiet|order|hush & call*|cry*|cried|shout*|proclaim*|demand*|bawl*", "abs"],
          ["repente cuncti consona voce flagitant,", "suddenly|at once|abruptly|of a sudden & all|everyone|the whole crowd & agreeing|one|single|united|unanimous|common & voice & demand*|clamour*|clamor*|insist*|call*|cry* out|urg*", "pres"],
          ["propter coetus multitudinem,", "on account of|because of|owing to|given|for & gathering|assembly|crowd|concourse|meeting & size|number*|multitude|greatness", "acc"],
          ["quae pressurae nimia densitate periclitaretur,", "which|that & crush|pressure|squeeze|press|crowding & excessive|too great|extreme|overwhelming|dangerous|undue & density|closeness|tightness|packing|compression & in danger|endanger*|imperil*|risk*|threaten*", "rels"],
          ["iudicium tantum theatro redderetur.", "trial|hearing|court|the case|judgement|judgment & only|alone|just|merely & theatre|theater & render*|held|giv*|gav*|conduct*|deliver*|transferr*|mov*", "res"],
        ]),
      ]),

    P("ga-3-p5", 4, "The House Fills", "Apuleius", "Metamorphoses 3.5", "c. AD 170", "f",
      "The theatre packs out in moments \u2014 people wrapped round columns, hanging off statues, heads through the windows \u2014 and Lucius is marched into the middle of the orchestra like a sacrifice.",
      [
        S("There was no delay before the people, running forward in all directions, filled the enclosure of the auditorium with remarkable speed. They had also stuffed the entrances and the whole roof full.", [
          ["Nec mora, cum passim populus procurrens", "no|nor|not & delay|waiting|pause|time lost|hesitation & before|when|and then & in all directions|everywhere|on all sides|from every side|all over & people|crowd|populace|public & running forward|rush*|surg*|streaming|charg*|pouring|hurrying", "pa"],
          ["caveae consaeptum mira celeritate complevit:", "auditorium|the seating|the hollow|the stands|cavea & enclosure|enclosed space|precinct|ring|the fenced area & remarkable|wonderful|astonishing|extraordinary|amazing|striking & speed|swiftness|quickness|rapidity & fill*|pack*|cramm*|thronged|flooded", "pf"],
          ["aditus etiam et tectum omne fartim stipaverant;", "entrance*|approach*|gangway*|doorway*|way* in & also|too|as well|even & and & roof & whole|entire|all|every part & stuff*|cramm*|pack*|tight*|solid*|jamm* & fill*|pack*|cramm*|crowd*|jamm*|wedg*", "plpf"],
        ]),
        S("Very many were entwined round the columns, others were hanging from the statues, some were half visible through the windows and the panelled ceilings; nevertheless they all, in their remarkable eagerness to see, were neglecting the dangers to their safety. Then the public servants bring me forward through the middle of the stage like some victim, and set me in the middle of the orchestra.", [
          ["plerique columnis implexi,", "most|many & column*|pillar* & entwin*|wrapp*|twin*|clung|cling*|wound|coil*|clasp*", "pp"],
          ["alii statuis dependuli,", "other*|some & statue* & hang*|hung|dangl*|suspend*|swing*|slung", "nom"],
          ["nonnulli per fenestras et lacunaria semiconspicui,", "some|a few|several|others & window* & and & panel*|coffer*|ceiling*|rafters & half visible|half seen|partly visible|half in view|showing half", "nom"],
          ["miro tamen omnes studio visendi", "remarkable|wonderful|extraordinary|astonishing|amazing|striking & nevertheless|yet|still|however|all the same|even so & all|everyone & eager*|zeal|enthusiasm|keenness|passion|appetite & see*|look*|watch*|view*|sight*", "ger"],
          ["pericula salutis neglegebant.", "danger*|risk*|peril* & safety|life|lives|their necks & neglect*|disregard*|ignor*|took no|taking no|car* nothing|thought nothing", "impf"],
          ["Tunc me per proscaenium medium velut quandam victimam", "then|at that point|next & me & stage|proscenium|the boards & middle|midst|centre|center|across & like|as|in the manner of & some|a & victim|sacrifice|offering|beast", "acc"],
          ["publica ministeria producunt et orchestrae mediae sistunt.", "public|official|the town*|state & servant*|attendant*|officers|staff|officials & bring*|brought|lead*|led|march*|conduct*|usher* & and & orchestra & middle|midst|centre|center & set*|stat*|plac*|stood|post*|halt*", "pres"],
        ]),
      ]),

    /* ───────────────────────── chapter 3 ───────────────────────── */

    P("ga-3-p6", 4, "The Prosecutor Rises", "Apuleius", "Metamorphoses 3.6", "c. AD 170", "f",
      "An elderly prosecutor is called. A water clock is started \u2014 a little jar dripping like a strainer \u2014 and he opens on the dignity of the state.",
      [
        S("So, called again by the herald's broad bellow, a certain elderly accuser rises; and when water had been poured in for the space of his speaking, into a little vessel finely pierced in the manner of a strainer and flowing down drop by drop on this account, he addresses the people in this way.", [
          ["Sic rursum praeconis amplo boatu citatus", "so|thus|in this way & again|once more|a second time|anew & herald*|crier* & broad|loud|great|full|ample|booming & bellow|roar|shout|cry|call|bawl & call*|summon*|cit*|nam*", "pp"],
          ["accusator quidam senior exsurgit,", "accuser|prosecutor|the prosecution|plaintiff & certain|a|some & elder*|old*|aged|senior & ris*|rose|stand* up|stood up|got up|got to his feet", "pres"],
          ["et ad dicendi spatium vasculo quodam", "and & speak*|his speech|address*|pleading & space|time|period|allowance|length & little vessel|small jar|little jar|small vessel|flask|pot & certain|a|some", "ger"],
          ["in vicem coli graciliter fistulato", "manner|the way|place|stead|like & strainer|colander|sieve|filter & finely|slender*|delicate*|thin*|narrow*|minutely & pierc*|perforat*|tub*|hol*|bor*|fitted with a pipe", "pp"],
          ["ac per hoc guttatim defluo infusa aqua,", "and & on this account|for this reason|so|accordingly|therefore|by this means & drop by drop|in drops|by drops|drip*|a drop at a time & flow*|run*|trickl*|drain*|falling & pour*|fill*|put in|introduc* & water", "abs", "A clepsydra, the water clock that timed a speech in court. The jar is pierced so it empties at a fixed rate"],
          ["populum sic adorat:", "people|crowd|assembly|the court & so|thus|in this way|like this|as follows & address*|speak*|spok*|appeal*|harangu*|begin*", "pres"],
        ]),
        S("This is no small matter that is being handled, most holy citizens, and it looks especially to the peace of the whole city and will be of serious profit as an example. For which reason it is the more fitting that you, each and all, should diligently provide for the public dignity, so that an abominable murderer shall not have carried out with impunity the butchery of so many killings, which he committed in blood.", [
          ["Neque parva res ac praecipue pacem civitatis cunctae respiciens", "no|not|nor & small|slight|little|trifling|minor & matter|thing|business|case|affair & and & especial*|particular*|chiefly|above all|principally & peace|quiet|good order|tranquillity|tranquility & city|state|community|town & whole|entire|all & look*|regard*|concern*|hav* to do with|touch*|bear* on", "pa"],
          ["et exemplo serio profutura tractatur Quirites sanctissimi.", "and & example|precedent|a lesson|instance & serious*|grave*|in earnest|important*|weighty & profit*|benefit*|be of use|useful|advantag*|do good|of value & handl*|treat*|deal* with|brought|being tried|before you & citizen*|quirites|men of the town|gentlemen & most holy|most sacred|most reverend|most august|most honourable|most honorable", "pres"],
          ["Quare magis congruit sedulo singulos atque universos vos", "for which reason|wherefore|and so|therefore|accordingly & more|rather & fitting|right|proper|suitable|agree*|becom* & diligent*|careful*|earnest*|attentive*|painstaking*|assiduous* & each|one by one|individual*|singly|every one & and & all|everyone|together|collectively|as a body|the whole & you", "pres"],
          ["pro dignitate publica providere,", "for|on behalf of|in the interest of|in defence of|in defense of & dignity|honour|honor|standing|reputation|good name & public|of the state|the community*|common & provid*|look out|tak* thought|see to|car*|mak* provision|guard*", "inf"],
          ["ne nefarius homicida tot caedium lanienam,", "lest|that & not|no|never & abominabl*|wicked|monstrous|vile|unspeakable|impious & murderer|killer|homicide|assassin & so many|all those|that many & killing*|murder*|slaughter*|death* & butchery|slaughter|shambles|massacre|carnage|bloodbath", "pur"],
          ["quam cruenter exercuit, impune commiserit.", "which|that & bloodily|in blood|cruelly|savagely|with bloodshed|bloodthirstily & committ*|carried out|perpetrat*|work*|practis*|practic*|did|done & with impunity|unpunished|get away|got away|free & commit*|carried out|perpetrat*|brought about|done|accomplish*", "res"],
        ]),
      ]),

    P("ga-3-p7", 4, "I Am the Night Watch", "Apuleius", "Metamorphoses 3.7", "c. AD 170", "f",
      "The prosecutor insists he has no private grudge \u2014 he is the prefect of the night watch, and on his rounds at the third hour he saw what he is about to describe.",
      [
        S("And do not suppose that I am raging out of a grudge of my own, driven by private quarrels: for I am the prefect of the night watch, and I do not believe that anybody down to this present day can find fault with my unsleeping carefulness.", [
          ["Nec me putetis privatis simultatibus instinctum", "and & not|don*|nor & me|i & suppos*|think*|imagin*|believ*|assum*|reckon* & private|personal|my own & quarrel*|grudge*|feud*|enmit*|rivalr*|ill will & driv*|instigat*|stirr*|prompt*|spurr*|urg*|mov*", "pp"],
          ["odio proprio saevire:", "grudge|hatred|spite|hate|ill will|malice & own|personal|private & rag*|savag*|be fierce|act cruelly|venting|fury|storm*", "inf"],
          ["sum namque nocturnae custodiae praefectus,", "am & for|because|indeed & night|nightly|nocturnal & watch|guard|patrol|watchmen & prefect|commander|captain|officer|in charge|head", "pres"],
          ["nec in hodiernum credo quemquam pervigilem diligentiam meam culpare posse.", "not|nor|no & this present day|today|this day|now & believ*|think*|suppos*|imagin* & any*|a single|one & unsleeping|ever-watchful|sleepless|wakeful|vigilant|all-night & carefulness|diligence|attentiveness|watchfulness|care|thoroughness & my & blam*|criticis*|criticiz*|fault|reproach*|complain* & can|abl*|possibl*|power", "inf"],
        ]),
        S("In short, I shall set out the thing itself, and what was done in the night, faithfully. For when by now, at about the third watch, I was going round, examining every single thing door by door with scrupulous carefulness through the whole city, I catch sight of this most cruel young man busy with killings all over the place with his sword drawn.", [
          ["Rem denique ipsam et quae nocte gesta sunt cum fide proferam:", "thing|matter|facts|case|business & in short|finally|then|now|accordingly & itself|the very & and & what|the things|which|that & night & done|happen*|carried out|took place|occurr*|transpir* & faith*|honest*|accurat*|truthful*|reliab* & set out|stat*|report*|present*|lay before|tell|giv*|produc*", "fut"],
          ["nam cum fere iam tertia vigilia", "for|because & when|while|since|as & about|roughly|nearly|more or less|around & now|by then|already & third & watch|hour of the night", "abl.t"],
          ["scrupulosa diligentia cunctae civitatis ostiatim singula considerans circumirem,", "scrupulous|painstaking|meticulous|exact|careful|minute & carefulness|care|diligence|attention|thoroughness & whole|entire|all & city|town & door by door|from door to door|house by house|at every door & every single thing|every detail|one by one|each & examin*|inspect*|consider*|checking|scrutinis*|scrutiniz*|look* at & going round|mak* my rounds|patrol*|went round|circl*|walk* round", "cum"],
          ["conspicio istum crudelissimum iuvenem", "catch sight|see|saw|notic*|observ*|spot*|set eyes & this|that|the & most cruel|cruellest|cruelest|savage|utterly cruel|brutal & young man|youth|fellow", "pres"],
          ["mucrone destricto passim caedibus operantem,", "sword|blade|point|weapon & draw*|drew|unsheath*|bare*|out|naked & all over the place|everywhere|at random|in all directions|on every side|indiscriminate* & killing*|slaughter*|murder*|bloodshed|butchery & busy|engag*|at work|working|occupi*|hard at it", "pa"],
        ]),
      ]),

    P("ga-3-p8", 4, "Three Bodies at His Feet", "Apuleius", "Metamorphoses 3.8", "c. AD 170", "f",
      "The accusation reaches its point: three men dead at the accused's feet, still breathing, and the killer running for a dark doorway.",
      [
        S("And by now three in number, done away with by his savagery, were twitching in a great deal of blood before his very feet, their bodies still breathing. And he himself indeed, deservedly shaken by the awareness of so great a crime, at once fled and, slipping away into a certain house under the protection of the darkness, lay hidden the whole night through.", [
          ["iamque tres numero saevitia eius interemptos", "by now|already|and & three & number|all told|count & savager*|cruelty|ferocity|brutality|violence|fury & his & done away|kill*|slain|slaughter*|murder*|destroy*|dispatch*", "pp"],
          ["ante pedes ipsius spirantibus adhuc corporibus", "before|in front of|at & feet & his|the man*|him & breath*|alive|panting|gasping & still|yet|even then & bod*|form*|frame*", "abs"],
          ["in multo sanguine palpitantes.", "a great deal|much|a quantity|plenty|a pool|deep & blood|gore & twitch*|palpitat*|quiver*|throbb*|convuls*|shudder*|writh*", "pa"],
          ["Et ipse quidem conscientia tanti facinoris merito permotus", "and & himself|he & indeed|certainly|for his part|of course|to be sure & awareness|consciousness|knowledge|conscience|sense & so great|such|that great|so terrible & crime|deed|act|outrage|misdeed & deserved*|rightly|with reason|justly|naturally|as well he might & shaken|disturb*|alarm*|agitat*|stirr*|unnerv*|thrown", "pp"],
          ["statim profugit", "at once|immediately|straight away|instantly|promptly & fled|flee*|ran|run*|bolt*|made off|escap*|took flight", "pf"],
          ["et in domum quandam praesidio tenebrarum elapsus", "and & house|doorway|building & certain|a|some & protection|cover|shelter|safeguard|guard|help & dark*|shadow*|gloom|night & slipp*|escap*|glid*|stole|steal*|got away|mad* off", "pp"],
          ["perpetem noctem delituit;", "whole|entire|all|unbroken & night & lay hidden|hid|hiding|lurk*|kept out of sight|conceal*|remain* hidden", "pf"],
        ]),
        S("But the providence of the gods, which allows nothing to go unpunished for the guilty, waited for him in the morning before that man could slip away by secret routes, and I took care to bring him to the most solemn oath of your court. You have, then, a defendant polluted by so many killings, a defendant caught in the act, a defendant who is a foreigner: so pass your sentences firmly against a man who is a stranger, for a crime which you would punish severely even in a citizen of your own.", [
          ["sed providentia deum, quae nihil impunitum nocentibus permittit,", "but & providence|foresight|care|watchfulness & god* & which|that & nothing|not a thing & unpunish*|without punishment|to go free|scot-free|unavenged & guilty|wrongdoer*|offender*|criminal* & allow*|permit*|let*|suffer*|grant*", "rels"],
          ["priusquam iste clandestinis itineribus elaberetur,", "before|until & that man|he|this man|that fellow & secret|hidden|clandestine|stealthy|covert|unseen & route*|path*|way*|road*|journey* & slip away|escap*|get away|got away|steal*|stole|glid*", "res"],
          ["mane praestolatus", "morning|at dawn|first thing|early & wait*|await*|watch* for|look* out", "dep"],
          ["ad gravissimum iudicii vestri sacramentum eum curavi perducere.", "most serious|most weighty|most grave|solemn & court|trial|judgement|judgment|tribunal & your & oath|sworn|bond & him & saw to it|mad* sure|arrang*|car*|had & bring*|brought|lead*|led|conduct*|hal*", "pf"],
          ["Habetis itaque reum tot caedibus impiatum,", "hav*|here is|there is|before you & then|so|therefore|accordingly & defendant|accused|man on trial|prisoner|culprit & so many|all those|that many & killing*|murder*|slaughter*|death* & pollut*|defil*|stain*|tainted|befoul*|unclean", "pp"],
          ["reum coram deprensum, reum peregrinum:", "defendant|accused|man|prisoner & in the act|red-handed|on the spot|caught|openly & caught|taken|seiz*|detect*|apprehend*|found & defendant|accused|man|prisoner & foreigner|stranger|outsider|an alien|not one of us|from outside", "acc"],
          ["constanter itaque in hominem alienum ferte sententias", "firm*|steadfast*|resolute*|unwavering*|without flinching|consistent* & so|then|therefore|accordingly & man|fellow|person & stranger|foreign|outsid*|alien|not your own & pass|giv*|gav*|deliver*|cast|bring*|return*|record* & sentence*|verdict*|vote*|judgement*|judgment*|decision*", "imp"],
          ["de eo crimine, quod etiam in vestrum civem severiter vindicaretis.", "crime|charge|offence|offense|count & which|that & even|also|too & your & citizen|townsman|one of your own & severe*|harsh*|sternly|rigorous*|strict* & punish*|aveng*|exact*|visit*|deal* with|proceed*", "res", "Perseus runs quod and etiam together as \u2018quodetiam\u2019; we print them separately"],
        ]),
      ]),

    /* ───────────────────────── chapter 4 ───────────────────────── */

    P("ga-3-p9", 4, "Nothing but Tears", "Apuleius", "Metamorphoses 3.9", "c. AD 170", "f",
      "The prosecution rests. Lucius is invited to reply, and finds he can do nothing but cry \u2014 not at the charge, he says, but at his own conscience.",
      [
        S("Having spoken in this way, the very fierce accuser checked his monstrous voice, and at once the herald was ordering me to begin, if I wished to answer anything to those charges.", [
          ["Sic profatus accusator acerrimus", "so|thus|in this way|like this & speak*|spok*|declar*|said|say*|finish* & accuser|prosecutor|the prosecution|plaintiff & very fierce|fiercest|most savage|bitter*|violent*|vehement*", "dep"],
          ["immanem vocem repressit,", "monstrous|huge|enormous|tremendous|fearful|prodigious & voice|roar|bellow|tones & check*|held back|restrain*|stopp*|curb*|suppress*|brought to an end", "pf"],
          ["ac me statim praeco,", "and & me & at once|immediately|straight away|instantly|promptly & herald|crier", "nom"],
          ["si quid ad ea respondere vellem, iubebat incipere.", "if & anything|something|any reply|aught & those|these|the charges|them|that & answer*|repl*|respond* & wish*|want*|car*|chos*|choos*|desir* & order*|bid*|bad*|told|command*|direct* & begin|start*|proceed*|speak", "impf"],
        ]),
        S("But I at that moment of time was able to do nothing more than weep, by Hercules not so much looking at the savage accusation as at my own wretched conscience.", [
          ["At ego nihil tunc temporis amplius quam flere poteram,", "but & i & nothing & at that moment|then|at that time|at that point & time & more|further|beyond|else & than & weep|cry|crying|weeping|tears & able|can|could|capabl*", "impf"],
          ["non tam Hercule truculentam accusationem intuens", "not & so much|as much & hercules|good god|heaven knows|by heaven|i swear & savage|ferocious|fierce|grim|brutal|truculent & accusation|charge|indictment|prosecution|case & look*|gaz*|regard*|eye*|star*|contemplat*|facing", "pa"],
          ["quam meam miseram conscientiam;", "as|than & my & wretched|miserable|unhappy|poor|guilty|sorry & conscience|awareness|guilt|knowledge|conscious*", "acc"],
        ]),
      ]),

    P("ga-3-p10", 4, "A Courage from Heaven", "Apuleius", "Metamorphoses 3.10", "c. AD 170", "f",
      "A boldness arrives from somewhere. Lucius opens by conceding the hardest point against him: with three bodies on display, no amount of truth is going to persuade a crowd.",
      [
        S("But nevertheless, with a boldness having arisen from heaven, I spoke to those charges in this way: I am not myself unaware how hard a thing it is, when the bodies of three citizens have been laid out, for the man who is accused of the killing to persuade so great a multitude that he is innocent, however truly he may speak and however freely he may confess to the deed.", [
          ["sed tamen oborta divinitus audacia sic ad illa:", "but & nevertheless|yet|still|all the same|even so|however & aris*|sprung|spring*|com*|cam*|welling up|rising & from heaven|divine*|from the gods|heaven-sent|god-given|from above & boldness|courage|daring|nerve|audacity|spirit & so|thus|in this way|like this|as follows & those|the charges|them|that|these", "abs"],
          ["Nec ipse ignoro, quam sit arduum,", "not|nor & myself|i|for my part & unaware|ignorant|do not know|don*|fail to see|blind & how & hard|difficult|steep|arduous|tough|no easy", "pres"],
          ["trinis civium corporibus expositis", "three|triple|threefold & citizen* & bod*|corpse*|form* & laid out|display*|expos*|set out|put on show|on view", "abs"],
          ["eum qui caedis arguatur,", "the man|him|a man|one & who|that & killing|murder|slaughter|the deaths|bloodshed & accus*|charg*|arraign*|indict*|on trial|blam*", "rels"],
          ["quamvis vera dicat et de facto confiteatur ultro,", "however|although|though|no matter how & true|truth|truly|honest* & speak*|spok*|say*|said|tell*|told & and & deed|act|the fact|what was done|the thing & confess*|admit*|own*|acknowledg*|avow* & freely|of his own accord|voluntarily|unprompted|willingly|without being asked", "conc"],
          ["tamen tantae multitudini, quod sit innocens, persuadere.", "nevertheless|yet|still|all the same|even so & so great|such|that great|so large|so big & multitude|crowd|throng|assembly|audience & that & innocent|not guilty|guiltless|blameless & persuad*|convinc*|prov*|satisfy*|satisfi*|mak* believe", "inf"],
        ]),
        S("But if the kindness of the public will grant me a hearing for a little while, I shall easily teach you fully that I am bearing so great an odium of a charge, and a trial for my life, undeservedly, not by my own deserving but by the chance outcome of a reasonable indignation.", [
          ["Sed si paulisper audientiam publica mihi tribuerit humanitas,", "but & if & a little|briefly|for a moment|a short time & hearing|audience|attention|a chance to speak & public|common|of the people & me & grant*|giv*|gav*|allow*|afford*|concede*|bestow* & kindness|humanity|good nature|courtesy|generosity|fellow feeling", "cond"],
          ["facile vos edocebo", "easil*|readily|without difficulty|soon|at once & you & teach*|show*|prov*|mak* clear|explain*|demonstrat*|satisfy*", "fut"],
          ["me discrimen capitis non meo merito,", "me|i & trial|peril|danger|risk|crisis|hazard & life|my head|a capital|death & not & my & deserving|desert*|merit|fault|doing|account", "acc"],
          ["sed rationabilis indignationis eventu fortuito", "but & reasonable|justifiable|rational|understandable|well-founded|defensible & indignation|anger|outrage|resentment|wrath & outcome|result|upshot|issue|event|consequence & chance|accidental|fortuitous|random|haphazard", "abl.c"],
          ["tantam criminis invidiam frustra sustinere.", "so great|such|that great|so much|so heavy & charge|crime|accusation|the case & odium|unpopularity|hatred|ill will|resentment|obloquy & undeserved*|in vain|for nothing|without cause|needless*|groundless* & bear*|bor*|endur*|sustain*|suffer*|under*|carrying", "inf"],
        ]),
      ]),

    /* ───────────────────────── chapter 5 ───────────────────────── */

    P("ga-3-p11", 4, "Coming Home from Dinner", "Apuleius", "Metamorphoses 3.11", "c. AD 170", "f",
      "The defence begins. Lucius admits the one thing he will admit \u2014 that he had been drinking \u2014 and describes what he found at Milo's door.",
      [
        S("For when I was making my way back from dinner somewhat later than usual, and in any case the worse for drink \u2014 which indeed I shall not deny is a genuine fault of mine \u2014 before the very doors of my lodging (and I am putting up with the good Milo, a citizen of yours) I see certain most savage robbers trying the entrance,", [
          ["Nam cum a cena me serius aliquanto reciperem", "for|because & when|as|while & dinner|supper & me|myself|i & later|late & somewhat|a good deal|considerably|rather|a bit & mak* my way back|return*|com* back|cam* back|getting back|withdraw*|betak*", "cum"],
          ["potulentus alioquin,", "worse for drink|drunk|tipsy|in drink|full of wine|had been drinking & in any case|besides|anyway|as it was|for that matter|moreover", "nom"],
          ["quod plane verum crimen meum non diffitebor,", "which|and this|a thing & plain*|clear*|frank*|quite|indeed|certainly & genuine|real|true|actual & fault|charge|crime|offence|offense & my|of mine & not & disown|disclaim|refus* to admit|den*", "fut"],
          ["ante ipsas fores hospitii", "before|in front of|at & very & door*|gate & lodging|the house|where i was staying|my host*|quarters", "acc"],
          ["(ad bonum autem Milonem civem vestrum devorto)", "good & and|now|indeed|for & milo & citizen|townsman & your|of yours & put*|stay*|lodg*|guest|am quarter*", "pres"],
          ["video quosdam saevissimos latrones aditum temptantes", "see|saw|catch sight|notic*|observ*|spot* & certain|some|a number of|a few & most savage|savagest|utterly savage|the most brutal|fierce*|wild* & robber*|brigand*|bandit*|thieves & entrance|the door*|way in|approach & try*|attempt*|testing|work* at|assail*", "pa"],
        ]),
        S("and eager to tear out the doors of the house with their hinges wrenched round, and with all the bars, which had been fastened most carefully, violently torn away, already deliberating among themselves about the destruction of the people living there.", [
          ["et domus ianuas cardinibus obtortis evellere gestientes", "and & house & door*|gates & hinge*|pivot* & wrench*|twist*|wrest*|turn*|forc*|lever* & rip*|wrench*|pull*|tear*|prise|pry|force out & eager|keen|itching|wild|longing|straining|bent on", "pa"],
          ["claustrisque omnibus, quae accuratissime affixa fuerant,", "bar*|bolt*|lock*|fastening* & and & all|every & which|that & most careful*|very careful*|with the greatest care|scrupulous*|exact*|meticulous* & fasten*|fix*|secur*|attach*|bolt*|set", "plpf"],
          ["violenter evulsis", "violent*|by force|forcibly|with violence|roughly|brutally & torn away|wrench*|ripp*|pull*|torn off|prised|pried|forced", "abs"],
          ["secum iam de inhabitantium exitio deliberantes.", "among themselves|together|with one another|between them|with each other & already|now|by then & people living there|inhabitant*|the household|those inside|the occupant*|dwellers & destruction|death|doom|killing|making an end|murder & deliberat*|discuss*|debat*|consult*|plann*|taking counsel|weighing", "pa"],
        ]),
      ]),

    P("ga-3-p12", 4, "The Biggest of Them Speaks", "Apuleius", "Metamorphoses 3.12", "c. AD 170", "f",
      "One of the robbers \u2014 quicker of hand and bigger of body than the rest \u2014 gives his companions their orders.",
      [
        S("Finally one of them, both readier of hand and more enormous of body, was urging on the others too with these addresses: come now, lads, with what manly spirits and brisk strength let us attack them while they are sleeping.", [
          ["Unus denique et manu promptior et corpore vastior", "one & finally|then|in the end|at last|in short & and & hand & read*|quick*|prompt*|handier|nimbl* & and & bod*|frame*|build & enormous|huge|vast*|bigger|more massive|larger", "nom"],
          ["his affatibus et ceteros incitabat:", "these & address*|words|speech*|utterance*|remark*|terms & and & other*|the rest|his companions|remaining & urg*|rous*|spurr*|stirr*|inciting|encourag*|egg*", "impf"],
          ["heus pueri,", "come now|hey|ho|look here|now then|listen & lad*|boy*|men|fellows", "voc"],
          ["quam maribus animis et viribus alacribus", "what|how & manly|virile|male|bold|stout|brave & spirit*|heart*|courage|mind* & and & strength|force*|power*|might|vigour|vigor & brisk|lively|eager|keen|active|ready", "abl.m"],
          ["dormientes aggrediamur.", "sleep*|asleep & attack*|assail*|fall* on|go for|set upon|assault*", "pres"],
        ]),
        S("Let all hesitation, let all cowardice depart from the breast: let slaughter walk through the whole house with the sword drawn. Whoever lies sleeping, let him be butchered; whoever tries to fight back, let him be struck down. So shall we get away safe, if we leave nobody safe in the house.", [
          ["Omnis cunctatio, ignavia omnis facessat e pectore;", "all|every & hesitation|delay|hanging back|holding back|pause & cowardice|idleness|sloth|faint-heartedness|weakness|timidity & all|every & depart|be gone|go|get out|leave|clear out|away & breast|heart|chest|mind", "opt"],
          ["stricto mucrone per totam domum caedes ambulet:", "draw*|drew|unsheath*|bare*|out|naked & sword|blade|point|steel & whole|entire|all|every part & house|building|place & slaughter|murder|killing|death|carnage|butchery & walk*|go|stroll*|pass*|rang*|mak* its way", "opt"],
          ["qui sopitus iacebit, trucidetur;", "whoever|who|anyone|the man & sleep*|asleep|slumber*|drowsy & lie*|lying|lay|is found & butcher*|slaughter*|cut down|kill*|slain|put to the sword", "opt"],
          ["qui repugnare temptaverit, feriatur.", "whoever|who|anyone|the man & fight back|resist*|oppos*|struggl*|put up a fight|defend & tr*|attempt*|venture*|seek*|sought|dare* & strik*|struck|cut down|hit|smitten|kill*", "opt"],
          ["Sic salvi recedemus,", "so|thus|in this way|that way|then & safe|unharmed|in one piece|whole|sound & get away|withdraw*|retir*|retreat*|com* off|go off|leave", "fut"],
          ["si salvum in domo neminem reliquerimus.", "if & safe|alive|unharmed|in one piece|whole|sound & house|the place|the building & nobody|no one|not a soul|none & leav*|left|spar*|behind", "futpf"],
        ]),
      ]),

    P("ga-3-p13", 4, "He Draws His Little Sword", "Apuleius", "Metamorphoses 3.13", "c. AD 170", "f",
      "Lucius makes his confession \u2014 that he attacked them. He frames it as the duty of a good citizen, and admits he was frightened.",
      [
        S("I confess, citizens, that I attacked those utter robbers to put them to flight and frighten them off, armed with the little sword which used to accompany me on account of dangers of this kind \u2014 having judged it the duty of a good citizen, and at the same time being exceedingly afraid both for my hosts and for myself.", [
          ["Fateor, Quirites, extremos latrones", "confess|admit|own|acknowledg*|grant & citizen*|quirites|men of the town|gentlemen & utter|absolute|desperate|out-and-out|thoroughgoing|the worst of & robber*|brigand*|bandit*|thieves", "pres"],
          ["(boni civis officium arbitratus,", "good & citizen|townsman|man & duty|office|part|business|obligation & judg*|think*|thought|reckon*|consider*|deem*|believ*", "dep"],
          ["simul et eximie metuens", "at the same time|also|at once|equally|too & and & exceeding*|extreme*|terribl*|very|greatly|uncommon* & afraid|fear*|frighten*|in dread|alarm*|terrifi*", "pa"],
          ["et hospitibus meis et mihi)", "both|and & host*|guest*|the household & my & and & me|myself", "dat"],
          ["gladiolo, qui me propter huiusmodi pericula comitabatur,", "little sword|small sword|short sword|dagger|blade & which|that & me & on account of|because of|against|for|owing to & this kind|such|that sort|this sort|like these & danger*|risk*|peril*|emergenc* & accompan*|go with|went with|was with|travel*|carried with", "impf"],
          ["armatus fugare atque proterrere eos aggressus sum:", "arm*|equipp*|furnish*|with|carrying & rout*|driv* off|chas* away|flight|scar* off & and & frighten*|scar*|terrif*|driv* off|alarm*|startl* & them & attack*|went for|set upon|assail*|assault*|mad* at", "dep"],
        ]),
        S("But those barbarians and altogether monstrous men neither take to flight and, although they could see me with a weapon, nevertheless resist boldly.", [
          ["at illi barbari prorsus et immanes homines", "but & those|the & barbarian*|savage*|brutes|foreigners & altogether|absolutely|utterly|downright|simply|quite & and & monstrous|huge|enormous|savage|frightful|brutal & men|fellows|creatures|people", "nom"],
          ["neque fugam capessunt", "neither|nor|not & flight|running away|escape|fleeing|retreat & tak*|took|seiz*|resort*|turn*|mak* for", "pres"],
          ["et, cum me viderent in ferro,", "and & although|when|though|while & me & see*|saw|notic*|observ*|catch sight & weapon|arms|a blade|steel|sword|iron", "cum"],
          ["tamen audaciter resistunt.", "nevertheless|yet|still|all the same|even so|even then & bold*|daringly|audacious*|brazen*|fearless*|without flinching & resist*|stand*|stood|hold*|held|fight back|withstand*", "pres"],
        ]),
      ]),

  ]);
})();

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


    /* ───────────────────────── chapter 6 ───────────────────────── */

    P("ga-3-p14", 4, "The Battle Line", "Apuleius", "Metamorphoses 3.6", "c. AD 170", "f",
      "The defence speech reaches the fight itself. Lucius tells it as a pitched battle, with a line of attack and a standard-bearer, which is a good deal of dignity to give three wineskins.",
      [
        S("A battle line is drawn up: then the leader himself and standard-bearer of the rest, attacking me with mighty strength, at once wants to batter me with a stone, having seized me by the hair with both hands and bent me back; and while he demands that it be handed to him, I strike him down with a sure hand and lay him out successfully.", [
          ["Dirigitur proeliaris acies:", "battle|fighting|war & line|rank*|array|formation & draw*|form*|set*|marshal*|arrang*|deploy*", "pres", "Passive, and impersonal in effect: the line forms itself"],
          ["ipse denique dux et signifer ceterorum", "himself & then|next|finally|at last|in short & leader|general|commander|chief & and & standard bearer|ensign & rest|others|remainder", "nom"],
          ["validis me viribus aggressus", "mighty|great|strong|powerful|stout & me & strength|force|might|power|vigour & attack*|assail*|set upon|charg*|rush*", "dep"],
          ["illico manibus ambabus capillo arreptum", "at once|immediately|straightaway|instantly|there and then & hand* & both & hair|locks & seiz*|grabb*|grasp*|caught|snatch*|clutch*", "pf.p"],
          ["ac retro reflexum", "and & back|backward* & bent|bend*|twist*|wrench*|forc*|pull*", "pf.p"],
          ["effligere lapide gestit;", "batter|beat|dash|smash|strike|crush|brain & stone|rock & want*|long*|eager|desir*|itch*", "pres"],
          ["quem dum sibi porrigi flagitat,", "while|as|whilst & it|stone & hand*|pass*|reach*|held out|offer*|giv*|brought & demand*|clamour*|insist*|call*|press*", "pres"],
          ["certa manu percussum feliciter prosterno.", "sure|steady|certain|unerring|firm|well-aimed & hand & strik*|struck|hit|blow & success*|happily|luckily|fortunately & lay*|laid|strik* down|knock*|floor*|flatten*|stretch*", "pres"],
        ]),
        S("And presently I destroy another one clinging to my feet with his teeth, by a well-judged blow through the shoulder blades, and a third running up unexpectedly, by striking his chest.", [
          ["Ac mox alium pedibus meis mordicus inhaerentem", "and & presently|soon|next|shortly|then & another & feet|foot & my & teeth|biting|bite & cling*|hang*|fasten*|grip*|stuck|attach*", "pres.p"],
          ["per scapulas ictu temperato", "through|between|across & shoulder blade*|shoulders & blow|stroke|strike|thrust & measured|controlled|judged|careful*|aimed|calculated", "abl.i"],
          ["tertiumque improvide occurrentem", "third & unexpected*|heedless*|incautious*|rashly|carelessly|without looking|blindly & run*|ran|rush*|com*|charg*|meeting", "pres.p"],
          ["pectore offenso peremo.", "chest|breast & strik*|struck|hit|wound*|smit*|smote & destroy*|kill*|slay*|slew|finish*|do* for", "pres"],
        ]),
      ]),

    P("ga-3-p15", 4, "No Motive At All", "Apuleius", "Metamorphoses 3.6", "c. AD 170", "f",
      "Having described the killings, Lucius turns to motive, and his argument is unanswerable. He had no quarrel with these men, had never met them, and took nothing. All of which is true, and none of which helps him.",
      [
        S("With peace vindicated in this way, and the house of my hosts and the common safety protected, I believed that I should be not only unpunished but even publicly praiseworthy, I who had never been accused even of the tiniest crime, but, well regarded among my own people, had always set innocence before every advantage.", [
          ["Sic pace vindicata,", "so|thus|in this way|like this & peace|order|quiet & vindicat*|restor*|defend*|avenged|secur*|set right|claim*", "abs"],
          ["domoque hospitum ac salute communi protecta,", "house|home|household & host* & and & safety|welfare|wellbeing|security & common|shared|public|general & protect*|guard*|defend*|shelter*|kept safe", "abs"],
          ["non tantum impunem me, verum etiam laudabilem publice", "not only|not merely & unpunish*|free from punishment|scot-free & I|me|myself & but & praiseworthy|worthy of praise|commendable|deserving praise & public*|openly", "acc"],
          ["credebam fore,", "believ*|thought|suppos*|expect*|reckon*|imagin* & should be|would be|to be", "impf"],
          ["qui ne tantillo quidem umquam crimine postulatus,", "who & even|not so much as & tiniest|smallest|least|slightest|trifling|petty & never|ever & crime|charge|offence|accusation & accus*|charg*|indict*|prosecut*|arraign*|call* to account", "rel"],
          ["sed probe spectatus apud meos,", "but & well|highly|properly|thoroughly & regard*|esteem*|respect*|thought of|look* up to|approv* & among|with|by & my people|my own|my family", "pf.p"],
          ["semper innocentiam commodis cunctis antetuleram.", "always & innocence|blamelessness|clean hands & advantage*|profit*|benefit*|gain*|interest* & every|all & set|preferr*|put|rank*|plac*", "plpf"],
        ]),
        S("Nor can I discover why I should now bear this charge of a just vengeance, by which I was moved against the most vile of robbers, since nobody can show either that personal enmities had gone before between us, or indeed that those robbers were known to me at all anywhere; or at any rate let some booty be pointed to, out of desire for which so great a crime may be believed to have been committed.", [
          ["Nec possum repperire", "nor & can|am able & discover|find|work out|see|make out|understand", "pres"],
          ["cur iustae ultionis, qua contra latrones deterrimos commotus sum, nunc istum reatum sustineam,", "why & just|righteous|lawful|deserved & vengeance|revenge|retribution|retaliation & which & against & robber*|brigand*|bandit*|thieves & most vile|vilest|most wicked|worst|most despicable|foulest & mov*|stirr*|rous*|driv*|prompt* & now & charge|accusation|guilt|indictment|count & bear|sustain*|endur*|face|answer|carry", "iq", "Perseus prints the slip \u2018latronse\u2019; the standard text has latrones"],
          ["cum nemo possit monstrare", "since|as|when|because & nobody|no one|none & can|is able & show|demonstrat*|prov*|point out|produc*", "cum"],
          ["vel proprias inter nos inimicitias praecessisse", "either & personal|private|our own|particular & between & us & enmit*|quarrel*|hostilit*|feud*|ill will|bad blood & gone before|preced*|com* before|existed before|been before|earlier", "inf"],
          ["ac ne omnino mihi notos illos latrones usquam fuisse;", "and|or|nor|indeed & at all|altogether|in any way|whatever & me & known|acquainted|familiar & those & robber*|brigand*|bandit*|thieves & anywhere|ever|at any point", "inf"],
          ["vel certe ulla praeda monstretur,", "or & at any rate|at least|certainly|indeed & any & booty|plunder|loot|spoil*|takings & point*|show*|produc*|indicat*", "opt"],
          ["cuius cupidine tantum flagitium credatur admissum.", "whose|which & desire|greed|longing|craving|lust & so great|so grave|so enormous|such & crime|outrage|wickedness|offence|villainy & believ*|suppos*|thought|held & committ*|don*|perpetrat*|carried out", "rels"],
        ]),
      ]),


    /* ───────────────────────── chapter 7 ───────────────────────── */

    P("ga-3-p16", 4, "Hands Out in Prayer", "Apuleius", "Metamorphoses 3.7", "c. AD 170", "f",
      "He finishes and begins to beg. The whole apparatus of a Roman peroration is here: the tears, the outstretched hands, the appeal to pity and to the jury's own children.",
      [
        S("Having spoken these words, with tears welling up again and my hands stretched out in prayer, I was sorrowfully entreating now these men, now those, by the public compassion, by their love for their children.", [
          ["Haec profatus", "these|this & spok*|said|uttered|declar*|finish*|speaking", "dep"],
          ["rursum lacrimis obortis,", "again|once more|afresh|anew & tears & well* up|ris*|rose|start*|springing|sprung|gather*|com* up", "abs"],
          ["porrectisque in preces manibus,", "and & stretch*|reach*|held out|extend*|spread & prayer|entreaty|supplication|pleading|prayers & hand*", "abs"],
          ["per publicam misericordiam,", "by & public|common & compassion|pity|mercy|sympathy", "prep"],
          ["per pignorum caritatem", "by & children|pledges|loved ones|dear ones|offspring & love|affection|dearness|fondness|regard", "prep"],
          ["maestus tunc hos, tunc illos deprecabar.", "sorrowful*|sad*|mournful*|grieving|downcast & now & these & those & entreat*|beseech*|beg*|implor*|plead*|appeal*", "impf"],
        ]),
        S("And when I believed that all were sufficiently moved by human feeling and touched with pity at my weeping, having called to witness the eye of the Sun and of Justice and commending my present misfortune to the providence of the gods, raising my gaze a little higher I see the entire people absolutely dissolved in roaring laughter, and no differently that good host and father of mine, Milo, broken up with the greatest laughter.", [
          ["Cumque iam humanitate commotos", "and & when|now that|since & human feeling|humanity|kindness|fellow feeling|compassion & mov*|stirr*|touch*|affect*|soften*", "cum"],
          ["misericordia fletuum affectos omnes satis crederem", "pity|compassion|mercy & weeping|tears|crying|sobbing & touch*|affect*|mov*|overcom*|wrought upon & all & sufficient*|enough|quite|well & believ*|thought|suppos*|reckon*|judg*", "iq"],
          ["solis et Iustitiae testatus oculum", "sun & and & justice & witness*|invok*|appeal* to & eye", "dep"],
          ["casumque praesentem meum commendans deum providentiae,", "and & misfortune|plight|case|fall|lot|fate & present & my & commend*|entrust*|committ*|recommend*|consign* & god* & providence|care|foresight|keeping", "pres.p"],
          ["paulo altius aspectu relato", "a little|slightly|somewhat & higher|further up|more & gaze|look|eyes|glance|sight & rais*|lift*|turn*|brought up", "abs"],
          ["conspicio prorsus totum populum", "see|catch sight|behold|observ*|spot*|perceiv* & absolutely|utterly|completely|downright|simply & entire|whole|all & people|crowd|populace|audience|public", "pres"],
          ["(risu cachinnabili diffluebant)", "laugh* & roar*|cackl*|guffaw*|howl*|peals|shriek* & dissolv*|melt*|breaking|coming apart|streaming|helpless", "impf"],
          ["nec secus illum bonum hospitem parentemque meum Milonem", "no differently|just so|likewise|no less|and so too & that & good & host & and & father|parent & my & Milo", "acc"],
          ["risu maximo dissolutum.", "laugh* & greatest|loudest|utmost|biggest|hugest & broken up|dissolv*|helpless|in pieces|undone|convuls*", "pf.p"],
        ]),
      ]),

    P("ga-3-p17", 4, "So Much for Loyalty", "Apuleius", "Metamorphoses 3.7", "c. AD 170", "f",
      "The bitterest paragraph in the book. He has killed, as he believes, to defend Milo's house, and Milo is laughing harder than anyone.",
      [
        S("But then I said quietly to myself: So much for loyalty, so much for conscience: I at any rate, for the safety of my host, am both a murderer and am brought in as a defendant on a capital charge.", [
          ["At tunc sic tacitus mecum", "but & then|at that & so|thus|like this|in this way & quiet*|silent*|to myself|under my breath|inwardly & with me|to myself|within myself", "adv"],
          ["En fides inquam", "so much for|behold|look at|there is|here is|see & loyalty|faith|trust|fidelity & I said|said I|I say|I remark*", "quest"],
          ["En conscientia:", "so much for|behold|look at|there is|here is|see & conscience|scruple|conscientiousness", "quest"],
          ["ego quidem pro hospitis salute", "I & at any rate|indeed|for my part|certainly|at least & for & host* & safety|welfare|protection|sake|security", "prep"],
          ["et homicida sum", "and & murderer|killer|homicide|manslayer & am", "pres"],
          ["et reus capitis inducor.", "and & defendant|accused|on trial|charged man|prisoner & capital|of my life|for my head & brought in|haul* in|arraign*|led in|put up|produc*", "pres"],
        ]),
        S("But he, not content that he offered me not even the comfort of standing by me, on top of that laughs out loud at my destruction.", [
          ["at ille non contentus", "but & he & not & content*|satisfied|enough for him", "nom"],
          ["quod mihi nec assistendi solacium perhibuit,", "that|because & me & nor|not & stand* by|standing with|support*|assistance|being beside me & comfort|consolation|solace|relief & offer*|gav*|afford*|provid*|show*|lent", "pf"],
          ["insuper exitium meum cachinnat.", "on top of that|moreover|besides|into the bargain|what is more & destruction|ruin|downfall|death|undoing & my & guffaw*|roar*|cackl*|howl*|laugh*", "pres"],
        ]),
      ]),

    /* ───────────────────────── chapter 8 ───────────────────────── */

    P("ga-3-p18", 4, "The Woman in Black", "Apuleius", "Metamorphoses 3.8", "c. AD 170", "f",
      "Two women come down through the theatre in mourning, carrying a baby and olive branches, and throw themselves round the bier. Every detail is the correct staging for a real murder trial.",
      [
        S("In the middle of this a certain woman, tearful and weeping, covered with a black garment, carrying a small child in her lap, runs down through the middle of the theatre, and behind her another old woman clothed in frightful rags and equally sad with weeping, both of them shaking olive branches.", [
          ["Inter haec quaedam mulier", "in the middle of this|meanwhile|amid this|during this|at this point & a certain|some|one & woman", "nom"],
          ["per medium theatrum lacrimosa et flebilis,", "through|across|down & middle & theatre|theater & tearful|in tears|weeping & and & weeping|wailing|tearful|lamenting|piteous", "prep"],
          ["atra veste contecta,", "black|dark & garment|dress|clothing|robe|gown & cover*|clothe*|wrapp*|shrouded|veil*", "pf.p"],
          ["parvulum quendam sinu tolerans", "small|little|tiny|infant & a certain|some|one & lap|bosom|arms|breast|fold of her dress & carry*|holding|bear*|support*", "pres.p"],
          ["decurrit,", "run* down|hurr* down|com* down|rush* down|descend*", "pres"],
          ["ac pone eam anus alia pannis horridis obsita", "and & behind|after & her & old woman|crone|old lady & another|a second|other & rag*|tatter*|shreds & frightful|dreadful|filthy|horrid|rough|shocking & cloth*|cover*|dress*|wrapp*|decked|beset", "nom"],
          ["paribusque maesta fletibus", "and & equal*|just as|likewise|alike|the same & sad|sorrowful|mournful|grieving & weeping|tears|crying", "abl.c"],
          ["ramos oleagineos utraeque quatientes,", "branch* & olive & both|the two of them|each & shak*|wav*|brandish*|holding out|toss*", "pres.p"],
        ]),
        S("These two, poured round the little couch on which the bodies of the slain had been covered over, raising a wail and shrieking mournfully, say: By the public compassion, by the common right of humanity, have pity on these young men killed undeservedly, and give consolation in vengeance to our widowhood and loneliness.", [
          ["quae circum fusae lectulum,", "who|these|they & round|around|about & pour*|flung|thrown|spread*|cast*|gather* & couch|bier|litter|bed", "pf.p"],
          ["quo peremptorum cadavera contecta fuerant,", "on which|where|in which & slain|killed|murdered|dead & bodies|corpses & cover*|wrapp*|shrouded|laid|hidden", "plpf"],
          ["plangore sublato", "wail*|lament*|beating of the breast|keening|cries & rais*|lift*|set up|put up", "abs"],
          ["se lugubriter eiulantes,", "mournful*|dismal*|dolefully|wretchedly|piteously & shriek*|howl*|wail*|cry* out|keen*|lament*", "pres.p"],
          ["Per publicam misericordiam,", "by & public|common & compassion|pity|mercy", "prep"],
          ["per commune ius humanitatis aiunt", "by & common|shared|universal & right|law|claim|title & humanity|human feeling|mankind & say|said|cry|declar*|tell", "pres"],
          ["Miseremini indigne caesorum iuvenum", "pity|be merciful|show mercy & undeserved*|unjust*|shameful*|wrongful*|without cause & kill*|slain|slaughter*|cut down|murder* & youths|lads|young", "imp"],
          ["nostraeque viduitati ac solitudini de vindicta solacium date.", "and & our & bereavement|widow* & and & loneliness|solitude|desolation|being alone|abandonment & vengeance|revenge|retribution|justice & consolation|comfort|solace|relief & give|grant|afford", "imp"],
        ]),
      ]),

    P("ga-3-p19", 4, "Pay Us in His Blood", "Apuleius", "Metamorphoses 3.8", "c. AD 170", "f",
      "The old woman's second appeal is pure religious language. Her word for it is one used of sacrifice: make an offering of this man's blood to your laws.",
      [
        S("Certainly come to the aid of this small child's fortunes, abandoned in his earliest years, and make atonement to your laws and to public discipline out of the blood of this robber.", [
          ["Certe parvuli huius in primis annis destituti", "certain*|surely|at the very least|at any rate|indeed & little one|child|infant|baby & this & first|earliest|tender & year* & abandon*|left|deserted|bereft|forsaken|destitute", "gen"],
          ["fortunis succurrite", "fortune*|circumstances|lot|plight|estate & help|succour|aid|rescu*|relieve", "imp"],
          ["et de latronis huius sanguine", "and & robber*|brigand*|bandit*|thief & this & blood", "prep"],
          ["legibus vestris et disciplinae publicae litate.", "law* & your & and & discipline|order & public & make atonement|atone|offer|sacrifice|propitiate|appease|make an offering", "imp"],
        ]),
        S("After these things the magistrate who was older in years rises and says such things as these to the people: Concerning the crime indeed, which must be punished in earnest, not even the man who committed it can deny it, but one only remaining anxiety is left to us, that we should look for the other accomplices of so great an outrage.", [
          ["Post haec magistratus qui natu maior assurgit", "after & these things|this & magistrate|official|officer & who & birth|years|age & older|elder|greater|senior & ris*|rose|stand* up|get* up", "pres"],
          ["et ad populum talia:", "and & people|crowd|assembly|public & such things|the following|words like these|this|as follows", "acc"],
          ["De scelere quidem, quod serio vindicandum est,", "concerning|about|as for|as to & crime|wickedness|outrage|offence & indeed|certainly|at any rate|for its part & which & in earnest|serious*|gravely|properly & punish*|avenged|vindicat*|dealt with|requit*", "gdv"],
          ["nec ipse qui commisit potest diffiteri,", "not even|nor & himself|the man|he & who & committ*|did it|perpetrat*|carried out|done & can|is able & deny|disown|disclaim|dispute|gainsay", "pres"],
          ["sed una tantum subseciva sollicitudo nobis relicta est,", "but & one & only|alone|single & remaining|left over|spare|odd|residual & anxiety|concern|worry|care|disquiet & us & left|remain*", "pf"],
          ["ut ceteros socios tanti facinoris requiramus:", "that|namely & other|remaining|rest of the & accomplice*|associates|partners|confederates|allies & so great|such a great|such an|so grave & outrage|crime|deed|wickedness & look for|seek|search for|hunt|find|track down", "pur"],
        ]),
      ]),

    P("ga-3-p20", 4, "The Truth Must Be Dug Out", "Apuleius", "Metamorphoses 3.8", "c. AD 170", "f",
      "The magistrate reaches the part Lucius has not thought about. In Roman law the evidence of a slave was taken under torture, and Lucius' slave has run away.",
      [
        S("For it is not likely that a solitary man killed three such strong young men.", [
          ["nec enim verisimile est", "not|nor & for|since|indeed & likely|probable|plausible|credible|believable", "pres"],
          ["hominem solitarium", "man|person & solitary|alone|single|on his own|by himself", "acc"],
          ["tres tam validos enecasse iuvenes.", "three & so|such|that & strong|sturdy|powerful|stout|vigorous & kill*|slay|slew|slain|murder*|destroy*|do* to death & young men|youths|lads", "inf"],
        ]),
        S("Therefore the truth must be dug out by tortures, for both the boy who was accompanying him secretly ran away, and the matter has been brought to this point, that through the examination he should betray the accomplices of his crime, so that the terror of so dreadful a conspiracy may be utterly destroyed.", [
          ["prohinc tormentis veritas eruenda,", "therefore|accordingly|so|hence|for this reason & torture*|the rack|torment* & truth & dug out|dragg* out|got out|extract*|forc* out|brought out|unearth*", "gdv"],
          ["nam et qui comitabatur eum puer clanculo profugit,", "for & both|and & who & accompany*|was with|attend*|went with|travell* with & him & boy|slave|lad|servant & secret*|quietly|stealthily|on the sly|unnoticed & ran away|fled|escap*|made off|bolted|absconded", "pf"],
          ["et res ad hoc deducta est,", "and & matter|thing|case|business|affair & this|such a state & brought|reduc*|led|com*|driven", "pf"],
          ["ut per quaestionem sceleris sui participes indicet,", "that & through|by|under & examination|questioning|interrogation|inquiry|the question & crime|wickedness|offence|guilt & his & accomplice*|partners|sharers|associates|confederates & betray*|inform*|denounc*|reveal*|giv* up|disclos*", "pur"],
          ["ut tam dirae factionis funditus formido perematur.", "that & so|such & dreadful|dire|fearful|terrible|frightful & conspiracy|faction|gang|band|plot & utterly|completely|root and branch|totally|from the ground up & terror|dread|fear|menace|alarm & destroy*|wip* out|stamp* out|blotted out|do* away", "pur"],
        ]),
      ]),


    /* ───────────────────────── chapter 9 ───────────────────────── */

    P("ga-3-p21", 4, "Fire and the Wheel", "Apuleius", "Metamorphoses 3.9", "c. AD 170", "f",
      "The instruments are carried in. Lucius' complaint is characteristic and, in the circumstances, almost reasonable: not that he is to die, but that he will not be allowed to die in one piece.",
      [
        S("Without delay, when in the Greek fashion fire and the wheel, then every kind of whip, are brought in. My sorrow is increased exceedingly, indeed doubled, because it was not permitted me to die at least whole.", [
          ["Nec mora,", "without delay|no delay|at once|immediately", "nom"],
          ["cum ritu Graeciensi ignis et rota,", "when|as & fashion|manner|custom|way|style|rite & greek & fire & and & wheel", "cum"],
          ["tum omne flagrorum genus inferuntur.", "then|next & every|all & whip*|lash*|scourg*|flog* & kind|sort|manner|type|variety & brought in|carried in|fetch*|produc*|set up", "pres"],
          ["Augetur oppido, immo duplicatur mihi maestitia", "increas*|grow*|swell*|heighten*|magnifi* & exceeding*|greatly|very much|utterly|mightily & indeed|nay|rather & doubl* & me|my & sorrow|sadness|grief|misery|wretchedness|distress", "pres"],
          ["quod integro saltem mori non licuerit.", "because|that & whole|intact|in one piece|unmutilated|entire & at least|at any rate|even|only & die|death & not & permitt*|allow*|possible|granted|let", "pf"],
        ]),
        S("But that old woman, who had thrown everything into confusion with her weeping, said: Best of citizens, before you fasten to the cross that robber, the destroyer of my poor children, permit the bodies of the slain to be uncovered, so that, by the sight both of their beauty and of their age roused more and more to just indignation, you may rage in proportion to the crime.", [
          ["Sed anus illa, quae fletibus cuncta turbaverat,", "but & old woman|crone|old lady & that & who & weeping|tears|crying|wailing & everything|all|the whole thing & disturb*|upset*|stirr* up|confus*|disrupt*", "plpf"],
          ["Prius inquit Optimi cives,", "before|first|sooner & said|says & best|good|most excellent|worthy & citizen*", "voc"],
          ["quam latronem, istum miserorum pignorum meorum peremptorem,", "than|before & robber|brigand|bandit|thief & that|this & poor|wretched|unhappy|pitiable & children|loved ones|dear ones|pledges & my & destroyer|killer|murderer|slayer", "acc"],
          ["cruci affigatis,", "cross & fasten*|nail*|fix*|affix*|attach*|crucify|pin*", "iq"],
          ["permittite corpora necatorum revelari,", "permit|allow|let|grant & bodies|corpses & slain|killed|murdered|dead & uncover*|unveil*|reveal*|expos*|laid bare|bared", "imp"],
          ["ut et formae simul et aetatis contemplatione", "that & both & beauty|form|looks|appearance|shape & and & age|youth|years & sight|contemplation|looking|view|gazing|consideration", "abl.i"],
          ["magis magisque ad iustam indignationem arrecti", "more and more|ever more|increasingly & just|righteous|deserved|proper|rightful & indignation|anger|outrage|resentment|wrath & rous*|stirr*|excit*|incit*|work* up|spurr*", "pf.p"],
          ["pro modo facinoris saeviatis.", "in proportion to|according to|to the measure of|in keeping with|as befits & crime|outrage|deed|wickedness & rage|be savage|act savagely|show fury|vent your fury|be fierce", "pur"],
        ]),
      ]),

    P("ga-3-p22", 4, "Uncover Them Yourself", "Apuleius", "Metamorphoses 3.9", "c. AD 170", "f",
      "The crowd applauds, and the magistrate orders Lucius to pull the cover off the bodies with his own hand. He refuses, and the lictors beat his arm towards the bier until he gives way.",
      [
        S("At these words there is applause, and at once the magistrate orders me myself that the bodies, which had been laid on the little couch, be uncovered with my own hand.", [
          ["His dictis applauditur,", "these & words|said|spoken|remarks & applaus*|applaud*|clapping|cheer*|approval", "abs"],
          ["et illico me magistratus ipsum iubet", "and & at once|immediately|straightaway|instantly|there and then & me & magistrate|official|officer & myself|in person|my own self & order*|bid*|command*|tell*|direct*", "pres"],
          ["corpora, quae lectulo fuerant posita,", "bodies|corpses & which & couch|bier|litter|bed & laid|plac*|put|set|arrang*", "plpf"],
          ["mea manu detegere.", "my & hand & uncover*|strip*|unveil*|expos*|pull* off|bar*", "inf"],
        ]),
        S("As I struggle and long refuse to renew the preceding crime by a new showing, the lictors, by order of the magistrates, compel me as insistently as possible, and finally, striking the very hand from the side of my body, they stretch it out over the corpses themselves to its own destruction.", [
          ["Luctantem me ac diu renuentem", "struggl*|wrestl*|resist*|fight* & me & and & long|at length & refus*|declin*|say* no|shak* my head|will not", "pres.p"],
          ["praecedens facinus instaurare nova ostensione", "preceding|previous|earlier|former|the first & crime|outrage|deed|wickedness & renew*|repeat*|do again|stag* again|bring* back & new|fresh|second & showing|display|exhibition|unveiling|revealing", "inf"],
          ["lictores iussu magistratuum quam instantissime compellunt", "lictor* & order*|command*|bidding|instruction* & magistrate*|official* & as|most & insistent*|urgent*|press*|forcefully & compel*|forc*|driv*|push*|constrain*", "pres"],
          ["manum denique ipsam e regione lateris tundentes", "hand & finally|at last|in the end & very|itself|my own & from|out of|at & side|flank|body & strik*|beat*|batter*|pound*|hammer*|thump*", "pres.p"],
          ["in exitium suum super ipsa cadavera porrigunt.", "destruction|ruin|undoing|doom|downfall & its own|his own|my own|their own & over|above|across|onto & very & corpses|bodies|dead & stretch*|reach*|extend*|held out|push*|thrust*", "pres"],
        ]),
      ]),

    P("ga-3-p23", 4, "Three Wineskins", "Apuleius", "Metamorphoses 3.9", "c. AD 170", "f",
      "The sentence this whole book has been built towards. The dead men are three inflated wineskins, slit in several places, and gaping in exactly the spots where he remembers wounding them.",
      [
        S("Overcome at last by necessity I give in, and, unwillingly though it be, having snatched up the cloak I uncover the bodies. Good gods, what a sight of a thing! What a prodigy! What a sudden change in my fortunes!", [
          ["Evictus tandem necessitate succumbo,", "overcom*|beaten|conquer*|master*|prevail* over|worn down & at last|finally|in the end|at length & necessity|compulsion|force of circumstance|no choice & giv* in|give way|yield|submit*|succumb*|sink*", "pres"],
          ["et ingratis licet arrepto pallio", "and & unwilling*|against my will|reluctant* & though|although|however much|it be & snatch*|seiz*|grabb*|caught|taken up|pull* & cloak|mantle|covering|pall|wrap", "abs"],
          ["retexi corpora.", "uncover*|unveil*|strip*|lay bare|bared|expos* & bodies|corpses", "pf"],
          ["Di boni, quae facies rei!", "god* & good & what & sight|appearance|look|face|aspect & thing|affair|matter|business|it", "quest"],
          ["Quod monstrum!", "what & prodigy|monster|marvel|portent|wonder|freak", "quest"],
          ["Quae fortunarum mearum repentina mutatio!", "what & fortune* & my & sudden|abrupt|instant|unlooked-for & change|reversal|turn|alteration|transformation", "quest"],
        ]),
        S("For although I had already been counted in the property of Proserpina and the household of Orcus, suddenly I stuck fast, astonished at the opposite appearance, and I cannot explain the account of that new sight in adequate words: for those corpses of murdered men were three inflated wineskins, slit with various openings, and, as I recalled my evening battle, gaping in the places where I had wounded those robbers.", [
          ["Quamquam enim iam in peculio Proserpinae et Orci familia numeratus,", "although|though & for & already|by now|by then & property|holdings|chattels|possessions|stock & proserpina & and & orcus & household|establishment|slaves|retinue & count*|number*|reckon*|listed|included", "pf.p"],
          ["subito in contrariam faciem obstupefactus haesi", "sudden*|all at once|in an instant|abruptly & opposite|contrary|reverse|other & appearance|sight|face|aspect|look & astonish*|stunn*|amaz*|dumbfound*|thunderstruck|struck dumb & stuck|stood fast|froze|halt*|clung", "pf"],
          ["nec possum novae illius imaginis rationem idoneis verbis expedire:", "not|nor|cannot & cannot|can|am able|unable & new & that & sight|image|appearance|vision|spectacle & account|explanation|reason|sense|rationale & adequate|suitable|fit|proper|right & word* & explain*|set out|unfold*|put into|mak* clear|disentangl*", "pres"],
          ["nam cadavera illa iugulatorum hominum erant", "for & corpses|bodies|dead & those & murder*|slaughter*|butcher*|slain|cut-throat|throat-cut & men|people|persons|human & were", "impf"],
          ["tres utres inflati", "three & wineskin*|skin*|bladder*|bag* & inflat*|blown up|puffed|swollen|full of air|distend*", "nom"],
          ["variisque secti foraminibus", "and & various|several|different|a variety of|sundry & slit|cut|slash*|gash*|pierc*|open* & opening*|hole*|punctur*|slits|gashes", "pf.p"],
          ["et, ut vespertinum proelium meum recordabar,", "and & as|when|while & evening|last night* & battle|fight|combat|engagement|struggle & my & recall*|remember*|call* to mind|thought back|bear* in mind", "impf"],
          ["his locis hiantes, quibus latrones illos vulneraveram.", "these|the & place*|spot*|point*|part* & gap*|yawn*|open|agape & where|which & robber*|brigand*|bandit*|thieves & those & wound*|struck|cut|stabb*|injur*|hurt", "plpf"],
        ]),
      ]),

    /* ───────────────────────── chapter 10 ───────────────────────── */

    P("ga-3-p24", 4, "The Laugh Breaks", "Apuleius", "Metamorphoses 3.10", "c. AD 170", "f",
      "The laughter that a few men had been holding back finally gets out. Some can only congratulate each other; others have to hold their stomachs.",
      [
        S("Then that laughter, checked for a little while by the cunning of certain men, now blazed out freely among the common people: some congratulated one another out of excess of joy, others soothed the pain of their stomachs by pressing them with their hands, and certainly, all of them smeared with delight and looking back at me, they leave the theatre.", [
          ["Tunc ille quorundam astu paulisper cohibitus risus", "then|at that & that & certain|some|a few & cunning|craft|trick*|guile|contrivance|artifice & for a little while|for a short time|briefly|a moment|a while & check*|held back|restrain*|kept in|controll*|suppress* & laugh*", "nom"],
          ["libere iam exarsit in plebem:", "free*|unrestrained*|openly|without restraint & now|at last & blaz* out|burst out|flar*|broke out|caught fire|flam* & crowd|populace|plebs|people", "pf"],
          ["hi gaudii nimietate gratulari,", "some|these|one lot & joy|gladness|delight & excess|too much|superabundance|sheer amount|overflow & congratulat*|wish* joy|rejoic* with", "inf", "A historic infinitive: Latin drops the finite verb for pace"],
          ["illi dolorem ventris manuum compressione sedare,", "others|those|another lot & pain|ache|cramp|soreness|stitch & stomach*|bell*|gut*|midriff & hand* & squeezing|compression|press*|clutch* & sooth*|calm*|eas*|reliev*|settl*|quiet*", "inf"],
          ["et certe laetitia delibuti meque respectantes", "and & certain*|assuredly|at any rate|indeed & delight|joy|gladness|mirth & smear*|anoint*|steep*|drench*|covered|besmeared & and & me & look* back|glanc* back|turning to look|watching|gazing back", "pres.p"],
          ["cuncti theatro facessunt.", "all|everyone|every one of them|the whole lot & theatre|theater & leav*|depart*|go off|quit*|mak* off|withdraw*", "pres"],
        ]),
        S("But I, as soon as I had grasped that cloth, stood fixed into stone and cold, no differently than one of the other statues or columns of the theatre.", [
          ["At ego, ut primum illam laciniam prenderam,", "but & I & as soon as|the moment|once|when first & that & cloth|covering|cloak|hem|piece of stuff|garment & grasp*|seiz*|taken hold|caught|grabb*|got hold", "plpf"],
          ["fixus in lapidem steti gelidus,", "fix*|root*|turn*|set|planted & stone & stood|stand* & cold|icy|chill*|frozen|freezing", "pf"],
          ["nihil secus quam una de ceteris theatri statuis vel columnis:", "no differently|nothing other|just like|exactly like|no otherwise & than & one & other|rest of the|remaining & theatre|theater & statue* & or & column*|pillar*", "nom"],
        ]),
      ]),

    P("ga-3-p25", 4, "Milo Takes Him Home", "Apuleius", "Metamorphoses 3.10", "c. AD 170", "f",
      "Milo, who was laughing hardest of anyone a page ago, comes and takes him home by the back streets. The last clause is the one that matters: nothing Milo says touches it.",
      [
        S("Nor did I come up from the dead before my host Milo approached and, laying a hand on me as I resisted and sobbed repeatedly with tears breaking out again, drew me away with him by a gentle force, and, having watched for the empty stretches of the street, led me through certain winding ways to his own house.", [
          ["nec prius ab inferis emersi", "nor|and not & before|until|sooner & dead|the underworld|below|the shades & com* up|emerg*|ris*|rose|surfac*|return*", "pf"],
          ["quam Milo hospes accessit", "than|before|until & milo & host & approach*|cam* up|came|drew near|reach* me", "pf"],
          ["et iniecta manu me renitentem", "and & lay*|putting|placing|throwing & hand & me & resist*|struggl*|holding back|hanging back|pulling against", "abs"],
          ["lacrimisque rursum promicantibus crebra singultientem", "and & tears & again|once more|afresh|anew & break* out|burst* out|spring* up|starting|welling|flowing & repeated*|again and again|constant*|over and over|frequent* & sob*|gulp*|catching my breath|hiccup*", "abs"],
          ["clementi violentia secum attraxit", "gentle|mild|kindly|soft|merciful & force|violence|strength|compulsion|insistence & with him & drew|dragg*|pull*|took|led away|carried", "pf"],
          ["et observatis viae solitudinibus", "and & watch*|look* out for|waiting for|observ*|pick* & street|road|way & empty stretches|deserted parts|quiet places|lonely stretches|emptiness|solitudes", "abs"],
          ["per quosdam anfractus domum suam perduxit,", "through|by & certain|some|a few & winding way*|turn*|bend*|detour*|roundabout way*|twist* & house|home & his own & led|brought|conduct*|took|guid*", "pf"],
        ]),
        S("And he consoles me, sorrowful and even then trembling, with various words of comfort; nor however the indignation at the injury, which had lodged rather deeply in my breast, was he able in any way to soothe.", [
          ["maestumque me atque etiam tunc trepidum", "and & sorrowful|sad|dejected|downcast|miserable & me & and & even then|still|even now & trembling|shaking|quaking|fearful|agitated|in a tremble", "acc"],
          ["variis solatur affatibus;", "various|all kinds of|different|sundry|a variety of & consol*|comfort*|sooth*|cheer* & word*|speeches|address*|talk|remarks", "dep"],
          ["nec tamen indignationem iniuriae,", "nor|not & however|yet|for all that|even so & indignation|resentment|anger|outrage & injury|wrong|insult|affront|offence", "acc"],
          ["quae inhaeserat altius meo pectori,", "which & lodg*|stuck|clung|fasten*|settl*|sunk & deep*|further down & my & breast|heart|chest", "plpf"],
          ["ullo modo permulcere quivit.", "any & way|means|manner|degree & sooth*|calm*|charm away|smooth*|allay*|assuag*|stroke away & able|could|manag*", "pf"],
        ]),
      ]),

  ]);
})();

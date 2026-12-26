/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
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


    /* ───────────────────────── chapter 11 ───────────────────────── */

    P("ga-3-p26", 4, "The Magistrates Call", "Apuleius", "Metamorphoses 3.11", "c. AD 170", "f",
      "The officials who prosecuted him an hour ago arrive at Milo's house in their robes of office to smooth it over. They begin, as such men do, by flattering his family.",
      [
        S("Look, at once the magistrates themselves too, having entered our house with their insignia, are eager to soothe me with such admonitions as these: We are not ignorant either of your rank or indeed of the lineage of your people, lord Lucius;", [
          ["Ecce illico etiam ipsi magistratus", "look|see|behold|and now|there & at once|immediately|straightaway|instantly & too|also|even & themselves|in person & magistrate*|official*|officer*", "nom"],
          ["cum suis insignibus domum nostram ingressi", "with & their & insignia|badges of office|robes of office|marks of office|regalia & house|home & our & enter*|com* in|went in|arriv*", "dep"],
          ["talibus me monitis delenire gestiunt:", "such|these & me & admonition*|advice|counsel*|reminder* & sooth*|mollif*|win over|calm*|charm*|placat* & eager|keen|long*|anxious|want*", "pres"],
          ["Neque tuae dignitatis vel etiam prosapiae tuorum ignari sumus,", "not|neither|nor & your & rank|standing|dignity|position|worth & or|either & indeed|even & lineage|descent|ancestry|stock|family & your people|your own|your family|your folk & ignorant|unaware|in the dark|unacquainted & we are|are we", "pres"],
          ["Luci domine;", "lucius & lord|master|sir", "voc"],
        ]),
        S("for the renown of your famous family embraces the whole province. And you did not endure that thing at which you groan so violently for the sake of insult: therefore send away all the present sadness from your breast, and drive off the anguish of your mind,", [
          ["nam et provinciam totam", "for & both|and|indeed & province & whole|entire|all", "acc"],
          ["inclitae vestrae familiae nobilitas complectitur.", "famous|renowned|celebrated|illustrious|well-known & your & family|household|house & renown|nobility|distinction|fame|good name & embrac*|encompass*|cover*|tak* in|extend*|reach*", "pres"],
          ["Ac ne istud quod vehementer ingemescis", "and & not & that|this & which & violent*|bitter*|deeply|so much|heavily & groan*|lament*|moan*|sigh*|complain*", "rel"],
          ["contumeliae causa perpessus es:", "insult|affront|humiliation|contempt|outrage & for|by way of|out of & endur*|suffer*|undergone|went through|put up with", "dep"],
          ["omnem itaque de tuo pectore praesentem tristitudinem mitte,", "all|every & therefore|so|accordingly|then & your & breast|heart|chest & present & sadness|gloom|sorrow|melancholy|dejection & send away|let go|dismiss*|put away|banish*|be rid", "imp"],
          ["et angorem animi depelle,", "and & anguish|distress|torment|anxiety|pang & mind|heart|spirit|soul & drive off|driv* away|banish*|push* away|expel*|shak* off", "imp"],
        ]),
      ]),

    P("ga-3-p27", 4, "The God of Laughter", "Apuleius", "Metamorphoses 3.11", "c. AD 170", "f",
      "The explanation at last. Hypata keeps an annual festival to the god Laughter, and this year Lucius was the festival. They tell him so as though it were an honour, which, by their lights, it is.",
      [
        S("for that game, which we solemnly celebrate publicly for the most welcome god Laughter through the yearly turns of the year, always flourishes with the newness of its invention: that god will accompany his own author everywhere, favourable and loving, and will never allow you to grieve from the heart, but will gladden your brow continually with serene charm.", [
          ["nam lusus iste quem publice gratissimo deo Risui", "for & game|sport|jest|play|joke & that & which & public*|openly & most welcome|most pleasing|most agreeable|best-loved|dearest & god & laughter|laugh", "rel"],
          ["per annua reverticula sollemniter celebramus,", "yearly|annual & turn*|return*|comings round|cycle*|revolution* & solemn*|with due ceremony|formal*|ritual* & celebrat*|keep*|observ*|hold*|mark*", "pres"],
          ["semper commenti novitate florescit:", "always & invention|contrivance|device|conceit|idea & newness|novelty|freshness|something new & flourish*|thriv*|bloom*|com* into flower|blossom*", "pres"],
          ["iste deus et auctorem suum propitius ubique comitabitur amanter", "that & god & both|and & author|maker|originator|begetter|founder & his own & favourable|gracious|kindly|well-disposed|propitious & everywhere|wherever he goes|in all places & accompan*|attend*|go with|follow*|keep company & loving*|affectionate*|fondly|with love", "dep"],
          ["nec unquam patietur ut ex animo doleas,", "nor|never & never|ever & allow*|suffer*|permit*|let & heart|soul & griev*|be sorry|sorrow|feel pain|hurt", "pur", "Perseus prints \u2018neci unquam\u2019; the standard text has nec unquam"],
          ["sed frontem tuam serena venustate laetabit assidue.", "but & brow|forehead|face & your & serene|calm|clear|untroubled|tranquil & charm|grace|beauty|loveliness|attractiveness & gladden*|cheer*|brighten*|mak* glad|delight* & continual*|constant*|always|unceasing*|without a break", "fut"],
        ]),
        S("But the whole state has offered you outstanding honours in return for that favour: for it has both enrolled you as patron and decreed that your likeness should stand in bronze.", [
          ["At tibi civitas omnis pro ista gratia", "but & you & state|city|community|town|citizen body & whole|entire|all & for|on account of|because of & that & favour|service|kindness|grace|good turn", "prep"],
          ["honores egregios obtulit:", "honour* & outstanding|distinguished|exceptional|signal|remarkable & offer*|held out|bestow*|conferr*|presented|tender*", "pf", "Perseus prints a stray letter here; the standard text runs straight on"],
          ["nam et patronum scripsit", "for & both|and & patron|protector & enroll*|writ*|wrote|register*|put* down|nam*|recorded", "pf"],
          ["et ut in aere stet imago tua decrevit.", "and & that & bronze|brass|metal & stand & likeness|image|statue|portrait|figure & your & decree*|resolv*|vot*|rul*|determin*|order*", "pf"],
        ]),
      ]),

    P("ga-3-p28", 4, "Keep Your Statues", "Apuleius", "Metamorphoses 3.11–12", "c. AD 170", "f",
      "His reply is the only graceful thing anybody does in the whole episode, and it costs him nothing: he thanks them for the honour and tells them to give the statue to somebody who deserves it.",
      [
        S("To these words I return the turn of speech: To you indeed, I say, most splendid and unique state of Thessaly, I remember an equal gratitude for honours such as these. But I advise you to keep statues and likenesses for men worthier and greater than I.", [
          ["Ad haec dicta sermonis vicem refero:", "to|at & these & words|things said|remarks|speech & speech|talk|conversation & turn|exchange|part|share|response & return|giv* back|mak*|render*|offer*|repl*", "pres", "Perseus prints a stray letter here; the standard text runs straight on"],
          ["Tibi quidem inquam", "you & indeed|for my part|certainly|at any rate & I say|said I|I remark*|say I", "dat"],
          ["Splendidissima et unica Thessaliae civitas,", "splendid|brightest|most glorious|finest & and & unique|one and only|unmatched|without equal|incomparable & thessaly & state|city|community|town", "voc"],
          ["honorum talium parem gratiam memini.", "honour* & such|like these|this sort & equal|matching|answering|as great|corresponding & gratitude|thanks|thankfulness|gratefulness & remember|am mindful|bear in mind|hold in mind|keep in mind", "pf"],
          ["Verum statuas et imagines dignioribus meique maioribus reservare suadeo.", "but|however|yet & statue* & and & likeness*|image*|portrait*|busts & worthier|more deserving|better|more worthy & and & me|than I & greater|bigger|more important|more eminent & keep|reserv*|sav*|set aside|hold back & advis*|urg*|recommend*|counsel*|suggest*", "pres"],
        ]),
        S("Having spoken in this modest way and beaming for a little while with a cheerful face, and making myself over as more joyful than I could, I courteously address the magistrates as they go away.", [
          ["Sic pudenter allocutus", "so|thus|this & modest*|shyly|becoming*|decent* & spok*|address*|said|speaking", "dep"],
          ["et paulisper hilaro vultu renidens,", "and & for a little while|for a moment|briefly|a short time & cheerful|bright|merry|glad|smiling & face|expression|look|countenance & beam*|smil*|shin*|glow*|light* up", "pres.p"],
          ["quantumque poteram laetiorem me refingens,", "and & as & could|was able & more joyful|happier|more cheerful|gladder|brighter & me|myself & mak*|remak*|refashion*|recast*|reshap*|put* on", "pres.p"],
          ["comiter abeuntes magistratus appello.", "courteous*|politely|affably|kindly|civilly & go*|leav*|departing|on their way out & magistrate*|official*|officer* & address*|spok* to|greet*|tak* leave|call* after|said goodbye", "pres"],
        ]),
      ]),

    /* ───────────────────────── chapter 12 ───────────────────────── */

    P("ga-3-p29", 4, "A Summons He Dreads", "Apuleius", "Metamorphoses 3.12", "c. AD 170", "f",
      "Byrrhena's dinner invitation arrives, and Lucius, who cannot face another room full of people who watched him this morning, produces an excuse.",
      [
        S("And look, a certain servant running in says: Your kinswoman Byrrhena asks you and reminds you of the dinner party, to which you had pledged yourself earlier, now drawing near.", [
          ["Et ecce quidam intro currens famulus", "and & look|see|behold|here|there & a certain|some|one & in|inside|indoors & run*|hurry*|rush*|com*|dashing & servant|slave|attendant", "nom"],
          ["Rogat te ait", "ask*|request*|invit*|beg*|summon* & you & say*|said", "pres"],
          ["Tua parens Byrrhaena", "your & kinswoman|kinsman|relative|mother|parent & byrrhena", "nom"],
          ["et convivii, cui te sero desponderas,", "and & dinner|banquet|feast|party & which & you|yourself & earlier|before|some time ago|long since & pledg*|promis*|engag*|bound|committ*", "plpf"],
          ["iam appropinquantis admonet.", "now|already & approach*|coming|at hand|near & remind*|warn*|put* in mind|call* to mind|mention*", "pres"],
        ]),
        S("At this, fearing and shuddering from afar even at her very house, I said: How I should wish, kinswoman, to give obedience to your orders, if it were permitted to do that in good faith: for my host Milo, swearing by the most present divinity of today, brought it about that I should be pledged to his dinner today, and he neither goes away himself nor allows me to depart. Therefore let us put off the banquet bond.", [
          ["Ad haec ego formidans et procul perhorrescens etiam ipsam domum eius,", "at|to & this|these & I & fear*|dread*|afraid|in terror|alarm* & and & from afar|at a distance|from a long way off & shudder*|shiver*|trembl*|quak*|recoil* & even & very & house|home & her", "pres.p"],
          ["Quam vellem inquam Parens,", "how & wish|would like|should like|should love & I said|I say|said I|I remark* & kinswoman|kinsman|relative|mother|parent", "opt"],
          ["iussis tuis obsequium commodare,", "order*|command*|bidding|instruction* & your & obedience|compliance|deference|dutifulness & giv*|offer*|lend*|afford*|render*|suppl*", "inf"],
          ["si per fidem liceret id facere:", "if & honour|honesty|faith|conscience & permitt*|allow*|possible|lawful|open to me & that|it & do", "cond"],
          ["hospes enim meus Milo", "host & for & my & milo", "nom"],
          ["per hodierni diei praesentissimum numen adiurans", "today*|this day & most present|very present|ever-present|close at hand|immediate & divinity|godhead|power|deity|god & swear*|swore|by oath|adjur*|calling to witness", "pres.p"],
          ["effecit, ut eius hodiernae cenae pignerarer,", "brought it about|arrang*|contriv*|made sure|secur*|manag* & that & his & today*|this day & dinner|supper|meal & pledg*|bound|committ*|mortgag*|engag*", "pur"],
          ["nec ipse discedit nec me digredi patitur.", "nor|neither & himself & go* away|leav*|depart*|withdraw*|budg* & nor & me & depart*|go off|leav*|get away|slip away & allow*|suffer*|permit*|let", "pres"],
          ["prohinc epulare vadimonium differamus.", "therefore|accordingly|so|hence & banquet|feast|dinner|eating & bond|bail|recognizance|engagement|appointment & put off|postpon*|defer*|delay*|adjourn*", "opt"],
        ]),
      ]),

    P("ga-3-p30", 4, "He Cannot Remember the Baths", "Apuleius", "Metamorphoses 3.12", "c. AD 170", "f",
      "Milo takes him to the baths before he can finish the sentence. The paragraph ends with the best description of shame in the novel: he cannot remember washing, drying, or coming home.",
      [
        S("While I was still saying these things, Milo, with a hand firmly laid on me and the bath things ordered to follow, leads me out to the nearest bath house: but I, avoiding the eyes of everyone and shunning the laughter of those I met, which I had made myself, was walking at his side, hidden.", [
          ["Haec adhuc me loquente", "these things|this|these words & still|yet|even now & me & say*|speak*|talk*|utter*", "abs"],
          ["manu firmiter iniecta", "hand & firm*|fast|tight*|strong*|hard & laid|lay*|put|plac*|thrown|set", "abs"],
          ["Milo iussis balnearibus assequi", "milo & order*|bidden|command*|told|directed & bath things|bathing things|bath gear|bath kit|towels & follow*|com* after|attend*|catch up|accompan*", "abs"],
          ["producit ad lavacrum proximum:", "lead*|took|bring*|brought|march*|conduct* & bath*|washing place & nearest|closest|next|neighbouring", "pres"],
          ["at ego vitans oculos omnium", "but & I & avoid*|shun*|keeping clear|dodg*|evad* & eye* & everyone|all|everybody", "pres.p"],
          ["et quem ipse fabricaveram risum obviorum declinans", "and & which & myself & made|manufactur*|contriv*|fabricat*|built|got up & laugh* & those I met|passers-by|people in the way|those who met me|oncomers & shun*|turn* aside|avoid*|duck*|veer* away", "pres.p"],
          ["lateri eius adambulabam obtectus,", "side & his & walk*|kept alongside|went along & hidden|cover*|conceal*|shelter*|screen*", "impf"],
        ]),
        S("nor do I remember, for blushing, who washed, who dried, who came back home again; so, marked out by the eyes, the nods and finally the hands of everyone, I was stupefied, not master of my mind.", [
          ["nec qui laverim, qui terserim, qui domum rursum reverterim", "nor|and not & who & wash*|bath* & dried|wip*|towell*|rubb* & house|home & again|back|once more|a second time & cam* back|return*|went back|got back", "iq"],
          ["prae rubore memini,", "for|because of|out of|from & blushing|shame|redness|the blush|embarrassment & remember|recall|have any memory", "pf"],
          ["sic omnium oculis nutibus ac denique manibus denotatus", "so|thus|in this way & everyone|all|everybody & eye* & nod*|gesture*|signs|beckoning* & and & finally|at last|even|in the end & hand* & mark* out|point* out|singl* out|branded|indicated|notic*", "pf.p"],
          ["impos animi stupebam.", "not master|out of control|not in possession|powerless|unable to control & mind|wits|senses|reason & stupefi*|dazed|stunn*|numb|in a stupor|benumb*", "impf"],
        ]),
      ]),


    /* ───────────────────────── chapter 13 ───────────────────────── */

    P("ga-3-p31", 4, "A Headache and an Early Bed", "Apuleius", "Metamorphoses 3.13", "c. AD 170", "f",
      "He eats what he can of Milo's thin supper, pleads a headache, and goes to lie down and go over the day. Then Photis comes in, and she is nothing like herself.",
      [
        S("Having hastily got through Milo's poor little dinner, and having pleaded a sharp pain of the head, which the unremittingness of my tears had brought on me, I withdraw to bed, leave being readily granted, and, flung down on my little couch, I was sadly recalling each thing that had happened,", [
          ["Raptim denique paupertina Milonis cenula perfunctus,", "hastily|quickly|hurried*|in haste|at speed & poor|meagre|miserable|scanty|beggarly & milo & dinner|supper|meal & got through|finish*|done with|discharg*|made my way through", "dep"],
          ["causatusque capitis acrem dolorem,", "and & plead*|alleg*|giv* as a reason|made the excuse|claim*|pretend* & head & sharp|keen|severe|fierce|acute & pain|ache", "dep"],
          ["quem mihi lacrimarum assiduitas incusserat,", "which & me & tear* & unremittingness|constancy|ceaselessness|persistence|continual flow & brought on|inflict*|struck|driven|caus*|dealt", "plpf"],
          ["concedo cubitum venia facile tributa,", "withdraw*|retir*|go off|tak* myself & bed|lie down|rest & leave|permission|indulgence|excuse & readil*|easily|without difficulty|freely|at once & grant*|giv*|allow*|accord*|bestow*", "sup"],
          ["et abiectus in lectulo meo", "and & flung|thrown|cast|slump*|sprawl*|laid & couch|bed|pallet & my", "pf.p"],
          ["quae gesta fuerant singula maestus recordabar,", "what|which & happen*|done|taken place|occurr*|gone on & one by one|each|every detail|singly & sad*|sorrowful*|mournful*|gloom*|dejected & recall*|go* over|remember*|turn* over|went over", "impf"],
        ]),
        S("until at last my Photis, her mistress' going to bed having been seen to, arrives far unlike herself: for she was not asserting a cheerful face nor a saucy way of talking, but a frowning brow with rising wrinkles.", [
          ["quoad tandem Fotis mea,", "until|till & at last|finally|at length|in the end & photis|fotis & my", "nom"],
          ["dominae suae cubitu procurato,", "mistress|lady & her & bedtime|retiring|bed & seen to|attend*|tak* care|manag*|look* after|settl*", "abs"],
          ["sui longe dissimilis advenit:", "herself & far|a long way|utterly|very|quite & unlike|different|not like|dissimilar & arriv*|cam*|turn* up|appear*|got there", "pf"],
          ["non enim laeta facie nec sermone dicaculo,", "not & for & cheerful|glad|happy|merry|bright & face|expression|look|countenance & nor|and not & way of talking|talk|speech|conversation|chatter & saucy|pert|witty|cheeky|bantering|sharp-tongued", "abl.q"],
          ["sed vultuosam frontem rugis insurgentibus asseverabat.", "but & frowning|grimacing|sullen|set|screwed-up & brow|forehead|face & wrinkle*|line*|furrow*|creas* & rising|coming up|gathering|standing up|forming & assert*|show*|maintain*|wore|present*|put* on", "impf"],
        ]),
      ]),

    P("ga-3-p32", 4, "Take the Strap", "Apuleius", "Metamorphoses 3.13", "c. AD 170", "f",
      "She produces a leather strap from her dress and asks him to beat her with it. The confession is total, and it is also, as the next chapter shows, not quite the whole truth.",
      [
        S("Then at last, speech having been brought out hesitantly and timidly, she says: I myself confess of my own accord, I was the cause of this trouble to you, and with the word she brings out a certain strap from her dress, and holding it out to me, Take it, she says, I beg you, and take vengeance on a treacherous woman, or rather take any greater punishment you like.", [
          ["Cunctanter ac timide denique sermone prolato,", "hesitant*|with hesitation|haltingly|falteringly|slowly & and & timid*|shyly|nervously|fearful*|in fear & then|at last|finally|in the end & speech|words|talk & brought out|utter*|produc*|got out|deliver*", "abs"],
          ["Ego inquit Ipsa confiteor ultro,", "I & she says|says she|she said & myself & confess*|admit*|own*|acknowledg*|avow* & of my own accord|unprompted|freely|without being asked|voluntar*", "pres"],
          ["ego tibi huius molestiae fui,", "I & you & this & trouble|annoyance|vexation|bother|distress & was|have been|am the one", "pf"],
          ["et cum dicto lorum quempiam sinu suo depromit", "and & with|at & word|saying|that & strap|thong|lash|leather & a certain|some|one & dress|bosom|breast|gown & her & bring*|produc*|draw*|drew|took|fetch*", "pres"],
          ["mihique porrigens,", "and & me & hold*|offer*|reach*|handing|extend*|pass*", "pres.p"],
          ["Cape, inquit Oro te,", "take|tak* it & she says|says she|she said & beg|implor*|entreat*|pray|ask & you", "imp"],
          ["et de perfida muliere vindictam,", "and & treacherous|faithless|perfidious|false|disloyal & woman & vengeance|revenge|retribution|punishment", "acc"],
          ["immo vero licet maius quodvis supplicium sume.", "nay|indeed|rather & you like|you may|it is allowed|feel free|you are welcome & greater|bigger|heavier|worse|more severe & any|whatever|whichever & punishment|penalty|torment|retribution & take|exact|inflict|impose", "imp"],
        ]),
        S("But do not think, I beg, that I contrived that anguish for you of my own will: the gods do better for me than that you should suffer even the tiniest scruple on my account, and if anything adverse looks towards your head, let it all at once be paid for with my blood. But what I was ordered to do for the sake of another matter has fallen, by some bad luck of mine, into harm for you.", [
          ["Nec tamen me putes, oro,", "nor|not & but|however|yet|all the same & I|me & think|suppos*|believ*|imagin*|reckon* & beg|implor*|entreat*|pray|ask", "opt"],
          ["sponte angorem istum tibi concinnasse:", "of my own will|willing*|deliberate*|on purpose|freely & anguish|distress|torment|anxiety|trouble & that & you & contriv*|concoct*|put together|devis*|cook* up|got up", "inf"],
          ["di mihi melius,", "god* & me & better|forbid|be kinder", "nom"],
          ["quam ut mei causa vel tantillum scrupulum patiare,", "than & that & me|my & on account of|for the sake of|because of|through & even|or & tiniest|smallest|least|slightest & scruple|misgiving|pang|unease|pebble in the shoe & suffer*|endur*|undergo|put up with|bear", "pur"],
          ["ac si quid adversi tuum caput respicit,", "and & if & anything|any & adverse|harmful|bad|hostile|ill & your & head & look* towards|regard*|concern*|threaten*|has to do with|turn* to", "cond"],
          ["id omne protinus meo luatur sanguine.", "it|that & all|the whole of & at once|straightaway|immediately|forthwith|without delay & my & paid for|atoned|expiat*|wash* out|wip* out|mad* good & blood", "opt"],
          ["Sed quod alterius rei causa facere iussa sum,", "but & what|which & another|a different|some other & matter|thing|business|affair|purpose & on account of|for & do & order*|bidden|told|command*|instruct*", "pf"],
          ["mala quadam mea sorte in tuam recidit iniuriam.", "bad|ill|evil|wretched|unlucky & some|a & my & luck|lot|fortune|chance|fate & your & fall*|fell|turn*|com* back|recoil*|rebound* & harm|injury|wrong|hurt|damage", "pf"],
        ]),
      ]),

    /* ───────────────────────── chapter 14 ───────────────────────── */

    P("ga-3-p33", 4, "The Strap Will Perish First", "Apuleius", "Metamorphoses 3.14", "c. AD 170", "f",
      "Lucius refuses the strap in the most ornate way available to him. The real motive is in the first clause: his curiosity, which is the engine of the entire novel and will shortly turn him into a donkey.",
      [
        S("Then I, reminded of my familiar curiosity and eager for the hidden cause of the deed to be laid bare, take it up: That strap, most worthless and most insolent of all, which you have appointed for the flogging of yourself, will be cut up and torn apart by me and will perish itself before it touches your downy, milky skin.", [
          ["Tunc ego familiaris curiositatis admonitus", "then|at that & I & familiar|habitual|accustomed|my own|well-known & curiosity|inquisitiveness|nosiness & remind*|put in mind|prompt*|warn*|recall*", "pf.p"],
          ["factique causam delitescentem nudari gestiens suscipio:", "and & deed|act|business|thing done|matter & cause|reason|ground|explanation & hidden|lurking|concealed|lying hid|skulking & laid bare|uncover*|strip*|expos*|bared|reveal* & eager|keen|long*|itch*|anxious & take|took|begin|repl*|answer*", "pres"],
          ["Omnium quidem nequissimus audacissimusque lorus iste,", "all & indeed|certainly|truly|of all & most worthless|vilest|most good-for-nothing|most wicked|basest & and & most insolent|boldest|most impudent|most presumptuous|cheekiest & strap|thong|lash|leather & that", "nom"],
          ["quem tibi verberandae destinasti,", "which & you|yourself & flogging|beating|whipping|thrashing|lashing & appoint*|destin*|intend*|set aside|mark* out|meant", "gdv"],
          ["prius a me concisus atque laceratus interibit ipse", "before|first|sooner & me & cut up|chopp*|slic*|cut to pieces|shredded & and & torn|ripp*|mangl*|shredded|rent & perish*|die|be destroyed|com* to an end|be done for & itself", "fut"],
          ["quam tuam plumeam lacteamque contingat cutem.", "than|before & your & downy|feathery|soft & and & milky|milk-white|white as milk|creamy & touch*|reach*|com* into contact|lay a finger & skin|flesh", "pur"],
        ]),
        S("But tell me faithfully, what deed of yours the perversity of fate followed up and turned to my destruction. For I swear by your head, dearest to me, that I can believe absolutely nobody, not even you yourself asserting it, that you contrived anything for my ruin: moreover, uncertain or even unfavourable chances cannot condemn harmless intentions to blame.", [
          ["Sed mihi cum fide memora,", "but & me & faithful*|faith|honesty|truth|truthfully & tell|relat*|recount*|say|giv* an account", "imp"],
          ["quod tuum factum fati scaevitas consecuta", "what & your & deed|act|doing|action|thing & fate|destiny & perversity|awkwardness|crookedness|ill-will|contrariness & follow*|came after|dogg*|pursu*|attend*", "iq"],
          ["in meum convertit exitium.", "my & turn*|convert*|chang*|divert*|twist* & destruction|ruin|undoing|downfall|doom", "pf"],
          ["Adiuro enim tuum mihi carissimum caput,", "swear|adjur*|call to witness|take oath & for & your & me & dearest|most dear|most precious|most beloved & head", "pres"],
          ["nulli me prorsus ac ne tibi quidem ipsi asseveranti posse credere;", "nobody|no one|none & me|I & absolutely|utterly|at all|simply|downright & and & not even|nor & you & yourself & assert*|insist*|maintain*|declar*|say* so & can|be able & believ*|credit|trust|tak* the word", "inf"],
          ["quod tu quicquam in meam cogitaveris perniciem:", "that & you & anything|any thing & my & plann*|intend*|contriv*|thought|devis*|had in mind & ruin|destruction|undoing|harm|downfall", "iq"],
          ["porro meditatus innoxios", "moreover|further|besides|what is more & intention*|plan*|purpos*|design*|thought* & harmless|innocent|blameless|guiltless|doing no harm", "acc"],
          ["casus incertus vel etiam adversus culpae non potest addicere.", "chance*|accident*|event*|outcome*|happening* & uncertain|doubtful|unpredictable|chancy & or & even & unfavourable|adverse|unlucky|bad|hostile & blame|fault|guilt|reproach & not & can|is able & condemn*|assign*|adjudg*|mak* over|consign*", "pres"],
        ]),
      ]),

    /* ───────────────────────── chapter 15 ───────────────────────── */

    P("ga-3-p34", 4, "Her Eyes", "Apuleius", "Metamorphoses 3.14\u201315", "c. AD 170", "f",
      "The end of chapter 14 is one sentence of pure physical attention, and it is the hinge of the book: he stops asking what happened and starts wanting to know what Pamphile can do.",
      [
        S("With that end of speech I was thirstily drinking in the eyes of my Photis, wet and trembling and languid with downward-leaning desire and now at this moment half closed, with pressing and sipping kisses.", [
          ["Cum isto fine sermonis", "with|at & that & end|close|conclusion|finish & speech|speaking|talk|words|conversation", "abl.t"],
          ["oculos Fotidis meae udos ac tremulos", "eye* & photis|fotis & my & wet|moist|damp|brimming|swimming & and & trembling|quivering|shaking|tremulous|fluttering", "acc"],
          ["et prona libidine marcidos", "and & downward|leaning|prone|forward|sinking & desire|lust|passion|longing|appetite & languid|drooping|heavy|faint|swooning|melting", "acc"],
          ["iam iamque semiadopertulos", "now|at this moment|already & and now|and at this moment|moment by moment|at any moment & half clos*|half shut|half-open|nearly closed|drooping shut", "acc"],
          ["adnixis et sorbillantibus saviis", "pressing|leaning|striving|pressed close|straining & and & sipping|sucking|drinking in|taking little sips|savouring & kiss*", "abl.i"],
          ["sitienter hauriebam.", "thirsti*|eager*|greedi*|with thirst|avidly & drain*|draw*|swallow*|drink*|took in", "impf"],
        ]),
        S("Restored in this way by gladness, she says: Allow me, I beg, first to shut the doors of the bedroom carefully, lest I commit a great outrage by the profane wantonness of a word slipping out;", [
          ["Sic illa laetitia recreata", "so|thus|in this way|like this & she|that woman & gladness|joy|delight|happiness|cheer & restor*|reviv*|brought round|refresh*|recover*", "pf.p"],
          ["Patere inquit Oro,", "allow|let|permit|suffer & she says|says she|she said & beg|implor*|entreat*|pray|ask", "imp"],
          ["prius fores cubiculi diligenter occludam,", "first|before|beforehand & door*|gate* & bedroom|chamber|room|bedchamber & careful*|diligent*|thoroughly|properly|well & shut|clos*|bolt*|lock*|fasten*", "opt"],
          ["ne sermonis elapsi profana petulantia committam grande flagitium;", "lest|so that not|in case|for fear & word|speech|talk|remark & slipping out|escap*|let slip|getting out|fallen & profane|unholy|irreverent|sacrilegious|impious & wantonness|recklessness|impudence|rashness|forwardness & commit*|be guilty|do|perpetrat*|bring about & great|grave|enormous|serious|huge & outrage|crime|scandal|offence|wickedness", "fear"],
        ]),
      ]),

    P("ga-3-p35", 4, "Bolts and the Hook", "Apuleius", "Metamorphoses 3.15", "c. AD 170", "f",
      "She shuts the door properly, comes back with both arms round his neck, and drops her voice. Everything about the staging says that what she is about to say is dangerous to know.",
      [
        S("And with the word, the bolts having been thrown and the hook firmly set in, having turned back to me in this way and twined about my neck with both hands, she speaks in a thin and very small voice.", [
          ["et cum dicto pessulis iniectis", "and & with|at & word|saying|that & bolt*|bar* & thrown|shot|driven|put|set|slid", "abs"],
          ["et uncino firmiter immisso,", "and & hook|catch|latch & firm*|fast|tight*|securely|hard & set in|put in|driven in|let in|dropped in|slotted", "abs"],
          ["sic ad me reversa", "so|thus|in this way|like this & me & turn* back|return*|com* back|went back|turning", "pf.p"],
          ["colloque meo manibus ambabus implexa", "and & neck & my & hand* & both & twin*|wound|wrapp*|entwin*|clasp*|lock*", "pf.p"],
          ["voce tenui et admodum diminuta,", "speak*|voice & thin|small|faint|slight|slender & and & very|exceedingly|quite|altogether & small|diminish*|lowered|reduc*|tiny", "abl.m"],
        ]),
        S("I am terrified, she says, and solidly afraid to uncover the hidden things of this house and to reveal the secret mysteries of my mistress:", [
          ["Paveo inquit et formido solide", "terrifi*|afraid|I quake|I am in terror|I dread & she says|says she|she said & and & afraid|fear|dread|frightened & solid*|thoroughly|through and through|downright|utterly", "pres"],
          ["domus huius operta detegere", "house|household & this & hidden things|secrets|concealed things|covered things|what is hidden & uncover*|lay bare|reveal*|disclos*|strip*", "inf"],
          ["et arcana dominae meae revelare secreta:", "and & secret|hidden|mysterious|private & mistress|lady & my & reveal*|unveil*|disclos*|uncover*|lay open & mysteries|secrets|confidences|hidden matters", "inf"],
        ]),
      ]),

    P("ga-3-p36", 4, "An Initiate Can Keep a Secret", "Apuleius", "Metamorphoses 3.15", "c. AD 170", "f",
      "Her reason for trusting him is that he has been initiated into several mysteries and so knows how to hold his tongue. The reader of the eleventh book will remember this sentence.",
      [
        S("but I presume better of you and of your learning, who, besides the noble dignity of your birth, besides your lofty talent, having been initiated into several rites, assuredly know the holy good faith of silence.", [
          ["sed melius de te doctrinaque tua praesumo,", "but & better & you & and & learning|education|training|scholarship|culture & your & presum*|assum*|expect*|tak* it|think beforehand|count on", "pres"],
          ["qui praeter generosam natalium dignitatem,", "who & besides|apart from|over and above|in addition to & noble|high-born|generous|distinguished & birth|lineage|descent|parentage & dignity|worth|standing|rank|distinction", "prep"],
          ["praeter sublime ingenium,", "besides|apart from|over and above|in addition to & lofty|high|exalted|elevated|soaring & talent|mind|genius|wit|intellect|nature", "prep"],
          ["sacris pluribus initiatus", "rite*|mysteries|holy things|sacraments & several|many|more than one|a number of|various & initiat*|admitted|brought in|made a member", "pf.p"],
          ["profecto nosti sanctam silentii fidem.", "assured*|certain*|surely|no doubt|without question & know|are acquainted with|understand & holy|sacred|inviolable|hallowed|solemn & silence|keeping silent|saying nothing & faith|fidelity|obligation|trust|bond", "pf"],
        ]),
        S("Therefore whatever I entrust to the inner chambers of this devout breast of yours, keep these things always shut within the enclosure, I beg, and repay the simplicity of my telling with the tenacity of your silence.", [
          ["Quaecumque itaque commisero", "whatever|whatsoever|anything & therefore|so|accordingly|then & entrust*|committ*|confid*|giv* over|put|hand over", "futpf"],
          ["huius religiosi pectoris tui penetralibus,", "this & devout|scrupulous|conscientious|religious|reverent & breast|heart|chest & your & inner chamber*|innermost part*|recesses|sanctuary|depths", "dat"],
          ["semper haec intra consaeptum clausa custodias oro,", "always & these|them & within|inside & enclosure|fence|pale|precinct|barrier & shut|clos*|lock*|penn*|fasten* & keep|guard*|watch over|hold|preserv* & beg|implor*|entreat*|pray|ask", "opt"],
          ["et simplicitatem relationis meae tenacitate taciturnitatis tuae remunerare.", "and & simplicity|openness|frankness|plainness|candour & telling|account|report|relation|story & my & tenacity|firmness|tightness|holding fast|steadfastness & silence|taciturnity|keeping quiet|saying nothing & your & repay|reward|requit*|pay back|recompens*", "imp"],
        ]),
      ]),

    P("ga-3-p37", 4, "What Her Mistress Can Do", "Apuleius", "Metamorphoses 3.15", "c. AD 170", "f",
      "The sentence that sets the rest of the novel going. Four short clauses, each naming something that obeys Pamphile, and then the detail that decides Lucius' fate: she works hardest when she has taken a liking to a good-looking young man.",
      [
        S("For love, by which I am held to you, compels me, who alone of mortals know them, to disclose them; now you shall know the whole state of our house, now you shall know the marvellous secrets of my mistress, to which the dead are obedient, the stars are disturbed, the divine powers are compelled, the elements are enslaved.", [
          ["Nam me, quae sola mortalium novi,", "for & me & who & alone|only & mortals|men|human beings|living souls & know|am acquainted with|have knowledge of", "pf"],
          ["amor is, quo tibi teneor, indicare compellit;", "love & which|that & you & held|bound|kept|tied|fastened & disclos*|reveal*|tell|betray*|giv* away|mak* known & compel*|forc*|driv*|oblig*|constrain*", "pres"],
          ["iam scies omnem domus nostrae statum,", "now & know & all|the whole & house|household|home & our & state|condition|standing|situation|how things stand", "fut"],
          ["iam scies herae meae miranda secreta,", "now & know & mistress|lady & my & marvellous|wonderful|astonishing|amazing|extraordinary & secret*|mysteries|hidden things|confidences", "fut"],
          ["quibus obaudiunt manes,", "which|whom & obedient|obey*|hearken*|listen*|answer*|at the command & dead|shades|ghosts|departed", "pres"],
          ["turbantur sidera,", "disturb*|troubl*|thrown into confusion|unsettl*|shaken & star*|constellation*|heavenly bodies", "pres"],
          ["coguntur numina,", "compel*|forc*|constrain*|driven|brought under & divine power*|deities|god*|divinities|powers", "pres"],
          ["serviunt elementa.", "enslav*|serv*|are slaves|obey* & element*|forces of nature", "pres"],
        ]),
        S("Nor is the violence of this art of hers ever exerted more than when she has looked with pleasure at some young man of pretty shape, which indeed is accustomed to happen to her frequently.", [
          ["Nec unquam magis artis huius violentia nititur,", "nor|never & ever & more|greater|harder & art|craft|skill & this|her|of hers & violence|force|power|strength|compulsion & exert*|striv*|press*|strain*|appli*|bring* to bear", "pres"],
          ["quam cum scitulae formulae iuvenem quempiam libenter aspexit,", "than & when & pretty|neat|charming|elegant|handsome & shape|form|figure|looks|appearance & young man|youth|lad & some|a certain|any & with pleasure|glad*|willing*|eager*|happily & look*|caught sight|set eyes|eyed|glanc*", "pf"],
          ["quod quidem ei solet crebriter evenire.", "which & indeed|certainly|in fact|as it happens & her & accustom*|is apt|tends|is in the habit|usual* & frequent*|often|repeated*|time and again|regular* & happen*|occur*|com* about|befall*|turn* out", "pres"],
        ]),
      ]),


    /* ───────────────────────── chapter 16 ───────────────────────── */

    P("ga-3-p38", 4, "A Boeotian Youth", "Apuleius", "Metamorphoses 3.16", "c. AD 170", "f",
      "Photis names the cause of everything. Pamphile wants a young man from Boeotia, and the threat she was overheard making against the sun is the measure of how badly.",
      [
        S("Now too she is desperately in love with a certain Boeotian young man, exceedingly handsome, and ardently exercises all the hands of her art, all her engines:", [
          ["Nunc etiam adolescentem quendam Boeotium", "now & too|also|even|moreover & youth|lad|young & a certain|some|one & boeotian|from boeotia", "acc"],
          ["summe decorum", "exceeding*|supremely|utterly|extremely|in the highest degree & handsome|beautiful|comely|good-looking|fine", "acc"],
          ["efflictim deperit", "desperate*|madly|to distraction|hopelessly|violently & lov*|pining|dying for|smitten", "pres"],
          ["totasque artis manus, machinas omnes ardenter exercet:", "and & all & art|craft|skill & hand*|resources|devices|means & engine*|machine*|contrivance*|apparatus & every|all & ardent*|eager*|hotly|passionate*|with fervour & exercis*|exert*|work*|ply*|bring* to bear", "pres"],
        ]),
        S("I heard this evening, with these ears of mine, I say, I heard that, because the sun had not rushed down from the sky more quickly and yielded earlier to night for the exercising of the enticements of magic, she threatened the sun itself with cloudy darkness and perpetual shadows.", [
          ["audivi vesperi, meis his, inquam, auribus audivi,", "heard & evening|tonight & my|mine & these & I say|said I|I tell you & ear*", "pf"],
          ["quod non celerius sol caelo ruisset", "because|that & not & more quickly|sooner|faster|more swiftly & sun & sky|heaven* & rush*|plung*|hurri*|fallen|dash* down|hurl* itself", "plpf"],
          ["noctique ad exercendas inlecebras magiae maturius cessisset,", "and & night & exercising|practising|plying|working|carrying on & enticement*|allurement*|charm*|lure*|seduction* & magic|sorcery & earlier|sooner|more promptly|in good time & yield*|giv* way|retir*|made way|surrender*", "plpf"],
          ["ipsi soli nubilam caliginem et perpetuas tenebras comminantem.", "very|itself & sun & cloudy|clouded|overcast|misty|murky & darkness|gloom|fog|murk|blackness & and & perpetual|unending|everlasting|never-ending|endless & shadow*|darkness|night|blackness & threaten*|menac*|held over|promis*", "pres.p"],
        ]),
      ]),

    P("ga-3-p39", 4, "Hair from the Barber's Floor", "Apuleius", "Metamorphoses 3.16", "c. AD 170", "f",
      "The errand that set the whole disaster going. Pamphile sees the youth at the barber's, and sends Photis to steal the cuttings off the floor.",
      [
        S("She happened to catch sight of this young man yesterday, as she herself was returning from the baths, sitting in a barber's shop, and she secretly ordered me to carry off his hairs, which, already cut off by the slaughter of the knives, were lying on the ground:", [
          ["Hunc iuvenem, cum e balneis rediret ipsa,", "this & young man|youth|lad & as|when|while & bath* & return*|coming back|on her way back|cam* back|going home & herself", "cum"],
          ["tonstrinae residentem hesterna die forte conspexit,", "barber* & sitting|seated & yesterday|the day before|the previous day & happen*|by chance|as it chanced & catch sight|caught sight|spott*|saw|notic*|set eyes", "pf"],
          ["ac me capillos eius,", "and & me & hair* & his", "acc"],
          ["qui iam caede cultrorum desecti humi iacebant,", "which & already|now|by then & slaughter|butchery|killing|carnage|work & knive*|knif*|blade*|razor*|shears & cut off|clipped|shorn|sever*|snipp* & ground|floor|earth & lying|lay", "impf"],
          ["clanculo praecepit auferre:", "secret*|quietly|stealthily|on the sly|unnoticed & order*|bade|told|command*|instruct*|direct* & carr* off|tak* away|mak* off with|bring away|steal", "pf"],
        ]),
        S("the barber found me gathering them up diligently and by stealth, and, because we are in any case publicly very infamous for that maleficent discipline, he rebukes me harshly, having seized me: Is it you, you worthless creature, who do not stop stealing the locks of choice young men one after another? Unless you finally give up this crime, I shall steadily throw you before the magistrates.", [
          ["quos me sedulo furtimque colligentem tonsor invenit,", "which|them & me & diligent*|careful*|busily|assiduous*|painstaking* & and & stealth*|furtive*|secret*|slyly & gather*|pick* up|collect*|scoop* up|taking up & barber & found|caught|discover*|came upon", "pf"],
          ["et quod alioquin publicitus maleficae disciplinae perinfames sumus,", "and & because|since|as & in any case|anyway|otherwise|besides|for that matter & public*|openly|notoriously|everywhere & maleficent|evil-doing|witch*|harmful|of sorcery & discipline|art|craft|practice|profession & very infamous|notorious|ill-famed|of bad repute|disreputable & we are|are we", "pres"],
          ["arreptam inclementer increpat:", "seiz*|grabb*|caught|laid hold|snatch* & harsh*|roughly|without mercy|sharply|unkindly & rebuk*|scold*|upbraid*|berat*|shout* at|chid*", "pres"],
          ["Tune, ultima, non cessas subinde lectorum iuvenum capillamenta surripere?", "you & worthless|lowest|vilest|most abject|good-for-nothing & not & stop|cease|leav* off|giv* over|let up & one after another|repeated*|again and again|continual*|from time to time & choice|select|picked|fine|handsome & young men|youths|lads & lock*|hair*|tresses|wigs & steal*|snatch*|filch*|pilfer*|mak* off with", "pres"],
          ["Quod scelus nisi tandem desines,", "which|this & crime|wickedness|offence|villainy|business & unless|if not & finally|at last|at length|once and for all & giv* up|stop|leav* off|cease|abandon*|desist", "fut"],
          ["magistratibus te constanter obiciam.", "magistrate*|official*|authorities & you & steadil*|firmly|without fail|resolute*|for certain & throw|bring|hand over|put|set|lay", "fut"],
        ]),
      ]),

    P("ga-3-p40", 4, "He Searched Her Dress", "Apuleius", "Metamorphoses 3.16", "c. AD 170", "f",
      "He takes the hair back out of her bosom, and she faces going home empty-handed to a mistress who beats her for less. The last clause is the reason she did not simply run away.",
      [
        S("And following up the word with the deed, with his hand put in he searched and angrily snatched away the hairs, now hidden, from the middle of my breasts:", [
          ["Et verbum facto secutus", "and & word & deed|act|action|doing & follow*|back*|made good|suiting", "dep"],
          ["immissa manu scrutatus", "put in|thrust in|sent in|plung*|reach* in & hand & search*|rummag*|felt about|hunt*|rak* about", "dep"],
          ["e mediis papillis meis", "middle|midst|between & breast*|bosom|nipple*|chest & my", "prep"],
          ["iam capillos absconditos iratus abripuit:", "now|by then|already & hair* & hidden|conceal*|tuck* away|stowed|secreted & angr*|in anger|furious*|in a rage|cross & snatch* away|tore|wrench*|carri* off|dragg* out|pull* out", "pf"],
        ]),
        S("Gravely affected by this action and reckoning with myself the character of my mistress, because she is accustomed to be stirred up quite sharply by a rebuff of this sort and to flog me most savagely, I was already holding to a plan of flight, but I threw that away at once out of regard for you.", [
          ["quo gesto graviter affecta", "which|this & action|deed|gesture|doing|business & gravely|seriously|deeply|heavily|badly & affect*|troubl*|shaken|distress*|struck", "abs"],
          ["mecumque reputans dominae meae mores,", "and & with myself|within myself|to myself|over in my mind & reckon*|turn* over|consider*|weigh*|thinking & mistress|lady & my & character|ways|temper|disposition|habits", "pres.p"],
          ["quod huiusmodi repulsa satis acriter commoveri", "because|since|that & of this sort|such|this kind of|like this & rebuff|refusal|setback|failure|rejection & quite|rather|fairly|pretty|sufficiently & sharp*|keen*|fierce*|bitter*|violent* & stirr* up|mov*|rous*|provok*|work* up|upset*", "inf"],
          ["meque verberare saevissime consuevit,", "and & me & flog*|beat*|whip*|thrash*|lash* & most savage*|most cruel*|most ferocious*|brutal*|unmerciful* & accustom*|is in the habit|is apt|us* to|is wont", "pf"],
          ["iam de fuga consilium tenebam,", "already|now|by then & flight|running away|escape|getting away & plan|design|intention|thought|resolve & hold*|entertain*|had|kept", "impf"],
          ["sed istud quidem tui contemplatione abieci statim.", "but & that & you & regard|consideration|thought|sight|contemplation & throw*|threw|cast*|put aside|gav* up|abandon* & at once|immediately|straightaway|instantly|there and then", "pf"],
        ]),
      ]),

    /* ───────────────────────── chapter 17 ───────────────────────── */

    P("ga-3-p41", 4, "Goat Hair Instead", "Apuleius", "Metamorphoses 3.17", "c. AD 170", "f",
      "The substitution. Blonde goat hair off a wineskin-maker's floor, close enough in colour to the Boeotian's, handed over with the truth concealed. Everything that follows comes out of this one small fraud.",
      [
        S("But as I was going away from there sad, I catch sight of a certain man clipping goatskin bottles with little shears;", [
          ["Verum cum tristis inde discederem,", "but|however & as|when|while & sad|downcast|gloomy|wretched|miserable & from there|thence|away|from the place & go* away|leav*|depart*|withdraw*|com* away", "cum"],
          ["conspicio quendam forficulis attondentem caprinos utres;", "catch sight|see|spot*|notic*|observ*|caught sight & a certain|some|one & scissors|clippers|shears & clipp*|shear*|trimm*|cutting|shaving & goat* & bottle*|skin*|wineskin*|bag*", "pres"],
        ]),
        S("and when I saw them properly tied up and inflated and already hanging, so that I should not return altogether with empty hands, I carry off a good number of their hairs lying on the ground, blonde and by this very fact closely like those of that Boeotian young man, and I hand them over to my mistress, the truth having been concealed.", [
          ["quos cum probe constrictos inflatosque et iam pendentes cernerem,", "which|them & when|as|since & proper*|well|thoroughly|firmly|soundly & tied up|bound|fasten*|trussed|tight & inflat*|blown up|puffed|distend*|full of air & and & already|now & hanging|hung|suspend*|dangling & saw|see|notic*|perceiv*|observ*", "cum", "Perseus prints \u2018cernerent\u2019; the sense needs the first person cernerem"],
          ["ne prorsus vacuis manibus redirem,", "so that|lest|in case & not & altogether|entirely|completely|utterly|quite & empty & hand* & return*|go back|com* back|went back|get back", "pur"],
          ["capillos eorum humi iacentes,", "hair* & their & ground|floor|earth & lying|lay|scatter*", "acc"],
          ["flavos ac per hoc illi Boeotio iuveni consimiles,", "blonde|fair|yellow|golden|flaxen & and & by this|for that reason|on this account|thereby|hence & that & boeotian & young man|youth|lad & closely like|very like|just like|similar|a close match", "acc"],
          ["plusculos aufero", "a good number|quite a few|a fair quantity|rather a lot|a good many & carr* off|tak*|gather*|mak* off with|pick* up", "pres"],
          ["eosque dominae meae dissimulata veritate trado.", "and & them & mistress|lady & my & conceal*|hidden|disguis*|dissembl*|kept back|said nothing & truth & hand*|giv*|deliver*|pass*|turn* over", "pres"],
        ]),
      ]),

    P("ga-3-p42", 4, "Up to the Roof", "Apuleius", "Metamorphoses 3.17", "c. AD 170", "f",
      "Pamphile goes up to a shingled loft, open on every side to the winds and to every quarter of the sky. The detail matters: the work needs the open air and the directions.",
      [
        S("So at the beginning of night, before you took yourself off from dinner, my Pamphile, already out of her mind, climbed the shingled roof,", [
          ["Sic noctis initio,", "so|thus & night & beginning|start|first part|outset|nightfall", "abl.t"],
          ["priusquam cena te reciperes,", "before & dinner|supper|the meal & you|yourself & tak* yourself off|withdr*|retir*|took yourself|went off|betook", "cum"],
          ["Pamphile mea iam vecors animi", "pamphile & my & already|by then|now & out of her mind|frantic|crazed|mad|senseless|beside herself & mind|heart|wits|spirit", "nom"],
          ["tectam scandulare conscendit,", "roof|loft|covering & shingled|of shingles|boarded & climb*|went up|mount*|ascend*|got up", "pf"],
        ]),
        S("which, bared on the far side of the house by an opening through which the wind blows and passable to all views, eastern and the rest, being especially suited to these arts of hers, she keeps in secret,", [
          ["quod altrinsecus aedium patore perflabili nudatum", "which & far side|other side|the opposite side|beyond & house|building|dwelling & opening|gap|exposure|open space|aperture & wind*|airy|breezy & bared|strip*|expos*|laid open|uncover*", "pf.p"],
          ["ad omnes, orientales ceterosque, aspectus pervium,", "all & eastern|east & rest|others|remaining & view*|quarter*|aspect*|prospect*|direction* & passable|open|accessible|giving a way through|affording passage", "acc"],
          ["maxime his artibus suis commodatum", "especial*|most|above all|particular*|chiefly & these & art* & her|of hers & suited|fitted|convenient|adapted|serviceable|handy", "pf.p"],
          ["secreto colit,", "secret*|privately|apart|on the quiet & keep*|frequent*|tend*|haunt*|cultivat*|resort* to", "pres"],
        ]),
      ]),

    P("ga-3-p43", 4, "The Deadly Workshop", "Apuleius", "Metamorphoses 3.17", "c. AD 170", "f",
      "The inventory of the workshop. Apuleius gives it as a list and lets the reader do the work, and it ends with a skull wrenched from the teeth of wild animals.",
      [
        S("and first she equips the deadly workshop with the usual apparatus, every kind of spice, and unreadably lettered thin plates and the enduring losses of unlucky birds, with a very great many limbs of lamented and even buried corpses set out:", [
          ["priusque apparatu solito instruit feralem officinam,", "and & first|beforehand|before & apparatus|equipment|furnishings|gear|outfit & usual|customary|accustomed|habitual & equip*|fit* out|furnish*|set* up|stock* & deadly|funereal|deathly|grim|of death & workshop|laboratory|shop|workroom", "pres"],
          ["omne genus aromatis,", "every|all & kind|sort|type|manner|variety & spice*|aromatic*|perfume*|sweet-smelling things", "acc"],
          ["et ignorabiliter laminis litteratis", "and & unreadabl*|unintelligibl*|in unknown characters|illegibl*|incomprehensibl* & thin plate*|sheet*|strips|foil*|tablets & letter*|inscrib*|written|engrav*", "abl"],
          ["et infelicium avium durantibus damnis,", "and & unlucky|ill-omened|unfortunate|of ill omen|ill-fated & bird* & enduring|lasting|surviving|persisting|that last & loss*|remains|wreckage|damage|ruin*", "abl"],
          ["defletorum sepultorum etiam cadaverum", "lamented|wept over|mourned|bewailed|wept for & buried|interred|entombed|laid to rest & even|also & corpse*|bodies|dead", "gen"],
          ["expositis multis admodum membris:", "set out|laid out|display*|spread out|put out & many|numerous|a lot & very|exceedingly|quite|altogether & limb*|member*|parts|pieces", "abs"],
        ]),
        S("here noses and fingers, there the fleshy nails of hanged men, elsewhere the preserved gore of slaughtered men and a mutilated skull wrenched from the teeth of wild animals.", [
          ["hic nares et digiti,", "here & nose*|nostril* & and & finger*|digit*", "nom"],
          ["illic carnosi clavi pendentium,", "there & fleshy|of flesh|meaty & nail*|spike*|pegs & hanged|hanging|gibbeted", "nom"],
          ["alibi trucidatorum servatus cruor", "elsewhere|in another place|somewhere else & slaughter*|butcher*|massacred|murder*|cut down & preserv*|kept|saved|stored|retained & gore|blood", "nom"],
          ["et extorta dentibus ferarum trunca calvaria.", "and & wrench*|torn|twist*|wrest*|dragg*|forc* & teeth & wild animal*|beast* & mutilat*|maimed|lopped|broken|hacked & skull|cranium|head", "nom"],
        ]),
      ]),


    /* ───────────────────────── chapter 18 ───────────────────────── */

    P("ga-3-p44", 4, "Spring Water, Cow's Milk, Mountain Honey", "Apuleius", "Metamorphoses 3.18", "c. AD 170", "f",
      "The rite itself, in two movements: the libations, and then the hair tied into knots and given to the live coals.",
      [
        S("Then, the breathing entrails having been sung over, she makes offering with various liquid, now with spring dew, now with cow's milk, now with mountain honey; she pours a libation of mead too.", [
          ["Tunc, decantatis spirantibus fibris,", "then|next & sung over|chant*|enchant*|charm*|incant*|spoken over & breathing|living|quivering|palpitating & entrails|innards|fibres|organs|flesh", "abs"],
          ["litat vario latice,", "offer*|sacrific*|propitiat*|pour*|makes libation & various|different|varied|several kinds of|assorted & liquid|fluid|water|juice|liquor", "pres"],
          ["nunc rore fontano,", "now & dew|moisture|water & spring|fountain|well", "abl"],
          ["nunc lacte vaccino,", "now & milk & cow*", "abl"],
          ["nunc melle montano,", "now & honey & mountain|hill", "abl"],
          ["libat et mulsa.", "pour*|offer*|libat*|sprinkl*|taste* & too|also|as well|and & mead|honey-wine|honeyed wine", "pres"],
        ]),
        S("So those hairs, put together into mutual knots and tied, she gives with many perfumes to the living coals to be burnt.", [
          ["Sic illos capillos", "so|thus|in this way|like this & those & hair*", "acc"],
          ["in mutuos nexus obditos atque nodatos", "mutual|one another|each other|interlocking|reciprocal & knot*|tie*|coil*|twist*|binding* & put together|set|plac*|join*|laid|fitt* & and & tied|knott*|bound|fasten*|made into knots", "pf.p"],
          ["cum multis odoribus", "with & many|numerous|a quantity of & perfume*|scent*|fragrance*|odour*|aromatic*", "prep"],
          ["dat vivis carbonibus adolendos", "giv*|hand*|commit*|put*|deliver* & living|live|burning|glowing|hot & coal*|embers|charcoal & burn*|consum*", "gdv"],
        ]),
      ]),

    P("ga-3-p45", 4, "They Get a Human Breath", "Apuleius", "Metamorphoses 3.18", "c. AD 170", "f",
      "The sentence that explains the whole trial. The bodies whose hair was smoking borrow a human breath, and come to the door wanting to be let in.",
      [
        S("then at once, by the unconquerable power of the magic discipline and the blind violence of the compelled divine powers, those bodies, whose hissing hairs were smoking, borrow a human breath,", [
          ["tunc protinus inexpugnabili magicae disciplinae potestate", "then|next & at once|immediately|straightaway|forthwith|without delay & unconquerable|irresistible|invincible|not to be withstood|impregnable & magic*|sorcer* & discipline|art|craft|science|practice & power|force|might|authority|potency", "abl.i"],
          ["et caeca numinum coactorum violentia", "and & blind & divine power*|deities|divinities|god*|powers & compel*|forc*|constrain*|driven|coerc* & violence|force|compulsion|fury|strength", "abl.i"],
          ["illa corpora, quorum fumabant stridentes capilli,", "those & bodies & whose & smok*|steam*|reeking & hissing|crackl*|sizzling|whistling|squeaking & hair*", "impf", "Perseus prints \u2018ilia corpora\u2019; the standard text has illa corpora"],
          ["spiritum mutuantur humanum", "breath|spirit|life & borrow*|tak* on|receiv*|get|acquir*|com* by & human", "dep"],
        ]),
        S("and they feel and they hear and they walk, and they come where the smell of their own spoils was leading, and in place of that Boeotian youth they leap at the doors, eager for entry;", [
          ["et sentiunt et audiunt et ambulant,", "and & feel|perceiv*|sense|hav* feeling & hear & walk|go about|mov*|are walking", "pres"],
          ["et qua nidor suarum ducebat exuviarum veniunt", "and & where|by the way|along which|in the direction & smell|reek|smoke|stench|scent & their & lead*|guid*|drawing|took them & spoils|cast-offs|sloughs|remains|leavings & com*|arriv*|mak* their way", "pres"],
          ["et pro illo iuvene Boeotio aditum gestientes fores insiliunt;", "and & in place of|instead of|for & that & young man|youth|lad & boeotian & entry|entrance|admittance|a way in|access & eager|keen|long*|itch*|desir* & door* & leap*|spr*|rush*|hurl* themselves|fling* themselves", "pres"],
        ]),
      ]),

    P("ga-3-p46", 4, "Not a Murderer but a Skin-Killer", "Apuleius", "Metamorphoses 3.18", "c. AD 170", "f",
      "Photis finishes with the comparison he deserves. Ajax slaughtered live cattle thinking they were men; Lucius did far better, and killed three bags of air.",
      [
        S("when look, soaked with drink and deceived by the darkness of the unforeseeing night, boldly armed with your point drawn in the manner of a mad Ajax, not, like him, hostile to living flocks so that he tore apart whole herds, but far more bravely, you who killed three inflated goatskin bottles,", [
          ["cum ecce crapula madens", "when & look|see|behold|there & drink|drunkenness|wine|carousing|the night's drinking & soak*|drench*|dripping|reeling|sodden|swimming", "pres.p"],
          ["et improvidae noctis deceptus caligine,", "and & unforeseeing|improvident|heedless|unwary|incautious & night & deceiv*|tricked|fooled|misled|taken in & darkness|gloom|murk|blackness|fog", "pf.p"],
          ["audacter mucrone destricto in insani modum Aiacis armatus,", "bold*|daring*|rashly|courageous* & point|sword|blade & drawn|unsheath*|bared|out & mad|crazed|insane|raving|out of his mind & manner|fashion|way|style|like & ajax & arm*|equipp*|weapon in hand", "pf.p"],
          ["non ut ille vivis pecoribus infestus", "not & like|as & him|he|that man & living|live|alive & flock*|cattle|beasts|sheep|herds & hostile|dangerous|set against|bent on destroying|an enemy", "nom"],
          ["tota laniavit armenta,", "whole|entire|all & tore|mangl*|ripp*|butcher*|rent & herd*|cattle|droves", "pf"],
          ["sed longe fortius,", "but & far|much|a long way & more bravely|more valiantly|braver|more courageously|more gallantly", "cmp"],
          ["qui tres inflatos caprinos utres exanimasti", "who & three & inflat*|blown up|puffed|distend*|full of air & goat* & bottle*|skin*|wineskin*|bag* & kill*|slew|slain|did to death|destroy*|deprived of life", "pf"],
        ]),
        S("so that I might embrace you, your enemies laid low without a stain of blood, now not a murderer but a skin-killer.", [
          ["ut ego te prostratis hostibus sine macula sanguinis", "that & I & you & laid low|overthrown|struck down|flatten*|stretch* out & enem*|foe* & without & stain|spot|blot|mark|smear & blood", "pur"],
          ["non homicidam nunc sed utricidam amplecterer.", "not & murderer|killer|homicide|manslayer & now & but & skin-killer|bottle-killer|skin-slayer|wineskin-killer|slayer of skins & embrac*|hold*|clasp*|hug*|tak* in my arms", "pur"],
        ]),
      ]),

    /* ───────────────────────── chapter 19 ───────────────────────── */

    P("ga-3-p47", 4, "Three Bodies of Geryon", "Apuleius", "Metamorphoses 3.19", "c. AD 170", "f",
      "He takes the joke and runs with it. Three wineskins, so three for Geryon's three bodies or Cerberus's three heads, and his first glory counted against the twelve labours.",
      [
        S("And so Photis with her charming speech, while I in turn, having jested, said: Therefore now I myself too can count that first glory of valour of mine against the example of the twelvefold labour of Hercules,", [
          ["Et sic lepido sermone Fotis,", "and & so|thus|in this way & charming|witty|delightful|pretty|graceful|neat & speech|talk|words|way of talking|account & photis|fotis", "abl.m"],
          ["at invicem cavillatus ego", "while|but|and & in turn|for my part|in return|by way of reply & jest*|jok*|banter*|quipp*|mock* & I", "dep"],
          ["Igitur iam et ipse possum inquam", "therefore|so & now & too|also|even & myself & can|am able & said|say I|I say", "pres"],
          ["Mihi primam istam virtutis adoream", "mine|me|my & first & that & valour|courage|bravery|manliness|prowess & glory|honour|praise|distinction|renown", "acc"],
          ["ad exemplum duodeni laboris Herculei numerare,", "against|by|after|on the model of|compared with & example|pattern|model|standard|precedent & twelvefold|twelve & labour|task|toil|work & hercules|herculean & count|reckon|number|tally|put down", "inf"],
        ]),
        S("matching the same number of bottles destroyed either against the three-formed body of Geryon or against the threefold shape of Cerberus.", [
          ["vel trigemino corpori Geryonis", "either|or & three-formed|triple|threefold|three-bodied|triplicate & body & geryon", "dat"],
          ["vel triplici formae Cerberi,", "or & threefold|triple|three-headed|triplicate & shape|form|figure|appearance & cerberus", "dat"],
          ["totidem peremptos utres coaequando.", "the same number|as many|an equal number & destroy*|kill*|slain|done to death|finish* & bottle*|skin*|wineskin*|bag* & match*|equat*|set alongside|mak* equal|balanc*|compar*", "ger"],
        ]),
      ]),

    P("ga-3-p48", 4, "Show Me", "Apuleius", "Metamorphoses 3.19", "c. AD 170", "f",
      "The request on which the rest of the novel turns. He will forgive her everything if she lets him watch Pamphile work — and the word he uses of himself is the one Apuleius has been preparing since the first page: cupitor, a man who wants to know.",
      [
        S("But so that I may willingly remit from the heart every fault of yours, by which you entangled me in such great anguishes, grant what I demand with the highest prayers, and show me your mistress when she contrives something of this divine discipline, when she calls upon the gods, certainly when she is transformed, so that I may see:", [
          ["Sed ut ex animo tibi volens omne delictum,", "but & that & heart & you|yours|your & willing*|glad*|of my own accord|readily & every|all & fault|offence|wrong|transgression|misdeed", "pur"],
          ["quo me tantis angoribus implicasti, remittam,", "which & me & so great|such|so many & anguish*|torment*|distress*|agonies|pangs & entangl*|involv*|enmesh*|wrapp*|caught up & remit*|forgiv*|let go|pardon*|giv* up", "pur"],
          ["praesta quod summis votis expostulo", "grant|giv*|afford*|provid*|suppl* & what|that which & highest|greatest|utmost|most earnest|deepest & prayer*|vow*|wish*|entreaties & demand*|ask*|requir*|claim*|press* for", "imp"],
          ["et dominam tuam, cum aliquid huius divinae disciplinae molitur, ostende,", "and & mistress|lady & your & when & something|anything|some of & this & divine & discipline|art|craft|science & contriv*|work*|set* about|undertak*|plot* & show|let me see|display*|reveal*|point out", "imp"],
          ["cum deos invocat,", "when & god* & call* upon|invok*|summon*|appeal* to|pray* to", "pres"],
          ["certe cum reformatur, ut videam:", "certain*|at any rate|at least|above all|assuredly & when & transform*|chang*|reshap*|remad*|turns herself & that & see|look|behold", "pur"],
        ]),
        S("for I am an exceedingly ardent desirer of magic to be known face to face, although you yourself too do not seem to me raw in these matters or without experience of them.", [
          ["sum namque coram magiae noscendae ardentissimus cupitor,", "am & for|since|indeed & face to face|in person|before my eyes|at first hand|with my own eyes & magic|sorcery & known|learn*|understood|getting to know|acquainted & most ardent|exceedingly ardent|burning|passionate|most eager & desirer|craver|one who longs|wanter|seeker", "gdv"],
          ["quamquam mihi nec ipsa tu videare rerum rudis vel expers.", "although|though & me & nor|not & yourself & you & seem|appear*|look & matter*|things & raw|unskilled|inexperienced|ignorant|a novice & or & without experience|lacking|unacquainted|innocent|devoid", "iq"],
        ]),
      ]),

    /* ───────────────────────── chapter 20 ───────────────────────── */

    P("ga-3-p49", 4, "Enslaved and Willing", "Apuleius", "Metamorphoses 3.19", "c. AD 170", "f",
      "He ends his request by admitting what has happened to him. A man who always despised respectable women is now, by his own account, a chattel — and he no longer wants to go home.",
      [
        S("I know that and plainly feel it, since, always otherwise a despiser of matronly embraces, thus by these flashing eyes of yours and reddening little cheeks and shining hair and parted kisses and fragrant breasts you hold me bound over and made a chattel in a slavish manner, and willing:", [
          ["Scio istud et plane sentio,", "know & that|this|it & and & plain*|clear*|frankly|openly|fully & feel|perceiv*|am aware|sense|recognis*", "pres"],
          ["cum semper alioquin spretorem matronalium amplexuum,", "since|as|seeing that & always & otherwise|in other respects|for the rest|normally|usually & despiser|scorner|one who despises|one who scorns|contemner & matronly|of married women|respectable|of matrons|wifely & embrace*|arms|caresses", "acc"],
          ["sic tuis istis micantibus oculis", "thus|so|in this way|like this & yours|your & these & flashing|sparkling|glittering|gleaming|darting & eye*", "abl.i"],
          ["et rubentibus bucculis", "and & reddening|blushing|red|glowing|flushed & cheek*", "abl.i"],
          ["et renidentibus crinibus", "and & shining|gleaming|glossy|bright|glistening & hair|tresses|locks", "abl.i"],
          ["et hiantibus osculis", "and & parted|open|gaping|apart & kiss*|lips|mouth", "abl.i"],
          ["et fragrantibus papillis", "and & fragrant|scented|perfumed|sweet & breast*|bosom|nipple*", "abl.i"],
          ["in servilem modum addictum atque mancipatum teneas volentem:", "slavish|servile|of a slave|like a slave & manner|way|fashion|style & bound over|assign*|made over|adjudg*|consign* & and & made a chattel|enslav*|mad* property|sold|handed over & hold*|keep*|hav*|possess*|grip* & willing|willingly|glad", "iq"],
        ]),
        S("now at last I neither look for my household god nor make ready for the journey home, and I set nothing before this night.", [
          ["iam denique nec Larem requiro", "now & at last|finally|in short|indeed & neither|nor|not & household god|lar|hearth|home|household gods & look for|seek|miss|ask after|want", "pres"],
          ["nec domuitionem paro", "nor & journey home|going home|homecoming|return home|way home & mak* ready|prepar*|plan*|get ready|arrang*", "pres"],
          ["et nocte ista nihil antepono.", "and & night & this & nothing & set|prefer*|put|rank*|plac* & before", "pres"],
        ]),
      ]),

    P("ga-3-p50", 4, "She Will Risk It", "Apuleius", "Metamorphoses 3.20", "c. AD 170", "f",
      "She agrees, and puts the danger plainly: Pamphile does this work alone, and Photis will be the one at risk. Her one condition is the one she began with.",
      [
        S("How I should wish, she replied, to grant you, Lucius, what you desire; but on account of her envious ways she is accustomed to carry out secret things of this kind always hidden away in solitude and bereft of the presence of everyone.", [
          ["Quam vellem respondit illa,", "how & wish|would like|should love|should like & replied|answer*|said|respond* & she|that woman", "opt"],
          ["Praestare tibi, Luci, quod cupis,", "grant|giv*|afford*|provid*|suppl* & you & lucius & what|that which & desire|want|long for|wish for|crave", "inf"],
          ["sed propter invidos mores", "but & on account of|because of|owing to|thanks to & envious|jealous|grudging|spiteful|unfriendly & ways|character|habits|temper|disposition", "prep"],
          ["in solitudinem semper abstrusa", "solitude|loneliness|a lonely place|isolation|seclusion & always & hidden away|conceal*|shut away|withdraw*|buried|tucked away", "pf.p"],
          ["et omnium praesentia viduata", "and & everyone|all|everybody & presence|company|being there|attendance & bereft|depriv*|widow*|stripp*|empt*", "pf.p"],
          ["solet huiusmodi secreta perficere.", "accustom*|is in the habit|is wont|us* to|is apt & of this kind|such|this sort of|like this & secret*|mysteries|hidden things & carr* out|perform*|accomplish*|complet*|bring* off", "pres"],
        ]),
        S("But I shall set your request before my own danger, and I shall carry it out diligently, the right opportunities having been watched for; only, as I said at the outset, grant good faith and silence to so great a matter.", [
          ["Sed tuum postulatum praeponam periculo meo", "but & your & request|demand|petition|asking|wish & set|put|prefer*|rank*|plac* & before & danger|risk|peril|hazard & my", "fut"],
          ["idque observatis opportunis temporibus sedulo perficiam,", "and & it|that & watch*|look* out for|waiting for|observ*|pick* & right|suitable|favourable|fitting|convenient & time*|occasion*|moment*|opportunit* & diligent*|careful*|painstaking*|assiduous*|faithful* & carr*|perform*|accomplish*|complet*|bring* off", "fut"],
          ["modo, ut initio praefata sum,", "only|just|provided that & as & outset|beginning|the first|the start & said|premis*|stated|forewarn*", "dep"],
          ["rei tantae fidem silentiumque tribue.", "matter|thing|business|affair & so great|such|so grave & faith|honour|trust|fidelity & and & silence|keeping quiet|saying nothing & grant|giv*|accord*|bestow*|afford*", "imp"],
        ]),
      ]),

    P("ga-3-p51", 4, "Till Broad Day", "Apuleius", "Metamorphoses 3.20", "c. AD 170", "f",
      "The chapter closes the way several of them do, and the last clause is the one that matters structurally: they sleep late, which is why Lucius is still in the house when Pamphile goes up to the roof.",
      [
        S("As we were chattering in this way, mutual desire rouses both our spirits and our limbs at the same time: with all our little cloaks thrown off and at last at length uncovered and stripped, we revel in Venus,", [
          ["Sic nobis garrientibus", "so|thus|in this way|like this & us|we & chatter*|talk*|prattl*|gossip*|babbl*", "abs"],
          ["libido mutua et animos simul et membra suscitat:", "desire|lust|passion|appetite|longing & mutual|shared|on both sides|reciprocal & both|and & spirit*|mind*|heart* & at the same time|together|alike|at once & and & limb*|bodies|members & rous*|stir*|wak*|excit*|arous*", "pres"],
          ["omnibus abiectis amiculis", "all|every & thrown off|cast off|flung aside|discard*|shed & cloak*|wrap*|mantle*|garment*", "abs"],
          ["ac tandem denique intecti atque nudati", "and & at last|finally|in the end & at length|at last|finally|in short & uncover*|unclothed|bare|without covering|undressed & and & strip*|nak*|bared|undressed|laid bare", "pf.p"],
          ["bacchamur in Venerem,", "revel*|run riot|go wild|rave|celebrate like bacchants & venus|love|desire", "dep"],
        ]),
        S("when indeed Photis, out of her own generosity, offered me, already tired, a boyish little bonus, and now sleep, poured into our eyes languid with wakefulness, held us even into broad day.", [
          ["cum quidem mihi iam fatigato de propria liberalitate Fotis", "when & indeed|at any rate|certainly & me & already|by now|by then & tired|weary|worn out|exhausted|spent & own|personal & generosity|liberality|bounty|open-handedness|kindness & photis|fotis", "cum"],
          ["puerile obtulit corollarium,", "boyish|boy-like|of a boy & offer*|held out|present*|gav*|bestow* & extra|gratuity|bonus|something over|tip", "pf"],
          ["iamque luminibus nostris vigilia marcidis infusus sopor", "and & now|already & eye* & our & wakefulness|watching|staying awake|sleeplessness|vigil & languid|drooping|heavy|faint|weary & pour*|shed|suffus*|flowing & sleep|slumber|drowsiness", "nom"],
          ["etiam in altum diem nos attinuit.", "even & broad|high|late|full & day & us & held|kept|detain*|retain*", "pf"],
        ]),
      ]),


    /* ───────────────────────── chapter 21 ───────────────────────── */

    P("ga-3-p52", 4, "She Will Feather Herself", "Apuleius", "Metamorphoses 3.21", "c. AD 170", "f",
      "Photis comes running with the news Lucius has been waiting for. Apuleius coins a verb for it: Pamphile is going to feather herself.",
      [
        S("A few nights having been spent voluptuously in this fashion, on a certain day Photis, excited and quite agitated, runs up to me and reveals about her mistress that, because even then she was advancing nothing in her own love affair by the other arts,", [
          ["Ad hunc modum transactis voluptarie paucis noctibus,", "this|such & fashion|manner|way|style & spent|pass*|got through|gone by|complet* & voluptuous*|pleasurabl*|in pleasure|delightful*|wantonly & few|some & night*", "abs"],
          ["quadam die percita Fotis ac satis trepida", "a certain|some|one & day & excit*|stirr*|rous*|agitated|worked up & photis|fotis & and & quite|rather|fairly|pretty|sufficiently & agitated|flustered|alarmed|in a flutter|anxious", "nom"],
          ["me accurrit indicatque dominam suam,", "me & run*|ran|hurri*|rush* & and & reveal*|disclos*|tell*|inform*|report*|mak* known & mistress|lady & her", "pres"],
          ["quod nihil etiam tunc in suos amores ceteris artibus promoveret", "because|that & nothing & even|also & then|at that time & her & loves|love|courtship|suit & other|remaining|rest of the & art*|craft*|device*|skill* & advanc*|mak* progress|was getting on|achiev*|push* forward", "iq"],
        ]),
        S("on the next night she would feather herself into a bird and so fly down to the object of her desire; therefore I should prepare myself carefully for a watching-place of so great a thing.", [
          ["nocte proxima in avem sese plumaturam", "night & next|following|coming & bird & herself & feather*|fledg*", "inf"],
          ["atque ad suum cupitum sic devolaturam;", "and & her & object of her desire|desired one|the man she wants|her beloved|what she desires & so|thus|in this way|like this & fly*|flutter down|swoop*|wing* her way", "inf"],
          ["proin memet ad rei tantae speculam caute praepararem.", "therefore|so|accordingly|hence & myself & matter|thing|business|affair & so great|such|so grave & watching-place|watch|lookout|vantage point|observation & careful*|cautious*|warily|with care|guardedly & prepar*|mak* ready|get ready|put myself in readiness", "iq"],
        ]),
      ]),

    P("ga-3-p53", 4, "A Crack in the Door", "Apuleius", "Metamorphoses 3.21", "c. AD 170", "f",
      "She takes him up at the first watch, on a hushed and soundless footstep, and tells him to judge for himself through a crack in the doors. Everything after this he sees and does not understand.",
      [
        S("And now about the first watch of the night she herself leads me to that upper bedroom with a hushed and soundless footstep, and through a certain crack of the doors she tells me to observe what was done in this way.", [
          ["Iamque circa primam noctis vigiliam", "and & now & about|around|near & first & night & watch|vigil", "acc.t"],
          ["ad illud superius cubiculum suspenso et insono vestigio", "that & upper|upstairs|higher|above & bedroom|chamber|room|bedchamber & hushed|held in|suspended|checked|stealthy & and & soundless|noiseless|silent|without a sound|quiet & footstep|step|tread|foot", "abl.m"],
          ["me perducit ipsa,", "me & lead*|took|bring*|brought|conduct*|guid* & herself", "pres"],
          ["perque rimam ostiorum quampiam", "and & crack|chink|slit|gap|crevice & door* & a certain|some|one", "prep"],
          ["iubet arbitrari quae sic gesta sunt.", "tell*|order*|bid*|command*|direct* & observ*|judg*|witness*|watch*|see for myself & what|which & so|thus|in this way|like this & don*|happen*|took place|perform*|carried out", "pf"],
        ]),
        S("Now first Pamphile undresses herself of all her garments and, a certain little chest having been opened, she brings out from it a good many small boxes, and the lid of one of these having been removed and ointment having been poured out from the same place and rubbed in for a long time with her little palms, she smears herself all over from the bottoms of her nails right up to the tops of her hairs,", [
          ["Iam primum omnibus laciniis se devestit Pamphile", "now & first & all|every & garment*|wrap*|cloth* & herself & undress*|strip*|took off|divest*|disrob* & pamphile", "pres"],
          ["et arcula quadam reclusa", "and & chest|casket|box|coffer & a certain|some|one & open*|unlock*|unfasten*|undone", "abs"],
          ["pyxides plusculas inde depromit,", "box*|jar*|pot*|canister* & a good many|quite a few|several|rather a lot|a number of & from it|from there|thence|out of it & bring*|brought|took|produc*|draw*", "pres"],
          ["de quis unius operculo remoto", "one & lid|cover|top|cap & remov*|lift*|put aside|off", "abs"],
          ["atque indidem egesta unguedine", "and & from the same|from it|out of it|thence & pour*|taken out|scoop*|brought out|drawn & ointment|salve|unguent|grease|oil", "abs"],
          ["diuque palmulis suis affricta", "and & long|at length & palm*|hand* & her & rubb*|work* in|chaf*|smear*", "abs"],
          ["ab imis unguibus sese totam adusque summos capillos perlinit,", "bottom*|lowest|base|tips & nail* & herself & all over|whole|entire*|completely & up to|as far as|all the way to & top*|highest|crown & hair* & smear*|anoint*|coat*|daub*|cover*", "pres"],
        ]),
      ]),

    P("ga-3-p54", 4, "Pamphile Becomes an Owl", "Apuleius", "Metamorphoses 3.21", "c. AD 170", "f",
      "Six clauses, each naming one part of the change, and then the shortest sentence in the chapter: fit bubo Pamphile. Apuleius spends four words on the thing the whole book has been heading for.",
      [
        S("and having talked much in secret with the lamp she shakes her limbs with a trembling jolt: and as these gently undulate, soft little feathers shoot out, strong little wings grow, her nose is hardened and curved, her nails are forced into hooks. Pamphile becomes an owl.", [
          ["multumque cum lucerna secreto collocuta", "and & much|a great deal|at length|a long time & lamp|light & secret*|privately|quietly|apart & talk*|spok*|conferr*|convers*|held speech", "dep"],
          ["membra tremulo succussu quatit:", "limb*|body|members & trembling|quivering|shivering|shaking|tremulous & jolt|shake|shudder|jerk|toss & shak*|shook|toss*|jolt*|jerk*", "pres"],
          ["quis leniter fluctuantibus", "these|which|them|they & gentl*|lightly|softly|smoothly|slowly & undulat*|wav*|rippl*|heav*|billow*", "abs"],
          ["promicant molles plumulae", "shoot out|spring*|sprout*|dart out|push out|com* out & soft & feather*|down|plumage", "pres"],
          ["crescunt et fortes pinnulae,", "grow* & and & strong & wing*|pinion*|quills", "pres"],
          ["duratur nasus incurvus", "harden*|stiffen*|set*|grow* hard & nose|beak|snout & curv*|bent|crooked|hooked|bowed", "pres"],
          ["coguntur ungues adunci,", "forc*|driven|compell*|press*|brought together & nail*|claw*|talon* & hook*|crooked|bent|curved|barbed", "pres"],
          ["fit bubo Pamphile.", "becom*|is made|turns into|is turned into & owl & pamphile", "pres"],
        ]),
        S("A plaintive screech having thus been given out, now, trying herself out, she rebounds little by little from the ground, soon, lifted on high, she flies out of doors with all her wings.", [
          ["Sic edito stridore querulo,", "so|thus|in this way|like this & giv* out|utter*|let out|rais*|produc*|emitt* & screech|shriek|cry|squeal|harsh note & plaintive|querulous|complaining|mournful|wailing", "abs"],
          ["iam sui periclitabunda paulatim terra resultat,", "now & herself & try*|testing|making trial|proving|putting to the test & little by little|gradual*|by degrees|bit by bit|slowly & ground|earth & rebound*|spring*|bounc*|leap* up|rise*", "pres"],
          ["mox in altum sublimata forinsecus totis alis evolat.", "soon|presently|shortly|then & aloft|upward*|into the air|high & lift*|rais*|borne up|carried aloft|elevat* & outside|out|abroad|away & all & wing* & fl*|wing*|soar*|wheel*|went out", "pres"],
        ]),
      ]),

    /* ───────────────────────── chapter 22 ───────────────────────── */

    P("ga-3-p55", 4, "Awake and Dreaming", "Apuleius", "Metamorphoses 3.22", "c. AD 170", "f",
      "The contrast he draws between them is exact and ominous: she changed shape willingly, by her own art; he, under no spell at all, was changed by nothing but the sight of it.",
      [
        S("And she indeed is transformed willingly by her own magic arts, but I, enchanted by no song, fixed fast only by the stupor of the deed present before me, seemed to be anything else rather than Lucius; so driven out of my mind, thunderstruck into madness, I was dreaming while awake;", [
          ["Et illa quidem magicis suis artibus volens reformatur,", "and & she & indeed|certainly|for her part|at any rate & magic*|sorcer* & her & art* & willing*|of her own will|deliberate*|by choice|gladly & transform*|chang*|reshap*|remad*|turns herself", "pres"],
          ["at ego, nullo decantatus carmine,", "but & I & no & enchant*|charm*|bewitch*|sung over|put under a spell & song|spell|charm|incantation|chant", "pf.p"],
          ["praesentia tantum facti stupore defixus", "present|before me|at hand|immediate|in front of me & only|alone|merely|just & deed|act|thing|business|happening & stupor|astonishment|daze|amazement|numbness & fix*|rooted|transfix*|nail*|held fast", "pf.p"],
          ["quidvis aliud magis videbar esse quam Lucius,", "anything|whatever|any thing & else|other & more|rather & seem*|appear*|look* & be & than & lucius", "impf"],
          ["sic exterminatus animi,", "so|thus|in this way|like this & driven out|banish*|put out|flung out|beside myself & mind|wits|senses|reason|heart", "pf.p"],
          ["attonitus in amentiam vigilans somniabar;", "thunderstruck|stunn*|dazed|astound*|struck & madness|insanity|senselessness|frenzy|distraction & awake|waking & dream*", "impf"],
        ]),
        S("indeed, my little pupils having been rubbed for so long, I was asking to know whether I was awake.", [
          ["defrictis adeo diu pupulis", "rubb*|chaf*|scrubb*|wip*|work* & so|to such an extent|very|that & long|at length & pupil*|eye*", "abs"],
          ["an vigilarem scire quaerebam.", "whether|if & awake|waking & know|find out|learn|make sure & ask*|seek*|try*|want*", "impf"],
        ]),
      ]),

    P("ga-3-p56", 4, "Give Me Some of the Same", "Apuleius", "Metamorphoses 3.22", "c. AD 170", "f",
      "He comes to himself, takes her hand, holds it to his eyes, and asks. The request is wrapped in every endearment he can reach for — my little honey, your chattel — and what it amounts to is: give me the jar.",
      [
        S("Then at last, having returned to a sense of things present, her hand having been seized and brought to my eyes, I say: Allow me, I beg you, while the occasion dictates, to enjoy a great and singular fruit of your affection,", [
          ["Tandem denique reversus ad sensum praesentium,", "then|at last|finally|in the end & at last|finally|at length|in short & return*|com* back|got back|recover*|restor* & sense|feeling|awareness|understanding|grasp & present|what was before me|immediate", "pf.p"],
          ["arrepta manu Fotidis", "seiz*|grabb*|caught|snatch*|taken & hand & her|photis|fotis", "abs"],
          ["et admota meis luminibus,", "and & brought|mov*|held|put|rais*|appli* & my & eye*|lights", "abs"],
          ["Patere, oro te, inquam", "allow|let|permit|suffer & beg|implor*|entreat*|pray|ask & you & I say|said I|say I|I said", "imp"],
          ["Dum dictat occasio,", "while|as long as|so long as & dictat*|allow*|offer*|bids|prompt*|gives the word & occasion|opportunity|moment|chance|the time", "pres"],
          ["magno et singulari me affectionis tuae fructu perfrui", "great & and & singular|unique|exceptional|extraordinary|special & me & affection|love|fondness|feeling|regard & your & fruit|enjoyment|reward|profit|benefit & enjoy|hav* the full enjoyment|tak* pleasure|delight|revel", "inf"],
        ]),
        S("and share out to us a little ointment from the same place, by these breasts of yours, my little honey, and so pledge your chattel to yourself for ever by an unrepayable kindness, and now bring it about that I stand by you, your Venus, as a winged Cupid.", [
          ["et impertire nobis unctulum indidem,", "and & share|shar* out|impart*|giv*|bestow*|deal out & us & ointment|salve|a little unguent|a dab of grease|a drop of oil & from the same|from it|out of it|thence", "imp"],
          ["per istas tuas papillas, mea mellitula,", "by & these & your|yours & breast*|bosom|nipple* & my & honey|sweetheart|little honeycomb", "voc"],
          ["tuumque mancipium irremunerabili beneficio sic tibi perpetuo pignera,", "and & your & chattel|slave|property|bondman|possession & unrepayable|beyond repayment|that can never be repaid|past requiting|unrecompensable & kindness|favour|service|benefit|good turn & so|thus|in this way|like this & you|yourself & for ever|perpetual*|always|everlasting*|permanent* & pledg*|bind*|mortgag*|mak* over|secur*", "imp"],
          ["ac iam perfice ut meae Veneri Cupido pinnatus assistam tibi.", "and & now & bring it about|mak* it so|see to it|arrang*|contriv* & that & my & venus & cupid & winged|feather*|with wings & stand|attend*|wait*|be at hand & you|at your side", "pur"],
        ]),
      ]),

    P("ga-3-p57", 4, "You Are Playing the Fox", "Apuleius", "Metamorphoses 3.22", "c. AD 170", "f",
      "Her refusal is the best speech she gets. He wants wings; she points out that a man with wings is a man she will never find again, and that she can barely keep hold of him without them.",
      [
        S("Do you say so? she says. You play the fox, lover, and compel me of my own accord to strike an adze against my own legs?", [
          ["Ain? inquit", "do you say so|do you mean it|really|is that so|you don't say & she says|says she|she said", "quest"],
          ["Vulpinaris amasio,", "play* the fox|foxing|are foxy|act* the fox|are being sly & lover|sweetheart|my love|darling|paramour", "pres"],
          ["meque sponte asceam cruribus meis illidere compellis?", "and & me & of my own accord|willing*|voluntar*|freely|myself & adze|axe|hatchet|mattock|tool & leg* & my & strik*|dash*|smash*|bring down|knock & compel*|forc*|driv*|mak*|oblig*", "pres"],
        ]),
        S("Unarmed as you are, I scarcely keep you safe from the Thessalian she-wolves; where shall I seek him once he is made a winged thing, when shall I see him?", [
          ["Sic inermem vix a lupulis conservo Thessalis;", "so|thus|as it is|as you are & unarm*|defenceless|without weapons|weaponless|with no defence & scarce*|hardly|barely|only just|with difficulty & wol* & keep*|preserv*|protect*|guard*|sav* & thessalian|of thessaly", "pres"],
          ["hunc alitem factum ubi quaeram,", "this|him & winged creature|bird|winged thing|fowl & made|becom*|turn*|once he is|transform* & where & look for|seek|search|hunt|find", "iq"],
          ["videbo quando?", "see|set eyes on|catch sight of|lay eyes on & when|at what time|how soon", "quest"],
        ]),
      ]),


    /* ───────────────────────── chapter 23 ───────────────────────── */

    P("ga-3-p58", 4, "Not One Other Woman", "Apuleius", "Metamorphoses 3.23", "c. AD 170", "f",
      "His answer to her fear. Even as Jupiter's own eagle he would come back to his little nest, and he swears it by the knot of her hair.",
      [
        S("But may the heaven-dwellers drive that crime away from me, I say, that I, although passable through the whole sky by the lofty flights of the eagle itself and the sure messenger or glad armour-bearer of highest Jupiter, should nevertheless not fly down again and again to my little nest after that dignity of wings!", [
          ["At mihi scelus istud depellant caelites, inquam", "but & me & crime|wickedness|sin|offence|guilt & that & driv*|push*|banish*|ward*|keep* & heaven-dweller*|the heavens|heavenly ones|gods above|dwellers in heaven & I say|said I|say I|I said", "opt"],
          ["Ut ego quamvis ipsius aquilae sublimis volatibus", "that & I & although|though|however much|granted & itself|its own|the eagle's own & eagle & lofty|high|soaring|exalted & flight*|wing*|soaring*", "abl.i"],
          ["toto caelo pervius", "whole|entire|all & sky|heaven* & passable|able to pass|with a way through|free to range|at liberty", "nom"],
          ["et supremi Iovis certus nuntius vel laetus armiger,", "and & highest|supreme|most high|greatest & jupiter|jove & sure|trusty|certain|reliable|faithful & messenger|herald|courier & or & glad|happy|joyful|cheerful|proud & armour-bearer|squire|weapon-carrier|bearer of arms|shield-bearer", "nom"],
          ["tamen non ad meum nidulum post illam pinnarum dignitatem subinde devolem!", "nevertheless|yet|still|all the same|for all that & not & my & nest & after & that & wing*|feather*|pinion* & dignity|honour|distinction|rank|glory & again and again|repeated*|from time to time|every so often|continual* & fl*|swoop*|wing*|com* down", "pur"],
        ]),
        S("I swear by that sweet little knot of your hair, with which you have bound my spirit, that I prefer no other woman to my Photis.", [
          ["Adiuro per dulcem istum capilli tui nodulum,", "swear|adjur*|tak* oath|call to witness & by & sweet & that & hair & your & knot|coil|twist|braid", "pres"],
          ["quo meum vinxisti spiritum,", "which & my & bound|tied|fetter*|chain*|fasten* & spirit|soul|breath|heart|life", "pf"],
          ["me nullam aliam meae Fotidi malle.", "me|I & no & other|another & my & photis|fotis & prefer|lik* better|would rather hav*|rank* higher|set above", "inf"],
        ]),
      ]),

    P("ga-3-p59", 4, "An Owl for a Lover", "Apuleius", "Metamorphoses 3.23", "c. AD 170", "f",
      "Then the practical objections, and they are very good ones. No house will have him; and nailed-up owls are a thing he has seen on doors.",
      [
        S("Then this too occurs to my thoughts, that once I have put on such a bird, having been anointed, all houses must avoid me far off: for what a handsome and how merry a lover the matrons will enjoy in an owl!", [
          ["Tunc etiam istud meis cogitationibus occurrit,", "then|next|at that & too|also|as well & this & my & thought*|mind|reflections|musings & occur*|com*|strike*|present* itself|crosses", "pres"],
          ["cum semel avem talem perunctus induero,", "once|when|as soon as & once|a single time & bird & such|of that kind|like that|that sort of & anoint*|smear*|greas*|rubb*|oil* & put on|don*|clothe*|assum*|tak* on", "futpf"],
          ["domus omnes procul me vitare debere:", "house*|home* & all|every & far off|at a distance|from afar|well away & me & avoid*|shun*|keep clear|steer clear|hav* nothing to do & must|ought|hav* to|be bound|need", "inf"],
          ["quam pulchro enim quamque festivo matronae perfruentur amatore bubone!", "what|how & handsome|beautiful|fine|good-looking|comely & for|indeed & how|what & merry|jolly|festive|gay|delightful & matron*|married women|respectable women|ladies|wives & enjoy|hav* the enjoyment|tak* pleasure|delight|revel & lover|sweetheart|paramour|admirer & owl", "fut"],
        ]),
        S("What of the fact that we see those birds of the night, when they have got inside somebody's household, anxiously caught and nailed to the doors, so that, because they threaten the family with destruction by their ill-omened flights, they may pay for it with their own torments?", [
          ["Quid, quod istas nocturnas aves,", "what & that|the fact & those & night|nocturnal & bird*|fowl*", "quest"],
          ["cum penetraverint Larem quempiam,", "when|once|after & got inside|penetrat*|enter*|mad* their way in|broke into & household|home|house|hearth & somebody*|some|a certain|anyone*", "cum"],
          ["sollicite prehensas foribus videmus affigi", "anxious*|carefully|eagerly|with concern|nervously & caught|seiz*|taken|grabb*|captur* & door* & see|observ*|behold|watch & nail*|fasten*|fix*|pinn*|attach*", "inf"],
          ["ut, quod infaustis volatibus familiae minantur exitium,", "that & because|since|in that & ill-omened|unlucky|ill-starred|inauspicious|of ill omen & flight*|flying|wing* & famil*|household|house & threaten*|menac*|portend*|bode|promis* & destruction|ruin|death|doom|downfall", "pur"],
          ["suis luant cruciatibus?", "their & pay|atone|expiat*|mak* amends & torment*|torture*|suffering*|agonies|pains", "pur"],
        ]),
      ]),

    P("ga-3-p60", 4, "Dill and Bay Leaves", "Apuleius", "Metamorphoses 3.23", "c. AD 170", "f",
      "The question he almost forgot to ask, and the answer that will matter more than anything else in the novel: how to change back. A little dill, some bay leaves, spring dew. He does not write it down.",
      [
        S("But, what I almost passed over asking, by what word or deed shall I come back again to my own Lucius, those little wings having been put off? Be of good cheer as far as concerns care for this matter, she says. For my mistress has shown me each of the things which can reshape such figures back again into the faces of men:", [
          ["Sed, quod sciscitari paene praeterivi,", "but & what|which & ask*|inquir*|question*|find out|enquir* & almost|nearly|all but & pass* over|omitt*|left out|skipp*|went past", "pf"],
          ["quo dicto factove rursum exutis pinnulis illis ad meum redibo Lucium?", "what|which & word|saying|spoken|utterance & deed|done|act|action & again|back|once more|anew & put off|strip*|shed|cast off|taken off & wing*|pinion*|feather* & those & my & com* back|return*|get back|go back|be restor* & lucius", "quest"],
          ["Bono animo es quod ad huius rei curam pertinet ait", "good & cheer|heart|spirit|courage|mind & be|you are & as far as|so far as|as regards & this & matter|thing|business|affair & care|concern|anxiety|attention|worry & concern*|pertain*|relat*|belong*|has to do & she says|says she|she said", "imp", "Perseus carries stray quotation marks in this line"],
          ["Nam mihi domina singula monstravit,", "for & me & mistress|lady & each|every one|one by one|all the details & show*|point* out|demonstrat*|reveal*|taught", "pf"],
          ["quae possunt rursus in facies hominum tales figuras reformare:", "which & can|are able & again|back|once more|anew & face*|features|shape*|appearance* & men|human beings|people & such & figure*|shapes|forms|bodies & reshap*|transform*|chang*|restor*|turn back", "rel"],
        ]),
        S("and do not think that deed was done out of any goodwill, but so that I might be able to help her with a healing remedy when she returned. See, finally, with what small and how trifling little herbs so great a thing is managed: a moderate amount of dill with bay leaves put into spring dew is given as a bath and a drink.", [
          ["nec istud factum putes ulla benivolentia,", "nor|not & that & deed|act|thing|action & think|suppos*|believ*|imagin*|reckon* & any & goodwill|kindness|benevolence|good feeling|kindliness", "opt", "Perseus prints \u2018neci istud\u2019; the standard text has nec istud"],
          ["sed ut ei redeunti medela salubri possem subsistere.", "but & that & her & return*|coming back|when she came back & remedy|cure|healing|medicine|treatment & healing|health-giving|wholesome|salutary|restorative & be able|could|might & help|assist*|support*|stand by|com* to her aid", "pur"],
          ["Specta denique quam parvis quamque futilibus tanta res procuretur herbulis:", "see|look|observ*|consider*|note & finally|indeed|in short|after all|just & what|how & small|little|tiny|slight & how|what & trifling|worthless|paltry|insignificant|of no account & so great|such|so grave & thing|matter|business|affair & manag*|procur*|brought about|accomplish*|effect* & herb*|plant*|greens", "iq"],
          ["anethi modicum cum lauri foliis immissum rore fontano datur lavacrum et poculum.", "dill|anise & moderate amount|a little|a modest quantity|some|a small measure & with & bay|laurel & leaf*|leaves & put into|dropp*|plung*|immers*|added & dew|moisture|water & spring|fountain|well & giv*|administer*|offer*|serv* & bath|washing|wash & and & drink|draught|cup|potion", "pres"],
        ]),
      ]),

    /* ───────────────────────── chapter 24 ───────────────────────── */

    P("ga-3-p61", 4, "He Kisses the Box", "Apuleius", "Metamorphoses 3.24", "c. AD 170", "f",
      "She fetches the jar, and he embraces and kisses it and prays over it before he opens it. The reader already knows what Photis is too flustered to check.",
      [
        S("Asserting these things again and again, she creeps into the bedroom with the greatest agitation and brings out the small box from the chest;", [
          ["Haec identidem asseverans", "this|these & again and again|repeated*|over and over|time and again|continual* & assert*|declar*|maintain*|insist*|affirm*", "pres.p"],
          ["summa cum trepidatione irrepit cubiculum", "greatest|utmost|extreme|the height of|highest & agitation|trepidation|alarm|flutter|nervousness & creep*|crept|steal*|slipp*|sneak* & bedroom|chamber|room|bedchamber", "pres"],
          ["et pyxidem depromit arcula;", "and & box|jar|pot|canister & bring*|brought|took|produc*|draw* & chest|casket|coffer|box", "pres"],
        ]),
        S("and I, having first embraced and kissed it all over, and having prayed that it might favour me with prosperous flights, all my garments having been thrown off in haste, I plunged my hands in greedily and, a good deal of ointment having been drawn out, rubbed over the limbs of my body.", [
          ["quam ego amplexus ac deosculatus prius,", "which|it & I & embrac*|clasp*|hugg*|held|took in my arms & and & kiss* & first|beforehand|before", "dep"],
          ["utque mihi prosperis faveret volatibus deprecatus,", "and & that & me & prosperous|favourable|lucky|successful|happy & favour*|be kind|smil*|bless*|look kindly & flight*|flying|wing* & pray*|entreat*|implor*|beseech*|begg*", "dep"],
          ["abiectis propere laciniis totis,", "thrown off|cast off|flung aside|discard*|shed & haste|hastily|quickly|hurried*|in a hurry & garment*|wrap*|cloth* & all|entire*", "abs"],
          ["avide manus immersi", "greedi*|eager*|avid*|hungri*|with greed & hand* & plung*|dipp*|thrust*|immers*|sank", "pf"],
          ["et haurito plusculo uncto", "and & drawn|taken|scoop*|drained|dipp* out & a good deal|quite a lot|a fair amount|rather a lot|a good quantity & ointment|unguent|salve|grease|oil", "abs"],
          ["corporis mei membra perfricui.", "body & my & limb*|members|parts & rubb*|chaf*|smear*|work*", "pf"],
        ]),
      ]),

    P("ga-3-p62", 4, "Bristles Instead of Feathers", "Apuleius", "Metamorphoses 3.24", "c. AD 170", "f",
      "He balances his arms for the first downbeat. Every clause after that is one part of the wrong animal arriving: hairs thickening into bristles, skin into hide, fingers forced into single hooves, and a large tail.",
      [
        S("And now, with my arms balanced in alternating efforts, I was longing to turn into a bird like hers:", [
          ["Iamque alternis conatibus libratis brachiis", "and & now & alternating|alternate|by turns|one then the other & effort*|attempt*|strain*|exertion*|tries & balanc*|pois*|swung|weigh*|held level & arm*", "abs"],
          ["in avem similem gestiebam:", "bird & like|similar|the same|such as hers & long*|eager*|yearn*|itch*", "impf"],
        ]),
        S("no little feathers at all, nor little wings anywhere, but plainly my hairs thicken into bristles, and my tender skin hardens into hide, and at the ends of my palms, their number lost, all my fingers are forced into single hooves, and from the end of my spine a large tail comes forth:", [
          ["nec ullae plumulae nec usquam pinnulae,", "no|not & any|at all & feather*|down|plumage & nor|and no & anywhere|any & wing*|pinion*|quill*", "nom"],
          ["sed plane pili mei crassantur in saetas,", "but & plain*|clear*|simply|downright|frankly & hair* & my & thicken*|grow* thick|coarsen*|stiffen*|get thicker & bristle*|coarse hairs", "pres"],
          ["sed, cutis tenella duratur in corium", "but|and & skin & tender|soft|delicate|fine|thin & harden*|toughen*|stiffen*|turn* hard & hide|leather|tough skin|thick skin", "pres"],
          ["et in extimis palmulis perdito numero", "and & end*|outermost|tips|extremities & palm*|hand* & lost|gone|done away|destroy*|forfeit* & number|count|reckoning|tally", "abs"],
          ["toti digiti coguntur in singulas ungulas", "all|every & finger*|digit* & forc*|driven|compell*|press*|brought together & single|one|individual|each & hoof*|hooves|nails|claws", "pres"],
          ["et de spinae meae termino grandis cauda procedit:", "and & spine|backbone|back & my & end|extremity|tip|termination|base & large|great|big|long|huge & tail & com* forth|proceed*|grow*|emerg*|spr*", "pres"],
        ]),
      ]),

    P("ga-3-p63", 4, "The Only Consolation", "Apuleius", "Metamorphoses 3.24", "c. AD 170", "f",
      "The face, the mouth, the nostrils, the lips, the ears. Then the single clause in which Apuleius undercuts the whole horror with a joke, and which is the reason the book was notorious for seventeen centuries.",
      [
        S("now a huge face and a long mouth and gaping nostrils and pendulous lips, and so too my ears bristle up with immoderate increases;", [
          ["iam facies enormis et os prolixum", "now & face|features|countenance & huge|enormous|monstrous|vast|outsize & and & mouth|muzzle|jaws & long|lengthen*|extended|drawn out|stretch*", "nom"],
          ["et nares hiantes et labiae pendulae,", "and & nostril*|nose & gaping|wide|open|flaring|yawning & and & lip* & pendulous|hanging|drooping|dangling|loose", "nom"],
          ["sic et aures immodicis horripilant auctibus;", "so|thus|in this way|likewise & too|also|as well & ear* & immoderate|excessive|unmeasured|outrageous|extravagant & bristl*|stand* up|grow* shaggy|rough*|get hairy & increase*|growth*|additions|enlargement*", "pres"],
        ]),
        S("and I see no consolation at all for my wretched reformation except that, though I was now unable to hold Photis, my nature was growing.", [
          ["nec ullum miserae reformationis video solacium", "nor|no & any|at all & wretched|miserable|pitiable|sorry|unhappy & reformation|transformation|reshaping|change|remaking & see|find|perceiv* & consolation|comfort|solace|relief|compensation", "pres"],
          ["nisi quod mihi iam nequeunti tenere Fotidem", "except|but|save & that & me|I & now|already & unable|not able|could not|incapable|powerless & hold|embrac*|keep|grasp & photis|fotis", "pres.p"],
          ["natura crescebat.", "nature|natural endowment|anatomy & grow*|increas*|enlarg*|swell*", "impf"],
        ]),
      ]),

    /* ───────────────────────── chapter 25 ───────────────────────── */

    P("ga-3-p64", 4, "Not a Bird but an Ass", "Apuleius", "Metamorphoses 3.25", "c. AD 170", "f",
      "He looks himself over and reaches the sentence the whole novel is named for.",
      [
        S("And while in helplessness of safety I consider everything belonging to my body, I see myself not a bird but an ass,", [
          ["Ac dum salutis inopia cuncta corporis mei considero,", "and & while|as & safety|rescue|salvation|remedy|help & helplessness|lack|want|destitution|absence & everything|all|every part & body & my & consider*|examin*|survey*|look over|tak* stock", "pres", "Perseus prints \u2018considera\u2019; the sense needs the first person considero"],
          ["non avem me sed asinum video,", "not & bird & me|myself & but & ass|donkey|mule & see|find|perceiv*|behold", "pres"],
        ]),
        S("and, complaining about Photis' deed but now deprived of human gesture and of voice at the same time, doing the only thing I could, with my lowest lip cast down, yet looking at her sideways with moist eyes, I was silently remonstrating with her.", [
          ["querens de facto Fotidis,", "complain*|grumbl*|protest*|lament*|objecting & deed|act|doing|action|what she had done & photis|fotis", "pres.p"],
          ["sed iam humano gestu simul et voce privatus,", "but & now|already & human & gesture|movement|bearing|action|expression & at the same time|alike|both|at once|together & and & voice|speech|utterance & depriv*|robb*|stripp*|bereft|lacking", "pf.p"],
          ["quod solum poteram,", "thing|which|what & only|alone|sole & could|was able", "impf"],
          ["postrema deiecta labia", "lowest|bottom|hindmost|last|under & cast down|droop*|let fall|hanging|dropp* & lip*", "abs"],
          ["humidis tamen oculis obliquum respiciens ad illam", "moist|wet|damp|brimming|swimming & yet|nevertheless|still|all the same & eye* & sideways|askance|sidelong|obliquely|out of the corner & look*|glanc*|turning my eyes|gazing|regarding & her", "pres.p"],
          ["tacitus expostulabam.", "silent*|quiet*|without a word|mutely|wordlessly & remonstrat*|protest*|complain*|expostulat*|reproach*", "impf"],
        ]),
      ]),

    P("ga-3-p65", 4, "I Am Killed", "Apuleius", "Metamorphoses 3.25", "c. AD 170", "f",
      "She sees what she has done and strikes her own face. Her explanation is two nouns and a resemblance: she was flustered, she was in a hurry, and the jars looked alike.",
      [
        S("As soon as she first looked at me like that, she struck her own face with hostile hands, and cried out: I am killed, wretched woman:", [
          ["Quae ubi primum me talem aspexit,", "who|she & as soon as|the moment|once|when & first & me & like that|such|in that state|that way|so & look*|saw|set eyes|caught sight|gaz*", "pf"],
          ["percussit faciem suam manibus infestis,", "struck|beat|smote|hit|dash* & face & her & hand* & hostile|savage|violent|angry|fierce", "pf"],
          ["et Occisa sum misera clamavit:", "and & kill*|slain|done for|undone|destroy* & am & wretched|miserable|poor|unhappy|unlucky & cri*|shout*|exclaim*|call*|scream*", "pf"],
        ]),
        S("my agitation and my haste at once deceived me, and the likeness of the boxes misled me.", [
          ["Me trepidatio simul et festinatio fefellit", "me & agitation|trepidation|alarm|flurry|nervousness & at the same time|at once|alike|both|together & and & haste|hurry|hastiness|speed|rush & deceiv*|tricked|fooled|misled|betray*", "pf"],
          ["et pyxidum similitudo decepit.", "and & box*|jar*|pot*|canister* & likeness|similarity|resemblance|sameness|being alike & misl*|deceiv*|tricked|fooled|taken in", "pf"],
        ]),
      ]),

    P("ga-3-p66", 4, "Roses in the Morning", "Apuleius", "Metamorphoses 3.25", "c. AD 170", "f",
      "The cure, and the hinge of the novel: roses, only bitten off \u2014 but there are none in the house tonight, and the remedy will be hurried at first light. There will be bandits before first light.",
      [
        S("But it is well, because an easier remedy for this reformation is at hand; for by roses only, bitten off, you will come out of the ass and at once you will return by right of homecoming into my Lucius.", [
          ["Sed bene, quod facilior reformationis huius medela suppeditat;", "but & well|a good thing|fortunate|lucky & because|that & easier|more easily|simpler|readier & reformation|transformation|change|reshaping|remaking & this & remedy|cure|healing|medicine|treatment & at hand|is available|is to be had|offer*|suppl*", "pres"],
          ["nam rosis tantum demorsitatis", "for & rose* & only|alone|merely|just|nothing but & bitten|chew*|nibbl*|gnaw*", "abs"],
          ["exibis asinum", "com* out|go out|get out|leav*|emerg* & ass|donkey|mule", "fut"],
          ["statimque in meum Lucium postliminio redibis.", "and & at once|immediately|straightaway|instantly|forthwith & my & lucius & right of return|homecoming|return from exile|restoration & return*|com* back|be restor*|go back|get back", "fut"],
        ]),
        S("And would that I had got ready some garlands for us in the evening as usual, so that you should not suffer such a delay even of a single night: but at the first dawning the remedy will be hurried for you.", [
          ["Atque utinam vesperi de more nobis parassem corollas aliquas,", "and & would that|if only|I wish|may it be|O that & evening|last night & as usual|according to custom|as is our way|in the usual way|by habit & us & got ready|prepar*|mad*|put together|arrang* & garland*|wreath*|chaplet*|little crowns & some|a few|any", "opt"],
          ["ne moram talem patereris vel noctis unius:", "that & not & delay|waiting|hold-up|postponement|pause & such|of that kind|like that|this sort of & suffer*|endur*|undergo|put up with|bear & even|or|at any rate & night & one|a single", "fear"],
          ["sed primo diluculo remedium festinabitur tibi.", "but & first & dawn*|daybreak|first light|break of day|early light & remedy|cure|medicine|treatment|help & hurri*|hasten*|rush*|brought quickly & you", "fut"],
        ]),
      ]),


    /* ───────────────────────── chapter 26 ───────────────────────── */

    P("ga-3-p67", 4, "A Human Sense", "Apuleius", "Metamorphoses 3.26", "c. AD 170", "f",
      "The clause the rest of the novel depends on: he is a complete ass, and he keeps a human mind inside it. Then he considers kicking Photis to death, and talks himself out of it for the one reason that counts.",
      [
        S("So she was grieving, but I, although a finished ass and a beast of burden in place of Lucius, nevertheless retained a human sense.", [
          ["Sic illa maerebat,", "so|thus|in this way|like this & she|that woman & griev*|mourn*|lament*|sorrow*", "impf"],
          ["ego vero quamquam perfectus asinus", "I & but|however|indeed|for my part & although|though|granted & finish*|complet*|perfect*|thorough*|fully made & ass|donkey|mule", "nom"],
          ["et pro Lucio iumentum", "and & in place of|instead of|for & lucius & beast|animal", "nom"],
          ["sensum tamen retinebam humanum.", "sense|mind|awareness|understanding|feeling & nevertheless|yet|still|all the same|for all that & retain*|kept|held on to|preserv*|still had & human", "impf"],
        ]),
        S("At length then I deliberated long and much with myself whether I ought to kill that most worthless and most criminal woman by striking her with thick heels and going at her with my teeth: but a better judgement called me back from the rash undertaking, lest, Photis having been punished with death, I should again put out my own saving help.", [
          ["Diu denique ac multum mecum ipse deliberavi", "long|at length & at length|then|finally|in the end & and & much|a great deal|greatly|hard & with myself|within myself|to myself|over in my mind & myself & deliberat*|weigh*|consider*|debat*|turn* over", "pf"],
          ["an nequissimam facinerosissimamque feminam illam", "whether|if & most worthless|vilest|most good-for-nothing|basest|most wicked & and & most criminal|most villainous|most wicked|foulest|most abandoned & woman & that", "iq"],
          ["spissis calcibus feriens et mordicus appetens", "thick|heavy|solid|dense|close-packed & heel*|hoof*|hooves & strik*|kick*|hitting|beating|lashing & and & teeth|biting|bite & go* at|attack*|mak* for|set* upon|snapping", "pres.p"],
          ["necare deberem:", "kill|slay|destroy|do to death|put to death & ought|should|must|was bound|had a duty", "iq"],
          ["sed ab incepto temerario melior me sententia revocavit,", "but & undertaking|attempt|enterprise|design|start & rash|reckless|hasty|foolhardy|ill-considered & better & me & judgement|thought|opinion|counsel|resolve & call*|brought|drew|held|summon* back", "pf"],
          ["ne morte multata Fotide", "lest|so that not|in case|for fear & death & punish*|penaliz*|mulct*|visit*|condemn* & photis|fotis", "fear"],
          ["salutares mihi suppetias rursus extinguerem.", "saving|of safety|health-giving|that could save me & me|my & help|aid|assistance|relief|succour & again|once more|a second time|afresh & put out|extinguish*|quench*|destroy*|snuff* out", "fear"],
        ]),
      ]),

    P("ga-3-p68", 4, "Down to the Stable", "Apuleius", "Metamorphoses 3.26", "c. AD 170", "f",
      "He swallows the insult of the hour and goes down to the stable, expecting hospitality from his own horse. His reasoning is set out at length, which makes what happens next funnier.",
      [
        S("And so, with my head cast down and shaking, and the temporary insult having been grumbled away, serving my own hardest misfortune, I withdraw to the stable to that most excellent horse, my carrier, where I also found another ass stabled, belonging to Milo, once my host;", [
          ["Deiecto itaque et quassanti capite", "cast down|hanging|drooping|lowered|bowed & therefore|accordingly|so & and & shak*|wagging|tossing|nodding|quivering & head", "abs"],
          ["ac demussata temporali contumelia", "and & grumbl*|mutter*|swallow*|chew*|put up with & temporary|of the moment|passing|for the time|momentary & insult|affront|humiliation|indignity|outrage", "abs"],
          ["durissimo casui meo serviens", "hardest|harshest|cruellest|severest|most bitter & misfortune|lot|fate|fall|plight & my & serv*|submitting|bow*|yield*|giving way", "pres.p"],
          ["ad equum illum vectorem meum probissimum in stabulum concedo,", "that & horse & carrier|bearer|mount|conveyance|who carried me & my & most excellent|worthiest|most upright|best|most honest & stable & withdraw*|retir*|went|tak* myself|mak* my way", "pres"],
          ["ubi alium etiam Milonis quondam hospitis mei asinum stabulantem inveni;", "where & another|a second|other & also|too|as well & milo & once|formerly|at one time|previous*|erstwhile & host & my & ass|donkey|mule & stabl*|standing|quarter*|in the stall & found|discover*|cam* upon", "pf"],
        ]),
        S("and I was supposing that, if any silent and natural bond existed among dumb animals, that horse of mine, drawn on by some recognition and pity, would offer me hospitality and the lodgings of a guest:", [
          ["atque ego rebar,", "and & I & suppos*|think*|reckon*|imagin*", "impf"],
          ["si quod inesset mutis animalibus tacitum ac naturale sacramentum,", "if & any & exist*|were|was|there is|be present & dumb|speechless|mute|without speech & animal*|beast*|creature* & silent|unspoken|tacit|wordless|secret & and & natural & bond|oath|sacred tie|compact|sworn obligation", "cond"],
          ["agnitione ac miseratione quadam inductum", "recognition|acknowledgement|being recognised|knowing me & and & pity|compassion|mercy|commiseration|sympathy & some|a certain|a kind of|a sort of & drawn on|led|induc*|mov*|prompt*", "pf.p"],
          ["equum illum meum hospitium ac loca lautia mihi praebiturum:", "horse & that & mine|my & hospitality|a welcome|shelter|entertainment & and & lodging*|quarters|accommodation|place*|rooms & guest|hospitable|entertainment & me & offer*|provid*|afford*|suppl*|hold out", "inf"],
        ]),
      ]),

    P("ga-3-p69", 4, "They Put Their Heads Together", "Apuleius", "Metamorphoses 3.26", "c. AD 170", "f",
      "The horse and the ass confer and reach an understanding, and it is about the feed. He is driven away from the very barley he put in the manger with his own hands the night before.",
      [
        S("But, O Jupiter of hospitality and secret divinities of Good Faith! That splendid carrier of mine and the ass put their heads together and at once agree on my destruction and, fearing of course for their own rations, they can scarcely bear to see me coming near the manger;", [
          ["sed pro Iupiter hospitalis et Fidei secreta numina!", "but & o|alas|for shame|by & jupiter|jove & hospitality|hospitable|guest-protecting & and & faith|honour|trust|fidelity & secret|hidden|unseen|mysterious & divinit*|power*|deities|god*", "voc"],
          ["Praeclarus ille vector meus cum asino capita conferunt", "splendid|excellent|famous|noble|distinguished & that & carrier|bearer|mount|conveyance|who carried me & mine|my & and|with & ass|donkey|mule & head* & put|confer*|lay|bring*|compar*", "pres"],
          ["in meamque perniciem illico consentiunt", "and & my & destruction|ruin|undoing|harm|downfall & at once|immediately|straightaway|instantly|there and then & agree*|consent*|concur*|mak* common cause|com* to an understanding", "pres"],
          ["et, verentes scilicet cibariis suis,", "and & fear*|afraid|anxious|in dread|apprehensive & of course|no doubt|evidently|obviously|clearly & ration*|feed|fodder|provisions|food & their", "pres.p"],
          ["vix me praesepio videre proximantem;", "scarce*|hardly|barely|only just & me & manger|stall|crib|feeding trough & see|watch*|look* on & com* near|approach*|drawing near|getting close|nearing", "inf"],
        ]),
        S("with their ears laid back, already raging, they chase me with hostile heels, and I am driven as far off as possible from the barley which I had set out in the evening with my own hands for that most grateful servant.", [
          ["deiectis auribus iam furentes", "laid back|cast down|lower*|flatten*|drop* & ear* & already|now & rag*|furious|in a fury|wild|frenzied", "pres.p"],
          ["infestis calcibus insequuntur,", "hostile|savage|dangerous|aggressive|vicious & heel*|hoof*|hooves & chas*|pursu*|follow*|com* after|set* upon", "dep"],
          ["et abigor quam procul ab hordeo", "and & driven|chas*|forc*|put & as|most & far|away|a distance & barley|corn|grain", "pres"],
          ["quod apposueram vesperi meis manibus illi gratissimo famulo.", "which & set out|put|plac*|laid|serv* & evening|last night & my & hand* & that & most grateful|most thankful|most obliging|so grateful|very grateful & servant|slave|attendant|retainer", "plpf"],
        ]),
      ]),

    /* ───────────────────────── chapter 27 ───────────────────────── */

    P("ga-3-p70", 4, "The Goddess of Horses", "Apuleius", "Metamorphoses 3.27", "c. AD 170", "f",
      "Exiled to a corner of the stable and planning revenge for tomorrow, he looks up at the central pillar and sees a shrine of Epona, the goddess of horses, with fresh roses on it.",
      [
        S("Affected in this way and banished into solitude, I had withdrawn to a corner of the stable, and while I think to myself about the insolence of my colleagues and, going to be Lucius again on the next day by the help of the roses, plan vengeance on the treacherous horse,", [
          ["Sic affectus atque in solitudinem relegatus", "so|thus|in this way|like this & affect*|treat*|handl*|dealt with|used & and & solitude|isolation|a lonely place|seclusion|being alone & banish*|exil*|relegat*|sent off|consign*", "pf.p"],
          ["angulo stabuli concesseram,", "corner|nook|angle & stable & withdraw*|retir*|had gone|tak* myself|betaken", "plpf"],
          ["dumque de insolentia collegarum meorum mecum cogito", "and & while|as & insolence|rudeness|arrogance|outrageousness|bad manners & colleague*|fellow*|companion*|mates|associates & my & with myself|to myself|within myself|over in my mind & think*|ponder*|reflect*|turn* over|brood*", "pres"],
          ["atque in alterum diem auxilio rosario Lucius denuo futurus", "and & next|second|following|other & day & help|aid|assistance|remedy|means & rose*|rosy & lucius & again|anew|once more|a second time|afresh & due to become|would be|to be", "fut.p"],
          ["equi perfidi vindictam meditor,", "horse & treacherous|faithless|perfidious|disloyal|false & vengeance|revenge|retribution|payback|punishment & plan*|meditat*|contemplat*|turn* over|devis*", "dep"],
        ]),
        S("I look round at the middle pillar, which was holding up the beams of the stable, and almost in its very midriff, sitting in a little shrine, a statue of the goddess Epona, which had been carefully adorned with rose garlands, fresh ones indeed.", [
          ["respicio pilae mediae, quae stabuli trabes sustinebat,", "look round|look back|turn my eyes|glanc*|notic* & pillar|post|column|pier & middle|central|midmost & which & stable & beam*|rafter*|timber* & hold* up|support*|bear*|carri*|upholding", "impf"],
          ["in ipso fere meditullio", "very|its own|itself & almost|nearly|just about|roughly & midriff|middle|centre|heart", "prep"],
          ["Eponae deae simulacrum residens aediculae,", "epona & goddess & statue|image|likeness|figure|effigy & sitting|seated|set|resting|placed & shrine|niche|small chapel|aedicule", "pres.p"],
          ["quod accurate corollis roseis equidem recentibus fuerat ornatum.", "which & careful*|precise*|neat*|with care|accurately & garland*|wreath*|chaplet*|little crowns & rose*|rosy & indeed|certainly|at any rate|for my part & fresh|new|recent|newly picked|just gathered & adorn*|decorat*|dress*|trimm*|garland*", "plpf"],
        ]),
      ]),

    P("ga-3-p71", 4, "He Stretches for the Garlands", "Apuleius", "Metamorphoses 3.27", "c. AD 170", "f",
      "The nearest he comes to rescue in the whole book. He puts his forefeet against the pillar, stretches his neck, pushes out his lips, and reaches.",
      [
        S("At length, the saving protection having been recognised, prone with hope, as far as I could strive with my forefeet extended, I rise up strongly and, with my neck stretched out and my lips thrust out too far, with the greatest effort I could I was reaching for the garlands.", [
          ["Denique agnito salutari praesidio,", "at length|finally|then|in the end|at last & recognis*|acknowledg*|identifi*|seen|known & saving|of safety|that could save me|health-giving & protection|defence|safeguard|help|guard", "abs"],
          ["pronus spei,", "prone|leaning|bent|inclin*|eager & hope|expectation", "nom"],
          ["quantum extensis prioribus pedibus anniti poteram,", "as far as|as much as|all & extend*|stretch*|put out|reach*|spread & forefeet|forefoot|fore feet|front feet & striv*|press*|lean*|push*|strain* & could|was able", "impf"],
          ["insurgo valide", "ris*|rose|rear*|stand* up|get* up & strong*|mightily|powerful*|with force|hard", "pres"],
          ["et cervice prolixa nimiumque porrectis labiis,", "and & neck & stretch*|extend*|long|reach*|strain* & and & too far|excessive*|too much|overmuch|unduly & thrust*|push*|stuck out|protrud*|stretch* & lip*", "abs"],
          ["quanto maxime nisu poteram corollas appetebam.", "greatest|utmost|most|hardest|biggest & effort|exertion|straining|striving|push & could|was able & garland*|wreath*|chaplet*|little crowns & reach*|mak* for|go* for|snatch* at", "impf"],
        ]),
        S("And me trying this, with the worst luck of course, my little slave, to whom the care of the horse had always been entrusted, suddenly catching sight, rises up indignant and says: How long at last shall we put up with that gelding, a danger a little while ago to the rations of the beasts of burden, and now even to the images of the gods?", [
          ["Quod me pessima scilicet sorte conantem", "which|this & me & worst|most wretched|unluckiest|most unfortunate & of course|no doubt|evidently|obviously|clearly & luck|fortune|lot|chance|fate & try*|attempt*|striv*|endeavour*", "pres.p"],
          ["servulus meus, cui semper equi cura mandata fuerat,", "slave|servant|stable boy|lad & my & whom & always & horse & care|charge|keeping|looking after|attention & entrust*|committ*|assign*|given|put in his hands", "plpf"],
          ["repente conspiciens, indignatus exsurgit,", "sudden*|all at once|abruptly|in an instant|unexpected* & catching|catch sight|caught sight|see*|spott*|notic* & indignant|outrag*|angry|incens*|in indignation & ris*|rose|jump* up|spr* up|got up", "pres"],
          ["et Quousque tandem inquit,", "and & how long|how far|how much longer & at last|finally|in the end|pray & says|said", "quest"],
          ["Cantherium patiemur istum", "gelding|nag|cart-horse|old horse|beast & put up with|endur*|suffer*|bear|tolerat* & that", "fut"],
          ["paulo ante cibariis iumentorum,", "a little while ago|just now|a moment ago|shortly before|lately & ration*|feed|fodder|provisions|food & beast*|animal*", "dat"],
          ["nunc etiam simulacris deorum infestum?", "now & even|also|as well & image*|statue*|likeness*|figure* & god* & danger*|hostile|a menace|threatening|set against", "acc"],
        ]),
      ]),

    P("ga-3-p72", 4, "The Leafiest Cudgel", "Apuleius", "Metamorphoses 3.27", "c. AD 170", "f",
      "The beating stops only because the house is broken into. The last clause of the chapter is the first the reader hears of the bandits, and it arrives as a rescue.",
      [
        S("Why, I shall now make that sacrilegious creature weak and lame, and at once, looking for some weapon, he blindly blunders on a bundle of wood that had been put down,", [
          ["Quin iam ego istum sacrilegum debilem claudumque reddam,", "why|indeed|nay|in fact|what is more & now & I & that & sacrilegious|temple-robbing|impious|profane|blasphemous & weak|feeble|crippl*|disabl*|maim* & and & lame|limping|halting & mak*|render*|turn*|leav*|reduc*", "fut"],
          ["et statim telum aliquod quaeritans", "and & at once|immediately|straightaway|instantly|forthwith & weapon|missile|arm|stick|instrument & some|any|a & look* for|hunt*|search*|seek*|casting about", "pres.p"],
          ["temere fascem lignorum positum offendit,", "blind*|at random|heedless*|by chance|carelessly & bundle|faggot|sheaf|pile|bunch & wood|timber|logs|sticks & put down|laid|set|plac*|lying & blunder*|stumbl*|com* upon|hit upon|found", "pres"],
        ]),
        S("and having rummaged out a leafy cudgel, bigger than all of them, he did not stop beating wretched me before he fled in terror, the doors having been struck with a violent noise and a great clatter, and the bandits having been cried out over the neighbourhood with an alarmed rumour too.", [
          ["rimatusque frondosum fustem cunctis vastiorem", "and & rummag*|rak*|hunt*|search*|dug out & leaf*|covered in leaves|with leaves on & cudgel|club|stick|staff|bludgeon & all|the whole lot & bigger|larger|more enormous|hugest|more massive", "dep"],
          ["non prius miserum me tundere desiit,", "not & before|until|sooner & wretched|poor|miserable|unhappy|pitiable & me & beat*|batter*|pound*|thrash*|hammer* & stop*|ceas*|leav* off|giv* over|let up", "pf"],
          ["quam sonitu vehementi et largo strepitu percussis ianuis,", "than|before|until & noise|sound|crash|din|report & violent|great|loud|tremendous|forceful & and & great|abundant|copious|generous|plentiful & clatter|racket|uproar|crash|clamour & struck|beat*|hammer*|batter*|pound* & door*|gate*", "abs"],
          ["trepido etiam rumore viciniae conclamatis latronibus", "alarm*|agitated|panicky|fearful|frightened & too|also|even|as well & rumour|report|cry|noise|talk & neighbourhood|neighbours|the locality|the district|nearby houses & cri* out|shout*|rais* the cry|call* out|proclaim* & bandit*|robber*|brigand*|thieves", "abs"],
          ["profugit territus.", "fled|ran away|mad* off|escap*|bolted & terrifi*|in terror|frightened|scared|panic-stricken", "pf"],
        ]),
      ]),


    /* ───────────────────────── chapter 28 ───────────────────────── */

    P("ga-3-p73", 4, "The Doors Go In", "Apuleius", "Metamorphoses 3.28", "c. AD 170", "f",
      "The bandits arrive, and Apuleius films it: a ring of armed men round every room, running figures blocking the help, swords and torches lighting the night like a rising sun.",
      [
        S("Without delay, when, the house having been thrown open by force, a mass of bandits invades everything, and an armed company surrounds the single rooms of the house, and a hostile running-about blocks the helps flying together from this side and that:", [
          ["Nec mora,", "without delay|no delay|at once|immediately", "nom"],
          ["cum vi patefactis aedibus globus latronum invadit omnia,", "when|as & force & forc*|open* & house|building|dwelling & mass|band|troop|crowd|pack & bandit*|robber*|brigand*|thieves & invad*|rush*|burst*|overrun*|fall* upon & everything|all|the whole place", "pres"],
          ["et singula domus membra cingit armata factio,", "and & single|individual|each|every|one by one & house & room*|part*|member*|quarters|chambers & surround*|ring*|encircl*|girdl*|hemm* in & arm*|weapon* & company|band|faction|gang|party", "pres"],
          ["et auxiliis hinc inde convolantibus obsistit discursus hostilis:", "and & help*|aid|reinforcement*|rescuers|assistance & this side and that|here and there|from all sides|from every direction|hither and thither & fl*|rush*|hurry*|com* together|converging & block*|withstand*|bar*|oppos*|stand* in the way & running-about|running to and fro|dashing about|rushing|charging & hostile|enemy|unfriendly", "pres"],
        ]),
        S("all, equipped with swords and torches, light up the night; fire and sword-point flash in the manner of a rising sun.", [
          ["cuncti gladiis et facibus instructi noctem illuminant;", "all|every one|the whole lot|everyone & sword* & and & torch*|brand*|firebrand* & equipp*|fitt* out|arm*|furnish*|provid* & night & light* up|illuminat*|brighten*|lit|mak* bright", "pres"],
          ["coruscat in modum ortivi solis ignis et mucro.", "flash*|glitter*|gleam*|glint*|sparkl* & manner|fashion|way|style|like & rising|coming up & sun & fire & and & sword|point|blade|steel", "pres"],
        ]),
      ]),

    P("ga-3-p74", 4, "The Strongroom", "Apuleius", "Metamorphoses 3.28", "c. AD 170", "f",
      "They go at Milo's strongroom with axes and carry out everything, and then run into the one problem a successful robbery has: more loot than men to carry it.",
      [
        S("Then, having attacked with strong axes, they split open a certain storehouse, closed off and bolted with quite strong bars, which, set in the middle of the house, had been crammed with Milo's treasures,", [
          ["Tunc horreum quoddam satis validis claustris obsaeptum obseratumque,", "then|next & storehouse|granary|store|strongroom|barn & a certain|some|one & quite|fairly|rather|pretty|sufficiently & strong & bar*|bolt*|fastening*|locks & closed off|shut in|barricad*|fenc*|block* & and & bolt*|barr*|lock*|fasten*|secur*", "pf.p"],
          ["quod mediis aedibus constitutum gazis Milonis fuerat refertum,", "which & middle|midst|centre & house|building|dwelling & set|plac*|stand*|situat*|establish* & treasure*|riches|wealth|hoard* & milo & cramm*|stuff*|fill*|pack*|load*", "plpf"],
          ["securibus validis aggressi diffindunt,", "ax*|hatchet* & strong & attack*|set upon|assail*|went at|tackl* & split*|cleav*|break* open|burst*|chopp* open", "pres"],
        ]),
        S("and with it thrown open on all sides they carry off all the wealth and, the bundles hastily tied up, divide them one by one. But the measure of the load exceeds the number of carriers:", [
          ["quo passim recluso totas opes vehunt", "which|it & on all sides|everywhere|in all directions|wide & open*|unlock*|unbarr* & all|the whole & wealth|riches|resources|goods|treasure & carr*|haul*|cart*|bear*|convey*", "abs"],
          ["raptimque constrictis sarcinis singuli partiuntur.", "and & hastil*|quickly|hurried*|in haste|at speed & tied up|bound|fasten*|trussed|strapp* & bundle*|pack*|load*|baggage|burden* & one by one|individual*|each|singly|man by man & divid*|shar*|distribut*|parcel*|apportion*", "dep"],
          ["Sed gestaminum modus numerum gerulorum excedit:", "but & what is to be carried|things to be carried|load*|burden*|baggage & measure|amount|quantity|extent|size & number & carrier*|bearer*|porters|men to carry & exceed*|outstrip*|goes beyond|surpass*|is greater", "pres"],
        ]),
      ]),

    P("ga-3-p75", 4, "Loaded and Driven Out", "Apuleius", "Metamorphoses 3.28", "c. AD 170", "f",
      "Brought to a standstill by too much wealth, they load the two asses and the horse and drive them into the hills. The last clause of the chapter is the plainest in the book.",
      [
        S("then, brought by too great wealth to the extreme last straits, they bring us, two asses and my horse, out of the stable and load us with the heaviest bundles they can, and with the house now empty they drive us out, threatening with cudgels,", [
          ["tunc opulentiae nimiae nimio ad extremas incitas deducti,", "then|next & wealth|riches|opulence|abundance|plenty & too great|excessive|overmuch|too much|immoderate & extreme|last|utmost|final|furthest & last straits|a standstill|the end of their resources|a dead end|their wits end & brought|reduc*|led|driven|got", "pf.p"],
          ["nos duos asinos et equum meum productos e stabulo", "us & two & ass*|donkey*|mule* & and & horse & my & bring*|brought|led|produc*|fetch*|driven & stable", "pf.p"],
          ["quantum potest gravioribus sarcinis onerant", "can|possible & heaviest|heavier|more weighty|most burdensome|heavily & bundle*|pack*|load*|baggage|burden* & load*|pil*|burden*|heap*|weigh* down", "pres"],
          ["et domo iam vacua minantes baculis exigunt,", "and & house|home & now|already & empty|emptied|bare|stripp*|cleared & threaten*|menac*|brandish*|with threats & cudgel*|stick*|staves|club* & driv*|drove|forc*|turn* out|mak* us go", "pres"],
        ]),
        S("and, one of their companions having been left behind to keep watch, who should report about the investigation of the crime, they lead us hurried through the trackless places of the mountains, beating us repeatedly. And now, by the weight of such great things and the summit of a steep mountain and a long enough journey, I was differing in nothing from a dead man.", [
          ["unoque de sociis ad speculandum,", "and & one & companion*|comrade*|fellow*|associates|band & spy*|watch*|look out|scouting", "gdv"],
          ["qui de facinoris inquisitione nuntiaret, relicto,", "who & crime|outrage|deed|wickedness & investigation|inquiry|search|hunt|enquiry & report*|bring word|inform*|tell*|send news & left|remain*|stay*|posted", "abs"],
          ["nos crebra tundentes per avia montium ducunt concitos.", "us & repeated*|again and again|frequent*|constant*|over and over & beat*|batter*|pound*|thrash*|hammer* & trackless|pathless|wild|roadless|untravelled & mountain*|hill* & lead*|took|driv*|march*|bring* & hurri*|driven on|at speed|urged on|chivvi*", "pres"],
          ["Iamque rerum tantarum pondere", "and & now|already & thing*|goods|stuff|load|burdens & so great|such|so heavy & weight", "abl.c"],
          ["et montis ardui vertice et prolixo satis itinere", "and & mountain & steep|high|sheer|towering|precipitous & summit|top|peak|height|crest & and & long|lengthy|extended|protracted & enough|quite|fairly|rather|sufficiently & journey|march|road|way|trek", "abl.c"],
          ["nihil a mortuo differebam.", "nothing & dead man|the dead|a corpse|one dead & differ*|distinguish*|was unlike", "impf"],
        ]),
      ]),

    /* ───────────────────────── chapter 29 ───────────────────────── */

    P("ga-3-p76", 4, "Appeal to Caesar", "Apuleius", "Metamorphoses 3.29", "c. AD 170", "f",
      "He remembers that a Roman citizen can appeal to Caesar, and decides to try it in the market place.",
      [
        S("But it occurred to me, late indeed, yet in earnest, to run for civil help and to free myself from so many hardships by interposing the venerable name of the emperor:", [
          ["Sed mihi sero quidem, serio tamen subvenit", "but & me & late & indeed|certainly|it is true|at any rate & serious*|earnest* & yet|nevertheless|still|all the same|however & occur*|cam*|struck*|present* itself|crosses", "pf"],
          ["ad auxilium civile decurrere", "civil|civic|citizen*|public & help|aid|recourse|assistance|protection & run*|hav* recourse|resort*|turn*|fl*", "inf"],
          ["et interposito venerabili principis nomine", "and & interpos*|invok*|putting forward|bringing in|citing & venerable|revered|august|awe-inspiring|holy & emperor|prince|the princeps|sovereign|ruler & name", "abs"],
          ["tot aerumnis me liberare:", "so many & hardship*|troubles|miseries|afflictions|distresses & me|myself & free|deliver*|releas*|rid|rescu*", "inf"],
        ]),
        S("when at length, now in the clearest light, we were passing a certain village, crowded and busy with a market, among those very throngs I tried to invoke the august name of Caesar in the native speech of the Greeks,", [
          ["cum denique iam luce clarissima vicum quempiam frequentem et nundinis celebrem praeteriremus,", "when & at length|finally|then|in the end|at last & now|already & light|daylight|day & clearest|brightest|full|broad|clear & village|town|hamlet|settlement & a certain|some|one & crowded|thronged|populous|full|busy & and & market|fair & busy|thronged|frequented|crowded|famous & pass*|going by|mov* past|travelling past", "cum"],
          ["inter ipsas turbelas,", "among|amid|in the middle of & very|the actual & throng*|crowd*|press|bustle|hubbub", "prep"],
          ["Graecorum genuino sermone nomen augustum Caesaris invocare temptavi,", "greek* & native|genuine|own|proper|natural & speech|tongue|language|words & name & august|imperial|majestic|revered|exalted & caesar & invok*|call* upon|appeal* to|summon*|pray* to & tri*|attempt*|endeavour*|sought", "pf"],
        ]),
      ]),

    P("ga-3-p77", 4, "A Hide Not Fit for a Sieve", "Apuleius", "Metamorphoses 3.29", "c. AD 170", "f",
      "He gets no further than the vowel, and is beaten for it. Then Jupiter, who has done nothing for him all book, finally does something: a garden with roses in it.",
      [
        S("and I cried out only an O, eloquent indeed and strong, but I could not utter the remaining name of Caesar: the bandits, scorning my discordant shout, beating my wretched hide on this side and that, leave it not fit even for sieves.", [
          ["et O quidem tantum disertum ac validum clamitavi,", "and & o & indeed|certainly|at any rate|it is true & only|just|merely|alone|no more than & eloquent|well-spoken|articulate|clear|distinct & and & strong|loud|powerful|vigorous|forceful & cri* out|shout*|bellow*|call* out|yell*", "pf"],
          ["reliquum autem Caesaris nomen enuntiare non potui:", "remaining|rest of the|remainder|other & but|however|yet|though & caesar & name & utter*|pronounc*|speak*|get out|say & not & could|was able", "pf"],
          ["aspernati latrones clamorem absonum meum,", "scorn*|disdain*|despis*|reject*|spurn* & bandit*|robber*|brigand*|thieves & shout|cry|yell|outcry|clamour & discordant|out of tune|unmusical|harsh|jarring & my", "dep"],
          ["caedentes hinc inde miserum corium", "beat*|batter*|thrash*|flog*|lash* & this side and that|here and there|on all sides|from every side|hither and thither & wretched|poor|miserable|unhappy|sorry & hide|skin|leather|pelt", "pres.p"],
          ["nec cribris iam idoneum relinquunt.", "not|nor & sieve*|strainer*|riddle* & even|now|any longer|any more & fit|suitable|good enough|serviceable|use & leav*|left", "pres"],
        ]),
        S("But at last that Jupiter granted me an unhoped-for safety: for when we were passing many little country houses and large cottages, I caught sight of a certain little garden, pleasant enough, in which, besides the other agreeable little herbs, virgin roses were blooming with the morning dew.", [
          ["Sed tandem mihi inopinatam salutem Iupiter ille tribuit:", "but & at last|finally|at length|in the end & me & unhoped-for|unexpected|unlooked-for|surprising|sudden & safety|deliverance|salvation|rescue|escape & jupiter|jove & that & grant*|gav*|bestow*|afford*|allott*", "pf"],
          ["nam cum multas villulas et casas amplas praeteriremus,", "for & when|as|while & many & small villa*|farmhouse*|cottage*|country house* & and & cottage*|hut*|shack*|dwelling* & large|big|spacious|roomy|ample & pass*|going by|mov* past|travelling past", "cum"],
          ["hortulum quendam prospexi satis amoenum,", "garden|plot & a certain|some|one & caught sight|saw|spott*|notic*|look* out at & quite|fairly|rather|pretty|enough & pleasant|lovely|charming|delightful|agreeable", "pf"],
          ["in quo praeter ceteras gratas herbulas", "which & besides|apart from|in addition to|as well as|beyond & other|remaining|rest of the & agreeable|pleasing|welcome|delightful|charming & herb*|plant*|greens", "prep"],
          ["rosae virgines matutino rore florebant.", "rose* & virgin|maiden|untouched|fresh|unopened & morning|early & dew|moisture|wet & bloom*|flower*|blossom*", "impf"],
        ]),
      ]),

    P("ga-3-p78", 4, "He Does Not Eat the Roses", "Apuleius", "Metamorphoses 3.29", "c. AD 170", "f",
      "The last page of Book Three. The cure is within reach of his lips and he works out, correctly, that taking it would get him killed as a sorcerer. So he abstains, and eats hay — and the remaining eight books of the novel follow from that decision.",
      [
        S("Gaping at these and eager and glad with the hope of safety, I went up closer, and while I am now reaching for them with surging lips, a far more wholesome plan comes over me, lest, if the ass having been put off I should come forth again into Lucius, I should meet plain destruction among the hands of the bandits, either by the suspicion of the magic art or by the accusation of the evidence to come.", [
          ["His inhians et spe salutis alacer ac laetus propius accessi,", "these & gap*|agape|open-mouthed|straining & and & hope & safety|deliverance|salvation|rescue|escape & eager|keen|lively|brisk|excited & and & glad|happy|joyful|cheerful|delighted & closer|nearer|close|near & went up|approach*|cam* up|drew near|got", "pf"],
          ["dumque iam labiis undantibus affecto,", "and & while|as & now|already & lip* & surging|waving|rippling|billowing|quivering & reach*|striv*|aiming|going for|making", "pres"],
          ["consilium me subit longe salubrius,", "plan|thought|counsel|idea|consideration & me & com* over|occur*|steal*|cam* upon|enter* & far|much|a long way & more wholesome|healthier|safer|more salutary|sounder", "pres"],
          ["ne si rursum asino remoto prodirem in Lucium,", "lest|so that not|in case|for fear & if & again|once more|anew|back & ass|donkey|mule & put off|remov*|got rid|taken away|laid aside & com* forth|go forth|emerg*|step out|appear* & lucius", "fear"],
          ["evidens exitium inter manus latronum offenderem", "plain|evident|obvious|clear|manifest & destruction|death|ruin|doom|end & among|amid|in the middle of|between & hand* & bandit*|robber*|brigand*|thieves & meet|run into|encounter*|com* upon|stumbl* on", "fear"],
          ["vel artis magicae suspectione vel indicii futuri criminatione.", "either & art|craft|skill & magic*|sorcer* & suspicion|being suspected|mistrust & or & evidence|information|disclosure|testimony & to come|future|that would follow|coming & accusation|charge|incrimination|indictment|denunciation", "abl.c"],
        ]),
        S("Then therefore I abstained from the roses, and of necessity indeed, and, bearing my present misfortune, I was gnawing hay in the face of an ass.", [
          ["Tunc igitur a rosis, et quidem necessario, temperavi,", "then|at that & therefore|so|accordingly & rose* & and & indeed|certainly|at any rate|it is true & necessar*|of necessity|perforce|unavoidabl* & abstain*|refrain*|held back|kept away|forb*", "pf"],
          ["et casum praesentem tolerans", "and & misfortune|lot|fate|plight|fall & present & bear*|endur*|putting up with|tolerat*|support*", "pres.p"],
          ["in asini faciem faena rodebam.", "ass|donkey|mule & face|shape|guise|form|appearance & hay|fodder & gnaw*|chew*|nibbl*|munch*", "impf"],
        ]),
      ]),

  ]);
})();

/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/*
 * The Golden Ass, Book 2 — read page by page, a paragraph at a time.
 * Latin from the Perseus text of Apuleius, Metamorphoses (phi1212.phi002).
 * Each page carries two paragraphs, and each paragraph is one composing unit.
 */
(function () {
  const { S, P, book } = LL;

  book({
    id: "golden-ass-2",
    title: "The Golden Ass, Book Two",
    latinTitle: "Metamorphoseon Liber Secundus",
    series: "The Golden Ass",
    volume: 2,
    volumeLabel: "Book Two",
    author: "Apuleius",
    work: "Metamorphoses, Book 2",
    date: "c. AD 170",
    type: "fiction",
    level: 4,
    unit: "paragraph",
    blurb: "Lucius wakes in Hypata convinced that nothing he can see is what it appears to be. He meets a rich aunt, is warned about his host\u2019s wife, and sets about finding a witch.",
    about: "Book 2 is where the curiosity that the first book kept naming finally gets its way. Lucius walks round a town he believes to be entirely enchanted, falls in with Photis, and talks himself into watching a transformation \u2014 which is the decision the remaining nine books are about.",
    sourceNote: "Text as printed in the Perseus Digital Library. Every page here is verified against it.",
  }, [
    P("ga-2-p1", 4, "Nothing Is What It Looks Like", "Apuleius", "Metamorphoses 2.1", "c. AD 170", "f",
      "Lucius wakes in the magic capital of the world and sets out to look at it. By the end of the first paragraph he has persuaded himself that the stones in the street used to be people.",
      [
        S("As soon as, the night having been dispersed, a new sun made the day, and I emerged from sleep and from my bed at the same moment, being in any case anxious and excessively eager to learn the things that are rare and wonderful, and reflecting that I was occupying the middle regions of Thessaly, where the native taints of the magic art are celebrated by the agreeing voice of the whole world, and that the famous tale of my excellent companion Aristomenes had arisen out of the situation of this very city, in suspense at any rate with longing and with keenness together, I was considering each thing curiously.", [
          ["Ut primum nocte discussa sol novus diem fecit,", "as soon as|when|once|the moment & night & dispers*|scatter*|broken up|driven off|shaken off|put to flight|cleared|dispell* & sun & new & day & made|mak*|brought|bring*|produc*|creat*", "pf"],
          ["et somno simul emersus et lectulo,", "and & sleep|slumber & at the same moment|at once|together|at the same time|simultaneous* & emerg*|com* out|ris*|rose|surfac*|wak*|got up|struggl* out & and & bed|cot|couch", "pp"],
          ["anxius alioquin et nimis cupidus cognoscendi", "anxious|uneasy|on edge|restless|troubled|keyed up & in any case|anyway|besides|as it was|for that matter|already & and & excessive*|too|overly|exceedingly|beyond measure & eager|keen|desirous|greedy|hungry|avid|longing & learn*|know*|find out|discover*|understand*", "nom"],
          ["quae rara miraque sunt,", "which|the things|that|what & rare|uncommon|unusual|scarce|out of the way & wonderful|marvellous|marvelous|strange|remarkable|amazing|astonishing", "rels"],
          ["reputansque me media Thessaliae loca tenere,", "reflect*|consider*|think*|thought|bearing in mind|recall*|turning over|remember* & me|i & middle|midst|central|the heart|mid & thessaly & region*|place*|parts|district*|country & occup*|hold*|was in|am in|keep*|possess*|stood", "inf"],
          ["quo artis magicae nativa contamina", "where|in which & art|craft|science|skill & magic*|the black art & native|home-grown|born there|indigenous|local|inborn & taint*|pollution*|defilement*|contamination*|filth|infection*|stain*", "nom"],
          ["totius orbis consono ore celebrentur,", "whole|entire|all & world|earth|globe & agreeing|united|with one voice|harmonious|common|unanimous|concordant & voice|mouth|speech|report|lips & celebrat*|famous|renowned|talked of|sung|proclaim*|noised|reported", "rels"],
          ["fabulamque illam optimi comitis Aristomenis", "stor*|tale*|fable|narrative|yarn & that|the|famous & excellent|best|good|admirable|worthy|fine & companion|comrade|fellow traveller|fellow traveler|friend & aristomenes", "acc"],
          ["de situ civitatis huius exortam,", "situation|site|position|setting|place|locality & city|town & this|the & aris*|sprung|spring*|com*|cam*|originat*|born|grew|grow*|taken its rise", "pp"],
          ["suspensus alioquin et voto simul et studio,", "suspense|on tenterhooks|hanging|strung up|keyed up|poised|held & in any case|anyway|besides|at any rate|as it was & and & longing|wish|prayer|desire|hope|vow & at once|together|both|alike|at the same time & and & keenness|eagerness|enthusiasm|zeal|interest|passion|appetite", "pp"],
          ["curiose singula considerabam.", "curious*|inquisitive*|closely|with curiosity|attentive*|minutely & every detail|one by one|each|every single thing|details|item by item & consider*|examin*|study*|look* at|inspect*|scrutinis*|scrutiniz*|went over|weigh*", "impf"],
        ]),
        S("Nor was there anything in that city which, looking at it, I believed to be what it was; but absolutely everything had been translated into another shape by a deadly muttering, so that I believed both that the stones I stumbled against had been hardened out of a man, and that the birds I heard were feathered from the same source, and that the trees which ringed the city boundary were leaved in the same way, and that the waters of the springs had flowed from human bodies.", [
          ["Nec fuit in illa civitate", "nor|neither|not & was & that|the & city|town", "pf"],
          ["quod aspiciens id esse crederem quod esset,", "which|that|anything & look*|seeing|gaz*|set eyes|glanc*|view* & believ*|think*|thought|suppos*|took it|reckon* & what|that which|the thing & was", "rels"],
          ["sed omnia prorsus ferali murmure", "but & everything|all|the whole & absolutely|utterly|downright|quite|entirely|completely & deadly|deathly|funereal|fatal|grim|baleful|ghastly & mutter*|murmur*|whisper*|mumbl*|incantation*|charm*|humming", "abl.i"],
          ["in aliam effigiem translata,", "another|a different|some other|new & shape|form|likeness|figure|image|appearance|guise & translat*|transferr*|chang*|turn*|transform*|convert*|carried over|shifted", "pp"],
          ["ut et lapides quos offenderem de homine duratos,", "that & both|and & stone*|rock*|pebble* & which|that & stumbl*|struck|strik*|knock*|kick*|trip*|bump*|ran into & man|a person|human & harden*|turn* to stone|stiffen*|petrifi*|made hard|set|solidif*", "pp"],
          ["et aves quas audirem indidem plumatas,", "and & bird* & which|that & hear*|listen* & from the same|likewise|thence|out of the same|the same way & feather*|plumed|fledged", "pp"],
          ["et arbores quae pomerium ambirent similiter foliatas,", "and & tree* & which|that & boundary|pomerium|the walls|the town limits|the circuit & ring*|surround*|encircl*|went round|go round|enclos*|skirt*|girdl* & similar*|likewise|equally|the same & leav*|foliat*|in leaf", "pp"],
          ["et fontanos latices de corporibus humanis fluxos crederem.", "spring*|fountain*|well* & water*|liquid*|streams|juices & bod*|form*|frame* & human & flow*|run*|ran|issu*|stream*|pour*|com*|derived & believ*|think*|thought|suppos*|took it|reckon*|imagin*", "res"],
        ]),
      ],
      "The whole paragraph is one long suspended sentence, and the main verb — considerabam — does not arrive until the end. Lucius has been in Hypata for a few hours and already believes the paving is made of people."),

    P("ga-2-p2", 4, "The Market of Desire Again", "Apuleius", "Metamorphoses 2.1\u20132.2", "c. AD 170", "f",
      "Statues about to walk, walls about to talk. Still looking for magic and finding none, Lucius wanders the town and blunders back into the food market.",
      [
        S("Now that statues and images were going to walk, that walls were going to speak, that oxen and cattle of that kind were going to utter a prophecy, and that from the sky itself and from the orb of the sunbeam an oracle was suddenly going to come.", [
          ["Iam statuas et imagines incessuras,", "now|at any moment|already|next & statue* & and & image*|portrait*|likeness*|figures|busts & walk*|advanc*|mov*|step*|stride*|com* on|march*", "fp"],
          ["parietes locuturos,", "wall*|partition* & speak*|talk*|utter*|say something|break into speech", "fp"],
          ["boves et id genus pecua dicturas praesagium,", "ox*|cattle|cow* & and & that kind|of that sort|the like|suchlike|such & cattle|beast*|livestock|herd*|animal* & utter*|speak*|say|tell*|deliver*|pronounc*|giv* & prophec*|presage|omen|prediction|portent|foretelling|augury", "fp", "pecua is an archaic plural; Apuleius goes out of his way for it"],
          ["de ipso vero caelo et iubaris orbe", "sky|heaven* & itself|very & indeed|truly|and|even & and & sunbeam|ray|radiance|sun|light|beam & orb|disc|circle|round|wheel|sphere", "prep"],
          ["subito venturum oraculum.", "sudden*|all at once|at any moment|abruptly|without warning & com*|arriv*|be delivered|descend*|issu* & oracle|pronouncement|utterance|response|prophecy|revelation", "fp"],
        ]),
        S("Thus astonished — no, rather, truly stupefied with a torturing longing, with no beginning at all nor any trace whatever of my desire discovered — I nevertheless went round everything; and while I wander from door to door through each of the things that pretend to a spendthrift luxury, suddenly, without knowing it, I took myself into the market of desire.", [
          ["Sic attonitus,", "thus|so|in this way|like this & astonish*|thunderstruck|stunn*|amazed|dazed|struck|bewilder*|dumbfounded", "nom"],
          ["immo vero cruciabili desiderio stupidus,", "no|rather|nay|indeed & truly|really|in fact|downright & tortur*|racking|agonis*|agoniz*|tormenting|painful|excruciating & longing|desire|craving|yearning|want|hankering & stupefi*|dazed|numb*|senseless|dull*|struck dumb|blank|bemused", "nom"],
          ["nullo quidem initio vel omnino vestigio cupidinis meae reperto", "no|not any|none & indeed|at all|even|whatever & beginning|start|opening|first step|clue|lead & nor|or|and & whatever|at all|altogether|in general|of any kind & trace|track|sign|footprint|vestige|hint|scrap & desire|longing|craving|wish|appetite|wanting & my|mine & discover*|found|find*|turn* up|com* upon|hit on|detect*", "abs"],
          ["cuncta circumibam tamen,", "everything|all|the whole place|every part & went round|go* round|wander*|circl*|walk* round|made the round|tour*|rang* & nevertheless|yet|still|all the same|even so|anyway", "impf"],
          ["dum luxum nepotalem simulantia ostiatim singula pererro,", "while|as|when & luxur*|extravagance|lavishness|opulence|display|splendour|splendor & spendthrift|prodigal|wasteful|of a wastrel|reckless|profligate & pretend*|feign*|imitat*|simulat*|affect*|mimick*|putting on|counterfeit* & door to door|house by house|doorway by doorway|at every door & each|one by one|every single|every one|the places & wander*|roam*|rov*|stray*|rambl*|pick* my way|travers*|stroll*", "pres"],
          ["repente me nescius forum cupidinis intuli;", "sudden*|all at once|abruptly|before i knew & me|myself & without knowing|unknowing*|unaware*|not knowing|unwitting*|unintentional* & market|marketplace|bazaar & desire|appetite|longing|cupid|wanting & took|take*|brought|bring*|carri*|betook|got|found myself|went|stepp*", "pf"],
        ]),
      ],
      "He is hunting for magic and keeps finding the food market. Apuleius has now sent him to the forum cupidinis twice, and both visits cost him something."),

    P("ga-2-p3", 4, "A Woman with a Retinue", "Apuleius", "Metamorphoses 2.2", "c. AD 170", "f",
      "A wealthy woman goes past with a crowd of servants, and the elderly man beside her recognises Lucius on sight.",
      [
        S("And look — I overtake with a quickened step a certain woman walking there hemmed in by a crowded household of servants: gold in her jewels and in her clothes, bent into shape in the one place, woven in in the other, declared her a lady beyond doubt.", [
          ["et ecce mulierem quampiam", "and & look|behold|see|there|suddenly & woman|lady|female & some|a", "acc"],
          ["frequenti stipatam famulitione", "crowded|numerous|thronging|large|dense|packed|thick & hemmed in|surround*|press*|crowd*|attended|escort*|throng*|accompani*|ring* & servants|retinue|attendants|train|household|followers|staff", "pp", "famulitio is a late collective noun: the whole body of the household slaves"],
          ["ibidem gradientem", "there|in that place|on the spot|the same place & walk*|going|stepping|pacing|mov*|proceed*|mak* her way|stride*", "pa"],
          ["accelerate vestigio comprehendo:", "quicken*|hurri*|hast*|faster|rapid*|speeding|brisk & step|pace|foot|stride|tread|footstep & overtak*|overtook|catch*|caught|com* up|reach*|got up|gain*|draw* level|drew level", "pres"],
          ["aurum in gemmis et in tunicis,", "gold & jewel*|gem*|stone*|setting* & and & clothe*|tunic*|dress*|gown*|garment*", "prep"],
          ["ibi inflexum, hic intextum,", "there|in the one|here & bent|curv*|work*|shap*|moulded|molded|twist*|wrought & here|in the other|there & wov*|interwoven|thread*|embroider*|worked in|stitch*", "pp"],
          ["matronam profecto confitebatur.", "lady|matron|married woman|woman of rank & beyond doubt|assuredly|certainly|surely|unmistakeabl*|plainly|undoubtedly|for certain & declar*|proclaim*|confess*|show*|announc*|mark* her out|reveal*|betray*|told", "impf"],
        ]),
        S("At her side there clung an old man, heavy now in years, who, as soon as he caught sight of me, said: ‘By Hercules, it is Lucius’ — and he offers a kiss and at once mutters something or other, I know not what, into the woman’s ear. ‘Why,’ he said, ‘do you not go up to your own mother yourself and greet her?’ ‘I am shy,’ I said, ‘of a woman unknown to me’ — and at once, suffused with a blush, I stood still with my head cast down.", [
          ["Huius adhaerebat lateri senex iam gravis in annis,", "her & clung|cling*|stuck|stick*|kept close|hung|attach*|pressed close & side & old man|old fellow|greybeard|aged man|the old one & now|already & heavy|weighed down|far gone|advanced|burdened|laden & year*|age", "impf"],
          ["qui, ut primum me conspexit,", "who|that & as soon as|the moment|once|when & me & caught sight|saw|see|spott*|set eyes|notic*|mad* out|clapp* eyes", "pf"],
          ["Est inquit Hercule Lucius,", "is & said|say|cri*|exclaim*|declar*|told & by hercules|heavens|god|goodness|upon my word|assuredly|indeed & lucius", "pres"],
          ["et offert osculum", "and & offer*|giv*|gave|present*|plant*|bestow*|hold* out & kiss", "pres"],
          ["et statim incertum quidnam in aurem mulieris obganniit.", "and & at once|immediately|straight away|instantly|right away & uncertain|i know not what|something or other|indistinct|unclear|vague|indeterminate & what|whatever|something & ear & woman|lady|her & mutter*|mumbl*|growl*|whisper*|yapp*|murmur*|grumbl*|jabber*", "pf", "obgannire is to yap like a dog, used here of an old man whispering"],
          ["Quin inquit Etiam ipse parentem tuam accedis et salutas?", "why|come|surely & said|say|ask*|demand*|put in|urg* & yourself|in person|too|even|also & mother|parent & your|of yours|own & go up|approach*|com* up|cam* up|step up|draw near|address* & and & greet*|salut*|say hello|pay your respects|welcom*|hail*", "quest"],
          ["Vereor inquam Ignotae mihi feminae,", "shy|ashamed|afraid|bashful|nervous|awkward|hold back|have a dread & said|say|answer*|repl*|told & unknown|strange|a stranger|unfamiliar|i do not know & me & woman|lady|female", "pres"],
          ["et statim rubore suffusus deiecto capite restiti.", "and & at once|immediately|straight away|instantly & blush*|red*|flush*|colour*|color*|crimson & suffus*|spread over|cover*|overspread|bath*|flood*|mantl*|fill* & cast down|lower*|downcast|bent|dropp*|hanging|bow* & head & stopp*|halt*|stood|remain*|stayed|hung back|held back", "pf"],
        ]),
      ],
      "He has been recognised by a man he does not know, told to kiss a woman he has never met, and has gone scarlet. Lucius is twenty-something and it shows."),

    P("ga-2-p4", 4, "A Head-to-Foot Appraisal", "Apuleius", "Metamorphoses 2.2", "c. AD 170", "f",
      "The lady looks him over and reads his mother in his face, then works down the rest of him point by point, like a valuation.",
      [
        S("But she, having turned her gaze on me, said: ‘Look — the well-born uprightness of his most virtuous mother Salvia. But the rest of his body too agrees damnably well with the rule: a height within bounds, a juicy slenderness, a colour kept in measure,", [
          ["At illa obtutum in me conversa", "but|and & she|that woman|the lady & gaze|look|eyes|stare|glance|attention & me & turn*|fix*|bent|direct*|swung|cast*", "abs"],
          ["En inquit Sanctissimae Salviae matris", "look|behold|see|there|here & said|say|cri*|exclaim*|declar*|told & most virtuous|most holy|saintly|most upright|most blameless|revered|excellent & salvia & mother", "gen"],
          ["generosa probitas.", "well-born|noble|high-born|generous|of good family|gentle & uprightness|honesty|probity|goodness|worth|integrity|decency|character", "nom"],
          ["Sed et cetera corporis execrabiliter ad regulam sunt congruentia:", "but & too|also|as well & rest|the others|everything else|the other parts & body|frame|person & damnabl*|accursed*|confound*|abominabl*|frightful*|uncanni*|disgustingl*|shockingl* & rule|standard|measure|the line|a ruler|specification|plumb line & agree*|congru*|fit*|match*|correspond*|conform*|square*|in keeping|answer*", "pres", "execrabiliter is a compliment turned inside out: he matches the standard so exactly it is almost sinister"],
          ["inenormis proceritas,", "within bounds|not excessive|moderate|unexaggerated|well-proportioned|not overgrown|reasonable|neither too much & height|tallness|stature|length|size", "nom"],
          ["succulenta gracilitas,", "juic*|full of sap|firm|well-fed|fleshy|sappy|plump|solid & slender*|slimness|thinness|leanness|fineness|delicacy|a slight build", "nom"],
          ["rubor temperatus,", "colour|color|redness|flush|ruddiness|bloom|complexion & kept in measure|temperate|moderate|measured|restrained|balanced|just right|neither too much", "nom"],
        ]),
        S("‘hair fair and unstudied, eyes grey indeed but watchful and flashing in their look, altogether like an eagle’s, a face in bloom whichever way it turns, a handsome and unrehearsed walk.’", [
          ["flavum et inaffectatum capillitium,", "fair|blond|yellow|golden|light & and & unstudied|unaffected|natural|artless|without arrangement|uncontrived|plain|not got up & hair|locks", "nom", "capillitium is a late word for a whole head of hair, not a single lock"],
          ["oculi caesii quidem sed vigiles", "eye* & grey|light|steel-coloured|steel-colored|pale & indeed|it is true|to be sure|certainly|admittedly & but & watchful|alert|keen|wakeful|wide awake|lively|sharp", "nom"],
          ["et in aspectu micantes,", "and & look|glance|sight|appearance|regard & flash*|sparkl*|gleam*|glitter*|shin*|glint*|quiver*|dart*", "pa"],
          ["prorsus aquilini,", "altogether|absolutely|downright|quite|exactly|entirely|just & eagle*|aquiline|hawk*", "nom"],
          ["os quoquoversum floridum,", "face|mouth|countenance|features & whichever way|every way|whichever side|in every direction|whatever way it turns|from any angle|all round & bloom*|flourishing|fresh|rosy|flower*|bright", "nom"],
          ["speciosus et immeditatus incessus.", "handsome|fine|good-looking|striking|comely|splendid|showy & and & unrehears*|unstudied|unpremeditated|natural|artless|without affectation|not practised|not practiced|unforced & walk|gait|carriage|step|bearing|way of walking", "nom"],
        ]),
      ],
      "She reads his whole body like an inventory, and the word she uses for how exactly he matches the standard is execrabiliter — damnably. The compliment has a hook in it."),

    P("ga-2-p5", 4, "I Brought You Up Myself", "Apuleius", "Metamorphoses 2.3", "c. AD 170", "f",
      "The woman turns out to be Byrrhena, foster-sister to his mother, who nursed him as a child and would very much like him to come and stay.",
      [
        S("And she added: ‘I brought you up, Lucius, with these very hands of mine — why not? I was the partner of your mother not only in blood but in nursing too; for we are both sprung from the family of Plutarch, and we drank from the same nurse at the same time, and we grew up together in the bond of sisterhood: nor does anything else separate us than rank, in that she made a most distinguished marriage and I a private one.", [
          ["Et adiecit Ego te, O Luci, meis istis manibus educavi;", "and & add*|went on|continu*|put in|said further & i|me & you & lucius|luci & my|mine & these|those|the & hand* & brought up|rear*|rais*|nurs*|bred|educat*|fed|fetch* up", "pf"],
          ["quidni?", "why not|of course|indeed|how not|naturally", "quest"],
          ["Parentis tuae non modo sanguinis, verum alimoniarum etiam socia;", "mother|parent & your & not only|not merely|not just & blood|birth|kinship|descent & but & nursing|suckling|nourishment|feeding|rearing|bringing up|the nurse & too|also|as well|even & partner|sharer|companion|associate|fellow|comrade", "nom"],
          ["nam et familia Plutarchi ambae prognatae sumus,", "for|since & and|both & family|house|line|stock|clan & plutarch & both|the two of us & sprung|descend*|born|com*|cam*|issu*|bred|got our birth", "pf", "Lucius claims descent from Plutarch on his mother's side at the start of the novel"],
          ["et eandem nutricem simul bibimus,", "and & same|one & nurse|nursing woman & at the same time|together|side by side|at once|both & drank|drink*|suckl*|fed|nursed|took milk", "pf"],
          ["et in nexu germanitatis una coaluimus:", "and & bond|tie|knot|link|union|connection & sisterhood|a sister*|being sisters|kinship|brotherhood|blood|family & together|as one|side by side|in one|jointly & grew|grow*|coalesc*|knit*|were reared|united|came together|bound", "pf"],
          ["nec aliud nos quam dignitas discernit,", "nor|not & anything|else|other & us & than & rank|standing|station|dignity|position|status|degree & separat*|divid*|distinguish*|set* apart|mark* off|tell* apart|keep* apart", "pres"],
          ["quod illa clarissimas, ego privatas nuptias fecerimus.", "in that|because|since|seeing that & she & most distinguished|most illustrious|most brilliant|very grand|of the highest rank|most splendid & i & private|ordinary|modest|unassuming|plain|humble|obscure & marriage|match|wedding|nuptials & made|mak*|contract*|enter*|took|form*", "pf"],
        ]),
        S("‘I am that Byrrhena, whose name you perhaps retain, quite often repeated among your tutors. Come, then, to my hospitality with confidence — no, rather, truly to what is already your own household.’", [
          ["Ego sum Byrrhaena illa,", "i|me & am|is & byrrhena|byrrhaena & that|the", "pres"],
          ["cuius forte saepicule nomen", "whose|of whom|her & perhaps|maybe|it may be|by chance|possibly & often|many a time|frequently|not seldom & name", "gen", "saepicule again, the diminutive adverb Apuleius used in Book 1"],
          ["inter tuos frequentatum educatores retines.", "among|amongst|in the company of|with & your & repeat*|frequent*|often mention*|much used|spoken of|constantly heard|familiar & tutor*|teacher*|those who brought you up|educator*|guardians|instructors|nurses & retain*|remember*|keep*|hold*|recall*|carr*|still have", "pres"],
          ["Accede itaque hospitium fiducia,", "com*|approach*|go to|accept|enter|draw near|betake yourself|make free & then|so|therefore|accordingly & hospitality|welcome|lodging|house|home|entertainment & confiden*|trust|boldly|assurance|freely|without hesitation", "imp"],
          ["immo vero iam tuum proprium Larem.", "no|rather|nay|indeed & truly|really|in fact|downright & already|now|by rights & your|yours & own|proper|personal & household|home|house|hearth", "acc"],
        ]),
      ],
      "Byrrhena arrives with a complete genealogy, a shared wet nurse and an invitation. She is the only person in Hypata who means Lucius any good, and he is about to turn her down."),

    P("ga-2-p6", 4, "I Cannot Leave My Host", "Apuleius", "Metamorphoses 2.3", "c. AD 170", "f",
      "Lucius declines, politely and fatally: he cannot abandon Milo without a complaint against him. They reach her house as they argue.",
      [
        S("To this I, the blush having by now been dispersed by the very delay of the conversation, said: ‘Far be it, mother, that I should desert my host Milo without any complaint against him; but certainly, what can be brought about with my duties kept whole, I shall see to diligently: as often as a reason for this journey comes up, there is never a time when I do not turn in at your house.’", [
          ["Ad haec ego,", "to this|at this|in answer|in reply|to that & i|me", "nom"],
          ["iam sermonis ipsius mora rubore digesto,", "now|already|by then & conversation|talk|speech|the exchange|words & itself|the very|that same & delay|pause|length|time taken|lapse|interval & blush|redness|flush|colour|color|crimson & dispers*|dispell*|gone|work* off|settl*|cleared|digest*|died away|broken up", "abs"],
          ["Absit inquam Parens,", "far be it|god forbid|heaven forbid|let it not be|away with the thought|perish the thought & said|say|answer*|repl*|told & mother|parent", "opt"],
          ["ut Milonem hospitem sine ulla querela deseram;", "that|lest|as to & milo & host|landlord|the man who took me in & without & any|a single|whatever & complaint|grievance|quarrel|reproach|fault to find & desert*|abandon*|leav*|forsak*|quit*|walk* out|throw* over", "res"],
          ["sed plane quod officiis integris potest effici,", "but & certainly|clearly|plainly|of course|to be sure|obviously & what|that which|whatever & dut*|obligation*|courtes*|proper conduct|what i owe & whole|intact|unbroken|unimpaired|undamaged|unviolated & can|be|is possible|may & brought about|done|arrang*|manag*|accomplish*|effect*|achiev*|contriv*", "pres"],
          ["curabo sedulo:", "see to|attend to|take care|look after|manage|arrange|make sure & diligent*|careful*|assiduous*|attentive*|painstaking*|zealous*|industrious*", "fut"],
          ["quoties itineris huius ratio nascetur,", "as often as|whenever|every time|how often & journey|road|travel*|way|trip & this & reason|occasion|cause|ground|account|a case|an excuse|pretext & com* up|aris*|be born|spring*|present itself|offer*|occur*|turn* up", "fut"],
          ["numquam erit ut non apud te devertar.", "never & will be|shall be|is & that|when & not & you|your house|your place|at yours & turn in|put up|stay*|lodg*|stopp*|break my journey|com* down|be a guest", "res"],
        ]),
        S("While we wrangle over this and talk of this kind, with very few steps completed we arrive at the house of Byrrhena.", [
          ["Dum hunc et huiusmodi sermonem altercamur,", "while|as|when & this & and & of this kind|such|of that sort|the like|suchlike|similar & talk|conversation|speech|discussion|argument|words & wrangl*|argu*|disput*|bandy|squabbl*|debat*|contend*|went back and forth", "pres"],
          ["paucis admodum confectis passibus", "few|a handful|hardly any & quite|very|remarkably|exceedingly|only & complet*|accomplish*|cover*|made|taken|finish*|got through|walk* & step*|pace*|strides", "abs"],
          ["ad domum Byrrhaenae pervenimus.", "house|home|dwelling|place & byrrhena|byrrhaena & arriv*|reach*|com*|cam*|got to|attain*|mak* our way", "pf"],
        ]),
      ],
      "He refuses the one safe house in Hypata on a point of etiquette, and stays with the man whose wife is a witch. The reason he gives is that Milo has not given him cause to complain."),

    P("ga-2-p7", 4, "The Winged Victories", "Apuleius", "Metamorphoses 2.4", "c. AD 170", "f",
      "The entrance hall, with a winged goddess at each corner balanced on a rolling ball, and a Diana in Parian marble at the centre of it all.",
      [
        S("Entrance halls far the most beautiful were raising up statues on columns standing four ways at each of the corners — figures of the goddess of the palm, who with their wings unfolded, without a step, just skimming the unstable footing of a rolling ball with dewy soles, do not cling so as to stay, and are already believed to be flying.", [
          ["Atria longe pulcherrima", "hall*|atrium|court*|forecourt* & far|much|easily|a long way & most beautiful|loveliest|finest|handsomest|very beautiful|splendid", "nom"],
          ["columnis quadrifariam per singulos angulos stantibus", "column*|pillar* & four ways|in four directions|fourfold|on four sides|four of them|in four places & each|every|the several & corner* & stand*|stood|set|plac*|rising|upright|posted", "abs"],
          ["attolerabant statuas,", "rais*|lift*|hold* up|bor*|bear*|support*|carri*|elevat*|upheld|uphold & statue*|figure*|image*", "impf"],
          ["palmaris deae facies,", "palm|victory|the prize & goddess & figure*|faces|likeness*|forms|shapes|images|representations", "app", "the goddess with the palm is Victory, shown winged and balanced on a globe"],
          ["quae pinnis explicitis sine gressu,", "who|which|that & wing*|feather*|pinion* & unfold*|spread|outstretched|open*|extended|unfurl*|display* & without & step|stepping|walking|a stride|footfall|moving their feet", "abs"],
          ["pilae volubilis instabile vestigium plantis roscidis delibantes,", "ball|globe|sphere|orb & rolling|turning|revolving|spinning|unstable & unstable|unsteady|shifting|insecure|precarious|wobbling & footing|foothold|footprint|surface|tread|resting place & sole*|foot|feet|toes & dew*|moist|wet|glistening & skim*|graz*|touch*|brush*|sipp*|tasting|lightly tak*", "pa"],
          ["nec ut maneant inhaerent,", "not|nor|neither & so as|in order|that & stay*|remain*|hold*|keep their place|stand|stop & cling*|stick*|adher*|rest*|hold on|fasten*|attach*", "pres"],
          ["et iam volare creduntur.", "and & already|now|at any moment & fl*|on the wing & believ*|think*|suppos*|seem*|are taken|look as though|one would say", "pres"],
        ]),
        S("Look — Parian stone made into a Diana holds the balanced midpoint of the whole place, a figure perfectly brilliant, blown back in its clothing, lively in its running forward, meeting those coming in, and to be revered for the majesty of the divinity.", [
          ["Ecce lapis Parius in Dianam factus", "look|behold|see|there|here & stone|marble|rock & parian|of paros & diana & made|wrought|turn*|work*|fashion*|carv*|shap*|cut", "pp"],
          ["tenet libratam totius loci medietatem,", "hold*|occup*|keep*|command*|take*|possess* & balanc*|poised|level|evenly weighed|in equilibrium|measured|exact & whole|entire|all & place|space|room|hall|area & midpoint|middle|centre|center|midst", "pres"],
          ["signum perfecte luculentum,", "figure|statue|image|work|piece & perfect*|utterly|completely|absolutely|entirely|thoroughly & brilliant|bright|splendid|dazzling|shining|lustrous|gleaming|magnificent", "app"],
          ["veste reflatum,", "cloth*|garment*|dress|robe|drapery & blown|billow*|swept back|streaming|flung back|puffed out|caught by the wind", "pp"],
          ["procursu vegetum,", "forward rush|onward movement|advance|stride|charge|running|a step forward & lively|vigorous|brisk|full of life|animated|energetic|alert|quick", "acc"],
          ["introeuntibus obvium", "those coming in|people entering|visitors|whoever enters|the entering|newcomers & meeting|facing|confronting|in the way|to meet|turned toward", "acc"],
          ["et maiestate numinis venerabile:", "and & majesty|grandeur|dignity|awe|greatness|sovereignty & divinit*|godhead|the deity|the god|divine power|the goddess & revered|venerable|awe-inspiring|worthy of worship|commanding reverence", "acc"],
        ]),
      ],
      "Everything in this hall is described as on the point of movement: the Victories are about to fly, the Diana is already running. Statues about to walk were exactly what Lucius imagined in chapter one."),

    P("ga-2-p8", 4, "The Dogs in Stone", "Apuleius", "Metamorphoses 2.4", "c. AD 170", "f",
      "The hounds flanking the goddess, carved so well that Apuleius dares you to say they are not barking, and their front feet already off the ground.",
      [
        S("Dogs guard the goddess’s flanks on either side, which dogs were themselves stone too; for these, the eyes threaten, the ears stand stiff, the nostrils gape, the mouths rage; and if from somewhere nearby a barking should break in, you will think that it comes out of the jaws of the stone.", [
          ["canes utrimquesecus deae latera muniunt,", "dog*|hound* & on either side|both sides|on each side|either hand|on both flanks & goddess & flank*|side*|wing* & guard*|protect*|defend*|cover*|fortifi*|watch*|flank*|ward*", "pres"],
          ["qui canes et ipsi lapis erant;", "which|and these|who|that & dog*|hound* & too|also|as well & themselves|for their part|likewise & stone|marble|rock & were", "impf"],
          ["his oculi minantur,", "these|in them|their|on them & eye* & threaten*|menac*|glare*|are full of threat|promis* danger", "pres"],
          ["aures rigent,", "ear* & stand stiff|stiffen*|are stiff|prick*|erect|rigid|upright|stand up", "pres"],
          ["nares hiant,", "nostril*|nose* & gap*|open*|flar*|yawn*|wide|are spread", "pres"],
          ["ora saeviunt", "mouth*|jaw*|face*|muzzle* & rag*|are savage|snarl*|are fierce|are wild|fury|look savage|are ferocious", "pres"],
          ["et sicunde de proximo latratus ingruerit,", "and & if from somewhere|if from anywhere|should from some quarter|if from any side & nearby|close at hand|near|the neighbourhood|the neighborhood|hard by|just beside & bark*|baying|howling & break* in|burst*|com*|cam*|fall*|rush*|assail*|strike*|aris*|set up", "futpf"],
          ["eum putabis de faucibus lapidis exire,", "it|that|the sound & think*|suppos*|believ*|imagin*|reckon*|take it|will swear & jaw*|throat*|gullet*|mouth* & stone|marble|rock & com*|cam*|issu*|go*|went|emerg*|proceed*", "inf"],
        ]),
        S("And — in which that outstanding sculptor displayed the highest specimen of his craftsman’s work — with the dogs raised steeply into the chest, their hind feet stand firm, their front ones run.", [
          ["et, in quo summum specimen operae fabrilis", "and & in which|wherein|in this|where & highest|supreme|greatest|topmost|crowning|the finest & specimen|example|proof|token|sample|display|evidence|mark & work|workmanship|labour|labor|craft|handiwork & craftsman*|of the craft|workman*|artisan*|a maker*|skilled", "acc"],
          ["egregius ille signifex prodidit,", "outstanding|excellent|remarkable|distinguished|admirable|superb|that fine & that|the & sculptor|image-maker|statuary|figure-maker|artist|carver & display*|show*|brought out|reveal*|exhibit*|betray*|gav* proof|put forth", "pf", "signifex is a word Apuleius seems to have coined for a maker of signa, statues"],
          ["sublatis canibus in pectus arduis", "rais*|lift*|rear*|up|upreared & dog*|hound* & chest|breast|forequarters & steep*|high|sheer|upright|aloft|rearing|towering", "abs"],
          ["pedes imi resistunt,", "foot|feet|paw* & hind|lowest|back|rear|hinder|lower & hold*|stay*|rest*|keep their footing|plant*|remain*|are fixed|stand", "pres"],
          ["currunt priores.", "run*|racing|dash*|bound*|gallop*|mov* & front|fore|the forefeet|first|forward", "pres"],
        ]),
      ],
      "The back feet are planted and the front feet are already running. It is a joke about sculpture, and also the exact thing a Hypata dog would do if the magic were real."),

    P("ga-2-p9", 4, "Fruit Carved in Stone", "Apuleius", "Metamorphoses 2.4", "c. AD 170", "f",
      "Behind the goddess the marble rises into a grotto, with vines and apples and grapes cut so well that you would try to pick them.",
      [
        S("Behind the goddess’s back a rock rises up in the manner of a cave, with mosses and grasses and leaves and twigs, and here and there vine shoots and little trees elsewhere, flowering out of the stone: within, the shadow of the statue shines from the brightness of the marble.", [
          ["Pone tergum deae saxum insurgit in speluncae modum,", "behind|at the back of|beyond & back & goddess & rock|stone|crag|marble & ris*|swell*|go* up|rear*|tower*|climb*|lift* & cave|cavern|grotto|hollow & manner|likeness|form|shape|fashion|way|style", "pres"],
          ["muscis et herbis et foliis et virgulis", "moss*|lichen* & and & grass*|herb*|plant*|greenery & and & leaf|leaves|foliage & and & twig*|shoot*|sprig*|switch*|withes|slender branch*", "abs"],
          ["et sicubi pampinis et arbusculis alibi", "and & here and there|in places|wherever|if anywhere|in one place|somewhere & vine*|tendrils & and & little tree*|small tree*|saplings|shrub*|bushes & elsewhere|in another place|in other places|further off", "abs"],
          ["de lapide florentibus:", "stone|marble|rock & flower*|blossom*|blooming|bursting|flourishing|sprouting", "pa"],
          ["splendet intus umbra signi de nitore lapidis.", "shin*|gleam*|glow*|is bright|glitter*|glisten*|radiant & within|inside|in there|in the hollow & shadow|shade|reflection|the dark shape & statue|figure|image|the goddess|the piece & brightness|sheen|polish|lustre|luster|gleam|shine|glossiness & stone|marble|rock", "pres"],
        ]),
        S("Under the furthest edge of the rock apples and grapes hang down, most skilfully polished, which art, the rival of nature, has set out as like as can be to the truth; you would think that some of them could be plucked from there for eating, when the new-wine autumn has breathed a ripe colour on them.", [
          ["Sub extrema saxi margine", "under|beneath|below & furthest|outermost|lowest|extreme|the far|the very & rock|stone|crag|marble & edge|margin|rim|lip|brink|border|verge", "prep"],
          ["poma et uvae faberrime politae dependent,", "apple*|fruit* & and & grape*|bunch*|cluster* & most skilful*|most skillful*|most expert*|with the greatest craft|masterly|exquisitely|with high art & polish*|finish*|smooth*|work*|burnish*|wrought & hang*|hung|depend*|dangl*|droop*|suspend*", "pres"],
          ["quas ars aemula naturae veritati similes explicuit;", "which|that & art|craft|skill|artistry & rival|vying|competing|emulating|a match|challenging & nature & truth|reality|the real thing|life|the originals & like|similar|resembling|the image & set out|display*|unfold*|work* out|produc*|present*|brought out|laid out|render*", "pf"],
          ["putes ad cibum inde quaedam,", "think*|suppos*|believ*|imagin*|fanc*|say|reckon* & eating|food|a meal|the table|to eat & from there|thence|from it|off it|from the rock & some|certain|a few|several|one or two", "cond"],
          ["cum mustulentus autumnus maturum colorem afflaverit,", "when|once|as soon as|after & must|wine|vintage & autumn & ripe|mellow|mature & colour|color|hue|tint|bloom|shade & breath*|blow*|puff*|exhal*|wafted|brought|bestow*|laid", "futpf", "mustulentus is Apuleius' own adjective: autumn smelling of the new must"],
          ["posse decerpi,", "can|could|be able|be possible|might & pluck*|pick*|gather*|cull*|taken|pull* off|crop*", "inf"],
        ]),
      ],
      "Carved fruit you would try to eat, and carved dogs you would swear were barking. The whole hall is about art that is on the point of becoming real, in a town where Lucius believes it already has."),

    P("ga-2-p10", 4, "Actaeon Already a Stag", "Apuleius", "Metamorphoses 2.4", "c. AD 170", "f",
      "In the leaves above the pool, the sculptor has put Actaeon, caught mid-change, watching the goddess bathe. The warning could not be plainer, and Lucius admires the workmanship.",
      [
        S("And if you bend over and look at the spring, which, running about at the goddess’s foot, is set quivering into a gentle wave, you will believe that those clusters hanging there as in the country lack, among the rest of their truth, not even the service of movement.", [
          ["et si fontem,", "and & if & spring|fountain|pool|water|stream|font", "acc"],
          ["qui deae vestigio discurrens", "which|that & goddess & foot|feet|footprint|step|base & run*|ran|coursing|racing|flowing|darting|playing|scurrying|spreading", "pa"],
          ["in lenem vibratur undam,", "gentle|soft|smooth|light|easy|mild|quiet & quiver*|ripple*|shak*|shimmer*|trembl*|stirr*|vibrat*|is agitated & wave|ripple|swell|water|undulation", "pres"],
          ["pronus aspexeris,", "bend*|leaning|stoop*|bent|bowing|lean* over|head down|forward & look*|gaz*|glanc*|peer*|see|view*|inspect*", "futpf"],
          ["credes illos ut rure pendentes racemos", "believ*|think*|suppos*|will swear|imagin*|be convinc* & those|the & as|like & country|countryside|a field|the fields|out of doors|a vineyard & hang*|hung|dangl*|depend*|droop*|suspend* & cluster*|bunch*|grape*|racemes", "fut"],
          ["inter cetera veritatis nec agitationis officio carere.", "among|amid|along with|besides|in addition to & rest|the other things|everything else|the remaining qualities|all else & truth|reality|lifelikeness|the real|resemblance & nor|not|neither & movement|motion|stirring|agitation|swaying|being moved & service|function|duty|office|part|the work & lack*|want*|be without|miss*|fail of|go without|be deprived", "inf"],
        ]),
        S("Amid the middle foliage of the stone, Actaeon, thrust up toward the goddess with a curious gaze, already beastlike into a stag, is seen in the rock and in the spring at the same time, waiting for Diana as she is about to bathe.", [
          ["Inter medias frondes lapidis Actaeon", "amid|among|between|in & middle|midst|mid & foliage|leaves|leafage|branches|greenery & stone|marble|rock & actaeon", "nom"],
          ["curioso obtutu in deam sursum proiectus,", "curious|inquisitive|prying|eager|peering|nosy & gaze|look|stare|eyes|regard & goddess & up|upward*|above|aloft|on high & thrust|lean*|project*|stretch*|craning|flung|pushed|jutting|str*ining", "pp", "curiosus again, this time carved into the wall of the room Lucius is standing in"],
          ["iam in cervum ferinus", "already|now|at this point & stag|deer|hart & beast*|wild|animal|brutish|savage|bestial", "nom"],
          ["et in saxo simul et in fonte", "and & rock|stone|marble & at the same time|at once|both|together|alike & and & spring|fountain|pool|water|font", "prep"],
          ["loturam Dianam opperiens visitur.", "about to bathe|bathing|going to bathe|at her bath|to wash|as she bathes & diana & wait*|await*|look* for|watch* for|expecting|bid* & seen|appear*|shows|is visible|one sees", "pres"],
        ]),
      ],
      "Actaeon was turned into a stag and torn apart by his own hounds for looking at what he should not. Byrrhena has hung the story in her hall, and in a moment she will spell out the warning in words."),

    P("ga-2-p11", 4, "Beware of Pamphile", "Apuleius", "Metamorphoses 2.5", "c. AD 170", "f",
      "Byrrhena clears the room and tells him plainly who his host’s wife is, and what she can do.",
      [
        S("While, searching over these things again and again, I am exceedingly delighted, Byrrhena says: ‘All that you see is yours’ — and with that she orders all the rest to withdraw for a private conversation. When they had all been dispersed: ‘By this goddess,’ she said, ‘dearest Lucius, how anxiously I fear for you, and how I long, as for my own pledge, that provision should be made well in advance;", [
          ["Dum haec identidem rimabundus eximie delector,", "while|as|when & these|it all|them & again and again|repeatedly|over and over|time and again|continually & search*|poring|examin*|prying|scrutinis*|scrutiniz*|exploring|peering|going over & exceeding*|extremely|greatly|immensely|hugely|uncommonly|intensely & delight*|am pleased|enjoy*|take pleasure|charm*|am taken|revel*", "pres", "rimabundus, ‘busy prying’, appears to be another Apuleian coinage"],
          ["Tua sunt ait Byrrhaena Cuncta quae vides ;", "your*|belong to you & said|say|tell*|told|remark*|put in & byrrhena|byrrhaena & all|everything|the whole & which|that|what & see|look at|behold*|are looking at", "pres"],
          ["et cum dicto ceteros omnes sermone secreto decedere praecipit.", "and & with that|at that|as she spoke|saying this|with these words|thereupon & rest|the others|everybody else & all & conversation|talk|a word|speech|an interview & private|secret|confidential|apart|a word alone & withdraw|withdrew|leav*|left|go*|went|depart*|retir*|mov* off|clear out & order*|bid*|tell*|told|command*|direct*", "pres"],
          ["Quibus dispulsis omnibus,", "whom|these|them|they & dispers*|scatter*|driven off|sent away|cleared|broken up|got rid|shoo*|pack* off & all|every one|the whole lot", "abs"],
          ["Per hanc inquit Deam, O Luci carissime,", "by & this & said|say|told|declar*|went on|urg* & goddess & lucius|luci & dearest|most dear|my dear|beloved|very dear", "voc"],
          ["ut anxie tibi metuo", "how|as|in what way & anxious*|uneasi*|nervous*|with anxiety|fearful*|worri*|apprehensive* & you & fear*|am afraid|dread*|tremble|am alarmed", "pres"],
          ["et ut pote pignori meo longe provisum cupio;", "and & how|as & as|seeing you are|since you are|inasmuch|being & pledge|darling|charge|my own|treasure|ward & my|mine & far|well|long & provid*|provision|foresee*|look* ahead|see to|guard*|forestall*|taken care & long*|desir*|wish*|want*|am eager|yearn*", "pres"],
        ]),
        S("‘beware for yourself, but beware strongly, of the evil arts and criminal enticements of that Pamphile, who is married to that Milo whom you call your host: she is believed to be a witch of the first name and a mistress of every graveside incantation, who, by breathing on twigs and little stones and trifles of that kind, knows how to sink all this light of the starry world into the depths of Tartarus and into ancient chaos.", [
          ["cave tibi, sed cave fortiter,", "beware|take care|look out|be on your guard|watch out|mind|have a care & you|yourself & but & strong*|mightily|hard|earnestly|thoroughly|with all your might|stoutly|seriously", "imp"],
          ["a malis artibus et facinorosis illecebris Pamphiles illius,", "evil|wicked|bad|black|vile|malign & art*|craft*|practices|skills|devices & and & criminal|wicked|villainous|outrageous|felonious|monstrous|vicious & enticement*|lure*|allurement*|attractions|charms|baits|seductions|wiles & pamphile|pamphiles & that|the", "prep"],
          ["quae cum Milone isto, quem dicis hospitem, nupta est:", "who|that & milo & that|this|the & whom|that & call*|say*|nam*|describ*|speak of|term* & host|landlord|the man you lodge with & married|wedded|is the wife", "pf"],
          ["maga primi nominis et omnis carminis sepulchralis magistra creditur,", "witch|sorceress|enchantress|magician|wise woman & first|foremost|leading|top & name|reputation|rank|standing|renown & and & every|all|the whole range of & incantation*|spell*|charm*|song*|chant*|enchantment* & graveside|grave|tomb|sepulchral|burial|funeral|of the dead & mistress|expert|adept|teacher|past master|authority & believ*|held|reckon*|said|thought|reputed|accounted|is taken", "pres"],
          ["quae surculis et lapillis et id genus frivolis inhalatis", "who|that & twig*|shoot*|sprig*|sticks|small branch* & and & pebble*|stone* & and & that kind|of that sort|the like|suchlike|such & trifl*|worthless things|odds and ends|rubbish|trash|nothings|paltry things & breath*|blown|blowing|exhal*|puff*|whisper* on|br*ath* upon", "abs"],
          ["omnem istam lucem mundi sideralis", "all|the whole|every bit & this|that|the & light & world|universe|firmament|sky|heaven* & starry|of the stars|star-filled|astral|starlit", "acc"],
          ["imis Tartari et in vetustum chaos submergere novit.", "depth*|lowest|bottom|the pit|inmost|the deepest parts & tartarus|hell|the underworld & and & ancient|old|primeval|antique|immemorial & chaos|the void|the original confusion & sink*|plung*|drown*|submerg*|bur*|send* down|thrust* down|overwhelm* & know*|knew|can|is able|has the power|understands how", "pf"],
        ]),
      ],
      "The warning is as specific as a warning can be: the name, the address, the marriage, and the range of her powers. Lucius will hear all of it as a recommendation."),

    P("ga-2-p12", 4, "She Burns Forever", "Apuleius", "Metamorphoses 2.5", "c. AD 170", "f",
      "What Pamphile does to young men who attract her, and to the ones who do not oblige her. Byrrhena finishes by telling Lucius he is exactly her type.",
      [
        S("‘For as soon as she has caught sight of any young man of handsome form, she is taken by his charm, and at once twists both her eye and her mind upon him: she sows flatteries, she invades his spirit, she binds him with the everlasting fetters of a deep love.", [
          ["Nam simul quemque conspexerit speciosae formae iuvenem,", "for|since & as soon as|the moment|once|whenever|no sooner & any|whatever|some|every & caught sight|see*|saw|set eyes|spott*|notic*|mad* out|laid eyes & handsome|beautiful|fine|good-looking|comely|striking|splendid|shapely & form|figure|looks|appearance|shape|beauty & young man|youth|lad|young fellow", "futpf"],
          ["venustate eius sumitur", "charm|beauty|loveliness|attractiveness|grace|comeliness & his & taken|caught|seiz*|captivat*|carried away|smitten|gripp*|won|overcome", "pres"],
          ["et illico in eum et oculum et animum detorquet:", "and & at once|immediately|straight away|instantly|on the spot|right away & him & and|both & eye|gaze|look|glance & and & mind|heart|attention|thoughts|desire|soul & twist*|turn*|bend*|direct*|fix*|swing*|wrench*|train*", "pres"],
          ["serit blanditias,", "sow*|scatter*|plant*|spread*|strew*|set*|deal* out & flatter*|blandishment*|coaxing*|sweet words|caresses|endearments|wheedling|charm*", "pres"],
          ["invadit spiritum,", "invad*|assail*|attack*|seiz*|tak*|took|break* into|storm*|overrun|lay* hold & spirit|soul|breath|mind|heart|life", "pres"],
          ["amoris profundi pedicis aeternis alligat.", "love|passion|desire|affection & deep|profound|bottomless|fathomless|boundless & fetter*|shackle*|chain*|bond*|snare*|gyves|trammels & everlasting|eternal|endless|unending|perpetual|undying & bind*|bound|tie*|fasten*|chain*|shackl*|lash*|secur*", "pres"],
        ]),
        S("‘Then she reshapes the less compliant, and those worthless in her disdain, into stones and into cattle and into any animal at all in an instant, but others she simply puts out. These are the things I reckon are to be feared and guarded against for you, trembling as I am: for she burns forever, and you, by your age and your beauty, are fit for her.’ Thus Byrrhena with me, anxious enough.", [
          ["Tunc minus morigeros et viles fastidio", "then|after that|next & less|not very|insufficient* & complian*|obliging|obedient|accommodating|yielding|willing|tractable & and & worthless|cheap|of no account|contemptible|good for nothing|paltry & disdain|contempt|scorn|loathing|distaste|her disgust|fastidiousness", "acc"],
          ["in saxa et in pecua et quodvis animal puncto reformat,", "stone*|rock*|boulder* & and & cattle|beast*|livestock|herd*|sheep & and & any|whatever|whatsoever|every kind of & animal|creature|beast|living thing & in an instant|in a moment|on the spot|at a stroke|in a flash|at once & reshap*|transform*|chang*|turn*|remak*|remould*|remold*|refashion*|convert*", "pres"],
          ["alios vero prorsus extinguit.", "other*|some|the rest & indeed|but|truly|however|while & simply|outright|absolutely|downright|utterly|altogether|just|straight & put* out|extinguish*|destroy*|kill*|wip* out|snuff*|do* away|annihilat*|blot* out", "pres"],
          ["Haec tibi trepido et cavenda censeo:", "these|this|such things & you & trembl*|in alarm|fearful*|frightened|nervous|anxious*|quaking|apprehensive & and & guard* against|to be feared|beware|avoid*|watch* out|shunn*|take care|be on guard & reckon*|judg*|think*|hold*|consider*|am of the opinion|deem*|advis*", "pres"],
          ["nam et illa urit perpetuum", "for|since & both|and|indeed & she|that woman & burn*|is on fire|blaz*|is aflame|is alight|is consumed|smoulder*|smolder* & forever|perpetual*|everlasting*|without ceasing|always|endless*|unceasing*", "pres"],
          ["et tu per aetatem et pulchritudinem capax eius es.", "and & you & age|youth|years|your time of life & and & beauty|good looks|handsomeness|comeliness|loveliness & fit|suited|capable|a match|the very thing|just what she wants|able to take|apt|liable", "pres"],
          ["Haec mecum Byrrhaena satis anxia.", "this|these things|so much|thus & with me|to me|at me & byrrhena|byrrhaena & enough|quite|sufficient*|pretty|rather|very & anxious*|worri*|uneasi*|troubl*|concerned|alarmed", "nom", "the verb of speaking is left out again, as it was at the end of Aristomenes' tale"],
        ]),
      ],
      "Byrrhena ends by telling him he is exactly the kind she picks. Lucius will spend the next chapter deciding that this is the best news he has had since arriving."),

    P("ga-2-p13", 4, "Headlong into the Pit", "Apuleius", "Metamorphoses 2.6", "c. AD 170", "f",
      "The warning has the opposite of its intended effect. Lucius breaks away from his aunt and runs back to Milo’s house, talking to himself all the way.",
      [
        S("But I, curious in any case, as soon as I heard that always longed for name of the magic art, was so far from caution about Pamphile that I was even eager of my own accord to entrust myself to such a schooling, and at a generous fee too, and to fling myself clean into the very pit at a quick leap.", [
          ["At ego curiosus alioquin,", "but|yet|however|and & I & curious|inquisitive|prying|nosy|eager to know & in any case|anyway|as it was|besides|naturally|as ever|by nature|at any rate", "nom"],
          ["ut primum artis magicae semper optatum nomen audivi,", "as soon as|the moment|once|when|no sooner & art|craft|practice & magic* & always|ever|forever & longed for|desired|wished for|hoped for|coveted|sought & name|word & hear*", "pf"],
          ["tantum a cautela Pamphiles afui", "so far|so little|so much & caution|wariness|being wary|guarding|care|precaution|avoiding & pamphile* & was|were|kept|am|stood|fell", "pf"],
          ["ut etiam ultro gestirem", "that & even|actually & of my own accord|voluntarily|unprompted|unasked|readily|freely|on my own & eager|long*|yearn*|itch*|keen|desir*|was dying", "res"],
          ["tali magisterio me vel ampla cum mercede tradere", "such|that kind of|this & schooling|instruction|teaching|tuition|training|mastery|tutelage|course & myself & generous|large|ample|handsome|big|substantial|hefty|high & fee|price|payment|charge|cost|wage & entrust*|surrender*|consign*|deliver*|submit*|commit*|yield* & too|as well|at that|into the bargain", "inf"],
          ["et prorsus in ipsum barathrum saltu concito praecipitare.", "and & clean|absolutely|downright|utterly|simply|positively|altogether & pit|abyss|chasm|gulf|the depths & itself|very & leap|jump|bound|spring|plunge & quick|swift|hurried|headlong|rapid|eager|sudden & fling*|hurl*|throw*|plung*|pitch*|cast*|tumbl*|div*", "inf", "barathrum, the pit — Lucius names the danger correctly and runs at it"],
        ]),
        S("In a hurry, then, and frantic in mind, I free myself from her hand as from some chain, and with a hasty ‘Farewell’ added, I fly swiftly off to Milo’s lodging; and while, like a madman, I speed my step, ‘Come now, Lucius,’ I say, ‘wake up and be with yourself: you have the opportunity you prayed for, and you are getting your long wish.’", [
          ["Festinus denique et vecors animi,", "hurry|haste|rush*|hurrying|fast & then|so|at last|finally|in short|accordingly & and & frantic|mad|out of my senses|crazed|wild|beside myself|witless|demented & mind|spirit|wits|heart|soul", "nom"],
          ["manu eius velut catena quadam memet expedio", "hand|grip|grasp|hold & her|of hers & as|like & chain|fetter|shackle|bond|manacle & some|a kind of|a sort of|one|certain & free*|extricat*|disentangl*|loos*|releas*|wrench*|get* clear|wriggl*|break* away & myself", "pres"],
          ["et, Salve propere addito,", "and & farewell|goodbye|good day|greeting|hail & hasty|hurried|quick|rapid|in haste|swift & add*|toss*|thrown in|put in|flung|said", "abs"],
          ["ad Milonis hospitium perniciter evolo;", "milo* & lodging|house|inn|quarters|lodgings|place|home & swift*|quick*|fast|rapidly|at speed|nimbly|briskly & fly|flew|flies|rush*|dash*|dart*|race*|bolt*", "pres"],
          ["ac dum amenti similis celero vestigium,", "and & while|as|whilst & madman|lunatic|one demented|a crazed man|someone deranged|a man out of his mind & like|resembling|as|similar to & speed*|hurry*|quicken*|hasten*|press*|race* & step|pace|footstep*|stride|way|tracks", "pres"],
          ["Age inquam Luci, evigila et tecum esto:", "come|go on|well then|now then|on then & say|said|cry|cried|tell*|told & lucius|luci & wake|awake|rouse & and & be|stay|keep & yourself|your wits", "imp"],
          ["habes exoptatam occasionem", "have|hold|got & longed for|prayed for|wished for|hoped for|desired|sought|dreamed of|coveted & opportunity|chance|occasion|opening|moment", "pres"],
          ["et voto diutino potiris.", "and & wish|prayer|vow|longing|desire|hope & long|lasting|old & get*|gain*|obtain*|winning|secur*|possess*|attain*|enjoy*|having", "pres"],
        ]),
      ],
      "Byrrhena told him Pamphile was dangerous; he heard an address. The speech he makes to himself on the way home is the book in miniature — he knows exactly what he is doing and does it faster."),

    P("ga-2-p14", 4, "Try Photis", "Apuleius", "Metamorphoses 2.6", "c. AD 170", "f",
      "The plan, worked out at a run: stay off the wife, respect the husband’s bed, and go to work on the maid.",
      [
        S("Fill your breast with marvellous tales; away with childish terrors; at close quarters, grapple with the thing itself with a will, and refrain, for your part, from an amorous entanglement with the woman of the house, and look up to the marriage bed of honest Milo with reverence; but truly let the maid Photis be sought with all your strength. For she is pretty in shape, playful in manners, and downright pert.", [
          ["Fabulis miris explere pectus,", "tale*|stor*|fable*|narrative*|account* & marvellous|marvelous|wonderful|strange|amazing|extraordinary|astonishing & fill|filling|stuff*|glut*|feed*|sate & breast|heart|chest|mind|soul", "inf"],
          ["aufer, formidines pueriles,", "away|remove|banish|be rid of|get rid|put aside|drop & fear*|terror*|dread*|frights|alarm* & childish|boyish|of a child|childlike|schoolboy|infantile", "imp"],
          ["comminus cum re ipsa naviter congredere,", "at close quarters|hand to hand|face to face|closely|up close|in person & thing|matter|business|reality|the fact & itself & with a will|energetic*|vigorous*|briskly|actively|hard|strenuous*|in earnest & grappl*|engag*|meet*|join*|tackl*|come to grips|contend*|fight*|take* on", "imp"],
          ["et a nexu quidem venerio hospitis tuae tempera", "and & entanglement|affair|liaison|tie|bond|knot|involvement|connection & indeed|at any rate|certainly|for your part|truly|of course & amorous|love|of venus|sexual|erotic|venereal & hostess|landlady|host|the woman of the house & your & refrain|keep clear|abstain|hold back|steer clear|restrain|keep off|stay away|hold off|spare", "imp"],
          ["et probi Milonis genialem torum religiosus suspice;", "and & honest|upright|good|worthy|decent|respectable & milo* & marriage|marital|nuptial|wedding|bridal|genial & bed|couch & reverence|reverent*|scrupulous*|religious*|piously|with respect|respectful*|awe & look up to|regard|respect|revere|honour|honor|look on|hold in awe|venerat*", "imp"],
          ["verum enimvero Fotis famula petatur enixe.", "but|yet|however|still & truly|indeed|in fact|really|for a fact|assuredly & photis|fotis & maid|servant|maidservant|slave girl|the girl|housemaid|handmaid & sought|seek|go after|pursu*|make for|aim*|courted|chas* & all your strength|earnest*|strenuous*|hard|vigorous*|with effort|might and main|energetic*", "opt"],
          ["Nam et forma scitula et moribus ludicra et prorsus argutula est.", "for|since & shape|figure|form|looks|beauty & pretty|neat|smart|elegant|nice|fine|trim & manner*|character|ways|behaviour|behavior|habits|disposition & playful|sportive|full of fun|frolicsome|merry|given to play|jesting & downright|absolutely|utterly|altogether|simply|positively|thoroughly & pert|witty|clever|lively|sharp|quick witted|arch|saucy", "pres"],
        ]),
        S("In the evening too, when you were giving way to sleep, she led you into the bedroom kindly, and laid you tenderly on the bed, and covered you up quite lovingly, and having kissed your head she betrayed by her face how unwillingly she was leaving, and finally she stopped again and again, looking back. And so, good, happy and auspicious — though it will not be wholesome — let that Photis be tried.", [
          ["Vesperi quoque cum somno concederes,", "evening|last night & too|also|as well|moreover & when|as|after & sleep|rest|slumber & giving way|gave way|retir*|withdraw*|going|went|yield*|surrender*", "cum"],
          ["et in cubiculum te deduxit comiter,", "and & bedroom|chamber|room & you & led|brought|took|show*|conduct*|escort*|usher* & kindly|courteous*|obliging*|graciously|politely|with good grace|pleasant*", "pf"],
          ["et blande lectulo, collocavit,", "and & tenderly|coaxing*|caressing*|soothing*|with soft words|winningly|charmingly|fondly & bed|couch & plac*|laid|put|set*|install*|bestow*|tuck*", "pf"],
          ["et satis amanter cooperuit,", "and & quite|enough|fairly|pretty|sufficient*|rather|well & loving*|affectionate*|fond*|tender*|with love|amorous* & cover*|tuck*|wrapp*|blanket*", "pf"],
          ["et osculato tuo capite quam invita discederet vultu prodidit,", "and & kiss* & your & head & how|what & unwilling*|reluctant*|against her will|loath|grudging* & leav*|left|depart*|went|go|withdraw* & face|look|expression|countenance & betray*|reveal*|show*|gave away|disclos*|let* on|made plain", "pf"],
          ["denique saepe retrorsa respiciens substitit.", "finally|in short|at last|indeed|and then|lastly & often|again and again|repeatedly|many times|more than once|time and again & back|backward*|round|behind|over her shoulder & look*|glanc*|gaz* & stopp*|halt*|paus*|stood still|linger*|check*", "pf"],
          ["Quod bonum felix et faustum itaque,", "which|so|therefore|then|accordingly & good & happy|lucky|fortunate|prosperous & and & auspicious|favourable|favorable|blessed|of good omen|propitious", "nom", "the formula a Roman magistrate used to open public business, borrowed here for a seduction"],
          ["licet salutare non erit,", "though|although|even if|granted & wholesome|healthy|safe|salutary|good for me|sound|beneficial & not & be|is|prove|turn out|it will", "fut"],
          ["Fotis illa temptetur.", "photis|fotis & that|the & tried|try|attempt*|approach*|tackl*|have a go|assay*|sound* out", "opt"],
        ]),
      ],
      "He has drawn up rules for himself, and every one of them is about which woman to approach. Nothing in the speech touches the actual warning, which was about magic."),

    P("ga-2-p15", 4, "The Girl in the Kitchen", "Apuleius", "Metamorphoses 2.7", "c. AD 170", "f",
      "He finds the house empty except for Photis, cooking. The description of the food runs straight into the description of the cook.",
      [
        S("Debating this with myself, I approach Milo’s door and, as they say, I go on foot over to my own motion. Yet I do not find Milo at home, nor his wife, but only my dear Photis.", [
          ["Haec mecum ipse disputans", "this|these things|so|such & with myself|to myself|in my own mind|inwardly & debat*|argu*|discuss*|reason*|turn* over|disput*|talk*", "pa"],
          ["fores Milonis accedo", "door*|gate*|entrance & milo* & approach*|come up|came up|reach*|go* up|arriv*|draw* near", "pres"],
          ["et, quod aiunt, pedibus in sententiam meam vado.", "and & as|what|that which & they say|the saying is|people say|is said|the phrase goes & foot|feet & motion|opinion|view|vote|side|judgement|judgment|proposal & my & go*|went|cross*|walk*|com*|pass*", "pres", "pedibus in sententiam ire is senate procedure: you vote by walking across to the side you back"],
          ["Nec tamen domi Milonem vel uxorem eius offendo,", "not|nor|neither & yet|however|still|though|but & home|the house|indoors & milo* & nor|or & wife & his & find|found|com* upon|meet*|met|run* into|encounter*", "pres"],
          ["sed tantum caram meam Fotidem:", "but|except & only|just|merely|alone|nothing but & dear|darling|beloved|precious & my & photis|fotis|fotidem", "acc"],
        ]),
        S("She was preparing for her people meat chopped fine for stuffing, and flesh cut into little pieces, and a dish of juicy fare, and — what I was already divining from there by my nostrils — a quite exceedingly tasty tuccetum. She herself was neatly dressed in a linen tunic and girded rather high up, just under her breasts, with a bright red band.", [
          ["suis parabat viscum fartim concisum", "her people|her own|her masters|her folk|the household|her master and mistress & prepar*|getting ready|mak*|fixing|cook*|was getting & meat|flesh|forcemeat|innards|offal|mince & chopp*|cut|minc*|hash*|shredd* & fine|stuffing|small|finely|for forcemeat", "impf"],
          ["et pulpam frustatim consectam", "and & flesh|pulp|lean meat|fillet|cut meat & piece*|bits|morsels|chunks|gobbets|scraps & cut|carv*|sliced|chopp*|hack*|divid*", "pp"],
          ["et abacum pascuae iurulentae", "and & dish|tray|platter|board|sideboard|salver & food|fare|victuals|provisions|feed|pasture & juicy|in gravy|stewed|with sauce|soupy|broth*|rich", "acc"],
          ["et quod naribus iam inde ariolabar, tuccetum perquam sapidissimum.", "and & which|what & nose|nostrils|smell & already|by now|even then & from there|thence|from it|from where I stood & divin*|guess*|prophes*|forecast*|foretold|told|scent*|predict* & tuccetum|spiced meat|potted meat|sausage|savoury|hash & exceedingly|very|most|quite|thoroughly|uncommonly & tasty|savoury|savory|delicious|flavour*|flavor*|appetizing", "impf"],
          ["Ipsa linea tunica mundule amicta", "she|herself|the girl & linen & tunic|shift|dress|gown & neatly|smartly|trimly|daintily|prettily|cleanly & dress*|clad|wrapp*|robed|wearing|clothed|girt", "pp"],
          ["et russea fasceola praenitente altiuscule sub ipsas papillas succinctula,", "and & red|russet|scarlet|reddish|crimson & band|sash|girdle|ribbon|belt|strip & bright|shining|gleaming|glowing|conspicuous|brilliant|showy & rather high|high up|quite high|a little high|somewhat high & under|beneath|below & breast*|bosom|nipples & gird*|tuck*|belt*|bound|hitched|caught up|tied", "pp"],
        ]),
      ],
      "Apuleius gives the kitchen the same crowded, diminutive-studded style he gave Byrrhena’s marble hall. The food and the girl are described in one breath, and the joke of the next page depends on it."),

    P("ga-2-p16", 4, "Stirring the Pot", "Apuleius", "Metamorphoses 2.7", "c. AD 170", "f",
      "The most famous piece of staging in the book: Photis at the stove, and Lucius watching.",
      [
        S("She was spinning that little cooking pot round in a circle with her blossoming palms, and jolting it often in the bendings of the ring, and at the same time gently making her own limbs supple, with her loins quivering little by little, shaking her moving spine she rippled quietly and gracefully.", [
          ["illud cibarium vasculum floridis palmulis rotabat in circulum", "that|the & cooking|food|eating & pot|vessel|dish|jar|bowl & blossom*|flower*|rosy|bright|blooming|fresh & palm*|hand* & spin*|turn*|roll*|whirl*|twirl*|revolv*|rotat*|wheel* & circle|ring|round", "impf"],
          ["et in orbis flexibus crebra succutiens", "and & ring|circle|orb|round|circuit & bend*|curve*|turn*|wind*|sway* & often|repeatedly|frequently|again and again|many times|constant* & jolt*|jerk*|toss*|bump*|jogg*", "pa"],
          ["et simul membra sua leniter illubricans,", "and & at the same time|at once|together|meanwhile|all the while|simultaneous* & limb*|body|members & her|its & gentl*|soft*|light*|smooth*|easily|mild* & supple|slipper*|slid*|glid*|loosen*|fluid|sinuous|limber", "pa"],
          ["lumbis sensim vibrantibus,", "loins|hips|waist|small of her back & little by little|gradual*|slowly|by degrees|imperceptibly & quiver*|vibrat*|shiver*|trembl*|swaying|undulat*", "abs"],
          ["spinam mobilem quatiens", "spine|backbone|back & mov*|mobile|supple|flexible|shifting|pliant & shak*|shook|swinging|jolting|tossing|wav*", "pa"],
          ["placide decenter undabat.", "quiet*|calm*|placid*|peaceful*|smooth*|serene* & graceful*|becoming*|decent*|seemly|with propriety|fittingly|elegant* & rippl*|wav*|undulat*|flow*|surg*|billow*|roll*", "impf"],
        ]),
        S("Fixed by that sight I was stunned and stood marvelling, and the limbs that lay down before stood up too. And at last to her: ‘How beautifully and how merrily,’ I say, ‘my Photis, you twist that little pot with your buttocks! What a honeyed dish you are preparing! Lucky, and more surely blessed, is the man whom you let dip his finger in there!’", [
          ["Isto aspectu defixus obstupui et mirabundus steti,", "that|this|the & sight|view|spectacle|look & fix*|root*|transfix*|riveted|held fast|nail*|glued & stunn*|amaz*|dumbfounded|astonish*|stupefied|struck|gap*|agape & and & marvel*|wonder*|in amazement|admiring & stood|stand|standing", "pf"],
          ["steterunt et membra quae iacebant ante.", "stood|rose|up|stand|standing & too|also|as well|likewise & limb*|parts|members & which|that & lay|lying|had lain|were down|hung & before|earlier|until then|previously|beforehand", "pf", "a bluntly physical joke, made with the same verb Lucius has just used of himself"],
          ["Et tandem ad illam Quam pulchre quamque festive inquam Fotis mea,", "and & at last|finally|at length & her & how & beautiful*|finely|prettily|handsome*|lovely|gracefully & and & merril*|gaily|charmingly|delightful*|festive*|jolly|with what spirit & say|said|cry|cried|tell*|told & photis|fotis & my", "pres"],
          ["ollulam istam cum natibus intorques!", "pot|pannikin|jar|pipkin & that|the & buttock*|hips|bottom|rump|haunches|backside & twist*|turn*|swing*|whirl*|wriggl*|work*|spin*", "pres"],
          ["Quam mellitum pulmentum apparas!", "what|how & honey*|luscious & dish|stew|pottage|relish|food|sauce|mess & prepar*|mak*|getting ready|fixing|set* out|cook*", "pres"],
          ["Felix et certius beatus cui permiseris illuc digitum intingere!", "lucky|fortunate & and & more surely|surer|more certainly|assuredly & blessed|blest|happy & whom|the man|he & allow*|let|permit*|suffer*|giv* leave & there|into that|that place & finger & dip*|plung*|dunk*|put* in|immers*", "futpf"],
        ]),
      ],
      "The line is innuendo and both of them know it. What follows is not embarrassment but a better reply."),

    P("ga-2-p17", 4, "Keep Away from My Fire", "Apuleius", "Metamorphoses 2.7–8", "c. AD 170", "f",
      "Photis answers in kind, and better. Then Lucius begins the long digression that will occupy the next three chapters.",
      [
        S("Then that girl, charming at the best of times and saucy too, said: ‘Get away, poor wretch, get away as far as you can from my little hearth. For if my small fire breathes on you even slightly, you will burn deep inside, and no one will put out your blaze but me, who know how to season sweetly and to shake both the pot and the bed agreeably.’", [
          ["Tunc illa lepida alioquin et dicacula puella", "then|at that|thereupon|at this & charming|delightful|pretty|graceful|witty|nice & at the best of times|besides|anyway|in any case|as she was|for that matter & and & saucy|pert|sharp tongued|talkative|chatty|bantering|cheeky|quick with her tongue & girl|lass|young woman|maid", "nom"],
          ["Discede inquit Miselle, quam procul a meo foculo discede.", "get away|go away|keep away|stand off|be off|move away|withdraw|clear off & say|said|tell*|told|cry|cried & poor|wretch*|unhappy|sad little & as|how & far|a long way|at a distance & my & hearth|little fire|fireplace|stove|brazier|oven", "imp"],
          ["Nam si te vel modice meus igniculus afflaverit,", "for|since & if & you & even|just|but|only & slightly|a little|moderately|in the least|the least bit|gently & my & spark|flame|fire & breath*|blow*|puff*|touch*|waft*", "futpf"],
          ["ureris intime nec ullus extinguet ardorem tuum nisi ego,", "burn*|be on fire|be scorched|be consumed & deep|inwardly|to the core|within|inside|deeply|right through & no one|nobody|none|not anyone & put* out|quench*|extinguish*|douse*|stifl*|smother* & blaze|burning|heat|flame|ardour|ardor|passion|fire & your & but|except|unless|save & I|me|myself", "fut"],
          ["quae dulce condiens et ollam et lectulum suave quatere novi,", "who|and I & sweet*|deliciously|tastily & season*|spic*|flavour*|flavor*|dress*|cook* & both|and & pot|jar|stew & and & bed|couch & agreeabl*|pleasant*|nicely|delightful*|charmingly|well & shak*|shook|stir*|rock*|set* going|mov*|toss* & know*|knew|can|am able|have the knack|understand*", "pf"],
        ]),
        S("Saying this she looked round at me and laughed. Yet I did not go away from there sooner than I had carefully examined her whole figure. Or what am I to say about the rest?", [
          ["Haec dicens in me respexit et risit.", "this|these things|so & say*|said|speaking|as she spoke|with these words & me & look*|glanc*|turn*|gaz* & and & laugh*|smil*", "pf"],
          ["Nec tamen ego prius inde discessi,", "not|nor|neither & yet|however|still|though|but & I & sooner|before|first|until & from there|thence|the place|away & go*|went|left|leave|depart*|withdraw*|mov*", "pf"],
          ["quam diligenter omnem eius explorassem habitudinem.", "than|until & careful*|thoroughly|diligent*|attentive*|closely|in detail & whole|all|every part of|entire & her & examin*|explor*|look* over|survey*|inspect*|studi*|scrutinis*|scrutiniz*|went over & figure|bearing|appearance|build|condition|shape|form|look", "quam"],
          ["Vel quid ego de ceteris aio?", "or|and|but & what|why & I & rest|the others|everything else|the other parts|her other features & say*|speak*|tell*|mention*", "pres"],
        ]),
      ],
      "Her answer turns every word of his innuendo back on him, and adds the bed to the pot. It is the only exchange in the novel that Lucius clearly loses."),

    P("ga-2-p18", 4, "Hair First", "Apuleius", "Metamorphoses 2.8", "c. AD 170", "f",
      "He explains his settled principle, which is that the head is the thing, and gives two reasons for it.",
      [
        S("Since my one care has always been to look at the head and the hair diligently, first in public, and afterwards to enjoy it at home, and since there is for me a fixed and settled principle of this judgement,", [
          ["Cum semper mihi unica cura fuerit", "since|as|when|seeing that|because & always|ever & me|my & one|only|single|sole & care|concern|interest|preoccupation|study|business & been|was|is", "cum"],
          ["caput capillumque sedulo", "head & hair & diligent*|careful*|attentive*|zealous*|eager*|assiduous*|with pains|studious*", "acc"],
          ["et publice prius intueri", "and & in public|publicly|out of doors|in the street|abroad & first|beforehand|to begin with & look at|gaz*|examin*|view*|study*|observ*|ey*|inspect*|regard*", "inf"],
          ["et domi postea perfrui,", "and & home|indoors|in the house & afterward*|after|later|then|next & enjoy*|revel*|delight*|have my fill|savour*|savor*|relish*", "inf"],
          ["sitque iudicii huius apud me certa et statuta ratio,", "and & judgement|judgment|taste|preference|verdict|opinion & this & me|my & fix*|sure|definite|certain|firm & and & settled|establish*|set|laid down|determined|appointed|regular & principle|reason|rule|system|ground|method|account", "cum"],
        ]),
        S("or because that chief part of the body, set in the open and in plain sight, is the first to meet our eyes, and because what the gay colour of flowery clothing does on the other limbs, this the natural sheen does on the head:", [
          ["vel quod praecipua pars ista corporis", "or|either|and|partly because & because|that|since & chief|principal|foremost|main|leading|most important & part & that|this|the & body", "nom"],
          ["in aperto et perspicuo posita", "open|exposed|uncovered & and & conspicuous|clear|visible|plain|in full view & plac*|set|situated|put|lying|plant*", "pp"],
          ["prima nostris luminibus occurrit,", "first & our & eye*|lights|sight & meet*|com*|strik*|confront*|present*|greet*|catch*|fall*", "pres"],
          ["et quod in ceteris membris floridae vestis hilaris color,", "and & because|that|since & other|the rest of the|remaining & limb*|parts|members|body & flowery|florid|blooming|colourful|colorful|bright & clothing|clothes|dress|garment*|robe* & gay|cheerful|merry|lively|glad|jaunty & colour|color|hue|tint", "nom"],
          ["hoc in capite nitor nativus operatur:", "this & head & sheen|brightness|shine|gloss|lustre|luster|gleam|brilliance & natural|native|inborn|its own|inbred & do*|work*|achiev*|accomplish*|brings about|effect*|perform*", "pres"],
        ]),
      ],
      "The digression is a set piece of the kind a rhetorician would perform for its own sake, and Apuleius lets it run for three chapters before snapping back to the kitchen."),

    P("ga-2-p19", 4, "Bare Beauty", "Apuleius", "Metamorphoses 2.8", "c. AD 170", "f",
      "Women strip to be judged on their skin rather than their clothes — and then comes the thought experiment Lucius calls it a sin to utter.",
      [
        S("In short, most women, meaning to show their own quality and charm, throw off all their garments, push their cloaks aside, and are eager to offer their naked beauty, meaning to please more by the rosy red of the skin than by the golden colour of a dress.", [
          ["denique pleraeque indolem gratiamque suam probaturae", "in short|finally|indeed|in fact|after all|lastly & most|the majority|many women & quality|natural endowment|native worth|character|gifts|nature & and & charm|grace|attractiveness|beauty & their & show*|prov*|display*|demonstrat*|test*|approv*", "fp"],
          ["lacinias omnes exuunt,", "garment*|clothes|robes|wraps|folds|dress & all|every & throw* off|strip*|cast* off|remov*|shed|put* off|doff*", "pres"],
          ["amicula dimovent,", "cloak*|mantle*|shawl*|covering*|wrap* & push*|mov* aside|part|thrust* aside|put* aside|draw* back|set* aside", "pres"],
          ["nudam pulchritudinem suam praebere se gestiunt,", "naked|bare|unclothed|nude & beauty|loveliness|good looks & their & offer*|present*|show*|display*|put* forward|expos*|giv* & eager|long*|itch*|yearn*|are keen|desir*|delight*", "pres"],
          ["magis de cutis roseo rubore quam de vestis aureo colore placiturae.", "more|rather & skin & rosy|pink|rose & red|blush|flush|glow|ruddiness|redness & than & dress|clothes|garment*|robe*|clothing & gold* & colour|color|hue|tint & pleas*|charm*|win favour|win favor|find favour", "fp"],
        ]),
        S("But truly — a thing it is wrong to say, and may there not be any so dreadful an example of this matter — if you strip the head of any outstanding and most beautiful woman of its hair, and bare her face of its natural beauty,", [
          ["At vero", "but|yet|however & truly|indeed|in fact|really", "adv"],
          ["(quod nefas dicere,", "which|a thing|what & wrong|unlawful|impious|sacrilege|forbidden|sinful|abomination & say*|speak*|utter*|mention*|tell*", "inf"],
          ["ne quid sit ullum huius rei tam dirum exemplum)", "may there not|lest|in case|that & any & this & matter|thing|case & so & dreadful|dire|frightful|awful|terrible|grim|ill omened & example|instance|precedent|case", "pur"],
          ["si cuiuslibet eximiae pulcherrimaeque feminae caput capillo spoliaveris", "if & any|whatever|no matter which & outstanding|exceptional|remarkable|distinguished|surpassing & most beautiful|loveliest|fairest|very beautiful|most lovely & woman & head & hair & strip*|rob*|despoil*|deprive*|bereav*|shorn|shear*", "futpf"],
          ["et faciem nativa specie nudaveris,", "and & face & natural|native|inborn|her own|inbred & beauty|look|appearance|form|aspect|comeliness & bar*|denud*|uncover*|strip*|rob*|deprive*|lay* open", "futpf"],
        ]),
      ],
      "The praeteritio — saying a thing is unspeakable and then speaking it — is pure declamation-hall technique, and the pay-off takes up the whole of the next page."),

    P("ga-2-p20", 4, "Venus Bald", "Apuleius", "Metamorphoses 2.8–9", "c. AD 170", "f",
      "The thought experiment lands: Venus herself, with every attribute intact, could not please if she came out bald. Then the praise of hair in its own right begins.",
      [
        S("though she were cast down from heaven, born of the sea, reared on the waves — though, I say, she were Venus herself, though thronged by the whole chorus of the Graces and attended by the entire host of the Cupids and girded with her own belt, fragrant with cinnamon and dripping with balsam, if she came forward bald she will not be able to please, not even her own Vulcan.", [
          ["licet illa caelo deiecta, mari edita, fluctibus educata", "though|even if|although|granted|suppose & she & heaven|the sky & cast down|dropped|sent down|fallen|hurled down|descend* & sea & born|brought forth|sprung|risen|produced & wave*|billow*|the surf & rear*|brought up|nursed|rais*|bred|nurtur*", "pp"],
          ["licet, inquam, Venus ipsa fuerit,", "though|even if|although|granted & say|said|I repeat|I mean & venus & herself|very & were|be|was|had been|is", "conc"],
          ["licet omni Gratiarum choro stipata", "though|even if|although|granted & whole|all|entire|the full & graces & chorus|band|troop|dance|company|throng|choir & throng*|surround*|crowd*|press*|hemmed|besieged", "pp"],
          ["et toto Cupidinum populo comitata", "and & entire|whole|all|the full & cupid*|loves & host|crowd|people|throng|multitude|band|tribe & attend*|accompani*|escort*|in company|followed", "pp"],
          ["et balteo suo cincta,", "and & belt|girdle|sash|cestus|band & her & gird*|belt*|bound|wear*|encircl*|wrapp*", "pp"],
          ["cinnama fragrans et balsama rorans,", "cinnamon|spice* & fragran*|smelling|breathing|scented|redolent|perfumed & and & balsam|balm|perfume*|unguent* & dripping|dew*|moist|shedding|distilling|wet", "pa"],
          ["calva processerit,", "bald & came forward|com* forward|advanc*|appear*|step* out|walk* out|went forth|proceed*|emerg*", "futpf"],
          ["placere non poterit nec Vulcano suo.", "pleas*|charm*|find favour|find favor|win over & not & be able|could|can & even|nor & vulcan & her", "fut"],
        ]),
        S("What, when a pleasing colour and a splendid sheen light up the hair, and facing the rays of the sun it flashes briskly or glows back calmly, or varies its look into the opposite charm, and now, glittering gold, is sunk into the soft shade of honey, now with raven blackness rivals the little blue blooms on the necks of doves,", [
          ["Quid cum capillis color gratus et nitor splendidus illucet", "what|how & when & hair & colour|color|hue|tint & pleasing|agreeable|charming|welcome|lovely|grateful & and & sheen|brightness|gloss|lustre|luster|gleam|shine & splendid|brilliant|shining|dazzling|radiant|glorious & light up|shin*|glow*|gleam*|blaz*|beam*", "pres"],
          ["et contra solis aciem vegetus fulgurat vel placidus renitet,", "and & facing|against|in|before|to meet & sun & ray*|edge|beam*|blaze|keenness|light|glare & brisk*|lively|vigorous*|strong*|fresh*|active* & flash*|lighten*|blaz*|glitter*|sparkl* & or & calm*|quiet*|placid*|gentl*|soft*|still* & glow*|shine* back|gleam*|reflect*|shimmer*|glisten*", "pres"],
          ["aut in contrariam gratiam variat aspectum,", "or & opposite|contrary|reverse|the other & charm|grace|attraction|effect|beauty & vari*|chang*|alter*|shift*|turn* & look|appearance|aspect|sight|view", "pres"],
          ["et nunc aurum coruscans in lenem mellis deprimitur umbram,", "and & now|at one moment|at one time|sometimes & gold & glitter*|flash*|gleam*|quiver*|shimmer*|glanc* & soft|gentle|mild|smooth|mellow|light & honey & sunk|sink*|press*|lower*|deepen*|fall*|is let down|subdu*|settl* & shade|shadow|tint|tinge|hue|darkness", "pres"],
          ["nunc corvina nigredine caeruleos columbarum collis flosculos aemulatur,", "now|at another|sometimes|again & raven|crow|ravenlike & black*|dark* & blue|azure & dove*|pigeon* & neck*|throat* & bloom*|sheen|flower*|tints & rival*|match*|emulat*|vie*|imitat*|copi*|compet*", "pres"],
        ]),
      ],
      "Vulcan is Venus’s husband and the least discriminating admirer available; even he would pass. The joke carries the argument."),

    P("ga-2-p21", 4, "No Woman Is Dressed", "Apuleius", "Metamorphoses 2.9", "c. AD 170", "f",
      "Hair oiled, parted and swept back; hair piled thick or falling the length of the back. The conclusion is absolute.",
      [
        S("or when, anointed with Arabian drops and parted by the thin tooth of a keen comb and swept back and bound, meeting the eyes of a lover, it gives back a more pleasing image like a mirror? What, when, dense with abundant growth, it heaps the crown, or, stretched out in a long fall, flows over the back?", [
          ["vel cum guttis Arabicis obunctus", "or & when & drop*|dew|essence|oil & arabian|arabia & anoint*|oil*|smear*|dress*|rubb*|moisten*", "pp"],
          ["et pectinis arguti dente tenui discriminatus", "and & comb & keen|sharp|fine|clear sounding|shrill|nice & tooth|teeth & thin|fine|slender|narrow|delicate & part*|divid*|separat*|arrang*|drawn apart|sort*", "pp"],
          ["et pone versum coactus", "and & back|behind & swept|turn*|drawn|twisted|carried & bound|forc*|press*|gathered|confin*|compell*|massed|held", "pp"],
          ["amatoris oculis occurrens", "lover* & eye* & meet*|com*|present*|confront*|appear*|strik*|catch*", "pa"],
          ["ad instar speculi reddit imaginem gratiorem?", "like|in the likeness of|after the manner of|as|resembling & mirror|glass & give* back|return*|reflect*|render*|throw* back|send* back & image|reflection|picture|likeness & more pleasing|more charming|lovelier|more attractive|more agreeable|prettier", "pres"],
          ["Quid cum frequenti subole spissus cumulat verticem", "what|how & when & abundant|thick|crowded|plentiful|close|crowding & growth|offspring|crop|increase|shoots|progeny & dense*|thick*|bushy|heavy|massed & heap*|pile*|crown*|mass*|build* up|bank*|load* & crown|head|summit|vertex", "pres"],
          ["vel prolixa serie porrectus dorsa permanat?", "or & long|flowing|extended|ample|lengthy & fall|series|succession|line|sweep|train & stretch*|extend*|spread*|reach*|outstretched|let* down & back|shoulders & flow*|stream*|run*|pour*|spread*|pass* over|cours*", "pres"],
        ]),
        S("In short, so great is the dignity of a head of hair that, however much a woman walks decked with gold, clothes, jewels and all the rest of the finery, yet, unless she has arranged her hair, she could not be called adorned.", [
          ["Tanta denique est capillamenti dignitas,", "so great|such|so much & in short|finally|indeed|in fact|after all & is|be & hair|tresses & dignity|worth|importance|standing|value|prestige", "pres"],
          ["ut quamvis auro, veste, gemmis, omnique cetero mundo exornata mulier incedat,", "that & however much|although|though|even if|no matter how & gold & clothes|dress|garment*|robe*|clothing & jewel*|gem*|stones & and & all|every & rest of the|other|remaining & finery|adornment*|ornament*|toilette|trappings|get up & deck*|adorn*|dress*|set* off|furnish*|arrayed & woman & walk*|com*|go*|step*|parade*|move*|advanc*", "conc"],
          ["tamen, nisi capillum distinxerit,", "yet|still|nevertheless|all the same|however & unless|if not|except & hair & arrang*|set* off|dress*|order*|style*|distinguish*|adorn*|done up", "cond"],
          ["ornata non possit audire.", "adorn*|dress*|decked|in good order|finely turned out & not & could|can|be able|is able & called|hear*|be said to be|be spoken of|pass for|be reckoned", "res", "audire here means ‘to be called’ — literally, to hear oneself so described"],
        ]),
      ],
      "Three chapters of theory, and all of it a run-up. The next page finally looks at Photis’s own head, and finds the theory beaten by an accident."),

    P("ga-2-p22", 4, "The Knot at the Crown", "Apuleius", "Metamorphoses 2.9–10", "c. AD 170", "f",
      "Her hair is not arranged at all, which is the point. Lucius stops theorising and kisses it.",
      [
        S("But in my Photis it was not an elaborate but a careless arrangement that added charm. For a knot had bound her abundant hair, gently let down and hanging from the nape, and then arranged over her throat, and settling little by little on a curving border, gathered for a moment at the ends, at the very top of her head.", [
          ["Sed in mea Fotide non operosus sed inordinatus ornatus addebat gratiam.", "but & my & photis|fotis & not & elaborate|laboured|labored|studied|painstaking|fussy|worked up & but & careless|disordered|unarranged|loose|untidy|casual|irregular & arrangement|dressing|style|adornment|coiffure|get up & add*|lent|gav*|increas*|brought & charm|grace|attractiveness|beauty", "impf"],
          ["Uberes enim crines leniter remissos", "for|since & abundant|rich|plentiful|thick|luxuriant|full & hair|locks|tresses & gentl*|soft*|light*|easily|loosely & let down|loosen*|relax*|released|slack*|falling free|hanging loose", "pp"],
          ["et cervice dependulos", "and & nape|neck & hang*|hung|dangl*|droop*|fall*|depend*", "pp"],
          ["ac dein per colla dispositos", "and & then|next|afterwards|after that & throat|neck|shoulders & arrang*|spread*|dispos*|laid|set*|order*|distribut*", "pp"],
          ["sensimque sinuato patagio residentes", "and & little by little|gradual*|by degrees|slowly|imperceptibly & curv*|wav*|wind*|sinuous|folded|looped & border|edging|flounce|band|fringe|trimming|hem & settl*|rest*|sitting|lying|repos*", "pa"],
          ["paulisper ad finem conglobatos", "for a moment|a little|briefly|for a short while & end*|tip*|last & gather*|bunch*|roll*|massed|heaped|coil*|balled|clustered", "pp"],
          ["in summum verticem nodus astrinxerat.", "top|highest|crown & head|crown|vertex & knot|bun|coil & bound|tied|drew together|fasten*|caught|gripp*|secur*|held", "plpf"],
        ]),
        S("Nor could I bear any longer so great a torment of exquisite pleasure, but leaning over her, at the very limit where the hair climbs to its topmost peak, I pressed that most honeyed kiss.", [
          ["Nec diutius quivi tantum cruciatum voluptatis eximiae sustinere,", "not|nor|no & longer|more & could|was able|had the power & so great|such|so much & torment|torture|agony|rack|pain & pleasure|delight|rapture & exquisite|exceptional|extraordinary|surpassing|outstanding|rare & bear|endur*|stand|sustain*|support*|hold out|put up with", "pf"],
          ["sed pronus in eam,", "but & lean*|bent|stoop*|bending|inclin*|forward|bowed & her", "nom"],
          ["qua fine summum cacumen capillus ascendit,", "where|at the point|at the place|at which & end|boundary|limit|edge & topmost|highest|top|uppermost & peak|summit|crown|point|tip & hair & climb*|ris*|mount*|go* up|ascend*|reach*", "pres"],
          ["mellitissimum illud savium impressi.", "most honeyed|sweetest|honey sweet|very sweet & that & kiss* & press*|plant*|impress*|laid|set*|print*|gav*", "pf"],
        ]),
      ],
      "After a thousand words on how hair ought to be dressed, what undoes him is hair that has simply been knotted up out of the way while she cooks."),

    P("ga-2-p23", 4, "Sweet and Bitter", "Apuleius", "Metamorphoses 2.10", "c. AD 170", "f",
      "She warns him, with her mouth full of metaphors from the kitchen, and he answers that he is ready to be cooked.",
      [
        S("Then she twisted her neck, and turning to me with sidelong and biting eyes: ‘Hey, you, scholar,’ she said, ‘you are plucking a sweet and bitter taste. Take care that by too much sweetness of honey you do not contract a long bitterness of gall.’", [
          ["Tum illa cervicem intorsit,", "then|at that|thereupon|at this & she & neck|head & twist*|turn*|wrench*|bent|swung|screw*", "pf"],
          ["et ad me conversa limis et morsicantibus oculis", "and & me & turn*|facing|look* round|wheel* & sidelong|sideways|askance|oblique|slanting & and & biting|nipping|stinging|sharp|teasing|pricking & eye*|look*|glance*", "pp"],
          ["heus tu, scholastice, ait", "hey|ho there|here|you there|listen|I say & you & scholar|student|schoolboy|bookworm|man of books|pedant|schoolman & say*|said|cri*|tell*|told", "pres"],
          ["Dulce et amarum gustulum carpis.", "sweet & and & bitter & taste|morsel|titbit|tidbit|sample|mouthful|relish|bite & pluck*|tak*|snatch*|pick*|crop*|cull*|sampl*|help* yourself", "pres"],
          ["Cave ne nimia mellis dulcedine", "take care|beware|mind|see|watch out|be careful & that|lest|in case|not to|you do not & excessive|over*|great|much & honey & sweet*", "imp"],
          ["diutinam bilis amaritudinem contrahas.", "long|lasting|prolonged|lengthy|enduring & gall|bile & bitter*|sourness & contract*|bring on|incur*|draw* on|get|catch|bring upon yourself", "fear"],
        ]),
        S("‘What is that, I say, my delight, since I am ready, revived meanwhile by even a single little kiss, to be roasted stretched out over that fire?’ And with that, clasping her more tightly, I began to kiss her.", [
          ["Quid istic inquam Est, mea festivitas,", "what|how so & that|there & say|said|cry|cried|tell*|told & is|matters|to me|of it & my & delight|joy|merriment|charmer|fun|sweetness|jollity", "pres"],
          ["cum sim paratus vel uno saviolo interim recreatus", "since|when|seeing|as|being & ready|prepared|willing & even|just|but|only & single|one & kiss|peck & meanwhile|in the meantime|for the moment|for now|in between & revived|refreshed|restored|renewed|comforted|brought round", "cum"],
          ["super istum ignem porrectus assari?", "over|above|on|upon & that|this|the & fire|flame|blaze|coals & stretch*|laid out|spread|extend*|lay* out|outstretched & roast*|grill*|broil*|burnt|cooked", "inf"],
          ["et cum dicto artius eam complexus coepi saviari.", "and & with that|as I spoke|saying this|with the word|at that & tight*|closer|more closely|hard*|firm* & her & clasp*|embrac*|hugg*|holding|enfold*|threw my arms & began|start*|set about|fell to & kiss*", "pf"],
        ]),
      ],
      "Scholasticus — ‘student’, nearly ‘bookworm’ — is what she calls him, and it is exactly right. He answers her kitchen metaphor by offering to be the meat."),

    P("ga-2-p24", 4, "Tonight, Then", "Apuleius", "Metamorphoses 2.10", "c. AD 170", "f",
      "The arrangement is made, in plain terms, by her.",
      [
        S("And now, with a rival lust growing together with me into an equality of love, now with the breath of her open mouth like cinnamon and the touch of her tongue meeting mine like nectar, yielding to eager longing, ‘I am dying,’ I say, ‘no, in fact I died long ago, unless you relent.’", [
          ["Iamque aemula libidine in amoris parilitatem congermanescenti mecum,", "and & now|already & rival*|matching|answering|vying|emulating|equal & lust|desire|passion|appetite & love & equality|a match|parity|an equal measure|the same footing|like degree & grow* together|becoming one|joining|uniting|blending|mak* common cause & me", "pa", "congermanescere, ‘to become brother and sister’, is found here and nowhere else in Latin"],
          ["iam patentis oris inhalatu cinnameo", "now|already & open*|parted & mouth|lips & breath*|exhalation & cinnamon|spiced", "abl"],
          ["et occursantis linguae illisu nectareo", "and & meet*|answering|encountering & tongue & touch|strik*|stroke|contact|thrust|impact|press* & nectar*|honey sweet", "abl"],
          ["prona cupidine adlibescenti,", "eager|headlong|ready|forward|downright|willing & longing|desire|passion|appetite & yielding|growing willing|giving way|taking pleasure|warming|consenting|begin* to like", "pa"],
          ["Pereo, inquam Immo iam dudum perii, nisi tu propitiaris.", "I am dying|I perish|I am done for|I am lost & say|said|cry|cried|tell*|told & no|rather|nay|indeed & in fact|truly|really|downright & already|now & long ago|long since|this long while|some time since|for a long time & died|perished|was done for|was lost|I am dead & unless|if not|except & you & relent*|favourable|favorable|kind|merciful|gracious|show favour|show favor|take pity", "pres"],
        ]),
        S("At this she kissed me again and said: ‘Be of good cheer. For I am made over to you by a mutual will, and our pleasure will not be put off any longer, but at the first torch I shall be in your bedroom. Go then, and prepare yourself, for I shall fight with you the whole night bravely and from the heart.’", [
          ["Ad haec illa rursum me deosculato", "this|these words|that & she & again|once more|a second time|anew & me & kiss*", "abs"],
          ["Bono animo esto, inquit", "good & cheer|heart|courage|spirits|mind & be|take|have|keep & say*|said|cri*|tell*|told", "imp"],
          ["Nam ego tibi mutua voluntate mancipata sum,", "for|since & I & you & mutual|shared|returned|answering|reciprocal|both sides & will|consent|wish|goodwill|desire|agreement & made over|given over|bound|delivered|surrender*|handed over|sold|yours", "pf"],
          ["nec voluptas nostra differetur ulterius,", "not|nor|no & pleasure|delight|joy & our & put off|delay*|postpon*|deferr*|put back|hold off & longer|further|any more|beyond this", "fut"],
          ["sed prima face cubiculum tuum adero.", "but & first|early|the beginning of & torch|lamp|lamplight|nightfall|torchlight & bedroom|chamber|room & your & be|com*|attend|arriv*|join you", "fut"],
          ["Abi ergo ac te compara,", "go|be off|away|leave|off with you & then|so|therefore|accordingly & and & yourself & get ready|prepar*|mak* ready|brace|ready yourself|see to", "imp"],
          ["tota enim nocte tecum fortiter et ex animo proeliabor.", "whole|all|entire & for|since & night & you & bravely|stoutly|hard|valiant*|strong*|vigorous*|with spirit & and & heart|with a will|in earnest|soul|good will & fight|battl*|contend*|wag* war|skirmish*", "fut"],
        ]),
      ],
      "Photis settles the terms, the hour and the manner, and sends him away to get ready. Every decision in the scene has been hers."),

    P("ga-2-p25", 4, "A Present from Byrrhena", "Apuleius", "Metamorphoses 2.11", "c. AD 170", "f",
      "A pig, five hens and a jar of old wine arrive from his aunt. Lucius sees provisions for the night rather than a gift.",
      [
        S("With these and such like growled speeches, a parting was made between us. Noon had just come on, and Byrrhena sends me little guest gifts, a fat pig and five pullets and a jar of wine precious in its age.", [
          ["His et talibus obgannitis sermonibus inter nos discessum est.", "these & and & such|the like|of this kind & growl*|mutter*|snarl*|yapp*|whisper*|grumbl*|barked & speech*|word*|talk|exchanges|conversation & between us|on both sides|with each other|one another & parting|separat*|we parted|a departure|leaving|went our ways|broke up", "pf.p", "obgannire, ‘to growl at’, is used of a dog: the two of them mutter at each other over the stove"],
          ["Commodum meridies accesserat,", "just|exactly|precisely|at that moment|right then & noon|midday & arriv*|drawn near|approach*|com*|was at hand|reach*", "plpf"],
          ["et mittit mihi Byrrhaena xeniola,", "and & send*|dispatch*|has sent & me & byrrhena|byrrhaena & presents|gift*|hospitality present*", "pres"],
          ["porcum opimum et quinque gallinulas et vini cadum in aetate pretiosi.", "pig|hog|porker & fat|rich|plump|well fed|fine & and & five & pullet*|hen*|chicken*|fowl* & and & wine & jar|cask|flask|flagon|vessel & age|years|old & precious|costly|valuable|of value|prized", "acc"],
        ]),
        S("Then, calling Photis, I say: ‘See, Liber, the prompter and armour-bearer of Venus, has come of his own accord. Let us drink all that wine today, to put out in us the cowardice of shame and strike in a lively vigour of desire. For this is the only store the ship of Venus needs, so that on a sleepless night the lamp may not run short of oil, nor the cup of wine.’", [
          ["Tunc ego vocata Fotide, Ecce inquam", "then|at that|thereupon & I & call*|summon*|sent for & photis|fotis|fotide & see|look|behold|here|lo & say|said|cry|cried|tell*|told", "abs"],
          ["Veneris hortator et armiger Liber advenit ultro.", "venus & prompter|encourager|urger|exhorter|inciter|instigator & and & armour bearer|armor bearer|squire|shield bearer|arms bearer & liber|bacchus|the wine god & com*|arriv*|turn* up|appear*|present* himself & of his own accord|unasked|unbidden|uninvited|unprompted|freely|besides", "pf"],
          ["Vinum istud hodie sorbamus omne,", "wine & that|this|the & today & drink*|drain*|swallow*|gulp*|sup*|suck* down|swill* & all|the whole|every drop", "opt"],
          ["quod nobis restinguat pudoris ignaviam", "which|that|to & us & put* out|quench*|extinguish*|douse*|stifl*|kill* & shame|modesty|bashfulness|decency & cowardice|sluggishness|faint heartedness|laziness|timidity|inertia", "rels"],
          ["et alacrem vigorem libidinis incutiat.", "and & lively|brisk|eager|keen|spirited|quick & vigour|vigor|strength|energy|force & desire|lust|passion|appetite & strike*|drive*|knock*|instil*|beat*|put* in|rouse*", "rels"],
          ["Hac enim sitarchia navigium Veneris indiget sola,", "this & for|since & store|provisions|stock of food|victuals|supplies|travelling stores & ship|vessel|voyage|bark|craft & venus & need*|want*|lack*|require* & only|alone|single|sole", "pres", "sitarchia, a traveller’s food basket, is a Greek word — Lucius keeps reaching for them"],
          ["ut in nocte pervigili et oleo lucerna et vino calix abundet.", "that & night & sleepless|wakeful|all night|watchful|through the night & and & oil & lamp & and & wine & cup|goblet|glass|beaker & have enough|abound*|be full|overflow*|plenty|not run short|be well supplied", "pur"],
        ]),
      ],
      "Liber is Bacchus, and ‘armour-bearer of Venus’ makes the wine a soldier serving the night ahead. Lucius is already planning the evening while the pig is still being carried in."),

    P("ga-2-p26", 4, "The Lamp Predicts Rain", "Apuleius", "Metamorphoses 2.11", "c. AD 170", "f",
      "At dinner, Lucius keeps his eyes off his hostess and on the maid. Then Pamphile looks into the lamp.",
      [
        S("The rest of the day we gave to the bath and then to dinner: for, asked to good Milo’s neatly laid little table, I had taken my place as safe as I could be from the sight of his wife, mindful of Byrrhena’s warnings, and just so I had cast down my eyes from her face as if in dread at the lake of Avernus, but, constantly looking back at Photis waiting on us, I was refreshed in spirit there;", [
          ["Diem ceterum lavacro ac dein cenae dedimus:", "day & rest|remaining|what was left & bath|bathing|the baths & and & then|next|afterwards|after that & dinner|supper|the meal & gav*|devot*|spent|put|assign*|handed over", "pf"],
          ["nam Milonis boni concinnaticiam mensulam rogatus accubueram", "for|since & milo* & good & neatly laid|neat|trim|well got up|nicely arranged|cobbled together|scraped together & table|board & ask*|invit*|bidden|summon*|request* & tak* my place|reclin*|lay down|sat down|had my place|took my seat", "plpf"],
          ["quam pote tutus ab uxoris eius aspectu,", "as|so & safe|guarded|secure|out of range|protected & wife & his & sight|look|gaze|view|eye|face", "nom"],
          ["Byrrhaenae monitorum memor,", "byrrhena|byrrhaena & warning*|advice|admonition*|counsel*|cautions & mindful|remembering|not forgetting|bearing in mind|with them in mind", "nom"],
          ["et perinde in eius faciem oculos meos ac si in Avernum lacum formidans deieceram,", "and & just so|in the same way|exactly|accordingly|equally & her & face & eye*|gaze & my & as if|as though & avernus & lake & dread*|fear*|afraid|terrified|shrinking & cast down|dropp*|lower*|threw down|let fall|averted", "plpf", "the lake of Avernus was an entrance to the underworld: you did not look into it either"],
          ["sed assidue respiciens praeministrantem Fotidem inibi recreabar animi;", "but & constant*|continual*|incessant*|repeatedly|all the while|steadily & look*|glanc*|turn*|gaz* & wait*|serv*|attend*|handing round|ministering & photis|fotis|fotidem & there|in that place|thereupon|all the same|meanwhile & refresh*|reviv*|restor*|comfort*|cheer*|renew* & spirit|mind|heart|soul", "impf.p"],
        ]),
        S("when see, now in the evening Pamphile, looking at the lamp, says: ‘What a heavy shower will be here tomorrow,’ and to her husband, asking how she had discovered that, she answered that the lamp foretold it to her. That saying of hers Milo followed with a laugh: ‘We feed a great Sibyl in that lamp,’ he says, ‘who watches all the business of the sky, and the sun itself, from the watchtower of the candlestick.’", [
          ["cum ecce iam vespera lucernam intuens Pamphile,", "when & see|look|behold|lo & now|already & evening & lamp & look*|gaz*|star*|peer*|watch*|ey* & pamphile", "pa"],
          ["Quam largus inquit Imber aderit crastino,", "what|how & heavy|copious|abundant|plentiful|generous|great & say*|said|cri*|tell*|told & shower|rain|downpour|storm & be here|com*|arriv*|there will be|fall* & tomorrow", "fut"],
          ["et percontanti marito qui comperisset istud,", "and & ask*|inquir*|enquir*|question*|want* to know & husband & how|by what means|in what way & found out|learn*|discover*|com* to know|got hold of|ascertain* & that|this|it", "iq"],
          ["respondit sibi lucernam praedicere.", "answer*|repli*|respond*|said & her|herself & lamp & foretold|foretell*|predict*|tell*|announc*|forecast*|declar*", "ind"],
          ["Quod dictum ipsius Milo risu secutus,", "that|which|this & saying|remark|word*|speech & hers|her & milo & laugh*|smile & follow*|took up|capp*|went on|added|came after", "pp", "Perseus prints a stray ‘I’ after Milo; the standard text runs straight from Milo to risu"],
          ["Grandem inquit Istam lucernam Sibyllam pascimus,", "great|big|grand|mighty|large & say*|said|cri*|tell*|told & that|this|the & lamp & sibyl & feed*|keep*|rear*|maintain*|nourish*", "pres"],
          ["quae cuncta caeli negotia et solem ipsum de specula candelabri contuetur.", "who|which|that & all & sky|heaven* & business|affairs|doings|concerns|matters|dealings & and & sun & itself & watchtower|lookout|height|vantage point|observation post|watch post & candlestick|lampstand|candelabrum & watch*|survey*|observ*|look* out over|gaz*|contemplat*|view*", "dep"],
        ]),
      ],
      "Milo is joking. Pamphile is not: the lamp is the first demonstration of what Byrrhena warned about, and the only person at the table who does not treat it as a joke is the one who made the prediction."),

    P("ga-2-p27", 4, "The Chaldaean at Corinth", "Apuleius", "Metamorphoses 2.12", "c. AD 170", "f",
      "Lucius defends the lamp with a theory of fire, and then produces his own astrologer as evidence.",
      [
        S("To this I, putting in: ‘These are,’ I say, ‘the first trials of this kind of divination, and it is no wonder that this modest little fire, though worked by human hands, still remembering that greater and heavenly fire as its own parent, both itself knows, by a divine foreboding, what that one is going to produce in the height of the upper air, and announces it to us.", [
          ["Ad haec ego subiciens, Sunt aio", "this|these words|that & I & putting in|adding|rejoin*|interpos*|repli*|answer*|throwing in & are & say|said|cry|cried|tell*|told", "pa"],
          ["Prima huiusce divinationis experimenta,", "first & this|such & divination|prophecy|fortune telling|soothsaying|foretelling & trial*|experiment*|proof*|test*|attempts|first efforts", "nom"],
          ["nec mirum licet modicum istum igniculum et manibus humanis laboratum,", "no wonder|not surprising|nor is it strange|no marvel & though|although|even if|granted|however & modest|small|little|slight|moderate|humble & fire|flame & and & hand*|fingers & human|men|man & work*|made|wrought|fashion*|got up|produced", "conc"],
          ["memorem tamen illius maioris et caelestis ignis velut sui parentis,", "remember*|mindful|not forgetting|recall*|bearing in mind & still|yet|nevertheless|all the same|however & that & greater|larger|bigger|mightier & and & heavenly|celestial|of the sky|divine & fire|flame & as|like|in the manner of & its own|his own|their & parent|father|begetter", "acc"],
          ["quid is esset editurus in aetheris vertice", "what & that one|it|he|the other & going to produce|about to produce|would produce|would bring forth|will produce|intend* to produce & upper air|ether|aether|heaven*|sky & height|top|summit|peak|crown", "iq"],
          ["divino praesagio et ipsum scire et nobis enuntiare.", "divine|god given|heavenly & foreboding|presage|foresight|premonition|prophetic sense|divination & both|and & itself & know*|is aware|understand* & and & us & announc*|declar*|tell*|report*|mak* known|proclaim*", "ind"],
        ]),
        S("For at Corinth now, among us, a certain Chaldaean stranger is stirring the whole city all over with wonderful answers, and he publishes abroad the secrets of the fates for the fees he earns by them: which day confirms the ties of marriage, which makes the foundations of walls last, which is suitable for a trader, which well attended for a traveller, which favourable for voyages;", [
          ["Nam et Corinthi nunc apud nos passim", "for|since & and|indeed|too & corinth & now|at present|at the moment|these days & among us|with us|at home|where we live|our way & all over|everywhere|far and wide|up and down|on all sides|in all directions", "loc"],
          ["Chaldaeus quidam hospes miris totam civitatem responsis turbulentat,", "chaldaean|chaldean|astrologer & a certain|some|one & stranger|foreigner|visitor|guest|newcomer & wonderful|marvellous|marvelous|astonishing|amazing|strange & whole|entire|all & city|town|community|state & answer*|respons*|replies|pronouncements|oracles & stir*|throw* into confusion|upset*|disturb*|agitat*|set* in an uproar|trouble*", "pres"],
          ["et arcana fatorum stipibus emerendis edicit in vulgus:", "and & secret*|mysteries|hidden things & fate*|destin* & fee*|alms|coppers|coins|dole|payments & earn*|deserv*|gain*|won|be got & publish*|declar*|proclaim*|announc*|giv* out|mak* known & abroad|in public|to the crowd|to the people|to the common people|among the public", "pres"],
          ["qui dies copulas nuptiarum affirmet,", "which|what & day & tie*|bond*|union*|knot*|joining*|coupling* & marriage|wedding|nuptial* & confirm*|strengthen*|mak* good|establish*|secur*|ratif*|guarantee*", "rels"],
          ["qui fundamenta moenium perpetuet,", "which|what & foundation*|footing*|base* & wall*|ramparts|fortification* & last|perpetuat*|keep*|preserv*|endur*|mak* permanent|mak* lasting", "rels"],
          ["qui negotiatori commodus, qui viatori celebris, qui navigiis opportunus;", "which|what & trader|merchant|man of business|dealer|businessman & suitable|convenient|favourable|favorable|fit|good & which|what & traveller|traveler|wayfarer|man on a journey & well attended|busy|crowded|frequented|much used|popular|thronged & which|what & voyage*|sailing*|ship*|sea travel|journeys by sea & favourable|favorable|opportune|suitable|right|timely|fitting", "nom"],
        ]),
      ],
      "The theory is that fire is fire — a lamp flame remembers the sun because they are kin. It is a perfectly respectable Stoic argument, deployed to defend a guess about the weather."),

    P("ga-2-p28", 4, "Glory, a Long Story, and Books", "Apuleius", "Metamorphoses 2.12–13", "c. AD 170", "f",
      "The astrologer’s prediction about Lucius himself — which the novel then goes on to fulfil. Milo asks what the man looked like.",
      [
        S("to me, in short, asking the outcome of this journey of mine, he answered many things, and uncommonly wonderful ones, and various enough: for now a glory flourishing enough, now that I would become a great history and an unbelievable tale and books.’", [
          ["mihi denique proventum huius peregrinationis inquirenti", "me & in short|finally|lastly|indeed|in fact|after all & outcome|result|issue|upshot|yield|success & this & journey|travels|trip|expedition|wandering|time abroad & ask*|inquir*|enquir*|question*|want* to know", "pa"],
          ["multa respondit et oppido mira et satis varia:", "much|a great deal|many & answer*|repli*|respond*|said & and & uncommon*|exceeding*|very|remarkabl*|extraordinar*|downright & wonderful|marvellous|marvelous|strange|amazing|astonishing & and & enough|quite|fairly|rather|pretty & various|varied|mixed|of many kinds|diverse|assorted", "pf"],
          ["nunc enim gloriam satis floridam,", "now|at one moment|on the one hand|sometimes & for|since & glory|fame|renown|reputation & enough|quite|fairly|rather|pretty & flourishing|blooming|bright|florid|in flower|flowery", "acc"],
          ["nunc historiam magnam et incredundam fabulam et libros me futurum.", "now|at another|on the other hand|again & history|story|account|chronicle & great|big|long|large & and & unbelievable|incredible|not to be believed|past belief & tale|story|fable|yarn & and & book*|volumes & I|me & become|be|turn into", "ind", "the astrologer is right: Lucius does become a book, this one"],
        ]),
        S("At this Milo, beaming: ‘With what build of body is he endowed,’ he says, ‘or by what name is this Chaldaean of yours called?’ ‘Tall,’ I say, ‘and somewhat dark, Diophanes by name.’ ‘He is the very man,’ he says, ‘and no other: for here too among us, having pronounced many things to many people in the same way, he had already got no small fees — fat earnings, rather — when he fell, poor wretch, on a sinister, or rather, I should more truly say, a savage fortune.", [
          ["Ad haec renidens Milo", "this|these words|that & beam*|smil*|grinn*|shining|radiant & milo", "pa"],
          ["Qua inquit Corporis habitudine praeditus", "what & say*|said|cri*|tell*|told & body & build|condition|habit|physique|appearance|frame|make & endow*|provid*|furnish*|gifted|equipp*|blessed", "pp"],
          ["quove nomine nuncupatus hic iste Chaldaeus est?", "or & what & name|title & call*|nam*|known|styl*|term*|addressed & this & of yours|that|the & chaldaean|chaldean|astrologer & is", "pf.p"],
          ["Procerus inquam Et suffusculus, Diophanes nomine.", "tall|long|lanky|high|of good height & say|said|cry|cried|tell*|told & and & somewhat dark|darkish|rather dark|swarthy|dusky|brownish & diophanes & name|called", "nom"],
          ["Ipse est, ait Nec ullus alius:", "the very man|the same|that is the one|himself & is & say*|said|cri*|tell*|told & no|not|nor & other|one else|another|anyone else", "pres"],
          ["nam et hic apud nos multa multis similiter effatus non parvas stipes,", "for|since & too|also|and|indeed & here & among us|with us|in our town|where we live & many things|much|a great deal & many & likewise|similarly|just so|the same & pronounc*|utter*|declar*|spok*|said & no small|not small|considerable|handsome|sizeable|substantial & fee*|alms|coppers|coins|dole|payments", "dep"],
          ["immo vero mercedes opimas iam consecutus", "rather|no|nay|indeed & truly|in fact|really|downright & earnings|wages|pay|returns|profits|fees & fat|rich|handsome|plump|ample|fine & already|by now|by then & got|obtain*|gain*|won|acquir*|secur*|com* by|earn*", "dep"],
          ["fortunam scaevam, an saevam verius dixerim, miser incidit.", "fortune|luck|fate & sinister|unlucky|left handed|ill omened|awkward|adverse & or & savage|cruel|fierce|brutal|harsh|grim & more truly|truer|more accurately|rather|more correctly & say|said|call it|put it & poor wretch|poor man|wretched|unhappy|poor fellow|the poor creature & fell|met|ran|stumbl*|came|light*|chanc*", "pf"],
        ]),
      ],
      "scaevam / saevam is a pun that only works aloud: one letter apart, and both true. Milo is winding up to a long anecdote, and Lucius has a girl waiting."),

    P("ga-2-p29", 4, "A Hundred Denarii Counted Out", "Apuleius", "Metamorphoses 2.13", "c. AD 170", "f",
      "Milo’s story: the astrologer is picking a travel date for a merchant, and the money is already on the table.",
      [
        S("For one day, when, fenced in by a ring of thronging people, he was dealing out fates to the circle of bystanders, a trader, Cerdo by name, came up, wanting a day suitable for a journey: and when that man had settled on the chosen day, with the purse already laid down, the coins already poured out, the hundred denarii already counted — which he would carry off as the fee for the divination —", [
          ["Nam die quadam cum frequentis populi circulo consaeptus", "for|since & day & one|a certain|some & when & thronging|crowded|numerous|packed|dense|a great crowd of & people|crowd|folk|public & ring|circle|crowd|knot|throng|group & fenc*|hedg*|shut in|hemm*|enclos*|surround*|penn*", "pp"],
          ["coronae circumstantium fata donaret,", "circle|ring|crowd|throng|company|audience & bystander*|those standing round|onlooker*|the people around|standers by & fate*|destin*|fortunes|futures & deal* out|giv*|hand* out|bestow*|dispens*|distribut*|present*", "cum"],
          ["Cerdo quidam nomine negotiator accessit", "cerdo & a certain|one|some & name|called & trader|merchant|dealer|man of business|businessman & cam* up|approach*|arriv*|went up|drew near|present* himself", "pf"],
          ["eum diem commodum peregrinationi cupiens:", "day & suitable|convenient|favourable|favorable|fit|good & journey|travel|trip|expedition|a voyage|going abroad & want*|desir*|wish*|seek*|after|eager for|in search of", "pa"],
          ["quem cum electum destinasset ille,", "which|that & when|after|once & chosen|picked|selected|the choice & settl* on|fix*|appoint*|determin*|mark* out|decid* on|nam* & that man|he|the other|the astrologer", "cum"],
          ["iam deposita crumena, iam profusis nummulis,", "already|now|by then & purse|wallet|pouch|bag & laid down|put down|set down|produc*|brought out|deposit* & already|now|by then & coin*|money|cash|pennies|small change & spill*|pour*|shak* out|emptied|spread out|tipped out", "abs"],
          ["iam dinumeratis centum denarium,", "already|now|by then & count*|told|numbered|reckon*|tallied & hundred & denarii|denarius|denarium|pieces", "abs"],
          ["quos mercedem divinationis auferret,", "which|that & fee|payment|wage|charge|price|hire & divination|prophecy|fortune telling|soothsaying|foretelling & carry off|tak*|bear away|receiv*|get|mak* off with|pocket*", "rels"],
        ]),
        S("see, a certain young man of good family, creeping up from behind, caught him by the hem and, when he had turned round, embraced and kissed him most closely. But he, as soon as he had kissed him in return, made him sit down beside him, and, stunned by the shock of the sudden sight and forgetting the present business that he was engaged in, he begins to him: ‘How long awaited by us, indeed, do you arrive?’", [
          ["ecce quidam de nobilibus adulescentulus a tergo arrepens", "see|look|behold|lo & a certain|some|one & of good family|noble|high born|well born|of the nobility|gentle & young man|youth|lad|young fellow|stripling & behind|the back|at his back & creep*|crawl*|stealing up|sneak*|slip*|edging", "pa"],
          ["eum lacinia prehendit", "him & hem|edge|skirt|corner of his cloak|fold|lappet & caught|seiz*|grabb*|took hold|grasp*|laid hold|pluck*", "pf"],
          ["et conversum amplexus exosculatur artissime.", "and & turn*|facing round & embrac*|clasp*|hugg*|taking in his arms|enfold* & kiss* & closely|warmly|tightly|heartily|fondly|hard", "dep"],
          ["At ille ubi primum consaviatus eum iuxtim se ut assidat effecit,", "but & he|the other|the astrologer & as soon as|when|the moment|once & kiss* & him & beside him|next to him|at his side|by him|close by & sit*|tak* a seat & mad*|caus*|brought it about|got|had", "pf"],
          ["et attonitus repentinae visionis stupore et praesentis negotii quod gerebat oblitus,", "and & stunn*|thunderstruck|astonish*|dazed|struck|astounded & sudden & sight|vision|apparition|appearance & shock|amazement|stupor|daze|bewilderment|astonishment & and & present & business|matter|affair|dealings|transaction & which|that & engag*|carrying on|conducting|doing|busy with|transacting & forg*|unmindful|oblivious", "pp"],
          ["infit ad eum Quam olim equidem exoptatus nobis advenis?", "begin*|start*|set* out|open*|address* & him & how & long & indeed|for my part|truly|I must say & longed for|wished for|hoped for|desired|awaited & us & arriv*|com*|appear*|turn* up|get here", "pres"],
        ]),
      ],
      "The money is counted and the scene is set for the astrologer to lose it, which he does entirely by talking."),

    P("ga-2-p30", 4, "The Brother from Euboea", "Apuleius", "Metamorphoses 2.13–14", "c. AD 170", "f",
      "The newcomer asks the one question the astrologer should not answer in front of a paying customer.",
      [
        S("The other answered to this: ‘Just now, as evening was rising. But in your turn you too, brother, tell me how, from the time you sailed off in haste from the island of Euboea, you have accomplished the journey both by sea and by road.’", [
          ["Respondit ad haec ille alius,", "answer*|repli*|respond*|said & this|these words|that & the other|that one|he|the newcomer", "pf"],
          ["Commodum vespera oriente:", "just|this very moment|right now & evening & rising|coming on|coming up|beginning|setting in|drawing on", "abs"],
          ["sed vicissim tu quoque, frater, mihi memora", "but & in your turn|in turn|for your part|on your side|turn and turn about & you & too|also|as well & brother & me & tell*|relat*|recount*|say|remind|recall|give me an account", "imp"],
          ["quemadmodum exinde ut de Euboea insula festinus enavigasti,", "how|in what way|by what means & from the time|since|after|thereafter|from then & euboea & island & in haste|hurried*|quick*|hastily|fast|speedily & sail*|put to sea|got away|voyag*|shipp* out", "pf"],
          ["et maris et viae confeceris iter.", "both|and & sea & and & road|land|the way|your route & accomplish*|complet*|mad*|finish*|got through|perform*|achiev* & journey|passage|trip|travel*|way", "iq"],
        ]),
        S("To this that distinguished Chaldaean Diophanes, bereft of his wits and not yet himself, says: ‘May our enemies and all who hate us fall on so dreadful — no, rather, truly so Ulyssean — a voyage. For the very ship in which we were carried, shaken by the various whirlwinds of the storms, lost both its rudders, was driven with difficulty to the edge of the further shore and went down headlong, and we, with everything lost, barely swam out.", [
          ["Ad haec Diophanes ille Chaldaeus egregius, mente viduus necdum suus,", "this|these words|that & diophanes & that|the & chaldaean|chaldean|astrologer & distinguished|excellent|outstanding|remarkable|eminent|fine & mind|wits|senses|reason & bereft|widow*|empty|robbed|deprived|absent|wanting & not yet|nor yet|still not & himself|his own man", "nom"],
          ["Hostes inquit Et omnes inimici nostri", "enem*|foe* & say*|said|cri*|tell*|told & and & all & who hate us|ill wishers|foe*|enem* & our|of ours", "nom"],
          ["tam diram immo vero Ulixeam peregrinationem incidant.", "so & dreadful|dire|frightful|awful|terrible|grim & rather|no|nay & truly|in fact|really|downright & ulyssean|of ulysses|odyssean|like ulysses & voyage|journey|travels|trip|expedition|wandering & fall|meet|light|run|come|stumbl*|chanc*", "opt"],
          ["Nam et navis ipsa qua vehebamur, variis turbinibus procellarum quassata,", "for|since & very|itself & ship|vessel|boat|craft & which|that & carri*|borne|sailing|travel*|convey*|riding & various|different|many|assorted|all kinds of & whirlwind*|eddies|squalls|gusts|tornadoes|swirls & storm*|gale*|tempest*|blasts & shak*|shook|batter*|buffet*|rock*|toss*|shatter*", "pp"],
          ["utroque regimine amisso,", "both & rudder*|steering oar*|helm*|tiller* & lost|lose|gone|carried away|stripped of|parted with", "abs"],
          ["aegre ad ulterioris ripae marginem detrusa praeceps demersa est,", "with difficulty|hardly|barely|scarcely|painfully|only just & further|farther|the far|the other|more distant & shore|bank|coast|strand & edge|margin|rim|brink|verge|lip & driven|thrust|forced|push*|shov*|carri* & headlong|sheer|straight down|head first|plunging|bodily & went down|sank|sunk|founder*|submerg*|drown*", "pf.p"],
          ["et nos omnibus amissis vix enatavimus.", "and & we|us & everything|all & lost|lose|gone|given up|parted with & barely|hardly|scarcely|only just|with difficulty & swam|escap* by swimming|got out by swimming", "pf"],
        ]),
      ],
      "Ulixeam — ‘Ulyssean’ — is a word Apuleius seems to have coined. The astrologer has just told a man about to pay for a lucky travel date that his own last voyage was a shipwreck."),

    P("ga-2-p31", 4, "The Merchant Grabs His Money Back", "Apuleius", "Metamorphoses 2.14", "c. AD 170", "f",
      "Robbery, a murdered brother, and a customer quietly picking his coins off the table.",
      [
        S("Whatever we scraped together, either by the pity of strangers or by the kindness of friends, a band of robbers seized it all, and even my only brother Arignotus, resisting their boldness, was butchered, poor man, before these eyes.", [
          ["Quodcunque vel ignotorum miseratione vel amicorum benivolentia contraximus,", "whatever|all that|anything & either|or & stranger*|unknown people|people who did not know us|those who knew us not & pity|compassion|mercy|sympathy|kindness & or & friend* & kindness|goodwill|benevolence|generosity|good feeling & scrap* together|collect*|gather*|got together|rais*|brought together|accumulat*", "pf"],
          ["id omne latrocinalis invasit manus,", "it|that & all|the whole|every bit & robber*|brigand*|bandit*|thieving & band|gang|troop|hand|company|party & seiz*|fell on|attack*|set upon|carri* off|took|pounc*|invad*", "pf"],
          ["quorum audaciae repugnans etiam Arignotus unicus frater meus", "whose|their & boldness|daring|audacity|insolence|recklessness & resist*|fight*|oppos*|standing up to|struggl*|withstand* & even|too|also & arignotus & only|sole|one|single & brother & my", "pa"],
          ["sub istis oculis miser iugulatus est.", "before|under|in front of|in the sight of|beneath & these & eye* & poor|wretched|unhappy & butcher*|had his throat cut|kill*|slaughter*|murder*|slain|cut down", "pf.p"],
        ]),
        S("While he was still telling this sadly, that trader Cerdo, snatching up his coins, which he had set aside for the fee of the divination, at once ran off. And then at last Diophanes, waking up, felt the ruin of his own imprudence, when he saw even all of us standing round about poured out in loud laughter.", [
          ["Haec eo adhuc narrante maesto", "this|these things|it & he|him & still|yet & tell*|relat*|recount*|narrat*|giving an account|speaking & sad*|mournful*|sorrowful*|gloomi*|in grief|dejected*", "abs"],
          ["Cerdo ille negotiator correptis nummulis suis,", "cerdo & that|the & trader|merchant|dealer|man of business|businessman & snatch*|grabb*|seiz*|catching up|sweeping up|scoop* up|taking up & coin*|money|cash|pennies|small change & his", "abs"],
          ["quos divinationis mercedi destinaverat,", "which|that & divination|prophecy|fortune telling|soothsaying|foretelling & fee|payment|wage|charge|price|hire & set aside|intend*|mark* out|earmark*|design*|meant|appoint*|put by", "plpf", "Perseus prints a stray ‘I’ before destinaverat; the standard text has mercedi destinaverat"],
          ["protinus aufugit.", "at once|immediately|straight away|forthwith|on the spot|instantly & ran off|ran away|fled|mad* off|bolt*|took to his heels|escap*|slipp* away", "pf"],
          ["Ac dehinc tunc demum Diophanes expergitus sensit imprudentiae suae labem,", "and & then|thereupon|after that|next & at last|only then|finally & diophanes & waking|wak* up|rous*|coming to|alert*|startled awake & felt|realis*|realiz*|perceiv*|notic*|became aware|sens*|understood & imprudence|folly|carelessness|want of foresight|thoughtlessness|indiscretion & his & ruin|damage|disaster|slip|blunder|fall|loss|harm", "pf"],
          ["cum etiam nos omnes circumsecus astantes in clarum cachinnum videret effusos.", "when & even|also|too & we|us & all & round about|all round|on every side|standing about|around & stand*|stood & loud|clear|ringing|open|broad|unrestrained & laugh*|guffaw*|cackl*|roar* & saw|see*|found|beheld|observ* & pour*|burst*|br*ak* out|giv* way|dissolv*|let loose", "cum"],
        ]),
      ],
      "Nobody steals the money; Cerdo simply takes back what has not yet been earned. The whole crowd is laughing at a prophet who could not see one minute ahead."),

    P("ga-2-p32", 4, "Let Diophanes Keep His Fortune", "Apuleius", "Metamorphoses 2.14–15", "c. AD 170", "f",
      "Milo rounds off the story with a compliment, and Lucius, who has been sitting on his impatience, finally gets up.",
      [
        S("‘But to you plainly, master Lucius, alone of all, may that Chaldaean have spoken true things, and may you be fortunate and hold your journey on a favourable course.’ While Milo was talking on at length in this way, I groaned silently, and was no little angry with myself, because, by a string of untimely stories brought in of my own accord, I was losing a good part of the evening and its most welcome fruit;", [
          ["Sed tibi plane, Luci domine, soli omnium Chaldaeus ille vera dixerit,", "but & you & plainly|clearly|certainly|for sure|obviously|evidently & lucius|luci & master|sir|my lord|my good & alone|only & all & chaldaean|chaldean|astrologer & that|the & true|truth|truly & said|say|spok*|told", "opt"],
          ["sisque felix et iter dexterum porrigas.", "be & fortunate|happy|lucky|blessed|prosperous & and & journey|road|way|travel*|route & favourable|favorable|lucky|right hand|auspicious|prosperous & hold|stretch*|extend*|continu*|carry|keep|prolong*|push* on", "opt"],
          ["Haec Milone diutine sermocinante tacitus ingemescebam,", "this|these things|so & milo & at length|long|for ages|on and on|lengthily & talk*|chatter*|convers*|discours*|holding forth|speaking & silent*|without a word|quietly|to myself|inwardly & groan*|sigh*|moan*", "abs"],
          ["mihique non mediocriter suscensebam", "me|myself & and & no little|not a little|not moderately|more than a little|greatly|considerably & angry|cross|annoyed|vexed|furious|irritated|indignant", "impf"],
          ["quod ultro inducta serie inopportunarum fabularum", "because|that|since & of my own accord|unprompted|unasked|unbidden|myself|gratuitously & brought in|introduc*|set going|started|led in|ushered in & string|series|train|succession|chain|run & untimely|ill timed|inopportune|unseasonable|out of place|inconvenient & stor*|tale*|yarn*|anecdote*|fable*", "abs"],
          ["partem bonam vesperae eiusque gratissimum fructum amitterem;", "part|portion|share|slice & good|large|considerable|fair|big & evening & and & its & most welcome|most pleasing|most agreeable|sweetest|most delightful|very welcome & fruit|profit|enjoyment|reward|harvest|yield & los*|forfeit*|throw* away|miss*", "caus"],
        ]),
        S("and at last, having swallowed my shame, I say to Milo: ‘Let that Diophanes bear his own fortune, and let him carry the spoils of the peoples to sea and land alike again; but to me, still sore even now from yesterday’s weariness, grant pardon that I may go to bed earlier.’ And with that I take myself off, and make for my bedroom, and there I find the arrangements for a feast tidy enough.", [
          ["et tandem denique devorato pudore ad Milonem aio", "and & at last|finally|at length|in the end & swallow*|gulp* down|devour*|choking down|put aside|getting past & shame|modesty|embarrassment|bashfulness|my manners & milo & say|said|tell*|told|cry|cried", "pres"],
          ["Ferat suam Diophanes ille fortunam", "bear|carry|put up with|endur*|tak*|have|keep & his & diophanes & that|the & fortune|luck|fate|lot", "opt"],
          ["et spolia populorum rursum conferat mari pariter ac terrae,", "and & spoil*|plunder|booty|takings|pickings & people*|nations|the public|the crowds & again|once more|back|a second time & carry|bring|tak*|contribut*|transfer*|pay over|convey* & sea & alike|equally|just as much|both|in like manner & and & land|earth|shore", "opt"],
          ["mihi vero fatigationis hesternae etiamnunc saucio da veniam", "me & but|indeed|however|for my part|truly & weariness|tiredness|fatigue|exhaustion|the effort & yesterday|the day before & even now|still|yet & sore|wounded|sick|hurt|suffering|smarting & grant|giv*|allow* & pardon|leave|indulgence|excuse|permission", "imp"],
          ["maturius concedam cubitum,", "earlier|sooner|rather early|betimes & go|retir*|withdraw*|tak* myself|slip* away|get* & bed|lie down|rest", "opt"],
          ["et cum dicto facesso, et cubiculum meum contendo,", "and & with that|as I spoke|saying this|with the word|at that & tak* myself off|mak* off|go*|went|be off|depart*|leav*|withdraw* & and & bedroom|chamber|room & my & mak* for|head*|hurri*|press* on|go* straight|strid*|set* off", "pres"],
          ["atque illic deprehendo epularum dispositiones satis concinnas.", "and & there & find*|discover*|com* upon|catch*|light* on & feast|banquet|supper|dinner|the good things & arrangement*|dispositions|layout|array|setting out|preparations & enough|quite|fairly|rather|pretty & tidy|neat|trim|elegant|well arranged|shapely|pretty", "pres"],
        ]),
      ],
      "He has endured the whole anecdote out of politeness and is still polite about leaving. The excuse he offers Milo — that he is tired — is the opposite of the truth."),

    P("ga-2-p33", 4, "The Gladiator’s Supper", "Apuleius", "Metamorphoses 2.15", "c. AD 170", "f",
      "Photis has laid the room out in advance, down to the stopper of the wine jar. Book 2’s tenth chapter of build-up ends on a joke about gladiators.",
      [
        S("For the boys’ bedding had been spread on the ground as far off as possible outside the threshold — to banish them, I believe, out of hearing of the night’s whimpering — and there stood beside my little bed a small table bearing the respectable leavings of the whole dinner,", [
          ["Nam et pueris extra limen,", "for|since & and|too|indeed & boy*|slave*|servant*|the lads & outside|beyond|without & threshold|door|doorway|doorstep", "dat"],
          ["credo ut arbitrio nocturni gannitus ablegarentur,", "believ*|suppos*|I take it|I imagine|no doubt|I fancy & that|to & hearing|earshot|range|notice|the judging|the awareness & night*|nocturnal & whimper*|whining|yelping|squealing|noises|cries|mewling & banish*|sent away|remov*|packed off|put out of the way|be dismissed|shoo*", "pur", "gannitus is the yapping of a small dog, the same register as obgannitis back in chapter 11"],
          ["humi quam procul distratum fuerat,", "ground|floor|the earth & as|how & far|a long way|at a distance|possible & spread|strewn|laid out|made up|scatter*|put down", "plpf.p"],
          ["et grabatulum meum astitit mensula cenae totius honestas reliquias tolerans,", "and & bed|pallet|cot|couch & my & stood|was standing|was set|had been placed & table|stand & dinner|supper|meal & whole|entire|all & respectable|decent|handsome|honest|fair|good & leavings|leftovers|remains|remnants|scraps & bear*|carry*|holding|supporting|loaded with|sustaining", "pf"],
        ]),
        S("and good cups, already half full with the liquid poured in, waiting only for the mixing, and a flagon beside them, gaping open with its mouth cut away, easy to pour from — downright the first course of a gladiatorial love.", [
          ["et calices boni, iam infuso latice semipleni,", "and & cup*|goblet*|glass*|beaker* & good|fine & already|now|by then & pour*|put in|added & liquid|wine|water|the drink|fluid & half full|half filled|filled halfway|half way up", "nom"],
          ["solam temperiem sustinentes,", "only|alone|just|nothing but & mixing|blending|tempering|dilution|mixture & wait*|await*|lack*|want*|need*|holding out for|still to come|requir*", "pa"],
          ["et lagoena iuxta orificio caesim dehiscente patescens facilis hauritu,", "and & flagon|flask|bottle|jar & beside|next to|close by|near|at hand & mouth|opening|neck|orifice|lip & cut|slic*|chopp*|broken|lopp*|hewn & gaping|yawning|open*|splitting|spreading & open|exposed|uncover* & easy & pour*|draw*|drink*|scoop*|dip*|empty*|serving", "pa"],
          ["prorsus gladiatoriae Veneris antecenia.", "downright|absolutely|utterly|simply|positively|altogether & gladiator*|of the arena & venus|love|lovemaking & first course|hors d’oeuvre*|appetis*|appetiz*|starters|preliminaries|the opening course", "nom", "antecenium, the bite before dinner, is another word that turns up here and almost nowhere else"],
        ]),
      ],
      "Everything in the room has been thought about by someone who is not in it yet. The ‘gladiatorial’ joke sets up the mock battle that the next chapter actually stages."),

    P("ga-2-p34", 4, "Roses and a Warm Cup", "Apuleius", "Metamorphoses 2.16", "c. AD 170", "f",
      "Photis arrives once her mistress is in bed, with roses and a cup she insists on sharing.",
      [
        S("I had only just lain down, and see, my Photis, her mistress now given back to bed, comes near glad, with roses in a garland and roses loose in her bulging lap: and having kissed me closely and bound me with little garlands and sprinkled me with a flower, she snatches up a cup and, warm water having been poured in over it, offers it to me to drink.", [
          ["Commodum cubueram,", "just|barely|scarcely|hardly & lain down|gone to bed|lay down|got into bed|settled|taken to my bed", "plpf"],
          ["et ecce Fotis mea, iam domina cubitum reddita,", "and & see|look|behold|lo|there & photis|fotis & my & now|already & mistress|the lady|her lady & bed|her rest & given back|restor*|return*|handed back|deliver*|put to bed|seen to bed", "abs"],
          ["laeta proximat rosa serta et rosa soluta in sinu tuberante:", "glad|happy|cheerful|joyful|delighted & approach*|com* up|near* & rose* & garland*|wreath*|chaplet*|woven|plaited & and & loose|scattered|undone|free|unbound|strewn & lap|bosom|fold|breast|front & bulging|swelling|heaped|full|rising|puffed out", "pres"],
          ["ac me pressim deosculato et corollis revincto ac flore persperso", "and & me & close*|hard|firm*|tight*|press*|warmly & kiss* & and & garland*|chaplet*|wreath* & bound|tied|wreath*|encircl*|wound|twined|crown* & and & flower*|blossom* & sprinkl*|strew*|scatter*|cover*|shower*|spread*", "abs"],
          ["arripit poculum ac desuper aqua calida iniecta porrigit bibam,", "snatch*|seiz*|catch*|took|grabb*|pick* & cup|goblet|glass|beaker & and & on top|from above|over & water & warm|hot & pour*|thrown in|put in|added|splash*|cast in & hold* out|offer*|hand*|pass*|present*|reach* & drink", "pres"],
        ]),
        S("And she gently takes it a little before I could drain the whole, and, lessening what was left little by little with her lips, and looking at me, she sips it sweetly. A second and a third cup alternates between us, turn by turn and often,", [
          ["idque modico prius quam totum exsorberem clementer invadit", "it|that|the cup & and & a little|slightly|somewhat|a moment|just & before|than & whole|all of it|the lot|entire & drain*|drink* up|swallow*|empty*|suck* down|gulp* & gentl*|kind*|mild*|softly|graciously|sweetly & tak*|took|seiz*|invad*|attack*|interrupt*|set* on|lays hold|swoop*", "pres"],
          ["ac relictum pullulatim labellis minuens meque respiciens sorbillat dulciter.", "and & what was left|the remainder|the rest|the leavings|what remained & little by little|bit by bit|in little sips|gradually|by degrees|in driblets & lip* & lessen*|diminish*|reduc*|lower*|dwindl*|draining down & me & look*|gaz*|watch*|glanc*|ey* & sip*|sup*|drink*|tast* & sweet*|deliciously|charmingly|prettily|delightful*", "pres"],
          ["Sequens et tertium inter nos vicissim et frequens alternat poculum,", "second|the next|a following|another & and & third & between us|among us|back and forth|from hand to hand & turn by turn|in turn|turn and turn about|by turns|alternately & and & often|frequent*|again and again|repeatedly|many times & alternat*|pass*|chang*|go*|exchang*|shift* & cup|goblet|glass|beaker", "pres"],
        ]),
      ],
      "The shared cup is an old erotic motif, and Apuleius draws it out: she drinks first, leaves him less each time, and watches him while she does it."),

    P("ga-2-p35", 4, "The Bow Drawn", "Apuleius", "Metamorphoses 2.16", "c. AD 170", "f",
      "Lucius makes his case in the language of a declared war, which is how the rest of the scene will be described too.",
      [
        S("when I, now soaked in wine and restless for desire not only in mind but even in my very body, forward besides and by now wounded, having for a moment moved the cloth aside as far as the groin, showing my Photis the impatience of Venus: ‘Have pity,’ I say, ‘and help me the sooner: for, as you see, with the battle which you had declared on us without the herald’s formality now coming on, I am violently strained,", [
          ["cum ego iam vino madens", "when|while|since & I & now|already & wine & soak*|drench*|wet|dripping|awash|steep*|swimming", "pa"],
          ["nec animo tantum verum etiam corpore ipso ad libidinem inquies,", "not|nor & mind|spirit|heart|soul & only|just|merely & but & also|even|too & body & itself|very & desire|lust|passion|appetite & restless|unquiet|unsettled|uneasy|stirred up|on edge", "nom"],
          ["alioquin et petulans et iam saucius", "besides|in any case|anyway|moreover|as it was|for that matter & and & forward|wanton|impudent|pushy|bold|saucy|aggressive & and & now|already & wounded|hurt|stricken|sore|smitten|struck", "nom"],
          ["paulisper inguinum fine lacinia remota", "a moment|briefly|for a little|a little while & groin*|loins|waist & as far as|to|at the level of|the line of & cloth|garment|robe|covering|hem|clothing|tunic & mov*|drawn back|put aside|pulled away|remov*|lifted|drawn aside", "abs"],
          ["impatientiam Veneris Fotidi meae monstrans,", "impatience|urgency|inability to wait|restlessness|intolerance & venus|love|desire|passion & photis|fotis|fotidi & my & show*|display*|reveal*|point* out|demonstrat*|exhibit*", "pa"],
          ["Miserere, inquam Et subveni maturius:", "pity|have mercy|be merciful & say|said|cry|cried|tell*|told & and & help|succour|succor|reliev*|assist|aid|rescue & soon*|earlier|quickly|without delay|betimes", "imp"],
          ["nam, ut vides, proelio, quod nobis sine fetiali officio indixeras, iam proximante vehementer intentus,", "for|since & as & see & battle|fight|combat|engagement|war & which|that & us & without & herald*|fetial|priestly & formality|office|rite|duty|service|ceremony & declar*|proclaim*|announc*|gave notice & now|already & coming on|approach*|near*|at hand & violent*|vehement*|intensely|mightily|hard|strongly & strain*|intent|stretch*|taut|braced|tens*", "abs", "the fetiales were the priests who declared Rome’s wars with a formal rite; Photis skipped the paperwork"],
        ]),
        S("since, when I took the first arrow of savage Cupid, slipped down into my inmost heart, I too drew my bow strongly, and I greatly fear that the string may break from an excess of stiffness. But that you may humour my wish more fully, loosen your hair into a flowing mass, and with your locks streaming give me lovely embraces in waves.’", [
          ["ubi primam sagittam saevi Cupidinis in ima praecordia mea delapsam excepi,", "when|as soon as|once|after & first & arrow|shaft|dart|bolt & savage|cruel|fierce|harsh|grim & cupid & inmost|deep*|lowest|innermost|the depths of & heart|breast|vitals|midriff|insides & my & slipp*|gliding|sunk|fall*|fell|descend*|dropp*|sliding & took|receiv*|caught|met|felt|got", "pf"],
          ["arcum meum et ipse vigorate tetendi", "bow & my & and & myself|I too|I also|on my side|for my part & strong*|vigorous*|lusti*|stoutly|hard|with force|powerful* & drew|bent|strung|stretch*|tens*|pull*", "pf"],
          ["et oppido formido ne nervus rigoris nimietate rumpatur.", "greatly|exceeding*|very|uncommonly|downright|much & fear*|dread*|afraid|terrif*|worri* & that|lest & string|cord|sinew|bowstring & stiffness|rigidity|tension|hardness|tautness & excess|too much|overmuch|exceeding|superfluity|the sheer amount & break*|broke*|snap*|burst*|part|giv* way|ruptur*", "fear"],
          ["Sed ut mihi morem plenius gesseris,", "but & me|my & wish|pleasure|will|way|desire & fully|more completely|better|further & humour|humor|indulg*|gratif*|comply|do|bear|oblige", "futpf"],
          ["in effusum laxa crinem et capillo fluente undanter ede complexus amabiles.", "flowing|loose|spread out|free|streaming & hair & loosen*|let down|undo|unbind|slacken|shak* out|free & and & lock*|tresses & stream*|flow*|falling|running & in waves|wavingly|undulat*|rippling|billowing|flowingly & giv*|offer*|produc*|bestow*|grant*|deliver*|put forth & embrace*|caress*|clasp*|hug* & lovely|loving|delightful|charming|sweet|agreeable", "imp"],
        ]),
      ],
      "Cupid’s arrow, the drawn bow and the strained string are all conventional. The joke is that Lucius keeps the metaphor going well past the point where it is still a metaphor."),

    P("ga-2-p36", 4, "Fight, and Fight Hard", "Apuleius", "Metamorphoses 2.17", "c. AD 170", "f",
      "Photis clears the room and answers him in the same military register, raising it to the arena.",
      [
        S("No delay: once all those food vessels had been hastily cleared away, stripped of all her garments, her hair completely let down into a merry wantonness, beautifully reshaped into the likeness of the Venus who comes up through the sea waves, for a moment even shading her smooth sex with a rosy palm, on purpose rather than covering it out of modesty,", [
          ["Nec mora,", "no|not|without & delay|pause|waiting|putting off", "nom", "Perseus prints the corrupt ‘Neci mora’; the standard text has Nec mora"],
          ["cum omnibus illis cibariis vasculis raptim remotis,", "when|once|after & all & those|the & food|eating|cooking|supper & vessel*|dish*|pot*|cup*|crockery|things & hastily|quickly|in haste|swiftly|rapidly|at speed & cleared away|mov*|taken away|remov*|put aside|carried off|swept", "abs"],
          ["laciniis cunctis suis renudata,", "garment*|clothes|clothing|wraps|robe*|dress & all|every & her & strip*|bar*|naked|uncover*|undress*", "pp"],
          ["crinibus quam dissolutis ad hilarem lasciviam", "hair|lock*|tresses & completely|as|how|utterly & let down|loosen*|undone|unbound|shaken out|free & merry|cheerful|gay|happy|light hearted|joyous & wantonness|playfulness|sport|frolic|play|mischief|abandon", "abs"],
          ["in speciem Veneris quae marinos fluctus subit pulchre reformata,", "likeness|image|form|guise|appearance|semblance & venus & who|that & sea|marine|salt & wave*|billow*|water*|surf & com* up|ris*|enter*|mount*|step* & beautiful*|finely|handsome*|prettily|lovely|gracefully & reshap*|transform*|remad*|fashion*|refashion*|chang*|form*", "pp"],
          ["paulisper etiam glabellum feminal rosea palmula potius obumbrans de industria quam tegens verecundia,", "for a moment|a little|briefly & even|also|too & smooth|hairless|sleek & sex|womanhood|female part|private part* & rosy|rose|pink & palm|hand & rather|more|sooner & shad*|overshadow*|screen* & on purpose|deliberately|of set purpose|by design|intentionally & than & cover*|hid*|conceal*|veil*|shield* & modesty|shame|bashfulness|shyness|decency", "pa"],
        ]),
        S("‘Fight,’ she says, ‘and fight bravely, for I shall neither yield to you nor turn my back. At close quarters, into the open, if you are a man, aim and press on with a will, and kill as one about to die. Today’s fight has no discharge.’", [
          ["Proeliare, inquit Et fortiter proeliare,", "fight|do battle|join battle|giv* battle|wag* war & say*|said|cri*|tell*|told & and & bravely|stoutly|hard|valiantly|strongly|vigorously", "imp"],
          ["nec enim tibi cedam nec terga vortam.", "not|nor|neither & for|since & you & yield|giv* way|retreat|giv* ground|back down|withdraw & nor|not & back* & turn*|show*", "fut"],
          ["Comminus in aspectum, si vires, derige et grassare naviter et occide moriturus.", "hand to hand|close|face to face & open|sight|view|face & if & are a man|strength|are strong|can|hav* it in you & aim*|direct*|turn*|set*|line up|bear down|steer & and & press on|attack*|advanc*|march*|charg*|go at it|set about it & with a will|energetic*|hard|briskly|vigorous*|stoutly & and & kill*|slay*|cut down|strik* down|destroy*|slaughter* & about to die|doomed|ready to die|dying|going to die|a dead man", "imp"],
          ["Hodierna pugna non habet missionem.", "today*|this day & fight|battle|combat|contest & not|no & has|hav*|allow*|admit*|offer*|giv* & discharge|quarter|release|reprieve|letting off|dismissal", "pres", "missio was the reprieve a defeated gladiator could be granted; a fight sine missione ran to the death"],
        ]),
      ],
      "Her speech is built entirely out of the arena: aim, charge, kill, and no reprieve granted. She has taken his war metaphor and made it a gladiatorial one."),

    P("ga-2-p37", 4, "No Discharge", "Apuleius", "Metamorphoses 2.17", "c. AD 170", "f",
      "The night itself, described in four lines, and then the many nights modelled on it.",
      [
        S("Saying this at the same time, having climbed on the little bed, settling on me in a sitting position and rising often, and shaking her mobile spine with gliding movements, she sated me with the fruit of a hanging Venus, until, with weary spirits and limp limbs, worn out, we both collapsed at once amid mutual embraces, gasping out our breath.", [
          ["Haec simul dicens, inscenso grabatulo super me sessim residens", "this|these things|so & at the same time|while|as|together|at once & say*|said|speaking|as she spoke & climb*|mount*|got on|clambering|stepping|ascend* & bed|pallet|cot|couch & me & sitting|seat* & settl*|sat|sitting down|rest*|took her place", "pa"],
          ["ac crebra subsiliens, lubricisque gestibus mobilem spinam quatiens,", "and & often|repeated*|frequent*|again and again|time after time|many times & ris*|leaping|spring*|bounc*|lift*|jump* & and & gliding|supple|slippery|smooth|fluid|sinuous & movement*|motion*|gesture*|action* & mobile|moving|supple|flexible|pliant|shifting & spine|back|backbone & shak*|swing*|toss*|work*|mov*", "pa"],
          ["pendulae Veneris fructu me satiavit,", "hanging|pendent|suspended|poised|overhanging & venus|love & fruit|enjoyment|harvest|yield|reward|pleasure & me & sated|satisfi*|fill*|glutt*|satiat*", "pf"],
          ["usque dum lassis animis et marcidis artubus defatigati simul ambo corruimus", "until|till|all the while|up to the point when & weary|tired|exhausted|faint|spent & spirit*|mind*|heart*|soul* & and & limp|drooping|slack|flabby|withered|feeble & limb*|joints & worn out|exhausted|tired out|spent|done in|fatigued & at once|at the same time|together & both|the two of us & collaps*|fell|fall*|drop*|sank|sink*|tumbl*|cam* down", "pf"],
          ["inter mutuos amplexus animas anhelantes.", "amid|among|in|within & mutual|each other|returned|shared|one another & embrace*|arms|clasp*|hug* & breath*|soul*|life*|spirit* & gasp*|pant*|heaving", "pa"],
        ]),
        S("In these and such like wrestlings we spent the night sleepless right up to the borders of daylight, reviving our weariness now and then with cups, and rousing desire, and renewing pleasure: on the model of which night we piled up a good many other like ones.", [
          ["His et huiusmodi colluctationibus ad confinia lucis usque pervigiles egimus,", "these & and & such like|of this kind|suchlike|like these|this sort & wrestling*|struggl*|bout*|grappling*|contest*|tussl* & border*|edge*|verge|approach*|confines|coming on & light|daylight|dawn|day & up to|as far as|until|all the way to & sleepless|awake|wakeful|all night|without sleep & spent|pass*|went|kept|liv*|got through|carri* on", "pf"],
          ["poculis interdum lassitudinem refoventes et libidinem incitantes et voluptatem integrantes:", "cup*|drink*|goblet*|wine & now and then|from time to time|sometimes|at intervals|occasionally|meanwhile & weariness|tiredness|fatigue|exhaustion|flagging & reviv*|warm*|rekindl*|cur*|nurs* & and & desire|lust|passion|appetite & rous*|stir*|excit*|urg*|spurr*|whett*|provok* & and & pleasure|delight|enjoyment & renew*|restor*|mak* whole|start* afresh|begin* again", "pa"],
          ["ad cuius noctis exemplar similes astruximus alias plusculas.", "on|after|to & which|that & night* & model|pattern|example|likeness|standard & like|similar|the same & pil*|add*|built|heap*|set* up|join* & other*|more & a good many|several|quite a few|some more|a fair number|not a few", "pf"],
        ]),
      ],
      "The chapter closes by telescoping weeks into one sentence. Lucius has what he came to Hypata wanting, and it is not what he came wanting."),

    P("ga-2-p38", 4, "Leave of Absence", "Apuleius", "Metamorphoses 2.18", "c. AD 170", "f",
      "Byrrhena will not take no for an answer, so Lucius has to ask Photis for the evening off.",
      [
        S("By chance one day Byrrhena pressed me greatly to be present at a little dinner at her house, and when I excused myself earnestly, she refused me leave. So Photis had to be approached, and her advice sought, like the auspices, from her nod: and she, although unwilling that I should go further from her than a nail’s breadth, nevertheless kindly granted a short leave from the service of love.", [
          ["Forte quadam die de me magno opere Byrrhaena contendit apud eam cenulae ut interessem,", "by chance|as it happened|one|some & day & me & greatly|strongly|earnestly|with great effort|very much|hard & byrrhena|byrrhaena & press*|insist*|urg*|strov*|contend*|exert*|push* & her & dinner|supper|a small party|the meal & that & be present|attend|tak* part|join|be there|com*", "pf"],
          ["et cum impendio excusarem, negavit veniam.", "and & when|although|though & earnestly|greatly|at great length|strenuously|hard|vigorously & excus*|beg* off|declin*|plead* & refus*|deni*|withheld|said no & leave|pardon|permission|excuse|indulgence|licence|license", "pf"],
          ["Ergo igitur Fotis erat adeunda", "so|therefore|accordingly|then & photis|fotis & approach*|go* to|be consulted|had to be|must be|be applied to|be asked", "gdv"],
          ["deque nutu eius consilium velut auspicium petendum:", "and & nod|assent|will|pleasure|inclination|say so & her & advice|counsel|permission|decision|opinion|a plan & like|as|in the manner of & auspice*|omen*|augury|bird sign* & sought|seek|ask*|be looked for|be obtained|requested", "gdv"],
          ["quae quanquam invita quod a se ungue latius digrederer,", "who|she & although|though|however & unwilling*|reluctant*|against her will|loath|grudging* & that|because|since & her|herself & nail*|a finger* & further|broader|wider|more|farther & go*|part*|depart*|leav*|be separated|mov* off|withdraw*", "caus"],
          ["tamen comiter amatoriae militiae brevem commeatum indulsit.", "nevertheless|yet|still|all the same|however & kindly|graciously|courteous*|obliging*|good humouredly|good humoredly|pleasantly & love|amorous|the lover & service|soldiering|campaign*|warfare|duty|militia & short|brief|a little & leave|furlough|pass|respite|release & grant*|allow*|indulg*|gav*|conced*|permitt*", "pf"],
        ]),
        S("‘But listen, you,’ she said, ‘see that you come back from dinner early: for a mad gang of young men of the highest birth is harassing the public peace: you will see men butchered lying everywhere through the middle of the streets, and the governor’s forces, being far off, are not able to relieve the city of so great a disaster. But for you, the splendour of your fortune, and the contempt your being a stranger brings besides, will be able to bring on an ambush.’", [
          ["Sed heus tu inquit Cave regrediare cena maturius:", "but & listen|hey|you there|here|I say|mind & you & say*|said|cri*|tell*|told & see|mind|tak* care|beware|be sure|mak* sure & com* back|return*|get back|go* back|be back & dinner|supper|the meal & earl*|soon*|betimes|in good time", "opt"],
          ["nam vesana factio nobilissimorum iuvenum pacem publicam infestat:", "for|since & mad|insane|crazed|wild|frenzied|raving & gang|faction|band|party|set|clique & highest birth|most noble|noblest|best born|high born|of the best families & young men|youths|lads|young fellows & peace & public|common|the town & harass*|attack*|disturb*|threaten*|infest*|troubl*|molest*", "pres"],
          ["passim trucidatos per medias plateas videbis iacere,", "everywhere|here and there|all over|up and down|in all directions|on all sides & butcher*|slaughter*|murder*|cut down|kill*|slain & middle|the midst of|open|mid & street*|square*|thoroughfare* & see & ly*|lie|lay|strewn|sprawl*", "fut"],
          ["nec praesidis auxilia longinqua levare civitatem tanta clade possunt.", "not|nor|no & governor*|prefect*|commander* & forces|help|aid|troops|reinforcement*|succour|succor & far off|distant|far away|remote|a long way off & reliev*|lighten*|free*|rid|deliver*|sav*|eas* & city|town|community|state & so great|such & disaster|slaughter|calamity|destruction|ruin|carnage & can|be able|are able", "pres"],
          ["Tibi vero fortunae splendor insidias, contemptus etiam peregrinationis poterit afferre.", "you & but|indeed|however|truly|moreover & fortune|wealth|means|station|position|rank & splendour|splendor|brilliance|show|display|lustre|luster|grandeur & ambush*|trap*|plot*|treachery|snares|an attack & contempt|scorn|disregard|disdain|low regard & besides|even|also|too & being a stranger|travel*|your journey|foreign*|a visitor|being abroad & be able|can|could|may & bring|caus*|fetch|attract|draw", "fut"],
        ]),
      ],
      "Her warning is accurate about everything except the danger. There is a gang of young noblemen loose in Hypata, and Lucius will meet them tonight."),

    P("ga-2-p39", 4, "A Sword Under the Cloak", "Apuleius", "Metamorphoses 2.18", "c. AD 170", "f",
      "Lucius promises to be back early, arms himself, and arrives to find the whole of Hypata’s nobility at table.",
      [
        S("‘Be without care,’ I say, ‘my Photis: for besides that I would prefer my own pleasures to other people’s feasts, I shall also remove that fear from you by a hastened return.", [
          ["Fac sine cura inquam Sis, Fotis mea:", "be|mak*|see|let & without & care|worry|anxiety|concern|trouble & say|said|cry|cried|tell*|told & photis|fotis & my", "imp"],
          ["nam praeter quod epulis alienis voluptates meas anteferrem,", "for|since & besides|apart from|over and above|in addition to & feast*|banquet*|dinner*|table*|entertainment* & other people|another|stranger*|not my own|alien & pleasure*|delight*|enjoyment* & my & prefer*|set before|rank above|choos*|put first|would rather have", "caus"],
          ["metum etiam istum tibi demam maturata regressione.", "fear|dread|alarm|anxiety|worry & also|too|even & that|this|the & you & tak* away|remov*|rid|free|reliev*|do away|dispel & hasten*|early|quick*|speedy|prompt & return|coming back|getting back|homecoming", "fut"],
        ]),
        S("Nor yet shall I go unaccompanied: for, girded on the other side with my usual sword, I shall myself carry the means of my own safety.’ So prepared, I commit myself to the dinner. There was a large number of diners there, and, as at the house of a leading woman, the very flower of the city.", [
          ["Nec tamen incomitatus ibo:", "nor|not|no & yet|however|still|nevertheless|all the same & unaccompanied|without company|alone|unescorted|by myself|without an escort & go|be going", "fut"],
          ["nam gladiolo solito cinctus altrinsecus ipse salutis meae praesidia gestabo.", "for|since & sword|dagger|blade & usual|accustomed|customary|habitual & gird*|belt*|arm*|wearing|strapp*|equipp* & on the other side|at my side|on one side|by my side|alongside & myself & safety|security|preservation|welfare|life & my & means|protection|defence|defense|guard*|safeguard* & carry|bear|wear|tak*|hav*", "fut"],
          ["Sic paratus cenae me committo.", "so|thus|in this way & prepar*|ready|equipp*|got up|armed & dinner|supper|the party|the meal & myself & commit*|entrust*|giv*|deliver*|trust*|hand*|betak*", "pres"],
          ["Frequens ibi numerus epulonum et utpote apud primatem feminam flos ipse civitatis.", "large|great|crowded|numerous|a good|thronged & there & number|company|crowd|gathering|party & diner*|guest*|banqueter*|feaster* & and & as|since|seeing that|being|naturally & leading|first|foremost|principal|chief & woman|lady & flower|pick|cream|elite & itself|very & city|town|community|state", "nom"],
        ]),
      ],
      "The sword is the only part of the warning he takes seriously, and it is the part that will cause the trouble."),

    P("ga-2-p40", 4, "Citrus-Wood and Ivory", "Apuleius", "Metamorphoses 2.19", "c. AD 170", "f",
      "A catalogue of the table, which is what Byrrhena has brought him there to see.",
      [
        S("Tables sumptuously shining with citrus wood and ivory, couches covered with golden cloths, large cups of various charm indeed but of a single costliness. Here glass skilfully figured, there crystal unflawed, elsewhere bright silver and flashing gold and amber wonderfully hollowed out and stones to drink from, and whatever is not able to be made, there it is.", [
          ["Mensae opipare citro et ebore nitentes,", "table* & sumptuous*|richly|splendid*|lavish*|magnificent*|costly & citrus|citron|thyine wood & and & ivory & shin*|gleam*|glow*|glitter*|bright|glisten*", "pa"],
          ["lecti aureis vestibus intecti,", "couch*|bed* & gold* & cloth*|cover*|stuff*|fabric*|drapery|robe* & cover*|spread|drap*|overlaid|clothed|hung", "pp"],
          ["ampli calices variae quidem gratiae sed pretiositatis unius.", "large|big|ample|generous|capacious|spacious & cup*|goblet*|glass*|beaker* & various|varied|different|diverse|of many kinds & indeed|it is true|to be sure|certainly|granted & charm|grace|beauty|attraction|elegance & but & costliness|preciousness|value|costly|price|expensiveness & single|one|the same|all alike", "nom"],
          ["Hic vitrum fabre sigillatum, ibi crystallum impunctum,", "here & glass & skilful*|skillful*|expert*|cunning*|craft*|artfully & figured|embossed|moulded|molded|carved|stamped|in relief & there & crystal & unflawed|plain|unmarked|flawless|untouched|unspotted|without a blemish", "nom"],
          ["argentum alibi clarum et aurum fulgurans et succinum mire cavatum et lapides ut bibas,", "silver & elsewhere|in another place|over there|in one place & bright|clear|shining|gleaming|polished|lustrous & and & gold & flash*|blaz*|gleam*|glitter*|shin*|dazzl* & and & amber & wonderful*|marvellous*|marvelous*|astonishing*|strangely|remarkabl* & hollow*|carv*|cut out|scoop*|excavat*|wrought out & and & stone*|gem*|jewel* & drink", "pur"],
          ["et quicquid fieri non potest, ibi est.", "whatever & mad*|don*|happen*|be|com* about|exist & not|no & able|can|possible|could & there & is|was|you will find", "pres"],
        ]),
        S("A good many servers, splendidly dressed, were skilfully handing round abundant dishes; boys with curled hair, beautifully gowned, were frequently offering gems shaped into cups of old wine. Now, with the lights brought in, the dinner talk grew general, now laughter flowing freely, and liberal jokes, and banter this way and that;", [
          ["Diribitores plusculi splendide amicti fercula copiosa scitule subministrare,", "server*|waiter*|carver*|attendant*|steward*|distributor* & a good many|several|quite a few|a fair number|not a few|numerous & splendid*|magnificent*|gorgeous*|richly|finely|brilliantly & dress*|clad|robed|clothed|attir*|arrayed & dish*|course*|tray*|platter* & abundant|plentiful|copious|lavish|ample|rich & skilful*|skillful*|neatly|deftly|smartly|cleverly|elegantly & hand*|serv*|supply*|bring*|wait*|provid*|set* on", "inf", "a string of historic infinitives: Apuleius drops the finite verbs to make the scene move"],
          ["pueri calamistrati pulchre indusiati gemmas formatas in pocula vini vetusti frequenter offerre.", "boy*|page*|slave*|lad* & curl*|frizzed|crimped|waved & beautiful*|finely|handsome*|prettily|elegant*|richly & gown*|shirt*|tunic*|robe*|smock* & gem*|jewel*|precious stone* & shap*|form*|cut|fashion*|work*|mad* into & cup*|goblet*|beaker*|glass* & wine & old|aged|ancient|vintage|long kept & frequent*|often|again and again|repeatedly|constant* & offer*|present*|hand*|serv*|hold* out|bring*", "inf", "Perseus splits calamistrati into ‘calami strati’; the standard text has the single word"],
          ["Iam illatis luminibus epularis sermo percrebruit,", "now|already & brought in|carried in|borne in|set out|lit|introduc* & light*|lamp*|torch* & dinner|banquet|table|of the feast|mealtime & talk|conversation|chat|speech & grew|spread|becam* general|thicken*|increas*|swell*|pick* up", "pf"],
          ["iam risus affluens et ioci liberales et cavillus hinc inde;", "now|already & laugh* & flow*|abundant|plentiful|pouring|streaming|free & and & joke*|jest*|fun & liberal|free|generous|unrestrained|frank|gentlemanly & and & banter|chaff|teasing|raillery|quip*|mockery & this way and that|here and there|on this side and that|back and forth|from all sides", "nom"],
        ]),
      ],
      "‘Whatever cannot be made, there it is’ is the line the whole catalogue is built toward — in a town where Lucius believes nothing is what it looks like."),

    P("ga-2-p41", 4, "How Do You Find Our Town?", "Apuleius", "Metamorphoses 2.19", "c. AD 170", "f",
      "Byrrhena’s civic boast: Hypata has everything, and something for every kind of visitor.",
      [
        S("then Byrrhena begins to me: ‘How comfortably are you getting on in our country? As far as I know, we far surpass all cities in temples and baths and the other public works, and besides we are abundantly strong in necessaries.", [
          ["tum infit ad me Byrrhaena: Quam commode versaris in nostra patria?", "then|at that|thereupon & begin*|start*|address*|open*|speak* & me & byrrhena|byrrhaena & how & comfortabl*|convenient*|pleasant*|agreeabl*|well|nicely|suitabl* & getting on|liv*|staying|doing|find*|fare*|are you|spend* your time & our & country|town|city|homeland|native place|part of the world", "pres"],
          ["Quod sciam, templis et lavacris et ceteris operibus longe cunctas civitates antecellimus,", "as far as I know|to my knowledge|so far as I know|as I believe & temple* & and & bath* & and & other & work*|building*|structure*|monument* & far|a long way|greatly & all & cities|towns|communities|states & surpass*|excel*|exceed*|outdo*|are ahead|outstrip*|go* beyond", "pres"],
          ["utensilium praeterea pollemus affatim,", "necessaries|supplies|utensils|household goods|commodities|conveniences & besides|moreover|in addition|furthermore|as well & strong|abound*|well off|rich|hav* plenty|are powerful|well supplied & abundant*|in plenty|amply|more than enough|to spare|plentiful*", "pres"],
        ]),
        S("Certainly there is freedom for the man of leisure, and for the visitor here on business the bustle of Rome, but for the modest guest the quiet of a country house; in short, we are the pleasure retreat of the whole province.’", [
          ["Certe libertas otioso,", "certainly|surely|at any rate|to be sure|assuredly & freedom|liberty|free scope|independence & man of leisure|idle|at leisure|the unoccupied|a holidaymaker", "nom"],
          ["et negotioso quidem advenae Romana frequentia,", "and & on business|man of business|busy|the businessman|a trader & indeed|at any rate|to be sure|certainly|here & visitor|stranger|newcomer|foreigner|the arrival & roman|rome & bustle|crowd*|throng*|press|busyness|numbers", "nom"],
          ["modesto vero hospiti quies villatica;", "modest|quiet|unassuming|retiring|unpretentious & but|indeed|and|however & guest|visitor|stranger|traveller|traveler & quiet|peace|rest|stillness|repose & country|rural|villa|farmhouse|countryside", "nom"],
          ["omni denique provinciae voluptarii secessus sumus.", "whole|all & in short|finally|indeed|in fact|after all & province & pleasure|holiday|delightful|of enjoyment & retreat|resort|retirement|getaway|seclusion & are", "pres"],
        ]),
      ],
      "A tourist-board speech, delivered at a dinner where the guest of honour is about to be told the town is full of witches who rob graves."),

    P("ga-2-p42", 4, "Not Even the Graves Are Safe", "Apuleius", "Metamorphoses 2.20", "c. AD 170", "f",
      "Lucius agrees, and then says what actually frightens him. What he describes is exactly what Book 1 and Book 3 turn on.",
      [
        S("To this I, putting in: ‘You speak true things, and not anywhere among the nations have I believed myself to be more free than here. But I greatly fear the blind and inescapable lurking places of the magic art:", [
          ["Ad haec ego subiciens: Vera memoras,", "this|these words|that & I & putting in|adding|rejoin*|answer*|repli*|throwing in & true|the truth & speak*|say|tell*|recount*|mention*|relat*", "pa"],
          ["nec usquam gentium magis me liberum quam hic fuisse credidi.", "not|nor|nowhere & anywhere|in any place & the nations|the world|on earth|of peoples & more & me|myself|I & free & than & here & be|been|was & believ*|think*|thought|reckon*|felt|suppos*", "pf"],
          ["Sed oppido formido caecas et inevitabiles latebras magicae disciplinae:", "but & greatly|exceeding*|very|downright|uncommonly|much & fear*|dread*|afraid|terrif*|am in terror & blind|dark|unseen|hidden|secret|invisible & and & inescapable|unavoidable|not to be escaped|inevitable & lurking place*|hiding place*|recess*|covert*|dark corner*|ambush*|secret place* & magic* & art|discipline|craft|science|training|practice", "pres"],
        ]),
        S("for not even the tombs of the dead are said to be safe, but certain remains are sought from graves and pyres, and clippings of corpses, for the deadly fortunes of the living; and chanting old women, at the very moment of the funeral array, forestall another’s burial with flying speed.’", [
          ["nam ne mortuorum quidem sepulchra tuta dicuntur", "for|since & even & dead & tomb*|grave*|sepulchre*|sepulcher*|burial place* & safe|secure|untouched|inviolate|out of danger & said|say|reported|reckon*|held", "pres.p"],
          ["sed ex bustis et rogis reliquiae quaedam et cadaverum praesegmina ad exitiabiles viventium fortunas petuntur;", "but & grave*|tomb*|burial place*|funeral mound* & and & pyre*|funeral pile*|burning*|the fire & remain*|relic*|remnant*|leavings|scraps & certain|some|a few & and & corpse*|dead bod*|the dead|bodies & clipping*|paring*|cutting*|trimming*|shred*|slice* & deadly|destructive|fatal|ruinous|baleful|disastrous & living|people alive & fortune*|fate*|lives|luck|destinies & sought|seek|fetch*|taken|got|gather*|procur*", "pres.p"],
          ["et cantatrices anus in ipso momento choragii funebris praepeti celeritate alienam sepulturam antevortunt.", "chanting|singing|enchantress*|witch*|sorceress* & crone*|hag*|old wom* & very & moment|instant|point & array|preparation*|pageant*|equipment|the trappings|procession & funeral|funerary|burial & flying|swift|fleet|rapid|headlong & speed|swiftness|quickness|haste & another|someone else|a stranger|other people & burial|funeral|interment|the grave & forestall*|get there first|anticipat*|outstrip*|beat*|com* before|steal* a march", "pres"],
        ]),
      ],
      "This is the practice Meroe used in Book 1 and the reason the next chapter exists: somebody has to be hired to watch the body."),

    P("ga-2-p43", 4, "The Man in the Corner", "Apuleius", "Metamorphoses 2.20", "c. AD 170", "f",
      "Another guest tops the story, the whole table turns to look at one man, and Byrrhena asks him for the tale.",
      [
        S("To these words of mine another added: ‘No, truly, there not even any of the living are spared: and some man or other, having suffered something of the sort, was mutilated, his face disfigured everywhere and in every way.’ Amid this the whole company pours out into unrestrained laughter, and the faces and gazes of all are turned on one particular man lying apart in a corner:", [
          ["His meis addidit alius: Immo vero istic nec viventibus quidem ullis parcitur:", "these & my|mine & add*|put in|went on|join*|subjoin* & another|someone else|a second man|one of the others & no|rather|nay & truly|in fact|really|indeed & there|here|in this place|in that town & even & living|people alive & any & spar*|left alone|safe|exempt|let off", "pres.p"],
          ["et nescioqui simile passus ore undique omnifariam deformato truncatus est.", "some man or other|I know not who|somebody|a certain man|some fellow|an unknown man & like|similar|the same|such|something of the sort & suffer*|undergo*|experienc*|met with|had & face|mouth|features|visage & everywhere|on every side|all over|all round|from every side & every way|in every direction|in all sorts of ways|thoroughly|completely|utterly & disfigur*|deform*|spoil*|marr*|ruin*|misshapen & mutilat*|maim*|cut|lopp*|docked|truncat*", "pf.p"],
          ["Inter haec convivium totum in licentiosos cachinnos effunditur,", "amid|among|at|during|in the middle of & this|these words & company|party|banquet|the table|the guests & whole|entire|all & unrestrained|licentious|wild|unbridled|free|riotous & laugh*|guffaw*|cackl*|roar* & pour*|burst*|break*|dissolv*|giv* way|let loose", "pres.p"],
          ["omniumque ora et obtutus in unum quempiam angulo secubantem conferuntur:", "and & all|everyone|everybody & face*|mouth* & and & gaze*|look*|eye*|stare* & one|a single & particular|certain|some|somebody & corner & ly* apart|reclin*|lying by himself|sitting apart|alone|at a distance & turn*|direct*|bent|fix*|brought to bear|concentrat*", "pres.p"],
        ]),
        S("and he, who was confused by the fixed staring of them all, muttering that it was unworthy, when he wanted to get up, ‘No, my Thelyphron,’ says Byrrhena, ‘and stay a little, and in the manner of your usual courtesy measure out that story of yours again, so that this son of mine Lucius too may enjoy the charm of your witty talk.’ But he: ‘You indeed, my lady,’ he says, ‘remain in the duty of your holy goodness: but the insolence of certain people is not to be borne.’", [
          ["qui cunctorum obstinatione confusus indigna murmurabundus cum vellet exsurgere,", "who & all|everybody|everyone & fixed staring|fixedness|insistence|persistence|determination|obstinacy & confus*|embarrass*|put out|disconcert*|flurri*|abash* & unworthy|indignit*|shameful|an outrage|unfair|not right & mutter*|murmur*|grumbl*|growl*|complain* & when|as|while|since & want*|wish*|was about|would|sought|tried & get up|ris*|stand up|leav*|go*", "cum"],
          ["Immo mi Thelyphron Byrrhaena inquit Et subsiste paulisper", "no|rather|nay|come|indeed & my & thelyphron & byrrhena|byrrhaena & say*|said|cri*|tell*|told & and & stay|wait|stop|hold on|remain|sit still|keep your seat & a little|a moment|a while|briefly|for a bit", "imp"],
          ["et more tuae urbanitatis fabulam illam tuam remetire,", "and & manner|custom|way|fashion|habit|style & your & courtesy|urbanity|good manners|wit|politeness|charm & stor*|tale*|yarn* & that & your & measure out|measure again|tell again|go* over again|repeat*|run* through again|retell*", "imp"],
          ["ut et filius meus iste Lucius lepidi sermonis tui perfruatur comitate.", "that & too|and|also & son & my & this|that & lucius & witty|charming|delightful|graceful|pleasant|elegant & talk|speech|conversation|discourse|story & your & enjoy*|delight*|relish*|get the good|tak* pleasure|hav* the full benefit & charm|courtesy|pleasantness|geniality|kindness|agreeableness", "pur"],
          ["At ille Tu quidem domina ait In officio manes sanctae tuae bonitatis:", "but & he|that man & you & indeed|for your part|at any rate|certainly|truly & lady|mistress|madam & say*|said|cri*|tell*|told & duty|the way|your usual|the course|character|office & remain*|stay*|keep*|abid*|continu*|are true & holy|sacred|saintly|blessed|inviolate|pure & your & goodness|kindness|good nature|benevolence", "pres"],
          ["sed ferenda non est quorundam, insolentia.", "but & bear*|endur*|tolerat*|put up with|to be borne|support* & not|no & is & certain|some & insolence|rudeness|arrogance|impudence|bad manners|presumption", "gdv"],
        ]),
      ],
      "The man with no nose is the table’s running joke. He is about to explain how he lost it, and the explanation is the longest inset tale in the novel so far."),

    P("ga-2-p44", 4, "Thelyphron Begins", "Apuleius", "Metamorphoses 2.21", "c. AD 170", "f",
      "He gives in, arranges himself on the couch, sets his hand in the orator’s position, and starts.",
      [
        S("So he was upset; but Byrrhena’s insistence, which was forcing him, against his will, to speak by an oath on her own safety, brought it about that he was willing, and so, with the coverlets heaped into a pile and propped on his elbow and half raised on the couch, he stretches out his right hand,", [
          ["Sic ille commotus;", "so|thus|in this way|that is how & he|that man & upset|annoyed|stirred|disturbed|put out|moved|worked up", "pp"],
          ["sed instantia Byrrhaenae, quae eum adiuratione suae salutis ingratis cogebat effari, perfecit ut vellet,", "but & insistence|pressing|urging|persistence|importunity & byrrhena|byrrhaena & which|who & him & oath|adjuration|swearing|conjuring|entreaty & her & safety|welfare|life|health|wellbeing & against his will|unwilling*|reluctant*|whether he liked it or not|ungracious* & forc*|compel*|driv*|press*|oblig* & speak*|tell|utter|say|declar* & brought it about|mad*|achiev*|succeed*|prevail*|accomplish* & willing|want*|consent*|agree*", "res"],
          ["ac sic aggeratis in cumulum stragulis et effultus in cubitum suberectusque in torum porrigit dexteram,", "and & so|thus|then & heap*|pil*|bank*|gather*|stack* & pile|heap|mound|mass & cover*|blanket*|cushion*|bedclothes|rug* & and & propp*|support*|rais*|rest*|bolster*|lean* & elbow & and & rais*|sitting up|lift*|straighten* & couch|bed|cushion*|sofa & stretch* out|hold* out|extend*|put* out|reach* & right", "pres"],
        ]),
        S("and after the manner of orators he shapes his hand, and with the two lowest fingers closed and the rest stretched out straight, and raising a threatening thumb, Thelyphron begins: ‘An orphan, I set out from Miletus to the Olympic games, and since I wanted to visit these parts of a notorious province as well, having travelled all Thessaly, under dark birds I reached Larissa.", [
          ["et ad instar oratorum conformat articulum", "and & after the manner of|like|in the likeness of|as|in the fashion of & orator*|public speaker*|barrister*|pleader* & shap*|form*|arrang*|compos*|set*|dispos* & hand|fingers|joint|gesture", "pres"],
          ["duobusque infimis conclusis digitis ceteros eminus porrigens et infesto pollice subrigens", "and & two & lowest|bottom|last|two smallest|under & clos*|shut|fold*|curl*|bent|drawn in & finger* & rest|other* & straight|out|at a distance|outward*|far|away from him & stretch*|extend*|hold* out|reach*|spread* & and & threatening|aggressive|hostile|menacing|jabbing|pointed & thumb & rais*|lift*|cock*|stick* up|point* up|holding up", "abs"],
          ["infit Thelyphron: Pupillus ego Mileto profectus ad spectaculum Olympicum,", "begin*|start*|open*|address*|speak* & thelyphron & orphan|ward|a minor|under age|fatherless & I & miletus|mileto & set out|setting out|started|went|depart* & games|show|spectacle|the sight & olympic|of olympia", "dep"],
          ["cum haec etiam loca provinciae famigerabilis adire cuperem,", "since|when|as & these & as well|too|also|even & part*|place*|region*|district* & province & notorious|famous|much talked of|of great renown|celebrated|ill famed & visit*|go* to|approach*|com* to|see|travel to & want*|desir*|wish*|was eager|long*", "cum"],
          ["peragrata cuncta Thessalia fuscis avibus Larissam accessi.", "travel*|wander*|cross*|journey*|traversed|rang*|went over & all|the whole & thessaly & dark|black|gloomy|ill omened|unlucky & bird*|omen*|auspice* & larissa & reach*|cam* to|arriv*|approach*|got to", "pf", "fuscis avibus inverts the usual bonis avibus, ‘with good omens’ — he is telling us how it ends"],
        ]),
      ],
      "The orator’s hand gesture is described in detail because Thelyphron is performing, and because the hand he is holding up is the only part of him still intact."),

    P("ga-2-p45", 4, "A Man Wanted to Watch a Corpse", "Apuleius", "Metamorphoses 2.21", "c. AD 170", "f",
      "Broke in Larissa, Thelyphron finds work being advertised in the forum, and learns what Thessalian witches do with faces.",
      [
        S("And while, wandering over each place, my travel money quite run low, I look for some relief for my poverty, I catch sight of a certain tall old man in the middle of the forum: he was standing on a stone and proclaiming in a clear voice that if anyone wanted to watch a dead man, he should bid on the price;", [
          ["Ac dum singula pererrans, tenuato admodum viatico, paupertati meae fomenta conquiro,", "and & while|as & one by one|every corner|all the sights|each & wander*|roam*|rang*|stray*|go* about|travers* & run low|thin*|reduc*|worn down|shrunk|dwindl*|slender & quite|very|considerably|pretty well|by now|much & travel money|travelling money|funds|provision*|purse|allowance & poverty|want|need|destitution & my & relief|remed*|comfort*|poultice*|help|salve* & look* for|seek*|hunt*|search*|cast* about|try* to find", "pres"],
          ["conspicor medio foro procerum quendam senem:", "catch sight|see|spot*|notic*|observ*|behold* & middle|mid & forum|market place|marketplace|square & tall|of great height|lanky|high|big & a certain|some|one & old man|elder|aged man", "dep"],
          ["insistebat lapidem claraque voce praedicabat,", "stand*|stood|perch*|mount*|planted & stone|block & and & clear|loud|ringing|strong & voice & proclaim*|announc*|cry*|declar*|calling out|advertis*|publish*", "impf"],
          ["si qui mortuum servare vellet, de pretio liceretur;", "if & anyone|any|anybody|somebody & dead man|corpse|the dead|a body & watch*|guard*|keep*|protect*|look after|preserv* & want*|wish*|was willing|would|desir* & price|fee|terms|pay|rate & bid|bargain*|offer*|negotiat*|treat", "cond"],
        ]),
        S("and to one of the passers by: ‘What is this I hear?’ I say. ‘Do the dead usually run away here?’ ‘Be quiet,’ he answered, ‘for you are a mere boy and quite enough of a stranger, and you are rightly unaware that you are standing in Thessaly, where witch women bite the faces of the dead everywhere, and these are their supplements to the magic art.", [
          ["et ad quempiam praetereuntium Quid hoc inquam comperior?", "and & one|someone|somebody|a certain man & pass*|going by|those going past|bystander* & what & this & say|said|cry|cried|tell*|told & hear*|learn*|find*|discover*|gather*", "pres"],
          ["Hicine mortui solent aufugere?", "here & dead|corpse* & usual*|accustomed|in the habit|be wont|tend*|commonly & run away|escap*|mak* off|flee|fly|get away|run off", "pres"],
          ["Tace respondit ille, Nam oppido puer et satis peregrinus es,", "hush|quiet|say nothing|hold your tongue|silence & answer*|repli*|respond*|said & he|that man|the other & for|since & mere|very much|downright|quite|exceeding*|thoroughly & boy|child|young|a youngster|lad & and & enough|quite|pretty|fairly|rather|very much & stranger|foreign*|a newcomer|from abroad|an outsider & are", "imp"],
          ["meritoque ignoras Thessaliae te consistere,", "and & rightly|deservedly|with good reason|naturally|no wonder|justly & unaware|not know|are ignorant|fail to realise|fail to realize & thessaly & you|yourself & standing|are|stay*|find yourself|be", "ind"],
          ["ubi sagae mulieres ora mortuorum passim demorsitant,", "where & witch*|wise|cunning|sorceress*|knowing & wom* & face*|mouth*|feature* & dead|corpse* & everywhere|here and there|all over|up and down|all round|routinely & bite*|gnaw*|nibbl*|chew*|tear*|nip*", "pres"],
          ["eaque sunt illis artis magicae supplementa.", "and & these|they|those & are|is & them|their & art & magic* & supplement*|supplies|ingredient*|stock in trade|material*|resources|the makings", "pres"],
        ]),
      ],
      "The job is real, the market for it is open, and the reason for it has already been explained to the reader in Book 1."),

    P("ga-2-p46", 4, "Eyes That Must Not Blink", "Apuleius", "Metamorphoses 2.22", "c. AD 170", "f",
      "The terms of the watch: a whole night without blinking, because the things you are guarding against can arrive as any animal at all.",
      [
        S("In reply I: ‘And you,’ I say, ‘tell me please, what is that funeral watch?’ ‘Now first of all,’ he answered, ‘the whole night must be kept exceptionally awake with eyes wide open and unblinking, always fixed on the corpse, and the gaze must not be turned aside anywhere, no, not even slanted,", [
          ["Contra ego Et quae, tu inquam Dic sodes, custodela illa feralis?", "in reply|in turn|back|on the other hand|against this & I & and & what & you & say|said|cry|cried|tell*|told & tell|say|speak & please|pray|if you will|be so good|kindly & watch*|guard*|keeping|custody & that|the & funeral|of the dead|deathly|corpse|grim", "nom"],
          ["Iam primum respondit ille Perpetem noctem eximie vigilandum est", "to begin with|now|well|first of all & first & answer*|repli*|respond*|said & he|that man|the other & whole|entire|unbroken|all through|continuous & night & exception*|exceeding*|particular*|extremely|with the greatest care|intensely & awake|watch*|be wakeful|be kept", "gdv"],
          ["exertis et inconnivis oculis semper in cadaver intentis,", "wide open|bare|thrust out|uncovered|strain*|staring & and & unblinking|never closing|that do not blink|without a blink|unwinking & eye* & always|constant*|at all times|the whole time|continuous* & corpse|body|the dead man & fix*|intent|bent|directed|train*|concentrat*", "abs"],
          ["nec acies usquam devertenda, immo ne obliquanda quidem,", "not|nor|no & gaze|sight|eye*|vision|glance & anywhere|at any point|ever|at all|for a moment & turn* aside|divert*|look* away|avert*|be turned away|shift* & no|rather|nay|indeed & even & slant*|turn* sideways|squint*|look* sideways|tilt*|be angled", "gdv"],
        ]),
        S("since the vilest shapeshifters creep up secretly with their shape changed into any animal whatsoever, so that they easily cheat even the very eyes of the Sun and of Justice; for they put on both birds and again dogs and mice, no, truly, even flies.", [
          ["quippe cum deterrimae versipelles in quodvis animal ore converso latenter arrepant,", "since|because|seeing that|for & vilest|worst|most wicked|basest|foulest & shapeshifter*|skin changer*|werewol*|shape changer*|turnskin* & any|whatever|whatsoever & animal|creature|beast|living thing & shape|face|form|appearance|mouth & chang*|turn*|transform*|alter*|shift* & secret*|stealthi*|unseen|furtive*|in hiding|without being seen & creep*|crawl*|steal*|slip*|sneak*|glid*", "cum"],
          ["ut ipsos etiam oculos solis et Iustitiae facile frustrentur;", "that & very & even|also|too & eye* & sun & and & justice & easily|readily|with ease|without difficulty & cheat*|deceiv*|baffl*|foil*|elud*|trick*|outwit*", "res"],
          ["nam et aves et rursum canes et mures, immo vero etiam muscas induunt.", "for|since & both|and & bird* & and & again|in turn|for that matter|on the other hand|besides & dog* & and & mice|mouse & no|rather|nay|indeed & truly|in fact|really & even|also|too & flies|fly & put on|tak* on|assum*|wear*|clothe themselves|slip into|dress*", "pres"],
        ]),
      ],
      "The Sun and Justice see everything, in the standard formula. Thessalian witches are the exception, which is a large claim made in passing."),

    P("ga-2-p47", 4, "The Pay, and the Penalty", "Apuleius", "Metamorphoses 2.22", "c. AD 170", "f",
      "Four or six gold pieces for the night. And the clause the old man almost forgot to mention.",
      [
        S("Then with dreadful incantations they overwhelm the guards with sleep: nor will anyone be able to define adequately what hiding places the vilest women invent to suit their own whim. Nor yet is the pay for this so deadly a service any larger than about four or six gold pieces.", [
          ["Tunc diris cantaminibus somno custodes obruunt:", "then|next|at that|thereupon & dreadful|dire|fearful|terrible|awful|grim & incantation*|spell*|chant*|charm*|song*|enchantment* & sleep|slumber & guard*|watch*|keeper* & overwhelm*|bur*|crush*|weigh* down|drown*|swamp*|overcome*", "pres"],
          ["nec satis quisquam definire poterit quantas latebras nequissimae mulieres pro libidine sua comminiscuntur.", "not|nor|no & adequate*|sufficient*|enough|fully|properly|really & anyone|anybody|one|a man & defin*|describ*|say|set out|specif*|pin down|determin* & be able|can|could|manag* & what|how many|how great & hiding place*|lurking place*|disguise*|shift*|trick*|covert*|dodge* & vilest|most wicked|worst|most worthless|most abandoned|foulest & wom* & whim|pleasure|fancy|will|caprice|liking|their own desire & invent*|devis*|contriv*|think* up|mak* up|concoct*|dream* up", "iq"],
          ["Nec tamen huius tam exitiabilis operae merces amplior quam quaterni vel seni ferme offeruntur aurei.", "not|nor|no & yet|however|still|nevertheless|all the same & this & so & deadly|destructive|fatal|ruinous|baleful|disastrous & service|work|task|job|labour|labor|business & pay|fee|wage*|reward|recompense|payment & larger|greater|more|bigger|higher & than & four & or & six & about|roughly|more or less|nearly|some|or so & offer*|giv*|hold* out|propos*|pay* & aurei|gold", "pres.p", "Perseus prints the corrupt ‘Nee tamen’; the standard text has Nec tamen"],
        ]),
        S("Ah, and what I had almost passed over: if anyone does not restore the body whole in the morning, whatever has been plucked and taken away from it, all of that he is compelled to make good from his own face, by cutting it off.’", [
          ["Ehem, et quod paene praeterieram,", "ah|oh|why|hello|dear me|goodness & and & what|which|a thing & almost|nearly|all but & pass* over|overlook*|forg*|left out|miss*|omit*", "plpf"],
          ["si qui non integrum corpus mane restituerit,", "if & anyone|any|someone|a man|whoever & not & whole|intact|entire|complete|undamaged|unimpaired & body|corpse & morning|at dawn|at daybreak & restor*|giv* back|hand* back|return*|produc*|deliver*", "cond"],
          ["quicquid inde decerptum deminutumque fuerit, id omne de facie sua desecto sarcire compellitur.", "whatever & from it|thence|from there|off it|from the body & pluck*|pick*|torn|nibbl*|bitten|cropp*|cut away & and & taken away|diminish*|lessen*|reduc*|docked|shortened|mad* less & it|that & all|the whole|every bit & face & his & cutting it off|cut off|cut away|slic*|sever*|excis*|carv* & mak* good|mend*|repair*|patch*|mak* up|restor*|replac* & compel*|forc*|oblig*|mad*|driv*|is required", "pres.p"],
        ]),
      ],
      "That is the whole plot of the inset tale, stated as a contract term in the last sentence before Thelyphron takes the job."),

    P("ga-2-p48", 4, "A Thousand Sesterces", "Apuleius", "Metamorphoses 2.23", "c. AD 170", "f",
      "He takes the job on the spot, and boasts about his eyesight.",
      [
        S("Having learned these things I steel my heart, and going up to the crier at once: ‘Stop shouting now,’ I say: ‘a guard is here, ready; give me the reward.’ ‘A thousand sesterces,’ he says, ‘will be laid down for you.", [
          ["His cognitis animum meum commasculo,", "these|this & learn*|known|heard|found out|understood & heart|spirit|courage|mind|resolve & my & steel*|harden*|mak* manly|brac*|pluck* up|stiffen*|screw* up", "pres"],
          ["et illico accedens praeconem Clamare inquam Iam desine:", "and & at once|immediately|on the spot|straight away|instantly & go* up|approach*|com* up|went up|draw* near & crier|herald|auctioneer & shout*|cry*|call*|proclaim*|bawl* & say|said|cry|cried|tell*|told & now|at once|no more & stop|ceas*|leav* off|giv* over|hav* done|quit", "imp"],
          ["adest custos paratus, cedo praemium.", "is here|here is|is at hand|has come|stands here|present & guard*|watch*|keeper* & ready|prepar*|at your service|willing & giv*|hand* over|let* hav*|produc*|out with & reward|prize|pay|fee|payment", "pres"],
          ["Mille inquit Nummum deponentur tibi.", "thousand & say*|said|cri*|tell*|told & sesterce*|coin*|piece*|nummi|sestertii & laid down|deposit*|put down|paid|set aside|lodg* & you", "fut.p"],
        ]),
        S("But listen, young man, mind that you carefully guard the corpse of the son of one of the leading men of the city properly from the evil Harpies.’ ‘Nonsense you are telling me,’ I say, ‘and sheer trifles. You see a man of iron and sleepless, certainly sharper sighted than Lynceus himself or Argus, and all eyes all over.’", [
          ["Sed heus iuvenis, cave diligenter principum civitatis filii cadaver a malis Harpyiis probe custodias.", "but & listen|hey|you there|here|I say|now then & young man|youth|lad|young fellow & mind|tak* care|see|beware|be sure|mak* sure & careful*|diligent*|attentive*|closely|with care|thoroughly & leading men|chief men|first men|principal men|the foremost|the leading citizens & city|town|state|community & son & corpse|body|the dead man & evil|wicked|foul|bad|vile & harpies|harpy & properly|well|duly|thoroughly|right*|soundly & guard*|watch*|keep*|protect*|look after", "opt"],
          ["Ineptias inquam Mihi narras et nugas meras.", "nonsense|silly things|absurdit*|foolishness|rubbish & say|said|cry|cried|tell*|told & me & tell*|relat*|talk*|recount*|spin* & and & trifl*|rubbish|nonsense|nothings|moonshine|humbug & sheer|mere|pure|downright|unmixed|utter", "pres"],
          ["Vides hominem ferreum et insomnem,", "see|are looking at|behold*|look at & man|fellow|person & iron & and & sleepless|wakeful|who never sleeps|without sleep|that does not sleep", "pres"],
          ["certe perspicaciorem ipso Lynceo vel Argo et oculeum totum.", "certainly|surely|assuredly|at any rate|indeed & sharper sighted|keener sighted|more penetrating|keener eyed|more clear sighted & himself|very & lynceus & or & argus & and & eye* & all over|whole|entire|every bit", "cmp", "Lynceus of the Argonauts could see through the earth; Argus had a hundred eyes. Thelyphron will shortly be asleep"],
        ]),
      ],
      "A thousand sesterces is far above the four to six gold pieces just quoted, which should have told him something."),

    P("ga-2-p49", 4, "The Widow in Black", "Apuleius", "Metamorphoses 2.23", "c. AD 170", "f",
      "The house, the shuttered room, and the widow — whose grief, Thelyphron notes, is becoming.",
      [
        S("I had scarcely finished, and at once he leads me to a certain house, and, its own front doors being barred, he calls me in through a certain short back door, and shows me a certain room, dark with its windows bolted, and a weeping lady covered in a dark dress,", [
          ["Vix finieram, et illico me perducit ad domum quampiam,", "scarcely|hardly|barely|no sooner|only just & finish*|ended|had done|stopp*|com* to an end & and & at once|immediately|on the spot|straight away|instantly & me & lead*|brought|tak*|took|conduct*|march* & house", "plpf"],
          ["cuius ipsis foribus obsaeptis per quandam brevem posticulam intro vocat me", "whose|its & own|very & door*|gate* & barr*|block*|fenc*|shut|clos*|stopp* up & some|a & short|small|little|narrow|low & back door|postern|side door|back entrance & in|inside|within & call*|summon*|invit*|bid* & me", "pres"],
          ["et conclave quoddam obseratis luminibus umbrosum demonstrat", "and & room|chamber|an apartment & some|a & bolt*|barr*|shut*|clos*|fasten*|lock* & window*|light*|shutter*|opening* & dark*|shadowy|shaded|gloom*|dim & show*|point* out|display*|reveal*|indicat*", "pres"],
          ["matronamque flebilem fusca veste contectam,", "and & lady|matron|woman|mistress & weeping|tearful|in tears|mournful|lamenting|sorrowful & dark|black|sombre|somber|dusky|gloomy & dress|clothing|garment*|robe*|gown*|clothes & cover*|wrapp*|veil*|shroud*|clad|muffl*", "pp"],
        ]),
        S("standing beside whom: ‘This man,’ he says, ‘has come forward confidently, hired for the watch over your husband.’ But she, her hair hanging in front pushed aside this side and that, showing a face radiant even in grief, and looking at me: ‘See, I beg,’ she says, ‘how alertly you perform the duty.’ ‘Be without care,’ I say: ‘only get a suitable tip ready.’", [
          ["quam propter assistens Hic inquit Auctoratus ad custodiam mariti tui fidenter accessit.", "whom|her & beside|near|next to|by|at the side of & stand*|stood|taking his place|posted & this man|here|this one|this fellow & say*|said|cri*|tell*|told & hired|under contract|engag*|bound by contract|sworn|taken on & watch*|guard*|keeping|custody & husband & your & confident*|boldly|with assurance|without hesitation|readily|in good heart & com*|cam*|approach*|present* himself|offer*|step* forward", "pf"],
          ["At illa crinibus antependulis hinc inde demotis etiam in maerore luculentam proferens faciem,", "but & she & hair|lock*|tresses & falling forward|hanging over her face|front|forelock* & this side and that|here and there|on either side|aside & push*|mov*|part*|put* aside|drawn back|swept & even & grief|mourning|sorrow|distress & radiant|brilliant|bright|splendid|shining|lovely|striking & show*|bringing forward|reveal*|display*|putting forth|produc*|uncover* & face|features|countenance", "pa"],
          ["meque respiciens Vide oro inquit Quam expergite munus obeas.", "and & me & look*|gaz*|turn*|glanc* & see|mind|look|tak* care|be sure & beg|pray|entreat|please|implor* & say*|said|cri*|tell*|told & how & alert*|wide awake|watchful*|briskly|vigilant*|smartly|wakeful* & duty|task|office|charge|job|service & perform*|go* about|carry out|discharg*|attend to|fulfil*|undertak*", "iq"],
          ["Sine cura sis ; inquam Modo corollarium idoneum compara.", "without & care|worry|anxiety|concern|trouble & be & say|said|cry|cried|tell*|told & only|just|merely|simply & tip|gratuity|bonus|something extra|douceur|present & suitable|proper|fitting|adequate|right|decent & get|provid*|mak* ready|prepar*|arrang*|see to|hav* ready", "opt"],
        ]),
      ],
      "He has been in the house a minute and has already noticed how the widow looks and asked for a bigger tip. Both will matter."),

    P("ga-2-p50", 4, "The Inventory of a Face", "Apuleius", "Metamorphoses 2.24", "c. AD 170", "f",
      "Before seven witnesses, the widow has the corpse’s features listed one by one and written down.",
      [
        S("This being agreed, she rose quickly and leads me to another bedroom: there she uncovers with her hand the body covered with shining linens, certain seven witnesses having been brought in, and, having wept at length besides, calling on the good faith of those present, she points out each detail anxiously, with someone deliberately noting the drawn up words down on tablets.", [
          ["Sic placito ocius surrexit et ad aliud me cubiculum inducit:", "this|so|thus|the matter & agree*|settl*|decid*|approv*|pleasing|arrang* & quickly|at once|promptly|without delay|swiftly|briskly & rose|got up|stood up|ris*|sprang up & and & another|a different|a second & me & bedroom|chamber|room & lead*|brought|tak*|took|conduct*|usher*", "abs"],
          ["ibi corpus splendentibus linteis coopertum introductis quibusdam septem testibus manu revelat", "there & body|corpse & shining|gleaming|bright|glistening|white|splendid & linen*|cloth*|sheet*|wrapping* & cover*|wrapp*|shroud*|clad|veil*|swathed & brought in|introduc*|led in|fetch*|call* in|admitt* & certain|some & seven & witness* & hand & uncover*|reveal*|strip*|lay* bare|unveil*|expos*|draw* back", "pres"],
          ["et diutine insuper fleto obtestata fidem praesentium singula demonstrat anxie,", "and & at length|long|lengthily & besides|moreover|on top of that|in addition|further & wept|weeping|crying|tears|lament* & call*|invok*|appeal*|adjur*|begg*|imploring & honesty|faith|trust|honour|honor|reliability & those present|the bystanders|the people there|those there & each|one by one|every detail|item by item|point by point & point* out|show*|display*|indicat*|demonstrat* & anxious*|nervous*|with anxiety|uneasi*|carefully|earnest*", "pres"],
          ["verba concepta de industria quodam tabulis praenotante.", "word*|formula|statement & drawn up|fram*|compos*|set out|formulated|cast & deliberately|on purpose|of set purpose|by design|intentionally & someone|a certain|some|a man & tablet*|record*|a register|notebook* & not*|writ*|record*|set* down|tak* down|enter*|register*", "abs"],
        ]),
        S("‘See,’ she says, ‘the nose whole, the eyes unharmed, the ears safe, the lips untouched, the chin solid. You, good citizens, bear testimony in this matter’; and with that, those tablets having been sealed, she goes off.", [
          ["Ecce inquit Nasus integer, incolumes oculi, salvae aures, illibatae labiae, mentum solidum.", "see|look|behold|lo|here & say*|said|cri*|tell*|told & nose & whole|intact|entire|undamaged|unimpaired|sound & unharmed|uninjured|safe and sound|unhurt & eye* & safe|unscathed|secure|preserved & ear* & untouched|unimpaired|inviolate|not bitten|unmarked & lip* & chin & solid|firm|unbroken|complete|hard", "nom"],
          ["Vos in hanc rem, boni Quirites, testimonium perhibetote ;", "you & this & matter|thing|case|business|affair & good & citizens|quirites|romans|good people|gentlemen & testimony|witness|evidence & bear|giv*|furnish*|provid*|offer*|suppl*", "imp", "perhibetote is the future imperative, the formal register of laws and legal formulas"],
          ["et cum dicto consignatis illis tabulis facessit.", "and & with that|as she spoke|saying this|with the word|at that & seal*|sign*|witness*|attest* & those|the & tablet*|record*|document*|writing* & go* off|leav*|depart*|withdraw*|mak* off|take herself off|went off", "pres"],
        ]),
      ],
      "The list is a contract, and the tablets are the evidence that will be read back against him. Nose first, as it turns out."),

    P("ga-2-p51", 4, "No Supper in a House of Death", "Apuleius", "Metamorphoses 2.24", "c. AD 170", "f",
      "Thelyphron asks for the things he will need. He asks for most of them wrongly.",
      [
        S("But I: ‘Order, lady,’ I say, ‘all the things that are necessary for our use to be provided to us.’ ‘But what,’ she says, ‘are those?’ ‘A very large lamp,’ I say, ‘and oil enough for light until daylight, and hot water with wine jars and a cup, and a dish set out with the leftovers of the dinner.’", [
          ["At ego, Iube inquam Domina, cuncta quae sunt usui necessaria nobis exhiberi.", "but & I & order|bid|command|tell|hav*|direct*|giv* orders & say|said|cry|cried|tell*|told & lady|mistress|madam & all|everything & which|that & use|need|service & necessar*|needed|required|needful|essential & us & provid*|suppli*|furnish*|produc*|set out|brought|be given", "inf"],
          ["At quae inquit Ista sunt?", "but & what & say*|said|cri*|tell*|told & those|these|they|the things & are", "pres"],
          ["Lucerna aio Praegrandis et oleum ad lucem luci sufficiens", "lamp & say|said|cry|cried|tell*|told & very large|huge|enormous|outsize|big & and & oil & light & daylight|daybreak|dawn|day & enough|sufficient*|to last|ample|that will serve|adequate", "nom"],
          ["et calida cum oenophoris et calice cenarumque reliquiis discus ornatus.", "and & hot|warm & wine jar*|wine flask*|wine jug*|wine vessel*|carafe* & and & cup|goblet|glass|beaker & and & dinner*|supper*|meal* & leftover*|leavings|remain*|remnant*|scraps|what is left & dish|platter|tray|plate & set out|fitted out|furnish*|dress*|laid|garnish*|arrang*", "nom"],
        ]),
        S("Then she, with a shake of the head: ‘Go away, fool,’ she says, ‘who in a house of death ask for dinners and second helpings, in which for so many days now not even any smoke has been seen. Or do you believe you have come here to revel?", [
          ["Tunc illa capite quassato Abi inquit Fatue,", "then|at that|thereupon & she & head & shak*|shook|toss*|wagg* & be off|away with you|get out|off with you|go & say*|said|cri*|tell*|told & fool|idiot|stupid|simpleton|silly", "imp"],
          ["qui in domo funesta cenas et partes requiris,", "who & house|home & of death|funeral|mourning|death stricken|bereaved & dinner*|supper*|meal* & and & portion*|helping*|share*|course* & ask* for|look* for|want*|demand*|seek*|requir*", "pres"],
          ["in qua totiugis iam diebus ne fumus quidem visus est ullus.", "which|it & all these|a whole string of|many & now|already & day* & even & smoke & seen|appear*|visible & any", "pf.p"],
          ["An istic comissatum te venisse credis?", "or|do you|can it be|surely not|perhaps & here|there|to this place|in this house & revel*|a party|carous*|to mak* merry|feast*|junket* & you|yourself & com*|cam*|arriv* & believ*|think*|suppos*|imagin*|fanc*", "pres"],
        ]),
      ],
      "He has asked for a dinner party. The widow’s reply is the first time anyone in the house speaks to him as what he is."),

    P("ga-2-p52", 4, "A Lamp and Some Oil", "Apuleius", "Metamorphoses 2.24–25", "c. AD 170", "f",
      "He gets the lamp and nothing else. The night comes on in stages, and he sings to himself.",
      [
        S("Why do you not rather take up the grief and tears that suit the place?’ Saying this at the same time she looked round at her little maid, and ‘Myrrhine,’ she says, ‘hand over a lamp and oil at once, and, the guard having been shut up in the room, go away immediately.’", [
          ["Quin sumis potius loco congruentes luctus et lacrimas?", "why do you not|why not|will you not|come|instead & tak*|adopt*|assum*|put on|choos*|pick* & rather|instead|sooner|preferabl* & place|the occasion|the situation|where you are|the house & suit*|fitting|appropriate|agree*|in keeping|match*|proper to & grief|mourning|lamentation*|sorrow*|wailing & and & tear*", "pres"],
          ["Haec simul dicens respexit ancillulam,", "this|these things|so & at the same time|while|as|together|at once & say*|said|speaking|as she spoke & look*|turn*|glanc*|gaz* & maid*|servant girl|slave girl|handmaid", "pf"],
          ["et Myrrhine inquit Lucernam et oleum trade confestim", "and & myrrhine & say*|said|cri*|tell*|told & lamp & and & oil & hand*|giv*|deliver*|pass*|bring*|fetch* & at once|immediately|straight away|instantly|without delay|right now", "imp"],
          ["et incluso custode cubiculo protinus facesse.", "and & shut in|lock*|enclos*|clos* in|secur*|shut up & guard*|watch*|keeper* & room|bedroom|chamber & immediately|at once|straight away|forthwith|directly|without delay & go away|be off|get out|leav*|withdraw*|clear out|tak* yourself off", "abs"],
        ]),
        S("So, left alone for the comfort of the corpse, with my eyes rubbed and armed for the watch, I was soothing my spirit with songs, when see, twilight, and night drawn on, and night deeper, and then the hour of first sleep deeper still, and now the dead of night, and for me a fear greatly heaped higher indeed,", [
          ["Sic desolatus ad cadaveris solacium perfrictis oculis et obarmatis ad vigilias animum meum permulcebam cantationibus,", "so|thus|in this way & left alone|deserted|abandoned|forsaken|solitary|on my own & corpse|the dead man|body & comfort|consolation|company|solace & rubb*|chaf*|scrubb*|wip* & eye* & and & arm*|steel*|brac*|equipp*|fortifi*|prepar* & watch*|vigil*|staying awake & spirit|mind|heart|soul & my & sooth*|calm*|beguil*|comfort*|charm*|eas*|lull* & song*|chant*|singing|tune*|humming|incantation*", "impf"],
          ["cum ecce crepusculum et nox provecta et nox altior et dein concubia altiora et iam nox intempesta,", "when|then & see|look|behold|lo & twilight|dusk|nightfall & and & night & drawn on|advanc*|further on|late & deeper|higher|later|further still & then|next|after that & first sleep|bedtime|sleeping hours|time for bed & now|already & dead of night|the depth of night|the small hours|the hour of no business|the untimely hour", "nom", "Roman night had named watches; Apuleius runs through them to make the hours crawl"],
          ["mihique oppido formido cumulatior quidem,", "me|my & and & exceeding*|very|greatly|downright|uncommonly|much & fear|dread|terror|alarm|fright & heaped higher|heap* up|greater|piled higher|mounting|increas*|fuller & indeed|certainly|to be sure|at that|truly", "nom"],
        ]),
      ],
      "He asked for supper and got a lamp. Everything in the room is now exactly as the trade requires, and he is singing to keep himself awake."),

    P("ga-2-p53", 4, "The Weasel", "Apuleius", "Metamorphoses 2.25", "c. AD 170", "f",
      "A weasel stares at him. He drives it off and is immediately asleep.",
      [
        S("when suddenly a weasel, creeping in, stopped opposite me and fixed a most piercing gaze on me, so that so tiny a creature, from too great a confidence in itself, troubled my mind: at last so to it: ‘Why do you not go away,’ I say, ‘filthy beast, and hide yourself among mice like your own kind, before you experience my strength on the spot? Why do you not go away?’", [
          ["cum repente introrepens mustela contra me constitit obtutumque acerrimum in me destituit,", "when & suddenly|all at once|of a sudden|abruptly|without warning & creep*|crawl*|slip*|steal*|sneak*|glid* & weasel & opposite|facing|in front of|over against|before & me & stopp*|stood|halt*|took its stand|planted itself|cam* to a stand & gaze|stare|look|eye* & keen*|sharp*|piercing|fierce*|intense*|searching & fix*|fasten*|direct*|turn*|set*|train*|level*", "pf"],
          ["ut tantillula animalis prae nimia sui fiducia mihi turbarit animum:", "that & tiny|such a little|so small|little bit of|minute & creature|animal|beast|thing & too great|excessive|overmuch|sheer|extreme|so much & itself|its own|self & confidence|assurance|boldness|trust|cheek & me|my & troubl*|disturb*|upset*|unsettl*|shook|confus*|threw & mind|spirit|heart|soul", "res"],
          ["denique sic ad illam Quin abis inquam Impurata bestia,", "at last|finally|in short|so|indeed & so|thus|in this way & it|her|the creature & why do you not|why not|will you not|come|be off & go away|be off|get out|leav*|clear off|away with you & say|said|cry|cried|tell*|told & filth*|unclean|foul|dirty|polluted|nasty & beast|creature|brute|animal", "pres"],
          ["teque ad tui similes musculos recondis, antequam nostri vim praesentariam experiaris? Quin abis?", "and & yourself & your own kind|like you|your kind|your sort & like|similar|resembling|the same as & mice|mouse & hid*|bury|tak* yourself back|retir*|shut yourself|stow|creep back & before & my|our|from us & strength|force|violence|power|might & on the spot|immediate|present|instant|ready|at hand & experienc*|feel*|find out|try|tast*|learn*", "pur"],
        ]),
        S("It turns its back and is driven out of the room at once: no delay, when a deep sleep suddenly plunges me into the lowest pit, so that not even the Delphic god himself could easily tell, as the two of us lay there, which was more dead: so lifeless and needing another guard, I was almost not there.", [
          ["Terga vortit et cubiculo protinus exterminatur:", "back* & turn* & and & room|bedroom|chamber & at once|immediately|straight away|forthwith|directly|without delay & driven out|banish*|expel*|put out|cleared out|thrown out|turn* out", "pres.p"],
          ["nec mora, cum me somnus profundus in imum barathrum repente demergit,", "no|not|without & delay|pause|waiting|putting off & when|then & me & sleep|slumber & deep|profound|bottomless|heavy & lowest|deepest|inmost|bottom & pit|abyss|chasm|gulf|the depths & suddenly|all at once|of a sudden|abruptly|without warning & plung*|sink*|sank|sunk|drown*|submerg*|drag* down|send* down", "pres"],
          ["ut ne deus quidem Delphicus ipse facile discerneret, duobus nobis iacentibus, quis esset magis mortuus:", "that & even & god & delphic|of delphi|delphian & himself|very & easily|readily|with ease|without difficulty & tell|distinguish*|decid*|discern*|mak* out|judg*|determin* & two & us|we & lay|ly*|lie|stretch* out & which|who & was|be|were & more & dead", "res", "Apollo at Delphi was the god of knowing things; he would have had to look twice"],
          ["sic inanimis et indigens alio custode paene ibi non eram.", "so|thus|in this way|to such a degree & lifeless|without breath|inanimate|senseless|unconscious & and & need*|requir*|want*|lack* & another & guard*|watch*|keeper* & almost|nearly|all but|as good as|practically & there & not & was|were|am", "impf"],
        ]),
      ],
      "The man of iron, sharper-sighted than Argus, is asleep inside one page of taking the job."),

    P("ga-2-p54", 4, "The Cock Crows", "Apuleius", "Metamorphoses 2.26", "c. AD 170", "f",
      "Thelyphron wakes at dawn, checks the body in a panic, and finds every feature where the inventory said it should be.",
      [
        S("The singing of the crested cohort was just then shouting down the truce of night; at last, woken and terrified with too much fear, I run to the corpse, and with the lamp brought near and his face uncovered I was searching each thing, all of which agreed.", [
          ["Commodum noctis inducias cantus perstrepebat cristatae cohortis;", "just|at that moment|right then|exactly & night & truce|armistice|respite|holiday|interval & singing|song|crowing|cry & shout* down|drown*|ring* out|blar*|clamour*|clamor*|was loud & crested|crest wearing|comb* & cohort|troop|company|regiment|band", "impf", "the crested cohort is the farmyard cocks; Apuleius gives them a military formation"],
          ["tandem expergitus et nimio pavore perterritus", "at last|finally|at length & wok*|awake*|rous*|aroused & and & too much|excessive|great|sheer|overmuch & fear|terror|dread|panic|alarm & terrifi*|frighten*|scared|panic stricken|thoroughly alarmed", "pp"],
          ["cadaver accurro et admoto lumine revelataque eius facie", "corpse|body|the dead man & run|ran|hurri*|rush*|hasten*|dash* & and & brought near|mov* up|held close|applied|put near & lamp|light & uncover*|reveal*|drawn back|laid bare|expos*|unveil* & and & his & face", "abs"],
          ["rimabar singula, quae cuncta convenerant:", "search*|examin*|went over|scrutinis*|scrutiniz*|pri*|inspect*|check* & each|one by one|every detail|item by item & which|that & all|every one|the whole & agree*|tallied|matched|was in order|checked out|correspond*", "plpf"],
        ]),
        S("See, the poor wretched wife, weeping, bursts in anxiously with yesterday’s witnesses, and at once throwing herself on the body and kissing it much and long, she goes over everything by the judgement of the lamp.", [
          ["ecce uxor misella flens cum hesternis testibus introrumpit anxia,", "see|look|behold|lo & wife & poor|wretched|unhappy|miserable & weep*|crying|in tears|sobbing & yesterday|of the day before|the previous day & witness* & burst* in|rush* in|break* in|com* bursting|forc* her way & anxious*|worri*|uneasi*|in distress|full of anxiety", "pres"],
          ["et statim corpori superruens multumque ac diu deosculata", "and & at once|immediately|straight away|instantly|on the spot & body|corpse & throw* herself|fall*|rush* upon|flinging herself|cast* herself|hurl* herself & much|a great deal|many times|over and over & and & long|at length|for ages & kiss*", "pa"],
          ["sub arbitrio luminis recognoscit omnia.", "by|under|in|before & judgement|judgment|verdict|scrutiny|test|witness & lamp|light & go* over|examin*|review*|inspect*|check*|identif*|recognis*|recogniz* & everything|all|every bit", "pres"],
        ]),
      ],
      "The wife repeats the inventory from chapter 24, feature by feature, and the face passes. Nothing is wrong with the body, which is exactly the point."),

    P("ga-2-p55", 4, "A Thousand Sesterces, and a Boast", "Apuleius", "Metamorphoses 2.26", "c. AD 170", "f",
      "He is paid, thanked, counted among the household — and then he opens his mouth.",
      [
        S("And turning she looks for Philodespotus her steward: she orders him to give the good guard his reward without delay, and, when it had been handed over at once: ‘We give you the greatest thanks, young man,’ she says, ‘and by Hercules, for that diligent service we shall count you from now on among our other servants.’", [
          ["Et conversa Philodespotum requirit actorem:", "and & turn*|facing about & philodespotum|philodespotus & look* for|seek*|ask* for|call* for|want*|search* & steward|agent|manager|bailiff|overseer", "pres"],
          ["ei praecipit, bono custodi redderet sine mora praemium,", "him & order*|bid*|direct*|instruct*|tell*|command* & good & guard*|watch*|keeper* & giv*|hand*|pay*|deliver*|render* & without & delay & reward|prize|payment|fee|pay", "pur"],
          ["et oblato statim Summas inquit Tibi, iuvenis, gratias agimus", "and & handed over|offer*|brought|produc*|paid|presented & at once|immediately|straight away|instantly|on the spot & greatest|highest|warmest|utmost|the fullest & say*|said|cri*|tell*|told & you & young man|youth|lad|young fellow & thanks|gratitude & giv*|render*|offer*|owe*|express*", "pres"],
          ["et Hercule ob sedulum istud ministerium inter ceteros familiares dehinc numerabimus.", "and & hercules|heaven & for|on account of|because of & diligent|careful|attentive|painstaking|conscientious|faithful & that|this|the & service|duty|attendance|work|ministry & among|amongst|with & other|the rest of|remaining & servant*|household*|retainer*|domestics & from now on|henceforth|hereafter|in future|after this & count*|number*|reckon*|includ*|list*", "fut"],
        ]),
        S("At this I, spread out into joy at the unhoped for gain and at the gleaming gold pieces, which I kept fanning again and again in my hand, astonished: ‘No, my lady,’ I say, ‘think of me as one of your servants, and as often as you want our help, command it confidently.’", [
          ["Ad haec ego insperato lucro diffusus in gaudium", "this|these words|that & I & unhoped for|unexpected|unlooked for|sudden|windfall & gain|profit|money|takings|windfall & spread out|expand*|melt*|dissolv*|op* out|br*ad*|overflow* & joy|delight|gladness|happiness", "pp"],
          ["et in aureos refulgentes, quos identidem manu mea ventilabam attonitus,", "and & aurei|gold & gleam*|shin*|flash*|glitter*|glow*|bright & which|that & again and again|repeatedly|over and over|time and again|continually & hand & my & fann*|wav*|shak*|waft*|turn* over|toss* & astonish*|stunn*|dazed|thunderstruck|amaz*|struck", "impf"],
          ["Immo inquam Domina, de famulis tuis unum putato,", "no|rather|nay|indeed & say|said|cry|cried|tell*|told & lady|mistress|madam & servant*|slave*|household* & your & one & think*|count*|reckon*|consider*|regard*|tak*", "imp", "putato is a future imperative — the formal register, which is part of what makes the boast so misjudged"],
          ["et quotiens operam nostram desiderabis, fidenter impera.", "and & as often as|whenever|however often|each time & help|service|work|effort|assistance|labour|labor & our & want*|need*|desir*|miss*|call for|requir* & confident*|boldly|without hesitation|freely|readily & command*|order*|bid*|giv* the word|ask*", "imp"],
        ]),
      ],
      "He is paid, praised and offered a place in the household, and cannot leave it there. The sentence he adds is the one that costs him."),

    P("ga-2-p56", 4, "Thrown Out of the House", "Apuleius", "Metamorphoses 2.26–27", "c. AD 170", "f",
      "Offering to watch more corpses for the family turns out to be a curse. They beat him into the street.",
      [
        S("Hardly had I spoken when at once all the servants, cursing me as an abomination, set on me with weapons of every kind snatched up: one to strike my jaws with his fists, another to drive his elbows into my shoulders, this one to dig at my sides with hostile palms, to trample with heels, to tear out my hair, to rip my clothes.", [
          ["Vix effatum me statim familiares omnes nefarium exsecrati", "hardly|scarcely|barely|no sooner|only just & spok*|said|utter*|got the words out & me & at once|immediately|straight away|instantly|on the spot & servant*|household*|retainer*|domestics & all & abomination|accursed|wicked|unspeakable|a monster & curs*|execrat*|damn*|reviling", "dep"],
          ["raptis cuiusquemodi telis insequuntur:", "snatch*|seiz*|caught up|grabb*|taken up & every kind|all kinds|of every sort|whatever|any sort & weapon*|missile*|arms|implements & set on|attack*|pursu*|com* after|fall* on|go* for|chas*", "dep"],
          ["pugnis ille malas offendere, scapulas alius cubitis impingere,", "fist* & one|he & jaw*|cheek*|face & strik*|hit*|batter*|pound*|punch*|smash* & shoulder*|back & another & elbow* & driv*|ram*|thrust*|dig*|jam*|plant*", "inf", "a run of historic infinitives: the blows arrive faster than finite verbs would allow"],
          ["palmis infestis hic latera suffodere, calcibus insultare, capillos distrahere, vestem discindere.", "palm*|hand* & hostile|savage|aggressive|vicious|threatening & this one|this man|a third|here one & side*|ribs|flank* & dig*|jab*|stab*|gouge*|prod*|punch* & heel*|feet|boot* & trampl*|kick*|stamp*|jump*|leap* & hair|locks & tear*|pull*|drag*|rip*|wrench* & clothes|garment*|dress|clothing|tunic & rip*|tear*|rend*|slash*|cut*|shred*", "inf"],
        ]),
        S("So, mangled and torn apart in the manner of the proud youth of Adonis or of the Muses’ bard of Pimplea, I am driven out of the house. And while in the next street I gather my spirits again and too late remember my unlucky and unforeseeing speech, and rightly agree that I had been worthy of even more beatings than that,", [
          ["Sic in modum superbi iuvenis Adonei vel musae vatis Pimpleidos", "so|thus|in this way & manner|fashion|likeness|way|style & proud|haughty|handsome|disdainful|lordly & youth|young man|lad & adonis|adonei & or & muse* & bard|poet|seer|singer & pimplea|pimpleian", "acc", "Adonis was torn by the boar, Orpheus by the women of Thrace; Pimplea was a spring sacred to the Muses"],
          ["laceratus atque discerptus domo proturbor.", "mangl*|torn|lacerat*|ripp*|mauled|shredded & and & torn apart|rent|pulled to pieces|dismember*|ripp* apart|scatter* & house|home|the building & driv* out|thrust* out|push* out|bundl* out|chas* out|expell*", "pres.p"],
          ["Ac dum in proxima platea refovens animum", "and & while|as & next|nearest|neighbouring|neighboring|the following & street|square|thoroughfare & gather*|reviv*|warm*|recover*|restor*|nurs*|pull* together & spirit*|mind|heart|courage|wits", "pa"],
          ["infausti atque improvidi sermonis mei sero reminiscor,", "unlucky|ill omened|ill starred|unfortunate|disastrous & and & unforeseeing|improvident|rash|short sighted|thoughtless|heedless & speech|words|remark|talk|utterance & my & late|belated*|after the event & remember*|recall*|call* to mind|think* back|bethink*", "dep"],
          ["dignumque me pluribus etiam verberibus fuisse merito consentio,", "and & deserv*|worthy|fit & me|I|myself & more|further & even|still|indeed & beating*|blow*|lashes|thrashing*|stripes & be|been|was & rightly|deservedly|with good reason|justly|fairly & agree*|admit*|concede*|acknowledg*|grant*", "pres"],
        ]),
      ],
      "He has offered, in effect, to come back whenever anyone else in the family dies. The household hears it as a curse and treats it as one."),

    P("ga-2-p57", 4, "The Old Man in Black", "Apuleius", "Metamorphoses 2.27", "c. AD 170", "f",
      "The funeral procession comes through the forum, and an old man stops it with an accusation.",
      [
        S("see, the dead man, now wept over for the last time and called by name, had come out, and by ancestral rite, as one of the leading men, was being led in the procession of a public funeral through the forum.", [
          ["ecce iam ultimum defletus atque conclamatus processerat mortuus,", "see|look|behold|lo & now|already & last time|finally|at the end & wept over|mourn*|lamented|bewail*|wept for & and & call*|proclaim*|cried over|hailed & com* out|had come|went out|emerg*|set out|advanc*|proceed* & dead man|corpse|the dead|the body", "plpf", "conclamatio: the dead were called by name three times before the body was carried out"],
          ["rituque patrio, utpote unus de optimatibus,", "and & rite|custom|usage|ritual|ceremony & ancestral|of his fathers|traditional|ancient|native & as|since|seeing that|being & one & leading men|the best|nobles|aristocracy|the first men|notables", "abl"],
          ["pompa funeris publici ductabatur per forum.", "procession|pomp|train|parade|cortege & funeral|burial|obsequies & public|state & led|conduct*|carri*|escort*|tak*|brought & forum|market place|marketplace|square", "impf.p"],
        ]),
        S("A certain man in black runs up, mournful, in tears, tearing at his noble white hair, an old man, and seizing the bier with both hands, with a voice strained indeed but checked by constant sobs: ‘By your honour, citizens,’ he says, ‘by the public sense of duty, stand by a murdered fellow citizen, and punish severely the last outrage in that wicked and criminal woman.", [
          ["Occurrit atratus quidam maestus in lacrimis genialem canitiem revellens, senex,", "run* up|com* up|hurri* up|meet*|rush* forward|present* himself & in black|black robed|in mourning & a certain|some|one & mournful|sad|sorrowful|grieving|dejected & tear*|pluck*|pull*|rend*|wrench* & noble|fine|venerable|handsome|of his years & white hair|grey hair|gray hair|hoary locks & old man|elder|aged man", "pres"],
          ["et manibus ambabus invadens torum,", "and & hand* & both & seiz*|grasp*|grabb*|laying hold|clutch*|taking hold & bier|couch|litter|the bed", "pa"],
          ["voce contenta quidem sed assiduis singultibus impedita,", "voice & strain*|tense|intense|forced|raised|loud & indeed|it is true|certainly|to be sure & but & constant|continual|ceaseless|incessant|unremitting & sob*|gasp*|catching of the breath|hiccup* & check*|hinder*|hamper*|broken|impeded|obstruct*", "abl"],
          ["Per fidem vestram inquit Quirites, per pietatem publicam", "by & honour|honor|faith|loyalty|trust & your & say*|said|cri*|tell*|told & citizens|quirites|romans|countrymen & by & sense of duty|piety|dutifulness|loyalty|devotion & public|common|civic|of the state", "acc"],
          ["perempto civi subsistite,", "murder*|slain|killed|destroy*|done away|cut off & citizen|countryman & stand by|help|support|com* to the aid|defend*|succour|succor", "imp"],
          ["et extremum facinus in nefariam scelestamque istam feminam severiter vindicate.", "and & last|final|utmost|extreme|this latest & outrage|crime|deed|act|wickedness & wicked|abominable|unspeakable|impious|monstrous & and & criminal|villainous|accursed|guilty|wicked & that|this|the & woman & severe*|harshly|sternly|rigorously|with severity & punish*|avenge*|exact* vengeance|tak* vengeance|visit*", "imp"],
        ]),
      ],
      "The accuser is the dead man’s uncle, and he stops a state funeral in the middle of the forum to make the charge."),

    P("ga-2-p58", 4, "Let the Gods Decide", "Apuleius", "Metamorphoses 2.27–28", "c. AD 170", "f",
      "The crowd turns on the widow, who swears by every god that she is innocent. The old man proposes a test.",
      [
        S("For she, and no one else, destroyed by poison the wretched young man, my sister’s son, to please her lover and for the plunder of his inheritance.’ So that old man kept rattling out his lamentable complaints to each man in turn. The crowd meanwhile grew savage, and was driven by the likelihood of the thing to believe the charge: they shout for fire, they look for stones, they urge little boys to the woman’s destruction.", [
          ["Haec enim, nec ullus alius, miserum adulescentem, sororis meae filium,", "she|this woman|her & for|since & not|nor|no & no other|anyone else|one else|another|any & wretched|poor|unhappy|miserable|sad & young man|youth|lad|young fellow & sister & my & son", "nom"],
          ["in adulteri gratiam et ob praedam hereditariam extinxit veneno.", "to please|for the sake of|to gratify|for the favour of|for the favor of|in the interest of & lover|adulterer|the other man & and & for|on account of|because of & plunder|booty|spoil|prize|loot & inheritance|hereditary|the estate & destroy*|kill*|put* out|extinguish*|did away|murder* & poison", "pf"],
          ["Sic ille senior lamentabiles questus singulis instrepebat.", "so|thus|in this way & that|the & old man|elder|aged man|senior & lamentable|piteous|mournful|wretched|doleful & complaint*|lament*|protest*|outcries|grievances & one after another|each|every man|person after person|one by one & rattl*|din*|shout*|clamour*|clamor*|rang out|pour*", "impf"],
          ["Saevire vulgus interdum et facti verisimilitudine ad criminis credulitatem impelli:", "grew savage|rag*|turn* savage|becom* fierce|storm*|was furious & crowd|mob|people|public & meanwhile|from time to time|now and then|at times & and & deed|thing|act|fact|business & likelihood|plausibility|the look of it|probability|appearance of truth & charge|accusation|crime|allegation & belie*|credulity|accepting|conviction & driv*|push*|urg*|impell*|forc*|carri*", "inf"],
          ["conclamant ignem, requirunt saxa, parvulos ad exitium mulieris hortantur.", "shout*|cry*|call*|clamour*|clamor*|yell* & fire & look* for|seek*|hunt*|search*|demand*|call* for & stone* & little boys|small children|urchins|youngsters|the children & destruction|death|ruin|doing away|killing|undoing & woman & urg*|encourag*|egg*|incit*|spur*|exhort*", "pres"],
        ]),
        S("Against this she, with rehearsed weeping, and swearing by all the divine powers as solemnly as she could, kept denying so great a crime. And so that old man: ‘Let us put the judgement of the truth in divine providence. Zatchlas the Egyptian is here, a prophet of the first rank, who long since agreed with me, for a great fee, to bring back a spirit from the underworld for a little while and to animate that body from beyond the frontier of death.’", [
          ["Emeditatis ad haec illa fletibus,", "rehears*|practis*|practic*|studied|prepared|got up & this|these things|that & she & weeping|tears|sobs|crying|lamentation", "abs"],
          ["quamque sanctissime poterat adiurans cuncta numina, tantum scelus abnuebat.", "as|how & solemn*|sacred*|devoutly|earnest*|holy|bindingly & could|was able|in her power & swear*|adjur*|calling to witness|invoking|taking oath & all|every & divine power*|deit*|god*|divinit*|powers & so great|such & crime|wickedness|guilt|deed|offence|offense & deny|denying|denied|denies|disown*|refus*|shak* her head|disclaim*|repudiat*", "impf"],
          ["Ergo igitur senex ille: Veritatis arbitrium in divinam providentiam reponamus.", "so|therefore|accordingly|then & old man|elder|aged man & that|the & truth & judgement|judgment|decision|verdict|arbitration|settling & divine|the gods & providence|foresight|care|will & put|plac*|lay*|leav*|set*|entrust*", "opt"],
          ["Zatchlas adest Aegyptius, propheta primarius,", "zatchlas & is here|is present|has come|stands here|is at hand & egyptian & prophet|seer|priest & first rank|chief|foremost|leading|of the first order|principal", "pres"],
          ["qui mecum iamdudum grandi praemio pepigit", "who|that & me & long since|long ago|some time since|already|this long while & great|large|handsome|big|substantial & fee|reward|payment|price|sum & agree*|bargain*|contract*|settl*|covenant*", "pf"],
          ["reducere paulisper ab inferis spiritum corpusque istud postliminio mortis animare ;", "bring back|lead back|recall*|fetch back|restor* & a little while|for a little|briefly|for a short time & underworld|the dead|those below|the shades|hell & spirit|soul|breath|ghost & body & and & that|this|the & beyond the frontier|from beyond|return from|across the threshold|the far side & death & animat*|giv* life|quicken*|bring to life|put life", "inf", "postliminium was the legal right of return for a citizen taken prisoner abroad; Apuleius applies it to death"],
        ]),
      ],
      "A trial by resurrection, paid for in advance. The uncle has come to the funeral with the prophet already hired."),

    P("ga-2-p59", 4, "Zatchlas the Egyptian", "Apuleius", "Metamorphoses 2.28", "c. AD 170", "f",
      "The prophet is produced: linen, palm sandals, a shaved head. The old man kisses his hands and begs.",
      [
        S("And with that he brings forward into the middle a certain young man wrapped in linen garments, his feet shod in palm sandals, and his head shaved right down to the skin. Having kissed his hands a long while, and touching his very knees:", [
          ["et cum dicto iuvenem quempiam linteis amiculis iniectum", "and & with that|as he spoke|saying this|with the word|at that & young man|youth|lad|young fellow & a certain|some|one & linen & garment*|cloak*|wrap*|robe*|mantle* & wrapp*|cloth*|cover*|clad|thrown over|drap*", "pp"],
          ["pedesque palmeis baxeis inductum", "and & foot|feet & palm & sandal*|slipper*|shoe* & shod|put on|wearing|clad|fitted|drawn on", "pp"],
          ["et adusque deraso capite producit in medium.", "and & right down|all the way|completely|entirely|clean & shav*|shorn|scrap*|razed & head & bring* forward|lead* out|produc*|brought|present* & middle|the midst|the centre|the center|everyone’s view", "pres"],
          ["Huius diu manus deosculatus, et ipsa genua contingens,", "his|this man & long|at length & hand* & kiss* & and & very & knee* & touch*|clasp*|taking hold|grasp*|laying hold", "pa", "clasping the knees is the formal posture of a suppliant"],
        ]),
        S("‘Have pity,’ he says, ‘priest, have pity, by the stars of heaven, by the powers below, by the elements of nature, by the silences of night, and by the Coptic sanctuaries, and by the risings of the Nile, and the secrets of Memphis, and the rattles of Pharos,", [
          ["Miserere ait Sacerdos, miserere,", "pity|hav* mercy|be merciful & say*|said|cri*|tell*|told & priest|holy man|sacerdos", "imp"],
          ["per caelestia sidera, per inferna numina,", "by & heaven*|celestial|the sky & star* & by & below|of the underworld|infernal|nether & power*|deit*|god*|divinit*", "acc"],
          ["per naturalia elementa, per nocturna silentia,", "by & nature|natural & element* & by & night|nocturnal & silence*|stillness*|quiet", "acc"],
          ["et adyta Coptica, et per incrementa Nilotica,", "and & sanctuar*|shrine*|holy places|adyta & coptic|of coptos|egyptian & and & by & rising*|flood*|swelling*|increase*|growth* & nile|nilotic", "acc"],
          ["et arcana Memphitica, et sistra Phariaca,", "and & secret*|mysteries|hidden rites|arcana & memphis|memphitic & and & rattle*|sistra|sistrum* & pharos|pharian|egyptian", "acc", "the sistrum is the rattle of Isis, whose worship closes the whole novel"],
        ]),
      ],
      "Nine invocations in one breath, all Egyptian. Apuleius was from North Africa and an initiate of Isis, and the religion he gives the prophet is the one he took seriously."),

    P("ga-2-p60", 4, "A Brief Loan of the Sun", "Apuleius", "Metamorphoses 2.28", "c. AD 170", "f",
      "The request is modest and exact: not life, but enough of it to name a murderer. Then the prophet goes to work.",
      [
        S("‘give a brief loan of the sun and pour a little light into eyes closed for ever. We do not fight against it, nor do we deny the earth what is its own, but we beg a scant space of life for the comfort of revenge.’", [
          ["da brevem solis usuram", "giv*|grant*|allow*|lend* & brief|short|a little|momentary & sun & loan|use|usufruct|enjoyment|borrowing|interest", "imp"],
          ["et in aeternum conditis oculis modicam lucem infunde.", "and & for ever|eternally|everlastingly|for eternity|for all time & clos*|shut|buried|laid away|seal* & eye* & little|small|modest|slight & light & pour*|infus*|shed*|let* in|instil*", "imp"],
          ["Non obnitimur, nec terrae rem suam denegamus,", "not|no & fight against|resist*|struggl*|oppos*|strive against|push back & nor|not|neither & earth|the ground|the soil & its own|her own|its due|her property & deny|denying|denied|denies|refus*|withhold*|begrudg*|grudg*", "pres"],
          ["sed ad ultionis solacium exiguum vitae spatium deprecamur.", "but & revenge|vengeance|retribution|requital & comfort|consolation|solace|relief & scrap|a little|scant|small|brief|meagre|meager & life & span|space|stretch|interval|time|while & beg*|pray*|entreat*|ask*|plead*|implor*", "dep"],
        ]),
        S("The prophet, won over in this way, puts a little herb on the mouth of the body and another on its breast. Then, turning to the east, silently praying to the risings of the august sun, by the look of so venerable a scene he raised the attention of those present, vying with one another, to so great a marvel.", [
          ["Propheta sic propitiatus herbulam quampiam ob os corporis et aliam pectori eius imponit.", "prophet|seer|priest & so|thus|in this way|like this & won over|appeas*|propitiat*|mollifi*|satisfi*|placat* & herb|sprig|a plant & a certain|some|one & mouth|face & body|corpse & and & another|a second & breast|chest & its|his & put*|plac*|laid|set*|lay*", "pres"],
          ["Tunc orientem obversus incrementa solis augusti tacitus imprecatus", "then|next|at that|thereupon & east|the rising sun|the sunrise & turn*|facing & rising*|increase*|growth*|waxing|flood* & sun & august|majestic|venerable|revered|holy & silent*|without a word|in silence|quietly|to himself & pray*|invok*|calling upon|entreat*", "dep"],
          ["venerabilis scaenae facie studia praesentium ad miraculum tantum certatim arrexit.", "venerable|solemn|awe inspiring|reverend|impressive & scene|spectacle|performance|stage|display & look|appearance|sight|face|aspect & attention|eagerness|interest|enthusiasm|zeal & those present|the bystanders|the onlookers|the people there & marvel|miracle|wonder|prodigy & so great|such & vying|in rivalry|eagerly|one against another|competing & rais*|arous*|excit*|stirr*|strung up|alert*", "pf"],
        ]),
      ],
      "Two herbs and a prayer facing east: the whole apparatus. Everything else the prophet does is theatre, which Apuleius names as such — scaena."),

    P("ga-2-p61", 4, "The Corpse Sits Up", "Apuleius", "Metamorphoses 2.29", "c. AD 170", "f",
      "Thelyphron climbs on a stone for a better view, and watches the body start to breathe.",
      [
        S("I throw myself into the crowd as one of them, and standing on a rather high stone just behind the very bier I was taking in everything with curious eyes: now the chest rises with a swelling, now a healthy vein beats, now the body is filled with breath;", [
          ["Immitto me turbae socium", "throw*|fling*|put*|push*|plung*|insert* & me|myself & crowd|throng|mob|press|people & companion|one of them|a sharer|a member|partner", "pres"],
          ["et pone ipsum lectulum editiorem quendam lapidem insistens", "and & behind|at the back of & very|itself & bier|couch|litter|bed & rather high|higher|raised|somewhat high|taller & a certain|some|one & stone|block|rock & stand*|stood|perch*|mount*|planting myself", "pa"],
          ["cuncta curiosis oculis arbitrabar:", "everything|all|the whole|every bit & curious|inquisitive|prying|eager|keen & eye* & tak* in|observ*|watch*|judg*|survey*|witness*|note*", "impf", "curiosis again — the word Apuleius keeps hanging on Lucius, right up to the moment it ruins him"],
          ["iam tumore pectus extolli, iam salubris vena pulsari, iam spiritu corpus impleri;", "now|at this point|already & swelling|a swell|rising|heaving|distension & chest|breast & ris*|lift*|heav*|rais*|swell* & now & healthy|sound|living|wholesome|strong & vein|pulse & beat*|puls*|throb*|stirr*|is struck & now & breath|spirit|air|life & body & fill*|replenish*|infus*", "inf"],
        ]),
        S("and the corpse rises and the young man speaks out: ‘Why, I beg, do you recall me to the duties of a momentary life, when I am already swimming in the Stygian marshes after the cups of Lethe? Leave off now, I pray, leave off, and let me go to my own rest.’", [
          ["et assurgit cadaver et profatur adolescens:", "and & ris*|rose|sit* up|stand* up|lift* itself|gets up & corpse|body|the dead man & and & speak*|spok*|declar*|utter*|say*|said & young man|youth|lad", "pres"],
          ["Quid, oro, me post Lethaea pocula iam Stygiis paludibus innatantem ad momentariae vitae reducitis officia?", "why|for what|what for & beg|pray|please & me & after & lethe|lethean & cup*|draught*|drink* & already|now & stygian|styx & marsh*|swamp*|pool*|waters|fen* & swim*|floating|drifting & momentary|fleeting|a moment’s|brief|short lived & life & bring back|call back|recall*|lead* back|drag* back & dut*|office*|business|service*|tasks", "pres"],
          ["Desine iam, precor, desine, ac me in meam quietem permitte.", "leav* off|stop|ceas*|hav* done|giv* over|desist & now|at once|I say & pray|beg|please|entreat & and & me & my & rest|quiet|peace|repose & let|allow*|permit*|releas*|send*|giv* over", "imp"],
        ]),
      ],
      "The dead man’s first words are a complaint about being disturbed. He has already drunk from Lethe and would rather not remember anything."),

    P("ga-2-p62", 4, "Poisoned by My Bride", "Apuleius", "Metamorphoses 2.29", "c. AD 170", "f",
      "The prophet threatens him into speaking, and the accusation comes from the bier.",
      [
        S("This voice was heard from the body; but the prophet, somewhat more stirred: ‘Why do you not report each thing to the people,’ he says, ‘and light up the secrets of your death? Or do you not think that by my spells the Furies can be called up, that your weary limbs can be racked?’", [
          ["Haec audita vox de corpore;", "this|these words|the words & heard|came|sounded & voice & body|corpse", "pp"],
          ["sed aliquanto propheta commotior Quin refers ait Populo singula,", "but & somewhat|rather|a good deal|a little & prophet|seer|priest & more stirred|more moved|more roused|more agitated|rather angrier & why do you not|why not|will you not|come & report*|tell*|relat*|giv* back|recount*|declar* & say*|said|cri*|tell*|told & people|crowd|public|the assembly & each thing|every detail|one by one|the particulars|item by item", "pres"],
          ["tuaeque mortis illuminas arcana?", "and & your & death & light* up|illuminat*|bring to light|shed light|reveal*|mak* clear & secret*|mysteries|hidden things|arcana", "pres"],
          ["An non putas devotionibus meis posse Diras invocari, posse tibi membra lassa torqueri?", "or & not & think*|suppos*|believ*|imagin*|reckon* & spell*|curse*|incantation*|devotions|imprecations & my & can|be able|it is possible|may & furies|the dirae|avenging spirits & call* up|invok*|summon*|be called|rais* & can|be able|it is possible|may & you|your & limb*|members & weary|tired|exhausted|slack|feeble & rack*|tortur*|twist*|wrench*|be tormented", "ind"],
        ]),
        S("He takes it up from the bier and with a deep groan so addresses the people: ‘Destroyed by the evil arts of my new bride, and made over to a poisoned cup, I handed my bed, still warm, to an adulterer.’ Then the excellent wife seizes the boldness of the moment and, resisting her husband as he accuses her, argues back with a sacrilegious mind.", [
          ["Suscipit ille de lectulo et imo cum gemitu populum sic adorat:", "tak* up|take*|took|pick* up|respond*|answer*|resum* & he|the other|that one & bier|couch|litter|bed & and & deep|deepest|from the depths|low & groan|moan|sigh & people|crowd|public|the assembly & so|thus|in this way|with these words & address*|appeal*|entreat*|beseech*|speak*|implor*", "pres"],
          ["Malis novae nuptae peremptus artibus et addictus noxio poculo", "evil|wicked|bad|black|vile & new|newly wed|young & bride|wife & destroy*|kill*|murder*|done away|cut off|slain & art*|craft*|practices|devices|wiles & and & made over|consign*|condemn*|handed over|given up|delivered & poison*|noxious|deadly|harmful|baleful & cup|draught|drink|potion", "pp"],
          ["torum tepentem adultero mancipavi.", "bed|couch & warm|lukewarm|unchilled & adulterer|lover|the other man & hand* over|mad* over|surrender*|yield*|gav* up|assign*", "pf"],
          ["Tunc uxor egregia capit praesentem audaciam", "then|at that|thereupon & wife & excellent|outstanding|fine|remarkable|admirable & seiz*|tak*|took|summon*|find*|pick* up & present|of the moment|ready|immediate|instant & boldness|daring|audacity|effrontery|nerve", "pres"],
          ["et mente sacrilega coarguenti marito resistens altercat.", "and & mind|spirit|heart|intent & sacrilegious|impious|blasphemous|godless|profane & accus*|charg*|convict*|denounc*|proving guilty & husband & resist*|standing up to|withstand*|oppos*|fight* back & argu*|wrangl*|dispute*|quarrel*|bandi* words|contradict*", "pres"],
        ]),
      ],
      "The novel’s one piece of courtroom evidence is a corpse, threatened into testifying by a man who has been paid to raise it. Nobody in the crowd finds this odd."),

    P("ga-2-p63", 4, "The Crowd Divides", "Apuleius", "Metamorphoses 2.29–30", "c. AD 170", "f",
      "Half the town wants her buried alive with the body; the other half will not take a corpse’s word for it. The dead man offers proof.",
      [
        S("The people boil, pulling different ways: these say the worst of women should be buried alive at once with her husband’s body, others that no trust should be put in the lie of a corpse.", [
          ["Populus aestuat diversa tendentes:", "people|crowd|mob|public|the assembly & boil*|seeth*|surg*|is in a ferment|rag*|heav* & different ways|opposite ways|apart|in different directions|this way and that & pull*|tending|striving|straining|inclining|press*", "pres"],
          ["hi pessimam feminam viventem statim cum corpore mariti sepeliendam,", "these|some|this side & worst|most wicked|vilest|most evil & wom* & living|alive & at once|immediately|straight away|then and there & body|corpse & husband & buri*|put in the ground|interr*|entomb*", "gdv"],
          ["alii mendacio cadaveris fidem non habendam.", "others|the rest|the other side & lie|falsehood|lying|untruth & corpse|the dead man|a dead body & trust|credit|belief|faith|credence & not|no & giv*|put*|plac*|be had|accord*", "gdv"],
        ]),
        S("But the young man’s speech which followed settled this hesitation; for groaning again more deeply: ‘I will give,’ he says, ‘I will give you proofs of unspotted truth; I will point out, perfectly clearly, something which absolutely no one else can have known.’", [
          ["Sed hanc cunctationem sequens adulescentis sermo distinxit;", "but & this & hesitation|delay|wavering|indecision|doubt & following|which followed|next|that came after & young man|youth|lad & speech|words|talk|utterance|statement & settl*|decid*|resolv*|cut short|brought to an end|determin*", "pf"],
          ["nam rursus altius ingemescens Dabo, inquit Dabo vobis intemeratae veritatis documenta;", "for|since & again|once more|anew|a second time & more deeply|deeper|louder|more heavily & groan*|moan*|sighing & giv* & say*|said|cri*|tell*|told & you & unspotted|unstained|undefiled|pure|untainted|unblemished & truth & proof*|evidence*|demonstration*|tokens|documents", "fut"],
          ["perlucide quod prorsus alius nemo cognoverit indicabo.", "perfectly clearly|quite clearly|plainly|transparently|with perfect clarity & which|something|a thing|what & absolutely|downright|utterly|simply|positively & other|else & no one|nobody|not a soul & know*|learn*|found out|discover* & point* out|indicat*|reveal*|show*|disclos*|mak* known", "fut"],
        ]),
      ],
      "He promises something nobody else could know, which is how an oracle proves itself. What he produces is better than an oracle: an eyewitness who slept through it."),

    P("ga-2-p64", 4, "The Witches Called My Name", "Apuleius", "Metamorphoses 2.30", "c. AD 170", "f",
      "Pointing at Thelyphron, the dead man explains what actually happened in that room.",
      [
        S("Then, pointing me out with his finger: ‘For when this most watchful guard of my body was keeping unbroken vigil over me, the chanting old women, hovering over my remains and for that reason changing their shape again and again in vain, when they had not been able to cheat his careful diligence,", [
          ["Tunc, digito me demonstrans:", "then|at that|thereupon & finger & me & point*|indicat*|showing|singling out|identif*", "pa"],
          ["Nam cum corporis mei custos hic sagacissimus exertam mihi teneret vigiliam,", "for|since & body & my & guard*|watch*|keeper* & this|here & most watchful|keenest|sharpest|most alert|shrewdest|most vigilant & unbroken|strict|wide awake|unremitting|vigilant|close & me & keep*|hold*|maintain*|kept & vigil|watch|guard|wakefulness", "cum"],
          ["cantatrices anus exuviis meis imminentes atque ob id reformatae frustra saepius,", "chanting|singing|enchantress*|witch*|sorceress* & crone*|hag*|old wom* & remains|spoils|leavings|cast off body|my body & my & hover*|threaten*|looming|hanging over|bent on|press* & and & for that reason|on that account|therefore|to that end|because of it & chang*|transform*|reshap*|alter*|taking new shapes|refashion* & in vain|to no purpose|fruitlessly|without success & again and again|often|repeatedly|many times|more than once", "pa"],
          ["cum industriam sedulam eius fallere nequivissent,", "when|since|after & diligence|industry|effort|watchfulness|care & careful|painstaking|assiduous|attentive|unremitting & his & cheat*|deceiv*|elud*|escap*|slip past|get past|trick* & able|could|manag*|succeed*", "cum"],
        ]),
        S("at last, with a mist of sleep thrown over him and him buried in a deep quiet by it, they did not stop calling me by name until, as my sluggish joints and cold limbs were struggling with slow efforts toward obedience to the magic art.", [
          ["postremum, iniecta somni nebula eoque in profundam quietem sepulto,", "at last|finally|in the end|last of all|lastly & thrown over|cast|laid|spread|put|flung & sleep|slumber & mist|cloud|fog|haze|vapour|vapor & him|by it|thereby & deep|profound|heavy|bottomless & quiet|rest|sleep|slumber|repose & buri*|sunk|plung*|drown*|steep*|immers*", "abs"],
          ["me nomine ciere non prius desierunt,", "me & name & call*|summon*|rous*|stirr*|cri*|invok* & not & sooner|before|until|first & stop*|ceas*|leav* off|giv* over|desist*|hav* done", "pf"],
          ["quam dum hebetes artus et membra frigida pigris conatibus ad artis magicae nituntur obsequia.", "than|until & while|as|when & sluggish|dull|numb|heavy|torpid|blunted & joint*|limb*|frame & and & limb*|members|parts & cold|chill|icy|lifeless & slow|sluggish|reluctant|lazy|torpid|laboured|labored & effort*|attempt*|struggl*|exertion*|strivings & art & magic* & striv*|struggl*|strain*|labour*|labor*|exert*|push* & obedience|compliance|service|submission|the bidding", "dep"],
        ]),
      ],
      "The witches could not get past the watchman, so they put him to sleep and called the corpse instead. Which is where the names come in."),

    P("ga-2-p65", 4, "Wax Ears", "Apuleius", "Metamorphoses 2.30", "c. AD 170", "f",
      "The two men share a name. The sleeping one answered to it.",
      [
        S("This man, alive indeed but then dead with sleep, since he is called by the same word as I am, got up at his own name without knowing it, and walking of his own accord in the manner of a lifeless shade, although the doors of the room had been carefully shut, through some hole, his nose cut off first and then his ears, he bore the butchery in my place:", [
          ["Hic utpote vivus quidem sed tum sopore mortuus,", "this man|he|this one & as|since|seeing that|being & alive|living & indeed|it is true|certainly|to be sure & but & then|at the time|at that moment & sleep|slumber & dead", "nom"],
          ["quod eodem mecum vocabulo nuncupatur", "since|because|in that|as & same & me|as I am|as mine & word|name|term|appellation & call*|nam*|known|styl*|addressed", "pres.p", "Thelyphron and the dead man share a name; the whole plot turns on it"],
          ["ad suum nomen ignarus exsurgit", "his & name & without knowing it|unaware|unknowing|in ignorance|not knowing & got up|ris*|rose|stood up|start* up|gets up", "pres"],
          ["et in exanimis umbrae modum ultroneus gradiens,", "and & lifeless|dead|breathless|unbreathing & shade|ghost|shadow|spirit|phantom & manner|fashion|likeness|way|style & of his own accord|unprompted|unbidden|voluntarily|of himself|freely & walk*|pacing|step*|mov*|going|striding", "pa"],
          ["quamquam foribus cubiculi diligenter occlusis,", "although|though & door* & room|bedroom|chamber & careful*|diligent*|thoroughly|close*|securely & shut|clos*|barr*|fasten*|bolt*|lock*", "abs"],
          ["per quoddam foramen prosectis naso prius ac mox auribus vicariam pro me lanienam sustentavit:", "some|a & hole|opening|aperture|chink|gap & cut off|cut away|slic*|sever*|carv*|lopp* & nose & first & and & then|next|soon|presently|afterwards & ear* & in my place|substitute|vicarious|instead of me|as a proxy & me|my & butchery|mutilation|carving|slaughter|a cutting up|the knife & bore|endur*|suffer*|sustain*|underwent|took|put up with", "pf"],
        ]),
        S("and so that the rest of the deception should fit, they apply to him wax shaped exactly in the manner of the cut-off ears, and provide one like his own nose. And now the poor man stands here, having got a reward not for his diligence, but for his mutilation.’", [
          ["utque fallaciae reliqua convenissent", "and & that & deception|trick|fraud|deceit|the cheat & rest|remainder|the other parts|what was left|everything else & fit|agree*|match*|tally|hang together|be consistent", "pur"],
          ["ceram in modum prosectarum formatam aurium ei applicant examussim", "wax & manner|fashion|likeness|shape|form & cut off|cut away|sever*|slic*|lopp* & shap*|mould*|mold*|form*|model*|work* & ear* & him & appl*|put*|fix*|fasten*|attach*|stick* & exactly|precisely|to a nicety|with perfect accuracy|to the line|perfectly", "pres"],
          ["nasoque ipsius similem comparant.", "and & nose & his|the man’s & like|similar|a match|resembling|the likeness & provid*|mak*|suppl*|procur*|prepar*|fit*", "pres"],
          ["Et nunc assistit miser hic praemium non industriae, sed debilitationis consecutus.", "and & now & stand*|is here|is present & poor man|wretch*|poor fellow|unhappy|the poor creature & this|here & reward|prize|pay|payment|fee & not & diligence|industry|effort|hard work|care & but & mutilation|maiming|disablement|crippling|being maimed|his injury & got|obtain*|gain*|won|receiv*|earn*|com* by", "dep"],
        ]),
      ],
      "The inventory passed because the face was patched with wax. The witches took nothing from the corpse at all."),

    P("ga-2-p66", 4, "He Touches His Nose", "Apuleius", "Metamorphoses 2.30", "c. AD 170", "f",
      "The end of the tale, and the reason the man in the corner has been the dinner party’s joke all evening.",
      [
        S("Terrified at these words, I set about testing my luck: putting out my hand I take hold of my nose — it comes away; I feel over my ears — they fall off. And while I am being marked out by the pointed fingers and twisted nods of the bystanders, while the laughter bubbles up, I escape between the feet of those standing round, running with cold sweat.", [
          ["His dictis perterritus tentare fortunam aggredior:", "these|this & word*|said|speech & terrifi*|frighten*|scared|panic stricken|thoroughly alarmed & test*|try*|mak* trial|prov* & luck|fortune|chance & set about|begin*|undertak*|proceed*|attempt*|go about", "dep"],
          ["iniecta manu nasum prehendo, sequitur;", "laying|throwing|reaching|putting & hand & nose & tak* hold|grasp*|seiz*|catch*|grabb*|lay* hold & com* away|follow*|comes off|comes with it|gives way", "pres"],
          ["aures pertracto, deruunt.", "ear* & feel* over|handl*|touch*|finger*|explor*|pass my hand & fall* off|com* away|drop*|tumbl*|com* off", "pres"],
          ["Ac dum directis digitis et detortis nutibus praesentium denotor,", "and & while|as & pointed|straight|outstretched|levelled|leveled|aimed & finger* & and & twisted|turned aside|askew|sideways|wry & nod*|gesture*|signs|motion* & bystander*|those present|the onlookers|the people there & mark* out|point* out|singl* out|is noted|brand*|indicat*", "pres.p"],
          ["dum risus ebullit, inter pedes circumstantium frigido sudore defluens evado.", "while|as & laugh*|mirth & bubbl*|burst*|boil*|br*ak* out|wells up|erupt* & among|between|amid & foot|feet & those standing round|bystander*|the crowd around|onlooker* & cold & sweat & running|streaming|pouring|dripping|flowing|drenched & escap*|get* away|slip* out|got out|com* away", "pres"],
        ]),
        S("Nor afterwards, crippled and ridiculous as this, could I show myself at my father’s house, but with my hair pulled down on this side and that over my ears I hid the wounds, and the disgrace of my nose I have decently covered with this little linen patch, stuck on tight.", [
          ["Nec postea debilis ac sic ridiculus Lari me patrio reddere potui", "not|nor|no & afterwards|after that|later|since then|thereafter & crippled|maimed|disabled|mutilated|broken & and & so|like this|as this|in this state & ridiculous|laughable|absurd|a figure of fun|comic & household god|home|hearth|house|lar & me|myself & father|ancestral|of my family & giv* back|return*|restor*|bring back|tak* back|show* & could|was able|had the heart|managed", "pf"],
          ["sed capillis hinc inde laterum deiectis aurium vulnera celavi,", "but & hair|lock*|tresses & this side and that|here and there|on either side|from side to side & side* & pull* down|let down|drawn down|comb* down|hanging down|cast down & ear* & wound*|injuries|scars|damage & hid*|conceal*|cover*|screen*|kept out of sight", "pf"],
          ["nasi vero dedecus linteolo isto pressim agglutinato decenter obtexi.", "nose & indeed|and|but|as for & disgrace|shame|dishonour|dishonor|the blot|indignity & little linen|linen patch|small cloth|little cloth|linen scrap & that|this & tight*|press*|firm*|close*|hard & stuck on|glued|fasten*|cement*|fixed|attach* & decent*|respectabl*|becoming*|neatly|presentably|properly & cover*|conceal*|hid*|veil*|screen*|overlaid", "pf"],
        ]),
      ],
      "The linen patch has been on his face all through the dinner, which is why the table laughed when Byrrhena asked for the story. Thelyphron’s tale ends; Lucius has one chapter of the Festival of Laughter left before the same joke is played on him."),

    P("ga-2-p67", 4, "The Festival of Laughter", "Apuleius", "Metamorphoses 2.31", "c. AD 170", "f",
      "Byrrhena invites Lucius to tomorrow’s festival, and asks him to invent something funny for the god.",
      [
        S("As soon as Thelyphron set down this story, the fellow drinkers, soaked in wine, renew their laughter again. And while they ask for the drinks customary to Laughter, and so Byrrhena says to me: ‘Tomorrow comes a solemn day, founded from the first cradle of this city, on which day we alone of mortals propitiate the most holy god Laughter with a cheerful and joyful rite.", [
          ["Cum primum Thelyphron hanc fabulam posuit", "as soon as|when|the moment|once & thelyphron & this & stor*|tale*|yarn* & set down|put down|laid down|finish*|ended|clos*", "pf"],
          ["compotores vino madidi rursum cachinnum integrant.", "fellow drinker*|drinking companion*|the drinkers|the company|topers & wine & soak*|drench*|wet|awash|sodden|steep* & again|once more|anew|afresh & laugh*|guffaw*|cackl*|roar* & renew*|start* up|tak* up|resum*|begin* again|set* going", "pres"],
          ["Dumque bibere solita Risui postulant,", "and & while|as|when & drink* & customary|usual|accustomed|traditional & laughter|risus & ask*|demand*|call* for|request*", "pres"],
          ["sic ad me Byrrhaena: Solemnis inquit Dies a primis cunabulis huius urbis conditus crastinus advenit,", "so|thus|in this way & me & byrrhena|byrrhaena & solemn|festival|holy|sacred|appointed & say*|said|cri*|tell*|told & day & first|earliest & cradle|infancy|beginnings|birth|very founding & this & city|town & found*|establish*|institut*|set up|ordain* & tomorrow|the next day & com*|arriv*|approach*|is at hand", "pres"],
          ["quo die soli mortalium sanctissimum deum Risum hilaro atque gaudiali ritu propitiamus.", "which|that & day & alone|only & mortals|men|mankind|the human race & most holy|holiest|most sacred|most revered & god & laughter|risus & cheerful|merry|glad|happy|blithe & and & joyful|joyous|gladsome|festive|of rejoicing & rite|ritual|ceremony|observance|worship & propitiat*|appeas*|win over|please|do honour|do honor|conciliat*", "pres", "Risus, Laughter, is a god Apuleius seems to have invented for Hypata — and the festival is the trap of Book 3"],
        ]),
        S("You will make it more welcome to us by your presence; and would that you might think up something cheerful out of your own wit for the god being honoured, so that we may sacrifice the more and the more fully to so great a divinity.’ ‘Very well,’ I say, ‘and it shall be done as you order. And by Hercules I should like to find some material which so great a god might put on abundantly.’", [
          ["Hunc tua praesentia nobis efficies gratiorem;", "this|it & your & presence|being here|company|attendance & us & mak*|render* & more welcome|more pleasing|more agreeable|pleasanter|more delightful", "fut"],
          ["atque utinam aliquid de proprio lepore laetificum honorando deo comminiscaris,", "and & would that|if only|I wish|may you|how I hope & something|some|anything & own|private|personal & wit|charm|humour|humor|grace|pleasantry & cheerful|gladdening|merry|joyful|delightful & honour*|honor* & god & think up|devis*|invent*|contriv*|mak* up|concoct*", "opt"],
          ["quo magis pleniusque tanto numini litemus.", "that & more & and & more fully|fuller|more completely|more amply & so great|such & divinity|divine power|deity|godhead|god & sacrifice|offer*|propitiat*|pay worship", "pur"],
          ["Bene inquam Et fiet ut iubes.", "good|well|fine|excellent & say|said|cry|cried|tell*|told & and & don*|happen*|it shall be|will be|com* about & as & order*|bid*|command*|direct*|say", "fut"],
          ["Et vellem Hercule materiam repperire aliquam, quam deus tantus affluenter indueret.", "and & should like|wish|would like|want & hercules|heaven & material|matter|subject|theme|stuff & find*|discover*|com* upon|hit on|light on & some|any & which|that & god & such|great & abundant*|richly|amply|generously|lavishly|fully & put on|cloth*|wear*|tak* on|dress*|invest*", "rels"],
        ]),
      ],
      "Lucius promises to supply the festival with something funny. He will, though not in the way either of them expects: Book 3 opens with him on trial as the entertainment."),

    P("ga-2-p68", 4, "Home in the Dark", "Apuleius", "Metamorphoses 2.31–32", "c. AD 170", "f",
      "He leaves the party drunk, and the lamp blows out on the way home.",
      [
        S("After this, at the reminder of my servant, who was pointing out the night, now stuffed with drink myself too, I get up at once and, having bidden Byrrhena a good night, with a staggering step I set out on the way home.", [
          ["Post haec monitu famuli mei, qui noctis admonebat,", "after|following & this|these things|that & reminder|warning|prompting|advice|urging & servant|slave|man|attendant & my & who|that & night|the hour|how late it was|the lateness & point* out|remind*|warn*|mention*|call* attention", "impf"],
          ["iam et ipse crapula distentus,", "now|already & too|also|myself|for my part & drink|wine|the drinking|tipsiness|liquor & stuff*|full|swollen|loaded|bloated|distend*", "pp"],
          ["protinus exsurgo", "at once|immediately|straight away|forthwith|directly & get* up|ris*|rose|stood up|start* up", "pres"],
          ["et appellata prospere Byrrhaena titubante vestigio domuitionem capesso.", "and & bidden|address*|greet*|saying|taking leave|called & good night|well|prosperous*|favourable|favorable & byrrhena|byrrhaena & stagger*|unsteady|wavering|tottering|lurching|reeling & step|foot|footing|gait|tread & homeward|home & set out|tak*|mak*|start*|head*|seiz*", "pres"],
        ]),
        S("But when we enter the first street, by a sudden wind the light we were going by is put out, so that, scarcely freed from the darkness of the unforeseeing night, our toes bruised on the stones, we were getting back worn out to our lodging.", [
          ["Sed cum primam plateam invadimus,", "but & when|as|once & first & street|square|thoroughfare & enter*|com* into|set foot|turn* into|burst* into|reach*", "pres"],
          ["vento repentino lumen, quo nitebamur, extinguitur,", "wind & sudden & light|lamp|torch & which|that & going by|reli*|depend*|guiding us|we were using|was shining & put out|extinguish*|blown out|quench*|went out", "pres.p"],
          ["ut vix improvidae noctis caligine liberati,", "that & scarcely|hardly|barely|only just|with difficulty & unforeseeing|unprovided|unexpected|heedless|improvident & night & darkness|gloom|murk|blackness|mist & free*|releas*|escap*|deliver*|rid|extricat*", "pp"],
          ["digitis pedum detunsis ob lapides, hospitium defessi rediremus,", "toe*|fingers of the feet & bruis*|stub*|batter*|knock*|bash*|pound* & stone*|rock*|cobble* & lodging|inn|house|quarters & worn out|exhausted|tired|weary|spent & get* back|return*|com* back|mad* our way back|reach*", "res"],
        ]),
      ],
      "Everything that follows depends on it being dark, Lucius being drunk, and his having brought a sword."),

    P("ga-2-p69", 4, "Three Men at the Door", "Apuleius", "Metamorphoses 2.32", "c. AD 170", "f",
      "Three big men are hurling themselves at Milo’s door, and are not in the least put off by being seen.",
      [
        S("And while we are now drawing near together, see, three men, lively and with hefty bodies, rushing at our doors with all their strength, and not in the least frightened even by our presence,", [
          ["dumque iam iunctim proximamus,", "and & while|as|when & now|already & together|side by side|in company|arm in arm & approach*|near*|get* close", "pres"],
          ["ecce tres quidam vegetes et vastulis corporibus fores nostras ex summis viribus irruentes", "see|look|behold|lo & three & certain|some|men & lively|vigorous|strapping|sturdy|brisk|hearty & and & hefty|biggish|large|bulky|great & bod*|frames|build* & door* & our & all their|utmost|the top of their|greatest|full & strength|force|might|power & rush*|charg*|hurl*|batter*|throw* themselves|assault*", "pa"],
          ["ac ne praesentia quidem nostra tantillum conterriti,", "and & even & presence|being there|arrival & our & in the least|the least bit|a bit|in the slightest|at all|one jot & frighten*|terrifi*|alarm*|scared|daunted|disturb*", "pp"],
        ]),
        S("but rather attacking the more often with a rivalry of strength, so that to us, and to me especially, they seemed not without reason to be robbers, and indeed the most savage ones.", [
          ["sed magis cum aemulatione virium crebrius insultantes,", "but & rather|more|instead & rivalry|competition|emulation|contest|vying & strength|force|might|their powers & more often|more frequently|again and again|the more repeatedly|thicker and faster & attack*|assault*|leap*|batter*|hammer*|set* on|lunging", "pa"],
          ["ut nobis ac mihi potissimum non immerito latrones esse, et quidem saevissimi, viderentur.", "that & us & and & me & especially|above all|most of all|particularly|chiefly & not & without reason|undeservedly|unjustly|unreasonably|groundlessly & robber*|brigand*|bandit*|thieves & be & and & indeed|what is more|at that|too|moreover & most savage|fiercest|most ferocious|very savage|most violent & seem*|appear*|look*", "res"],
        ]),
      ],
      "Not without reason, Lucius says, and for once he is right about the evidence and wrong about everything else."),

    P("ga-2-p70", 4, "Geryon Slain", "Apuleius", "Metamorphoses 2.32", "c. AD 170", "f",
      "He draws the sword, kills all three, and goes to bed pleased with himself. Book Two ends here.",
      [
        S("Then at once I snatch the sword, which I had brought out covered by my clothes for these uses, freed from its fold, and without hesitating I fly at the middle of the robbers and plunge it as deep as I can into each one, as I met him struggling, until at last, pierced with huge and repeated wounds, they breathed out their spirits before my very feet.", [
          ["Statim denique gladium, quem veste mea contectum ad hos usus extuleram,", "at once|immediately|straight away|instantly & then|so|in short|accordingly|finally & sword|blade & which|that & clothes|cloak|dress|garment|clothing & my & cover*|hidden|conceal*|wrapp*|veil* & these & use*|purpose*|occasion*|need*|emergenc* & brought out|carri*|taken out|brought along|fetch*", "plpf"],
          ["sinu liberatum arripio,", "fold|breast|bosom|cloak|the folds & free*|releas*|got out|drawn|disengag*|clear* & snatch*|seiz*|grabb*|catch*|took|whipp*", "pres"],
          ["nec cunctatus medios latrones involo", "not|nor|no|without & hesitat*|delay*|pausing|waiting|lingering & middle|the midst|the thick|the centre|the center & robber*|brigand*|bandit*|thieves & fly*|flew|rush*|hurl*|charg*|fall* on|lung*", "dep", "Perseus prints the corrupt ‘nee cunctatus’; the standard text has nec cunctatus"],
          ["ac singulis, ut quemque colluctantem offenderam, altissime demergo,", "and & each|one by one|every one|singly & as|when|wherever & whichever|each|every one|any one|him & struggl*|wrestl*|grappl*|fighting|at grips & met|encounter*|found|cam* upon|ran into|light* on & as deep as|deepest|very deep|right in|to the hilt|deeply & plung*|sink*|sank|driv*|bury|thrust*|run* in", "plpf"],
          ["quoad tandem ante ipsa vestigia mea vastis et crebris perforati vulneribus spiritus efflaverint.", "until|till & at last|finally|at length & before|in front of|at & very & feet|footsteps|tracks|steps & my & huge|vast|great|gaping|massive & and & repeated|frequent|many|close|numerous|thick & pierc*|perforat*|bor*|punctur*|run through|riddl* & wound*|gash*|stab*|cut* & spirit*|breath|life & breath* out|gasp* out|pour* out|gav* up|exhal*|expir*", "pur"],
        ]),
        S("Having fought in this way, with Photis already roused by that uproar, I creep into the opened house panting and drenched with sweat, and at once, worn out as I was by a fight with three robbers in place of the slaying of Geryon, I gave myself to bed and sleep at the same time.", [
          ["Sic proeliatus, iam tumultu eo Fotide suscitata,", "so|thus|in this way|like this & fought|battl*|engag*|contend* & now|already & uproar|commotion|din|noise|tumult|racket & that|this|the & photis|fotis|fotide & rous*|wak*|awaken*|stirr*|brought out|alert*", "abs"],
          ["patefactis aedibus anhelans et sudore perlutus irrepo,", "open*|unbarr*|unlock* & house|doors|building|the place & pant*|gasp*|out of breath|breathing hard|heaving & and & sweat & drench*|soak*|wash*|bathed|wet through|running & creep*|crawl*|slip*|steal*|slunk", "pres"],
          ["meque statim utpote pugna trium latronum in vicem Geryoneae caedis fatigatum,", "me|myself & at once|immediately|straight away|instantly & as|since|seeing that|being & fight|battle|combat|struggle & three & robber*|brigand*|bandit*|thieves & in place of|instead of|like|after the manner of|in the stead & geryon & slaying|slaughter|killing|butchery|the death & worn out|exhausted|tired|wearied|spent|fatigu*", "pp", "Hercules killed Geryon, who had three bodies; Lucius has killed three attackers, and rates it the same labour"],
          ["lecto simul et somno tradidi.", "bed|couch & at the same time|together|both|at once & and & sleep|slumber & gav*|hand*|deliver*|surrender*|consign*|commit*", "pf"],
        ]),
      ],
      "Book Two ends with Lucius asleep, pleased with himself, having compared his night to a labour of Hercules. What he actually killed, and what the Festival of Laughter is for, is the first thing Book Three tells him."),

  ]);
})();

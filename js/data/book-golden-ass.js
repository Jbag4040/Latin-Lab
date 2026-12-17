/*
 * The Golden Ass, Book 1 — read page by page.
 * Latin from the Perseus text of Apuleius, Metamorphoses (phi1212.phi002).
 * Apuleius writes periods of fifty or seventy words; a page splits them at clause
 * boundaries so each unit is something a learner can actually compose.
 */
(function () {
  const { S, P, book } = LL;

  book({
    id: "golden-ass",
    title: "The Golden Ass, Book One",
    latinTitle: "Metamorphoseon Liber Primus",
    author: "Apuleius",
    work: "Metamorphoses, Book 1",
    date: "c. AD 170",
    type: "fiction",
    level: 4,
    blurb: "The only Latin novel that survives complete, from its first word. A traveller on the road to Thessaly falls in with two strangers arguing about whether a story can be believed.",
    about: "Apuleius wrote in a deliberately ornate, archaizing Latin that was already old-fashioned when it was new: rare words, piled-up clauses, sound effects everywhere. He is showing off, and he says so. Book 1 is the frame: Lucius, young and far too curious about magic, is riding into the one part of Greece everyone agrees is full of witches. Augustine gave the novel the nickname it still carries.",
    sourceNote: "Text as printed in the Perseus Digital Library. Every page here is verified against it.",
  }, [
    /* ───────── Chapter 1: the prologue ───────── */
    P("ga-1-01", 4, "The Prologue", "Apuleius", "Metamorphoses 1.1", "c. AD 170", "f",
      "The narrator introduces himself by introducing his style: he will string tales together and stroke your ears with them. Two subjunctives govern the whole opening.",
      [
        S("But let me string together for you various tales in that Milesian style, and soothe your kindly ears with a charming whisper,", [
          ["At ego tibi", "but|and|now|yet & i|me|my & you|your|thee|thy", "pron", "ego is emphatic: the verb already carries ‘I’"],
          ["sermone isto Milesio", "style|manner|speech|talk|tongue|strain|fashion & that|this|the & milesian|milesius", "abl.m", "iste points at something the reader knows: ‘that Milesian manner’"],
          ["varias fabulas conseram", "various|varied|assorted|different|sundry|many|all sorts & tale*|stor*|fable*|narrative*|yarn* & string*|weav*|join*|link*|stitch*|sew*|connect*|piece|plait*|knit*|put together|strung", "opt", "conseram: present subjunctive, ‘let me string together’; the form could also be future"],
          ["auresque tuas benivolas", "ear*|hearing & your|thy & kindly|kind|friendly|well-disposed|benevolent|willing|sympathetic|indulgent|attentive|obliging|favourable|favorable", "acc"],
          ["lepido susurro permulceam,", "charming|pleasant|delightful|witty|graceful|elegant|agreeable|neat|pretty|soft & whisper*|murmur*|rustl*|hum|purr & stroke|soothe|caress|charm|beguile|please|lull|tickle|flatter|delight|smooth", "opt", "permulceam must be subjunctive: permulceo is 2nd conjugation, so its future is permulcebo"],
        ]),
        S("if only you will not scorn to look at Egyptian papyrus written on with the sharpness of a Nile reed,", [
          ["modo si papyrum Aegyptiam", "only|just|provided|so long as & if & papyrus|paper|sheet|page|scroll & egyptian|of egypt|nile", "cond"],
          ["argutia Nilotici calami", "sharpness|fineness|point|keenness|wit|subtlety|cleverness|nimbleness|neatness|precision & nile|nilotic|egyptian & reed|pen|quill|stalk|stylus", "abl.i"],
          ["inscriptam", "written|inscribed|covered|marked|scored|penned|lettered|traced", "pp", "inscriptam: perfect passive participle agreeing with papyrum"],
          ["non spreveris inspicere,", "not|don't|won't|never & scorn*|despis*|spurn*|reject*|disdain*|refus*|slight*|think* it beneath & look|inspect|examine|glance|peer|view|read|gaze|consider", "futpf", "spreveris: future perfect in the protasis, which English turns into a present"],
        ]),
        S("so that you may marvel at the shapes and the fortunes of men turned into other forms and restored again into themselves by a mutual bond.", [
          ["figuras fortunasque hominum", "shape*|form*|figure*|appearance*|outline* & fortune*|fate*|lot*|destin*|chance*|luck & men|human*|people|mankind|mortals", "acc"],
          ["in alias imagines conversas", "other|another|different|new & image*|form*|shape*|likeness*|figure*|appearance* & turn*|chang*|transform*|convert*|alter*", "pp"],
          ["et in se rursum mutuo nexu refectas,", "again|back|anew|once more|a second time|in turn & mutual|reciprocal|interlocking|shared|common & bond|link|knot|tie|chain|weave|connection|coupling|binding & restor*|remad*|remak*|refashion*|rebuilt|rebuild|renew*|reform*|put back|made again|brought back", "pp"],
          ["ut mireris.", "marvel|wonder|be amazed|be astonished|admire|be struck|stare|be surprised", "pur", "mireris: deponent, so active in meaning"],
        ]),
        S("I begin. Who is he? Hear it in a few words.", [
          ["Exordior.", "begin|start|commence|set out|embark|open|get going|launch", "dep", "exordior is deponent: passive in form, active in sense"],
          ["Quis ille?", "who & he|that|this|the man", "quest"],
          ["Paucis accipe.", "few|brief|short|briefly & hear|learn|take|receive|listen|understand|get|be told", "imp", "paucis: ablative, ‘in few (words)’"],
        ]),
      ],
      "Nobody has ever settled who “he” is. The speaker’s biography in the next lines fits neither Apuleius himself nor Lucius the hero, and scholars have argued about the gap for a very long time."),

    P("ga-1-02", 4, "Who Is Speaking", "Apuleius", "Metamorphoses 1.1", "c. AD 170", "f",
      "The voice gives its pedigree: Greek by descent, Latin by hard labour. The disclaimer about his own style is itself a display of style.",
      [
        S("Attic Hymettus and Ephyrean Isthmus and Spartan Taenarus, happy soils laid down forever in happier books, are my ancient line:", [
          ["Hymettos Attica", "hymettus|hymettos & attic|athenian|of attica", "nom"],
          ["et Isthmos Ephyraea", "isthmus|isthmos & ephyrean|corinthian|of corinth|ephyraea", "nom"],
          ["et Taenaros Spartiaca,", "taenarus|taenaros|taenarum & spartan|laconian|of sparta", "nom"],
          ["glebae felices", "soil*|clod*|land*|earth|ground*|sod*|turf & happy|fertile|fortunate|blessed|rich|lucky|favoured|favored|productive", "app"],
          ["aeternum libris felicioribus conditae,", "forever|eternally|for all time|everlastingly|for ever|always & book*|writing*|literature|page* & happier|more fortunate|more blessed|luckier|more favoured|more favored & founded|laid down|stored|preserved|established|set|enshrined|buried|planted|kept|hidden|housed|put away|settled", "pp"],
          ["mea vetus prosapia est:", "my|mine & old|ancient|former|long-standing|aged & lineage|line|stock|family|descent|ancestry|race|pedigree|birth|origin", "pred"],
        ]),
        S("there I earned the Attic tongue in the first campaigns of boyhood.", [
          ["ibi linguam Attidem", "there|in that place|where & tongue|language|speech & attic|attica|athenian|greek", "acc"],
          ["primis pueritiae stipendiis", "first|earliest|opening & boyhood|childhood|youth & campaign*|service|soldiering|tour*|term*|pay|wage*|period*", "abl.t", "stipendia: a soldier's years of service, a metaphor for schooling"],
          ["merui.", "earn*|won|win|gain*|acquir*|serv*|deserv*|obtain*|got|get", "pf"],
        ]),
        S("Soon, in the city of Latium, a newcomer to its studies, I attacked and cultivated the native speech of the Quirites with toilsome labour and no teacher leading the way.", [
          ["Mox in urbe Latia", "soon|afterwards|later|next|presently|then & city|town|rome & latian|latin|latium|roman", "prep"],
          ["advena studiorum,", "newcomer|stranger|foreigner|immigrant|incomer|outsider|new arrival|visitor & stud*|learning|school*|pursuit*|subject*", "nom"],
          ["Quiritium indigenam sermonem", "quirites|roman*|citizen* & native|indigenous|home|local|homeborn|born there & speech|language|tongue|talk|idiom", "acc"],
          ["aerumnabili labore,", "toilsome|painful|wretched|grievous|laborious|hard|miserable|troublesome|distressing|exhausting|bitter & labour|labor|toil|effort|work|struggle|hardship|pains", "abl.m"],
          ["nullo magistro praeeunte,", "no|without|not any|never a & teacher|master|instructor|tutor|guide|schoolmaster|mentor & leading|going before|guiding|showing|preceding|going ahead|to lead|to guide|to show", "abs", "ablative absolute: ‘with no teacher going before’"],
          ["aggressus excolui.", "attack*|assail*|set upon|undert*|tackl*|took up|take up|approach*|embark*|went at|begun|began & cultivat*|polish*|perfect*|refin*|work*|develop*|improv*|train*|till*", "pf", "aggressus: perfect participle of the deponent aggredior"],
        ]),
        S("Look, here at the outset I beg pardon, if in any way, as a raw speaker of an exotic and forensic tongue, I shall give offence.", [
          ["En ecce praefamur veniam,", "look|see|behold|here|lo|now & beg|ask|crave|say first|state in advance|preface|request|plead|pray|entreat|premise & pardon|forgiveness|indulgence|leave|grace|mercy|favour|favor|allowance", "pres", "praefamur: deponent, ‘we say beforehand’"],
          ["si quid exotici ac forensis sermonis", "if & any|anything|some|something & exotic|foreign|strange|outlandish|imported|alien & forensic|legal|of the courts|court|courtroom|lawyer|public|business & speech|language|tongue|idiom|talk|diction|style", "gen.pt"],
          ["rudis locutor", "raw|rough|unskilled|untrained|crude|clumsy|inexpert|green|unpolished|awkward|amateur|unpractised|unpracticed & speaker|talker|user", "nom"],
          ["offendero.", "offend*|give offence|give offense|blunder*|stumbl*|trip*|jar*|grate*|annoy*|strike a false note|commit", "futpf"],
        ]),
        S("Indeed this very shifting of voice already answers to the acrobat’s style of learning that I have taken up.", [
          ["Iam haec equidem ipsa vocis immutatio", "already|now|indeed|at once & this|the & very|itself|precise|exact & voice|speech|tongue|accent|language & chang*|shift*|alteration|switch*|exchange|transformation|variation|mutation", "nom"],
          ["desultoriae scientiae stilo", "acrobat*|vaulting|leaping|horse-leaper|desultory|skipping|jumping|trick-riding|rider & knowledge|learning|skill|science|lore|craft|expertise & style|pen|manner|writing|technique", "dat.w"],
          ["quem accessimus", "which|that|whom & took up|take up|taken up|approach*|adopt*|come to|came to|embark*|turn*|enter*|undert*|attain*|attempt*|set out on|taken on", "rel"],
          ["respondet.", "answer*|correspond*|match*|suit*|accord*|fit*|agree*|respond*|reply|is in keeping|tally|chime", "pres", "respondere takes the dative: it answers *to* the style"],
        ]),
        S("We begin a Greekish tale. Reader, pay attention: you will enjoy it.", [
          ["Fabulam Graecanicam incipimus:", "tale|stor*|fable|narrative|yarn & greekish|greek|grecian & begin|start|commence|take up|embark|set out|open", "pres", "Graecanicus is not quite Graecus: ‘Greekish, in the Greek manner’"],
          ["lector intende;", "reader|you who read & attend|pay attention|take heed|listen|look|concentrate|focus|mind|apply yourself|be attentive|prick up|watch", "imp"],
          ["laetaberis.", "enjoy|be glad|be pleased|rejoice|be delighted|take pleasure|delight|be happy|like it|have a good time", "dep", "laetaberis: future of the deponent laetor"],
        ]),
      ]),

    /* ───────── Chapter 2: the road into Thessaly ───────── */
    P("ga-1-03", 4, "The Road into Thessaly", "Apuleius", "Metamorphoses 1.2", "c. AD 170", "f",
      "The story proper begins, and the first word is the destination. Thessaly is where the witches are, and the narrator claims the place as family.",
      [
        S("Thessaly — for there too the roots of my mother’s stock, handed down from that famous Plutarch and later from Sextus the philosopher, his grandson, make glory for us —", [
          ["Thessaliam,", "thessal*", "acc"],
          ["nam et illic", "for|since|because|and & too|also|as well|even & there|in that place|in those parts", "conj"],
          ["originis maternae nostrae fundamenta", "origin|descent|birth|source|stock|line|ancestry & maternal|mother* & our|my & foundation*|root*|base*|ground*|beginning*|basis", "nom"],
          ["a Plutarcho illo inclito", "plutarch & that|the & famous|renowned|celebrated|illustrious|distinguished|well-known|noted|glorious", "abl.ag"],
          ["ac mox Sexto philosopho nepote eius", "and|also & later|afterwards|soon|then|next & sextus & philosopher & grandson|nephew|descendant & his|whose", "abl.ag"],
          ["prodita", "handed down|transmitted|passed down|recorded|reported|descended|derived|published|brought forth|betrayed|produced|told|given", "pp"],
          ["gloriam nobis faciunt,", "glory|fame|renown|honour|honor|distinction|pride|credit & us|me & make|give|bring|win|create|produce|confer|lend", "pres"],
        ]),
        S("that Thessaly I was making for on business.", [
          ["eam Thessaliam", "that|the|this & thessal*", "acc"],
          ["ex negotio", "business|affair*|matter*|errand|work|dealings|trade|occupation|an engagement|duty", "prep"],
          ["petebam.", "make for|making for|head*|seek*|sought|travel*|go*|went|was making|aim*|was bound|bound for|journey*|was after", "impf"],
        ]),
      ]),

    P("ga-1-04", 4, "I Get Down and Walk", "Apuleius", "Metamorphoses 1.2", "c. AD 170", "f",
      "One sentence of fifty-seven words, taken a clause at a time. Four balanced genitive phrases describe the country crossed, then a string of brisk present verbs describes what he does about it.",
      [
        S("After we had measured out the steep of the mountains and the slippery of the valleys and the dewy of the meadows and the cloddy of the plains,", [
          ["Postquam ardua montium", "after|when|once|as soon as & steep|heights|high places|rugged|slopes|crags|difficult & mountain*|hill*", "conj"],
          ["et lubrica vallium", "slippery|slithery|slick|greasy|treacherous & valley*|vale*|dale*|hollow*", "gen.pt"],
          ["et roscida caespitum", "dewy|wet|moist|dew-covered|damp & turf|meadow*|grass*|sod*|greensward|lawn*|sward", "gen.pt"],
          ["et glebosa camporum emensi,", "cloddy|lumpy|clotted|clodded|rough|broken|heavy & plain*|field*|flat*|level*|open country & measur*|travers*|cross*|cover*|pass*|journey*|went over|gone over|made our way", "pp", "emensi: perfect participle of the deponent emetior, so active in sense"],
        ]),
        S("myself riding on a native pure-white horse that was itself quite worn out,", [
          ["me equo indigena peralbo vehens", "i|me|myself & horse|mount|steed|nag & native|local|home-bred|home-grown|of the country|indigenous & white & rid*|carried|carrying|borne|bearing|travel*|mounted|on", "pa"],
          ["eo quoque admodum fesso,", "it|him|that|the horse|he & too|also|as well|likewise|itself|himself & quite|very|thoroughly|utterly|exceedingly|altogether|completely|pretty & tired|weary|worn out|exhausted|spent|done in|fatigued|flagging|jaded", "abs"],
        ]),
        S("in order to shake off my own sitting weariness by the exercise of walking, I jump down onto my feet,", [
          ["ut ipse etiam fatigationem sedentariam", "that|in order|to & myself|my own|for my part|too|even & weariness|fatigue|tiredness|exhaustion|stiffness|cramp & sitting|sedentary|saddle", "pur"],
          ["incessus vegetatione discuterem,", "walking|going on foot|movement|motion|gait|stepping|a walk|pace & liveliness|exercise|stirring|activity|briskness|quickening|invigoration|animation|rousing & shake off|dispel|scatter|drive off|break up|disperse|shake out|work off|dissipate|get rid of|throw off", "iq"],
          ["in pedes desilio,", "foot|feet|ground & jump|leap|spring|get|climb|drop|come|alight|dismount|hop", "pres"],
        ]),
        S("I carefully rub the sweat from the horse’s forehead, stroke his ears, pull off his bridle,", [
          ["equi sudorem a fronte curiose exfrico,", "horse*|his|its & sweat|perspiration|lather|moisture & forehead|brow|face|head|front & carefully|attentively|painstakingly|thoroughly|fussily|diligently|with care|minutely|scrupulously & rub|wipe|chafe|scrape|work|massage|clean|towel", "pres"],
          ["aures remulceo,", "ear* & stroke|soothe|smooth|caress|pet|rub|calm|gentle|soften|fondle", "pres"],
          ["frenos detraho,", "bridle|reins|bit|harness|headstall|bridles & pull off|take off|draw off|remove|strip|drag off|slip off|take away|loosen|unfasten|pull away", "pres"],
        ]),
        S("and I walk him forward gently at an easy pace, until he should work off the trouble of his weariness by the usual and natural relief.", [
          ["in gradum lenem sensim proveho,", "pace|step|walk|gait|amble|rate|stride & gentle|easy|soft|mild|slow|quiet|smooth & gradually|slowly|little by little|by degrees|gently|bit by bit|steadily & lead|walk|bring|move|take|coax|conduct|guide|urge|carry|draw", "pres"],
          ["quoad lassitudinis incommodum", "until|till|as long as|while & weariness|tiredness|fatigue|exhaustion|lassitude & trouble|discomfort|inconvenience|distress|nuisance|burden|disadvantage|ill|annoyance|complaint", "acc"],
          ["alui solitum ac naturale praesidium", "customary|usual|accustomed|habitual|normal|familiar|ordinary & natural|nature's|of nature & relief|remedy|help|protection|aid|defence|defense|resource|safeguard|support|garrison|cure", "nom", "alui: an archaic form, taken as the genitive of alvus, the belly"],
          ["eliquaret.", "work off|strain off|filter|drain|melt away|clarify|purge|dissolve|refine|void|discharge|sweat out|press out|purify|clear", "iq"],
        ]),
      ],
      "The four phrases — ardua montium, lubrica vallium, roscida caespitum, glebosa camporum — are a famous piece of showmanship: a neuter adjective used as a noun with a genitive hanging off it, four times over, in a rhythm that mimics the jolting of the ride."),

    P("ga-1-05", 4, "I Make a Third", "Apuleius", "Metamorphoses 1.2", "c. AD 170", "f",
      "The horse snatches at the grass as it walks. Two travellers are arguing ahead on the road, and Lucius attaches himself to them.",
      [
        S("And while he, at his walking breakfast, leans over and goes for the meadows he passes with his mouth twisted to one side,", [
          ["Ac dum is,", "and|now & while|as|whilst|when & he|the horse|it", "conj"],
          ["ientaculum ambulatorium,", "breakfast|meal|bite|snack|feed|repast|refreshment & walking|on the move|strolling|portable|ambulatory|moving|as he walks|on the go|itinerant", "app"],
          ["prata quae praeterit", "meadow*|grass*|field*|pasture*|lawn* & which|that|he passes|it passes|he goes past|he walks past|passing|goes by|walks by", "rel"],
          ["ore in latus detorto", "mouth|muzzle|head|jaws & side|sideways|aside & twist*|turn*|bent|bend|wrench*|cock*|slew*|screw*|craned|crane", "abs"],
          ["pronus affectat.", "lean*|bend*|stoop*|bent|head down|forward|tilted|low|nose down & go for|goes for|going for|went for|reach*|snatch*|grab*|make for|makes for|aim*|try*|tries|striv*|seek*|attempt*|lay hold|catch*|clutch*|grasp*|nibbl*|court*", "pres"],
        ]),
        S("I make myself a third to two companions who had happened to go on a little way ahead.", [
          ["duobus comitum,", "two & companion*|traveller*|traveler*|fellow*|men|others|party", "dat"],
          ["qui forte paululum processerant,", "who|that & happen*|chance|perchance & a little|slightly|somewhat|a bit|a short way|a trifle & gone ahead|gone on|go on|go ahead|go forward|gone forward|advanc*|walk* ahead|mov* ahead|got ahead|get ahead|press* on|drawn ahead|were ahead|had gone", "plpf"],
          ["tertium me facio.", "third|one of three & myself|me|i & make|making|attach|join|add|become|count|number|turn", "pres"],
        ]),
        S("And while I listen to what sort of talk they were stirring up, one of them said with a burst of laughter: ‘Spare me the lying, with words as absurd and as monstrous as that.’", [
          ["Ac dum ausculto", "and|now & while|as|whilst|when & listen|hear|overhear|attend|eavesdrop|catch", "pres"],
          ["quid sermonis agitarent,", "what|which & talk|conversation|speech|discussion|subject|matter|discourse|words & stir*|carry* on|were having|have|drive|debat*|discuss*|turn*|keep* up|were engaged|canvass*|bandy", "iq"],
          ["alter exerto cachinno", "one|the other|the second|a second & loud|burst|open|out|outright|hearty|great|broad & laugh*|guffaw*|cackl*|roar*|chuckl*|peal*|hoot*", "abl.m"],
          ["Parce inquit", "spare|stop|cease|refrain|leave off|desist|enough|have done|forbear|give over & said|says|cried|exclaimed|put in|remarked", "imp", "parce takes the ablative of the thing to be refrained from"],
          ["In verba ista haec tam absurda tamque immania mentiendo.", "word*|language|talk|terms|phrases & that|those|these|this|such|of yours & so|as|that & absurd|silly|ridiculous|preposterous|nonsensical|senseless|foolish|stupid|out of tune & monstrous|huge|outrageous|enormous|savage|frightful|appalling|dreadful|wild|extravagant|gross|vast & lying|lie|lies|falsehood*|fibbing|inventing|making up|fabricating|untruth*", "ger"],
        ]),
      ]),

    P("ga-1-06", 4, "A Thirst for Anything New", "Apuleius", "Metamorphoses 1.2", "c. AD 170", "f",
      "Lucius interrupts. The self-description is the key to the whole novel: he insists he is not nosy, merely a man who wants to know everything.",
      [
        S("Having heard this, being in any case thirsty for novelty, I said: ‘No indeed, rather — share the talk out.", [
          ["Isto accepto", "this|that|the remark|it|his words|these words & hear*|taken in|catching|caught|receiv*|understood|understand|pick* up|grasp*|once|when", "abs"],
          ["sititor alioquin novitatis", "thirst*|eager|greedy|hungry|craving|athirst|avid|keen|longing|panting & otherwise|in any case|anyway|besides|at any rate|as it was|for that matter|in other respects|always & novelt*|new|news", "nom", "sititor, ‘a thirster’, is Apuleius' own coinage"],
          ["Immo vero inquam", "no|rather|on the contrary|nay|indeed|far from it|not at all|quite the reverse & truly|really|in fact|very|indeed|yes & said|say|put in|replied|cried", "pres"],
          ["Impertite sermonis", "share|impart|give|let me in|pass|bestow|communicate|deal out|hand|grant|spare|allow|let me have & talk|conversation|speech|discussion|story|discourse|words|subject", "imp", "impertire takes a genitive of the thing shared"],
        ]),
        S("Not indeed that I am nosy, but I am a man who would like to know everything, or at any rate most things.", [
          ["non quidem curiosum,", "not|no & indeed|at least|certainly|exactly|really|it is true|admittedly & curious|nosy|inquisitive|prying|meddling|a busybody|meddlesome|snooping|interfering|intrusive|a gossip", "acc", "curiosus is the novel's keyword: curiosity is what ruins Lucius"],
          ["sed qui velim scire", "but|rather|though & who|such as & want|wish|like|desire|am keen|care|love & know|learn|find out|understand|be told|hear", "rels", "velim: subjunctive in a relative clause of characteristic, ‘the sort of man who would want’"],
          ["vel cuncta vel certe plurima:", "either|or|whether & all|everything|the whole & at least|certainly|at any rate|at all events|surely|assuredly|anyhow & most|very many|the greater part|a great many|as much as possible|nearly all", "acc"],
        ]),
        S("At the same time the charming pleasantness of stories will smooth out the roughness of this ridge we are climbing.’", [
          ["simul iugi quod insurgimus aspritudinem", "at the same time|at once|meanwhile|besides|too|also|and & ridge|hill|slope|height|rise|crest|mountain & which|that|we are climbing|we climb|we are going up|we go up|we mount|we are mounting|we ascend|we are ascending|rising before us & roughness|ruggedness|harshness|steepness|difficulty|unevenness|hardness|asperity", "acc"],
          ["fabularum lepida incunditas", "stor*|tale*|fable*|narrative*|yarn* & charming|pleasant|delightful|witty|graceful|agreeable|neat|elegant|amusing & pleasantness|charm|delight|agreeableness|sweetness|enjoyment|fun|pleasure|niceness|jollity", "nom"],
          ["levigabit.", "smooth*|level*|ease|lighten|polish|plane|wear down|flatten|soften|take the edge off|relieve", "fut"],
        ]),
      ],
      "Curiosus is the word to watch. Lucius denies being curious here, and curiosity is precisely what turns him into a donkey four books later — and what ruins Psyche in the story at the centre of the novel."),
  ]);
})();

(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ ADVANCED ═════════════ */
    P("caesar-britain-late-summer", 3, "Late in the Season, Caesar Sails", "Julius Caesar", "De Bello Gallico 4.20.1", "c. 50 BC", "h",
      "Caesar decides to invade Britain with summer nearly gone. A sentence in which an ablative absolute and a concessive clause pile up before the main verb arrives.",
      [
        S("With only a little of the summer left, Caesar, although winters come early in these regions, because all Gaul lies toward the north, nonetheless hurried to set out for Britain.", [
          ["Exigua parte aestatis reliqua,", "little|small|short|slight|scant|meager|brief|tiny & summer & left|remain*|over", "abs", "ablative absolute: ‘a small part of the summer remaining’"],
          ["Caesar,", "caesar", "nom"],
          ["etsi in his locis,", "although|though|even though|even if|albeit|while & these|those|such & place*|region*|area*|part*|land*", "conj", "etsi + indicative: concessive"],
          ["quod omnis Gallia", "because|since|as|for & all|the whole|whole|entire|every & gaul", "conj"],
          ["ad septentriones vergit,", "north|northern|northward|toward the north|towards the north|the north|septentrio & lie*|lean*|slope*|face*|incline*|tend*|turn*|verge*|point*|stretch*|look*|extend*", "pres"],
          ["maturae sunt hiemes,", "early|premature|ripe|come early|arrive early|are early|come soon|come quickly & winter*|wintry|cold|winters|stormy season|winter weather", "pres"],
          ["tamen in Britanniam", "nevertheless|nonetheless|yet|still|however|all the same|even so|but & britain", "adv"],
          ["proficisci contendit,", "set out|depart|start|march|go|leave|journey|proceed|start out|set off & hurr*|strive*|struggle*|rush*|press*|push*|hasten*|exert*|make haste|contend*|insist*|did his best|was eager|was in a hurry|tried|attempt*|make every effort|endeavor*|was determined|resolve*", "inf", "proficisci: deponent infinitive; contendit: ‘hastened, strove’"],
        ]),
      ], "The invasion of 54 BC was more of a reconnaissance, though Caesar claimed enormous success in his report to the Senate."),

    P("livy-scaevola", 3, "To Act and to Suffer Brave Things", "Livy", "Ab Urbe Condita 2.12.9–10", "c. 27 BC", "h",
      "Gaius Mucius, caught in the enemy camp, thrusts his right hand into a fire before King Porsenna. His reply is one of the most famous in Roman history.",
      [
        S("It is Roman both to do and to endure brave things.", [
          ["Et facere", "both|and|too & do|act|make", "inf"],
          ["et pati", "and|also & suffer|endure|bear|undergo|experience|take|put up with|submit|withstand|stand|go through", "inf", "pati: deponent infinitive"],
          ["fortia", "brave|strong|valiant|courageous|bold|heroic|mighty|great|gallant|stout|manly|valorous|stout-hearted|daring|stalwart|fearless|resolute|noble|valiantly|bravely|strongly|boldly|heroically|courageously|stoutly", "acc"],
          ["Romanum est.", "roman|the roman|romans|a roman|the mark of a roman|a roman thing|characteristic of a roman|typical of a roman|like a roman|a roman trait|a roman habit|the way of a roman|a roman way|a roman custom|a roman virtue|roman way|the roman way|roman trait|roman custom|roman virtue|roman habit|roman thing", "pred"],
        ]),
        S("‘Behold,’ he said, ‘so that you may feel how cheap the body is to those who see great glory!’", [
          ["En tibi,", "behold|look|see|here & you|for you|to you", "int"],
          ["inquit,", "said|says|he said|spoke|remarked|declared", "pf"],
          ["ut sentias", "so that|that|in order that & feel|know|perceive|realize|understand|sense|learn|see|recognize|recognise|find", "pur"],
          ["quam vile corpus sit", "how & cheap|worthless|of little value|valueless|trifling|paltry|contemptible|low|insignificant|vile|trivial|mean|unimportant|poor & body|flesh", "iq", "quam + subjunctive: indirect exclamation"],
          ["iis qui", "those|they|people|men & who", "dat"],
          ["magnam gloriam vident.", "great|big|large|immense|vast|high|mighty & glory|fame|renown|honor|honour|distinction|repute & see|behold|view|look|have in sight|perceive|keep in view|observe|notice|contemplate", "pres"],
        ]),
      ], "Porsenna was so astonished by the boy’s courage that he sent him home. Mucius thereafter was called Scaevola, ‘left-handed’."),

    P("livy-romulus-ascends", 3, "Go, Tell the Romans", "Livy", "Ab Urbe Condita 1.16.7", "c. 27 BC", "h",
      "After Romulus disappears in a storm, the senator Proculus Julius claims to have met him on the road. This is what he says Romulus told him.",
      [
        S("‘Go,’ he said, ‘announce to the Romans that the gods in heaven wish my Rome to be the capital of the world.’", [
          ["Abi,", "go|go away|depart|leave|go forth|be off|off with you|go on|away", "imp", "abi: imperative of abire"],
          ["nuntia,", "announce|tell|report|proclaim|declare|inform|bring word|bring news|carry word|give notice", "imp"],
          ["inquit,", "said|he said|says|he says|remarked|spoke|declared|spoke up|replied|answered", "pf", "inquit: ‘he says’"],
          ["Romanis", "roman*", "dat"],
          ["caelestes", "heavenly|celestial|gods|those in heaven|the gods|the heavenly ones|heaven|divine|immortals|deities|those above|the heavenly|inhabitants of heaven|powers above|the powers above|those who dwell in heaven|gods in heaven|heaven's inhabitants|heavenly gods|heavenly beings|heavenly ones", "nom"],
          ["ita velle", "wish*|want*|will*|desire*|intend*|decree*|are willing|be willing|ordain*|determined|mean|purpose", "inf"],
          ["ut mea Roma", "that|so that|for|that my|in order that|namely that & my|mine & rome", "pur"],
          ["caput orbis terrarum sit.", "capital|head|chief|center|centre|top|summit|leader|capital city|principal|source|foremost & world|earth|globe|lands|circle of lands|the lands|all lands|the whole world|the world", "opt", "caput orbis terrarum: ‘the head of the circle of lands’"],
        ]),
      ]),

    P("tacitus-nero-christians", 3, "The Man Called Christus", "Tacitus", "Annales 15.44.2–3", "c. AD 116", "h",
      "Tacitus, after the Fire of Rome, explains who Nero’s scapegoats were. The oldest non-Christian Roman mention of Jesus.",
      [
        S("The crowd called Christians those who were hated for their disgraceful acts.", [
          ["Quos per flagitia", "whom|those whom|who|them|that & disgrace*|shame*|vice*|crime*|outrage*|infamy|abomination*|villainy|scandal*|wicked*|vices|abominable|shameful", "rel"],
          ["invisos", "hated|detested|odious|loathed|hateful|despised|disliked|abhorred|execrated|obnoxious|unpopular", "adj"],
          ["vulgus", "crowd|mob|rabble|people|masses|public|commoners|populace|multitude|common people|the common people|ordinary people|ordinary folk|the many|the vulgar|the common crowd|the common herd", "nom"],
          ["Christianos appellabat.", "christian*|christians & call*|name*|label*|dub*|term*|styl*|address*", "impf"],
        ]),
        S("The founder of that name, Christ, had been put to death under Tiberius’s rule by the procurator Pontius Pilate.", [
          ["Auctor nominis eius", "founder|originator|author|source|origin|creator|initiator|instigator|beginner|authority|inventor|father & name & his|that|its|of that|of this", "nom"],
          ["Christus", "christ|christus", "nom"],
          ["Tiberio imperitante", "tiberius & rule|ruling|reign|reigning|command|commanding|emperor|empire|principate|governing|under|being emperor|in command|while ruling|holding power|as emperor|as ruler|rulership|power|dominion|imperial", "abs", "ablative absolute: ‘Tiberius being in command’"],
          ["per procuratorem Pontium Pilatum", "by|through|under & procurator|governor|prefect|magistrate|steward|agent & pontius|pilate", "prep"],
          ["supplicio adfectus erat.", "punishment|execution|torture|penalty|death|suffering|supplicium|torment & inflicted|affected|visited|subjected|put|had been put|put to|punished|executed|condemned|sentenced|given|killed|dealt|treated|marked|executed|treated|had been executed|had been punished|had been condemned|had been sentenced|had been subjected", "plpf", "adfectus erat: pluperfect passive. supplicio adficere = ‘to put to death’"],
        ]),
      ]),

    P("pliny-hunting-and-writing", 3, "Nets and Notebooks", "Pliny the Younger", "Epistulae 1.6.1", "c. AD 98", "h",
      "Pliny, a hunter without a spear, writes to Tacitus about spending a day by the nets with a notebook in hand.",
      [
        S("I was sitting by the nets; there was within reach not a boar-spear or a lance, but a stylus and writing-tablets.", [
          ["Ad retia", "net*", "prep"],
          ["sedebam;", "sit*|sat|was sitting|was seated|was waiting|stay*|remain*", "impf"],
          ["erat in proximo", "was|there was|lay|were & near|nearby|close|close by|within reach|at hand|next to me|beside me|handy|hand|in the neighborhood|closest|at my side|in arm's reach|close at hand|close to me|next to|next|adjacent", "impf"],
          ["non venabulum aut lancea,", "not|no & boar-spear|hunting spear|spear|javelin|boar spear|hunting-spear & lance|spear|javelin|pike|or", "nom", "venabulum: a spear used for hunting boars"],
          ["sed stilus et pugillares.", "but|rather & stylus|pen|writing implement|writing instrument|stilus & tablet*|notebook*|writing-tablet*|notepad*|pad*|writing tablet*|small tablet*|memo|notes|notepaper|jotter*", "nom", "pugillares: small wax writing tablets"],
        ]),
      ], "The letter goes on to claim that you can think better in the quiet of a forest, and urges Tacitus to take tablets with him when he hunts."),

    P("ovid-human-face-upward", 3, "A Face Raised to the Sky", "Ovid", "Metamorphoses 1.84–86", "c. AD 8", "f",
      "Ovid’s account of the creation of humankind. A sentence built around a concessive cum-clause and a double infinitive.",
      [
        S("And although the other animals look down at the ground, he gave man a lofty face and bade him look at the sky and lift an upright countenance to the stars.", [
          ["Pronaque", "look* down|looks down|look down|bent|prone|bowed|facing downward|face down|stooping|looking down|leaning forward|inclined|downward|downwards|head-down|looking downward", "adj", "prona agrees with animalia (poetic word order)"],
          ["cum spectent", "although|while|when|since|whereas & look|gaze|face|look at|gazes", "cum"],
          ["animalia cetera", "animal*|creature*|beast* & other|rest|remaining", "nom"],
          ["terram,", "earth|ground|land|soil|dirt", "acc"],
          ["os homini sublime dedit", "face|mouth|countenance|features|visage & man|human|mankind & lofty|high|raised|upward|uplifted|elevated|upturned|erect|exalted|on high|tall|upraised|sublime|upright & gave|granted|bestowed|endowed", "pf"],
          ["caelumque videre iussit", "sky|heaven|heavens & see|look|gaze|look at|behold|watch & ordered|bade|commanded|told|bid|instructed|directed|enjoined", "pf", "iubere + accusative and infinitive"],
          ["et erectos ad sidera", "upright|erect|raised|lifted|uplifted|upturned|straight|elevated|held high|turned up|exalted|standing & star*|heavens|constellations", "pp"],
          ["tollere vultus.", "lift*|raise*|carry*|hold* up|elevate*|turn* up|toss* & face*|countenance*|expression*|look*|visage*|features", "inf"],
        ]),
      ]),

    P("ovid-pygmalion-statue", 3, "The Statue That Is Too Lovely", "Ovid", "Metamorphoses 10.247–249", "c. AD 8", "f",
      "The sculptor Pygmalion carves an ivory woman so beautiful that he falls in love with her. Ovid compresses the whole story into one sentence.",
      [
        S("Meanwhile he skillfully carved snow-white ivory with wondrous art and gave it a form that no woman can be born with, and he conceived a love for his own work.", [
          ["Interea niveum", "meanwhile|in the meantime|meantime & snow-white|snowy|white as snow|snowlike|white|snow white|snow-like", "adj"],
          ["mira feliciter arte", "wonderful|wondrous|marvelous|marvellous|amazing|remarkable|astonishing|miraculous|admirable|extraordinary|astounding & happily|successfully|skillfully|skilfully|fortunately|luckily|with success|felicitously|expertly|well|blessedly|auspiciously & art|skill|craft|craftsmanship|technique", "abl.m"],
          ["sculpsit ebur", "carved|sculpted|chiseled|fashioned|cut|shaped|engraved|made|hewed|hewn|worked & ivory", "pf"],
          ["formamque dedit,", "form|shape|figure|beauty|appearance & gave|bestowed|granted|endowed|lent|gives", "pf"],
          ["qua femina nasci", "which|that|whom & woman|female|girl & be born|born|is born|come into being", "rel"],
          ["nulla potest,", "no|none|not any|no woman|never & can|could|is able|able|able to|may", "pres"],
          ["operisque sui", "work|creation|handiwork|artwork|piece|labor|labour|production|task|creation & own|his|its|of his|of its", "gen"],
          ["concepit amorem.", "conceived|formed|felt|took|developed|fell into|caught|began to feel|fell in|gained|conceive|got|received|experienced|came to feel|came to have|grew|taken|took up|took on|began to have|began to experience|contracted|entertained|imbibed|drank in|breathed in|breathed|drew in|took in & love|passion|desire|affection|infatuation", "pf", "concipere amorem: idiom, ‘to fall in love’"],
        ]),
      ], "In Ovid’s version, Pygmalion prays to Venus for a woman like his statue. Venus brings the statue to life."),

    P("virgil-felix-qui-potuit", 3, "Happy the Man Who Knows the Causes", "Virgil", "Georgics 2.490–492", "29 BC", "f",
      "A famous macarism (a ‘happy is the man’ line) about the philosopher’s freedom from fear. Virgil may be thinking of Lucretius.",
      [
        S("Happy is he who has been able to learn the causes of things, and has trampled all fears and inexorable fate and the din of greedy Acheron underfoot.", [
          ["Felix qui potuit", "happy|fortunate|lucky|blessed|blest & who|he who|the man who|one who|whoever & able|could|was able|has been able|managed|had the power|has managed|had been able", "rel"],
          ["rerum cognoscere causas", "thing*|world|nature|universe|reality|existence & cause*|reason*|origin*|source*|explanation* & learn*|know*|understand*|discover*|grasp*|comprehend*|fathom*|recognize|recognise*|find* out|perceive*|investigate*|study", "inf", "cognoscere: ‘to come to know’"],
          ["atque metus omnis", "and|also & fear*|dread*|terror*|anxiet* & all|every|each", "acc"],
          ["et inexorabile fatum", "inexorable|relentless|implacable|unyielding|inflexible|merciless|stern|pitiless|ruthless|inevitable|inescapable|unavoidable|unrelenting|remorseless & fate|destiny|doom", "acc"],
          ["subiecit pedibus", "put|placed|threw|cast|laid|set|subdued|trampled|subjected|trod|crushed|brought|placed beneath|trod on|trampled on|trampled underfoot|put under|put beneath|laid beneath|cast beneath|thrown beneath|threw beneath|threw under|cast under|cast down|treads|trampled down|stamped|stamped on|squashed|spurned & feet|foot|underfoot|under his feet|under foot|beneath his feet|beneath", "pf"],
          ["strepitumque Acherontis avari.", "din|noise|roar*|clamor*|racket|uproar|rumble|rumbling|crashing|sound|rattle|hubbub|tumult|commotion & acheron|the underworld|hell|river of the underworld|hades & greedy|grasping|insatiable|avaricious|covetous|rapacious|greed*|miserly|ravenous|stingy", "acc"],
        ]),
      ]),

    P("virgil-tityre", 3, "Tityrus Under the Beech", "Virgil", "Eclogues 1.1–2", "c. 38 BC", "f",
      "The opening of the first Eclogue is one of the most pastoral scenes in Latin: a shepherd lies in the shade and plays his pipe.",
      [
        S("Tityrus, you, lying under the cover of a spreading beech, practice a woodland song on a slender reed.", [
          ["Tityre,", "tityrus", "voc"],
          ["tu patulae", "you & spreading|broad|wide|open|ample|expansive|sprawling|outstretched|extended|extensive|far-spreading|widespread|stretched out|wide-spreading|leafy|large|big|branching", "pron"],
          ["recubans", "lying|reclining|resting|stretched|lying back|lying down|stretched out|laid|lounging|leaning back|reposing|sprawled|lazing|relaxed|at rest|sitting|sitting back|lying at ease|taking your ease", "pa"],
          ["sub tegmine fagi", "cover|shade|canopy|shelter|roof|covering|protection|leaves|foliage|awning|umbrage|screen|branches|boughs|under the cover & beech|beech tree|beech-tree|fagus", "prep"],
          ["silvestrem tenui", "woodland|sylvan|rustic|rural|forest|of the woods|wild|silvan|pastoral|country|wooded|woody|rude|of the forest|woods & slender|thin|fine|delicate|light|slim|slight|tenuous|humble|small|simple|modest", "adj"],
          ["Musam meditaris avena.", "muse|song|poem|verse|music|poetry|woodland muse|pastoral muse|pastoral song|tune|strain & practice|practise|rehearse|ponder|meditate|study|compose|contemplate|think on|work on|work at|exercise|devise|play|are practicing|are practising|are composing|are rehearsing|are pondering|are meditating|are studying|are contemplating|are thinking & reed|oat|oaten|pipe|straw|oat-pipe|oaten pipe|oat stalk|oaten reed|shepherd's pipe|stalk", "pres"],
        ]),
      ]),

    P("horace-soracte-snow", 3, "Mount Soracte in the Snow", "Horace", "Odes 1.9.1–4", "23 BC", "f",
      "A winter ode: ‘look how the mountain stands white with deep snow’. It leads into Horace’s advice to pile logs on the fire and open the wine.",
      [
        S("You see how Soracte stands white with deep snow, and the laboring woods can no longer bear their load, and the rivers have stopped with sharp frost.", [
          ["Vides ut", "see|do you see|you see|behold|look & how|as|that", "pres"],
          ["alta stet nive", "deep|high|lofty|thick|heavy & stand* & snow", "iq", "stet: subjunctive in an indirect question"],
          ["candidum Soracte", "white|bright|shining|gleaming|glistening|brilliant|snowy|snow-white|dazzling|glittering & soracte|mount soracte", "adj"],
          ["nec iam sustineant", "no longer|not any longer|no more|not now|no more|not already|not yet|not any more|already not & bear|support|sustain|carry|hold up|hold|endure|stand|withstand|stay under", "iq"],
          ["onus silvae laborantes", "load|burden|weight|freight|charge & wood*|forest*|trees & laboring|labouring|straining|struggling|toiling|suffering|groaning|burdened|tired|weighed down|bending|overburdened|distressed|exhausted|heavily laden|laden|bowed", "nom"],
          ["geluque flumina", "frost|ice|cold|freezing|chill & river*|stream*|rivulet*", "abl.c"],
          ["constiterint acuto.", "stopped|halted|stood still|stood|froze|are frozen|have frozen|have stopped|stand still|remained|become still|have halted|come to a standstill|come to a halt|been halted|solidified|have stood still|congealed|are halted|stand fast|have become still|stay still|have come to a standstill|have solidified|have come to a halt|stiffened|become fixed|stopped flowing|are still|stand motionless|stand|have stood & sharp|bitter|keen|biting|piercing|severe|harsh|cutting|fierce|acute|pointed|shrill|cold|icy|crisp|hard|intense|stinging|freezing", "futpf", "constiterint: perfect subjunctive in the indirect question, ‘have stopped’"],
        ]),
      ]),

    P("horace-integer-vitae", 3, "The Man of Upright Life", "Horace", "Odes 1.22.1–4", "23 BC", "f",
      "A man of clean life needs no weapons; Horace himself, he claims, was protected from a wolf by his own innocent song. The first stanza is a lesson in adjective–noun interplay.",
      [
        S("The man of upright life and free from crime needs no Moorish javelins or bow, nor a quiver heavy with poisoned arrows, Fuscus.", [
          ["Integer vitae", "upright|blameless|sound|unimpaired|pure|whole|honest|honorable|innocent|of upright|of sound|of blameless|spotless|unblemished|of irreproachable|irreproachable|upright in|upright of|virtuous & life|conduct", "adj", "integer vitae: genitive of respect, ‘upright in life’"],
          ["scelerisque purus", "crime*|wickedness|guilt|sin*|wrong*|evil|villainy|misdeed*|iniquity & free|pure|clean|innocent|untainted|unstained|clear|stainless|unpolluted|unspotted|unsullied|uncontaminated|untouched|undefiled|clean of|free from|free of|devoid of", "adj"],
          ["non eget", "need*|lack*|want*|require*|have no need|is in need|is without|has no use|does not need|does not lack|doesn't need|doesn't lack|is not in need|is not in want", "pres", "egere + ablative: ‘to lack, need’"],
          ["Mauris iaculis", "moor*|moorish|african|libyan|north african|mauretanian|mauritanian & javelin*|dart*|spear*|lance*|missile*", "abl"],
          ["neque arcu", "nor|neither|not & bow", "abl"],
          ["nec venenatis gravida", "nor|neither|not & poison*|venom*|envenomed|poisoned|toxic & heavy|laden|loaded|full|pregnant|weighed down|burdened|teeming|replete|filled|stuffed|crammed|big|swollen", "adj"],
          ["sagittis, Fusce, pharetra,", "arrow*|dart*|shaft* & fuscus & quiver", "abl"],
        ]),
      ]),

    P("horace-ars-poetica-monster", 3, "A Painter’s Chimera", "Horace", "Ars Poetica 1–2", "c. 19 BC", "f",
      "How the Ars Poetica starts: if a painter joined a horse’s neck to a human head, would you laugh? Horace’s point is about the unity of a poem.",
      [
        S("If a painter wished to join a horse’s neck to a human head, and to spread varied feathers over limbs gathered from everywhere,", [
          ["Humano capiti", "human|man's|of a man|man-like|a man's|a human|manlike & head", "dat", "capiti: dative with iungere, ‘to join to a head’"],
          ["cervicem pictor equinam", "neck|nape|neckline & painter|artist & horse|horse's|equine|of a horse|of horse|horse-like|horselike", "acc"],
          ["iungere si velit", "join|unite|attach|fasten|yoke|connect|put|couple|combine|add|fix|link|marry|fit|put together & if & wish*|want*|should wish|should want|were to want|were to wish|were willing|chose|should choose|should decide|decided|decide", "cond", "si velit: present subjunctive in a conditional (‘if he should wish’)"],
          ["et varias", "and|also & varied|various|different|multicolored|multicoloured|many-colored|many-coloured|diverse|colorful|colourful|variegated|motley|manifold|assorted|several|many|differing|dissimilar|mixed|particoloured|party-colored|many-hued|bright", "adj"],
          ["inducere plumas", "spread|put|cover|draw|lay|clothe|bring|overlay|cast|add|apply|put on|spread over|cover with|throw over|bring over|lead|introduce|clothing|insert|attach|add & feather*|plume*|wing*|plumage|feathers|plumes", "inf"],
          ["undique conlatis membris,", "everywhere|from everywhere|from all sides|from all over|on all sides|from all parts|from every side|from all quarters|from any quarter|from all directions|from all places|all over & gathered|collected|brought together|assembled|put together|combined|collated|compiled|joined|amassed|obtained|drawn|taken|from various|from different & limb*|member*|parts|body parts", "abs", "ablative absolute: ‘limbs having been gathered from everywhere’"],
        ]),
      ]),

    P("catullus-51-par-deo", 3, "He Seems to Me Equal to a God", "Catullus", "Carmen 51.1–4", "c. 55 BC", "f",
      "Catullus’s adaptation of Sappho: a man who sits opposite a woman is equal to the gods; the poet, meanwhile, is falling to pieces. A study in ‘ille’ and a relative clause.",
      [
        S("That man seems to me to be equal to a god, that man, if it is right, seems to surpass the gods, who, sitting opposite you, again and again looks at you and hears you.", [
          ["Ille mi par", "that|he|that man|this & me|to me|my & equal|peer|match|equivalent|the equal|similar|like|comparable|on a par|on par|a match|as good|even|on equal terms", "dem", "mi = mihi (dative)"],
          ["esse deo videtur,", "be|to be|is|being & god|deity|divinity & seems|appears|seem|appear|is seen|is thought|is considered", "pres", "videtur + infinitive + dative"],
          ["ille, si fas est,", "that|he|that man|this & if & right|lawful|permitted|allowed|proper|permissible|divine law|licit|sanctioned|right and proper|fitting|not forbidden|religiously permissible|sacred law|no sin|within divine law|within divine right|within right|in accordance with divine law|in accord with divine law|according to divine law", "cond", "fas est: ‘it is lawful by divine law’"],
          ["superare divos,", "surpass|exceed|overcome|excel|outdo|conquer|beat|overtake|outstrip|outshine|transcend|go beyond|be superior to|be better than|be greater than|be above|go past|rise above|master|defeat & god*|deities|divinities|the gods", "inf"],
          ["qui sedens adversus", "who|he who|the one who|one who|that he who & sitting|seated|sit*|sat & opposite|across|facing|in front|face to face|before you|before|in front of you|directly opposite|across from|opposite you|across from you|right across|over against|facing you|facing her|facing him|right opposite", "pa"],
          ["identidem te spectat", "again and again|repeatedly|continually|constantly|over and over|time and again|incessantly|frequently|all the time|continuously|without ceasing|ceaselessly|persistently|perpetually|time after time|often|on and on|again|always & you|thee & watch*|look* at|gaze* at|see*|observe*|view*|behold*|stare* at|contemplate*|eye*", "pres"],
          ["et audit", "and|also|too & listen*|hear*|hears|attend*|heed*", "pres"],
        ]),
      ]),

    P("propertius-cynthia", 3, "Cynthia First Captured Me", "Propertius", "Elegies 1.1.1–2", "c. 29 BC", "f",
      "The opening of Propertius’s first book of love elegies: a poet who has been untouched by desire finds himself conquered by a pair of eyes.",
      [
        S("Cynthia first captured wretched me with her eyes, a man touched by no desires before.", [
          ["Cynthia prima", "cynthia & first|primary|foremost|at first|initially|before all|earliest|in the first place|at the start|originally", "nom"],
          ["suis miserum me", "her|own|her own|with her|by her & wretched|miserable|poor|unhappy|unfortunate|hapless|pitiable|ill-starred|unlucky|sad & me|myself|i", "pron"],
          ["cepit ocellis,", "captured|seized|caught|took|captivated|overcame|conquered|snared|trapped|gripped|ensnared|won|took captive|took prisoner|made captive|enthralled|grabbed|has captured|has seized|has caught|has taken|has captivated|has conquered|has snared|has trapped|has gripped|has ensnared & eyes|little eyes|eye|dear eyes|eyelets|lovely eyes|bright eyes|glances|eyes", "pf"],
          ["contactum nullis", "touched|affected|smitten|struck|infected|moved|reached|untouched|untainted|unaffected|unmoved|stirred|not touched|never touched|not affected|not stirred|unstirred|having touched & no|none|not any|without", "pp", "contactum: perfect passive participle of contingere, agreeing with me"],
          ["ante cupidinibus.", "before|previously|earlier|formerly|till then|until then|beforehand|hitherto|up to then & desire*|passion*|longing*|cupids|loves|lust*|yearning*", "abl.i"],
        ]),
      ]),

    P("lucretius-religion-oppressed", 3, "Human Life Lay Crushed", "Lucretius", "De Rerum Natura 1.62–65", "c. 55 BC", "f",
      "Lucretius’s picture of life under religious fear, just before he introduces Epicurus as the Greek hero who stood up to it.",
      [
        S("When human life lay foully before our eyes, crushed on earth beneath heavy religion, which showed its head from the regions of heaven, standing over mortals with a hideous face,", [
          ["Humana ante oculos", "human|man's|of man|mankind's|of mankind|mortal & before|in front of|in the sight of|under|within sight of|in & eyes|sight|view|gaze", "prep"],
          ["foede cum vita iaceret", "foully|shamefully|disgracefully|hideously|miserably|ugly|vilely|in disgrace|basely|horribly|abjectly|wretchedly|in a foul manner|in a disgusting way|squalidly|filthily & when|while|since|although|as & life & lay|lay prostrate|was lying|lying|lies|lie", "cum"],
          ["in terris oppressa", "earth|lands|ground|land|world|the earth & crushed|oppressed|weighed down|burdened|overwhelmed|pressed down|overpowered|prostrate|crushed down|ground down|bowed|bowed down|trampled|downtrodden|overborne|beaten|beaten down|suppressed|afflicted", "pp"],
          ["gravi sub religione,", "heavy|grievous|oppressive|burdensome|weighty|serious|severe|grave|crushing|harsh|dreadful|cruel & beneath|under & religion|superstition|piety|religious|faith|worship|cult|religious fear", "prep"],
          ["quae caput a caeli", "which|that|who|she & head|face & from & heaven|sky|heavens|the heavens", "rel"],
          ["regionibus ostendebat", "region*|quarter*|areas|zones|parts|districts|realms|expanses|tracts|lands & show*|display*|reveal*|exhibit*|point*|present*|raise*|lift*|stick*|put out|thrust", "impf"],
          ["horribili super aspectu", "horrible|terrible|dreadful|frightful|hideous|horrid|fearful|grisly|terrifying|ghastly|appalling|horrifying|awful|dire|fearsome|horrific|monstrous|frightening|shocking & above|over|looming|upon|from above|from over|overhead|at|by|with|in|looking down|hanging|standing over|towering|looming over & aspect|look|appearance|sight|face|visage|countenance|view|gaze|expression|mien|form", "abl.m"],
          ["mortalibus instans,", "mortal*|man*|human*|people & stand*|hang*|loom*|hover*|threaten*|press*|impend*|bear* down|urgent*|pressing|insist*|menac*|overhang*|brood*", "pa"],
        ]),
      ]),

    P("cicero-verres-crucifixion", 3, "To Crucify Is Worse", "Cicero", "In Verrem 2.5.170", "70 BC", "h",
      "Cicero’s climax in the case against the governor Verres, who had crucified a Roman citizen in Sicily. A staircase of increasing crimes, ending in a question.",
      [
        S("It is a crime to bind a Roman citizen, an outrage to flog him, almost parricide to kill him: what shall I say of lifting him onto a cross?", [
          ["Facinus est", "crime|outrage|wicked deed|misdeed|villainy|wicked act|evil deed|criminal act|atrocity|offence|offense|wrong|crime|wickedness|deed|act|iniquity|sin & is", "pred"],
          ["vincire civem Romanum,", "bind|tie|chain|fetter|put in chains|imprison|shackle|tie up|restrain|fasten & citizen & roman", "inf"],
          ["scelus verberare,", "crime|outrage|wickedness|sin|evil|impiety|villainy|guilt|wrong|atrocity|abomination & flog|scourge|beat|whip|lash|strike|thrash|flagellate|punish|hit|cane|birch|thrash|belabor|belabour|lacerate|scourg*|flog*|beat*|whipp*|lash*", "inf"],
          ["prope parricidium", "almost|nearly|practically|virtually|all but|nigh|close to|well-nigh|very nearly|just about|pretty much|as good as & parricide|murder of a parent|murder of a kinsman|parricidium|patricide|killing of a father|killing of a parent|killing a parent|killing a father|kinsman|a killing|killing|a murder|murder|the murder of a parent|the murder of a father|the murder of a kinsman|the crime of parricide", "pred"],
          ["necare:", "kill*|murder*|slay*|slaughter*|put to death|put* to death|execut*|do away|despatch*|dispatch*", "inf"],
          ["quid dicam", "what|why & say|speak|call|tell|mention|name|should i say|shall i say|am i to say|can i say|can i call|am i to call|shall i call|should i call|shall i mention|should i mention|am i to mention|can i mention", "opt", "dicam: deliberative subjunctive, ‘what am I to say?’"],
          ["in crucem tollere?", "cross|gibbet|crucifix|the cross|crucifixion|a cross|stake|scaffold|gallows & lift*|raise*|hang*|put*|hoist*|nail*|crucif*|string*|take* up|carry* up|strik*|exalt*", "inf"],
        ]),
      ]),
  ]);
})();

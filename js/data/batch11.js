(function () {
  const { S, P, add } = LL;
  add([
    /* ═════════════ INTERMEDIATE ═════════════ */
    P("caesar-brave-centurions", 2, "Two Centurions, One Rivalry", "Julius Caesar", "De Bello Gallico 5.44.1", "c. 50 BC", "h",
      "The opening of the famous rivalry of Pullo and Vorenus, under siege in Cicero’s camp. Caesar sets the scene with the simplest of sentences.",
      [
        S("In that legion there were very brave men, centurions.", [
          ["Erant in ea legione", "were|there were|there was|existed & in & that|this|the|it & legion", "impf"],
          ["fortissimi viri,", "brave*|bold*|strong*|valiant*|courageous|gallant|heroic|stout* & men|man|soldiers|fellows", "nom"],
          ["centuriones.", "centurion*", "app"],
        ]),
      ]),

    P("juvenal-rara-avis", 2, "A Rare Bird", "Juvenal", "Satires 6.165", "c. AD 110", "f",
      "Juvenal on the perfect wife: she is as rare as a black swan. The phrase ‘rara avis’ is still used in English for anything exceptional.",
      [
        S("A rare bird in the lands, and very like a black swan.", [
          ["Rara avis", "rare|uncommon|unusual|scarce|seldom seen & bird|fowl", "nom"],
          ["in terris", "land*|earth|world|countr*", "abl.p"],
          ["nigroque simillima cycno.", "black|dark & most like|very like|just like|like|resembling|similar & swan", "abl"],
        ]),
      ]),

    P("juvenal-indignation", 2, "Indignation Makes the Verse", "Juvenal", "Satires 1.79", "c. AD 110", "f",
      "Juvenal explains why he writes satire: where talent fails, outrage will supply the verses.",
      [
        S("Indignation makes the verse.", [
          ["Facit indignatio", "make*|made|creat*|produc*|compos*|write*|writes|do* & indignation|anger|outrage|rage|resentment|fury", "pres"],
          ["versum.", "verse|poem|line|poetry|satire", "acc"],
        ]),
      ]),

    P("sallust-mankind-complains", 2, "Mankind Complains Falsely", "Sallust", "Bellum Iugurthinum 1.1", "c. 40 BC", "h",
      "The first words of the Jugurthine War: the human race blames its nature when the fault lies with itself.",
      [
        S("Mankind falsely complains about its nature.", [
          ["Falso queritur", "falsely|wrongly|mistakenly|unjustly|without reason|in error|untruly & complain*|lament*|grumble*|moan*|blame*", "dep", "queri: deponent, ‘to complain’"],
          ["de natura sua", "about|of|concerning|over|for & nature|character|constitution & its|their|his|own|itself|themselves", "abl"],
          ["genus humanum.", "human|mankind|humanity|race|kind|people|humans|men", "nom"],
        ]),
      ]),

    P("horace-ask-not-tomorrow", 2, "Don’t Ask About Tomorrow", "Horace", "Odes 1.9.13", "23 BC", "f",
      "A small piece of advice at a winter party: do not ask what tomorrow will bring.",
      [
        S("Avoid asking what will be tomorrow.", [
          ["Quid sit futurum", "what & will be|is going to be|is to be|may be|would be|is|shall be|will happen|be|future", "iq", "futurum (sit): future participle with sit, ‘what is going to be’"],
          ["cras", "tomorrow", "adv"],
          ["fuge quaerere.", "avoid|flee|shun|stop|do not|don't|cease|refrain|escape|shrink from & ask*|inquire|seek|enquire|question|wonder|search", "imp", "fuge: imperative of fugere"],
        ]),
      ]),

    P("horace-happy-the-man", 2, "Happy Is the Man Far from Business", "Horace", "Epodes 2.1", "c. 30 BC", "f",
      "The opening of a poem that turns out to be spoken by a money-lender who dreams of the countryside. The first line is all the world remembers.",
      [
        S("Happy is that man who is far from business.", [
          ["Beatus ille", "happy|blessed|fortunate|blissful|lucky & that|he|the & man|one|person", "nom"],
          ["qui procul", "who|he who|whoever|one who|that & far|far away|distant|remote|far off|at a distance", "rel"],
          ["negotiis.", "business|affairs|work|trade|commerce|occupation|cares|toil|duties|dealings|activity|bustle|worries", "abl"],
        ]),
      ]),

    /* ═════════════ ADVANCED ═════════════ */
    P("cicero-catiline-you-do-not-feel", 3, "Do You Not Feel Your Plans Laid Open?", "Cicero", "In Catilinam 1.1.1", "63 BC", "h",
      "Cicero accuses Catiline in the Senate. The verb patere (‘to lie open’) is the first thing he says about Catiline’s secret plot.",
      [
        S("Your plans lie open; do you not feel it?", [
          ["Patere", "lie open|are open|are exposed|stand open|be exposed|is open|are revealed|are laid open|are clear|are manifest|are plain|are disclosed|are known|are obvious|lie exposed|be open|be revealed|be plain|be known|be clear|be manifest|be laid open|be obvious|be disclosed|exposed|open|revealed", "inf"],
          ["tua consilia", "your|thy & plan*|scheme*|design*|counsel*|plot*|intention*|purpose*", "nom"],
          ["non sentis?", "not|no|fail & feel*|notice*|realize*|realise*|perceive*|see*|sense*|understand*|know*|aware", "quest"],
        ]),
      ]),

    P("juvenal-snakelike-cat72", 3, "You Used to Say You Knew Only Catullus", "Catullus", "Carmen 72.1", "c. 60 BC", "f",
      "Catullus writes to Lesbia about her broken promise. The first line recalls the early days, when she said she wanted no one else.",
      [
        S("You used to say, once, that you knew only Catullus.", [
          ["Dicebas quondam", "used to say|said|would say|were saying|were telling|kept saying|told|did say & once|formerly|at one time|long ago|in the past|before|in the old days", "impf"],
          ["solum te", "only|alone|just & you", "adv"],
          ["nosse Catullum.", "know*|knew|be acquainted|be familiar|recognize|recognise & catullus", "inf", "nosse: contracted perfect infinitive of noscere, ‘to know’"],
        ]),
      ]),

    P("tacitus-kings-and-leaders", 3, "Kings by Birth, Leaders by Courage", "Tacitus", "Germania 7.1", "AD 98", "h",
      "Tacitus on how the Germanic tribes choose their rulers. A pair of neat balanced clauses, with the verb at the very end.",
      [
        S("They take kings by birth, leaders by courage.", [
          ["Reges ex nobilitate,", "king*|chiefs|rulers & birth|noble|nobility|rank|descent|lineage|noble birth|aristocracy|high birth", "acc"],
          ["duces ex virtute", "leader*|general*|commander*|captain*|chiefs & courage|valor|valour|virtue|merit|bravery|worth|manliness|prowess", "acc"],
          ["sumunt.", "take|choose|select|pick|adopt|assume|appoint|elect|receive|draw|get|obtain|make", "pres"],
        ]),
      ]),

    P("sallust-noble-to-serve", 3, "It Is Fine to Serve the State", "Sallust", "Bellum Catilinae 3.1", "c. 42 BC", "h",
      "A moral from Sallust’s opening: serving the state with deeds is a fine thing, and so is serving it with words. The infinitive is the subject.",
      [
        S("It is fine to serve the state well.", [
          ["Pulchrum est", "fine|noble|beautiful|honorable|honourable|glorious|splendid|good|admirable|excellent|lovely|handsome|a fine thing|a noble thing", "pred"],
          ["bene facere", "well|rightly|nobly|good|a good turn|do good|serve well|benefit|do well & do|make|serve|act|perform", "inf"],
          ["rei publicae.", "state|republic|commonwealth|public|country|public good|common good|public interest|public affairs|nation", "dat"],
        ]),
      ]),

    P("virgil-happy-farmers", 3, "Too Fortunate, if They Knew", "Virgil", "Georgics 2.458", "29 BC", "f",
      "The Georgics’ praise of rural life. The wish within the exclamation is a conditional with a contracted verb form.",
      [
        S("O farmers, too fortunate, if they knew their own blessings!", [
          ["O fortunatos nimium", "oh|o & fortunate|lucky|happy|blessed & too|too much|overly|excessively|exceedingly|beyond measure|more than|very", "acc"],
          ["sua si bona", "own|their|his & if & good*|blessing*|advantage*|benefit*|fortune*|gift*|joys", "cond"],
          ["norint", "know|knew|realize|realise|understood|understand|recognize|recognise|appreciate|were aware|had known|have known|might know|would know|could know|learned|be aware", "futpf", "norint: contracted perfect subjunctive of noscere (= noverint)"],
          ["agricolas.", "farmer*|husbandmen|peasant*|ploughman|plowman|countrymen|tiller*|cultivator*", "acc"],
        ]),
      ]),

    P("horace-prayer-for-land", 3, "A Modest Estate", "Horace", "Satires 2.6.1–2", "30 BC", "f",
      "Horace’s Sabine farm, in a nutshell: a prayer that the gods gave him a small piece of land with a spring and a wood.",
      [
        S("This was in my prayers: a piece of land not so very large.", [
          ["Hoc erat in votis:", "this|that|it & was|had been & prayer*|wish*|vow*|hope*|desire*|dream*", "impf"],
          ["modus agri", "measure|portion|piece|plot|extent|size|amount|bit|parcel|tract|stretch|area & land|field|farm|estate|acre*", "gen"],
          ["non ita magnus.", "not|no & so|so very|very|that|especially|particularly|too & large|big|great|extensive|vast|grand|spacious", "adj"],
        ]),
      ]),

    P("horace-winter-gives-way", 3, "Harsh Winter Is Loosed", "Horace", "Odes 1.4.1", "23 BC", "f",
      "The opening of Horace’s spring ode: winter yields to the west wind, in a single balanced clause with a very Latin ablative.",
      [
        S("Sharp winter is loosened by the welcome change of spring.", [
          ["Solvitur", "loosen*|release*|dissolv*|melt*|break*|free*|unbind*|relax*|thaw*|untie*|loose*|undo*|is relaxed|is released|is broken", "pres"],
          ["acris hiems", "sharp|harsh|bitter|keen|biting|fierce|severe|piercing|cruel|stern & winter", "nom"],
          ["grata vice veris.", "welcome|pleasant|pleasing|agreeable|kind|gracious|delightful|lovely|grateful|dear & change|turn|alternation|succession|exchange|return|coming|shift|arrival & spring", "abl"],
        ]),
      ]),

    /* ═════════════ EXPERT ═════════════ */
    P("livy-troy-fell", 4, "After Troy Was Taken", "Livy", "Ab Urbe Condita 1.1.1", "c. 27 BC", "h",
      "The first sentence of Livy’s history. Ablative absolute, impersonal passive, and an accusative-and-infinitive: a three-layer sentence that sets the pace for the whole work.",
      [
        S("First of all, it is generally agreed that, when Troy was taken, savagery was visited on all the other Trojans.", [
          ["Iam primum omnium", "first|firstly|first of all|at the very start|to begin with|in the first place & all|everything|everyone", "adv"],
          ["satis constat", "agreed|established|known|certain|clear|well known|generally agreed|sufficiently clear|generally accepted|common knowledge|undisputed|accepted & enough|sufficiently|generally|well|quite", "pres"],
          ["Troia capta", "troy & taken|captured|conquered|seized|having been taken|having been captured|was taken|was captured|fell|had fallen|fallen|stormed|sacked|destroyed", "abs"],
          ["in ceteros saevitum esse Troianos.", "other|rest|remaining|others & trojans & savagery|cruelty|violence|brutality|fury|rage|ferocity|rampaged|raged|savaged|were savage|was savage|was shown|was visited|was inflicted|was committed|was exercised|was vented|was unleashed|was directed|was applied|was used|was displayed|had raged|had been savage", "inf", "saevitum esse: impersonal perfect passive infinitive, ‘savagery was visited’"],
        ]),
      ]),

    P("virgil-hunger-for-gold", 4, "The Accursed Hunger for Gold", "Virgil", "Aeneid 3.56–57", "29–19 BC", "f",
      "Aeneas discovers the murdered Polydorus in Thrace and rails against the greed that killed him. The question is one of the best-known in Latin.",
      [
        S("To what do you not drive mortal hearts, accursed hunger for gold?", [
          ["Quid non", "what|to what|where|how far|what things & not|no|nothing", "quest"],
          ["mortalia pectora", "mortal|human & heart*|breast*|soul*|mind*|spirit*", "acc"],
          ["cogis,", "drive|force|compel|constrain|impel|push|urge|bring|make|lead|coerce|goad|press & you", "pres"],
          ["auri sacra fames?", "gold|wealth|money|riches & accursed|cursed|sacred|holy|execrable|abominable|damned|detestable|hateful|wicked & hunger|thirst|craving|greed|lust|appetite|desire|famine|starvation", "voc", "sacra: ‘sacred’ and also ‘accursed, devoted to the gods below’"],
        ]),
      ]),

    P("lucretius-children-in-the-dark", 4, "As Children Tremble in the Dark", "Lucretius", "De Rerum Natura 2.55–56", "c. 55 BC", "f",
      "Lucretius compares our fear of death to a child’s fear of the dark. The simile is the foundation of Epicurean therapy.",
      [
        S("For just as children tremble and fear everything in the blind darkness,", [
          ["Nam veluti pueri", "for|since|because & just as|as|like|even as|in the same way as & child*|boys|young|kids", "conj"],
          ["trepidant atque omnia", "tremble|shake|quake|shiver|are afraid|panic|fear|are terrified|dread|are anxious|quiver|are fearful|are alarmed|are frightened|are scared & and|also & all|everything", "pres"],
          ["caecis in tenebris", "blind|dark|hidden|unseen|sightless|obscure|black|gloomy & in|amid|among & darkness|shadows|gloom|shade|night", "abl.p"],
          ["metuunt,", "fear|dread|are afraid of|are afraid|are scared of|are scared|are frightened of|are afraid for|dread|are anxious about", "pres"],
        ]),
      ]),
  ]);
})();

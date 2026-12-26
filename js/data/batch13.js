/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
(function () {
  const { S, P, add } = LL;
  add([
P("virgil-hair-stood-on-end", 4, "My Hair Stood on End", "Virgil", "Aeneid 2.774", "29–19 BC", "f",
      "Aeneas, searching for Creusa in burning Troy, meets her ghost. Virgil’s line, with three verbs in a row and not an adjective in sight, reproduces fear with grammar.",
      [
        S("I was stunned, my hair stood on end, and my voice stuck in my throat.", [
          ["Obstipui,", "stunned|astonished|amazed|dumbfounded|stupefied|dumbstruck|speechless|aghast|appalled|petrified|frozen|froze|transfixed|thunderstruck|awestruck|struck dumb|rooted|numb|dazed", "pf"],
          ["steteruntque comae", "hair|locks|tresses & stood|rose|bristled|stiffened", "pf", "steterunt: perfect of stare, ‘stood’"],
          ["et vox faucibus haesit.", "voice|speech|words|cry|sound & throat*|jaws|gullet|mouth & stuck|clung|clove|cleaved|stayed|stopped|stalled|caught|failed|died|faltered|lodged|was held fast|adhered|remained", "pf"],
        ]),
      ]),

    P("ovid-golden-age", 4, "The First Age Was Golden", "Ovid", "Metamorphoses 1.89–90", "AD 8", "f",
      "Ovid’s picture of the Golden Age, where justice needed no judge. A relative clause with an ablative absolute-like phrase tells us what kept faith in the absence of law.",
      [
        S("The first age was golden, which, with no avenger, of its own accord, without law, cultivated faith and right.", [
          ["Aurea prima sata est aetas,", "golden|gold & first|earliest|primal & age|era|epoch|generation|time|period", "pp"],
          ["quae vindice nullo", "which|that|who & no|without|none & avenger|punisher|judge|protector|enforcer|champion|defender|vindicator", "abs"],
          ["sponte sua sine lege", "own|its|their|itself & accord|will|choice|initiative|wish & without|with no|lacking & law|statute|code", "abl.m"],
          ["fidem rectumque colebat.", "faith|trust|loyalty|honesty|fidelity|trustworthiness & right|justice|rectitude|uprightness|righteousness|the straight|virtue|good & cultivat*|practic*|honor*|honour*|observ*|kept|keep|nurtur*|tend*|cherish*|maintain*|follow*|upheld|uphold|worship*|esteem*|prized|value*|respect*|lived by", "impf"],
        ]),
      ]),

    P("horace-leuconoe", 4, "Do Not Ask, Leuconoe", "Horace", "Odes 1.11.1–2", "23 BC", "f",
      "The famous opening of the ‘Carpe diem’ ode: Leuconoe is told not to consult the astrologers about how long she and Horace will live. The prohibition uses the perfect subjunctive with ne.",
      [
        S("Do not ask, Leuconoe, to know (it is forbidden) what end the gods have given to me, what to you.", [
          ["Tu ne quaesieris,", "you & not|don't|never & ask|inquire|enquire|seek|question|try|search|probe", "opt", "ne + perfect subjunctive = polite prohibition, ‘do not ask’"],
          ["scire nefas,", "know* & forbidden|wrong|not allowed|not permitted|sinful|impious|unlawful|a sin|a crime|taboo|sacrilege|against divine law|we may not|must not|not for us|not ours", "pred"],
          ["quem mihi, quem tibi", "what|which|whatever & me & you", "dat.po"],
          ["finem di dederint,", "end|limit|conclusion|term|boundary|death|finish & god*|heaven & give*|assign*|grant*|allot*|bestow*", "iq"],
          ["Leuconoe,", "leuconoe", "voc"],
        ]),
      ]),

    P("ovid-resist-the-beginnings", 4, "Resist the Beginnings", "Ovid", "Remedia Amoris 91–92", "c. AD 2", "f",
      "Ovid’s advice on how to fall out of love early, with a famous couplet: medicine comes too late once evil has had time to harden.",
      [
        S("Resist the beginnings: medicine is prepared too late when evils have grown strong through long delays.", [
          ["Principiis obsta;", "beginning*|start*|outset|first stage*|origin* & resist|oppose|withstand|stand against|check|stop|stand firm|block|confront|fight|nip|take a stand|counter|hinder|prevent", "imp", "obsta: imperative of obstare + dative, ‘stand against’"],
          ["sero medicina paratur,", "late|belatedly|tardily|slowly|in vain|after it is needed|after the time & medicine|remedy|cure|treatment|healing|physic|drug|antidote & prepared|provided|made ready|arranged|got ready|readied|sought|procured|applied|supplied|obtained|is made|is administered", "pres.p"],
          ["cum mala per longas", "when|since|although|after|once|while & evil*|bad|ills|troubles|harm|misfortune*|diseases|sicknesses|sufferings & long|prolonged|extended|lengthy|protracted", "cum"],
          ["convaluere moras.", "grown strong|grew strong|gained strength|gather* strength|become strong|became strong|strengthen*|taken root|took root|harden*|gained force|grown powerful|grew powerful|built up|gained ground & delay*|hesitation*|waiting|lingering|postponement*", "pf", "convaluere = convaluerunt; moras: accusative of ‘delay’ (per + acc., ‘through’)"],
        ]),
      ]),

    P("ovid-the-middle-way", 4, "You Will Go Safest in the Middle", "Ovid", "Metamorphoses 2.137", "AD 8", "f",
      "Phoebus’s advice to his son Phaethon as he hands over the reins of the sun-chariot, and a motto for all moderation. Notice the superlative.",
      [
        S("You will go most safely in the middle.", [
          ["Medio", "middle|center|centre|mean|midst|midway", "abl"],
          ["tutissimus", "safe*|secure*", "adj"],
          ["ibis.", "go|travel|pass|proceed|move|fly|journey|ride|run", "fut"],
        ]),
      ]),

    P("ovid-we-strive-for-forbidden", 4, "We Strive for the Forbidden", "Ovid", "Amores 3.4.17", "c. 16 BC", "f",
      "An observation on desire from Ovid’s Amores: the more it is forbidden, the more we want it. A mirror of the line, in two verbs, with a neuter participle in each of two cases.",
      [
        S("We strive for the forbidden and always desire what is denied.", [
          ["Nitimur in vetitum", "striv*|struggl*|press*|push*|strain*|reach*|aim*|yearn*|lean*|are drawn|aspire*|exert* & forbidden|prohibited|banned|taboo|not allowed|off limits", "dep"],
          ["semper cupimusque", "always|ever|forever|constantly|continually|invariably|at all times & desire|want|crave|covet|yearn for|are eager for|long|wish", "pres"],
          ["negata.", "denied|refused|forbidden|withheld|prohibited|what we are not allowed|what is not allowed|what is not permitted|what is said no to|what is told no", "pp"],
        ]),
      ]),

P("ovid-face-betrays", 4, "How Hard It Is to Hide a Crime in the Face", "Ovid", "Metamorphoses 2.447", "AD 8", "f",
      "Ovid on Callisto’s distress when Juno discovers her pregnancy: a face tells all. The sentence is an exclamation with an infinitive subject and a nicely hidden negative.",
      [
        S("Ah, how hard it is not to betray a crime by one’s face!", [
          ["Heu quam difficile est", "alas|ah|oh|woe & how & difficult|hard|tough|tricky|not easy|a challenge|challenging|arduous|laborious|troublesome|trying", "pres"],
          ["crimen non prodere", "crime|guilt|offense|offence|sin|wrong|misdeed|fault|wrongdoing & not|fail|refrain|never & betray|reveal|give away|disclose|show|expose|divulge|let slip|let out|bring to light", "inf"],
          ["vultu!", "face|countenance|look|expression|features|visage|appearance|looks", "abl.i"],
        ]),
      ]),

    P("virgil-they-can-because-they-think", 4, "They Can Because They Think They Can", "Virgil", "Aeneid 5.231", "29–19 BC", "f",
      "In the boat race at Anchises’s funeral games, the winning crew is the one that believes it will win. The quia clause is the whole explanation.",
      [
        S("They can, because they seem to be able.", [
          ["Possunt", "can|are able|are strong enough|have the power|have power|have strength|succeed|win|prevail|do it|manage|get there|are capable|could|may|have the ability|have the strength|do so", "pres"],
          ["quia posse videntur.", "because|since|for|as & be able|can|be capable|do it|succeed|win|prevail|have power|have the power|have the ability & seem*|appear*|think|are thought|are seen|are believed|are felt|are considered|are deemed|are held|look|believe|consider|are taken|are regarded", "pres.p"],
        ]),
      ]),

    P("virgil-sic-itur", 4, "This Is the Way to the Stars", "Virgil", "Aeneid 9.641", "29–19 BC", "f",
      "Apollo praises the young Iulus after his first kill in battle: ‘Well done, boy!’ The phrase became a motto for generations. A passive impersonal verb makes the main clause.",
      [
        S("Thus one goes to the stars.", [
          ["Sic itur", "thus|so|this is how|that is how|this way|that is the way|this is the way|such is the way|like this & go*|travel*|journey*|ris*|climb*|ascend*|path|road|route|way", "pres.p", "itur: impersonal passive of ire, ‘it is gone’ = ‘one goes’"],
          ["ad astra.", "star*|heaven*|sky|skies|firmament|celestial", "prep"],
        ]),
      ]),

    P("propertius-greater-than-iliad", 4, "Something Greater Than the Iliad", "Propertius", "Elegies 2.34.66", "c. 25 BC", "f",
      "Propertius’s verdict on his friend Virgil, as he was beginning the Aeneid. A single short line praises a work that did not yet exist.",
      [
        S("Something greater than the Iliad is being born.", [
          ["Nescio quid maius", "something|I know not what|I don’t know what|I do not know what|I cannot say what|no idea what|a certain|some & greater|bigger|larger|grander|mightier|superior|better|nobler|loftier|higher|more", "nom"],
          ["nascitur Iliade.", "born|aris*|rising|rises|rose|coming to birth|coming into being|in the making|taking shape|emerg*|spring*|begin*|begun & iliad", "dep", "nascitur + ablative of comparison: ‘than the Iliad’"],
        ]),
      ]),

    P("virgil-fortunate-the-one-who-knows", 4, "Fortunate Is He Who Knows the Country Gods", "Virgil", "Georgics 2.493–494", "29 BC", "f",
      "A line from the Georgics that comes after a famous one about knowing the causes of things. Here, Virgil praises the one who knows the country gods: Pan, Silvanus and the Nymphs.",
      [
        S("Fortunate is he also who knows the country gods, Pan and old Silvanus and the sister Nymphs.", [
          ["Fortunatus et ille", "fortunate|lucky|blessed|happy|blessèd & also|too|and|even & he|that man|that one|the man|the one", "nom"],
          ["deos qui novit agrestis", "god*|deities & who|that & know*|is acquainted with|is familiar with|has learned|recognize*|recognise* & country|rural|rustic|of the countryside|farm|wild|woodland|of the woods|pastoral|field|fields", "pf"],
          ["Panaque Silvanumque senem", "pan & silvanus & old|aged|elder|elderly|ancient", "acc"],
          ["Nymphasque sorores.", "nymph* & sister*", "acc"],
        ]),
      ]),

    P("virgil-georgics-opening", 4, "What Makes the Cornfields Glad", "Virgil", "Georgics 1.1–2", "29 BC", "f",
      "The first lines of the Georgics, addressed to Maecenas. The rare phrase ‘laetas segetes’ (glad crops) sets the tone of a poem on farming that is also a poem on how to live.",
      [
        S("What makes the crops joyful, under what star, Maecenas, it is right to turn the earth and to marry the vines to the elms.", [
          ["Quid faciat laetas segetes,", "what|which & make|makes|produce|produces|cause|causes|render|renders|create|creates|bring about|brings about|do|does & glad|joyful|happy|rich|fertile|flourishing|luxuriant|abundant|lush|cheerful|thriving|prosperous|joyous|fruitful & crop*|grain|corn|cornfield*|harvest*|field*|sown land", "iq"],
          ["quo sidere terram vertere,", "which|what & star*|constellation*|sign*|heaven* & earth|land|soil|ground|field* & turn*|plough*|plow*|till*|cultivate*|work*", "abl.t"],
          ["Maecenas,", "maecenas", "voc"],
          ["ulmisque adiungere vitis conveniat,", "elm* & vine* & join*|marry|marrying|wed|wedding|unite|uniting|yoke|attach*|link*|add*|train* & right|fitting|proper|suit*|appropriate|fit|best|advisable|wise|expedient|convenient", "iq"],
        ]),
      ]),

    P("virgil-now-every-field", 4, "Now Every Field Is Bearing", "Virgil", "Eclogues 3.56–57", "c. 38 BC", "f",
      "The beginning of the singing contest in Eclogue 3: Palaemon sets the scene as spring brings all the world to life. A list of five clauses built on the anaphora of ‘nunc’.",
      [
        S("Now every field, now every tree is in bearing; now the woods are in leaf; now the year is at its most beautiful.", [
          ["Et nunc omnis ager,", "now & every|all|each|whole & field|land|farm|countryside|ground|soil", "nom"],
          ["nunc omnis parturit arbos,", "now & every|all|each & tree* & bear*|bud*|blossom*|flower*|bloom*|teem*|sprout*|bring* forth|give* birth|swell*|pregnant|in labor|in labour|produc*", "pres"],
          ["nunc frondent silvae,", "now & leaf|are leafy|are green|put forth leaves|are leaved|grow leaves|are covered with leaves|bear leaves|have leaves|sprout leaves|are in foliage|bud|become green|turn green|grow green|are verdant|wood*|forest*|grove*|trees", "pres"],
          ["nunc formosissimus annus.", "now & most beautiful|loveliest|fairest|most lovely|most handsome|prettiest|finest|most charming|most delightful|most splendid|most glorious|at its best|in its full beauty & year|season", "adj"],
        ]),
      ]),

    P("virgil-do-not-yield-to-evils", 4, "Do Not Yield to Misfortunes", "Virgil", "Aeneid 6.95–96", "29–19 BC", "f",
      "The Sibyl’s prophecy to Aeneas before he enters Italy: a command that sums up the whole epic’s outlook. The path opens from a place he least expects.",
      [
        S("Do not yield to misfortunes, but go on all the more boldly against them, as far as your fortune will allow you.", [
          ["Tu ne cede malis,", "you & not|don't|never & yield|give way|give in|submit|bow|surrender|succumb|bend|retreat|back down|cave & evil*|misfortune*|trouble*|disaster*|hardship*|calamit*|ills|adversit*|harm*|bad|difficult*|suffering*", "imp"],
          ["sed contra audentior ito,", "but & against|in defiance|in opposition|to meet them|towards them|toward them|face them|on the contrary|the more & bolder|more daring|more courageous|more courageously|bravely|boldly|daringly|with greater boldness|with more courage|with greater courage & go|proceed|advance|march|press on|push on|move forward|continue", "imp", "ito: future (‘solemn’) imperative of ire"],
          ["qua tua te Fortuna sinet.", "as far as|where|wherever|by whatever way|however far|so far as|to the extent that|as long as|as much as|in whatever way|by which way|by what way|whichever way & your & fortune|luck|fate|destiny & allow*|permit*|let|suffer*|grant*", "fut"],
        ]),
      ]),

    P("horace-ars-medias-res", 4, "Into the Middle of Things", "Horace", "Ars Poetica 148–149", "c. 19 BC", "f",
      "How a good epic poet begins: not from the egg, but in the middle of the action. A Horatian prescription that a thousand storytellers have followed since.",
      [
        S("He always hurries to the outcome, and carries the hearer into the middle of things, just as if they were known.", [
          ["Semper ad eventum festinat", "always|ever|constantly|continually|at all times|forever & outcome|result|issue|end|conclusion|event|upshot|climax|resolution|denouement & hurr*|rush*|hasten*|speed*|press*|make* haste|race*|push*|run*|go* quickly|move* quickly|go* fast|move* fast|is in haste", "pres"],
          ["et in medias res", "and|also & middle|midst|heart|center|centre|thick & thing*|matter*|action|affairs|story|events|plot|business", "acc"],
          ["non secus ac notas", "not otherwise than|no differently than|just like|no less than|as & known|familiar|acquainted|recognized|recognised|understood", "adv"],
          ["auditorem rapit.", "hearer|listener|audience|reader|auditor|spectator|one who listens|those who listen & carr*|sweep*|snatch*|seize*|rush*|draw*|drag*|pull*|hurl*|hurry*|whisk*|bear*|take*|bring*|tear*|plunge|throw*|fling*|propel*", "pres"],
        ]),
      ]),

    P("horace-ut-pictura", 4, "As Is Painting, So Is Poetry", "Horace", "Ars Poetica 361–362", "c. 19 BC", "f",
      "The line that launched a thousand aesthetic debates. Horace’s subtle point: some poems, like some pictures, look best close up; others, only at a distance.",
      [
        S("As is a painting, so is a poem: one will please you more if you stand nearer, another if you stand farther away.", [
          ["Ut pictura poesis:", "as|like & painting|picture|portrait|drawing|canvas|image & poem|poetry|verse|poesy", "nom"],
          ["erit quae,", "will be|shall be|will exist|shall exist|exists|is & one|which|some|a|that|what", "fut"],
          ["si propius stes,", "if|when|whenever|should|in case & nearer|closer|closely|near|nearby|more nearly|at close range|at close quarters|up close|too close|more close & stand|stay|remain|are standing|are staying|are remaining|put yourself|position yourself|place yourself|be", "cond"],
          ["te capiat magis,", "you|thee|yourself|one|someone|a person & captivate*|charm*|please*|seize*|catch*|capture*|attract*|win* over|delight*|fascinate*|enchant*|entrance*|enthral*|allure*|appeal* to|grip*|hold*|move* & more|better|rather|to a greater degree|to a greater extent|in a greater measure", "opt"],
          ["et quaedam,", "another|other|some|certain", "pron"],
          ["si longius abstes.", "if|when|whenever|should & farther|further|distance|afar|far & away|stand|stay|keep|remain|are|be", "cond"],
        ]),
      ]),

    P("horace-obscurity", 4, "I Strive to Be Brief and Become Obscure", "Horace", "Ars Poetica 25–26", "c. 19 BC", "f",
      "A joke at the poet’s own expense and one of Horace’s sharpest paradoxes: the effort to be concise can lead to opacity. The two verbs in the first person set up an elegant chiasmus.",
      [
        S("I work to be brief, and I become obscure.", [
          ["Brevis esse laboro,", "brief|short|concise|succinct|terse|compact|curt|pithy|laconic & work|striv*|struggl*|labor|labour|try|endeavo*|take pains|toil|exert|aim|do my best|make an effort", "pres"],
          ["obscurus fio.", "obscure|unclear|dark|murky|opaque|cryptic|unintelligible|incomprehensible|hard to understand|hard to follow|obscurity & become|becoming|am|grow|get|turn|end up|made", "pres", "fio: used as the passive of facere, ‘I am made, I become’"],
        ]),
      ]),
  ]);
})();

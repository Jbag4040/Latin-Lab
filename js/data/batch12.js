(function () {
  const { S, P, add } = LL;
  add([
    P("caesar-gaul-three-parts", 4, "All Gaul Is Divided", "Julius Caesar", "De Bello Gallico 1.1.1", "c. 50 BC", "h",
      "The most famous opening in Latin prose: a geography lesson built on a chain of ‘one… another… a third’ with a relative clause that contrasts what the Gauls call themselves with what the Romans call them.",
      [
        S("All Gaul is divided into three parts, of which the Belgae inhabit one, the Aquitani another, and the third those who in their own language are called Celts, in ours Gauls.", [
          ["Gallia est omnis divisa", "gaul & all|whole|entire & divided|split|partitioned", "pp"],
          ["in partes tres,", "three & part*|division*|region*|section*", "acc"],
          ["quarum unam incolunt Belgae,", "of which|whose|of whom & one & inhabit*|live*|dwell*|settle*|occupy* & belgae|belgians", "rel"],
          ["aliam Aquitani,", "another|other|a second & aquitani|aquitanians", "acc"],
          ["tertiam qui ipsorum lingua", "third|a third & who|those who|they who & their own|own|themselves|ipsorum & language|tongue", "rel"],
          ["Celtae, nostra Galli appellantur.", "celt* & our|ours|we & gauls & called|named|are called|are named|are styled|are termed", "pres"],
        ]),
      ]),

    P("caesar-men-believe-wishes", 3, "Men Gladly Believe What They Wish", "Julius Caesar", "De Bello Gallico 3.18.6", "c. 50 BC", "h",
      "A bit of psychology from the Gallic War: the Gauls were so eager that they believed their own hopes. The sentence is a lesson in how a relative clause can serve as an object.",
      [
        S("Men, as a rule, gladly believe what they wish.", [
          ["Fere libenter", "usually|generally|as a rule|almost always|commonly|nearly|for the most part|in general|mostly|normally|as a general rule|for the most part|ordinarily|almost & gladly|willingly|readily|happily|freely|eagerly|with pleasure|cheerfully", "adv"],
          ["homines", "men|people|humans|mankind|humanity|human beings|folk", "nom"],
          ["id quod volunt", "that|what|the thing|the thing which|whatever|that which|the things which & want|wish|desire|will|like|choose", "rel"],
          ["credunt.", "believe*|trust*|think*|credit*|accept*", "pres"],
        ]),
      ]),

    P("livy-vae-victis", 2, "Woe to the Conquered", "Livy", "Ab Urbe Condita 5.48.9", "c. 27 BC", "h",
      "The Gaul Brennus, as the Romans weigh out gold for their ransom, throws his sword onto the scale. Livy gives him only two words.",
      [
        S("Woe to the conquered!", [
          ["Vae", "woe|alas|ah|oh|sorrow|grief|misery|bad luck", "int"],
          ["victis!", "conquered|defeated|vanquished|beaten|losers|those conquered|those defeated|the conquered|the defeated|the vanquished", "dat"],
        ]),
      ]),

    P("tacitus-desert-and-peace", 4, "They Make a Desert and Call It Peace", "Tacitus", "Agricola 30.5", "AD 98", "h",
      "Calgacus, the Caledonian chieftain, on the Roman empire. Tacitus gives him the most quoted sentence in Roman historiography: an accusation in three infinitives and a bitter punchline.",
      [
        S("To plunder, slaughter, steal, they falsely name empire, and where they make a desert, they call it peace.", [
          ["Auferre trucidare rapere", "plunder*|steal*|seize*|rob*|take* away|carry* off|rob|despoil|ravage|slaughter*|butcher*|massacre*|rape|ravish|snatch*", "inf", "three asyndetic infinitives, the subject of the sentence"],
          ["falsis nominibus", "false|falsely|lying|deceptive|misleading|fake|wrong|untrue|spurious|mistaken|wrongly|deceptively & name*|title*|label*|term*|pretext*", "abl.m"],
          ["imperium,", "empire|rule|command|dominion|power|government|authority|sovereignty", "acc"],
          ["atque ubi solitudinem faciunt,", "and|also & where|when|wherever & desert|wasteland|solitude|desolation|wilderness|emptiness & make|create|produce|cause|leave", "pres"],
          ["pacem appellant.", "peace & call*|name*|term*|style*|label*", "pres"],
        ]),
      ]),

    P("tacitus-most-corrupt-state", 4, "The More Corrupt the State, the More the Laws", "Tacitus", "Annales 3.27.3", "c. AD 116", "h",
      "A famous aphorism in Tacitus’s account of legal history. The ablative absolute gives the condition, and the superlative of the adjective shows the point.",
      [
        S("When the state is most corrupt, the laws are most numerous.", [
          ["Corruptissima", "most corrupt|very corrupt|extremely corrupt|completely corrupt|utterly corrupt|most depraved|most rotten|most decayed|most degenerate|worst|most debased|most vicious|most perverted|most spoiled|most unsound|very depraved|deeply corrupt|deeply corrupted", "abs"],
          ["re publica", "state|republic|commonwealth|government|public|country|nation|public affairs", "abs"],
          ["plurimae", "most|very many|countless|numerous|many|abundant|the most|a great many|a very great number|the greatest number|most numerous|greatest number|very numerous|innumerable|multiplied|plentiful", "adj"],
          ["leges.", "law*|statute*|decree*|rule*|ordinance*|regulation*|legislation", "nom"],
        ]),
      ]),

    P("sallust-concord", 4, "By Concord Small Things Grow", "Sallust", "Bellum Iugurthinum 10.6", "c. 40 BC", "h",
      "The dying Micipsa’s advice to his sons: a balanced pair of clauses where ablatives show what makes small things grow and great ones fall.",
      [
        S("By concord small things grow; by discord the greatest fall apart.", [
          ["Concordia parvae res", "concord|harmony|unity|agreement|cooperation|unanimity|togetherness|peace & small|little|modest|humble|slight|minor & thing*|matter*|affair*|state*|power*|resource*|enterprise*|fortune*", "abl.c"],
          ["crescunt,", "grow|increase|flourish|prosper|expand|thrive|develop|rise|become greater|become great|swell|wax|are increased", "pres"],
          ["discordia maximae", "discord|dissension|strife|disagreement|disunity|conflict|quarrel*|division*|contention & greatest|largest|biggest|most important|mightiest|most powerful|very great|vast|highest|supreme|very large|mighty|greater|great", "abl.c"],
          ["dilabuntur.", "fall apart|collapse|crumble|decay|disintegrate|dissolve|go to pieces|slip away|break up|perish|fall to ruin|decline|are broken|are ruined|are destroyed|fall|melt away|waste away|come to nothing|crash|are undone|break down|fall to pieces|are dissolved|are scattered|slide|are lost|go to ruin|fade|wither|fail|are shattered|disperse", "dep", "dilabi: deponent, ‘to fall apart, dissolve’"],
        ]),
      ]),

    P("cicero-nobody-dances-sober", 4, "Nobody Dances When Sober", "Cicero", "Pro Murena 13", "63 BC", "h",
      "Cicero’s joke at the expense of Cato’s accusation that Murena danced. The sentence is a small masterpiece of exaggerated, deadpan argument.",
      [
        S("For hardly anyone dances when sober, unless perhaps he is insane.", [
          ["Nemo enim fere", "no one|nobody|hardly anyone|scarcely anyone|almost no one|almost nobody|hardly anybody|scarcely anybody|no man & for|indeed|you see|because & almost|nearly|hardly|scarcely|practically|virtually|generally|as a rule|usually", "pron"],
          ["saltat sobrius,", "dance*|jump*|leap*|caper* & sober|in a sober state|when sober|while sober|sober and|being sober|if sober|in his right mind|clear-headed", "pres"],
          ["nisi forte insanit.", "unless|except|if not & perhaps|by chance|possibly|happen*|haply|maybe & mad|insane|crazy|out of his mind|out of his senses|lunatic|deranged|raving|has lost his mind|loses his mind|is deranged|is mad|is crazy|has gone mad|is out of his mind|has lost his senses|is raving|is insane|is out of his senses", "cond"],
        ]),
      ]),

    P("livy-greatest-war", 4, "The Most Memorable War of All", "Livy", "Ab Urbe Condita 21.1.1", "c. 27 BC", "h",
      "The opening of Book 21, on the Second Punic War. The superlative and the subjunctive in a relative clause of characteristic are the two things to notice.",
      [
        S("that I am going to write of a war the most memorable of all that were ever waged,", [
          ["bellum maxime omnium memorabile", "war & most|the most|very|extremely|especially|particularly & of all|all|everything & memorable|notable|remarkable|famous|noteworthy|worth remembering|worthy of remembrance", "acc"],
          ["quae umquam gesta sint", "which|that|those & ever|at any time|once & waged|fought|carried on|conducted|done|performed|carried out|undertaken|accomplished|were waged|were fought|were carried on|were conducted|have been waged|have been fought|have been conducted|had been waged|had been fought|had been conducted|be waged|be fought|be conducted", "res", "gesta sint: perfect subjunctive in a relative clause of characteristic"],
          ["me scripturum.", "i & write|will write|am going to write|am about to write|shall write|about to write|going to write|to write|relate|narrate|tell|record|describe|treat", "fp", "scripturum (esse): future infinitive, ‘that I am about to write’"],
        ]),
      ]),
  ]);
})();

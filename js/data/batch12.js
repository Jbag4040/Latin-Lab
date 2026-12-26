/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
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
          ["tertiam qui ipsorum lingua", "third & who & own|themselves|ipsorum & language|tongue", "rel"],
          ["Celtae, nostra Galli appellantur.", "celt* & our|ours|we & gauls & called|named|are styled|are termed", "pres"],
        ]),
      ]),

    P("caesar-men-believe-wishes", 3, "Men Gladly Believe What They Wish", "Julius Caesar", "De Bello Gallico 3.18.6", "c. 50 BC", "h",
      "A bit of psychology from the Gallic War: the Gauls were so eager that they believed their own hopes. The sentence is a lesson in how a relative clause can serve as an object.",
      [
        S("Men, as a rule, gladly believe what they wish.", [
          ["Fere libenter", "usually|generally|as a rule|commonly|nearly|for the most part|in general|mostly|normally|as a general rule|ordinarily|almost & gladly|willingly|readily|happily|freely|eagerly|with pleasure|cheerfully", "adv"],
          ["homines", "men|people|humans|mankind|humanity|human beings|folk", "nom"],
          ["id quod volunt", "that|what|the thing|whatever|the things which & want|wish|desire|will|like|choose", "rel"],
          ["credunt.", "believe*|trust*|think*|credit*|accept*", "pres"],
        ]),
      ]),

P("tacitus-desert-and-peace", 4, "They Make a Desert and Call It Peace", "Tacitus", "Agricola 30.5", "AD 98", "h",
      "Calgacus, the Caledonian chieftain, on the Roman empire. Tacitus gives him the most quoted sentence in Roman historiography: an accusation in three infinitives and a bitter punchline.",
      [
        S("To plunder, slaughter, steal, they falsely name empire, and where they make a desert, they call it peace.", [
          ["Auferre trucidare rapere", "plunder*|steal*|seize*|take* away|carry* off|rob|despoil|ravage|slaughter*|butcher*|massacre*|rape|ravish|snatch*", "inf", "three asyndetic infinitives, the subject of the sentence"],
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
          ["re publica", "state|republic|commonwealth|government|public|country|nation", "abs"],
          ["plurimae", "most|countless|numerous|many|abundant|a very great number|greatest number|innumerable|multiplied|plentiful", "adj"],
          ["leges.", "law*|statute*|decree*|rule*|ordinance*|regulation*|legislation", "nom"],
        ]),
      ]),

P("cicero-nobody-dances-sober", 4, "Nobody Dances When Sober", "Cicero", "Pro Murena 13", "63 BC", "h",
      "Cicero’s joke at the expense of Cato’s accusation that Murena danced. The sentence is a small masterpiece of exaggerated, deadpan argument.",
      [
        S("For hardly anyone dances when sober, unless perhaps he is insane.", [
          ["Nemo enim fere", "no one|nobody|hardly anyone|scarcely anyone|hardly anybody|scarcely anybody|no man & for|indeed|you see|because & almost|nearly|hardly|scarcely|practically|virtually|generally|as a rule|usually", "pron"],
          ["saltat sobrius,", "dance*|jump*|leap*|caper* & sober|in his right mind|clear-headed", "pres"],
          ["nisi forte insanit.", "unless|except|if not & perhaps|by chance|possibly|happen*|haply|maybe & mad|insane|crazy|out of his mind|out of his senses|lunatic|deranged|raving|has lost his mind|loses his mind|has lost his senses", "cond"],
        ]),
      ]),

]);
})();

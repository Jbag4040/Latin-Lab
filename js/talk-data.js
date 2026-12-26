/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Colloquia — short spoken exchanges.
 *
 * Each dialogue is a handful of turns. The other speaker says a line; you choose your reply
 * and drag it into place. The wrong answers are not filler: every one of them is wrong in a
 * particular, nameable way — a case the verb does not take, a person that does not match,
 * an infinitive where a finite verb is needed — and each carries the reason, because being
 * told which card was right teaches nothing.
 *
 * Word order is never the variable. The lab grades endings and not order everywhere else,
 * and a drag-to-arrange exercise would quietly teach the opposite.
 *
 * Everything is macronised: the lines are meant to be heard, and js/phon.js cannot place
 * the stress without the marks. tests/talktest.js pins every line's syllable count.
 */
(function (global) {
  "use strict";

  /* The fifty are shown in five sections rather than one long list. The order here is the
     order on the page: everyday life first, because it is the easiest, and the hardest
     grammar last. A dialogue with no group would vanish from the page entirely, so
     tests/talktest.js checks that every one of them is accounted for. */
  const GROUPS = [
    { id: "cotidiana", title: "V\u012Bta cot\u012Bdi\u0101na", english: "Everyday life",
      blurb: "The road, the inn, the baths, the market and the kitchen. Cases, persons and the verbs that take a dative." },
    { id: "negotium", title: "Neg\u014Dtium et doctr\u012Bna", english: "Out in the world",
      blurb: "Travelling, banking, school, the library and the temple. Purpose, indirect questions, the gerund and the locative." },
    { id: "militaris", title: "R\u0113s m\u012Blit\u0101ris", english: "The army",
      blurb: "From the levy to the shrine. The ablative absolute, the impersonal passive, fearing clauses and the Roman calendar." },
    { id: "ludi", title: "L\u016Bd\u012B gladi\u0101t\u014Dri\u012B", english: "The arena",
      blurb: "The school, the armoury and the sand. Deponents with the ablative, the supine, and the subjunctive used for politeness." },
    { id: "amores", title: "Am\u014Dr\u0113s", english: "Lovers",
      blurb: "Under the window, after the quarrel, at the parting. Exclamation, wishes, sequence of tenses and reported gossip." },
  ];

  const TALKS = [
    {
      id: "in-via", title: "In vi\u0101", english: "On the road", level: 1,
      other: "Mārcus", voice: "m1", group: "cotidiana",
      blurb: "The first exchange anyone learns: hello, where are you going, and may I come too.",
      turns: [
        {
          say: "Salv\u0113! Quid agis?", gloss: "Hello! How are you?",
          options: [
            { text: "Bene vale\u014D. Quid t\u016B agis?", gloss: "I am well. And how are you?", ok: true,
              why: "vale\u014D is first person \u2014 he asked about you, so you answer about yourself." },
            { text: "Bene val\u0113s.", gloss: "You are well.",
              why: "val\u0113s says he is well. He asked about you; the answer needs vale\u014D." },
            { text: "Bene val\u0113re.", gloss: "To be well.",
              why: "An infinitive cannot stand alone as an answer. You need a finite verb." },
            { text: "Salv\u0113! Quid agit?", gloss: "Hello! How is he?",
              why: "agit is third person. There is nobody else here to ask about." },
          ],
        },
        {
          say: "Qu\u014D \u012Bs?", gloss: "Where are you going?",
          options: [
            { text: "Ad forum e\u014D.", gloss: "I am going to the forum.", ok: true,
              why: "ad takes the accusative for motion towards, and e\u014D is first person." },
            { text: "Ad for\u014D e\u014D.", gloss: "", why: "ad never takes the ablative. Motion towards needs forum." },
            { text: "Ad forum it.", gloss: "", why: "it is third person: he goes. You are answering about yourself." },
            { text: "In for\u014D e\u014D.", gloss: "", why: "in with the ablative means in the forum, standing still. He asked where you are going." },
          ],
        },
        {
          say: "C\u016Br ad forum \u012Bs?", gloss: "Why are you going to the forum?",
          options: [
            { text: "Quod p\u0101nem emere vol\u014D.", gloss: "Because I want to buy bread.", ok: true,
              why: "quod gives the reason, p\u0101nem is the object of emere, and vol\u014D carries the person." },
            { text: "Quod p\u0101nis emere vol\u014D.", gloss: "", why: "p\u0101nis is nominative. What you buy is the object, so p\u0101nem." },
            { text: "Quod p\u0101nem em\u014D vol\u014D.", gloss: "", why: "Two finite verbs with nothing to join them. vol\u014D governs an infinitive: emere." },
            { text: "Ut p\u0101nem emere vol\u014D.", gloss: "", why: "ut introduces a purpose with the subjunctive. A plain reason takes quod." },
          ],
        },
        {
          say: "M\u0113cum ven\u012Bre v\u012Bs?", gloss: "Do you want to come with me?",
          options: [
            { text: "Libenter t\u0113cum veniam.", gloss: "Gladly I will come with you.", ok: true,
              why: "He said m\u0113cum, with me; from your side it is t\u0113cum, with you." },
            { text: "Libenter m\u0113cum veniam.", gloss: "", why: "m\u0113cum means with me \u2014 you would be coming with yourself." },
            { text: "Libenter t\u0113cum ven\u012Bre.", gloss: "", why: "An infinitive with no main verb to depend on." },
            { text: "Libenter t\u0113 veniam.", gloss: "", why: "ven\u012Bre does not take a bare accusative of the person. Accompaniment needs cum." },
          ],
        },
        {
          say: "Bene. Val\u0113, am\u012Bce!", gloss: "Good. Goodbye, friend!",
          options: [
            { text: "Val\u0113! C\u016Br\u0101 ut vale\u0101s.", gloss: "Goodbye! Take care of yourself.", ok: true,
              why: "val\u0113 to one person, and c\u016Br\u0101 ut vale\u0101s is the ordinary Roman sign-off." },
            { text: "Vale\u014D, am\u012Bce.", gloss: "", why: "vale\u014D means I am well. The farewell is the imperative val\u0113." },
            { text: "Val\u0113te, am\u012Bce.", gloss: "", why: "val\u0113te is plural. You are speaking to one man." },
            { text: "Val\u0113, am\u012Bcus.", gloss: "", why: "Addressing somebody takes the vocative: am\u012Bce." },
          ],
        },
      ],
    },

    {
      id: "apud-cauponem", title: "Apud caup\u014Dnem", english: "At the innkeeper's", level: 2,
      other: "Lūcilla", voice: "f1", group: "cotidiana",
      blurb: "Asking for a room, agreeing a price, and getting fed. Most of it is the accusative.",
      turns: [
        {
          say: "Quid v\u012Bs, hospes?", gloss: "What do you want, stranger?",
          options: [
            { text: "Cubiculum quaer\u014D.", gloss: "I am looking for a room.", ok: true,
              why: "quaer\u014D takes a plain accusative object." },
            { text: "Cubicul\u014D quaer\u014D.", gloss: "", why: "The ablative. What you are looking for is the object: cubiculum." },
            { text: "Cubiculum quaeris.", gloss: "", why: "quaeris is you are looking. She asked what you want." },
            { text: "Cubiculum quaerere.", gloss: "", why: "A bare infinitive with no verb to hang on." },
          ],
        },
        {
          say: "Quot noct\u0113s man\u0113bis?", gloss: "How many nights will you stay?",
          options: [
            { text: "Tr\u0113s noct\u0113s man\u0113b\u014D.", gloss: "I shall stay three nights.", ok: true,
              why: "Length of time goes in the accusative, and man\u0113b\u014D answers her future with yours." },
            { text: "Tr\u0113s noct\u0113s man\u0113bis.", gloss: "", why: "man\u0113bis is you will stay \u2014 that was her question, not your answer." },
            { text: "Trium noctium man\u0113b\u014D.", gloss: "", why: "The genitive. How long something lasts is accusative: tr\u0113s noct\u0113s." },
            { text: "Tr\u0113s noct\u0113s m\u0101ns\u012B.", gloss: "", why: "m\u0101ns\u012B is I stayed. She asked about the nights to come." },
          ],
        },
        {
          say: "Quantum pec\u016Bniae hab\u0113s?", gloss: "How much money do you have?",
          options: [
            { text: "Decem d\u0113n\u0101ri\u014Ds habe\u014D.", gloss: "I have ten denarii.", ok: true,
              why: "What you have is the object, so the accusative plural d\u0113n\u0101ri\u014Ds." },
            { text: "Decem d\u0113n\u0101ri\u012B habe\u014D.", gloss: "", why: "d\u0113n\u0101ri\u012B is nominative \u2014 that would make the coins the ones doing the having." },
            { text: "Decem d\u0113n\u0101ri\u014Ds hab\u0113s.", gloss: "", why: "hab\u0113s is you have. She is asking you." },
            { text: "Decem d\u0113n\u0101ri\u012Bs habe\u014D.", gloss: "", why: "The ablative. habe\u014D takes a direct object." },
          ],
        },
        {
          say: "Satis est. C\u0113n\u0101re v\u012Bs?", gloss: "That is enough. Do you want to dine?",
          options: [
            { text: "Ita v\u0113r\u014D, \u0113suri\u014D.", gloss: "Yes indeed, I am hungry.", ok: true,
              why: "Latin has no word for yes: ita v\u0113r\u014D, just so, is how you agree." },
            { text: "Ita v\u0113r\u014D, \u0113sur\u012Bs.", gloss: "", why: "\u0113sur\u012Bs says she is hungry. Your own hunger is \u0113suri\u014D." },
            { text: "Minim\u0113, \u0113suri\u014D.", gloss: "", why: "Grammatical, but it says no and then gives a reason to say yes." },
            { text: "Ita v\u0113r\u014D, \u0113sur\u012Bre.", gloss: "", why: "An infinitive where the sentence needs a finite verb." },
          ],
        },
        {
          say: "Sequere m\u0113.", gloss: "Follow me.",
          options: [
            { text: "T\u0113 sequor.", gloss: "I am following you.", ok: true,
              why: "sequor is deponent: passive in form, active in meaning, and it takes the accusative." },
            { text: "T\u0113 sequeris.", gloss: "", why: "sequeris is you follow. The first person is sequor." },
            { text: "Tibi sequor.", gloss: "", why: "sequor takes the accusative, not the dative." },
            { text: "T\u0113 sequ\u012B.", gloss: "", why: "sequ\u012B is the infinitive, to follow. Nothing here governs it." },
          ],
        },
      ],
    },

    {
      id: "in-thermis", title: "In therm\u012Bs", english: "At the baths", level: 2,
      other: "Quīntus", voice: "m2", group: "cotidiana",
      blurb: "Hot or cold, where to leave your clothes, and a warning about thieves \u2014 the daily business of a Roman afternoon.",
      turns: [
        {
          say: "V\u012Bsne m\u0113cum ad therm\u0101s \u012Bre?", gloss: "Do you want to come to the baths with me?",
          options: [
            { text: "Vol\u014D. Libenter e\u014D.", gloss: "I do. I will gladly go.", ok: true,
              why: "The -ne on v\u012Bsne only marks a question; you answer by repeating the verb in your own person." },
            { text: "V\u012Bs. Libenter e\u014D.", gloss: "", why: "v\u012Bs is you want. Answering about yourself needs vol\u014D." },
            { text: "Vol\u014D. Libenter \u012Bs.", gloss: "", why: "\u012Bs is you go. Keep the person consistent: e\u014D." },
            { text: "Vol\u014D. Libenter \u012Bre.", gloss: "", why: "An infinitive standing where a finite verb belongs." },
          ],
        },
        {
          say: "Aqua calida an fr\u012Bgida tibi placet?", gloss: "Do you prefer hot water or cold?",
          options: [
            { text: "Calida mihi placet.", gloss: "The hot pleases me.", ok: true,
              why: "placet makes the thing liked the subject and the person liking it dative." },
            { text: "Calidam mihi placet.", gloss: "", why: "The accusative. With placet the thing liked is nominative." },
            { text: "Calida tibi placet.", gloss: "", why: "tibi means it pleases you. He asked which you prefer, so the dative is mihi." },
            { text: "Calida m\u0113 placet.", gloss: "", why: "placet takes the dative of the person: mihi." },
          ],
        },
        {
          say: "Ubi sunt vest\u012Bmenta tua?", gloss: "Where are your clothes?",
          options: [
            { text: "In arc\u0101 sunt.", gloss: "They are in the chest.", ok: true,
              why: "in with the ablative for position, and sunt for a plural subject." },
            { text: "In arcam sunt.", gloss: "", why: "in with the accusative means into. Nothing is moving." },
            { text: "In arc\u0101 est.", gloss: "", why: "vest\u012Bmenta is plural, so the verb is sunt." },
            { text: "Ab arc\u0101 sunt.", gloss: "", why: "ab means away from. Position needs in." },
          ],
        },
        {
          say: "Cav\u0113 f\u016Br\u0113s!", gloss: "Watch out for thieves!",
          options: [
            { text: "Gr\u0101ti\u0101s tibi ag\u014D. Cautus er\u014D.", gloss: "Thank you. I shall be careful.", ok: true,
              why: "Thanks are always gr\u0101ti\u0101s, plural, and er\u014D answers a warning about what is to come." },
            { text: "Gr\u0101ti\u0101s tibi agis.", gloss: "", why: "agis is you give. Thanking him is ag\u014D." },
            { text: "Gr\u0101tiam tibi ag\u014D. Cautus er\u014D.", gloss: "", why: "The idiom is fixed in the plural: gr\u0101ti\u0101s agere." },
            { text: "Gr\u0101ti\u0101s tibi ag\u014D. Cautus sum er\u014D.", gloss: "", why: "sum and er\u014D are both finite. Only one verb belongs there." },
          ],
        },
        {
          say: "Post balneum v\u012Bnum bib\u0113mus.", gloss: "After the bath we shall drink wine.",
          options: [
            { text: "Optim\u0113! Id mihi placet.", gloss: "Excellent! That pleases me.", ok: true,
              why: "id is the neuter pronoun for a thing or a plan, and placet takes mihi." },
            { text: "Optim\u0113! Id tibi placet.", gloss: "", why: "tibi makes it please him, not you." },
            { text: "Optim\u0113! Is mihi placet.", gloss: "", why: "is is masculine, for a man. A thing or an idea is id." },
            { text: "Optim\u0113! Id m\u0113 placet.", gloss: "", why: "placet takes the dative: mihi." },
          ],
        },
      ],
    },

    {
      id: "in-foro", title: "In for\u014D", english: "At the market", level: 2,
      other: "Prīma", voice: "f2", group: "cotidiana",
      blurb: "You are behind the counter. The price of a thing is an ablative, which is the one piece of grammar nobody expects.",
      turns: [
        {
          say: "Salv\u0113! Quid v\u0113ndis?", gloss: "Hello! What are you selling?",
          options: [
            { text: "P\u0101nem et v\u012Bnum v\u0113nd\u014D.", gloss: "I sell bread and wine.", ok: true,
              why: "Both are objects of v\u0113nd\u014D, so both are accusative." },
            { text: "P\u0101nis et v\u012Bnum v\u0113nd\u014D.", gloss: "", why: "p\u0101nis is nominative. Joined objects must both be accusative." },
            { text: "P\u0101nem et v\u012Bn\u014D v\u0113nd\u014D.", gloss: "", why: "v\u012Bn\u014D is ablative. It is the second object, so v\u012Bnum." },
            { text: "P\u0101nem et v\u012Bnum v\u0113ndis.", gloss: "", why: "v\u0113ndis is you sell \u2014 that was her question." },
          ],
        },
        {
          say: "Quant\u012B c\u014Dnstat hic p\u0101nis?", gloss: "How much does this bread cost?",
          options: [
            { text: "Du\u014Dbus assibus c\u014Dnstat.", gloss: "It costs two asses.", ok: true,
              why: "A definite price goes in the ablative." },
            { text: "Duo ass\u0113s c\u014Dnstat.", gloss: "", why: "The nominative. A price is ablative: du\u014Dbus assibus." },
            { text: "Du\u014Drum assium c\u014Dnstat.", gloss: "", why: "The genitive is for vague worth \u2014 magn\u012B, parv\u012B. A named sum is ablative." },
            { text: "Du\u014Dbus assibus c\u014Dnst\u0101s.", gloss: "", why: "c\u014Dnst\u0101s would mean you cost two asses, which is not what she asked." },
          ],
        },
        {
          say: "Nimis c\u0101rum est!", gloss: "That is too expensive!",
          options: [
            { text: "V\u012Blius vendere possum.", gloss: "I can sell more cheaply.", ok: true,
              why: "possum governs the infinitive, and what modifies vendere is the adverb v\u012Blius." },
            { text: "V\u012Blius vendere potes.", gloss: "", why: "potes is you can. You are the seller here: possum." },
            { text: "V\u012Blius vend\u014D possum.", gloss: "", why: "Two finite verbs. possum needs the infinitive vendere." },
            { text: "V\u012Blior vendere possum.", gloss: "", why: "v\u012Blior is an adjective, cheaper. Describing how you sell needs the adverb." },
          ],
        },
        {
          say: "Bene. Du\u014Ds p\u0101n\u0113s d\u0101 mihi.", gloss: "Good. Give me two loaves.",
          options: [
            { text: "Ecce, h\u012Bc sunt.", gloss: "Look, here they are.", ok: true,
              why: "h\u012Bc is the adverb here, and two loaves take sunt." },
            { text: "Ecce, h\u012Bc est.", gloss: "", why: "Two loaves are plural: sunt." },
            { text: "Ecce, h\u014Ds sunt.", gloss: "", why: "h\u014Ds is accusative. sum is never followed by an accusative like this." },
            { text: "Ecce, h\u012Bc erunt.", gloss: "", why: "erunt is they will be. The loaves are here now." },
          ],
        },
        {
          say: "Gr\u0101ti\u0101s! Val\u0113.", gloss: "Thanks! Goodbye.",
          options: [
            { text: "Val\u0113! Bonam fort\u016Bnam tibi opt\u014D.", gloss: "Goodbye! I wish you good luck.", ok: true,
              why: "opt\u014D takes an accusative of the thing wished and a dative of the person." },
            { text: "Val\u0113! Bona fort\u016Bna tibi opt\u014D.", gloss: "", why: "The nominative. What you wish for someone is the object: bonam fort\u016Bnam." },
            { text: "Val\u0113! Bonam fort\u016Bnam tibi opt\u0101s.", gloss: "", why: "opt\u0101s is you wish. You are the one wishing: opt\u014D." },
            { text: "Val\u0113te! Bonam fort\u016Bnam tibi opt\u014D.", gloss: "", why: "val\u0113te is plural, and there is one customer in front of you." },
          ],
        },
      ],
    },

    {
      id: "apud-medicum", title: "Apud medicum", english: "At the doctor's", level: 3,
      other: "Antōnia", voice: "f3", group: "cotidiana",
      blurb: "Where it hurts, how long for, and a promise about tomorrow you may not believe.",
      turns: [
        {
          say: "Quid tibi dolet?", gloss: "What hurts you?",
          options: [
            { text: "Caput mihi dolet.", gloss: "My head hurts.", ok: true,
              why: "Latin makes the part the subject and the person dative: the head hurts to me." },
            { text: "Caput mihi dol\u0113s.", gloss: "", why: "dol\u0113s is you hurt. The head is doing the hurting: dolet." },
            { text: "Caput m\u0113 dolet.", gloss: "", why: "The person who feels it is dative: mihi." },
            { text: "Capitis mihi dolet.", gloss: "", why: "The genitive. The aching part is the subject, so nominative caput." },
          ],
        },
        {
          say: "Quam di\u016B aegr\u014Dt\u0101s?", gloss: "How long have you been ill?",
          options: [
            { text: "Tr\u0113s di\u0113s aegr\u014Dt\u014D.", gloss: "I have been ill for three days.", ok: true,
              why: "Duration is accusative, and Latin uses the present for something still going on." },
            { text: "Tr\u0113s di\u0113s aegr\u014Dt\u0101s.", gloss: "", why: "aegr\u014Dt\u0101s is you are ill \u2014 her question, not your answer." },
            { text: "Tribus di\u0113bus aegr\u014Dt\u014D.", gloss: "", why: "The ablative marks when, not how long. Duration is accusative." },
            { text: "Tr\u0113s di\u0113s aegr\u014Dt\u0101re.", gloss: "", why: "An infinitive with nothing to govern it." },
          ],
        },
        {
          say: "Febrim hab\u0113s?", gloss: "Do you have a fever?",
          options: [
            { text: "N\u014Dn habe\u014D, sed d\u0113fessus sum.", fem: "N\u014Dn habe\u014D, sed d\u0113fessa sum.", gloss: "I do not, but I am worn out.", ok: true,
              why: "Both verbs are first person, and d\u0113fessus agrees with the speaker as a nominative.", femWhy: "Both verbs are first person, and d\u0113fessa agrees with the speaker as a nominative." },
            { text: "N\u014Dn hab\u0113s, sed d\u0113fessus sum.", fem: "N\u014Dn hab\u0113s, sed d\u0113fessa sum.", gloss: "", why: "hab\u0113s is you have. Denying it about yourself is habe\u014D." },
            { text: "N\u014Dn habe\u014D, sed d\u0113fessus es.", fem: "N\u014Dn habe\u014D, sed d\u0113fessa es.", gloss: "", why: "es is you are. The two halves must stay in the same person." },
            { text: "N\u014Dn habe\u014D, sed d\u0113fessum sum.", fem: "N\u014Dn habe\u014D, sed d\u0113fessam sum.", gloss: "", why: "An adjective after sum describes the subject, so it is nominative: d\u0113fessus.", femWhy: "An adjective after sum describes the subject, so it is nominative: d\u0113fessa." },
          ],
        },
        {
          say: "Hoc remedium s\u016Bme.", gloss: "Take this remedy.",
          options: [
            { text: "S\u016Bmam. Gr\u0101ti\u0101s tibi ag\u014D.", gloss: "I shall take it. Thank you.", ok: true,
              why: "A promise to do something takes the future, and the thanks stay in the first person." },
            { text: "S\u016Bm\u0113s. Gr\u0101ti\u0101s tibi ag\u014D.", gloss: "", why: "s\u016Bm\u0113s is you will take. She has told you to." },
            { text: "S\u016Bmere. Gr\u0101ti\u0101s tibi ag\u014D.", gloss: "", why: "An infinitive cannot be a reply on its own." },
            { text: "S\u016Bmam. Gr\u0101ti\u0101s tibi agis.", gloss: "", why: "agis is you thank. You are the one thanking her." },
          ],
        },
        {
          say: "Cr\u0101s melius val\u0113bis.", gloss: "Tomorrow you will be better.",
          options: [
            { text: "Sp\u0113r\u014D t\u0113 v\u0113rum d\u012Bcere.", gloss: "I hope you are telling the truth.", ok: true,
              why: "After sp\u0113r\u014D Latin reports with an accusative and an infinitive: t\u0113 \u2026 d\u012Bcere." },
            { text: "Sp\u0113r\u014D t\u016B v\u0113rum d\u012Bcere.", gloss: "", why: "The subject of a reported statement goes into the accusative: t\u0113." },
            { text: "Sp\u0113r\u014D t\u0113 v\u0113rum d\u012Bcis.", gloss: "", why: "A reported statement needs the infinitive d\u012Bcere, not a finite verb." },
            { text: "Sp\u0113r\u0101s t\u0113 v\u0113rum d\u012Bcere.", gloss: "", why: "sp\u0113r\u0101s is you hope. You are the one hoping." },
          ],
        },
      ],
    },

    {
      id: "iter-faciens", title: "Iter faci\u0113ns", english: "On the journey", level: 3,
      other: "Viātor", voice: "m3", group: "negotium",
      blurb: "A stranger on the road to Hypata asks where you are heading, and warns you about the wood.",
      turns: [
        {
          say: "Qu\u014D tendis, vi\u0101tor?", gloss: "Where are you heading, traveller?",
          options: [
            { text: "Hypatam pet\u014D.", gloss: "I am making for Hypata.", ok: true,
              why: "The name of a town takes a plain accusative for motion towards \u2014 no preposition." },
            { text: "Hypata pet\u014D.", gloss: "", why: "The nominative. What you make for is the object: Hypatam." },
            { text: "Hypatam petis.", gloss: "", why: "petis is you seek. He is asking you." },
            { text: "Ad Hypatam pet\u014D.", gloss: "", why: "Towns do not take ad. The bare accusative already means towards." },
          ],
        },
        {
          say: "Longa est via. Equum hab\u0113s?", gloss: "It is a long road. Do you have a horse?",
          options: [
            { text: "N\u014Dn habe\u014D. Pedibus e\u014D.", gloss: "I do not. I am going on foot.", ok: true,
              why: "The means of doing something is a plain ablative: pedibus, by feet." },
            { text: "N\u014Dn habe\u014D. Ped\u0113s e\u014D.", gloss: "", why: "The accusative. Means is ablative: pedibus." },
            { text: "N\u014Dn hab\u0113s. Pedibus e\u014D.", gloss: "", why: "hab\u0113s is you have. Denying it about yourself is habe\u014D." },
            { text: "N\u014Dn habe\u014D. Pedibus \u012Bs.", gloss: "", why: "\u012Bs is you go. The two halves must keep the same person." },
          ],
        },
        {
          say: "Cav\u0113 latr\u014Dn\u0113s in silv\u0101.", gloss: "Beware of robbers in the wood.",
          options: [
            { text: "Monitus sum. Gladium fer\u014D.", fem: "Monita sum. Gladium fer\u014D.", gloss: "I am warned. I carry a sword.", ok: true,
              why: "monitus sum is the perfect passive, I have been warned, with the participle agreeing with you.", femWhy: "monita sum is the perfect passive, I have been warned, with the participle agreeing with you." },
            { text: "Monitus es. Gladium fer\u014D.", fem: "Monita es. Gladium fer\u014D.", gloss: "", why: "es is you have been warned. He is the one doing the warning." },
            { text: "Monitus sum. Gladi\u014D fer\u014D.", fem: "Monita sum. Gladi\u014D fer\u014D.", gloss: "", why: "The ablative. What you carry is the object: gladium." },
            { text: "Monitus sum. Gladium fers.", fem: "Monita sum. Gladium fers.", gloss: "", why: "fers is you carry. Stay in the first person." },
          ],
        },
        {
          say: "Quand\u014D perven\u012Bre v\u012Bs?", gloss: "When do you want to arrive?",
          options: [
            { text: "Ante noctem perven\u012Bre vol\u014D.", gloss: "I want to arrive before nightfall.", ok: true,
              why: "ante takes the accusative, and vol\u014D governs the infinitive." },
            { text: "Ante nocte perven\u012Bre vol\u014D.", gloss: "", why: "ante never takes the ablative. It must be noctem." },
            { text: "Ante noctem perven\u012Bre v\u012Bs.", gloss: "", why: "v\u012Bs is you want \u2014 his question again." },
            { text: "Ante noctem perveni\u014D vol\u014D.", gloss: "", why: "Two finite verbs. vol\u014D needs the infinitive perven\u012Bre." },
          ],
        },
        {
          say: "De\u012B t\u0113 servent!", gloss: "May the gods keep you!",
          options: [
            { text: "Et t\u0113, am\u012Bce. Val\u0113.", gloss: "And you too, friend. Goodbye.", ok: true,
              why: "You are echoing his t\u0113 servent, so the pronoun stays accusative, and am\u012Bce is vocative." },
            { text: "Et t\u016B, am\u012Bce. Val\u0113.", gloss: "", why: "t\u016B is nominative. Echoing de\u012B t\u0113 servent keeps the accusative." },
            { text: "Et t\u0113, am\u012Bcus. Val\u0113.", gloss: "", why: "Addressing him takes the vocative am\u012Bce." },
            { text: "Et t\u0113, am\u012Bce. Vale\u014D.", gloss: "", why: "vale\u014D means I am well. The farewell is val\u0113." },
          ],
        },
      ],
    },
    {
      id: "in-ludo", title: "In lūdō", english: "At school", level: 2,
      other: "Orbilius", voice: "m1", group: "negotium",
      blurb: "The schoolmaster gives orders all morning. Every one of them is an imperative, and not one of them may be given back.",
      turns: [
        {
          say: "Salvē! Sedē et tacē.", gloss: "Hello! Sit down and be quiet.",
          options: [
            { text: "Sedeō, magister.", gloss: "I am sitting, master.", ok: true,
              why: "He gave an order; you report that you are obeying it, in the first person." },
            { text: "Sedē, magister.", gloss: "", why: "sedē is a command. You do not give orders to your schoolmaster." },
            { text: "Sedēre, magister.", gloss: "", why: "An infinitive cannot answer on its own." },
            { text: "Sedet, magister.", gloss: "", why: "sedet is he sits. You are the one being told to sit." },
          ],
        },
        {
          say: "Librum tuum aperī.", gloss: "Open your book.",
          options: [
            { text: "Iam apertus est.", gloss: "It is already open.", ok: true,
              why: "liber is masculine, so the participle is apertus." },
            { text: "Iam aperta est.", gloss: "", why: "aperta is feminine. liber is a masculine noun." },
            { text: "Iam apertum est.", gloss: "", why: "apertum is neuter. liber is masculine." },
            { text: "Iam aperī est.", gloss: "", why: "aperī is an imperative. A command cannot be the complement of est." },
          ],
        },
        {
          say: "Discipulī, tacēte!", gloss: "Pupils, be quiet!",
          options: [
            { text: "Tacēmus, magister.", gloss: "We are quiet, master.", ok: true,
              why: "tacēte is plural: he is addressing the whole class, so you answer for all of you." },
            { text: "Taceō, magister.", gloss: "", why: "He said tacēte, to all of you. The answer is plural: tacēmus." },
            { text: "Tacēte, magister.", gloss: "", why: "Ordering your schoolmaster to be quiet." },
            { text: "Tacēre, magister.", gloss: "", why: "An infinitive with nothing to govern it." },
          ],
        },
        {
          say: "Nōlī dormīre in lūdō!", gloss: "Do not sleep in school!",
          options: [
            { text: "Nōn dormiō; cōgitō.", gloss: "I am not sleeping; I am thinking.", ok: true,
              why: "A plain statement is denied with nōn and the indicative." },
            { text: "Nē dormiō; cōgitō.", gloss: "", why: "nē negates a command or a wish, not a statement of fact. That takes nōn." },
            { text: "Nōn dormīre; cōgitō.", gloss: "", why: "nōn dormīre is how the prohibition is built after nōlī, not how a statement is made." },
            { text: "Nōn dormīs; cōgitō.", gloss: "", why: "dormīs is you are sleeping. He already said that." },
          ],
        },
        {
          say: "Crās recitā tria carmina.", gloss: "Tomorrow recite three poems.",
          options: [
            { text: "Recitābō, magister.", gloss: "I shall recite them, master.", ok: true,
              why: "He said crās, tomorrow, so the promise goes in the future." },
            { text: "Recitō, magister.", gloss: "", why: "The present. He is talking about tomorrow." },
            { text: "Recitā, magister.", gloss: "", why: "An imperative: you would be setting him the homework." },
            { text: "Recitāre, magister.", gloss: "", why: "An infinitive cannot stand as a promise." },
          ],
        },
      ],
    },

    {
      id: "apud-tonsorem", title: "Apud tōnsōrem", english: "At the barber's", level: 3,
      other: "Faustus", voice: "m2", group: "cotidiana",
      blurb: "Longer, shorter, better, best. The barber talks in comparatives and expects them back.",
      turns: [
        {
          say: "Quam longī sunt capillī tuī!", gloss: "How long your hair is!",
          options: [
            { text: "Longiōrēs sunt quam volō.", gloss: "It is longer than I want.", ok: true,
              why: "capillī is masculine plural, so the comparative is longiōrēs, and quam carries the comparison." },
            { text: "Longiōra sunt quam volō.", gloss: "", why: "longiōra is neuter. capillī is masculine." },
            { text: "Longior est quam volō.", gloss: "", why: "capillī is plural; the verb and the adjective must be too." },
            { text: "Longissimī sunt quam volō.", gloss: "", why: "A superlative does not take quam like this. Comparison needs the comparative." },
          ],
        },
        {
          say: "Vīsne eōs breviōrēs?", gloss: "Do you want it shorter?",
          options: [
            { text: "Ita; brevissimōs fac.", gloss: "Yes; make it as short as you can.", ok: true,
              why: "fac is the imperative of faciō, and brevissimōs agrees with eōs, the hair." },
            { text: "Ita; brevissimē fac.", gloss: "", why: "brevissimē is an adverb. What is being made short is the hair, so the adjective must agree with it." },
            { text: "Ita; brevissimōs facis.", gloss: "", why: "facis is you are making. A request takes the imperative." },
            { text: "Ita; brevissimās fac.", gloss: "", why: "brevissimās is feminine. capillī is masculine." },
          ],
        },
        {
          say: "Hic tōnsor melior est quam ille.", gloss: "This barber is better than that one.",
          options: [
            { text: "Cōnsentiō: nēmō melior est.", gloss: "I agree: nobody is better.", ok: true,
              why: "melior is the masculine comparative, agreeing with nēmō." },
            { text: "Cōnsentiō: nēmō melius est.", gloss: "", why: "melius is the neuter form, and also the adverb. nēmō is masculine." },
            { text: "Cōnsentiō: nēmō optimus est quam ille.", gloss: "", why: "A superlative cannot be followed by quam in a comparison." },
            { text: "Cōnsentiam: nēmō melior est.", gloss: "", why: "The subjunctive, I would agree. You are agreeing outright." },
          ],
        },
        {
          say: "Barbam quoque tondēre vīs?", gloss: "Do you want the beard cut too?",
          options: [
            { text: "Minimē; barba mihi placet.", gloss: "No; I like my beard.", ok: true,
              why: "With placet the thing liked is the subject, in the nominative, and the person liking it is dative." },
            { text: "Minimē; barbam mihi placet.", gloss: "", why: "The accusative. With placet the beard is the subject: barba." },
            { text: "Minimē; barba mē placet.", gloss: "", why: "placet takes the dative of the person: mihi." },
            { text: "Minimē; barba mihi placent.", gloss: "", why: "barba is singular, so the verb is placet." },
          ],
        },
        {
          say: "Opus cōnfectum est. Quattuor assēs.", gloss: "The work is done. Four asses.",
          options: [
            { text: "Ecce. Melius quam spērāveram.", gloss: "Here. Better than I had hoped.", ok: true,
              why: "melius here describes how it turned out, so it is the adverb, and the hoping came first, so pluperfect." },
            { text: "Ecce. Melior quam spērāveram.", gloss: "", why: "melior is the adjective. Nothing here for it to agree with — you want the adverb melius." },
            { text: "Ecce. Melius quam spērāverās.", gloss: "", why: "spērāverās is you had hoped. He named the price; the hope was yours." },
            { text: "Ecce. Melius quam spērāvisse.", gloss: "", why: "An infinitive where the comparison needs a finite verb." },
          ],
        },
      ],
    },

    {
      id: "ad-portum", title: "Ad portum", english: "At the harbour", level: 4,
      other: "Clōdia", voice: "f1", group: "negotium",
      blurb: "Nobody at a harbour knows anything for certain, so everything is asked indirectly — and an indirect question takes the subjunctive.",
      turns: [
        {
          say: "Rogāsne quandō nāvis adveniat?", gloss: "Are you asking when the ship arrives?",
          options: [
            { text: "Ita; scīre volō quandō adveniat.", gloss: "Yes; I want to know when it arrives.", ok: true,
              why: "A question reported inside another sentence goes into the subjunctive: adveniat." },
            { text: "Ita; scīre volō quandō advenit.", gloss: "", why: "The indicative. An indirect question always takes the subjunctive." },
            { text: "Ita; scīre volō quandō adveniet.", gloss: "", why: "Still indicative, future this time. The mood is what matters." },
            { text: "Ita; scīs volō quandō adveniat.", gloss: "", why: "scīs is finite. volō governs the infinitive scīre." },
          ],
        },
        {
          say: "Nesciō unde veniat.", gloss: "I do not know where it is coming from.",
          options: [
            { text: "Nec ego sciō quō eat.", gloss: "Nor do I know where it is going.", ok: true,
              why: "Another indirect question, so another subjunctive: eat." },
            { text: "Nec ego sciō quō it.", gloss: "", why: "it is indicative. Inside sciō the verb must be subjunctive." },
            { text: "Nec ego scit quō eat.", gloss: "", why: "scit is the third person. You are speaking for yourself, so sciō." },
            { text: "Nec ego sciō quō īre.", gloss: "", why: "An infinitive cannot head an indirect question." },
          ],
        },
        {
          say: "Scīsne quot diēs exspectāre dēbeāmus?", gloss: "Do you know how many days we must wait?",
          options: [
            { text: "Nesciō quot diēs exspectēmus.", gloss: "I do not know how many days we are waiting.", ok: true,
              why: "Subjunctive again after nesciō, and the span of days is accusative." },
            { text: "Nesciō quot diēs exspectāmus.", gloss: "", why: "The indicative. nesciō introduces an indirect question." },
            { text: "Nesciō quot diērum exspectēmus.", gloss: "", why: "The genitive. How long something lasts is accusative." },
            { text: "Nescīs quot diēs exspectēmus.", gloss: "", why: "nescīs is you do not know. She asked you." },
          ],
        },
        {
          say: "Interrogā mē dē tempestāte.", gloss: "Ask me about the weather.",
          options: [
            { text: "Dīc mihi utrum tempestās bona sit.", gloss: "Tell me whether the weather is good.", ok: true,
              why: "utrum opens an indirect question, so sit, and dīc is the imperative she invited." },
            { text: "Dīc mihi utrum tempestās bona est.", gloss: "", why: "est is indicative. After utrum the verb is subjunctive." },
            { text: "Dīc mihi utrum tempestātem bona sit.", gloss: "", why: "The accusative. The weather is the subject of sit." },
            { text: "Dīcis mihi utrum tempestās bona sit.", gloss: "", why: "dīcis is you are telling. She asked to be asked: use the imperative." },
          ],
        },
        {
          say: "Nāvis crās solvet.", gloss: "The ship sails tomorrow.",
          options: [
            { text: "Bene est. Crās igitur redībō.", gloss: "Good. I shall come back tomorrow, then.", ok: true,
              why: "crās puts the whole thing in the future, so redībō." },
            { text: "Bene est. Crās igitur redībis.", gloss: "", why: "redībis is you will return. You are the one coming back." },
            { text: "Bene est. Crās igitur redīre.", gloss: "", why: "An infinitive with nothing to depend on." },
            { text: "Bene est. Crās igitur reditūrus.", gloss: "", why: "A future participle on its own. It needs sum to make a statement." },
          ],
        },
      ],
    },

    {
      id: "in-cena", title: "In cēnā", english: "At dinner", level: 2,
      other: "Iūlia", voice: "f2", group: "cotidiana",
      blurb: "Reclining, eating, and saying no to a fourth helping. The subjunctive turns up as a wish rather than a rule.",
      turns: [
        {
          say: "Accumbe, hospes. Cēnēmus!", gloss: "Recline, guest. Let us dine!",
          options: [
            { text: "Grātiās; accumbō.", gloss: "Thank you; I am reclining.", ok: true,
              why: "She gave the order; you say you are doing it, in the first person." },
            { text: "Grātiās; accumbe.", gloss: "", why: "accumbe is a command. She is your host, not your guest." },
            { text: "Grātiās; accumbit.", gloss: "", why: "accumbit is the third person. You were the one invited, so accumbō." },
            { text: "Grātiās; accumbere.", gloss: "", why: "An infinitive cannot be the whole answer." },
          ],
        },
        {
          say: "Vīnumne an aquam bibēs?", gloss: "Will you drink wine or water?",
          options: [
            { text: "Vīnum bibam, sī placet.", gloss: "I shall drink wine, if you please.", ok: true,
              why: "vīnum is neuter and the same in the accusative; bibam answers her future with yours." },
            { text: "Vīnus bibam, sī placet.", gloss: "", why: "There is no such form. vīnum is a neuter noun." },
            { text: "Vīnō bibam, sī placet.", gloss: "", why: "The ablative. What you drink is the object: vīnum." },
            { text: "Vīnum bibēs, sī placet.", gloss: "", why: "bibēs is you will drink. That was her question." },
          ],
        },
        {
          say: "Gustā hōs piscēs.", gloss: "Taste these fish.",
          options: [
            { text: "Optimī sunt!", gloss: "They are excellent!", ok: true,
              why: "piscis is masculine, so the plural predicate is optimī." },
            { text: "Optima sunt!", gloss: "", why: "optima is neuter plural. piscēs are masculine." },
            { text: "Optimī est!", gloss: "", why: "piscēs is plural, so the verb is sunt." },
            { text: "Optimōs sunt!", gloss: "", why: "After sunt the adjective is nominative, not accusative." },
          ],
        },
        {
          say: "Plūs carnis vīs?", gloss: "Do you want more meat?",
          options: [
            { text: "Satis habeō, grātiās.", gloss: "I have enough, thank you.", ok: true,
              why: "First person for your own plate, and satis stands as the object of habeō." },
            { text: "Satis habēs, grātiās.", gloss: "", why: "habēs is you have. She is asking about you." },
            { text: "Satis habeam, grātiās.", gloss: "", why: "The subjunctive. A plain statement of fact takes the indicative." },
            { text: "Satis habēre, grātiās.", gloss: "", why: "An infinitive with nothing to govern it." },
          ],
        },
        {
          say: "Post cēnam cantābimus.", gloss: "After dinner we shall sing.",
          options: [
            { text: "Utinam bene canam!", gloss: "May I sing well!", ok: true,
              why: "utinam introduces a wish, and a wish is always subjunctive." },
            { text: "Utinam bene canō!", gloss: "", why: "canō is indicative. After utinam the verb must be subjunctive." },
            { text: "Utinam bene canās!", gloss: "", why: "canās wishes it of her. The worry is about your own singing." },
            { text: "Utinam bene canere!", gloss: "", why: "An infinitive cannot carry a wish." },
          ],
        },
      ],
    },

    {
      id: "ad-ianuam", title: "Ad iānuam", english: "At the door", level: 4,
      other: "Dāvus", voice: "m3", group: "negotium",
      blurb: "The doorkeeper wants to know exactly who you are, and every answer hangs on getting the relative pronoun right.",
      turns: [
        {
          say: "Quis es tū quī iānuam pulsās?", gloss: "Who are you, knocking at the door?",
          options: [
            { text: "Sum hospes quem dominus exspectat.", gloss: "I am the guest your master is expecting.", ok: true,
              why: "The guest is the object of exspectat, so the relative is accusative: quem." },
            { text: "Sum hospes quī dominus exspectat.", gloss: "", why: "quī is nominative, but the guest is what is being expected, not what is expecting." },
            { text: "Sum hospes quam dominus exspectat.", gloss: "", why: "quam is feminine. The relative takes its gender from hospes." },
            { text: "Sum hospes quod dominus exspectat.", gloss: "", why: "quod is neuter, and a guest is not a thing." },
          ],
        },
        {
          say: "Quod nōmen tibi est?", gloss: "What is your name?",
          options: [
            { text: "Lūcius mihi nōmen est.", gloss: "My name is Lucius.", ok: true,
              why: "Latin says the name is to me: nōmen and Lūcius both nominative, the person dative." },
            { text: "Lūcium mihi nōmen est.", gloss: "", why: "The accusative. The name stands beside nōmen, so it is nominative too." },
            { text: "Lūcius mē nōmen est.", gloss: "", why: "The person who has the name goes in the dative: mihi." },
            { text: "Lūcius mihi nōmen sum.", gloss: "", why: "The subject is nōmen, not you, so the verb is est." },
          ],
        },
        {
          say: "Epistulamne habēs quam dominō dēs?", gloss: "Do you have a letter to give the master?",
          options: [
            { text: "Habeō epistulam quam ipse scrīpsit.", gloss: "I have a letter he wrote himself.", ok: true,
              why: "epistula is feminine and is the object of scrīpsit, so quam." },
            { text: "Habeō epistulam quem ipse scrīpsit.", gloss: "", why: "quem is masculine. epistula is a feminine noun." },
            { text: "Habeō epistulam quae ipse scrīpsit.", gloss: "", why: "quae is nominative. The letter is what was written, so accusative." },
            { text: "Habeō epistulam quam ipse scrīpsī.", gloss: "", why: "scrīpsī is I wrote. ipse points at somebody else." },
          ],
        },
        {
          say: "Intrā. Dominus in ātriō est.", gloss: "Come in. The master is in the hall.",
          options: [
            { text: "Eō ad ātrium in quō sedet.", gloss: "I am going to the hall he is sitting in.", ok: true,
              why: "ātrium is neuter, and in with the ablative for where somebody is: in quō." },
            { text: "Eō ad ātrium in quā sedet.", gloss: "", why: "quā is feminine. ātrium is neuter." },
            { text: "Eō ad ātrium in quod sedet.", gloss: "", why: "in with the accusative means into. He is already sitting there." },
            { text: "Eō ad ātrium in quō sedēs.", gloss: "", why: "sedēs is you are sitting. The master is the one in the hall." },
          ],
        },
        {
          say: "Cavē canem quī in angulō iacet.", gloss: "Mind the dog lying in the corner.",
          options: [
            { text: "Videō eum quem timeō.", gloss: "I see the one I am afraid of.", ok: true,
              why: "Both pronouns are objects — of videō and of timeō — so both are accusative." },
            { text: "Videō is quem timeō.", gloss: "", why: "is is nominative. What you see is the object: eum." },
            { text: "Videō eum quī timeō.", gloss: "", why: "quī is nominative, but the dog is what you fear, not what fears." },
            { text: "Videō eum quem timēs.", gloss: "", why: "timēs is you fear. He warned you about the dog, so the fear is yours." },
          ],
        },
      ],
    },

    {
      id: "in-templo", title: "In templō", english: "At the temple", level: 4,
      other: "Vibia", voice: "f3", group: "negotium",
      blurb: "The priestess asks why you have come, and everything you answer is a purpose — which in Latin means ut, nē, and the subjunctive.",
      turns: [
        {
          say: "Cūr ad templum vēnistī?", gloss: "Why have you come to the temple?",
          options: [
            { text: "Vēnī ut deae supplicārem.", gloss: "I came to pray to the goddess.", ok: true,
              why: "ut with the subjunctive gives the purpose, and supplicō takes the dative: deae." },
            { text: "Vēnī ut deae supplicābam.", gloss: "", why: "The indicative. A purpose clause is always subjunctive." },
            { text: "Vēnī ut deam supplicārem.", gloss: "", why: "supplicō takes the dative of the person prayed to: deae." },
            { text: "Vēnī ut deae supplicāre.", gloss: "", why: "ut is never followed by an infinitive." },
          ],
        },
        {
          say: "Quid deae offerēs?", gloss: "What will you offer the goddess?",
          options: [
            { text: "Flōrēs afferō ut eī placeam.", gloss: "I am bringing flowers to please her.", ok: true,
              why: "Another purpose, so ut and the subjunctive, and placeō takes the dative: eī." },
            { text: "Flōrēs afferō ut eam placeam.", gloss: "", why: "placeō takes the dative, not the accusative." },
            { text: "Flōrēs afferō ut eī placeō.", gloss: "", why: "The indicative. ut for purpose needs the subjunctive." },
            { text: "Flōrēs afferō ut eī placēre.", gloss: "", why: "An infinitive after ut." },
          ],
        },
        {
          say: "Tacē nē deam offendās.", gloss: "Be quiet so as not to offend the goddess.",
          options: [
            { text: "Taceō nē eam offendam.", gloss: "I am quiet so as not to offend her.", ok: true,
              why: "A negative purpose takes nē with the subjunctive, in the first person for your own silence." },
            { text: "Taceō nē eam offendō.", gloss: "", why: "The indicative. nē governs the subjunctive." },
            { text: "Taceō ut eam nōn offendam.", gloss: "", why: "Latin does not say ut nōn for a purpose. The negative is nē." },
            { text: "Taceō nē eam offendās.", gloss: "", why: "offendās is you offend. You are explaining your own silence." },
          ],
        },
        {
          say: "Precāre ut tibi faveat.", gloss: "Pray that she may favour you.",
          options: [
            { text: "Precor ut mihi faveat.", gloss: "I pray that she may favour me.", ok: true,
              why: "precor is deponent, and faveō takes the dative: mihi." },
            { text: "Precor ut mē faveat.", gloss: "", why: "faveō takes the dative of the person favoured: mihi." },
            { text: "Precor ut mihi favet.", gloss: "", why: "The indicative. After ut the verb is subjunctive." },
            { text: "Precāris ut mihi faveat.", gloss: "", why: "precāris is you pray. She told you to do the praying." },
          ],
        },
        {
          say: "Nunc abī in pāce.", gloss: "Now go in peace.",
          options: [
            { text: "Abeō ut officium cōnficiam.", gloss: "I am going, to finish my duty.", ok: true,
              why: "One last purpose clause: ut with the subjunctive cōnficiam." },
            { text: "Abeō ut officium cōnficiō.", gloss: "", why: "The indicative where the purpose needs the subjunctive." },
            { text: "Abeō ut officium cōnficere.", gloss: "", why: "An infinitive after ut." },
            { text: "Abīs ut officium cōnficiam.", gloss: "", why: "abīs is you are going. She is sending you away." },
          ],
        },
      ],
    },

    {
      id: "in-culina", title: "In culīnā", english: "In the kitchen", level: 3,
      other: "Congriō", voice: "m1", group: "cotidiana",
      blurb: "The cook does not ask, he orders — and an order passed on to somebody else becomes ut with the subjunctive.",
      turns: [
        {
          say: "Imperō tibi ut ignem accendās.", gloss: "I order you to light the fire.",
          options: [
            { text: "Ignem accendam ut iubēs.", gloss: "I shall light the fire as you order.", ok: true,
              why: "Here ut means as, so iubēs is indicative — it is a fact that he orders." },
            { text: "Ignem accendam ut iubēre.", gloss: "", why: "ut is never followed by an infinitive." },
            { text: "Ignem accendēs ut iubēs.", gloss: "", why: "accendēs is you will light. He is ordering you." },
            { text: "Ignī accendam ut iubēs.", gloss: "", why: "The fire is what you light, so it is accusative: ignem." },
          ],
        },
        {
          say: "Dīc puerō ut aquam ferat.", gloss: "Tell the boy to bring water.",
          options: [
            { text: "Dīcam eī ut aquam ferat.", gloss: "I shall tell him to bring water.", ok: true,
              why: "An order passed on takes ut with the subjunctive, and dīcō names the person told in the dative." },
            { text: "Dīcam eum ut aquam ferat.", gloss: "", why: "dīcō takes the dative of the person spoken to: eī." },
            { text: "Dīcam eī ut aquam fert.", gloss: "", why: "The indicative. An indirect command is subjunctive." },
            { text: "Dīcam eī ut aquam ferre.", gloss: "", why: "An infinitive after ut." },
          ],
        },
        {
          say: "Rogō tē nē carnem ūrās.", gloss: "I ask you not to burn the meat.",
          options: [
            { text: "Cūrābō nē ūram.", gloss: "I shall see that I do not burn it.", ok: true,
              why: "A negative command passed on takes nē with the subjunctive, in the first person for your own care." },
            { text: "Cūrābō nē ūrō.", gloss: "", why: "The indicative. nē governs the subjunctive." },
            { text: "Cūrābō ut nōn ūram.", gloss: "", why: "Latin does not say ut nōn here. The negative of a command is nē." },
            { text: "Cūrābō nē ūrās.", gloss: "", why: "ūrās is you burn. You are promising about yourself." },
          ],
        },
        {
          say: "Persuādē coquō ut plūs salis addat.", gloss: "Persuade the cook to add more salt.",
          options: [
            { text: "Coquō persuādēbō ut addat.", gloss: "I shall persuade the cook to add some.", ok: true,
              why: "persuādeō takes the dative of the person persuaded, and the request itself takes ut." },
            { text: "Coquum persuādēbō ut addat.", gloss: "", why: "The accusative. persuādeō takes the dative: coquō." },
            { text: "Coquō persuādēbō ut addit.", gloss: "", why: "The indicative where ut needs the subjunctive." },
            { text: "Coquō persuādēbis ut addat.", gloss: "", why: "persuādēbis is you will persuade. He is sending you." },
          ],
        },
        {
          say: "Iubeō tē exīre.", gloss: "I order you to leave.",
          options: [
            { text: "Exībō, sed prius manūs lavābō.", gloss: "I shall go, but first I shall wash my hands.", ok: true,
              why: "Note his iubeō: unlike imperō and rogō it takes a plain accusative and infinitive, tē exīre, with no ut at all." },
            { text: "Exībō, sed prius manibus lavābō.", gloss: "", why: "The ablative. Your hands are what you wash: manūs." },
            { text: "Exībō, sed prius manūs lavābis.", gloss: "", why: "lavābis is you will wash. They are your hands." },
            { text: "Exībō, sed prius manūs lavāre.", gloss: "", why: "An infinitive with nothing to depend on." },
          ],
        },
      ],
    },

    {
      id: "apud-argentarium", title: "Apud argentārium", english: "At the banker's", level: 3,
      other: "Eumolpus", voice: "m2", group: "negotium",
      blurb: "Banking is a matter of what is permitted and what must be done, and Latin says both with verbs that have no subject at all.",
      turns: [
        {
          say: "Licetne tibi pecūniam mūtuam sūmere?", gloss: "Are you allowed to take a loan?",
          options: [
            { text: "Licet mihi, sī pater permittit.", gloss: "I am allowed, if my father permits.", ok: true,
              why: "licet has no personal subject: it stands in the third singular with the person in the dative." },
            { text: "Liceō mihi, sī pater permittit.", gloss: "", why: "There is no first person of licet. It is impersonal." },
            { text: "Licet mē, sī pater permittit.", gloss: "", why: "licet takes the dative of the person: mihi." },
            { text: "Licet mihi, sī pater permittat.", gloss: "", why: "The subjunctive. He asked about a real arrangement, so the indicative." },
          ],
        },
        {
          say: "Oportet tē nōmen scrībere.", gloss: "You must write your name.",
          options: [
            { text: "Scrībam. Oportet enim mē pārēre.", gloss: "I shall write it. For I must obey.", ok: true,
              why: "oportet takes the accusative with an infinitive: mē pārēre." },
            { text: "Scrībam. Oportet enim ego pārēre.", gloss: "", why: "The nominative. After oportet the person is accusative." },
            { text: "Scrībam. Oportet enim mē pāreō.", gloss: "", why: "A finite verb. oportet governs an infinitive." },
            { text: "Scrībam. Oportent enim mē pārēre.", gloss: "", why: "There is no plural of oportet. It is impersonal." },
          ],
        },
        {
          say: "Necesse est tibi testem habēre.", gloss: "You must have a witness.",
          options: [
            { text: "Necesse est mihi amīcum quaerere.", gloss: "I must look for a friend.", ok: true,
              why: "necesse est is fixed, and what is sought is the object of the infinitive: amīcum." },
            { text: "Necesse sum mihi amīcum quaerere.", gloss: "", why: "necesse est does not change for person. It is impersonal." },
            { text: "Necesse est mihi amīcus quaerere.", gloss: "", why: "The nominative. The friend is what you seek, so accusative." },
            { text: "Necesse est mihi amīcum quaerō.", gloss: "", why: "A finite verb where the infinitive is needed." },
          ],
        },
        {
          say: "Taedetne tē exspectandī?", gloss: "Are you tired of waiting?",
          options: [
            { text: "Taedet mē exspectandī.", gloss: "I am tired of waiting.", ok: true,
              why: "taedet is the odd one: the person is accusative and the thing one is tired of is genitive." },
            { text: "Taedet mihi exspectandī.", gloss: "", why: "The dative. taedet takes the accusative of the person: mē." },
            { text: "Taedet mē exspectāre.", gloss: "", why: "An infinitive. What one is tired of goes in the genitive: exspectandī." },
            { text: "Taedeō exspectandī.", gloss: "", why: "There is no first person of taedet." },
          ],
        },
        {
          say: "Placetne tibi haec summa?", gloss: "Does this sum suit you?",
          options: [
            { text: "Placet. Grātiās tibi agō.", gloss: "It does. Thank you.", ok: true,
              why: "The sum is the subject of placet, and it is singular." },
            { text: "Placent. Grātiās tibi agō.", gloss: "", why: "summa is singular, so the verb is placet." },
            { text: "Placeō. Grātiās tibi agō.", gloss: "", why: "placeō is I please. It is the sum that pleases." },
            { text: "Placet mē. Grātiās tibi agō.", gloss: "", why: "placet takes the dative of the person pleased." },
          ],
        },
      ],
    },

    {
      id: "in-horto", title: "In hortō", english: "In the garden", level: 4,
      other: "Syra", voice: "f1", group: "cotidiana",
      blurb: "Gardening is all purpose and all means — coming to pick, getting better by being tended — which in Latin is the gerund and the gerundive.",
      turns: [
        {
          say: "Cūr in hortum vēnistī?", gloss: "Why have you come into the garden?",
          options: [
            { text: "Vēnī ad rosās carpendās.", gloss: "I came to pick roses.", ok: true,
              why: "ad with the gerundive gives the purpose, and carpendās agrees with rosās." },
            { text: "Vēnī ad rosās carpendum.", gloss: "", why: "The gerundive must agree with rosās: carpendās." },
            { text: "Vēnī ad rosae carpendae.", gloss: "", why: "ad takes the accusative." },
            { text: "Vēnī ad rosās carpere.", gloss: "", why: "ad is never followed by an infinitive. She asked your purpose, so ad takes the gerundive." },
          ],
        },
        {
          say: "Ars pūtandī difficilis est.", gloss: "The art of pruning is difficult.",
          options: [
            { text: "Cupidus sum discendī.", fem: "Cupida sum discendī.", gloss: "I am eager to learn.", ok: true,
              why: "cupidus takes the genitive, and the gerund supplies it: discendī.", femWhy: "cupida takes the genitive, and the gerund supplies it: discendī." },
            { text: "Cupidus sum discere.", fem: "Cupida sum discere.", gloss: "", why: "An infinitive. cupidus governs the genitive gerund.", femWhy: "An infinitive. cupida governs the genitive gerund." },
            { text: "Cupidus sum discendō.", fem: "Cupida sum discendō.", gloss: "", why: "The dative or ablative. cupidus wants the genitive.", femWhy: "The dative or ablative. cupida wants the genitive." },
            { text: "Cupidus sum discendum.", fem: "Cupida sum discendum.", gloss: "", why: "The accusative, which nothing here governs." },
          ],
        },
        {
          say: "Aqua ferenda est.", gloss: "The water has to be carried.",
          options: [
            { text: "Mihi ferenda est.", gloss: "I have to carry it.", ok: true,
              why: "A gerundive of obligation names the one who must act in the dative: mihi." },
            { text: "Mē ferenda est.", gloss: "", why: "The accusative. The person under the obligation is dative." },
            { text: "Mihi ferendus est.", gloss: "", why: "aqua is feminine, so the gerundive is ferenda." },
            { text: "Mihi ferendam est.", gloss: "", why: "The accusative. The gerundive agrees with aqua, the subject." },
          ],
        },
        {
          say: "Hortus colendō melior fit.", gloss: "A garden gets better by being tended.",
          options: [
            { text: "Labōrandō omnia vincuntur.", gloss: "By working, all things are conquered.", ok: true,
              why: "The ablative gerund says by what means, matching her colendō." },
            { text: "Labōrāre omnia vincuntur.", gloss: "", why: "An infinitive. The means is the ablative gerund: labōrandō." },
            { text: "Labōrandī omnia vincuntur.", gloss: "", why: "The genitive, which belongs after a noun or adjective, not here." },
            { text: "Labōrandō omnia vincunt.", gloss: "", why: "omnia is what gets conquered, so the verb must be passive." },
          ],
        },
        {
          say: "Tempus est domum redeundī.", gloss: "It is time to go home.",
          options: [
            { text: "Manendī causā vēnī, nōn abeundī.", gloss: "I came in order to stay, not to go.", ok: true,
              why: "causā always follows a genitive, and here that genitive is a gerund — twice over." },
            { text: "Manēre causā vēnī, nōn abeundī.", gloss: "", why: "An infinitive. causā takes the genitive gerund: manendī." },
            { text: "Manendō causā vēnī, nōn abeundī.", gloss: "", why: "The ablative. causā governs the genitive." },
            { text: "Manendī causā vēnī, nōn abīre.", gloss: "", why: "Both halves hang on causā, so both are genitive gerunds." },
          ],
        },
      ],
    },

    {
      id: "ad-ludos", title: "Ad lūdōs", english: "At the games", level: 3,
      other: "Fēlīcula", voice: "f2", group: "negotium",
      blurb: "Everything at the games is so something that something follows — and that is a result clause, in the subjunctive.",
      turns: [
        {
          say: "Tanta est turba ut nihil videam!", gloss: "The crowd is so big that I can see nothing!",
          options: [
            { text: "Tantus est clāmor ut nihil audiam.", gloss: "The noise is so great that I can hear nothing.", ok: true,
              why: "A result clause takes ut with the subjunctive, and tantus agrees with the masculine clāmor." },
            { text: "Tantus est clāmor ut nihil audiō.", gloss: "", why: "The indicative. A result clause is subjunctive." },
            { text: "Tanta est clāmor ut nihil audiam.", gloss: "", why: "tanta is feminine. clāmor is a masculine noun." },
            { text: "Tantus est clāmor ut nihil audiās.", gloss: "", why: "audiās is you hear. You are speaking of yourself." },
          ],
        },
        {
          say: "Nōnne gladiātōrēs vidēre potes?", gloss: "Surely you can see the gladiators?",
          options: [
            { text: "Tam longē sedeō ut eōs vix videam.", gloss: "I am sitting so far off that I can barely see them.", ok: true,
              why: "tam marks the degree, ut the result, and eōs is the object of videam." },
            { text: "Tam longē sedeō ut eōs vix videō.", gloss: "", why: "The indicative where the result needs the subjunctive." },
            { text: "Tam longē sedeō ut eī vix videam.", gloss: "", why: "The nominative. They are what you see, so accusative." },
            { text: "Tam longē sedeō ut eōs vix vidēre.", gloss: "", why: "An infinitive after ut." },
          ],
        },
        {
          say: "Hic gladiātor tam fortis est ut nēmō eum vincat.", gloss: "This gladiator is so brave nobody beats him.",
          options: [
            { text: "Adeō fortis est ut omnēs timeant.", gloss: "He is so brave that everyone is afraid.", ok: true,
              why: "adeō marks the degree like tam, and omnēs is plural, so timeant." },
            { text: "Adeō fortis est ut omnēs timent.", gloss: "", why: "The indicative. ut of result takes the subjunctive." },
            { text: "Adeō fortis est ut omnēs timeat.", gloss: "", why: "omnēs is plural, so the verb is timeant." },
            { text: "Adeō fortis est ut omnēs timēre.", gloss: "", why: "An infinitive after ut." },
          ],
        },
        {
          say: "Tam diū sedēmus ut dēfessa sim!", gloss: "We have sat so long that I am worn out!",
          options: [
            { text: "Et ego tam ēsuriō ut abīre velim.", gloss: "And I am so hungry that I want to leave.", ok: true,
              why: "Another result, so velim, and volō governs the infinitive abīre." },
            { text: "Et ego tam ēsuriō ut abīre volō.", gloss: "", why: "The indicative. The result clause is subjunctive." },
            { text: "Et ego tam ēsuriō ut abīre velīs.", gloss: "", why: "velīs is you want. She is the one worn out; the hunger is yours." },
            { text: "Et ego tam ēsuriō ut abeō velim.", gloss: "", why: "velim governs an infinitive: abīre." },
          ],
        },
        {
          say: "Eāmus igitur.", gloss: "Let us go, then.",
          options: [
            { text: "Eāmus, nē tōtum diem perdāmus.", gloss: "Let us go, so as not to waste the whole day.", ok: true,
              why: "This one is purpose rather than result, so nē and the subjunctive, with diem as the object." },
            { text: "Eāmus, nē tōtum diem perdimus.", gloss: "", why: "The indicative. nē governs the subjunctive." },
            { text: "Eāmus, ut tōtum diem nōn perdāmus.", gloss: "", why: "A negative purpose is nē, never ut nōn." },
            { text: "Eāmus, nē tōtō diē perdāmus.", gloss: "", why: "The ablative. The day is what gets wasted, so accusative." },
          ],
        },
      ],
    },

    {
      id: "domi", title: "Domī", english: "At home", level: 2,
      other: "Grātia", voice: "f3", group: "cotidiana",
      blurb: "Towns, home and the countryside keep their own old forms: no preposition, and a case all to themselves for where.",
      turns: [
        {
          say: "Ubi habitās? Rōmae an rūrī?", gloss: "Where do you live? In Rome or in the country?",
          options: [
            { text: "Rōmae habitō, sed rūs saepe eō.", gloss: "I live in Rome, but I often go to the country.", ok: true,
              why: "Rōmae is the locative, for where one is; going to the country is rūs." },
            { text: "Rōmā habitō, sed rūs saepe eō.", gloss: "", why: "Rōmā means from Rome. Living there is Rōmae." },
            { text: "Rōmae habitō, sed rūrī saepe eō.", gloss: "", why: "rūrī is in the country. Going there is rūs." },
            { text: "In Rōmā habitō, sed rūs saepe eō.", gloss: "", why: "Names of towns take no preposition." },
          ],
        },
        {
          say: "Quandō domum redībis?", gloss: "When will you come home?",
          options: [
            { text: "Domum vesperī redībō.", gloss: "I shall come home in the evening.", ok: true,
              why: "domum is home as a destination, and vesperī is when." },
            { text: "Domī vesperī redībō.", gloss: "", why: "domī is at home. Going home is domum." },
            { text: "Ad domum vesperī redībō.", gloss: "", why: "domus takes no preposition in this sense." },
            { text: "Domum vesperō redībō.", gloss: "", why: "There is no such form. The time is vesperī." },
          ],
        },
        {
          say: "Herī Capuae fuistī?", gloss: "Were you at Capua yesterday?",
          options: [
            { text: "Nōn Capuae; Brundisiī fuī.", gloss: "Not at Capua; I was at Brundisium.", ok: true,
              why: "Both are locatives: Capuae from a first-declension name, Brundisiī from a second." },
            { text: "Nōn Capuā; Brundisiī fuī.", gloss: "", why: "Capuā means from Capua. Being there is Capuae." },
            { text: "Nōn Capuae; Brundisiō fuī.", gloss: "", why: "The locative of Brundisium is Brundisiī." },
            { text: "Nōn in Capuā; Brundisiī fuī.", gloss: "", why: "No preposition with the name of a town." },
          ],
        },
        {
          say: "Crās Athēnās nāvigābis?", gloss: "Will you sail to Athens tomorrow?",
          options: [
            { text: "Ita, Athēnās nāvigābō.", gloss: "Yes, I shall sail to Athens.", ok: true,
              why: "A town one is travelling to goes in the plain accusative." },
            { text: "Ita, Athēnīs nāvigābō.", gloss: "", why: "Athēnīs means at or from Athens. Going there is Athēnās." },
            { text: "Ita, ad Athēnās nāvigābō.", gloss: "", why: "Names of towns take no preposition." },
            { text: "Ita, Athēnās nāvigābis.", gloss: "", why: "nāvigābis is you will sail. She asked you." },
          ],
        },
        {
          say: "Ubi cēnābis hodiē?", gloss: "Where will you dine today?",
          options: [
            { text: "Domī cēnābō, ut semper.", gloss: "At home, as always.", ok: true,
              why: "domī is the locative, for dining where one already is." },
            { text: "Domum cēnābō, ut semper.", gloss: "", why: "domum is motion towards. Dining happens domī." },
            { text: "In domō cēnābō, ut semper.", gloss: "", why: "domus keeps its own locative, domī, and needs no preposition." },
            { text: "Domī cēnābis, ut semper.", gloss: "", why: "cēnābis is you will dine. She is asking about you." },
          ],
        },
      ],
    },

    {
      id: "in-bibliotheca", title: "In bibliothēcā", english: "At the library", level: 4,
      other: "Hermēs", voice: "m3", group: "negotium",
      blurb: "Nothing in a library is said outright. It is all reported — and what is reported goes into the accusative with an infinitive, in whichever tense the report needs.",
      turns: [
        {
          say: "Audiō tē librōs amāre.", gloss: "I hear you love books.",
          options: [
            { text: "Vērum dīcis: putō librōs optimōs esse.", gloss: "You are right: I think books are the best thing there is.", ok: true,
              why: "What you think is reported with an accusative subject and an infinitive: librōs ... esse." },
            { text: "Vērum dīcis: putō librī optimī sunt.", gloss: "", why: "A plain statement. After putō it must become accusative and infinitive." },
            { text: "Vērum dīcis: putō librōs optimōs sunt.", gloss: "", why: "The subject went accusative but the verb stayed finite. It must be esse." },
            { text: "Vērum dīcis: putō librī optimōs esse.", gloss: "", why: "The subject of the infinitive is accusative: librōs." },
          ],
        },
        {
          say: "Scīsne hunc librum ā Cicerōne scrīptum esse?", gloss: "Do you know this book was written by Cicero?",
          options: [
            { text: "Sciō eum ā Cicerōne scrīptum esse.", gloss: "I know it was written by Cicero.", ok: true,
              why: "The perfect passive infinitive, with the participle agreeing with the accusative subject eum." },
            { text: "Sciō is ā Cicerōne scrīptum esse.", gloss: "", why: "The nominative. The subject of an infinitive is accusative." },
            { text: "Sciō eum ā Cicerōne scrīptus esse.", gloss: "", why: "The participle agrees with eum, so it is accusative: scrīptum." },
            { text: "Sciō eum ā Cicerōne scrībere.", gloss: "", why: "The active infinitive makes the book do the writing. He asked who wrote it." },
          ],
        },
        {
          say: "Crēdisne Cicerōnem optimum ōrātōrem fuisse?", gloss: "Do you believe Cicero was the greatest orator?",
          options: [
            { text: "Crēdō eum optimum fuisse.", gloss: "I believe he was.", ok: true,
              why: "He is long dead, so the report goes in the perfect infinitive: fuisse." },
            { text: "Crēdō eum optimum esse.", gloss: "", why: "The present infinitive says he is the greatest now." },
            { text: "Crēdō ille optimum fuisse.", gloss: "", why: "The nominative. An infinitive takes an accusative subject." },
            { text: "Crēdō eum optimus fuisse.", gloss: "", why: "The complement agrees with eum, so it too is accusative." },
          ],
        },
        {
          say: "Dīcunt novōs librōs crās ventūrōs esse.", gloss: "They say new books are arriving tomorrow.",
          options: [
            { text: "Spērō eōs ventūrōs esse.", gloss: "I hope they will come.", ok: true,
              why: "A hope about tomorrow needs the future infinitive, agreeing with eōs." },
            { text: "Spērō eōs venīre.", gloss: "", why: "The present infinitive. A hope about the future takes ventūrōs esse." },
            { text: "Spērō eōs ventūrī esse.", gloss: "", why: "The participle agrees with eōs, so it is accusative: ventūrōs." },
            { text: "Spērō eī ventūrōs esse.", gloss: "", why: "The nominative. The subject of the infinitive is accusative." },
          ],
        },
        {
          say: "Nūntiō bibliothēcam iam claudī.", gloss: "I announce the library is now closing.",
          options: [
            { text: "Nesciēbam eam tam mātūrē claudī.", gloss: "I did not know it closed so early.", ok: true,
              why: "The passive infinitive claudī, because the library is what gets shut." },
            { text: "Nesciēbam ea tam mātūrē claudī.", gloss: "", why: "The nominative. The subject of the infinitive is accusative." },
            { text: "Nesciēbam eam tam mātūrē clauditur.", gloss: "", why: "A finite verb. What is reported takes the infinitive." },
            { text: "Nesciēbam eam tam mātūrē claudere.", gloss: "", why: "The active infinitive makes the library shut something else." },
          ],
        },
      ],
    },

    {
      id: "in-castris", title: "In castrīs", english: "In camp", level: 4,
      other: "Gāius", voice: "m3", group: "militaris",
      blurb: "Soldiers date everything by what has already happened: the signal given, the city taken. Two words, both ablative, and the sentence moves on.",
      turns: [
        {
          say: "Signō datō, mīlitēs prōcēdunt.", gloss: "The signal given, the soldiers advance.",
          options: [
            { text: "Urbe captā, domum redībimus.", gloss: "Once the city is taken, we shall go home.", ok: true,
              why: "Both the noun and the participle stand in the ablative, loose from the rest of the sentence." },
            { text: "Urbs capta, domum redībimus.", gloss: "", why: "The nominative. An ablative absolute puts both words in the ablative." },
            { text: "Urbem captam, domum redībimus.", gloss: "", why: "The accusative, which belongs to an object, not to this construction." },
            { text: "Urbe captā, domum redībitis.", gloss: "", why: "redībitis is you will go home. He said we." },
          ],
        },
        {
          say: "Hostibus victīs, quid faciēmus?", gloss: "Once the enemy are beaten, what shall we do?",
          options: [
            { text: "Pāce factā, agrōs colēmus.", gloss: "Peace made, we shall farm.", ok: true,
              why: "pāx is feminine, so the participle is factā, and both words are ablative." },
            { text: "Pāx facta, agrōs colēmus.", gloss: "", why: "The nominative. Both words must be ablative." },
            { text: "Pāce factō, agrōs colēmus.", gloss: "", why: "factō is masculine or neuter. pāx is feminine." },
            { text: "Pācem factam, agrōs colēmus.", gloss: "", why: "The accusative. This construction takes the ablative." },
          ],
        },
        {
          say: "Caesare duce, nihil timēmus.", gloss: "With Caesar as our leader, we fear nothing.",
          options: [
            { text: "Tē comite, nihil timeō.", gloss: "With you as my companion, I fear nothing.", ok: true,
              why: "Two nouns and no participle at all — the commonest kind, and both still ablative." },
            { text: "Tū comes, nihil timeō.", gloss: "", why: "The nominative. Both words go in the ablative." },
            { text: "Tē comitem, nihil timeō.", gloss: "", why: "comitem is accusative. It must match tē in the ablative." },
            { text: "Tibi comite, nihil timeō.", gloss: "", why: "The dative. The construction is ablative throughout." },
          ],
        },
        {
          say: "Mūrīs mūnītīs, tūtī sumus.", gloss: "The walls fortified, we are safe.",
          options: [
            { text: "Portīs clausīs, dormīre possumus.", gloss: "The gates shut, we can sleep.", ok: true,
              why: "Plural this time, but the rule is the same: portīs and clausīs both ablative." },
            { text: "Portae clausae, dormīre possumus.", gloss: "", why: "The nominative plural. Both words must be ablative." },
            { text: "Portīs clausae, dormīre possumus.", gloss: "", why: "The participle must be ablative too: clausīs." },
            { text: "Portās clausās, dormīre possumus.", gloss: "", why: "The accusative. The construction is ablative." },
          ],
        },
        {
          say: "Sōle oriente, proficīscēmur.", gloss: "At sunrise we shall set out.",
          options: [
            { text: "Sōle oriente, tēcum ībō.", gloss: "At sunrise I shall go with you.", ok: true,
              why: "A present participle this time, for something going on at the same moment — and still ablative." },
            { text: "Sōl oriēns, tēcum ībō.", gloss: "", why: "The nominative. Both words belong in the ablative." },
            { text: "Sōle orientem, tēcum ībō.", gloss: "", why: "orientem is accusative. It must match sōle." },
            { text: "Sōle oriente, tēcum ībis.", gloss: "", why: "ībis is you will go. You are the one setting out with him." },
          ],
        },
      ],
    },

    {
      id: "apud-agricolam", title: "Apud agricolam", english: "At the farm", level: 4,
      other: "Rūstica", voice: "f3", group: "negotium",
      blurb: "Farming runs on ifs — if it rains, if it should rain, if it had rained — and Latin keeps those three apart by mood and tense.",
      turns: [
        {
          say: "Sī plūit, agrī bene crēscunt.", gloss: "If it rains, the fields grow well.",
          options: [
            { text: "Sī plūet, laetī erimus.", gloss: "If it rains, we shall be glad.", ok: true,
              why: "A plain condition about the future takes the indicative in both halves." },
            { text: "Sī pluat, laetī erimus.", gloss: "", why: "The subjunctive, which is for what merely might happen, not for a real forecast." },
            { text: "Sī plūet, laetī sumus.", gloss: "", why: "The present. The gladness comes with the rain, in the future." },
            { text: "Sī plūet, laetī erītis.", gloss: "", why: "erītis is you will be glad. It is her field too." },
          ],
        },
        {
          say: "Sī plūerit, trīticum serēmus.", gloss: "If it has rained, we shall sow wheat.",
          options: [
            { text: "Et sī nōn plūerit, quid faciēs?", gloss: "And if it has not rained, what will you do?", ok: true,
              why: "Her condition is a real one, so nōn with the indicative, and you ask about her." },
            { text: "Et sī nōn pluat, quid faciēs?", gloss: "", why: "The subjunctive. A real possibility takes the indicative." },
            { text: "Et nisi nōn plūerit, quid faciēs?", gloss: "", why: "nisi already means if not. Adding nōn negates it twice." },
            { text: "Et sī nōn plūerit, quid faciam?", gloss: "", why: "faciam is what shall I do. You are asking her." },
          ],
        },
        {
          say: "Sī deus pluviam mittat, grātiās agam.", gloss: "Should a god send rain, I would give thanks.",
          options: [
            { text: "Sī ego agricola essem, idem facerem.", gloss: "If I were a farmer, I would do the same.", ok: true,
              why: "You are not a farmer, so the imperfect subjunctive in both halves: a condition contrary to fact." },
            { text: "Sī ego agricola sum, idem faciō.", gloss: "", why: "The indicative states it as a fact, which it is not." },
            { text: "Sī ego agricola essem, idem faciō.", gloss: "", why: "Half subjunctive, half indicative. Both halves must agree." },
            { text: "Sī ego agricola sim, idem facerem.", gloss: "", why: "The present subjunctive is for what might yet be. This is about what is not." },
          ],
        },
        {
          say: "Nisi labōrāvissem, nihil habērem.", gloss: "Had I not worked, I would have nothing.",
          options: [
            { text: "Sī plūs labōrāvissem, dītior essem.", gloss: "If I had worked harder, I would be richer.", ok: true,
              why: "The work is past and did not happen, so pluperfect subjunctive; the wealth would be now, so imperfect." },
            { text: "Sī plūs labōrāvissem, dītior sum.", gloss: "", why: "The indicative. An unreal condition keeps the subjunctive in both halves." },
            { text: "Sī plūs labōrābam, dītior essem.", gloss: "", why: "The indicative in the if-half, where the unreal needs the pluperfect subjunctive." },
            { text: "Sī plūs labōrāvissēs, dītior essem.", gloss: "", why: "labōrāvissēs is you had worked. The regret is your own." },
          ],
        },
        {
          say: "Sī vīs, hīc cēnā nōbīscum.", gloss: "If you like, dine here with us.",
          options: [
            { text: "Sī mē vocābis, veniam.", gloss: "If you call me, I shall come.", ok: true,
              why: "Both halves future and indicative, and vocō takes the accusative: mē." },
            { text: "Sī mihi vocābis, veniam.", gloss: "", why: "The dative. vocō takes the accusative of the person called." },
            { text: "Sī mē vocābis, veniō.", gloss: "", why: "The present. The coming follows the calling, in the future." },
            { text: "Sī mē vocābis, veniēs.", gloss: "", why: "veniēs is you will come. She is doing the inviting." },
          ],
        },
      ],
    },

    {
      id: "ad-delectum", title: "Ad dēlēctum", english: "At the levy", level: 3,
      other: "Rūfīnus", voice: "m1", group: "militaris",
      blurb: "The recruiting officer sizes you up, and Latin describes a man by hanging a noun on him — but never a noun without an adjective.",
      turns: [
        {
          say: "Quālis es mīles?", gloss: "What sort of soldier are you?",
          options: [
            { text: "Sum vir magnae virtūtis.", gloss: "I am a man of great courage.", ok: true,
              why: "A noun of description goes in the genitive and must carry an adjective with it." },
            { text: "Sum vir virtūtis.", gloss: "", why: "A bare noun will not describe. It needs an adjective: magnae virtūtis." },
            { text: "Sum vir magnae virtūte.", gloss: "", why: "The adjective must be in the same case as its noun." },
            { text: "Sum vir magnam virtūtem.", gloss: "", why: "The accusative. Description takes the genitive or the ablative." },
          ],
        },
        {
          say: "Quot annōs nātus es?", gloss: "How old are you?",
          options: [
            { text: "Vīgintī annōs nātus sum.", gloss: "I am twenty years old.", ok: true,
              why: "Age is counted in the accusative, the same case Latin uses for how long anything lasts." },
            { text: "Vīgintī annīs nātus sum.", gloss: "", why: "The ablative. With nātus the years go in the accusative." },
            { text: "Vīgintī annōs nātus es.", gloss: "", why: "es is you are. He asked about you." },
            { text: "Vīgintī annōs nātus esse.", gloss: "", why: "An infinitive with nothing to depend on." },
          ],
        },
        {
          say: "Estne tibi corpus firmum?", gloss: "Is your body strong?",
          options: [
            { text: "Sum ingentī corpore.", gloss: "I am of huge build.", ok: true,
              why: "A bodily quality is as happily put in the ablative as in the genitive, adjective and all." },
            { text: "Sum ingentis corpore.", gloss: "", why: "The adjective must agree: ingentī." },
            { text: "Sum ingentī corpus.", gloss: "", why: "The nominative, which would make the body the subject." },
            { text: "Sum ingentī corporis.", gloss: "", why: "One word ablative, the other genitive. They must match." },
          ],
        },
        {
          say: "Mīlitēs summae virtūtis quaerō.", gloss: "I am looking for soldiers of the highest courage.",
          options: [
            { text: "Tālem mē praebēbō.", gloss: "I shall show myself to be such a man.", ok: true,
              why: "praebeō takes an object, here yourself, and tālem agrees with it in the accusative." },
            { text: "Tālem ego praebēbō.", gloss: "", why: "The nominative. What you show is yourself: mē." },
            { text: "Tālis mē praebēbō.", gloss: "", why: "tālem must agree with mē, so accusative." },
            { text: "Tālem mē praebēbis.", gloss: "", why: "praebēbis is you will show. The promise is yours." },
          ],
        },
        {
          say: "Accipiō tē. Nunc nōmen dā.", gloss: "I accept you. Now give your name.",
          options: [
            { text: "Grātiās. Mīles bonī animī erō.", gloss: "Thank you. I shall be a soldier of good heart.", ok: true,
              why: "Another genitive of description, with the adjective in the same case as animī." },
            { text: "Grātiās. Mīles bonō animī erō.", gloss: "", why: "bonō is ablative, animī genitive. They must match." },
            { text: "Grātiās. Mīles bonī animī eris.", gloss: "", why: "eris is you will be. You are the recruit." },
            { text: "Grātiās. Mīles bonī animī esse.", gloss: "", why: "An infinitive where a promise needs a finite verb." },
          ],
        },
      ],
    },

    {
      id: "ad-sacramentum", title: "Ad sacrāmentum", english: "Taking the oath", level: 4,
      other: "Sabīnus", voice: "m2", group: "militaris",
      blurb: "An oath turns on exactly whose commander is meant. suus points back at the subject, eius at somebody else — and getting it wrong changes who you swore to.",
      turns: [
        {
          say: "Mīles imperātōrī suō pāret.", gloss: "A soldier obeys his own commander.",
          options: [
            { text: "Ita; quisque ducem suum sequitur.", gloss: "Yes; each man follows his own leader.", ok: true,
              why: "suum points back to quisque, the subject: his own leader, not another man's." },
            { text: "Ita; quisque ducem eius sequitur.", gloss: "", why: "eius means somebody else's. Pointing back at the subject is suum." },
            { text: "Ita; quisque ducem sē sequitur.", gloss: "", why: "sē is a pronoun, not a possessive. The possessive is suus." },
            { text: "Ita; quisque ducem suum sequuntur.", gloss: "", why: "quisque is singular, so the verb is sequitur." },
          ],
        },
        {
          say: "Iūrāsne tē imperātōrem nōn dēsertūrum esse?", gloss: "Do you swear not to desert the commander?",
          options: [
            { text: "Iūrō mē eum numquam dēsertūrum esse.", gloss: "I swear I shall never desert him.", ok: true,
              why: "The one swearing is mē, and the commander is a third party, so eum." },
            { text: "Iūrō sē eum numquam dēsertūrum esse.", gloss: "", why: "sē would point back at the subject of iūrō, which is you: mē." },
            { text: "Iūrō mē sē numquam dēsertūrum esse.", gloss: "", why: "sē would make the commander desert himself. He is eum." },
            { text: "Iūrō mē eum numquam dēserere.", gloss: "", why: "An oath about the future takes the future infinitive. He asked you to swear, not to describe." },
          ],
        },
        {
          say: "Dux cōpiās suās in castra dūcit.", gloss: "The general leads his own troops into camp.",
          options: [
            { text: "Et suōs mīlitēs numquam dēserit.", gloss: "And he never deserts his own soldiers.", ok: true,
              why: "suōs still points back to the general, the subject of the sentence." },
            { text: "Et eius mīlitēs numquam dēserit.", gloss: "", why: "eius would make them another man's soldiers." },
            { text: "Et sē mīlitēs numquam dēserit.", gloss: "", why: "sē cannot modify a noun. Use the possessive suōs." },
            { text: "Et suī mīlitēs numquam dēserit.", gloss: "", why: "The soldiers are the object, so accusative: suōs." },
          ],
        },
        {
          say: "Mīlitēs dīxērunt sē parātōs esse.", gloss: "The soldiers said they were ready.",
          options: [
            { text: "Crēdō eōs parātōs esse.", gloss: "I believe they are ready.", ok: true,
              why: "In his sentence sē meant the soldiers; in yours the subject is you, so they become eōs." },
            { text: "Crēdō sē parātōs esse.", gloss: "", why: "Here sē would point back to you, the one believing." },
            { text: "Crēdō suōs parātōs esse.", gloss: "", why: "suōs is a possessive. The subject of the infinitive is eōs." },
            { text: "Crēdō eōs parātī esse.", gloss: "", why: "The complement agrees with eōs, so it too is accusative." },
          ],
        },
        {
          say: "Dux sibi victōriam poscit.", gloss: "The general claims the victory for himself.",
          options: [
            { text: "Nōs nōbīs nihil poscimus.", gloss: "We claim nothing for ourselves.", ok: true,
              why: "The reflexive of we is nōbīs. sibi would point at him." },
            { text: "Nōs sibi nihil poscimus.", gloss: "", why: "sibi points back to a third person, not to us." },
            { text: "Nōs nōs nihil poscimus.", gloss: "", why: "The person claimed for goes in the dative: nōbīs." },
            { text: "Nōs nōbīs nihil poscunt.", gloss: "", why: "poscunt is they claim. The subject is nōs." },
          ],
        },
      ],
    },

    {
      id: "in-statione", title: "In statiōne", english: "On sentry duty", level: 3,
      other: "Crispus", voice: "m3", group: "militaris",
      blurb: "A sentry forbids more than he permits. Latin has two ways to forbid — nōlī with an infinitive, or nē with the perfect subjunctive — and neither is the plain nōn.",
      turns: [
        {
          say: "Stā! Nē prōcesserīs!", gloss: "Halt! Do not come forward!",
          options: [
            { text: "Nōn prōcēdō; pācem ferō.", gloss: "I am not coming forward; I bring peace.", ok: true,
              why: "A statement of fact is denied with nōn and the indicative, whatever mood the order was in." },
            { text: "Nē prōcēdō; pācem ferō.", gloss: "", why: "nē forbids. It does not negate a statement." },
            { text: "Nōn prōcesserīs; pācem ferō.", gloss: "", why: "That is a prohibition, now aimed back at him." },
            { text: "Nōn prōcēdere; pācem ferō.", gloss: "", why: "An infinitive with nothing to govern it." },
          ],
        },
        {
          say: "Dīc signum! Nōlī tacēre!", gloss: "Give the watchword! Do not stay silent!",
          options: [
            { text: "Signum tibi statim dīcam.", gloss: "I shall give you the watchword at once.", ok: true,
              why: "A promise in answer to an order goes in the plain future indicative." },
            { text: "Signum tibi statim dīcās.", gloss: "", why: "The subjunctive. A promise takes the future indicative." },
            { text: "Signum tibi statim dīc.", gloss: "", why: "dīc is a command, and he is the one on duty." },
            { text: "Signum tibi statim dīcere.", gloss: "", why: "An infinitive cannot stand as a promise." },
          ],
        },
        {
          say: "Cavē nē arma tua cadant!", gloss: "Mind your weapons do not fall!",
          options: [
            { text: "Cavēbō nē cadant.", gloss: "I shall take care they do not fall.", ok: true,
              why: "cavē nē keeps the subjunctive, and arma is plural, so cadant." },
            { text: "Cavēbō nē cadunt.", gloss: "", why: "The indicative. nē governs the subjunctive." },
            { text: "Cavēbō ut nōn cadant.", gloss: "", why: "The negative after cavē is nē, never ut nōn." },
            { text: "Cavēbō nē cadat.", gloss: "", why: "arma is a neuter plural, so the verb is cadant." },
          ],
        },
        {
          say: "Nē hōc locō dormīverīs!", gloss: "Do not sleep at this post!",
          options: [
            { text: "Numquam dormiam in statiōne.", gloss: "I shall never sleep on watch.", ok: true,
              why: "His perfect subjunctive forbids; your answer is an ordinary promise, so the future." },
            { text: "Numquam dormīverim in statiōne.", gloss: "", why: "That perfect subjunctive belongs to the prohibition, not to a promise." },
            { text: "Numquam dormiēs in statiōne.", gloss: "", why: "dormiēs is you will sleep. He is the one warning you." },
            { text: "Numquam dormīre in statiōne.", gloss: "", why: "An infinitive with nothing to depend on." },
          ],
        },
        {
          say: "Nōlī mē relinquere ante lūcem.", gloss: "Do not leave me before daylight.",
          options: [
            { text: "Tēcum manēbō; nē timuerīs.", gloss: "I shall stay with you; have no fear.", ok: true,
              why: "A prohibition back to him, built the same way his was: nē with the perfect subjunctive." },
            { text: "Tēcum manēbō; nē timēs.", gloss: "", why: "The indicative. A prohibition takes nōlī or nē with the subjunctive." },
            { text: "Tēcum manēbō; nōn timuerīs.", gloss: "", why: "A prohibition is negated with nē, not nōn." },
            { text: "Tēcum manēbō; nē timēre.", gloss: "", why: "nē is not followed by a bare infinitive. That belongs after nōlī." },
          ],
        },
      ],
    },

    {
      id: "apud-centurionem", title: "Apud centuriōnem", english: "Before the centurion", level: 3,
      other: "Vārus", voice: "m1", group: "militaris",
      blurb: "The army talks in double datives — a help to us, a guard for the camp, a worry to me — two datives at once, one for the purpose and one for the person.",
      turns: [
        {
          say: "Cūr hūc vēnistī?", gloss: "Why have you come here?",
          options: [
            { text: "Auxiliō vōbīs vēnī.", gloss: "I have come to help you.", ok: true,
              why: "Two datives: auxiliō for what you are there for, vōbīs for whom." },
            { text: "Auxilium vōbīs vēnī.", gloss: "", why: "The purpose goes in the dative: auxiliō." },
            { text: "Auxiliō vōs vēnī.", gloss: "", why: "The people helped go in the dative too: vōbīs." },
            { text: "Auxiliī vōbīs vēnī.", gloss: "", why: "The genitive, which this idiom never uses." },
          ],
        },
        {
          say: "Eritne haec cohors praesidiō castrīs?", gloss: "Will this cohort be a guard for the camp?",
          options: [
            { text: "Erit praesidiō castrīs.", gloss: "It will guard the camp.", ok: true,
              why: "The same pair again, and cohors is singular, so erit." },
            { text: "Erit praesidium castrīs.", gloss: "", why: "The nominative. The purpose is praesidiō." },
            { text: "Erit praesidiō castra.", gloss: "", why: "What is guarded goes in the dative: castrīs." },
            { text: "Erunt praesidiō castrīs.", gloss: "", why: "cohors is singular, so the verb is erit." },
          ],
        },
        {
          say: "Hoc mihi cūrae est.", gloss: "This is a worry to me.",
          options: [
            { text: "Et mihi cūrae est.", gloss: "It is a worry to me too.", ok: true,
              why: "cūrae is the dative of purpose and mihi the person, with the thing itself as subject." },
            { text: "Et mihi cūra est.", gloss: "", why: "The nominative. The idiom wants the dative cūrae." },
            { text: "Et mē cūrae est.", gloss: "", why: "The person worried goes in the dative: mihi." },
            { text: "Et mihi cūrae sum.", gloss: "", why: "The subject is the thing, not you, so est." },
          ],
        },
        {
          say: "Haec rēs magnō ūsuī erit.", gloss: "This will be of great use.",
          options: [
            { text: "Magnō ūsuī nōbīs erit.", gloss: "It will be of great use to us.", ok: true,
              why: "ūsuī is a fourth-declension dative, easy to mistake for an ablative." },
            { text: "Magnō ūsū nōbīs erit.", gloss: "", why: "ūsū is the ablative. The dative is ūsuī." },
            { text: "Magnō ūsuī nōs erit.", gloss: "", why: "The people it serves go in the dative: nōbīs." },
            { text: "Magnō ūsuī nōbīs erunt.", gloss: "", why: "rēs is singular here, so the verb is erit." },
          ],
        },
        {
          say: "Abī nunc, et estō exemplō cēterīs.", gloss: "Go now, and be an example to the rest.",
          options: [
            { text: "Exemplō cēterīs esse cōnābor.", gloss: "I shall try to be an example to the rest.", ok: true,
              why: "Both datives survive into the infinitive, and cōnor is deponent." },
            { text: "Exemplum cēterīs esse cōnābor.", gloss: "", why: "The nominative. The purpose is exemplō." },
            { text: "Exemplō cēterōs esse cōnābor.", gloss: "", why: "The rest go in the dative: cēterīs." },
            { text: "Exemplō cēterīs esse cōnāberis.", gloss: "", why: "cōnāberis is you will try. He is sending you." },
          ],
        },
      ],
    },

    {
      id: "in-acie", title: "In aciē", english: "In the battle line", level: 4,
      other: "Postumus", voice: "m2", group: "militaris",
      blurb: "In the line nobody has time to say who is doing what. Latin drops the subject altogether and leaves the verb passive and neuter: there is fighting, there is an advance.",
      turns: [
        {
          say: "Ācriter pugnātur!", gloss: "There is fierce fighting!",
          options: [
            { text: "Ita; ūtrimque fortiter pugnātur.", gloss: "Yes; there is brave fighting on both sides.", ok: true,
              why: "An impersonal passive: no subject at all, and the verb stays third singular." },
            { text: "Ita; ūtrimque fortiter pugnantur.", gloss: "", why: "The plural. An impersonal passive has nothing to be plural for." },
            { text: "Ita; ūtrimque fortiter pugnātor.", gloss: "", why: "There is no such form." },
            { text: "Ita; ūtrimque fortiter pugnat.", gloss: "", why: "The active needs somebody to do it, and none is named." },
          ],
        },
        {
          say: "Ventum est ad mūrōs.", gloss: "The walls have been reached.",
          options: [
            { text: "Nōndum ad portās ventum est.", gloss: "The gates have not been reached yet.", ok: true,
              why: "The impersonal perfect takes the neuter participle with est, however many are marching." },
            { text: "Nōndum ad portās vēnit est.", gloss: "", why: "The participle of veniō is ventum." },
            { text: "Nōndum ad portās ventī sumus.", gloss: "", why: "That gives it a personal subject, which this construction never has." },
            { text: "Nōndum ad portās ventum sunt.", gloss: "", why: "It stays singular: est." },
          ],
        },
        {
          say: "Ītur in hostēs!", gloss: "There is an advance on the enemy!",
          options: [
            { text: "Ītur, sed lentē.", gloss: "There is, but slowly.", ok: true,
              why: "Even eō has an impersonal passive, and lentē is the adverb." },
            { text: "Euntur, sed lentē.", gloss: "", why: "There is no such form. The impersonal is ītur." },
            { text: "Eātur, sed lentē.", gloss: "", why: "The subjunctive, where he said it as a plain fact." },
            { text: "Ītur, sed lentus.", gloss: "", why: "An adjective with nothing to agree with. Use the adverb lentē." },
          ],
        },
        {
          say: "Hostibus parcendum est.", gloss: "The enemy must be spared.",
          options: [
            { text: "Victīs parcendum est.", gloss: "The beaten must be spared.", ok: true,
              why: "parcō takes the dative, so its gerundive can only be impersonal and neuter." },
            { text: "Victōs parcendum est.", gloss: "", why: "parcō takes the dative of the person spared: victīs." },
            { text: "Victīs parcenda est.", gloss: "", why: "Feminine. An impersonal gerundive is neuter: parcendum." },
            { text: "Victīs parcendī est.", gloss: "", why: "The genitive, which nothing here governs." },
          ],
        },
        {
          say: "Satis pugnātum est.", gloss: "There has been enough fighting.",
          options: [
            { text: "Vērum: nimium pugnātum est.", gloss: "True: there has been too much.", ok: true,
              why: "Neuter and singular again, with nimium as an adverb of degree." },
            { text: "Vērum: nimium pugnātus est.", gloss: "", why: "Masculine. The impersonal participle is neuter: pugnātum." },
            { text: "Vērum: nimium pugnātum sumus.", gloss: "", why: "That supplies a personal subject, which the construction refuses." },
            { text: "Vērum: nimium pugnāvimus est.", gloss: "", why: "A finite active verb propped up with est." },
          ],
        },
      ],
    },

    {
      id: "in-canabis", title: "In canabīs", english: "Outside the fort", level: 4,
      other: "Secundilla", voice: "f1", group: "militaris",
      blurb: "In the settlement by the walls everyone is afraid of something. Latin says what it fears with nē — and, strangely, says what it fears will not happen with ut.",
      turns: [
        {
          say: "Timeō nē marītus meus nōn redeat.", gloss: "I am afraid my husband will not come back.",
          options: [
            { text: "Et ego vereor nē vulnerētur.", gloss: "And I am afraid he will be wounded.", ok: true,
              why: "After a verb of fearing, nē introduces what you are afraid will happen, with the subjunctive." },
            { text: "Et ego vereor ut vulnerētur.", gloss: "", why: "After fearing, ut means afraid that something will not happen." },
            { text: "Et ego vereor nē vulnerātur.", gloss: "", why: "The indicative. nē governs the subjunctive." },
            { text: "Et ego vereor nē vulnerēris.", gloss: "", why: "vulnerēris is you are wounded. She is asking after her husband, not you." },
          ],
        },
        {
          say: "Vereor ut satis cibī habeāmus.", gloss: "I am afraid we may not have enough food.",
          options: [
            { text: "Nōlī timēre: satis habēbimus.", gloss: "Do not be afraid: we shall have enough.", ok: true,
              why: "nōlī with the infinitive is the gentler prohibition, and we includes her." },
            { text: "Nōlī timēre: satis habēbitis.", gloss: "", why: "habēbitis leaves you out of the we." },
            { text: "Nē timēre: satis habēbimus.", gloss: "", why: "nē does not take a bare infinitive. That is nōlī." },
            { text: "Nōlī timērī: satis habēbimus.", gloss: "", why: "timērī is passive, to be feared. nōlī takes the active infinitive." },
          ],
        },
        {
          say: "Metuō nē castra capiantur.", gloss: "I fear the camp may be taken.",
          options: [
            { text: "Nōn metuō nē capiantur.", gloss: "I do not fear it will be taken.", ok: true,
              why: "castra is a neuter plural, so the verb is plural even though the camp is one place." },
            { text: "Nōn metuō nē capiātur.", gloss: "", why: "castra is plural in form, so the verb is capiantur." },
            { text: "Nōn metuō ut capiantur.", gloss: "", why: "With ut this would say you fear the camp will not be taken." },
            { text: "Nōn metuō nē capiuntur.", gloss: "", why: "The indicative where nē needs the subjunctive." },
          ],
        },
        {
          say: "Timēsne nē hiems longa sit?", gloss: "Are you afraid the winter will be long?",
          options: [
            { text: "Timeō nē longior sit quam spērāmus.", gloss: "I fear it will be longer than we hope.", ok: true,
              why: "longior is feminine, agreeing with hiems, and quam carries the comparison." },
            { text: "Timeō nē longius sit quam spērāmus.", gloss: "", why: "longius is neuter. hiems is a feminine noun." },
            { text: "Timeō nē longior est quam spērāmus.", gloss: "", why: "The indicative. nē governs the subjunctive." },
            { text: "Timeō ut longior sit quam spērāmus.", gloss: "", why: "With ut you would be fearing it will not be longer." },
          ],
        },
        {
          say: "Ōrēmus deōs prō eō.", gloss: "Let us pray to the gods for him.",
          options: [
            { text: "Ōrēmus nē quid malī accidat.", gloss: "Let us pray that no harm comes.", ok: true,
              why: "After nē the indefinite is quid, and the harm itself is partitive genitive: quid malī." },
            { text: "Ōrēmus nē quis malī accidat.", gloss: "", why: "quis asks about a person. For a thing it is quid." },
            { text: "Ōrēmus nē quid malī accidit.", gloss: "", why: "The indicative where nē needs the subjunctive." },
            { text: "Ōrēmus ut quid malī accidat.", gloss: "", why: "With ut you would be praying for the harm." },
          ],
        },
      ],
    },

    {
      id: "in-valetudinario", title: "In valētūdināriō", english: "In the hospital tent", level: 4,
      other: "Faustīna", voice: "f2", group: "militaris",
      blurb: "The camp's healer asks when and why, and both come out as cum — which in the past, and in giving a reason, drags the verb into the subjunctive.",
      turns: [
        {
          say: "Cum vulnus accēpissēs, quis tē portāvit?", gloss: "When you took the wound, who carried you?",
          options: [
            { text: "Cum cecidissem, commīlitō mē portāvit.", gloss: "When I fell, a fellow soldier carried me.", ok: true,
              why: "cum telling a story in the past takes the pluperfect subjunctive, as hers did." },
            { text: "Cum cecidī, commīlitō mē portāvit.", gloss: "", why: "The indicative. Past narrative with cum takes the subjunctive." },
            { text: "Cum cecidissem, commīlitō mē portāvī.", gloss: "", why: "portāvī is I carried. He carried you." },
            { text: "Cum cecidisse, commīlitō mē portāvit.", gloss: "", why: "cum is never followed by an infinitive." },
          ],
        },
        {
          say: "Cum medicīna amāra sit, tamen prōderit.", gloss: "Though the medicine is bitter, it will do good.",
          options: [
            { text: "Cum amāra sit, tamen bibam.", gloss: "Bitter though it is, I shall drink it.", ok: true,
              why: "cum answered by tamen means although, and that cum takes the subjunctive too." },
            { text: "Cum amāra est, tamen bibam.", gloss: "", why: "The indicative. Concessive cum takes the subjunctive." },
            { text: "Cum amārum sit, tamen bibam.", gloss: "", why: "medicīna is feminine, so the adjective is amāra." },
            { text: "Cum amāra sit, tamen bibēs.", gloss: "", why: "bibēs is you will drink. It is your medicine." },
          ],
        },
        {
          say: "Cum dolor crēscat, nōlī surgere.", gloss: "Since the pain is growing, do not get up.",
          options: [
            { text: "Cum dolor minuātur, dormiam.", gloss: "Since the pain is easing, I shall sleep.", ok: true,
              why: "cum giving a reason also takes the subjunctive, and dolor is the subject of minuātur." },
            { text: "Cum dolor minuitur, dormiam.", gloss: "", why: "The indicative. Causal cum takes the subjunctive." },
            { text: "Cum dolōrem minuātur, dormiam.", gloss: "", why: "The accusative. The pain is what eases, so nominative." },
            { text: "Cum dolor minuātur, dormiēs.", gloss: "", why: "dormiēs is you will sleep. She is the one on duty." },
          ],
        },
        {
          say: "Cum hoc audīvissem, statim vēnī.", gloss: "When I heard this, I came at once.",
          options: [
            { text: "Cum tē vīdissem, melius mihi fuit.", gloss: "When I saw you, I felt better.", ok: true,
              why: "Pluperfect subjunctive for the earlier act, and melius est is impersonal: it went better for me." },
            { text: "Cum tē vīderam, melius mihi fuit.", gloss: "", why: "The indicative. Past narrative with cum takes the subjunctive." },
            { text: "Cum tē vīdissem, melius mihi fuī.", gloss: "", why: "The idiom has no personal subject, so fuit." },
            { text: "Cum tē vīdissēs, melius mihi fuit.", gloss: "", why: "vīdissēs is you had seen. You saw her." },
          ],
        },
        {
          say: "Cum convaluerīs, ad signa redībis.", gloss: "When you have recovered, you will go back to the standards.",
          options: [
            { text: "Cum valēbō, statim redībō.", gloss: "When I am well, I shall go back at once.", ok: true,
              why: "cum marking plain future time keeps the indicative. Only the past and the causal sense take the subjunctive." },
            { text: "Cum valeam, statim redībō.", gloss: "", why: "The subjunctive. Simple future time with cum takes the indicative." },
            { text: "Cum valēbō, statim redībis.", gloss: "", why: "redībis is you will return. It is your recovery." },
            { text: "Cum valēbō, statim redīre.", gloss: "", why: "An infinitive with nothing to depend on." },
          ],
        },
      ],
    },

    {
      id: "apud-lixam", title: "Apud lixam", english: "At the camp trader's", level: 3,
      other: "Marcella", voice: "f3", group: "militaris",
      blurb: "The trader lives by the pay calendar. Roman dates hang off three fixed days a month, they take no preposition, and the counting runs backwards.",
      turns: [
        {
          say: "Quandō stīpendium accipiēs?", gloss: "When will you get your pay?",
          options: [
            { text: "Kalendīs Iānuāriīs accipiam.", gloss: "On the Kalends of January.", ok: true,
              why: "A date answering when goes in the ablative, with no preposition at all." },
            { text: "Kalendās Iānuāriās accipiam.", gloss: "", why: "The accusative. When something happens is ablative." },
            { text: "In Kalendīs Iānuāriīs accipiam.", gloss: "", why: "A date takes no preposition in Latin." },
            { text: "Kalendīs Iānuāriīs accipiēs.", gloss: "", why: "accipiēs is you will get. It is your pay." },
          ],
        },
        {
          say: "Quot diēs supersunt?", gloss: "How many days are left?",
          options: [
            { text: "Trēs diēs supersunt.", gloss: "Three days are left.", ok: true,
              why: "The number agrees with diēs, and both are plural." },
            { text: "Trēs diērum supersunt.", gloss: "", why: "The genitive. trēs agrees with diēs directly." },
            { text: "Trium diēs supersunt.", gloss: "", why: "trium is genitive. The nominative plural is trēs." },
            { text: "Trēs diēs superest.", gloss: "", why: "Three days are plural, so supersunt." },
          ],
        },
        {
          say: "Ante diem tertium Īdūs Mārtiās vēnī.", gloss: "I came on the thirteenth of March.",
          options: [
            { text: "Ego ante diem quārtum Nōnās vēnī.", gloss: "I came on the fourth day before the Nones.", ok: true,
              why: "The formula never changes: ante diem, then the ordinal, then the fixed day in the accusative." },
            { text: "Ego ante diēs quārtum Nōnās vēnī.", gloss: "", why: "The phrase is fixed as ante diem, singular, however many days." },
            { text: "Ego ante diem quārtum Nōnīs vēnī.", gloss: "", why: "The ablative. Inside this formula the day is accusative." },
            { text: "Ego ante diem quārtus Nōnās vēnī.", gloss: "", why: "The ordinal agrees with diem, so quārtum." },
          ],
        },
        {
          say: "Quot mīlia passuum ad urbem sunt?", gloss: "How many miles is it to the city?",
          options: [
            { text: "Decem mīlia passuum sunt.", gloss: "It is ten miles.", ok: true,
              why: "mīlia is a neuter noun and takes a genitive of what it counts: passuum." },
            { text: "Decem mīlia passūs sunt.", gloss: "", why: "mīlia governs the genitive: passuum." },
            { text: "Decem mīlle passuum sunt.", gloss: "", why: "mīlle never changes and is only ever one thousand. The plural is mīlia." },
            { text: "Decem mīlia passuum est.", gloss: "", why: "mīlia is plural, so the verb is sunt." },
          ],
        },
        {
          say: "Herī Īdibus fuit mercātus.", gloss: "Yesterday, on the Ides, there was a market.",
          options: [
            { text: "Crās Nōnīs iterum veniam.", gloss: "Tomorrow, on the Nones, I shall come again.", ok: true,
              why: "Another bare ablative of time, matching her Īdibus." },
            { text: "Crās Nōnās iterum veniam.", gloss: "", why: "The accusative. When is the ablative." },
            { text: "Crās in Nōnīs iterum veniam.", gloss: "", why: "No preposition with a date." },
            { text: "Crās Nōnīs iterum veniēs.", gloss: "", why: "veniēs is you will come. She keeps the stall." },
          ],
        },
      ],
    },

    {
      id: "in-praetorio", title: "In praetōriō", english: "At headquarters", level: 4,
      other: "Lollia", voice: "f1", group: "militaris",
      blurb: "At headquarters people are sent to do things and described by what sort they are. Both put the relative pronoun with a subjunctive after it.",
      turns: [
        {
          say: "Mīsī nūntium quī haec dīceret.", gloss: "I sent a messenger to say this.",
          options: [
            { text: "Et ego mittam quī respondeat.", gloss: "And I shall send someone to answer.", ok: true,
              why: "A relative clause giving the purpose of sending takes the subjunctive." },
            { text: "Et ego mittam quī respondet.", gloss: "", why: "The indicative would merely describe him, not say why he was sent." },
            { text: "Et ego mittam quem respondeat.", gloss: "", why: "The messenger does the answering, so quī." },
            { text: "Et ego mittam quī respondēre.", gloss: "", why: "An infinitive after a relative pronoun." },
          ],
        },
        {
          say: "Nēmō est quī hoc nesciat.", gloss: "There is nobody who does not know this.",
          options: [
            { text: "Sunt tamen quī dubitent.", gloss: "There are some, though, who doubt it.", ok: true,
              why: "sunt quī describes a sort of person rather than naming one, so the subjunctive." },
            { text: "Sunt tamen quī dubitant.", gloss: "", why: "The indicative points at particular men. For a sort of man, the subjunctive." },
            { text: "Sunt tamen quī dubitet.", gloss: "", why: "quī is plural here, so the verb is dubitent." },
            { text: "Sunt tamen quōs dubitent.", gloss: "", why: "They are the ones doing the doubting, so quī." },
          ],
        },
        {
          say: "Quis est quem mittam?", gloss: "Who is there for me to send?",
          options: [
            { text: "Habeō quem mittās.", gloss: "I have someone for you to send.", ok: true,
              why: "A man of the sort you could send, so quem with the subjunctive, and she does the sending." },
            { text: "Habeō quem mittis.", gloss: "", why: "The indicative. Describing what sort takes the subjunctive." },
            { text: "Habeō quī mittās.", gloss: "", why: "The man is the one sent, so the object: quem." },
            { text: "Habeō quem mittam.", gloss: "", why: "mittam is I send. She asked whom she could send." },
          ],
        },
        {
          say: "Dignus est quī praemium accipiat.", gloss: "He deserves to receive a reward.",
          options: [
            { text: "Dignī sunt quī laudentur.", gloss: "They deserve to be praised.", ok: true,
              why: "dignus quī always takes the subjunctive, and here the verb is passive and plural." },
            { text: "Dignī sunt quī laudantur.", gloss: "", why: "The indicative. dignus quī governs the subjunctive." },
            { text: "Dignī sunt quī laudētur.", gloss: "", why: "dignī is plural, so the verb is laudentur." },
            { text: "Dignī sunt quōs laudentur.", gloss: "", why: "With a passive verb they are its subject, so quī." },
          ],
        },
        {
          say: "Lēgātus quaerit quī epistulam ferat.", gloss: "The legate is looking for someone to carry a letter.",
          options: [
            { text: "Mittam servum quī ferat.", gloss: "I shall send a slave to carry it.", ok: true,
              why: "Purpose again, so the subjunctive, with quī as the subject of ferat." },
            { text: "Mittam servum quī fert.", gloss: "", why: "The indicative. A relative of purpose takes the subjunctive." },
            { text: "Mittam servum quem ferat.", gloss: "", why: "The slave is the one carrying, so quī." },
            { text: "Mittam servum quī ferre.", gloss: "", why: "An infinitive after a relative pronoun." },
          ],
        },
      ],
    },

    {
      id: "ad-fanum", title: "Ad fānum", english: "At the shrine", level: 4,
      other: "Vēnusta", voice: "f2", group: "militaris",
      blurb: "Vows for a soldier's safe return, and two words found almost nowhere else: quīn after doubting, quōminus after hindering. Both bring the subjunctive.",
      turns: [
        {
          say: "Nōn dubitō quīn marītus tuus redeat.", gloss: "I do not doubt your husband will return.",
          options: [
            { text: "Nec ego dubitō quīn redeat.", gloss: "Nor do I doubt he will return.", ok: true,
              why: "After a negative of doubting Latin uses quīn with the subjunctive, never ut or quod." },
            { text: "Nec ego dubitō ut redeat.", gloss: "", why: "ut does not follow nōn dubitō. The word is quīn." },
            { text: "Nec ego dubitō quīn redit.", gloss: "", why: "The indicative. quīn governs the subjunctive." },
            { text: "Nec ego dubitō quīn redeās.", gloss: "", why: "redeās is you return. She means the husband." },
          ],
        },
        {
          say: "Quid tē impedit quōminus vōtum solvās?", gloss: "What stops you paying your vow?",
          options: [
            { text: "Nihil mē impedit quōminus solvam.", gloss: "Nothing stops me paying it.", ok: true,
              why: "quōminus after a verb of hindering, with the subjunctive, and impediō takes the accusative." },
            { text: "Nihil mihi impedit quōminus solvam.", gloss: "", why: "impediō takes the accusative of the person hindered: mē." },
            { text: "Nihil mē impedit quōminus solvō.", gloss: "", why: "The indicative. quōminus governs the subjunctive." },
            { text: "Nihil mē impedit quōminus solvās.", gloss: "", why: "solvās is you pay. You are speaking of yourself." },
          ],
        },
        {
          say: "Nōn est dubium quīn dī nōs audiant.", gloss: "There is no doubt the gods hear us.",
          options: [
            { text: "Vērum est: nōn dubium est quīn audiant.", gloss: "True: there is no doubt they hear.", ok: true,
              why: "nōn dubium est counts as a negative of doubting, so quīn again, and dī is plural." },
            { text: "Vērum est: nōn dubium est quīn audiat.", gloss: "", why: "dī is plural, so the verb is audiant." },
            { text: "Vērum est: nōn dubium est quīn audiunt.", gloss: "", why: "The indicative where quīn needs the subjunctive." },
            { text: "Vērum est: nōn dubium est ut audiant.", gloss: "", why: "ut does not follow a negative of doubt. The word is quīn." },
          ],
        },
        {
          say: "Numquam recūsāvī quōminus prō eō precārer.", gloss: "I never refused to pray for him.",
          options: [
            { text: "Nec ego recūsō quōminus precer.", gloss: "Nor do I refuse to pray.", ok: true,
              why: "precor is deponent, so its present subjunctive is precer, passive in form and active in sense." },
            { text: "Nec ego recūsō quōminus precor.", gloss: "", why: "The indicative. quōminus governs the subjunctive." },
            { text: "Nec ego recūsō quōminus precārī.", gloss: "", why: "An infinitive. The subjunctive of precor is precer." },
            { text: "Nec ego recūsō quōminus precēris.", gloss: "", why: "precēris is you pray. The vow is yours to make." },
          ],
        },
        {
          say: "Abī nunc, et spērā.", gloss: "Go now, and hope.",
          options: [
            { text: "Nōn dubitō quīn deī nōs iuvātūrī sint.", gloss: "I do not doubt the gods will help us.", ok: true,
              why: "To put a future inside quīn, Latin uses the future participle with sim: iuvātūrī sint." },
            { text: "Nōn dubitō quīn deī nōs iuvābunt.", gloss: "", why: "The future indicative. After quīn the mood must be subjunctive." },
            { text: "Nōn dubitō quīn deī nōs iuvātūrī sunt.", gloss: "", why: "sunt is indicative. The subjunctive is sint." },
            { text: "Nōn dubitō quīn deōs nōs iuvātūrī sint.", gloss: "", why: "The gods are doing the helping, so nominative: deī." },
          ],
        },
      ],
    },

    {
      id: "in-ludo-gladiatorio", title: "In lūdō gladiātōriō", english: "At the training school", level: 3,
      other: "Hilarus", voice: "m1", group: "ludi",
      blurb: "Five deponent verbs run the whole school — you use a sword, perform a duty, enjoy a rest, feed on barley, win a prize — and every one of them takes the ablative.",
      turns: [
        {
          say: "Quō tēlō ūteris?", gloss: "What weapon do you use?",
          options: [
            { text: "Gladiō brevī ūtor.", gloss: "I use a short sword.", ok: true,
              why: "ūtor takes the ablative of what is used, and is deponent: passive in form, active in sense." },
            { text: "Gladium brevem ūtor.", gloss: "", why: "The accusative. ūtor takes the ablative." },
            { text: "Gladiō brevī ūtō.", gloss: "", why: "There is no active ūtō. The form is ūtor." },
            { text: "Gladiō brevī ūteris.", gloss: "", why: "ūteris is you use. He asked which weapon is yours." },
          ],
        },
        {
          say: "Fungerisne officiō tuō?", gloss: "Do you do your duty?",
          options: [
            { text: "Officiō meō cotīdiē fungor.", gloss: "I do my duty every day.", ok: true,
              why: "fungor takes the ablative too, and its first person is fungor." },
            { text: "Officium meum cotīdiē fungor.", gloss: "", why: "The accusative. fungor takes the ablative." },
            { text: "Officiō meō cotīdiē fungō.", gloss: "", why: "A deponent has no active form." },
            { text: "Officiō meō cotīdiē fungeris.", gloss: "", why: "fungeris is you do. The duty asked about is yours." },
          ],
        },
        {
          say: "Nēmō hīc ōtiō fruitur.", gloss: "Nobody here enjoys any leisure.",
          options: [
            { text: "Nec ego quiēte fruor.", gloss: "Nor do I get any rest.", ok: true,
              why: "fruor is a third verb of the same kind: ablative, deponent." },
            { text: "Nec ego quiētem fruor.", gloss: "", why: "The accusative. fruor takes the ablative." },
            { text: "Nec ego quiēte fruō.", gloss: "", why: "There is no active form of fruor." },
            { text: "Nec ego quiēte fruitur.", gloss: "", why: "fruitur is he enjoys. You are speaking for yourself." },
          ],
        },
        {
          say: "Hodiē pāne et aquā vescēmur.", gloss: "Today we shall live on bread and water.",
          options: [
            { text: "Hordeō quoque vescimur.", gloss: "We eat barley too.", ok: true,
              why: "vescor takes the ablative, and the first person plural is vescimur." },
            { text: "Hordeum quoque vescimur.", gloss: "", why: "The accusative. vescor takes the ablative." },
            { text: "Hordeō quoque vescīmus.", gloss: "", why: "A deponent form: vescimur, not vescīmus." },
            { text: "Hordeō quoque vescitur.", gloss: "", why: "vescitur is he eats. He said we." },
          ],
        },
        {
          say: "Sī vincēs, praemiō potiēris.", gloss: "If you win, you will take the prize.",
          options: [
            { text: "Spērō mē praemiō potītūrum esse.", gloss: "I hope I shall take the prize.", ok: true,
              why: "potior is the fifth of them, and a hope about the future takes the future infinitive." },
            { text: "Spērō mē praemium potītūrum esse.", gloss: "", why: "The accusative. potior takes the ablative." },
            { text: "Spērō mē praemiō potītum esse.", gloss: "", why: "The perfect infinitive, which would put the prize in the past." },
            { text: "Spērō mē praemiō potīrī.", gloss: "", why: "The present infinitive. A hope looks forward: potītūrum esse." },
          ],
        },
      ],
    },

    {
      id: "apud-lanistam", title: "Apud lanistam", english: "Before the lanista", level: 4,
      other: "Batiātus", voice: "m2", group: "ludi",
      blurb: "Most men in a school came through a courtroom, and Latin puts the charge and the penalty alike in the genitive: condemned of theft, condemned of a capital crime.",
      turns: [
        {
          say: "Cūr in lūdō es?", gloss: "Why are you in the school?",
          options: [
            { text: "Iūdex mē fūrtī damnāvit.", gloss: "A judge condemned me for theft.", ok: true,
              why: "The charge goes in the genitive and the man charged in the accusative." },
            { text: "Iūdex mē fūrtum damnāvit.", gloss: "", why: "The accusative. The charge is genitive: fūrtī." },
            { text: "Iūdex mihi fūrtī damnāvit.", gloss: "", why: "damnō takes the accusative of the person: mē." },
            { text: "Iūdex mē fūrtī damnāvī.", gloss: "", why: "damnāvī is I condemned. The judge did it." },
          ],
        },
        {
          say: "Quis tē accūsāvit?", gloss: "Who accused you?",
          options: [
            { text: "Vīcīnus mē sacrilegiī accūsāvit.", gloss: "A neighbour accused me of sacrilege.", ok: true,
              why: "accūsō works like damnō: genitive for the charge, accusative for the man." },
            { text: "Vīcīnus mē sacrilegium accūsāvit.", gloss: "", why: "The accusative. The charge goes in the genitive." },
            { text: "Vīcīnus mē sacrilegiī accūsāvērunt.", gloss: "", why: "vīcīnus is singular, so accūsāvit." },
            { text: "Vīcīnus mē sacrilegiī accūsāvistī.", gloss: "", why: "accūsāvistī is you accused. He asked who brought the charge." },
          ],
        },
        {
          say: "Nōnne capitis damnātus es?", gloss: "Were you not condemned to death?",
          options: [
            { text: "Capitis mē damnāvērunt.", gloss: "They condemned me to death.", ok: true,
              why: "The penalty takes the genitive as well as the charge: capitis, of a capital crime." },
            { text: "Caput mē damnāvērunt.", gloss: "", why: "The accusative. The penalty goes in the genitive." },
            { text: "Capitis mihi damnāvērunt.", gloss: "", why: "damnō takes the accusative of the person condemned." },
            { text: "Capitis mē damnāvimus.", gloss: "", why: "damnāvimus is we condemned. The court did it, not you." },
          ],
        },
        {
          say: "Tē prōditiōnis nēmō arguet.", gloss: "Nobody will charge you with treason.",
          options: [
            { text: "Nēminem prōditiōnis arguam.", gloss: "I shall charge nobody with treason.", ok: true,
              why: "arguō takes the same pair, and nēminem is the accusative of nēmō." },
            { text: "Nēminem prōditiōnem arguam.", gloss: "", why: "The accusative. The charge is genitive." },
            { text: "Nēmō prōditiōnis arguam.", gloss: "", why: "The person charged goes in the accusative: nēminem." },
            { text: "Nēminem prōditiōnis arguēs.", gloss: "", why: "arguēs is you will charge. He was speaking about you." },
          ],
        },
        {
          say: "Lanista tē ēmit. Nunc meus es.", gloss: "The lanista has bought you. Now you are mine.",
          options: [
            { text: "Officiī mē nēmō accūsābit.", gloss: "Nobody will charge me with shirking my duty.", ok: true,
              why: "One last genitive of the charge, with nēmō as the singular subject." },
            { text: "Officium mē nēmō accūsābit.", gloss: "", why: "The accusative. The charge goes in the genitive." },
            { text: "Officiī mihi nēmō accūsābit.", gloss: "", why: "accūsō takes the accusative of the person." },
            { text: "Officiī mē nēmō accūsābunt.", gloss: "", why: "nēmō is singular, so accūsābit." },
          ],
        },
      ],
    },

    {
      id: "in-armamentario", title: "In armāmentāriō", english: "In the armoury", level: 4,
      other: "Crēscēns", voice: "m3", group: "ludi",
      blurb: "The armourer counts what you have not got. Lacking, needing, stripping and freeing all take the ablative of the thing you are parted from.",
      turns: [
        {
          say: "Scūtō carēs.", gloss: "You have no shield.",
          options: [
            { text: "Scūtō careō, nōn gladiō.", gloss: "I lack a shield, not a sword.", ok: true,
              why: "careō takes the ablative of what is missing." },
            { text: "Scūtum careō, nōn gladium.", gloss: "", why: "The accusative. careō takes the ablative." },
            { text: "Scūtī careō, nōn gladiī.", gloss: "", why: "The genitive. careō takes the ablative." },
            { text: "Scūtō carēs, nōn gladiō.", gloss: "", why: "carēs is you lack. He said it of you, so the answer is careō." },
          ],
        },
        {
          say: "Egēsne galeā?", gloss: "Do you need a helmet?",
          options: [
            { text: "Galeā egeō et ōcreīs.", gloss: "I need a helmet and greaves.", ok: true,
              why: "Both nouns hang on egeō, so both are ablative." },
            { text: "Galeam egeō et ōcreās.", gloss: "", why: "The accusative. egeō takes the ablative here." },
            { text: "Galeā egeō et ōcreae.", gloss: "", why: "The two must match, so ōcreīs." },
            { text: "Galeā egēs et ōcreīs.", gloss: "", why: "egēs is you need. He is asking after your kit." },
          ],
        },
        {
          say: "Tē armīs prīvābō sī fugiēs.", gloss: "I shall strip you of your arms if you run.",
          options: [
            { text: "Mē armīs numquam prīvābis.", gloss: "You will never strip me of them.", ok: true,
              why: "prīvō takes the accusative of the person and the ablative of what is taken away." },
            { text: "Mē arma numquam prīvābis.", gloss: "", why: "The accusative. What is taken goes in the ablative." },
            { text: "Mihi armīs numquam prīvābis.", gloss: "", why: "prīvō takes the accusative of the person: mē." },
            { text: "Mē armīs numquam prīvābō.", gloss: "", why: "prīvābō is I shall strip. He made the threat." },
          ],
        },
        {
          say: "Metūne līber es?", gloss: "Are you free from fear?",
          options: [
            { text: "Metū mē nēmō līberat.", gloss: "Nobody frees me from fear.", ok: true,
              why: "līberō takes the ablative of what one is freed from, and the accusative of the person." },
            { text: "Metum mē nēmō līberat.", gloss: "", why: "The accusative. What one is freed from is ablative." },
            { text: "Metū mihi nēmō līberat.", gloss: "", why: "līberō takes the accusative of the person: mē." },
            { text: "Metū mē nēmō līberant.", gloss: "", why: "nēmō is singular, so līberat." },
          ],
        },
        {
          say: "Hōc gladiō ūtēris. Cavē nē eō careās.", gloss: "You will use this sword. Mind you do not lose it.",
          options: [
            { text: "Eō numquam carēbō.", gloss: "I shall never be without it.", ok: true,
              why: "careō again, and the pronoun for the sword is ablative to match." },
            { text: "Eum numquam carēbō.", gloss: "", why: "The accusative. careō takes the ablative: eō." },
            { text: "Eius numquam carēbō.", gloss: "", why: "The genitive, which careō never takes." },
            { text: "Eō numquam carēbis.", gloss: "", why: "carēbis is you will lack. He handed it to you." },
          ],
        },
      ],
    },

    {
      id: "in-arena", title: "In arēnā", english: "In the arena", level: 4,
      other: "Flamma", voice: "m1", group: "ludi",
      blurb: "The poets describe a man by naming the part of him that matters — covered as to his head, bare as to his arms — with the part in the accusative and the adjective still agreeing with the man.",
      turns: [
        {
          say: "Vidēsne illum? Caput galeā tēctus est.", gloss: "Do you see him? His head is covered by a helmet.",
          options: [
            { text: "Et pectus lōrīcā mūnītus est.", gloss: "And his chest is guarded by a cuirass.", ok: true,
              why: "The part named goes in the accusative, while mūnītus agrees with the man it describes." },
            { text: "Et pectus lōrīcā mūnītum est.", gloss: "", why: "mūnītum agrees with the chest. It must agree with the man: mūnītus." },
            { text: "Et pectus lōrīcam mūnītus est.", gloss: "", why: "The thing he is guarded by goes in the ablative: lōrīcā." },
            { text: "Et pectus lōrīcā mūnītus es.", gloss: "", why: "es is you are. He pointed at the other man." },
          ],
        },
        {
          say: "Retiārius nūdus est.", gloss: "The net-man has no armour.",
          options: [
            { text: "Nūdus bracchia pugnat.", gloss: "He fights bare-armed.", ok: true,
              why: "nūdus stays nominative with the fighter; bracchia is the accusative of respect." },
            { text: "Nūdum bracchia pugnat.", gloss: "", why: "nūdus describes the subject, so it is nominative." },
            { text: "Nūdus bracchium pugnant.", gloss: "", why: "retiārius is singular, so pugnat." },
            { text: "Nūdus bracchia pugnās.", gloss: "", why: "pugnās is you fight. The net-man is the subject." },
          ],
        },
        {
          say: "Ego umerum vulnerātus sum.", gloss: "I am wounded in the shoulder.",
          options: [
            { text: "Et ille femur ictus est.", gloss: "And he is struck in the thigh.", ok: true,
              why: "femur is the part struck, in the accusative, and ictus agrees with ille." },
            { text: "Et ille femur icta est.", gloss: "", why: "icta is feminine. ille is masculine." },
            { text: "Et ille femur ictus es.", gloss: "", why: "ictus es is you are struck. He said it of the other man." },
            { text: "Et ille femur ictī est.", gloss: "", why: "The plural. ille is one man." },
          ],
        },
        {
          say: "Manūs vinctus est captīvus.", gloss: "The captive is bound by the hands.",
          options: [
            { text: "Et pedēs vinctus est.", gloss: "And by the feet.", ok: true,
              why: "Both parts are accusative, and vinctus keeps agreeing with captīvus." },
            { text: "Et pedēs vincta est.", gloss: "", why: "vincta is feminine. captīvus is masculine." },
            { text: "Et pedēs vinctī est.", gloss: "", why: "The plural. The captive is one man." },
            { text: "Et pedēs vinctus sunt.", gloss: "", why: "captīvus is singular, so est." },
          ],
        },
        {
          say: "Nunc animum fortis estō!", gloss: "Now be brave in heart!",
          options: [
            { text: "Animum fortis erō.", gloss: "I shall be brave in heart.", ok: true,
              why: "animum names the part, and fortis is the predicate, nominative with the subject." },
            { text: "Animum fortem erō.", gloss: "", why: "The predicate after erō is nominative: fortis." },
            { text: "Animum fortis eris.", gloss: "", why: "eris is you will be. He was telling you to be." },
            { text: "Animum fortis esse.", gloss: "", why: "An infinitive with nothing to depend on." },
          ],
        },
      ],
    },

    {
      id: "de-rude", title: "Dē rude", english: "The wooden sword", level: 4,
      other: "Vēlōx", voice: "m2", group: "ludi",
      blurb: "A veteran asking for discharge, in a form Latin keeps for exactly two jobs: after a verb of motion, to say what you came to do, and after an adjective, to say what it is wonderful or easy to do.",
      turns: [
        {
          say: "Vēnistīne spectātum?", gloss: "Have you come to watch?",
          options: [
            { text: "Nōn spectātum, sed pugnātum vēnī.", gloss: "Not to watch, but to fight.", ok: true,
              why: "After a verb of motion the purpose is the supine in -um, built on the perfect stem." },
            { text: "Nōn spectātū, sed pugnātū vēnī.", gloss: "", why: "That is the other supine, in -ū, which follows an adjective." },
            { text: "Nōn spectātum, sed pugnātum vēnistī.", gloss: "", why: "vēnistī is you came. He asked why you are here." },
            { text: "Nōn spectātum, sed pugnātum venīre.", gloss: "", why: "An infinitive with nothing to depend on." },
          ],
        },
        {
          say: "Mīrābile dictū, vīcistī!", gloss: "Wonderful to tell, you have won!",
          options: [
            { text: "Mīrābile vīsū fuit.", gloss: "It was wonderful to see.", ok: true,
              why: "After an adjective the supine ends in -ū, exactly as his dictū does." },
            { text: "Mīrābile vīsum fuit.", gloss: "", why: "vīsum is the supine of purpose, for verbs of motion." },
            { text: "Mīrābile vidēre fuit.", gloss: "", why: "An infinitive. With an adjective Latin uses the supine in -ū." },
            { text: "Mīrābilis vīsū fuit.", gloss: "", why: "The phrase is neuter: mīrābile." },
          ],
        },
        {
          say: "Facilene factū est vincere?", gloss: "Is winning easy to do?",
          options: [
            { text: "Nōn facile factū, sed necessārium.", gloss: "Not easy to do, but necessary.", ok: true,
              why: "factū is the supine in -ū again, the form that answers easy or hard or wonderful." },
            { text: "Nōn facile factum, sed necessārium.", gloss: "", why: "factum is the supine in -um, which belongs after a verb of motion." },
            { text: "Nōn facile facere, sed necessārium.", gloss: "", why: "An infinitive where the supine belongs." },
            { text: "Nōn facilem factū, sed necessārium.", gloss: "", why: "The phrase is neuter: facile." },
          ],
        },
        {
          say: "Crās cubitum ībimus sērō.", gloss: "Tomorrow we shall go to bed late.",
          options: [
            { text: "Ego cubitum statim ībō.", gloss: "I shall go to bed at once.", ok: true,
              why: "cubitum is the supine of purpose after īre, the commonest example of all." },
            { text: "Ego cubitū statim ībō.", gloss: "", why: "The supine in -ū, which follows an adjective, not a verb of motion." },
            { text: "Ego cubāre statim ībō.", gloss: "", why: "An infinitive. After īre Latin uses the supine." },
            { text: "Ego cubitum statim ībis.", gloss: "", why: "ībis is you will go. He spoke of his own bedtime." },
          ],
        },
        {
          say: "Rudem rogātum vēnī.", gloss: "I have come to ask for the wooden sword.",
          options: [
            { text: "Et ego lībertātem petītum veniam.", gloss: "And I shall come to ask for freedom.", ok: true,
              why: "The supine still takes an object of its own, here lībertātem in the accusative." },
            { text: "Et ego lībertātem petītū veniam.", gloss: "", why: "The supine of purpose is in -um: petītum." },
            { text: "Et ego lībertātem petere veniam.", gloss: "", why: "An infinitive where the supine belongs." },
            { text: "Et ego lībertāte petītum veniam.", gloss: "", why: "Freedom is what you ask for, so accusative." },
          ],
        },
      ],
    },

    {
      id: "ad-pompam", title: "Ad pompam", english: "At the procession", level: 3,
      other: "Caecilia", voice: "f1", group: "ludi",
      blurb: "Everything in the procession is as many, as great or as fine as something else, and Latin pairs each word with its own answering one: tot with quot, tālis with quālis, tantus with quantus.",
      turns: [
        {
          say: "Tot gladiātōrēs numquam vīdī!", gloss: "I have never seen so many gladiators!",
          options: [
            { text: "Tot sunt quot herī.", gloss: "There are as many as yesterday.", ok: true,
              why: "tot counts, and the word that answers it is quot. She named the number, not the size." },
            { text: "Tot sunt quam herī.", gloss: "", why: "quam answers a comparative. tot is answered by quot." },
            { text: "Tantī sunt quot herī.", gloss: "", why: "tantus measures how great; tot counts how many." },
            { text: "Tot est quot herī.", gloss: "", why: "gladiātōrēs is plural, so sunt." },
          ],
        },
        {
          say: "Tālem pompam numquam vīdī.", gloss: "I have never seen such a procession.",
          options: [
            { text: "Tālis est quālem spērābam.", gloss: "It is just the sort I was hoping for.", ok: true,
              why: "tālis is answered by quālis, and here it is the object of spērābam, so quālem." },
            { text: "Tālis est quantam spērābam.", gloss: "", why: "quantus answers tantus. tālis is answered by quālis." },
            { text: "Tālis est quālis spērābam.", gloss: "", why: "The relative is the object of spērābam, so quālem." },
            { text: "Tāle est quālem spērābam.", gloss: "", why: "pompa is feminine, so tālis." },
          ],
        },
        {
          say: "Quanta est turba!", gloss: "What a crowd!",
          options: [
            { text: "Tanta quanta numquam fuit.", gloss: "A bigger one than there has ever been.", ok: true,
              why: "quantus is answered by tantus, both feminine here to match turba." },
            { text: "Tanta quālis numquam fuit.", gloss: "", why: "quālis answers tālis. quantus pairs with tantus." },
            { text: "Tantum quantum numquam fuit.", gloss: "", why: "turba is feminine, so tanta quanta." },
            { text: "Tanta quanta numquam fuērunt.", gloss: "", why: "turba is singular, so fuit." },
          ],
        },
        {
          say: "Īdem gladiātor quī herī vīcit hodiē pugnat.", gloss: "The same gladiator who won yesterday is fighting today.",
          options: [
            { text: "Nōn īdem est quī herī vīcit.", gloss: "He is not the same one who won yesterday.", ok: true,
              why: "īdem is answered by quī, and the man did the winning, so quī is nominative." },
            { text: "Nōn īdem est quālis herī vīcit.", gloss: "", why: "quālis answers tālis. īdem is answered by quī." },
            { text: "Nōn īdem est quem herī vīcit.", gloss: "", why: "The gladiator is the one who won, so quī." },
            { text: "Nōn eundem est quī herī vīcit.", gloss: "", why: "After est the word is nominative: īdem." },
          ],
        },
        {
          say: "Tot vōta quot spectātōrēs!", gloss: "As many prayers as spectators!",
          options: [
            { text: "Et tantus clāmor quantus tonitrus.", gloss: "And a shout as loud as thunder.", ok: true,
              why: "tantus with quantus for size, both masculine to match clāmor and tonitrus." },
            { text: "Et tantus clāmor quālis tonitrus.", gloss: "", why: "quālis answers tālis. tantus pairs with quantus." },
            { text: "Et tanta clāmor quantus tonitrus.", gloss: "", why: "clāmor is masculine, so tantus." },
            { text: "Et tantus clāmor quantum tonitrus.", gloss: "", why: "quantus agrees with tonitrus, which is masculine." },
          ],
        },
      ],
    },

    {
      id: "ante-pugnam", title: "Ante pugnam", english: "Before the fight", level: 4,
      other: "Achillia", voice: "f2", group: "ludi",
      blurb: "She is not asking for information. What am I to do, where am I to go — a question with no answer expected takes the subjunctive, and so does the urging that answers it anyway.",
      turns: [
        {
          say: "Quid faciam? Timeō.", gloss: "What am I to do? I am afraid.",
          options: [
            { text: "Quid dīcam? Nesciō.", gloss: "What am I to say? I do not know.", ok: true,
              why: "A question that expects no answer takes the subjunctive, as hers did." },
            { text: "Quid dīcō? Nesciō.", gloss: "", why: "The indicative asks a plain question of fact." },
            { text: "Quid dīcās? Nesciō.", gloss: "", why: "dīcās turns the question back on her. She asked what she should do." },
            { text: "Quid dīcere? Nesciō.", gloss: "", why: "An infinitive cannot head a question." },
          ],
        },
        {
          say: "Quō fugiam? Nūsquam est effugium.", gloss: "Where am I to flee? There is no way out.",
          options: [
            { text: "Quō eāmus? Nūllum est iter.", gloss: "Where are we to go? There is no road.", ok: true,
              why: "Same construction in the plural, since you are in it together." },
            { text: "Quō īmus? Nūllum est iter.", gloss: "", why: "The indicative asks where we are actually going." },
            { text: "Quō eātis? Nūllum est iter.", gloss: "", why: "eātis asks where you all are to go, leaving yourself out." },
            { text: "Quō īre? Nūllum est iter.", gloss: "", why: "An infinitive where the question needs a finite verb." },
          ],
        },
        {
          say: "Utrum pugnem an moriar?", gloss: "Am I to fight or to die?",
          options: [
            { text: "Pugnēs! Nē dubitāverīs.", gloss: "Fight! Do not hesitate.", ok: true,
              why: "The subjunctive urging her on, with the prohibition built as nē and the perfect." },
            { text: "Pugnās! Nē dubitāverīs.", gloss: "", why: "The indicative states that she is fighting; it does not urge her to." },
            { text: "Pugnem! Nē dubitāverīs.", gloss: "", why: "pugnem says let me fight. The urging is for her." },
            { text: "Pugnāre! Nē dubitāverīs.", gloss: "", why: "An infinitive cannot urge." },
          ],
        },
        {
          say: "Quid agam sī cadō?", gloss: "What am I to do if I fall?",
          options: [
            { text: "Quid agās? Surgās et pugnēs.", gloss: "What are you to do? Get up and fight.", ok: true,
              why: "Her question repeated back to her, then two subjunctives urging her on." },
            { text: "Quid agis? Surgās et pugnēs.", gloss: "", why: "The indicative. A deliberative question takes the subjunctive." },
            { text: "Quid agās? Surgis et pugnās.", gloss: "", why: "The indicative describes rather than urges." },
            { text: "Quid agās? Surgere et pugnāre.", gloss: "", why: "Infinitives with nothing to depend on." },
          ],
        },
        {
          say: "Nōnne mē adiuvābis?", gloss: "Will you not help me?",
          options: [
            { text: "Cūr nōn adiuvem? Adiuvābō.", gloss: "Why should I not? I shall help.", ok: true,
              why: "Why should I not is deliberative, so subjunctive; the promise after it is plain future." },
            { text: "Cūr nōn adiuvō? Adiuvābō.", gloss: "", why: "The indicative asks why you are in fact not helping." },
            { text: "Cūr nōn adiuvēs? Adiuvābō.", gloss: "", why: "adiuvēs asks it of her, and she is the one needing help." },
            { text: "Cūr nōn adiuvāre? Adiuvābō.", gloss: "", why: "An infinitive cannot head a question." },
          ],
        },
      ],
    },

    {
      id: "de-missione", title: "Dē missiōne", english: "On being spared", level: 4,
      other: "Rubria", voice: "f3", group: "ludi",
      blurb: "Nothing here is asserted outright. I should like, you would say, one might deny — the subjunctive used not for doubt but for politeness, and it softens everything it touches.",
      turns: [
        {
          say: "Velim eum servāre.", gloss: "I should like to spare him.",
          options: [
            { text: "Vellem lanista cōnsentīret.", gloss: "I wish the lanista would agree.", ok: true,
              why: "vellem looks at what is not the case, and pulls the verb after it into the imperfect subjunctive." },
            { text: "Vellem lanista cōnsentit.", gloss: "", why: "The indicative. After vellem the verb is subjunctive." },
            { text: "Vellem lanista cōnsentiat.", gloss: "", why: "The present subjunctive is for what might yet be. vellem takes the imperfect." },
            { text: "Volō lanista cōnsentīret.", gloss: "", why: "volō states a wish outright and will not govern this clause." },
          ],
        },
        {
          say: "Crēdās eum iam mortuum esse.", gloss: "You would think he was already dead.",
          options: [
            { text: "Dīcās eum dormīre.", gloss: "You would say he was asleep.", ok: true,
              why: "The same polite subjunctive, with the report in the accusative and infinitive." },
            { text: "Dīcis eum dormīre.", gloss: "", why: "The indicative asserts that you do say it." },
            { text: "Dīcās eum dormit.", gloss: "", why: "A finite verb. What is reported takes the infinitive." },
            { text: "Dīcās is dormīre.", gloss: "", why: "The subject of an infinitive is accusative: eum." },
          ],
        },
        {
          say: "Dīcat aliquis eum nōn meruisse.", gloss: "Somebody might say he did not deserve it.",
          options: [
            { text: "Negem id esse vērum.", gloss: "I should deny that was true.", ok: true,
              why: "negem is the same softened first person, with its report in the infinitive." },
            { text: "Negō id esse vērum.", gloss: "", why: "The indicative denies it flatly." },
            { text: "Negem id est vērum.", gloss: "", why: "A finite verb. What is denied takes the infinitive." },
            { text: "Negem id esse vērus.", gloss: "", why: "id is neuter, so vērum." },
          ],
        },
        {
          say: "Haud facile dīxerim quis vīcerit.", gloss: "I could not easily say who won.",
          options: [
            { text: "Nec ego dīxerim quis melior sit.", gloss: "Nor could I say who is the better.", ok: true,
              why: "The perfect subjunctive does the same softening, and the indirect question needs sit." },
            { text: "Nec ego dīxī quis melior sit.", gloss: "", why: "dīxī says you actually did say it." },
            { text: "Nec ego dīxerim quis melior est.", gloss: "", why: "An indirect question takes the subjunctive." },
            { text: "Nec ego dīxerim quis melior sīs.", gloss: "", why: "sīs asks whether you are the better of the two." },
          ],
        },
        {
          say: "Mālim eum vīvere quam perīre.", gloss: "I should prefer him to live than to die.",
          options: [
            { text: "Et ego māllem eum vīvere.", gloss: "I too would rather he lived.", ok: true,
              why: "māllem is the past form of the same politeness, still governing an infinitive." },
            { text: "Et ego māllem eum vīvit.", gloss: "", why: "A finite verb. mālō governs the infinitive." },
            { text: "Et ego māllem is vīvere.", gloss: "", why: "The subject of the infinitive is accusative: eum." },
            { text: "Et ego māllēs eum vīvere.", gloss: "", why: "māllēs is you would prefer. She already said so herself." },
          ],
        },
      ],
    },

    {
      id: "apud-ludiam", title: "Apud ludiam", english: "With the gladiator's woman", level: 3,
      other: "Prīscilla", voice: "f1", group: "ludi",
      blurb: "She has watched them all and ranks them by how they fight, not by what they are — so every word she needs is an adverb, and adverbs compare in their own way.",
      turns: [
        {
          say: "Retiārius celeriter currit.", gloss: "The net-man runs fast.",
          options: [
            { text: "Secūtor celerius currit.", gloss: "The chaser runs faster.", ok: true,
              why: "currit needs an adverb, and the comparative adverb is celerius." },
            { text: "Secūtor celerior currit.", gloss: "", why: "celerior is the adjective. The verb needs the adverb celerius." },
            { text: "Secūtor celerrimē currit quam ille.", gloss: "", why: "A superlative cannot take quam. For a comparison, celerius." },
            { text: "Secūtor celerius currunt.", gloss: "", why: "secūtor is singular, so currit." },
          ],
        },
        {
          say: "Quis fortissimē pugnat?", gloss: "Who fights most bravely?",
          options: [
            { text: "Murmillō fortissimē pugnat.", gloss: "The murmillo fights most bravely.", ok: true,
              why: "The superlative adverb ends in -ē, matching the form in her question." },
            { text: "Murmillō fortissimus pugnat.", gloss: "", why: "An adjective where the verb wants an adverb." },
            { text: "Murmillō fortiter pugnat quam cēterī.", gloss: "", why: "A comparison needs the comparative: fortius." },
            { text: "Murmillō fortissimē pugnant.", gloss: "", why: "murmillō is singular, so pugnat." },
          ],
        },
        {
          say: "Bene rēte iacit.", gloss: "He throws the net well.",
          options: [
            { text: "Melius quam crēdēbam.", gloss: "Better than I expected.", ok: true,
              why: "The comparative of bene is melius, an adverb, not the adjective melior." },
            { text: "Melior quam crēdēbam.", gloss: "", why: "melior is the adjective. The adverb is melius." },
            { text: "Bonus quam crēdēbam.", gloss: "", why: "An adjective, and a positive one, where a comparison is wanted." },
            { text: "Optimē quam crēdēbam.", gloss: "", why: "A superlative cannot be followed by quam." },
          ],
        },
        {
          say: "Facile vincit.", gloss: "He wins easily.",
          options: [
            { text: "Facillimē omnium vincit.", gloss: "He wins most easily of them all.", ok: true,
              why: "facile is its own adverb, and its superlative is facillimē." },
            { text: "Facilissimē omnium vincit.", gloss: "", why: "There is no such form. The superlative is facillimē." },
            { text: "Facillimus omnium vincit.", gloss: "", why: "An adjective where the verb needs an adverb." },
            { text: "Facile omnium vincit.", gloss: "", why: "The positive. Of them all calls for the superlative." },
          ],
        },
        {
          say: "Magnopere timeō.", gloss: "I am very afraid.",
          options: [
            { text: "Ego magis timeō quam tū.", gloss: "I am more afraid than you.", ok: true,
              why: "The comparative adverb of magnopere is magis, and quam carries the comparison." },
            { text: "Ego maior timeō quam tū.", gloss: "", why: "maior is the adjective. The adverb is magis." },
            { text: "Ego maximē timeō quam tū.", gloss: "", why: "A superlative with quam. For a comparison, magis." },
            { text: "Ego magis timēs quam tū.", gloss: "", why: "timēs is you fear. She said she is afraid; you are agreeing." },
          ],
        },
      ],
    },

    {
      id: "de-sponsione", title: "Dē sponsiōne", english: "The wager", level: 3,
      other: "Pollia", voice: "f3", group: "ludi",
      blurb: "Betting is nothing but comparison, and Latin will do it two ways: quam with a matching case, or the plain ablative with no quam at all.",
      turns: [
        {
          say: "Flamma fortior est quam Vēlōx.", gloss: "Flamma is braver than Velox.",
          options: [
            { text: "Immō Vēlōx fortior est Flammā.", gloss: "On the contrary, Velox is braver than Flamma.", ok: true,
              why: "Drop quam and the thing compared goes into the ablative. She named Flamma first; now Flamma is Flammā." },
            { text: "Immō Vēlōx fortior est Flamma.", gloss: "", why: "The nominative. Without quam the comparison takes the ablative." },
            { text: "Immō Vēlōx fortior est Flammam.", gloss: "", why: "The accusative, which comparison never uses." },
            { text: "Immō Vēlōx fortius est Flammā.", gloss: "", why: "fortius is neuter. Vēlōx is a man." },
          ],
        },
        {
          say: "Nēmō est celerior retiāriō.", gloss: "Nobody is faster than the net-man.",
          options: [
            { text: "Secūtor celerior est illō.", gloss: "The chaser is faster than he is.", ok: true,
              why: "The pronoun goes into the ablative just as retiāriō did." },
            { text: "Secūtor celerior est ille.", gloss: "", why: "The nominative. The ablative of comparison is illō." },
            { text: "Secūtor celerior est illum.", gloss: "", why: "The accusative, which comparison never uses." },
            { text: "Secūtor celerius est illō.", gloss: "", why: "celerius is the adverb. After est an adjective is wanted." },
          ],
        },
        {
          say: "Hic gladiātor melior est quam ille.", gloss: "This gladiator is better than that one.",
          options: [
            { text: "Vērum: nēmō illō melior est.", gloss: "True: nobody is better than he.", ok: true,
              why: "The same comparison without quam, so illō in the ablative." },
            { text: "Vērum: nēmō ille melior est.", gloss: "", why: "The nominative. Comparison without quam takes the ablative." },
            { text: "Vērum: nēmō illō melius est.", gloss: "", why: "melius is neuter or adverbial. nēmō is masculine." },
            { text: "Vērum: nēmō illō melior sunt.", gloss: "", why: "nēmō is singular, so est." },
          ],
        },
        {
          say: "Quid tē miserius?", gloss: "What is more wretched than you?",
          options: [
            { text: "Nihil mē miserius est.", gloss: "Nothing is more wretched than I.", ok: true,
              why: "mē is the ablative here, matching her tē, and miserius agrees with nihil." },
            { text: "Nihil ego miserius est.", gloss: "", why: "The nominative. The thing compared goes in the ablative." },
            { text: "Nihil mē miserior est.", gloss: "", why: "nihil is neuter, so miserius." },
            { text: "Nihil mē miserius sum.", gloss: "", why: "nihil is the subject, so est." },
          ],
        },
        {
          say: "Spērō mē plūs quam tē lucrātūram esse.", gloss: "I hope I win more than you do.",
          options: [
            { text: "Nēmō tē fēlīcior erit.", gloss: "Nobody will be luckier than you.", ok: true,
              why: "tē in the ablative again, with fēlīcior agreeing with nēmō." },
            { text: "Nēmō tū fēlīcior erit.", gloss: "", why: "The nominative. The ablative of comparison is tē." },
            { text: "Nēmō tē fēlīcius erit.", gloss: "", why: "fēlīcius is neuter. nēmō is masculine." },
            { text: "Nēmō tē fēlīcior eris.", gloss: "", why: "eris is you will be. The subject is nēmō." },
          ],
        },
      ],
    },

    {
      id: "sub-fenestra", title: "Sub fenestrā", english: "Beneath the window", level: 3,
      other: "Glycera", voice: "f1", group: "amores",
      blurb: "The locked-out lover, standing in the rain. Latin cries out in the accusative — wretched me, cruel fortune — with no verb anywhere in sight.",
      turns: [
        {
          say: "Quis sub fenestrā stat?", gloss: "Who is standing under the window?",
          options: [
            { text: "Ō mē miserum! Ego stō.", fem: "Ō mē miseram! Ego stō.", gloss: "Unhappy me! It is I.", ok: true,
              why: "An exclamation puts the person in the accusative, with no verb at all. She asked who is there." },
            { text: "Ō ego miser! Ego stō.", fem: "Ō ego misera! Ego stō.", gloss: "", why: "The nominative. An exclamation takes the accusative." },
            { text: "Ō mihi miserō! Ego stō.", fem: "Ō mihi miserae! Ego stō.", gloss: "", why: "The dative, which exclamation never uses." },
            { text: "Ō mē miser! Ego stō.", fem: "Ō mē misera! Ego stō.", gloss: "", why: "miserum must agree with mē, so accusative.", femWhy: "miseram must agree with mē, so accusative." },
          ],
        },
        {
          say: "Nōn tē admittam.", gloss: "I shall not let you in.",
          options: [
            { text: "Ō crūdēlem fortūnam!", gloss: "Cruel fortune!", ok: true,
              why: "Both words accusative, and still no verb: this is the whole construction." },
            { text: "Ō crūdēlis fortūna!", gloss: "", why: "The nominative. Exclamation takes the accusative." },
            { text: "Ō crūdēlī fortūnā!", gloss: "", why: "The ablative, which exclamation never uses." },
            { text: "Ō crūdēlem fortūna!", gloss: "", why: "The two must match, so fortūnam." },
          ],
        },
        {
          say: "Pluit, et tū sine palliō.", gloss: "It is raining, and you have no cloak.",
          options: [
            { text: "Ō noctem longam!", gloss: "What a long night!", ok: true,
              why: "noctem and longam, both accusative, agreeing with each other." },
            { text: "Ō nox longa!", gloss: "", why: "The nominative. Exclamation takes the accusative." },
            { text: "Ō noctis longae!", gloss: "", why: "The genitive, which this construction never uses." },
            { text: "Ō noctem longa!", gloss: "", why: "longam must agree with noctem." },
          ],
        },
        {
          say: "Cūr nōn abīs?", gloss: "Why do you not go away?",
          options: [
            { text: "Ō fidem meam! Numquam abībō.", gloss: "My faithfulness! I shall never go.", ok: true,
              why: "Even a virtue is exclaimed in the accusative, with the possessive agreeing." },
            { text: "Ō fidēs mea! Numquam abībō.", gloss: "", why: "The nominative. Exclamation takes the accusative." },
            { text: "Ō fideī meae! Numquam abībō.", gloss: "", why: "The dative or genitive, neither of which belongs here." },
            { text: "Ō fidem mea! Numquam abībō.", gloss: "", why: "meam must agree with fidem." },
          ],
        },
        {
          say: "Tandem intrā.", gloss: "Come in, then.",
          options: [
            { text: "Ō mē fēlīcem!", gloss: "Happy me!", ok: true,
              why: "The same cry as the first turn, turned the other way about." },
            { text: "Ō ego fēlīx!", gloss: "", why: "The nominative. Exclamation takes the accusative." },
            { text: "Ō mē fēlīx!", gloss: "", why: "fēlīcem must agree with mē." },
            { text: "Ō mihi fēlīcī!", gloss: "", why: "The dative, which exclamation never uses." },
          ],
        },
      ],
    },

    {
      id: "primum-colloquium", title: "Prīmum colloquium", english: "First words", level: 3,
      other: "Sextus", voice: "m1", group: "amores",
      blurb: "Two ways of asking a question, and they are not interchangeable: nōnne fishes for yes, num braces for no. Choosing wrong gets you the answer you dreaded.",
      turns: [
        {
          say: "Nōnne mē amās?", gloss: "You do love me, don't you?",
          options: [
            { text: "Amō. Nōnne id scīs?", gloss: "I do. Don't you know it?", ok: true,
              why: "nōnne asks for the answer yes, which is what you want from him." },
            { text: "Amō. Num id scīs?", gloss: "", why: "num invites the answer no, so you would be asking him to deny it." },
            { text: "Amō. Nōnne id scit?", gloss: "", why: "scit is he knows. He asked you, so the question goes back to him." },
            { text: "Amō. Nōnne id scīre?", gloss: "", why: "An infinitive cannot head a question." },
          ],
        },
        {
          say: "Num tibi displiceō?", gloss: "I don't displease you, do I?",
          options: [
            { text: "Minimē! Num hoc crēdis?", gloss: "Not at all! Surely you don't believe that?", ok: true,
              why: "num again, because the answer you are angling for is no." },
            { text: "Minimē! Nōnne hoc crēdis?", gloss: "", why: "nōnne asks for yes, and you want him to say he does not believe it." },
            { text: "Minimē! Num hoc crēdās?", gloss: "", why: "The subjunctive. A plain question takes the indicative." },
            { text: "Minimē! Num hoc crēdere?", gloss: "", why: "An infinitive cannot head a question." },
          ],
        },
        {
          say: "Nōnne pulchra est Glycera?", gloss: "Glycera is beautiful, is she not?",
          options: [
            { text: "Pulchra est. Nōnne omnēs id dīcunt?", gloss: "She is. Doesn't everyone say so?", ok: true,
              why: "You expect agreement, so nōnne, and omnēs is plural." },
            { text: "Pulchra est. Num omnēs id dīcunt?", gloss: "", why: "num expects no, which is not what you mean." },
            { text: "Pulchra est. Nōnne omnēs id dīcit?", gloss: "", why: "omnēs is plural, so dīcunt." },
            { text: "Pulchra est. Nōnne omnēs id dīcās?", gloss: "", why: "dīcās asks it of you, not of everyone." },
          ],
        },
        {
          say: "Num mē fallis?", gloss: "You're not deceiving me, are you?",
          options: [
            { text: "Num mē tālem putās?", gloss: "Surely you don't think me that sort?", ok: true,
              why: "num keeps the expected answer at no, and tālem agrees with mē." },
            { text: "Nōnne mē tālem putās?", gloss: "", why: "nōnne would invite him to say yes, which you do not want." },
            { text: "Num ego tālem putās?", gloss: "", why: "The nominative. You are the object of putās." },
            { text: "Num mē tālis putās?", gloss: "", why: "tālem must agree with mē." },
          ],
        },
        {
          say: "Vīsne mēcum venīre?", gloss: "Will you come with me?",
          options: [
            { text: "Volō. Quid dubitās?", gloss: "I will. What are you waiting for?", ok: true,
              why: "A plain -ne question invites either answer, and here you turn it back with a question of fact." },
            { text: "Volō. Quid dubitō?", gloss: "", why: "dubitō asks it of yourself, and you have just said you will come." },
            { text: "Vīs. Quid dubitās?", gloss: "", why: "vīs is you want. He asked what you want." },
            { text: "Volō. Quid dubitāre?", gloss: "", why: "An infinitive cannot head a question." },
          ],
        },
      ],
    },

    {
      id: "de-confessione", title: "Dē cōnfessiōne", english: "The confession", level: 4,
      other: "Nēaera", voice: "f2", group: "amores",
      blurb: "Shame, regret, pity and weariness all belong to a small family of verbs with no subject at all: the person goes in the accusative and the cause in the genitive.",
      turns: [
        {
          say: "Pudetne tē amōris tuī?", gloss: "Are you ashamed of your love?",
          options: [
            { text: "Nōn mē pudet amōris.", gloss: "I am not ashamed of it.", ok: true,
              why: "pudet has no personal subject: the one ashamed is accusative, the cause genitive." },
            { text: "Nōn mihi pudet amōris.", gloss: "", why: "The dative. pudet takes the accusative of the person." },
            { text: "Nōn mē pudet amōrem.", gloss: "", why: "The accusative. The cause goes in the genitive." },
            { text: "Nōn pudeō amōris.", gloss: "", why: "There is no first person pudeō. The verb is impersonal." },
          ],
        },
        {
          say: "Mē paenitet verbōrum meōrum.", gloss: "I regret what I said.",
          options: [
            { text: "Et mē paenitet dictōrum.", gloss: "I regret mine too.", ok: true,
              why: "paenitet works the same way, and dictōrum is the genitive of the cause." },
            { text: "Et mihi paenitet dictōrum.", gloss: "", why: "The dative. paenitet takes the accusative of the person." },
            { text: "Et mē paenitet dicta.", gloss: "", why: "The accusative. The cause is genitive: dictōrum." },
            { text: "Et mē paeniteō dictōrum.", gloss: "", why: "There is no personal form of paenitet." },
          ],
        },
        {
          say: "Miseretne tē meī?", gloss: "Do you pity me?",
          options: [
            { text: "Mē tuī miseret valdē.", gloss: "I pity you greatly.", ok: true,
              why: "The one pitying is accusative and the one pitied genitive. She asked whether you pity her." },
            { text: "Mihi tuī miseret valdē.", gloss: "", why: "The dative. miseret takes the accusative of the person." },
            { text: "Mē tē miseret valdē.", gloss: "", why: "The accusative. The one pitied goes in the genitive." },
            { text: "Mē tuī miserent valdē.", gloss: "", why: "The verb has no plural. It is impersonal." },
          ],
        },
        {
          say: "Piget mē longae exspectātiōnis.", gloss: "The long wait wearies me.",
          options: [
            { text: "Nōn mē piget morae.", gloss: "The delay does not weary me.", ok: true,
              why: "piget is the fourth of them, built exactly like the rest." },
            { text: "Nōn mihi piget morae.", gloss: "", why: "The dative. piget takes the accusative of the person." },
            { text: "Nōn mē piget moram.", gloss: "", why: "The accusative. The cause goes in the genitive." },
            { text: "Nōn mē pigent morae.", gloss: "", why: "There is no plural of piget." },
          ],
        },
        {
          say: "Taedetne tē meī?", gloss: "Are you tired of me?",
          options: [
            { text: "Numquam mē tuī taedēbit.", gloss: "I shall never tire of you.", ok: true,
              why: "The fifth, and even in the future it stays impersonal and third singular." },
            { text: "Numquam mihi tuī taedēbit.", gloss: "", why: "The dative. taedet takes the accusative of the person." },
            { text: "Numquam mē tē taedēbit.", gloss: "", why: "The accusative. The cause goes in the genitive: tuī." },
            { text: "Numquam mē tuī taedēbunt.", gloss: "", why: "There is no plural of taedet." },
          ],
        },
      ],
    },

    {
      id: "epistula", title: "Epistula", english: "The letter", level: 4,
      other: "Gallus", voice: "m2", group: "amores",
      blurb: "Writing about what you wrote. When the main verb moves into the past, every subjunctive hanging off it has to move with it — and when it stays in the present, they stay too.",
      turns: [
        {
          say: "Scrībō ut sciās mē tē amāre.", gloss: "I am writing so that you may know I love you.",
          options: [
            { text: "Scrīpsī ut scīrēs mē vēnisse.", gloss: "I wrote so that you would know I had come.", ok: true,
              why: "A past main verb pulls the subjunctive after it into the imperfect: scrīrem, scīrēs." },
            { text: "Scrīpsī ut sciās mē vēnisse.", gloss: "", why: "The present subjunctive after a past main verb. The tenses must agree." },
            { text: "Scrībō ut scīrēs mē vēnisse.", gloss: "", why: "The reverse mismatch: a present main verb takes the present subjunctive." },
            { text: "Scrīpsī ut scīre mē vēnisse.", gloss: "", why: "An infinitive after ut." },
          ],
        },
        {
          say: "Rogō quid agās.", gloss: "I am asking what you are doing.",
          options: [
            { text: "Rogāvī quid agerēs.", gloss: "I asked what you were doing.", ok: true,
              why: "rogāvī is past, so the indirect question goes into the imperfect subjunctive." },
            { text: "Rogāvī quid agās.", gloss: "", why: "The present subjunctive behind a past main verb." },
            { text: "Rogō quid agerēs.", gloss: "", why: "The imperfect behind a present main verb." },
            { text: "Rogāvī quid agis.", gloss: "", why: "The indicative. An indirect question takes the subjunctive whatever the tense." },
          ],
        },
        {
          say: "Nesciēbam ubi essēs.", gloss: "I did not know where you were.",
          options: [
            { text: "Nunc sciō ubi sīs.", gloss: "Now I know where you are.", ok: true,
              why: "Moving the main verb into the present pulls the subjunctive into the present too." },
            { text: "Nunc sciō ubi essēs.", gloss: "", why: "The imperfect behind a present main verb." },
            { text: "Nunc sciō ubi es.", gloss: "", why: "The indicative. An indirect question takes the subjunctive." },
            { text: "Nunc sciēbam ubi sīs.", gloss: "", why: "A past main verb with a present subjunctive: the tenses disagree." },
          ],
        },
        {
          say: "Vēnī ut tē vidērem.", gloss: "I came to see you.",
          options: [
            { text: "Veniam ut tē videam.", gloss: "I shall come to see you.", ok: true,
              why: "A future main verb counts as present for this purpose, so videam." },
            { text: "Veniam ut tē vidērem.", gloss: "", why: "The imperfect. A future main verb takes the present subjunctive." },
            { text: "Vēnī ut tē videam.", gloss: "", why: "A past main verb takes the imperfect: vidērem." },
            { text: "Veniam ut tē vidēre.", gloss: "", why: "An infinitive after ut." },
          ],
        },
        {
          say: "Tam longē aberam ut litterās mittere nōn possem.", gloss: "I was so far away I could not send a letter.",
          options: [
            { text: "Tam prope sum ut tē vidēre possim.", gloss: "I am so near that I can see you.", ok: true,
              why: "He said he was too far; you are near, so the present throughout: sum, possim." },
            { text: "Tam prope sum ut tē vidēre possem.", gloss: "", why: "The imperfect behind a present main verb." },
            { text: "Tam prope eram ut tē vidēre possim.", gloss: "", why: "A past main verb with a present subjunctive." },
            { text: "Tam prope sum ut tē vidēre possum.", gloss: "", why: "The indicative. A result clause takes the subjunctive." },
          ],
        },
      ],
    },

    {
      id: "de-rivale", title: "Dē rīvāle", english: "The rival", level: 4,
      other: "Līvilla", voice: "f3", group: "amores",
      blurb: "Reckoning what somebody is worth. An indefinite value goes in the genitive — of much, of little, of nothing — while a definite price goes in the ablative.",
      turns: [
        {
          say: "Quantī mē aestimās?", gloss: "How highly do you value me?",
          options: [
            { text: "Plūrimī tē aestimō.", gloss: "I value you most highly.", ok: true,
              why: "A value that names no sum goes in the genitive, answering her quantī." },
            { text: "Plūrimō tē aestimō.", gloss: "", why: "The ablative, which is for a definite price." },
            { text: "Plūrimī tū aestimō.", gloss: "", why: "The nominative. You are valuing her, so tē." },
            { text: "Plūrimī tē aestimās.", gloss: "", why: "aestimās is you value. She asked what you think." },
          ],
        },
        {
          say: "Rīvālem meum parvī faciō.", gloss: "I think little of my rival.",
          options: [
            { text: "Ego eum nihilī faciō.", gloss: "I think nothing of him at all.", ok: true,
              why: "nihilī is the genitive of nihil, matching her parvī." },
            { text: "Ego eum nihil faciō.", gloss: "", why: "The value goes in the genitive: nihilī." },
            { text: "Ego eum nihilō faciō.", gloss: "", why: "The ablative, which is for a fixed price." },
            { text: "Ego is nihilī faciō.", gloss: "", why: "The nominative. He is the object: eum." },
          ],
        },
        {
          say: "Num tantī est ille quantī ego?", gloss: "Is he worth as much as I am?",
          options: [
            { text: "Minōris est quam tū.", gloss: "He is worth less than you.", ok: true,
              why: "Another genitive of value, with quam carrying the comparison." },
            { text: "Minus est quam tū.", gloss: "", why: "The value goes in the genitive: minōris." },
            { text: "Minōre est quam tū.", gloss: "", why: "The ablative, which is for a definite price." },
            { text: "Minōris es quam tū.", gloss: "", why: "es is you are. She asked about the rival." },
          ],
        },
        {
          say: "Amīcitiam tuam magnī habeō.", gloss: "I value your friendship highly.",
          options: [
            { text: "Et ego tuam plūris habeō.", gloss: "And I value yours more.", ok: true,
              why: "plūris is the comparative genitive of value." },
            { text: "Et ego tuam plūs habeō.", gloss: "", why: "The genitive of value is plūris." },
            { text: "Et ego tuam plūre habeō.", gloss: "", why: "There is no such form." },
            { text: "Et ego tua plūris habeō.", gloss: "", why: "Her friendship is the object, so tuam." },
          ],
        },
        {
          say: "Quantī cōnstat hic ānulus?", gloss: "What does this ring cost?",
          options: [
            { text: "Vīgintī dēnāriīs cōnstat.", gloss: "It costs twenty denarii.", ok: true,
              why: "Here the sum is named, so the ablative — the one place the genitive will not do." },
            { text: "Vīgintī dēnāriōrum cōnstat.", gloss: "", why: "The genitive is for a value with no sum named." },
            { text: "Vīgintī dēnāriōs cōnstat.", gloss: "", why: "The accusative, which price never uses." },
            { text: "Vīgintī dēnāriīs cōnstās.", gloss: "", why: "cōnstās is you cost. The ring is the subject." },
          ],
        },
      ],
    },

    {
      id: "post-rixam", title: "Post rixam", english: "After the quarrel", level: 4,
      other: "Hortēnsius", voice: "m3", group: "amores",
      blurb: "Wishing it undone. Utinam takes three tenses and they mean three different things: may it be, would that it were, would that it had been.",
      turns: [
        {
          say: "Utinam nē hoc dīxissem!", gloss: "Would that I had never said it!",
          options: [
            { text: "Utinam nē audīvissem.", gloss: "Would that I had never heard it.", ok: true,
              why: "The pluperfect subjunctive wishes a past thing undone, as his did." },
            { text: "Utinam nē audīvī.", gloss: "", why: "The indicative. utinam always takes the subjunctive." },
            { text: "Utinam nē audīrem.", gloss: "", why: "The imperfect wishes about now. The hearing is over." },
            { text: "Utinam nē audīvissēs.", gloss: "", why: "audīvissēs is you had heard. He is the one who spoke." },
          ],
        },
        {
          say: "Utinam adessēs!", gloss: "Would that you were here!",
          options: [
            { text: "Utinam tēcum essem.", gloss: "Would that I were with you.", ok: true,
              why: "The imperfect subjunctive wishes about the present moment, matching his adessēs." },
            { text: "Utinam tēcum sum.", gloss: "", why: "The indicative. utinam takes the subjunctive." },
            { text: "Utinam tēcum fuissem.", gloss: "", why: "The pluperfect looks at the past. He means now." },
            { text: "Utinam tēcum essēs.", gloss: "", why: "essēs would have you wishing you were with yourself." },
          ],
        },
        {
          say: "Utinam dī nōbīs faveant!", gloss: "May the gods favour us!",
          options: [
            { text: "Utinam pāx inter nōs sit.", gloss: "May there be peace between us.", ok: true,
              why: "The present subjunctive wishes for something still possible, as his faveant does." },
            { text: "Utinam pāx inter nōs est.", gloss: "", why: "The indicative. utinam takes the subjunctive." },
            { text: "Utinam pāx inter nōs esset.", gloss: "", why: "The imperfect would say there is none and none can be." },
            { text: "Utinam pācem inter nōs sit.", gloss: "", why: "Peace is the subject, so pāx." },
          ],
        },
        {
          say: "Vellem tē numquam offendisse.", gloss: "I wish I had never hurt you.",
          options: [
            { text: "Utinam nōs numquam rixātī essēmus.", gloss: "Would that we had never quarrelled.", ok: true,
              why: "rixor is deponent, so its pluperfect subjunctive is rixātī essēmus." },
            { text: "Utinam nōs numquam rixātī sumus.", gloss: "", why: "The indicative. utinam takes the subjunctive." },
            { text: "Utinam nōs numquam rixārēmur.", gloss: "", why: "The imperfect wishes about now. The quarrel is past." },
            { text: "Utinam nōs numquam rixātī essētis.", gloss: "", why: "essētis is you all. He said we." },
          ],
        },
        {
          say: "Ignōsce mihi.", gloss: "Forgive me.",
          options: [
            { text: "Ignōscō tibi libenter.", gloss: "I forgive you gladly.", ok: true,
              why: "ignōscō takes the dative of the person forgiven." },
            { text: "Ignōscō tē libenter.", gloss: "", why: "The accusative. ignōscō takes the dative." },
            { text: "Ignōscit tibi libenter.", gloss: "", why: "ignōscit is he forgives. He asked you to forgive him." },
            { text: "Ignōsce tibi libenter.", gloss: "", why: "That tells him to forgive himself." },
          ],
        },
      ],
    },

    {
      id: "de-memoria", title: "Dē memoriā", english: "Remembering", level: 3,
      other: "Phyllis", voice: "f2", group: "amores",
      blurb: "Remembering and forgetting take the genitive of a person, and two of the verbs are odd in shape: one has no present at all, the other is deponent.",
      turns: [
        {
          say: "Meministīne prīmī diēī?", gloss: "Do you remember the first day?",
          options: [
            { text: "Meminī eius diēī.", gloss: "I remember it.", ok: true,
              why: "meminī is perfect in form and present in sense: I remember, not I remembered." },
            { text: "Memineō eius diēī.", gloss: "", why: "There is no such form. meminī has no present tense at all." },
            { text: "Meminī eius diēī sum.", gloss: "", why: "meminī is a complete verb and needs no sum." },
            { text: "Meministī eius diēī.", gloss: "", why: "meministī is you remember. She asked whether you do." },
          ],
        },
        {
          say: "Oblīvīscerisne meī?", gloss: "Are you forgetting me?",
          options: [
            { text: "Numquam tuī oblīvīscar.", gloss: "I shall never forget you.", ok: true,
              why: "Of a person Latin forgets in the genitive, and oblīvīscor is deponent: oblīvīscar." },
            { text: "Numquam tuī oblīvīscam.", gloss: "", why: "A deponent has no active form. The future is oblīvīscar." },
            { text: "Numquam tuī oblīvīscēris.", gloss: "", why: "oblīvīscēris is you will forget. She is afraid of being forgotten." },
            { text: "Numquam tibi oblīvīscar.", gloss: "", why: "The dative. Of a person the case is genitive." },
          ],
        },
        {
          say: "Reminīscerisne verbōrum meōrum?", gloss: "Do you recall what I said?",
          options: [
            { text: "Reminīscor omnium.", gloss: "I recall all of it.", ok: true,
              why: "A third verb of the same family: deponent, and governing the genitive." },
            { text: "Reminīscō omnium.", gloss: "", why: "The verb is deponent: reminīscor." },
            { text: "Reminīscor omnibus.", gloss: "", why: "The dative, which this verb never takes." },
            { text: "Reminīsceris omnium.", gloss: "", why: "reminīsceris is you recall. She asked whether you do." },
          ],
        },
        {
          say: "Memoriā teneō tuam vōcem.", gloss: "I hold your voice in my memory.",
          options: [
            { text: "Et ego tuam memoriā teneō.", gloss: "And I hold yours.", ok: true,
              why: "The idiom holds a thing in the memory, so memoriā is ablative, and tuam agrees with vōcem." },
            { text: "Et ego tuam memoriam teneō.", gloss: "", why: "That would make the memory itself the thing held." },
            { text: "Et ego tua memoriā teneō.", gloss: "", why: "tuam goes with vōcem, understood from her line." },
            { text: "Et ego tuam memoriā tenēs.", gloss: "", why: "tenēs is you hold. She holds yours; you hold hers." },
          ],
        },
        {
          say: "Nē meī oblīvīscāris.", gloss: "Do not forget me.",
          options: [
            { text: "Tuī meminisse semper volam.", gloss: "I shall always want to remember you.", ok: true,
              why: "The infinitive of meminī is meminisse, and of a person the case is genitive." },
            { text: "Tē meminisse semper volam.", gloss: "", why: "Of a person Latin remembers in the genitive: tuī." },
            { text: "Tuī meminēre semper volam.", gloss: "", why: "The infinitive is meminisse." },
            { text: "Tuī meminisse semper volēs.", gloss: "", why: "volēs is you will want. She asked you not to forget." },
          ],
        },
      ],
    },

    {
      id: "discessus", title: "Discessus", english: "The parting", level: 4,
      other: "Aemilius", voice: "m1", group: "amores",
      blurb: "Everything is being taken away, and Latin takes it away from the dative — not from ab with the ablative, as an English ear expects.",
      turns: [
        {
          say: "Fortūna mihi tē ēripit.", gloss: "Fortune is snatching you from me.",
          options: [
            { text: "Nēmō mihi tē ēripiet.", gloss: "Nobody will snatch you from me.", ok: true,
              why: "With verbs of taking away, the person robbed goes in the dative." },
            { text: "Nēmō ā mē tē ēripiet.", gloss: "", why: "ab with the ablative. These verbs take the plain dative." },
            { text: "Nēmō mē tē ēripiet.", gloss: "", why: "The accusative. The person robbed is dative." },
            { text: "Nēmō mihi tē ēripiēs.", gloss: "", why: "ēripiēs is you will snatch. The subject is nēmō." },
          ],
        },
        {
          say: "Quis tibi gaudium abstulit?", gloss: "Who has taken your joy away?",
          options: [
            { text: "Discessus mihi gaudium abstulit.", gloss: "The parting has taken it.", ok: true,
              why: "auferō takes the same dative, with the thing taken in the accusative." },
            { text: "Discessus ā mē gaudium abstulit.", gloss: "", why: "The person is named in the dative, not with ab." },
            { text: "Discessus mihi gaudiō abstulit.", gloss: "", why: "The joy is what is taken, so accusative." },
            { text: "Discessus mihi gaudium abstulistī.", gloss: "", why: "abstulistī is you took. He asked who took your joy." },
          ],
        },
        {
          say: "Nihil tibi adimam.", gloss: "I shall take nothing from you.",
          options: [
            { text: "Nec ego tibi quicquam adimam.", gloss: "Nor shall I take anything from you.", ok: true,
              why: "adimō behaves the same way, and quicquam is the neuter of quisquam." },
            { text: "Nec ego ā tē quicquam adimam.", gloss: "", why: "The dative, not ab with the ablative." },
            { text: "Nec ego tē quicquam adimam.", gloss: "", why: "The accusative. The person is dative: tibi." },
            { text: "Nec ego tibi quicquam adimēs.", gloss: "", why: "adimēs is you will take. The promise is yours." },
          ],
        },
        {
          say: "Ānulum mihi dētrahis?", gloss: "Are you pulling the ring off me?",
          options: [
            { text: "Nōn tibi dētraham.", gloss: "I shall not take it off you.", ok: true,
              why: "dētrahō joins the same family, dative and all." },
            { text: "Nōn ā tē dētraham.", gloss: "", why: "The dative, not ab with the ablative." },
            { text: "Nōn tē dētraham.", gloss: "", why: "The accusative. The person is dative." },
            { text: "Nōn tibi dētrahēs.", gloss: "", why: "dētrahēs is you will pull off. He was asking about you." },
          ],
        },
        {
          say: "Valē. Spem mihi nōn ēripiēs.", gloss: "Goodbye. You will not take my hope from me.",
          options: [
            { text: "Spem tibi numquam adimam.", gloss: "I shall never take your hope from you.", ok: true,
              why: "The last of them, with spem as the thing taken and tibi as the one it belongs to." },
            { text: "Spem ā tē numquam adimam.", gloss: "", why: "The dative, not ab with the ablative." },
            { text: "Spem tē numquam adimam.", gloss: "", why: "The accusative. The person is dative." },
            { text: "Spē tibi numquam adimam.", gloss: "", why: "Hope is what is taken, so accusative: spem." },
          ],
        },
      ],
    },

    {
      id: "de-nuptiis", title: "Dē nūptiīs", english: "About the wedding", level: 3,
      other: "Tullia", voice: "f3", group: "amores",
      blurb: "Latin rarely says somebody has something. It says the thing is to them — the owner in the dative and the thing itself the subject of the sentence.",
      turns: [
        {
          say: "Estne tibi dōs?", gloss: "Do you have a dowry?",
          options: [
            { text: "Mihi dōs magna est.", gloss: "I have a large dowry.", ok: true,
              why: "The dowry is the subject and the owner the dative: a large dowry is to me." },
            { text: "Mē dōs magna est.", gloss: "", why: "The accusative. The owner goes in the dative." },
            { text: "Mihi dōtem magnam est.", gloss: "", why: "The thing owned is the subject, so nominative." },
            { text: "Mihi dōs magna sum.", gloss: "", why: "The subject is dōs, not you, so est." },
          ],
        },
        {
          say: "Quot frātrēs tibi sunt?", gloss: "How many brothers do you have?",
          options: [
            { text: "Duo mihi frātrēs sunt.", gloss: "I have two brothers.", ok: true,
              why: "The brothers are the subject, so nominative and plural, with mihi as the owner." },
            { text: "Duo mē frātrēs sunt.", gloss: "", why: "The accusative. The owner is dative." },
            { text: "Duōs mihi frātrēs sunt.", gloss: "", why: "The brothers are the subject, so nominative." },
            { text: "Duo mihi frātrēs est.", gloss: "", why: "Two brothers are plural, so sunt." },
          ],
        },
        {
          say: "Quod nōmen patrī tuō est?", gloss: "What is your father's name?",
          options: [
            { text: "Nōmen eī Mārcus est.", gloss: "His name is Marcus.", ok: true,
              why: "The same pattern: the name is the subject and the man it belongs to is dative." },
            { text: "Nōmen eum Mārcus est.", gloss: "", why: "The accusative. The person named goes in the dative." },
            { text: "Nōmen eī Mārcum est.", gloss: "", why: "The name stands beside nōmen, so nominative." },
            { text: "Nōmen eī Mārcus sum.", gloss: "", why: "nōmen is the subject, so est." },
          ],
        },
        {
          say: "Crās nūptiae futūrae sunt.", gloss: "Tomorrow there will be a wedding.",
          options: [
            { text: "Nōs fēlīcēs futūrī sumus.", gloss: "We are going to be happy.", ok: true,
              why: "A man and a woman together take the masculine plural, so futūrī." },
            { text: "Nōs fēlīcēs futūrae sumus.", gloss: "", why: "The feminine. A mixed pair goes masculine in Latin." },
            { text: "Nōs fēlīcēs futūrum sumus.", gloss: "", why: "The participle is plural with nōs: futūrī." },
            { text: "Nōs fēlīcēs futūrī estis.", gloss: "", why: "estis is you all will be. She said we, meaning the two of you." },
          ],
        },
        {
          say: "Quandō domum novam habēbimus?", gloss: "When shall we have a new house?",
          options: [
            { text: "Nōbīs domus iam est.", gloss: "We have one already.", ok: true,
              why: "The house is the subject and nōbīs the owners, so est, not sumus." },
            { text: "Nōs domus iam est.", gloss: "", why: "The nominative. The owner goes in the dative." },
            { text: "Nōbīs domum iam est.", gloss: "", why: "The house is the subject, so nominative." },
            { text: "Nōbīs domus iam sumus.", gloss: "", why: "The subject is domus, so est." },
          ],
        },
      ],
    },

    {
      id: "de-rumoribus", title: "Dē rūmōribus", english: "The gossip", level: 4,
      other: "Decimus", voice: "m3", group: "amores",
      blurb: "Repeating what people say. Once a clause is inside reported speech, even the verbs tucked away in its corners are dragged into the subjunctive with it.",
      turns: [
        {
          say: "Dīcunt tē mē amāre quod dīves sim.", gloss: "They say you love me because I am rich.",
          options: [
            { text: "Negō mē tē amāre quod dīves sīs.", gloss: "I deny I love you because you are rich.", ok: true,
              why: "Inside the report even the quod clause turns subjunctive, and the rich one is now you." },
            { text: "Negō mē tē amāre quod dīves es.", gloss: "", why: "The indicative. A clause inside reported speech goes subjunctive." },
            { text: "Negō mē tē amāre quod dīves sum.", gloss: "", why: "sum makes you the rich one. He said the money was his." },
            { text: "Negō ego tē amāre quod dīves sīs.", gloss: "", why: "The subject of the infinitive is accusative: mē." },
          ],
        },
        {
          say: "Nārrant tē abiisse quia īrātus essēs.", femSay: "Nārrant tē abiisse quia īrāta essēs.", gloss: "They say you left because you were angry.",
          options: [
            { text: "Negō mē abiisse quia īrātus essem.", fem: "Negō mē abiisse quia īrāta essem.", gloss: "I deny I left because I was angry.", ok: true,
              why: "The quia clause is inside the denial, so it is subjunctive, and the anger is now mine." },
            { text: "Negō mē abiisse quia īrātus eram.", fem: "Negō mē abiisse quia īrāta eram.", gloss: "", why: "The indicative. Inside the report the verb is subjunctive." },
            { text: "Negō mē abiisse quia īrātus essēs.", fem: "Negō mē abiisse quia īrāta essēs.", gloss: "", why: "essēs is you were angry. He said the rumour was about you." },
            { text: "Negō mē abīre quia īrātus essem.", fem: "Negō mē abīre quia īrāta essem.", gloss: "", why: "The going is past, so the perfect infinitive abiisse." },
          ],
        },
        {
          say: "Putant nōs nūbere velle quod parentēs iubeant.", gloss: "They think we want to marry because our parents order it.",
          options: [
            { text: "Respondeō nōs velle quod amēmus.", gloss: "I answer that we want it because we are in love.", ok: true,
              why: "quod amēmus sits inside the answer, so subjunctive, and we are the ones loving." },
            { text: "Respondeō nōs velle quod amāmus.", gloss: "", why: "The indicative inside reported speech." },
            { text: "Respondeō nōs velle quod amētis.", gloss: "", why: "amētis is you all love. He said we." },
            { text: "Respondeō nōs vellēmus quod amēmus.", gloss: "", why: "What is reported takes an infinitive: velle." },
          ],
        },
        {
          say: "Scrīpsit sē ventūram esse cum posset.", gloss: "She wrote that she would come when she could.",
          options: [
            { text: "Scrīpsī mē mānsūrum esse dum redīrēs.", gloss: "I wrote that I would wait until you came back.", ok: true,
              why: "dum redīrēs is inside the letter, so subjunctive, and in the imperfect to match scrīpsī." },
            { text: "Scrīpsī mē mānsūrum esse dum redībās.", gloss: "", why: "The indicative inside reported speech." },
            { text: "Scrīpsī mē mānsūrum esse dum redīrem.", gloss: "", why: "redīrem would have you waiting for yourself to come back." },
            { text: "Scrīpsī mē mānsūrum dum redīrēs.", gloss: "", why: "The future infinitive needs esse." },
          ],
        },
        {
          say: "Nōlī rūmōribus crēdere.", gloss: "Do not believe the gossip.",
          options: [
            { text: "Nōn crēdam rūmōribus, sed tibi.", gloss: "I shall not believe the gossip, but you.", ok: true,
              why: "crēdō takes the dative, so both the gossip and you stand in it." },
            { text: "Nōn crēdam rūmōrēs, sed tē.", gloss: "", why: "The accusative. crēdō takes the dative." },
            { text: "Nōn crēdam rūmōribus, sed tuī.", gloss: "", why: "The genitive. The dative of tū is tibi." },
            { text: "Nōn crēdās rūmōribus, sed tibi.", gloss: "", why: "crēdās tells him not to believe, and he has just said that himself." },
          ],
        },
      ],
    },

  ];

  global.TALKS = TALKS;
  global.TALK_GROUPS = GROUPS;
})(typeof window !== "undefined" ? window : globalThis);

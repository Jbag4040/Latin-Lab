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

  const TALKS = [
    {
      id: "in-via", title: "In vi\u0101", english: "On the road", level: 1,
      other: "Mārcus", voice: "m1",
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
      other: "Lūcilla", voice: "f1",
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
      other: "Quīntus", voice: "m2",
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
            { text: "Calida tibi placet.", gloss: "", why: "tibi means it pleases you \u2014 you would be answering for him." },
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
      other: "Prīma", voice: "f2",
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
      other: "Antōnia", voice: "f3",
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
            { text: "N\u014Dn habe\u014D, sed d\u0113fessus sum.", gloss: "I do not, but I am worn out.", ok: true,
              why: "Both verbs are first person, and d\u0113fessus agrees with the speaker as a nominative." },
            { text: "N\u014Dn hab\u0113s, sed d\u0113fessus sum.", gloss: "", why: "hab\u0113s is you have. Denying it about yourself is habe\u014D." },
            { text: "N\u014Dn habe\u014D, sed d\u0113fessus es.", gloss: "", why: "es is you are. The two halves must stay in the same person." },
            { text: "N\u014Dn habe\u014D, sed d\u0113fessum sum.", gloss: "", why: "An adjective after sum describes the subject, so it is nominative: d\u0113fessus." },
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
      other: "Viātor", voice: "m3",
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
            { text: "Monitus sum. Gladium fer\u014D.", gloss: "I am warned. I carry a sword.", ok: true,
              why: "monitus sum is the perfect passive, I have been warned, with the participle agreeing with you." },
            { text: "Monitus es. Gladium fer\u014D.", gloss: "", why: "es is you have been warned. He is the one doing the warning." },
            { text: "Monitus sum. Gladi\u014D fer\u014D.", gloss: "", why: "The ablative. What you carry is the object: gladium." },
            { text: "Monitus sum. Gladium fers.", gloss: "", why: "fers is you carry. Stay in the first person." },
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
  ];

  global.TALKS = TALKS;
})(typeof window !== "undefined" ? window : globalThis);

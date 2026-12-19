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
    {
      id: "in-ludo", title: "In lūdō", english: "At school", level: 2,
      other: "Orbilius", voice: "m1",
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
      other: "Faustus", voice: "m2",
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
            { text: "Ecce. Melius quam spērāverās.", gloss: "", why: "spērāverās is you had hoped. The hope was yours." },
            { text: "Ecce. Melius quam spērāvisse.", gloss: "", why: "An infinitive where the comparison needs a finite verb." },
          ],
        },
      ],
    },

    {
      id: "ad-portum", title: "Ad portum", english: "At the harbour", level: 4,
      other: "Clōdia", voice: "f1",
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
      other: "Iūlia", voice: "f2",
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
      other: "Dāvus", voice: "m3",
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
            { text: "Videō eum quem timēs.", gloss: "", why: "timēs is you fear. You are speaking about yourself." },
          ],
        },
      ],
    },

    {
      id: "in-templo", title: "In templō", english: "At the temple", level: 4,
      other: "Vibia", voice: "f3",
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
      other: "Congriō", voice: "m1",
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
      other: "Eumolpus", voice: "m2",
      blurb: "Banking is a matter of what is permitted and what must be done, and Latin says both with verbs that have no subject at all.",
      turns: [
        {
          say: "Licetne tibi pecūniam mūtuam sūmere?", gloss: "Are you allowed to take a loan?",
          options: [
            { text: "Licet mihi, sī pater permittit.", gloss: "I am allowed, if my father permits.", ok: true,
              why: "licet has no personal subject: it stands in the third singular with the person in the dative." },
            { text: "Liceō mihi, sī pater permittit.", gloss: "", why: "There is no first person of licet. It is impersonal." },
            { text: "Licet mē, sī pater permittit.", gloss: "", why: "licet takes the dative of the person: mihi." },
            { text: "Licet mihi, sī pater permittat.", gloss: "", why: "The subjunctive. You are stating a real condition, so the indicative." },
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
      other: "Syra", voice: "f1",
      blurb: "Gardening is all purpose and all means — coming to pick, getting better by being tended — which in Latin is the gerund and the gerundive.",
      turns: [
        {
          say: "Cūr in hortum vēnistī?", gloss: "Why have you come into the garden?",
          options: [
            { text: "Vēnī ad rosās carpendās.", gloss: "I came to pick roses.", ok: true,
              why: "ad with the gerundive gives the purpose, and carpendās agrees with rosās." },
            { text: "Vēnī ad rosās carpendum.", gloss: "", why: "The gerundive must agree with rosās: carpendās." },
            { text: "Vēnī ad rosae carpendae.", gloss: "", why: "ad takes the accusative." },
            { text: "Vēnī ad rosās carpere.", gloss: "", why: "ad is never followed by an infinitive." },
          ],
        },
        {
          say: "Ars pūtandī difficilis est.", gloss: "The art of pruning is difficult.",
          options: [
            { text: "Cupidus sum discendī.", gloss: "I am eager to learn.", ok: true,
              why: "cupidus takes the genitive, and the gerund supplies it: discendī." },
            { text: "Cupidus sum discere.", gloss: "", why: "An infinitive. cupidus governs the genitive gerund." },
            { text: "Cupidus sum discendō.", gloss: "", why: "The dative or ablative. cupidus wants the genitive." },
            { text: "Cupidus sum discendum.", gloss: "", why: "The accusative, which nothing here governs." },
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
      other: "Fēlīcula", voice: "f2",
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
            { text: "Et ego tam ēsuriō ut abīre velīs.", gloss: "", why: "velīs is you want. You are hungry, not her." },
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
      other: "Grātia", voice: "f3",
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
      other: "Hermēs", voice: "m3",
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
            { text: "Sciō eum ā Cicerōne scrībere.", gloss: "", why: "The active infinitive makes the book do the writing." },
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
      other: "Gāius", voice: "m3",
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
      other: "Rūstica", voice: "f3",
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

  ];

  global.TALKS = TALKS;
})(typeof window !== "undefined" ? window : globalThis);

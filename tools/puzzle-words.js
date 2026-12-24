/* The words and sayings the puzzles are made from, written by hand.
 * Themes 1-60: "Latin title|English title|word=meaning,word=meaning,…". Verbs are in the first
 * person singular, as a dictionary has them. tools/build-games.mjs checks every word against
 * Whitaker's Words and refuses to build if one is not there. */
"use strict";
const THEMES = `
In schola|In the classroom|magister=teacher,discipulus=pupil,stilus=pen for wax,tabula=writing tablet,liber=book,lectio=reading,grammatica=grammar,error=mistake,memoria=memory,ferula=cane or rod,disco=I learn,doceo=I teach,recito=I read aloud
In foro|In the forum|basilica=law court and hall,rostra=speakers' platform,mercator=merchant,taberna=shop,turba=crowd,orator=public speaker,curia=senate house,templum=temple,statua=statue,columna=column,negotium=business,rumor=gossip,clamor=shouting
Ad cenam|At dinner|triclinium=dining room,conviva=guest,mensa=table,poculum=cup,vinum=wine,panis=bread,caseus=cheese,piscis=fish,oleum=olive oil,sal=salt,coquus=cook,culina=kitchen,gustatio=first course,bibo=I drink
Domus|The house|atrium=main hall,ianua=front door,cubiculum=bedroom,hortus=garden,tectum=roof,paries=house wall,fenestra=window,limen=threshold,clavis=key,lucerna=lamp,lectus=bed or couch,impluvium=rain basin,focus=hearth
Familia|The family|pater=father,mater=mother,filius=son,filia=daughter,frater=brother,soror=sister,avus=grandfather,avia=grandmother,uxor=wife,maritus=husband,patruus=father's brother,avunculus=mother's brother,nepos=grandson,socrus=mother-in-law
Corpus|The body|caput=head,oculus=eye,auris=ear,nasus=nose,os=mouth,lingua=tongue,manus=hand,bracchium=arm,pectus=chest,venter=belly,genu=knee,digitus=finger,cervix=neck,sanguis=blood
Tempus|Time|annus=year,mensis=month,hora=hour,mane=in the morning,vesper=evening,nox=night,heri=yesterday,hodie=today,cras=tomorrow,saeculum=age or generation,aestas=summer,hiems=winter,autumnus=autumn,semper=always
Tempestas|The weather|imber=rain,nubes=cloud,ventus=wind,fulmen=thunderbolt,tonitrus=thunder,nix=snow,glacies=ice,sol=sun,procella=storm,grando=hail,nebula=mist,serenus=clear and calm,caelum=sky
Animalia|Animals|canis=dog,equus=horse,leo=lion,ursa=she-bear,lupus=wolf,vulpes=fox,aper=wild boar,cervus=stag,serpens=snake,elephantus=elephant,mus=mouse,asinus=donkey,simia=ape,taurus=bull
Aves|Birds|aquila=eagle,corvus=raven,passer=sparrow,noctua=little owl,pavo=peacock,anser=goose,columba=dove,cycnus=swan,gallina=hen,ciconia=stork,hirundo=swallow,vultur=vulture,luscinia=nightingale
Arbores|Trees|quercus=oak,laurus=laurel,olea=olive tree,pinus=pine,fagus=beech,ulmus=elm,populus=poplar,cupressus=cypress,ficus=fig tree,malus=apple tree,fraxinus=ash,platanus=plane tree,silva=wood,ramus=branch
In agris|In the fields|agricola=farmer,aratrum=plough,bos=ox,messis=harvest,seges=standing crop,frumentum=grain,vinea=vineyard,uva=grape,falx=sickle,villa=country house,pastor=shepherd,ovis=sheep,pratum=meadow,aro=I plough
In mari|At sea|navis=ship,nauta=sailor,velum=sail,remus=oar,ancora=anchor,portus=harbour,litus=shore,fluctus=wave,gubernator=helmsman,piratae=pirates,naufragium=shipwreck,insula=island,malus=mast,prora=prow
In urbe|Around the city|via=road,porta=city gate,murus=wall,pons=bridge,aquaeductus=aqueduct,insula=apartment block,theatrum=theatre,vicus=neighbourhood,civis=citizen,cloaca=sewer,arcus=arch,pistrina=bakery,Subura=Rome's red-light district
In thermis|At the baths|caldarium=hot room,tepidarium=warm room,frigidarium=cold room,palaestra=exercise yard,strigilis=skin scraper,balneator=bath attendant,sudor=sweat,natatio=swimming pool,linteum=linen towel,unguentum=ointment,aqua=water,vapor=steam,lavo=I wash
Vestis|Clothing|toga=citizen's robe,tunica=tunic,stola=married woman's dress,palla=woman's mantle,calceus=shoe,solea=sandal,cingulum=belt,fibula=brooch,anulus=ring,lana=wool,purpura=purple dye,pileus=freedman's cap,gemma=jewel
Artifices|Trades|faber=craftsman,pistor=baker,sutor=cobbler,tonsor=barber,lanius=butcher,caupo=innkeeper,medicus=doctor,fullo=launderer,pictor=painter,sculptor=carver of statues,vilicus=farm manager,textor=weaver,figulus=potter,argentarius=banker
Pecunia|Money|as=copper coin,denarius=silver coin,sestertius=quarter of a denarius,aurum=gold,argentum=silver,debitor=one who owes,fenus=interest on a loan,merces=wages,pretium=price,arca=strongbox,lucrum=profit,damnum=loss,vendo=I sell,emo=I buy
Itinera|Travel|iter=journey,viator=traveller,raeda=four-wheeled carriage,mulus=mule,hospitium=lodging,sarcina=pack,miliarium=milestone,tabernarius=shopkeeper,latro=highwayman,dux=guide,longinquus=far away,proficiscor=I set out,redeo=I return
Caelum et sidera|Sky and stars|stella=star,luna=moon,sidus=constellation,orbis=circle or globe,cometes=comet,aether=upper air,eclipsis=eclipse,oriens=east,occidens=west,septentrio=north,meridies=south or noon,polus=pole,fulgeo=I shine
Legio|The legion|miles=soldier,centurio=commander of a century,signum=standard,castra=camp,pilum=javelin,gladius=short sword,scutum=shield,galea=helmet,lorica=breastplate,vallum=rampart,cohors=tenth of a legion,eques=horseman,stipendium=soldier's pay,agmen=column on the march
Bellum|War|proelium=battle,hostis=enemy,victoria=victory,clades=disaster,obsidio=siege,captivus=prisoner,vulnus=wound,indutiae=truce,foedus=treaty,insidiae=ambush,fuga=flight,praeda=booty,pugno=I fight
Arena|The arena|gladiator=swordsman,retiarius=fighter with a net,murmillo=fighter with a fish crest,harena=sand,lanista=trainer,rudis=wooden sword of freedom,tridens=three-pronged spear,rete=net,missio=release or reprieve,bestia=wild beast,spectator=onlooker,palma=prize of victory,iugulo=I cut the throat
Circus|The chariot races|auriga=charioteer,quadriga=four-horse team,meta=turning post,carcer=starting gate,spina=central barrier,factio=racing team,habena=rein,currus=chariot,victor=winner,sponsio=wager,plaudo=I applaud,albata=the Whites,prasina=the Greens,russata=the Reds
Theatrum|The theatre|scaena=stage building,persona=mask,histrio=actor,comoedia=comedy,tragoedia=tragedy,fabula=play,chorus=chorus,mimus=farce player,cavea=seating,plausus=applause,leno=stock pimp of comedy,soccus=comic actor's slipper,cothurnus=tragic actor's boot
Res publica|The republic|consul=chief magistrate,praetor=magistrate and judge,quaestor=treasury magistrate,aedilis=magistrate for buildings and games,tribunus=protector of the plebs,censor=keeper of the citizen roll,senatus=senate,comitia=voting assembly,suffragium=vote,candidatus=office seeker,lictor=bearer of the rods,fasces=bundle of rods,ambitus=bribery at elections
Iudicium|In court|iudex=judge,reus=defendant,testis=witness,crimen=charge,poena=penalty,lex=statute,ius=law or right,accusator=prosecutor,patronus=defence advocate,sententia=verdict,exilium=banishment,vinculum=chain,damno=I condemn,absolvo=I acquit
Imperium|Empire and emperors|princeps=first citizen,imperator=commander or emperor,provincia=province,legatus=governor or envoy,tributum=tax,triumphus=victory parade,laurea=laurel crown,diadema=royal headband,tyrannus=despot,maiestas=treason,socius=ally,colonia=settlement,regno=I reign
Di deaeque|Gods and goddesses|Iuppiter=king of the gods,Iuno=queen of the gods,Minerva=goddess of wisdom,Mars=god of war,Venus=goddess of love,Apollo=god of the lyre,Diana=huntress goddess,Neptunus=god of the sea,Vulcanus=smith of the gods,Mercurius=messenger god,Ceres=goddess of grain,Bacchus=god of wine,Vesta=goddess of the hearth,Pluto=god of the dead
Sacra|Religion and ritual|sacerdos=priest,ara=altar,victima=animal for sacrifice,votum=vow,augur=reader of birds,haruspex=reader of entrails,tus=incense,pontifex=high priest,vestalis=priestess of the hearth,prex=prayer,omen=sign of the future,lustrum=purification,libatio=drink offering,nefas=sacrilege
Inferi|The underworld|umbra=ghost,manes=spirits of the dead,Styx=river of oaths,Lethe=river of forgetting,Cerberus=three-headed dog,Tartarus=pit of the damned,Elysium=home of the blessed,Charon=ferryman,Avernus=lake at the entrance,portitor=toll-taker,Furiae=avenging goddesses,sepulcrum=tomb,cinis=ashes
Mors|Death and burial|funus=funeral,rogus=pyre,urna=ash jar,lacrima=tear,luctus=mourning,epitaphium=words on a tomb,heres=heir,testamentum=will,cadaver=corpse,nenia=dirge,vidua=widow,tumulus=burial mound,sepelio=I bury,morior=I die
Medicina|Medicine|morbus=disease,febris=fever,tussis=cough,dolor=pain,venenum=poison,remedium=cure,herba=herb,sanitas=health,aeger=sick,cicatrix=scar,pestis=plague,pilula=pill,insania=madness,sano=I heal
Scelera|Crime and scandal|furtum=theft,fur=thief,sicarius=hired killer,parricida=murderer of a parent,adulterium=affair with a spouse,calumnia=false accusation,falsum=forgery,infamia=public disgrace,scelus=crime,coniuratio=conspiracy,venefica=poisoner,raptor=plunderer,carnifex=executioner,crux=cross
Amor|Love|amator=lover,puella=the beloved in elegy,osculum=kiss,cupido=desire,fax=torch of passion,paelex=rival mistress,basium=Catullan kiss,suspirium=sigh,amplexus=embrace,deliciae=darling,rivalis=competitor in love,ardor=burning passion,uror=I burn,osculor=I kiss
Nuptiae|Marriage|sponsa=bride-to-be,sponsus=bridegroom-to-be,dos=dowry,matrona=married woman,flammeum=bridal veil,pronuba=matron of honour,hymenaeus=wedding song,coniunx=spouse,divortium=separation,thalamus=bridal chamber,virgo=unmarried woman,concordia=harmony,nubo=I take a husband
Lupanar|The brothel|meretrix=courtesan,leno=pimp,lena=madam,cella=small room,scortum=prostitute,lucerna=lamp,titulus=price notice,quaestus=earnings,libido=lust,nudus=naked,lectulus=little bed,merces=fee,stuprum=illicit sex,moechus=adulterer
Convicia|Insults|stultus=fool,scurra=buffoon,furcifer=gallows-bird,verbero=one who deserves a flogging,nebulo=good-for-nothing,asinus=ass,caudex=blockhead,cinaedus=pansy,balatro=babbling clown,ganeo=glutton and rake,mendax=liar,putidus=stinking,ineptus=tactless,cacator=one who fouls the street
Vitia|Vices|avaritia=greed,superbia=pride,luxuria=extravagance,invidia=envy,ira=anger,ignavia=laziness,crudelitas=cruelty,perfidia=treachery,gula=gluttony,ebrietas=drunkenness,vanitas=emptiness,audacia=recklessness,temeritas=rashness,livor=spite
Virtutes|Virtues|virtus=courage or excellence,pietas=dutifulness,fides=good faith,gravitas=seriousness,constantia=steadiness,clementia=mercy,iustitia=fairness,prudentia=good sense,fortitudo=bravery,temperantia=self-control,dignitas=standing,industria=hard work,humanitas=culture and kindness,pudor=sense of shame
Animus|The emotions|gaudium=joy,metus=fear,spes=hope,odium=hatred,tristitia=sadness,desiderium=longing for what is gone,dolor=grief,furor=frenzy,laetitia=gladness,cura=anxiety,taedium=weariness,pavor=panic,gemo=I groan,rideo=I laugh
Stoici|The Stoics|sapiens=wise man,natura=nature,ratio=reason,fatum=fate,fortuna=chance,adfectus=emotion,tranquillitas=peace of mind,providentia=foresight,officium=duty,honestum=moral good,beatus=happy,patientia=endurance,meditor=I reflect,contemno=I think nothing of
Epicurus|The Epicureans|voluptas=pleasure,atomus=indivisible particle,inane=empty space,hortus=the philosopher's garden,amicitia=friendship,otium=leisure,religio=superstition,anima=breath of life,finis=limit or goal,securus=free from care,mortalis=bound to die,simulacrum=image given off by things,sensus=sensation
Rhetorica|Rhetoric|inventio=finding what to say,dispositio=arrangement,elocutio=style,actio=delivery,exordium=opening,narratio=statement of the facts,peroratio=closing appeal,figura=figure of speech,sententia=epigram,argumentum=proof,facundia=eloquence,periodus=rounded sentence,suadeo=I urge
Poetae|Poetry|carmen=song or poem,versus=line of verse,metrum=measure,elegia=love lament in couplets,satura=satire,lyra=lyre,vates=inspired poet,Musa=one of nine sisters,epigramma=short witty poem,hexameter=line of six feet,caesura=pause within the line,libellus=little book,cano=I sing,numerus=rhythm
Libri|Books and letters|charta=sheet of papyrus,volumen=roll,epistula=letter,cera=wax,atramentum=ink,calamus=reed pen,bibliotheca=library,scriba=clerk,titulus=label or title,pagina=column of writing,signaculum=seal,tabellarius=courier,codex=bound book,lego=I read
Servi|Slavery|servus=male slave,ancilla=maid,dominus=master,domina=mistress of the house,libertus=freedman,verna=slave born in the house,compes=shackle,flagellum=whip,manumissio=freeing,peculium=slave's savings,ergastulum=slave prison,fugitivus=runaway,vapulo=I am beaten,servio=I am a slave
Magia|Magic|saga=wise woman or witch,venefica=sorceress,carmen=spell,philtrum=love potion,defixio=curse tablet,lemur=restless ghost,strix=screech owl that drinks blood,amuletum=charm,caldaria=cauldron,cantatrix=enchantress,somnium=dream,monstrum=unnatural thing,muto=I transform
Metamorphoses|Changes in Ovid|forma=shape,laurus=what Daphne became,aranea=what Arachne became,flos=what Narcissus became,saxum=what Niobe became,cervus=what Actaeon became,ursa=what Callisto became,iuvenca=what Io became,vacca=cow,cycnus=swan,imago=reflection,pluma=feather,nympha=woodland goddess,verto=I turn
Aeneis|The Aeneid|Aeneas=hero from Troy,Dido=queen of Carthage,Anchises=hero's father,Turnus=Rutulian prince,Lavinia=Latin bride,Troia=burning city,Carthago=Juno's favourite city,Latium=promised land,Sibylla=prophetess at Cumae,equus=wooden gift,penates=household gods,Acestes=Sicilian host,arma=first word of the poem
Caesar in Gallia|Caesar in Gaul|Gallia=divided into three parts,Belgae=bravest of them all,Helvetii=tribe on the move,Germani=people across the Rhine,Rhenus=river bridged in ten days,oppidum=fortified town,obses=hostage,druides=priests and judges,essedum=British war chariot,Britanni=people painted with woad,hiberna=winter quarters,vadum=ford,commeatus=supplies
Cicero|Cicero's world|Tullia=his daughter,Tiro=his secretary,Atticus=his friend and publisher,Catilina=conspirator he exposed,Clodius=enemy who had him exiled,Terentia=his first wife,Verres=corrupt governor of Sicily,Arpinum=his home town,Philippicae=speeches against Antony,novus=new man,otium=peaceful leisure,oratio=speech,auctoritas=influence
Pompeii|Pompeii|Vesuvius=the mountain,cinis=ash,pumex=light volcanic stone,ruina=collapse,tremor=shaking,flamma=flame,thermopolium=hot-food bar,garum=fish sauce,titulus=painted notice,pictura=wall painting,canis=beware of it,amphora=two-handled jar,caligo=thick darkness,villa=country house
Reges|The kings of Rome|Romulus=founder and first king,Numa=king who loved ritual,Tullus=warlike third king,Ancus=fourth king,Servius=king born a slave,Tarquinius=proud last king,Remus=murdered twin,lupa=she-wolf nurse,Lucretia=wife whose death ended kingship,Sabinae=stolen brides,Tiberis=river of Rome,rex=king,Brutus=liberator who feigned stupidity
Feminae clarae|Notable women|Cornelia=mother of the Gracchi,Livia=wife of Augustus,Agrippina=mother of Nero,Cleopatra=last queen of Egypt,Lesbia=Catullus's beloved,Boudicca=rebel queen of the Iceni,Sulpicia=woman poet,Messalina=scandalous wife of Claudius,Fulvia=wife of Antony,Octavia=sister of Augustus,Hypatia=philosopher of Alexandria,Zenobia=queen of Palmyra,Clodia=target of Pro Caelio
Particulae|Small words that matter|quamquam=although,tamen=nevertheless,igitur=therefore,nondum=not yet,vix=scarcely,fortasse=perhaps,quoniam=since,statim=at once,interdum=sometimes,quondam=once upon a time,utinam=if only,donec=until,praeterea=besides,paene=almost
Verba difficilia|Slippery verbs|fero=I carry,malo=I prefer,nolo=I am unwilling,eo=I go,fio=I become,queo=I am able,aio=I say yes,coepi=I began,memini=I remember,odi=I hate,licet=it is allowed,oportet=one ought,pudet=it shames,piget=it disgusts
Deponentia|Deponent verbs|loquor=I speak,sequor=I follow,utor=I use,fruor=I enjoy,vescor=I feed on,patior=I suffer,hortor=I encourage,vereor=I am in awe of,mentior=I lie,nascor=I am born,obliviscor=I forget,ulciscor=I take revenge,ingredior=I step into,queror=I complain
Colores|Colours|albus=dull white,candidus=shining white,ater=dull black,niger=glossy black,ruber=red,flavus=golden yellow,viridis=green,caeruleus=sky blue,purpureus=purple,fuscus=dusky,roseus=pink,croceus=saffron,canus=grey-haired,pallidus=pale
Ludi et ioci|Games and pastimes|alea=dice game,talus=knucklebone,tessera=die,pila=ball,pupa=doll,trochus=hoop,latrunculi=board game of soldiers,calculus=playing piece,fritillus=dice box,aenigma=riddle,iocus=joke,venatio=beast hunt,piscor=I go fishing,ludo=I play
`.trim().split("\n").map((l) => { const [la, en, w] = l.split("|"); return { la, en, words: w.split(",").map((x) => x.split("=")) }; });

/* [saying, English, source]: hidden in the letters left over in each word find. */
const SAYINGS = `
Carpe diem|Seize the day|Horace, Odes 1.11.8
Errare humanum est|To err is human|proverb
Omnia vincit Amor|Love conquers all|Virgil, Eclogues 10.69
Sapere aude|Dare to be wise|Horace, Epistles 1.2.40
Labor omnia vicit|Work has conquered everything|Virgil, Georgics 1.145
Nil desperandum|Never despair|Horace, Odes 1.7.27
Audentis Fortuna iuvat|Fortune favours the bold|Virgil, Aeneid 10.284
Festina lente|Hurry slowly|a favourite saying of Augustus
Veni vidi vici|I came, I saw, I conquered|Suetonius, Julius 37
Iacta alea est|The die is cast|Suetonius, Julius 32
Tempus edax rerum|Time, devourer of things|Ovid, Metamorphoses 15.234
Panem et circenses|Bread and circuses|Juvenal, Satires 10.81
Mens sana in corpore sano|A sound mind in a sound body|Juvenal, Satires 10.356
Rara avis in terris|A rare bird on the earth|Juvenal, Satires 6.165
Sic transit gloria mundi|So passes the glory of the world|medieval
Non omnis moriar|I shall not wholly die|Horace, Odes 3.30.6
Pulvis et umbra sumus|We are dust and shadow|Horace, Odes 4.7.16
Eheu fugaces|Alas, the fleeting years|Horace, Odes 2.14.1
Nunc est bibendum|Now it is time to drink|Horace, Odes 1.37.1
Dulce est desipere in loco|It is sweet to be silly at the right time|Horace, Odes 4.12.28
Dum spiro spero|While I breathe, I hope|motto
Homo sum|I am a human being|Terence, Heauton Timorumenos 77
Fortis fortuna adiuvat|Fortune helps the brave|Terence, Phormio 203
Quot homines tot sententiae|As many opinions as there are people|Terence, Phormio 454
Cogito ergo sum|I think, therefore I am|Descartes
Timeo Danaos et dona ferentis|I fear Greeks, even bearing gifts|Virgil, Aeneid 2.49
Facilis descensus Averno|Easy is the way down to Avernus|Virgil, Aeneid 6.126
Sunt lacrimae rerum|There are tears for things|Virgil, Aeneid 1.462
Latet anguis in herba|There is a snake hiding in the grass|Virgil, Eclogues 3.93
Arma virumque cano|I sing of arms and the man|Virgil, Aeneid 1.1
Fama volat|Rumour flies|Virgil, Aeneid 3.121
Sic itur ad astra|This is the way to the stars|Virgil, Aeneid 9.641
Odi et amo|I hate and I love|Catullus 85
Vivamus mea Lesbia|Let us live, my Lesbia|Catullus 5
Difficile est saturam non scribere|It is hard not to write satire|Juvenal, Satires 1.30
Facit indignatio versum|Indignation makes the verse|Juvenal, Satires 1.79
Vitam regit fortuna|Luck, not wisdom, rules life|Cicero, Tusculans 5.25
In vino veritas|In wine there is truth|proverb
O tempora o mores|What times, what morals|Cicero, Catilinarians 1.2
Silent enim leges inter arma|Laws are silent among weapons|Cicero, For Milo 11
Cui bono|Who stood to gain|Cicero, For Milo 32
Summum ius summa iniuria|Extreme law is extreme injustice|Cicero, On Duties 1.33
Vae victis|Woe to the conquered|Livy 5.48.9
Mirabile dictu|Wonderful to tell|Virgil, Georgics 2.30
Sine ira et studio|Without anger or partisanship|Tacitus, Annals 1.1
Ave atque vale|Hail and farewell|Catullus 101
Nil admirari|Be surprised at nothing|Horace, Epistles 1.6.1
Bis dat qui cito dat|Who gives quickly gives twice|proverb
Tu ne cede malis|Do not give in to troubles|Virgil, Aeneid 6.95
Ira furor brevis est|Anger is a short madness|Horace, Epistles 1.2.62
Video meliora proboque|I see the better way and approve it|Ovid, Metamorphoses 7.20
Vivere est cogitare|To live is to think|Cicero, Tusculans 5.111
Militat omnis amans|Every lover is a soldier|Ovid, Amores 1.9.1
Forsan et haec olim meminisse iuvabit|Perhaps one day it will help to remember even this|Virgil, Aeneid 1.203
Parturient montes|The mountains will go into labour|Horace, Art of Poetry 139
Solitudinem faciunt pacem appellant|They make a desert and call it peace|Tacitus, Agricola 30
Quis custodiet ipsos custodes|Who will guard the guards|Juvenal, Satires 6.347
Est modus in rebus|There is a measure in things|Horace, Satires 1.1.106
Possunt quia posse videntur|They can because they think they can|Virgil, Aeneid 5.231
Morituri te salutant|Those about to die salute you|Suetonius, Claudius 21
`.trim().split("\n").map((l) => l.split("|"));
module.exports = { THEMES, SAYINGS };

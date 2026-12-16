
/* ============================ DANE ============================ */
const SEASON='2026/27';
const RANK_UPDATED='15.12.2026';

const LEAGUES={
 pro:{name:'Profesjonalna',short:'PRO',cat:'−56 kg',desc:'Kadra narodowa, Mistrzostwa Polski i kwalifikacje do Mistrzostw Europy.',ages:'13–14 lat',rounds:3,rl:3,last:'12.09.2026',evPool:['Junior Fight Night','Youth Wars','Junior Clash','Gala Młodych Talentów','Puchar Polski Juniorów']},
 semi:{name:'Semi-profesjonalna',short:'SEMI',cat:'−56 kg',desc:'Zaplecze ligi PRO. Walki o awans i pierwszy pas ligi.',ages:'13–14 lat',rounds:3,rl:3,last:'22.08.2026',evPool:['Semi Pro Challenge','Youth Prospect Night','Liga Półzawodowa','Puchar Regionów']},
 zaaw:{name:'Zaawansowana',short:'ZAAW',cat:'−56 kg',desc:'Regularne starty, ranking krajowy, turnieje otwarte.',ages:'13–14 lat',rounds:3,rl:2,last:'29.08.2026',evPool:['Advanced Clash','Liga Zaawansowana','Puchar Wschodu','Ranking Open']},
 srednia:{name:'Średnio zaawansowana',short:'ŚRED',cat:'−56 kg',desc:'Pierwsze pełne sezony startowe i turnieje regionalne.',ages:'13–14 lat',rounds:2,rl:2,last:'12.09.2026',evPool:['Regional Cup','Liga Średnia','Puchar Miast','Turniej Młodzików']},
 amat:{name:'Amatorska',short:'AMAT',cat:'−54 kg',desc:'Debiuty w formule light. Kaski i ochraniacze obowiązkowe.',ages:'12–13 lat',rounds:2,rl:2,last:'04.10.2026',evPool:['Pierwszy Krok','Amatorska Noc','Liga Debiutów','Turniej Klubowy']}
};
const ORDER=['pro','semi','zaaw','srednia','amat'];

const CLUBS=[
 {id:'flow',name:'Flow Academy',city:'Warszawa',district:'Targówek',region:'mazowieckie',founded:2015,coach:'Kamil Rutkowski',members:148,color:'#e0463f',sports:['MMA','BJJ','Kickboxing','Zapasy'],desc:'Klub z warszawskiego Targówka z jedną z najmocniejszych grup juniorskich w kraju. Osobne grupy zapaśnicze i BJJ, trzy treningi MMA w tygodniu dla kadry. Z Flow wywodzi się aktualny mistrz Polski juniorów w −56 kg.'},
 {id:'warrior',name:'Warrior Gym',city:'Warszawa',district:'Wola',region:'mazowieckie',founded:2011,coach:'Tomasz Bielski',members:162,color:'#e08a2c',sports:['MMA','Kickboxing','Muay Thai'],desc:'Duży klub nastawiony na stójkę. Mocna sekcja muay thai i kickboxingu, z której juniorzy przechodzą do MMA.'},
 {id:'strike',name:'Strike Team',city:'Warszawa',district:'Bemowo',region:'mazowieckie',founded:2018,coach:'Paweł Kmiecik',members:85,color:'#3d8bd9',sports:['MMA','BJJ'],desc:'Młody klub z Bemowa. Dużo BJJ, liczna grupa dzieci i juniorów startujących w lidze amatorskiej.'},
 {id:'blackpanther',name:'Black Panther',city:'Bydgoszcz',region:'kujawsko-pomorskie',founded:2012,coach:'Marcin Żak',members:91,color:'#9a9a9a',sports:['MMA','BJJ','Zapasy'],desc:'Solidna szkoła grapplingu. Juniorzy regularnie medalują na turniejach BJJ i zapaśniczych w regionie.'},
 {id:'tornado',name:'Tornado Team',city:'Świętochłowice',region:'śląskie',founded:2016,coach:'Łukasz Brzeziński',members:64,color:'#3fae8c',sports:['MMA','Kickboxing'],desc:'Agresywny, ofensywny styl i bardzo dobre przygotowanie kondycyjne.'},
 {id:'kaito',name:'Kaito Team',city:'Stalowa Wola',region:'podkarpackie',founded:2017,coach:'Grzegorz Pasternak',members:58,color:'#c94f7c',sports:['MMA','BJJ'],desc:'Najmocniejszy klub juniorski na Podkarpaciu. Lider ligi zaawansowanej trenuje właśnie tutaj.'},
 {id:'zenith',name:'Zenith BJJ',city:'Łódź',region:'łódzkie',founded:2013,coach:'Rafał Domański',members:120,color:'#5b7bd6',sports:['BJJ','MMA'],desc:'Akademia BJJ z sekcją MMA. Zawodnicy Zenith słyną z gry z dołu i poddań z gardy.'},
 {id:'dragon',name:'Dragon Fight Club',city:'Radom',region:'mazowieckie',founded:2010,coach:'Sebastian Kozieł',members:77,color:'#c0583f',sports:['MMA','Kickboxing','Zapasy'],desc:'Klub z tradycjami zapaśniczymi. Organizator gal Advanced Clash w Radomiu.'},
 {id:'bebson',name:'Bebson Team',city:'Bielawa',region:'dolnośląskie',founded:2019,coach:'Damian Szulc',members:41,color:'#c9a23f',sports:['MMA','BJJ'],desc:'Mały, rodzinny klub z Dolnego Śląska, który regularnie wystawia zawodników w trzech ligach.'},
 {id:'valetu',name:'Vale Tudo Białystok',city:'Białystok',region:'podlaskie',founded:2009,coach:'Andrzej Kłos',members:96,color:'#4aa3a2',sports:['MMA','BJJ','Kickboxing'],desc:'Jeden z najstarszych klubów MMA na Podlasiu. Kompletne przygotowanie we wszystkich płaszczyznach.'},
 {id:'forma',name:'Forma Fight Team',city:'Częstochowa',region:'śląskie',founded:2014,coach:'Jarosław Mrozek',members:70,color:'#7a68c7',sports:['MMA','Zapasy'],desc:'Zapaśniczy fundament i gale Junior Clash organizowane w Częstochowie.'},
 {id:'topteam',name:'Poland Top Team',city:'Grudziądz',region:'kujawsko-pomorskie',founded:2012,coach:'Dariusz Lach',members:83,color:'#d0553f',sports:['MMA','BJJ','Kickboxing'],desc:'Najmocniejszy ośrodek na północy kraju, dwóch zawodników w czołówce ligi PRO.'},
 {id:'ankos',name:'Ankos MMA',city:'Luboń',region:'wielkopolskie',founded:2008,coach:'Michał Jasiński',members:66,color:'#4f9b5b',sports:['MMA','Kickboxing'],desc:'Klub spod Poznania, gospodarz rund Ligi Średniej.'},
 {id:'wca',name:'WCA Warszawa',city:'Warszawa',district:'Mokotów',region:'mazowieckie',founded:2010,coach:'Krzysztof Orzeł',members:132,color:'#2f7fbf',sports:['MMA','BJJ','Muay Thai'],desc:'Duży klub z Mokotowa z grupami od 7 roku życia. Zawodnicy w czterech ligach.'},
 {id:'sokol',name:'MMA Sokół',city:'Rymanów',region:'podkarpackie',founded:2020,coach:'Wiesław Krupa',members:34,color:'#9a7b4f',sports:['MMA','Zapasy'],desc:'Najmniejszy klub w bazie, gospodarz gal Amatorska Noc.'},
 {id:'borz',name:'Borz Team',city:'Białystok',region:'podlaskie',founded:2017,coach:'Rusłan Achmadow',members:72,color:'#5d9c59',sports:['Zapasy','MMA','BJJ'],desc:'Klub założony przez czeczeńskich trenerów zapasów osiadłych na Podlasiu. Trzon stanowią chłopcy z czeczeńskiej społeczności Białegostoku. Styl wolny od najmłodszych grup, bardzo wysoka intensywność treningów. Stąd pochodzi lider rankingu PRO.'},
 {id:'kaukaz',name:'Kaukaz Fight Club',city:'Biała Podlaska',region:'lubelskie',founded:2018,coach:'Asłan Bakajew',members:48,color:'#3f8f7a',sports:['Zapasy','MMA'],desc:'Prowadzony przez byłego zapaśnika z Czeczenii. Trenuje tu wielu chłopaków z rodzin czeczeńskich z Białej Podlaskiej i okolic. Nacisk na obalenia i kontrolę w parterze.'},
 {id:'wajnach',name:'Wajnach Sport',city:'Łomża',region:'podlaskie',founded:2019,coach:'Isa Elmurzajew',members:39,color:'#6aa84f',sports:['Zapasy','MMA','Kickboxing'],desc:'Nazwa nawiązuje do wspólnego określenia Czeczenów i Inguszy. Klub łączy dzieci z rodzin czeczeńskich i polskich z Łomży.'},
 {id:'grizzly',name:'Grizzly Gym',city:'Kraków',district:'Nowa Huta',region:'małopolskie',founded:2013,coach:'Bartłomiej Sowa',members:110,color:'#a0704a',sports:['MMA','Muay Thai','BJJ'],desc:'Nowohucki klub z mocną sekcją muay thai.'},
 {id:'orlik',name:'Orlik Fight Club',city:'Gdańsk',region:'pomorskie',founded:2016,coach:'Adam Kwiatkowski',members:88,color:'#4c7fbf',sports:['MMA','BJJ'],desc:'Klub z Oliwy, współorganizator Youth Prospect Night.'},
 {id:'hydra',name:'Hydra MMA',city:'Wrocław',region:'dolnośląskie',founded:2015,coach:'Przemysław Wolny',members:104,color:'#2aa1a1',sports:['MMA','Kickboxing','BJJ'],desc:'Największy klub MMA we Wrocławiu, liczna grupa juniorów.'},
 {id:'baltic',name:'Baltic Combat',city:'Szczecin',region:'zachodniopomorskie',founded:2012,coach:'Robert Gołąb',members:79,color:'#3b74b0',sports:['MMA','Kickboxing'],desc:'Szczeciński klub stójkowy, od dwóch sezonów z zawodnikami w lidze SEMI.'},
 {id:'silesia',name:'Silesia Fighters',city:'Katowice',region:'śląskie',founded:2011,coach:'Mariusz Czech',members:117,color:'#c7a33a',sports:['MMA','Kickboxing','Zapasy'],desc:'Duży ośrodek na Śląsku z własną halą i grupą kadrową.'},
 {id:'pantera',name:'Pantera Lublin',city:'Lublin',region:'lubelskie',founded:2014,coach:'Konrad Szewczyk',members:69,color:'#9b59b6',sports:['MMA','BJJ'],desc:'Lubelski klub z naciskiem na grappling.'},
 {id:'vistula',name:'Vistula Grappling',city:'Kraków',region:'małopolskie',founded:2018,coach:'Jakub Stelmach',members:92,color:'#3f6fb5',sports:['BJJ','Zapasy','MMA'],desc:'Krakowska akademia grapplingu, od 2025 roku z sekcją MMA dla juniorów.'},
 {id:'odra',name:'Odra Team',city:'Opole',region:'opolskie',founded:2017,coach:'Tadeusz Wawrzyniak',members:45,color:'#4a90a4',sports:['MMA','Zapasy'],desc:'Opolski klub z zapaśniczymi korzeniami.'},
 {id:'bastion',name:'Bastion Poznań',city:'Poznań',region:'wielkopolskie',founded:2010,coach:'Marek Pietras',members:101,color:'#b8643a',sports:['MMA','Zapasy','BJJ'],desc:'Poznański klub, gospodarz 4. rundy Ligi Średniej.'},
 {id:'kraken',name:'Kraken BJJ',city:'Gdynia',region:'pomorskie',founded:2019,coach:'Szymon Lenart',members:57,color:'#2c8c99',sports:['BJJ','MMA'],desc:'Akademia BJJ z Gdyni. Juniorzy Krakena dominują w turniejach BJJ na Pomorzu.'},
 {id:'granit',name:'Granit Kielce',city:'Kielce',region:'świętokrzyskie',founded:2015,coach:'Henryk Wójtowicz',members:52,color:'#8a9599',sports:['MMA','Kickboxing'],desc:'Kielecki klub, gospodarz Amatorskiej Nocy 5.'},
 {id:'rzeszow',name:'Rzeszów Fight Academy',city:'Rzeszów',region:'podkarpackie',founded:2016,coach:'Dominik Pyrek',members:74,color:'#d04a3c',sports:['MMA','Kickboxing','BJJ'],desc:'Akademia z Rzeszowa, od tego sezonu z zawodnikiem w lidze zaawansowanej.'},
 {id:'wilki',name:'Wilki Toruń',city:'Toruń',region:'kujawsko-pomorskie',founded:2014,coach:'Leszek Bator',members:63,color:'#7d8b9a',sports:['MMA','Kickboxing'],desc:'Toruński klub, organizator jesiennej edycji Regional Cup.'}
];
const CLUB=Object.fromEntries(CLUBS.map(c=>[c.id,c]));

function F(id,name,age,weight,height,club,wins,losses,rank,prev,sports,x){return Object.assign({id,name,age,weight,height,club,wins,losses,rank,prev,sports},x||{})}

const FIGHTERS={
pro:[
 F('zelimchan','Zelimchan Jusupow',14,55.6,168,'borz',10,0,1,0,['Zapasy','MMA','BJJ'],{reach:172,stance:'Odwrotna',style:'Zapaśnik',nationalTeam:true,origin:'Czeczenia (Grozny)',since:2016,level:'Elita',
  bio:'Urodził się w Groznym, do Polski przyjechał z rodziną w 2016 roku i od tamtej pory mieszka w Białymstoku. Zapasy w stylu wolnym trenuje od szóstego roku życia — to jego główna broń: szybkie wejścia w nogi i bardzo ciężka kontrola z góry. W październiku 2026 zdobył mistrzostwo Polski w −52 kg, trzy tygodnie później przeszedł do −56 kg i pokonał Igora Duszę. Nie przegrał jeszcze żadnej walki.',
  ach:[{k:'pl',t:'Reprezentant Polski',s:'Kadra narodowa juniorów · od 2026'},{k:'gold',t:'Mistrz Polski Juniorów',s:'MMA −52 kg · Warszawa, 11.10.2026'},{k:'star',t:'Zwycięzca Etapu 1 kwalifikacji ME',s:'Drabinka B · Dubaj, 21.11.2026'},{k:'gold',t:'Puchar Polski w zapasach — 1. miejsce',s:'Styl wolny U14 −53 kg · 2025'},{k:'gold',t:'Mistrzostwa Podlasia w zapasach — 1. miejsce',s:'Styl wolny U14 · 2025'}],
  fights:[
   ['W','Davud Hasanow','Poddanie (gilotyna)',2,'Kwalifikacje ME · Etap 1 (Dubaj)','21.11.2026','1:34','AZE'],
   ['W','Igor Dusza','Decyzja jednogłośna',3,'Junior Clash 12','31.10.2026'],
   ['W','Wiktor Mazurek','Decyzja jednogłośna',3,'Mistrzostwa Polski Juniorów · Finał −52 kg','11.10.2026'],
   ['W','Hubert Kalinowski','TKO (ciosy w parterze)',1,'Mistrzostwa Polski Juniorów · Półfinał −52 kg','10.10.2026','2:21'],
   ['W','Magomed Saidułajew','Decyzja jednogłośna',3,'Borz Cup 2026','06.09.2026'],
   ['W','Szymon Wrona','Poddanie (dźwignia na łokieć)',1,'Podlaska Liga MMA','14.06.2026','1:52'],
   ['W','Kacper Ostrowski','TKO (przerwanie sędziego)',2,'Białystok Fight Night 4','16.05.2026','2:08'],
   ['W','Dawid Sienkiewicz','Poddanie (duszenie zza pleców)',1,'Puchar Wschodu 2026','28.03.2026','2:33'],
   ['W','Mateusz Grabowski','TKO (ciosy)',2,'Białystok Fight Night 3','14.02.2026','0:47'],
   ['W','Jan Pietrzak','Decyzja jednogłośna',3,'Puchar Wschodu 2025','22.11.2025']
  ]}),
 F('adrian','Adrian Durst',13,55.2,169,'flow',8,1,2,3,['Kickboxing','Zapasy','BJJ','MMA'],{reach:171,stance:'Klasyczna',style:'Wszechstronny',nationalTeam:true,city:'Warszawa (Targówek)',level:'Elita',
  bio:'Zawodnik Flow Academy z warszawskiego Targówka. Od października 2026 mistrz Polski juniorów w kategorii −56 kg i reprezentant Polski w kadrze narodowej juniorów. Bazą są klincz i zapasy, ale wygrywa też w stójce — ma zwycięstwa przez TKO, poddanie i decyzję. Jedyną porażkę poniósł w kwietniu 2026 z Igorem Duszą, po niejednogłośnej decyzji. Po wygranej w Dubaju czeka go walka z Zelimchanem Jusupowem o ostatnie miejsce w kadrze na Mistrzostwa Europy.',
  ach:[{k:'pl',t:'Reprezentant Polski',s:'Kadra narodowa juniorów · od 10.2026'},{k:'gold',t:'Mistrz Polski Juniorów',s:'MMA −56 kg · Warszawa, 11.10.2026'},{k:'star',t:'Zwycięzca Etapu 1 kwalifikacji ME',s:'Drabinka A · Dubaj, 21.11.2026'},{k:'silver',t:'Warsaw BJJ Open — 2. miejsce',s:'BJJ gi · juniorzy −55 kg · 22.08.2026'},{k:'bronze',t:'Mistrzostwa Mazowsza w zapasach — 3. miejsce',s:'Styl wolny U15 −55 kg · 17.05.2026'},{k:'gold',t:'Mazowsze BJJ Cup — 1. miejsce',s:'BJJ gi · juniorzy −55 kg · 14.03.2026'}],
  fights:[
   ['W','Tornike Gelaszwili','Decyzja jednogłośna',3,'Kwalifikacje ME · Etap 1 (Dubaj)','21.11.2026','3:00','GEO'],
   ['W','Oskar Wiśniewski','Decyzja niejednogłośna',3,'Mistrzostwa Polski Juniorów · Finał','11.10.2026'],
   ['W','Krystian Smurzyński','Poddanie (trójkąt nogami)',2,'Mistrzostwa Polski Juniorów · Półfinał','10.10.2026','2:11'],
   ['W','Jakub Lewandowski','TKO (ciosy w parterze)',2,'Flow Open 2026','20.06.2026','1:58'],
   ['L','Igor Dusza','Decyzja niejednogłośna',3,'Junior Clash 11','25.04.2026'],
   ['W','Michał Zieliński','TKO (przerwanie sędziego)',1,'Mazowiecka Liga Juniorów','14.03.2026','2:24'],
   ['W','Bartek Kowalski','Poddanie (dźwignia na łokieć)',1,'Youth Wars 7','31.01.2026','1:42'],
   ['W','Szymon Kamiński','Decyzja jednogłośna',3,'Flow Academy Fight Night','06.12.2025'],
   ['W','Filip Wójcik','TKO (kopnięcia na nogi)',2,'Junior Fight Night 10','18.10.2025','2:37']
  ]}),
 F('oskar','Oskar Wiśniewski',14,55.4,171,'warrior',9,2,3,1,['Kickboxing','Muay Thai','MMA'],{nick:'Wiśnia',reach:175,stance:'Odwrotna',style:'Stójkowicz',nationalTeam:true,level:'Elita',
  bio:'Przez większą część 2026 roku numer jeden rankingu. Technicznie jeden z najlepszych stójkowiczów w lidze — mańkut, groźny w kontrach i kopnięciach na korpus. Finał mistrzostw Polski przegrał z Adrianem Durstem niejednogłośną decyzją. Członek kadry narodowej juniorów.',
  ach:[{k:'pl',t:'Reprezentant Polski',s:'Kadra narodowa juniorów · od 2025'},{k:'silver',t:'Wicemistrz Polski Juniorów',s:'MMA −56 kg · Warszawa, 11.10.2026'},{k:'gold',t:'Warsaw Youth Cup — 1. miejsce',s:'MMA −56 kg · 2025'},{k:'gold',t:'Puchar Mazowsza w kickboxingu — 1. miejsce',s:'K-1 juniorzy · 2025'}],
  fights:[
   ['L','Adrian Durst','Decyzja niejednogłośna',3,'Mistrzostwa Polski Juniorów · Finał','11.10.2026'],
   ['W','Jakub Lewandowski','Decyzja jednogłośna',3,'Mistrzostwa Polski Juniorów · Półfinał','10.10.2026'],
   ['W','Filip Wójcik','TKO (ciosy)',2,'Junior Fight Night 13','29.08.2026','1:16'],
   ['W','Kacper Nowak','TKO (kopnięcie na korpus)',1,'Junior Fight Night 12','13.06.2026','2:42'],
   ['W','Michał Zieliński','Poddanie (duszenie zza pleców)',2,'Warsaw Youth Cup 2026','09.05.2026','2:05'],
   ['L','Igor Dusza','Decyzja jednogłośna',3,'Junior Clash 10','07.03.2026'],
   ['W','Daniel Nowaczenko','Decyzja jednogłośna',3,'Junior Clash 9','24.01.2026'],
   ['W','Szymon Kamiński','TKO (ciosy)',2,'Youth Wars 6','15.11.2025','1:39'],
   ['W','Bartek Kowalski','Poddanie (gilotyna)',1,'Warrior Open 2025','20.09.2025','0:58'],
   ['W','Adam Sokołowski','TKO (kopnięcia na nogi)',1,'Junior Fight Night 9','07.06.2025','2:50'],
   ['W','Dawid Rabada','Decyzja jednogłośna',3,'Warsaw Youth Cup 2025','12.04.2025']
  ]}),
 F('jakub','Jakub Lewandowski',14,55.9,170,'blackpanther',8,2,4,2,['BJJ','Zapasy','MMA'],{reach:172,stance:'Klasyczna',style:'Grappler',level:'Elita',
  bio:'Grappler z Bydgoszczy, brązowy medalista mistrzostw Polski 2026. Bardzo groźny z pleców przeciwnika i w scrambles. Po dwóch porażkach w 2026 roku (Durst, Wiśniewski) w styczniu chce wrócić do czołowej trójki.',
  ach:[{k:'bronze',t:'Mistrzostwa Polski Juniorów — 3. miejsce',s:'MMA −56 kg · Warszawa, 10.2026'},{k:'bronze',t:'Warsaw BJJ Open — 3. miejsce',s:'BJJ gi · juniorzy −55 kg · 22.08.2026'},{k:'gold',t:'Puchar Kujaw w zapasach — 1. miejsce',s:'Styl wolny U15 · 2025'}],
  fights:[
   ['L','Oskar Wiśniewski','Decyzja jednogłośna',3,'Mistrzostwa Polski Juniorów · Półfinał','10.10.2026'],
   ['L','Adrian Durst','TKO (ciosy w parterze)',2,'Flow Open 2026','20.06.2026','1:58'],
   ['W','Daniel Nowaczenko','Decyzja jednogłośna',3,'Junior Clash 10','07.03.2026'],
   ['W','Marcel Posmyk','Poddanie (kimura)',2,'Black Panther Cup 2025','15.11.2025','1:27'],
   ['W','Krystian Smurzyński','Decyzja niejednogłośna',3,'Youth Wars 5','19.07.2025'],
   ['W','William Trela','TKO (ciosy w parterze)',1,'Bydgoszcz Open 2025','17.05.2025','2:14'],
   ['W','Jan Sztejnert','Poddanie (trójkąt nogami)',2,'Junior Clash 6','22.02.2025','1:03'],
   ['W','Miłosz Kruk','Decyzja jednogłośna',3,'Youth Wars 3','23.11.2024'],
   ['W','Raul Janari','TKO (przerwanie sędziego)',1,'Black Panther Night','21.09.2024','2:40'],
   ['W','Adam Sokołowski','Decyzja jednogłośna',3,'Bydgoszcz Open 2024','15.06.2024']
  ]}),
 F('igor','Igor Dusza',14,55.3,169,'forma',8,2,5,4,['Zapasy','MMA'],{reach:170,stance:'Klasyczna',style:'Zapaśnik',level:'Elita',
  bio:'Zapaśnik z Częstochowy i jedyny zawodnik, który pokonał Adriana Dursta. Ma też wygraną z Oskarem Wiśniewskim. Pierwszą porażkę od półtora roku poniósł w październiku z Zelimchanem Jusupowem — w walce dwóch zapaśników, w której nie potrafił przejąć inicjatywy.',
  ach:[{k:'gold',t:'Puchar Śląska Juniorów — 1. miejsce',s:'MMA −56 kg · 2025'},{k:'silver',t:'Mistrzostwa Polski w zapasach — 2. miejsce',s:'Styl wolny U14 · 2024'}],
  fights:[
   ['L','Zelimchan Jusupow','Decyzja jednogłośna',3,'Junior Clash 12','31.10.2026'],
   ['W','Adrian Durst','Decyzja niejednogłośna',3,'Junior Clash 11','25.04.2026'],
   ['W','Oskar Wiśniewski','Decyzja jednogłośna',3,'Junior Clash 10','07.03.2026'],
   ['W','Marcel Posmyk','Poddanie (kimura)',2,'Forma Open 2025','13.12.2025','2:19'],
   ['W','Filip Wójcik','TKO (ciosy w parterze)',2,'Youth Wars 4','13.09.2025','1:44'],
   ['W','Krystian Smurzyński','Decyzja jednogłośna',3,'Forma Night','06.09.2025'],
   ['W','William Trela','Poddanie (gilotyna)',1,'Junior Clash 7','28.06.2025','1:10'],
   ['L','Oliwier Filipiak','Decyzja jednogłośna',3,'Pomorska Gala Juniorów','15.03.2025'],
   ['W','Cezary Łęgowski','TKO (przerwanie sędziego)',2,'Forma Open 2025','08.02.2025','2:30'],
   ['W','Raul Janari','Decyzja jednogłośna',3,'Junior Clash 5','16.11.2024']
  ]}),
 F('islam','Islam Bisułtanow',14,55.8,170,'kaukaz',7,1,6,7,['Zapasy','BJJ','MMA'],{origin:'Czeczenia',since:2017,style:'Zapaśnik',
  bio:'Od 2017 roku mieszka w Białej Podlaskiej, wychowanek Kaukaz Fight Club. Przed MMA trenował wyłącznie zapasy. Lubi presję przy siatce i walkę w klinczu, bardzo dobrze kończy z pozycji bocznej. W styczniu zmierzy się z Oskarem Wiśniewskim — wygrana może dać mu miejsce w pierwszej piątce.',
  ach:[{k:'gold',t:'Mistrz Lubelszczyzny w zapasach',s:'Styl wolny U15 · 2026'},{k:'silver',t:'Puchar Wschodu — 2. miejsce',s:'MMA −56 kg · 2025'}]}),
 F('oliwier','Oliwier Filipiak',14,55.0,172,'topteam',7,2,7,5,['BJJ','Kickboxing','MMA'],{ach:[{k:'gold',t:'Pomorska Gala Juniorów — walka wieczoru',s:'Wygrana z Igorem Duszą · 2025'}]}),
 F('krystian','Krystian Smurzyński',13,55.1,170,'dragon',6,3,8,10,['MMA','Zapasy'],{ach:[{k:'bronze',t:'Mistrzostwa Polski Juniorów — 3. miejsce',s:'MMA −56 kg · Warszawa, 10.2026'}]}),
 F('filip','Filip Wójcik',14,56.0,173,'tornado',6,3,9,6,['Kickboxing','MMA']),
 F('magomed','Magomed Saidułajew',14,55.9,169,'borz',6,2,10,11,['Zapasy','MMA'],{origin:'Czeczenia',since:2016,
  bio:'Klubowy kolega i stały sparingpartner Zelimchana Jusupowa w Borz Team — we wrześniu zmierzyli się na Borz Cup i Magomed przetrwał pełny dystans. Do Polski trafił w 2016 roku. Ma świetną kondycję i tempo przez trzy rundy, coraz pewniej czuje się w stójce.'}),
 F('marcel','Marcel Posmyk',14,55.7,171,'ankos',5,3,11,8,['Kickboxing','MMA']),
 F('william','William Trela',14,55.6,170,'topteam',5,2,12,9,['Kickboxing','MMA']),
 F('michal','Michał Zieliński',14,55.5,172,'wca',5,4,13,12,['Kickboxing','MMA']),
 F('nikodem','Nikodem Bartczak',14,55.4,171,'silesia',5,2,14,15,['Kickboxing','MMA']),
 F('achmed','Achmed Dżabraiłow',13,54.9,167,'wajnach',4,1,15,0,['Zapasy','MMA'],{origin:'Czeczenia',since:2018,
  bio:'Najmłodszy z czołówki — ma 13 lat. Rodzina mieszka w Łomży od 2018 roku. Wychowanek Wajnach Sport, gdzie zaczynał od zapasów. Do ligi PRO awansował jesienią 2026 po czterech wygranych w lidze SEMI; w lutym zmierzy się z Filipem Wójcikiem.'}),
 F('antoni','Antoni Wróbel',14,55.8,174,'grizzly',4,2,16,14,['Muay Thai','MMA'])
],
semi:[
 F('chasan','Chasan Umarow',14,55.3,169,'borz',7,1,1,2,['Zapasy','MMA'],{origin:'Czeczenia',since:2015,
  bio:'Lider ligi SEMI. Od 2015 roku w Białymstoku, zawodnik Borz Team. Zapaśnik z mocnym parterem, w listopadzie pokonał Kacpra Nowaka i przejął pierwsze miejsce w rankingu. W lutym rewanż — tym razem o pas ligi i awans do PRO.',
  ach:[{k:'star',t:'Lider rankingu SEMI',s:'od 08.11.2026'},{k:'gold',t:'Puchar Podlasia w zapasach — 1. miejsce',s:'Styl wolny U15 · 2026'}]}),
 F('kacper','Kacper Nowak',13,55.0,168,'strike',6,2,2,1,['BJJ','MMA']),
 F('szymonk','Szymon Kamiński',13,53.8,167,'zenith',5,3,3,3,['BJJ','MMA']),
 F('temirow','Abdul-Rachman Temirow',14,55.6,170,'wajnach',5,1,4,6,['Kickboxing','Zapasy','MMA'],{origin:'Czeczenia',since:2017,style:'Stójkowicz',
  bio:'Urodzony w Czeczenii, w Polsce od 2017 roku, trenuje w Łomży. Jeden z nielicznych czeczeńskich zawodników w lidze, którzy wolą stójkę — ma za sobą starty w kickboxingu. W listopadzie zatrzymał Patryka Górskiego w pierwszej rundzie.'}),
 F('daniel','Daniel Nowaczenko',13,54.9,168,'bebson',5,3,5,4,['BJJ','MMA']),
 F('bartosz','Bartosz Czerwiński',14,55.9,175,'blackpanther',5,2,6,8,['BJJ','MMA']),
 F('jansz','Jan Sztejnert',14,54.6,167,'wca',4,3,7,5,['BJJ','MMA']),
 F('milosz','Miłosz Kruk',13,55.4,169,'valetu',5,4,8,7,['MMA','Kickboxing']),
 F('cezary','Cezary Łęgowski',13,54.7,168,'forma',4,2,9,9,['Zapasy','MMA']),
 F('raul','Raul Janari',14,55.8,174,'dragon',5,3,10,10,['MMA','Kickboxing']),
 F('patryk','Patryk Górski',14,55.8,171,'warrior',4,1,11,13,['Kickboxing','MMA']),
 F('bartek','Bartek Kowalski',13,54.1,165,'dragon',4,5,12,11,['Zapasy','MMA']),
 F('hubert','Hubert Sadowski',14,55.2,170,'baltic',4,2,13,0,['Kickboxing','MMA']),
 F('wiktor','Wiktor Grabowski',13,54.5,168,'orlik',3,2,14,14,['BJJ','MMA'])
],
zaaw:[
 F('adams','Adam Sokołowski',13,54.5,166,'kaito',6,2,1,1,['MMA','Zapasy'],{ach:[{k:'star',t:'Lider rankingu ZAAW',s:'Sezon 2026/27'}]}),
 F('muslim','Muslim Wachajew',13,55.0,167,'kaukaz',6,1,2,4,['Zapasy','MMA'],{origin:'Czeczenia',since:2018,
  bio:'Mieszka w Białej Podlaskiej, trenuje w Kaukaz Fight Club. Wygrał dwa ostatnie turnieje — w Radomiu poddał Tomka Jankowskiego kimurą. W styczniu w Częstochowie zawalczy z Adamem Sokołowskim o pierwsze miejsce w rankingu.',
  ach:[{k:'gold',t:'Turniej Wschodni — 1. miejsce',s:'MMA −56 kg · Biała Podlaska, 2026'}]}),
 F('tomekj','Tomek Jankowski',14,55.9,174,'flow',5,3,3,2,['BJJ','MMA']),
 F('kubam','Kuba Malinowski',13,54.0,166,'flow',4,2,4,3,['Kickboxing','MMA']),
 F('dominik','Dominik Watuszko',13,54.3,167,'tornado',5,1,5,6,['Kickboxing']),
 F('krzysztof','Krzysztof Łaguna',14,55.9,173,'valetu',5,1,6,5,['MMA','Kickboxing']),
 F('mateuszk','Mateusz Król',13,53.5,164,'strike',4,3,7,7,['BJJ']),
 F('radoslaw','Radosław Czernik',14,55.4,170,'kaito',4,3,8,8,['BJJ','MMA']),
 F('szymonku','Szymon Kubiak',13,54.8,168,'bastion',4,2,9,11,['Zapasy','MMA']),
 F('kacpero','Kacper Ofianewski',14,55.7,172,'dragon',4,2,10,9,['MMA','Zapasy']),
 F('milosznow','Miłosz Nowak',13,53.9,165,'zenith',3,2,11,10,['BJJ']),
 F('kamilz','Kamil Zając',14,55.0,170,'rzeszow',3,1,12,0,['Kickboxing','MMA']),
 F('oskars','Oskar Stachura',13,54.6,168,'bebson',3,3,13,12,['BJJ','MMA']),
 F('igorp','Igor Pawłowski',14,55.5,171,'hydra',3,2,14,13,['MMA'])
],
srednia:[
 F('rustam','Rustam Ażyjew',13,54.6,166,'borz',5,0,1,3,['Zapasy','MMA'],{origin:'Czeczenia',since:2015,style:'Zapaśnik',
  bio:'Niepokonany w lidze. Do Białegostoku przyjechał jako dwulatek, w Borz Team trenuje od 2019 roku. Klasyczny zapaśnik — obalenie, kontrola, punkty — ale we wrześniu w Toruniu pokazał też poddanie zza pleców.',
  ach:[{k:'gold',t:'Regional Cup — jesień, 1. miejsce',s:'Toruń · 26.09.2026'},{k:'gold',t:'Puchar Podlasia w zapasach — 1. miejsce',s:'Styl wolny U14 · 2026'}]}),
 F('lukasz','Łukasz Godłoza',13,54.4,166,'forma',4,1,2,1,['Zapasy']),
 F('jakubk','Jakub Kaźmierczak',14,55.7,171,'topteam',3,2,3,2,['BJJ','MMA']),
 F('bartekst','Bartek Stefaniak',13,54.8,169,'ankos',4,2,4,5,['Kickboxing']),
 F('natan','Natan Wilk',13,54.1,167,'wilki',3,1,5,8,['Kickboxing','MMA']),
 F('adamn','Adam Nowicki',14,55.1,170,'strike',3,1,6,4,['BJJ']),
 F('jankow','Jan Kowalik',14,55.9,174,'wca',3,3,7,6,['Muay Thai','MMA']),
 F('maks','Maksymilian Bąk',13,53.8,165,'odra',3,2,8,9,['MMA','Zapasy']),
 F('kamilw','Kamil Wójcik',13,54.0,166,'dragon',2,2,9,7,['MMA']),
 F('wojciech','Wojciech Duda',14,55.3,171,'grizzly',2,1,10,0,['Muay Thai']),
 F('mateuszl','Mateusz Lis',13,53.9,165,'valetu',2,1,11,10,['MMA']),
 F('dawid','Dawid Rabada',13,54.2,165,'sokol',3,5,12,11,['Zapasy','MMA']),
 F('piotr','Piotr Mazur',13,53.7,164,'sokol',2,4,13,12,['Zapasy','MMA']),
 F('filipk','Filip Kamiński',14,55.5,171,'zenith',2,3,14,13,['BJJ'])
],
amat:[
 F('ibragim','Ibragim Dadajew',12,51.8,159,'wajnach',3,0,1,2,['Zapasy','MMA'],{origin:'Czeczenia',since:2019,
  bio:'Lider ligi amatorskiej. Trenuje w Wajnach Sport w Łomży razem ze starszym bratem. Trzy walki, trzy wygrane — w listopadzie przed własną publicznością pokonał dotychczasowego lidera, Szymona Zielińskiego.'}),
 F('szymonz','Szymon Zieliński',12,52.0,160,'wca',3,1,2,1,['MMA']),
 F('leon','Leon Majewski',12,51.0,157,'kraken',2,0,3,0,['BJJ']),
 F('bartekn','Bartek Nowak',13,53.0,162,'ankos',1,0,4,3,['Kickboxing']),
 F('franek','Franek Lewicki',12,50.9,157,'vistula',1,0,5,0,['BJJ','Zapasy']),
 F('kacperl','Kacper Lis',12,51.5,158,'strike',1,1,6,2,['BJJ']),
 F('kubaw','Kuba Wiśniewski',13,53.5,163,'kaito',1,1,7,7,['BJJ']),
 F('oliwierm','Oliwier Mazur',13,54.0,164,'sokol',1,2,8,5,['Zapasy']),
 F('igors','Igor Sobczak',13,52.6,161,'granit',1,1,9,0,['MMA']),
 F('jank','Jan Kowalski',12,50.8,157,'bebson',0,1,10,4,['MMA']),
 F('tomekk','Tomek Król',12,50.5,156,'wca',0,1,11,8,['Muay Thai']),
 F('filipa','Filip Adamski',12,51.2,159,'dragon',0,1,12,6,['MMA']),
 F('adamg','Adam Górski',13,52.8,161,'pantera',0,0,13,9,['MMA']),
 F('michalp','Michał Pawlak',12,51.0,158,'strike',0,0,14,10,['BJJ'])
]};

const EVENTS={
pro:[
 {id:'p-q2',title:'Kwalifikacje do ME — Etap 2',type:'Kwalifikacje ME · ostatni etap',date:'23.01.2027',city:'Warszawa',place:'COS Torwar',featured:true,path:true,format:'3 × 3 min · formuła juniorska',
  desc:'Ostatni etap kwalifikacji do Mistrzostw Europy Juniorów. W kategorii −56 kg spotkają się zwycięzcy obu drabinek z Dubaju — wygrany zajmie jedyne miejsce w reprezentacji Polski na ME w Belgradzie. Pozostałe walki gali liczą się do rankingu ligi.',
  bouts:[{a:'adrian',b:'zelimchan',note:'Walka wieczoru · miejsce na ME −56 kg',main:true},{a:'oskar',b:'islam',note:'Ranking −56 kg'},{a:'jakub',b:'igor',note:'Ranking −56 kg'},{a:'oliwier',b:'magomed',note:'Ranking −56 kg'},{a:'krystian',b:'nikodem',note:'Ranking −56 kg'}]},
 {id:'p-jfn15',title:'Junior Fight Night 15',type:'Gala ligowa',date:'20.02.2027',city:'Łódź',place:'Hala MOSiR',format:'3 × 3 min',desc:'Pierwsza gala ligowa po kwalifikacjach. Walki z drugiej dziesiątki rankingu, debiut Achmeda Dżabraiłowa w walce wieczoru.',
  bouts:[{a:'filip',b:'achmed',note:'Walka wieczoru',main:true},{a:'marcel',b:'antoni'},{a:'william',b:'michal'}]},
 {id:'p-me',title:'Mistrzostwa Europy Juniorów',type:'Mistrzostwa',date:'15.04.2027',dateEnd:'18.04.2027',city:'Belgrad, Serbia',place:'',path:true,format:'Turniej pucharowy · 3 × 3 min',
  desc:'Najważniejsza impreza sezonu dla kadry juniorów. Reprezentacja Polski wystawi po jednym zawodniku w każdej kategorii wagowej.',bouts:[],candidates:['adrian','zelimchan'],tbd:'Reprezentant Polski w kat. −56 kg zostanie wyłoniony 23 stycznia w Warszawie.'},
 {id:'p-q1',title:'Kwalifikacje do ME — Etap 1',type:'Kwalifikacje ME',date:'21.11.2026',city:'Dubaj, ZEA',place:'',done:true,path:true,format:'Walki eliminacyjne · 3 × 3 min',
  desc:'Pierwszy etap kwalifikacji, rozegrany na międzynarodowym turnieju juniorów w Dubaju. W kategorii −56 kg Polskę reprezentowało dwóch zawodników — obaj wygrali swoje walki i awansowali do decydującego Etapu 2.',
  bouts:[{a:'adrian',b:{name:'Tornike Gelaszwili',cc:'GEO',club:'Gruzja'},note:'Drabinka A · −56 kg',main:true,winner:'a',method:'Decyzja jednogłośna',round:3,time:'3:00'},{a:'zelimchan',b:{name:'Davud Hasanow',cc:'AZE',club:'Azerbejdżan'},note:'Drabinka B · −56 kg',winner:'a',method:'Poddanie (gilotyna)',round:2,time:'1:34'}]},
 {id:'p-jc12',title:'Junior Clash 12',type:'Gala ligowa',date:'31.10.2026',city:'Częstochowa',place:'Hala Sportowa',done:true,format:'3 × 3 min',desc:'Debiut Zelimchana Jusupowa w kategorii −56 kg i od razu wygrana z Igorem Duszą.',
  bouts:[{a:'zelimchan',b:'igor',note:'Walka wieczoru',main:true,winner:'a',method:'Decyzja jednogłośna',round:3}]},
 {id:'p-mp',title:'Mistrzostwa Polski Juniorów',type:'Mistrzostwa',date:'10.10.2026',dateEnd:'11.10.2026',city:'Warszawa',place:'COS Torwar',done:true,format:'Turniej pucharowy · 3 × 3 min',
  desc:'Złoto w kategorii −56 kg dla Adriana Dursta, który w finale niejednogłośnie pokonał Oskara Wiśniewskiego. Brązowe medale: Jakub Lewandowski i Krystian Smurzyński. W −52 kg mistrzem został Zelimchan Jusupow.',
  bouts:[{a:'adrian',b:'oskar',note:'Finał −56 kg',main:true,winner:'a',method:'Decyzja niejednogłośna',round:3,date:'11.10.2026'},{a:'adrian',b:'krystian',note:'Półfinał −56 kg',winner:'a',method:'Poddanie (trójkąt nogami)',round:2,time:'2:11'},{a:'oskar',b:'jakub',note:'Półfinał −56 kg',winner:'a',method:'Decyzja jednogłośna',round:3}]},
 {id:'p-bjj',title:'Warsaw BJJ Open',type:'Turniej BJJ',date:'22.08.2026',city:'Warszawa',place:'Flow Academy',done:true,format:'BJJ gi · 5 min',desc:'Turniej BJJ w formule gi. Wyniki kategorii juniorów −55 kg.',bouts:[],
  podium:[{p:1,name:'Szymon Laskowski',club:'Zenith BJJ'},{p:2,id:'adrian'},{p:3,id:'jakub'},{p:3,name:'Leon Żak',club:'Kraken BJJ'}]},
 {id:'p-flow',title:'Flow Open 2026',type:'Gala klubowa',date:'20.06.2026',city:'Warszawa',place:'Flow Academy, Targówek',done:true,format:'3 × 3 min',desc:'Klubowa gala Flow Academy.',
  bouts:[{a:'adrian',b:'jakub',note:'Walka wieczoru',main:true,winner:'a',method:'TKO (ciosy w parterze)',round:2,time:'1:58'}]},
 {id:'p-jc11',title:'Junior Clash 11',type:'Gala ligowa',date:'25.04.2026',city:'Częstochowa',place:'Hala Sportowa',done:true,format:'3 × 3 min',desc:'Jedyna jak dotąd porażka Adriana Dursta w lidze.',
  bouts:[{a:'igor',b:'adrian',note:'Walka wieczoru',main:true,winner:'a',method:'Decyzja niejednogłośna',round:3}]}
],
semi:[
 {id:'s-spc3',title:'Semi Pro Challenge 3',type:'Gala · walka o pas',date:'13.02.2027',city:'Łódź',place:'Hala MOSiR',featured:true,format:'3 × 3 min',desc:'Pierwsza w historii ligi walka o pas SEMI w kategorii −56 kg. Zwycięzca ma zapewniony awans do ligi PRO od przyszłego sezonu.',
  bouts:[{a:'chasan',b:'kacper',note:'Walka wieczoru · rewanż o pas ligi SEMI',main:true},{a:'temirow',b:'szymonk',note:'Ranking'},{a:'bartosz',b:'daniel',note:'Ranking'},{a:'hubert',b:'patryk',note:'Ranking'}]},
 {id:'s-ypn5',title:'Youth Prospect Night 5',type:'Gala',date:'20.03.2027',city:'Gdańsk',place:'Hala Sportowa Oliwa',format:'3 × 3 min',desc:'Gala perspektywicznych zawodników, współorganizowana przez Orlik Fight Club.',
  bouts:[{a:'jansz',b:'milosz',note:'Walka wieczoru',main:true},{a:'wiktor',b:'cezary'},{a:'raul',b:'bartek'}]},
 {id:'s-spc2',title:'Semi Pro Challenge 2',type:'Gala',date:'07.11.2026',city:'Białystok',place:'Hala Sportowa',done:true,format:'3 × 3 min',desc:'Chasan Umarow pokonał Kacpra Nowaka i objął prowadzenie w rankingu.',
  bouts:[{a:'chasan',b:'kacper',note:'Walka wieczoru',main:true,winner:'a',method:'Decyzja jednogłośna',round:3},{a:'szymonk',b:'daniel',winner:'a',method:'Poddanie (duszenie zza pleców)',round:2,time:'2:40'},{a:'temirow',b:'patryk',winner:'a',method:'TKO (ciosy)',round:1,time:'2:05'}]},
 {id:'s-pgm',title:'Podlaska Gala Młodzieży',type:'Gala',date:'19.09.2026',city:'Białystok',place:'Hala Sportowa',done:true,format:'3 × 3 min',desc:'',
  bouts:[{a:'chasan',b:'milosz',note:'Walka wieczoru',main:true,winner:'a',method:'TKO (ciosy w parterze)',round:2,time:'1:12'},{a:'bartosz',b:'cezary',winner:'a',method:'Decyzja niejednogłośna',round:3}]}
],
zaaw:[
 {id:'z-kro',title:'Krajowy Ranking Open',type:'Turniej rankingowy',date:'30.01.2027',city:'Częstochowa',place:'Hala Sportowa',featured:true,format:'3 × 2 min',desc:'Starcie dwóch najlepszych zawodników rankingu. Zwycięzca walki wieczoru zakończy sezon zimowy na pierwszym miejscu.',
  bouts:[{a:'adams',b:'muslim',note:'Walka wieczoru · nr 1 rankingu',main:true},{a:'tomekj',b:'dominik'},{a:'kubam',b:'krzysztof'},{a:'mateuszk',b:'szymonku'}]},
 {id:'z-ac8',title:'Advanced Clash 8',type:'Gala',date:'06.03.2027',city:'Kraków',place:'Hala Sportowa Nowa Huta',format:'3 × 2 min',desc:'',
  bouts:[{a:'kacpero',b:'kamilz',note:'Walka wieczoru',main:true},{a:'igorp',b:'milosznow'},{a:'oskars',b:'radoslaw'}]},
 {id:'z-ac7',title:'Advanced Clash 7',type:'Gala',date:'24.10.2026',city:'Radom',place:'Hala MOSiR',done:true,format:'3 × 2 min',desc:'Muslim Wachajew wygrywa walkę wieczoru i awansuje na 2. miejsce w rankingu.',
  bouts:[{a:'muslim',b:'tomekj',note:'Walka wieczoru',main:true,winner:'a',method:'Poddanie (kimura)',round:2,time:'1:21'},{a:'adams',b:'kacpero',winner:'a',method:'Decyzja jednogłośna',round:3}]},
 {id:'z-tw',title:'Turniej Wschodni',type:'Turniej',date:'12.09.2026',city:'Biała Podlaska',place:'Hala Sportowa',done:true,format:'3 × 2 min',desc:'',
  bouts:[{a:'muslim',b:'krzysztof',note:'Finał',main:true,winner:'a',method:'Decyzja jednogłośna',round:3},{a:'dominik',b:'radoslaw',note:'Półfinał',winner:'a',method:'TKO (kopnięcia na nogi)',round:2,time:'1:50'}]}
],
srednia:[
 {id:'sr-rcz',title:'Regional Cup — zima',type:'Turniej',date:'06.02.2027',city:'Białystok',place:'Hala Sportowa',featured:true,format:'2 × 2 min',desc:'Turniej regionalny z udziałem czołówki rankingu. Rustam Ażyjew broni bilansu bez porażki.',
  bouts:[{a:'rustam',b:'bartekst',note:'Walka wieczoru',main:true},{a:'lukasz',b:'natan'},{a:'jakubk',b:'adamn'}]},
 {id:'sr-l4',title:'Liga Średnia — runda 4',type:'Liga',date:'13.03.2027',city:'Poznań',place:'Hala Sportowa',format:'2 × 2 min',desc:'',
  bouts:[{a:'maks',b:'wojciech',note:'Walka wieczoru',main:true},{a:'jankow',b:'mateuszl'},{a:'filipk',b:'kamilw'}]},
 {id:'sr-l3',title:'Liga Średnia — runda 3',type:'Liga',date:'21.11.2026',city:'Luboń',place:'Hala Sportowa',done:true,format:'2 × 2 min',desc:'',
  bouts:[{a:'rustam',b:'lukasz',note:'Walka wieczoru',main:true,winner:'a',method:'Decyzja jednogłośna',round:2},{a:'bartekst',b:'jankow',winner:'a',method:'TKO (przerwanie sędziego)',round:2,time:'1:33'}]},
 {id:'sr-rcj',title:'Regional Cup — jesień',type:'Turniej',date:'26.09.2026',city:'Toruń',place:'Hala Sportowa',done:true,format:'2 × 2 min',desc:'',
  bouts:[{a:'rustam',b:'piotr',note:'Finał',main:true,winner:'a',method:'Poddanie (duszenie zza pleców)',round:1,time:'1:48'},{a:'natan',b:'kamilw',note:'Półfinał',winner:'a',method:'Decyzja jednogłośna',round:2}]}
],
amat:[
 {id:'a-pk9',title:'Pierwszy Krok 9',type:'Turniej',date:'16.01.2027',city:'Warszawa',place:'Hala OSiR Bemowo',featured:true,format:'2 × 2 min · formuła light',desc:'Turniej dla zawodników z pierwszego roku startów. Kaski i ochraniacze obowiązkowe, bez ciosów w parterze.',
  bouts:[{a:'ibragim',b:'szymonz',note:'Walka wieczoru · rewanż',main:true},{a:'leon',b:'bartekn'},{a:'franek',b:'kacperl'}]},
 {id:'a-an6',title:'Amatorska Noc 6',type:'Gala',date:'27.02.2027',city:'Rymanów',place:'Hala Sportowa',format:'2 × 2 min · formuła light',desc:'',
  bouts:[{a:'oliwierm',b:'kubaw',note:'Walka wieczoru',main:true},{a:'igors',b:'adamg'},{a:'michalp',b:'tomekk'}]},
 {id:'a-pk8',title:'Pierwszy Krok 8',type:'Turniej',date:'28.11.2026',city:'Łomża',place:'Hala Sportowa',done:true,format:'2 × 2 min · formuła light',desc:'',
  bouts:[{a:'ibragim',b:'szymonz',note:'Walka wieczoru',main:true,winner:'a',method:'Decyzja jednogłośna',round:2},{a:'leon',b:'kacperl',winner:'a',method:'Poddanie (trójkąt nogami)',round:2,time:'1:05'}]},
 {id:'a-an5',title:'Amatorska Noc 5',type:'Gala',date:'17.10.2026',city:'Kielce',place:'Hala Sportowa',done:true,format:'2 × 2 min · formuła light',desc:'',
  bouts:[{a:'bartekn',b:'igors',note:'Walka wieczoru',main:true,winner:'a',method:'Decyzja niejednogłośna',round:2},{a:'franek',b:'filipa',winner:'a',method:'Poddanie (duszenie ramieniem)',round:1,time:'1:37'}]}
]};

const NEWS={
pro:[
 {id:'n-p1',date:'14.12.2026',tag:'Kwalifikacje ME',title:'Durst kontra Jusupow. Jedna walka, jedno miejsce w Belgradzie',
  lead:'Ostatni etap kwalifikacji do Mistrzostw Europy odbędzie się 23 stycznia na Torwarze. W kategorii −56 kg nie będzie drabinki — o wyjeździe zdecyduje jedna walka.',
  body:['Po Etapie 1 w Dubaju w kategorii −56 kg zostało dwóch kandydatów do jedynego miejsca w kadrze na ME: Adrian Durst z Flow Academy i Zelimchan Jusupow z Borz Team. Obaj wygrali swoje drabinki, więc sztab kadry zdecydował o bezpośrednim pojedynku w Warszawie.','Durst to aktualny mistrz Polski juniorów i od października reprezentant kraju. Jusupow jest niepokonany (10-0), a po zmianie kategorii z −52 kg od razu objął prowadzenie w rankingu.','„Obaj świetnie czują się w zapasach, więc spodziewamy się bardzo wyrównanej walki na pełnym dystansie” — mówi trener kadry juniorów.','Walka zakontraktowana jest na trzy rundy po trzy minuty w formule juniorskiej. Ważenie dzień wcześniej, limit 56,0 kg.'],people:['adrian','zelimchan']},
 {id:'n-p2',date:'22.11.2026',tag:'Dubaj',title:'Etap 1 za nami. Durst i Jusupow wygrywają w Dubaju',
  lead:'Obaj Polacy w kategorii −56 kg wygrali swoje walki eliminacyjne i awansowali do decydującego Etapu 2.',
  body:['Adrian Durst pokonał Gruzina Tornike Gelaszwilego jednogłośną decyzją. Dwie z trzech rund rozstrzygnął w parterze, w trzeciej spokojnie kontrolował dystans w stójce.','Zelimchan Jusupow skończył walkę z Azerem Davudem Hasanowem już w drugiej rundzie — gilotyną po próbie obalenia rywala.','Ponieważ Polska ma w tej kategorii tylko jedno miejsce na ME, o wyjeździe zdecyduje bezpośrednia walka obu zawodników 23 stycznia w Warszawie.'],people:['adrian','zelimchan']},
 {id:'n-p3',date:'03.11.2026',tag:'Kadra',title:'Adrian Durst z powołaniem do kadry narodowej juniorów',
  lead:'Złoto mistrzostw Polski dało zawodnikowi Flow Academy miejsce w reprezentacji i start w kwalifikacjach do ME.',
  body:['Sztab kadry ogłosił listę powołanych na sezon 2026/27. W kategorii −56 kg znaleźli się Adrian Durst, Oskar Wiśniewski oraz Zelimchan Jusupow, który po mistrzostwach przeszedł z −52 kg.','Pierwszym sprawdzianem będzie listopadowy turniej w Dubaju, będący Etapem 1 kwalifikacji do Mistrzostw Europy.'],people:['adrian','oskar','zelimchan']},
 {id:'n-p4',date:'01.11.2026',tag:'Ranking',title:'Jusupow po zmianie wagi od razu na szczycie −56 kg',
  lead:'Wygrana z Igorem Duszą na Junior Clash 12 wystarczyła, by mistrz Polski z −52 kg objął prowadzenie w rankingu.',
  body:['Jusupow kontrolował walkę w parterze przez większość trzech rund i wygrał na kartach wszystkich sędziów. Dla Duszy to pierwsza porażka od marca 2025 roku.','W nowym rankingu Adrian Durst awansował na 2. miejsce, a Oskar Wiśniewski spadł na trzecie.'],people:['zelimchan','igor']},
 {id:'n-p5',date:'12.10.2026',tag:'Mistrzostwa Polski',title:'Durst mistrzem Polski juniorów. Wiśniewski przegrywa niejednogłośnie',
  lead:'Zawodnik Flow Academy wygrał turniej w kategorii −56 kg, pokonując w półfinale Krystiana Smurzyńskiego, a w finale Oskara Wiśniewskiego.',
  body:['Półfinał Durst zakończył w drugiej rundzie trójkątem nogami. Finał był najbardziej wyrównaną walką turnieju — Wiśniewski wygrał pierwszą rundę w stójce, ale w dwóch kolejnych Durst przeniósł walkę do parteru.','Sędziowie punktowali 29:28, 29:28, 28:29.'],people:['adrian','oskar']}
],
semi:[
 {id:'n-s1',date:'10.12.2026',tag:'Semi Pro Challenge 3',title:'Umarow i Nowak zawalczą o pierwszy pas ligi SEMI',lead:'Rewanż za listopadową walkę z Białegostoku odbędzie się 13 lutego w Łodzi.',
  body:['W listopadzie Chasan Umarow wygrał z Kacprem Nowakiem jednogłośną decyzją i przejął pierwsze miejsce w rankingu. Liga zdecydowała, że to właśnie oni zawalczą o pierwszy w historii pas SEMI.','Zwycięzca ma zapewnione miejsce w lidze PRO od przyszłego sezonu.'],people:['chasan','kacper']},
 {id:'n-s2',date:'08.11.2026',tag:'Wyniki',title:'Umarow nowym liderem rankingu SEMI',lead:'Zawodnik Borz Team pokonał Kacpra Nowaka na gali w Białymstoku.',
  body:['Umarow kontrolował walkę w parterze przez większość trzech rund i wygrał na kartach wszystkich sędziów. Dla Nowaka to druga porażka w karierze.','W pozostałych walkach Szymon Kamiński poddał Daniela Nowaczenkę, a Abdul-Rachman Temirow zatrzymał Patryka Górskiego w pierwszej rundzie.'],people:['chasan','kacper','temirow']}
],
zaaw:[
 {id:'n-z1',date:'09.12.2026',tag:'Krajowy Ranking Open',title:'Sokołowski kontra Wachajew o pierwsze miejsce',lead:'Lider i wicelider rankingu zmierzą się 30 stycznia w Częstochowie.',
  body:['Adam Sokołowski prowadzi w rankingu od początku sezonu, ale Muslim Wachajew wygrał dwa ostatnie turnieje i traci do niego tylko jedno miejsce.','Na karcie także Tomek Jankowski z Dominikiem Watuszką i Kuba Malinowski z Krzysztofem Łaguną.'],people:['adams','muslim']},
 {id:'n-z2',date:'25.10.2026',tag:'Wyniki',title:'Wachajew poddaje Jankowskiego kimurą',lead:'Zawodnik Kaukaz Fight Club wygrał walkę wieczoru Advanced Clash 7 w Radomiu.',
  body:['Wachajew obalił rywala w pierwszych sekundach drugiej rundy i z pozycji bocznej założył kimurę. W co-main evencie Adam Sokołowski wypunktował Kacpra Ofianewskiego.'],people:['muslim','tomekj']}
],
srednia:[
 {id:'n-sr1',date:'22.11.2026',tag:'Wyniki',title:'Ażyjew wciąż bez porażki',lead:'W walce wieczoru 3. rundy ligi pokonał dotychczasowego lidera, Łukasza Godłozę.',
  body:['Pojedynek dwóch zapaśników rozstrzygnęły obalenia — Ażyjew miał ich pięć, Godłoza jedno. Po tej wygranej zawodnik Borz Team jest nowym liderem rankingu (5-0).'],people:['rustam','lukasz']},
 {id:'n-sr2',date:'01.12.2026',tag:'Zapisy',title:'Ruszyły zapisy na Regional Cup — zima',lead:'Turniej odbędzie się 6 lutego w Białymstoku. Zgłoszenia przez kluby do 20 stycznia.',
  body:['Walka wieczoru: Rustam Ażyjew – Bartek Stefaniak. Organizatorzy zapowiadają też dodatkowe walki dla zawodników spoza pierwszej dziesiątki rankingu.']}
],
amat:[
 {id:'n-a1',date:'29.11.2026',tag:'Wyniki',title:'Dadajew wygrywa w Łomży',lead:'Ibragim Dadajew pokonał Szymona Zielińskiego i objął prowadzenie w rankingu ligi amatorskiej.',
  body:['Przed własną publicznością zawodnik Wajnach Sport wygrał obie rundy na kartach wszystkich sędziów. Leon Majewski z Kraken BJJ poddał Kacpra Lisa trójkątem.'],people:['ibragim','szymonz']},
 {id:'n-a2',date:'11.12.2026',tag:'Pierwszy Krok 9',title:'Rewanż Dadajew – Zieliński w walce wieczoru',lead:'16 stycznia w Warszawie. Zieliński chce odzyskać pierwsze miejsce w rankingu.',
  body:['Na karcie także dwie walki niepokonanych: Leon Majewski z Bartkiem Nowakiem i Franek Lewicki z Kacprem Lisem.'],people:['ibragim','szymonz']}
]};

const QPATH=[{t:'Etap 1',s:'Dubaj · 21 lis',ev:'p-q1'},{t:'Etap 2',s:'Warszawa · 23 sty',ev:'p-q2'},{t:'ME Juniorów',s:'Belgrad · kwi 2027',ev:'p-me'}];

const POOL=['Aleksander Witkowski','Bartłomiej Kaczmarek','Cyprian Michalak','Dominik Zawadzki','Emil Jaworski','Fabian Sikora','Gabriel Baran','Hubert Szczepański','Ignacy Rutkowski','Julian Michalski','Karol Wróblewski','Krzysztof Adamczyk','Maciej Dudek','Marcel Nowakowski','Mikołaj Zalewski','Nikodem Wieczorek','Oliwer Jabłoński','Patryk Majewski','Piotr Olszewski','Remigiusz Stępień','Sebastian Malinowski','Stanisław Dąbrowski','Tymon Pawłowski','Wiktor Górecki','Wojciech Krawczyk','Borys Sawicki','Damian Ostrowski','Eryk Kalinowski','Filip Czarnecki','Gracjan Sobczak','Igor Kaczmarczyk','Jakub Bielecki','Kamil Szulc','Ksawery Wilk','Marcin Kowalczyk','Natan Borkowski','Oskar Głowacki','Przemek Urban','Szymon Laskowski','Tobiasz Kurek','Wiktor Kołodziej','Ali Chadżijew','Umar Bakajew','Said Isajew','Adam Gajrbekow','Bartosz Pietrzyk','Konrad Lis','Maksym Kowalenko'];
const KO_M=['TKO (ciosy)','TKO (przerwanie sędziego)','TKO (kopnięcia na nogi)','TKO (ciosy w parterze)','TKO (przewaga)'];
const SUB_M=['Poddanie (duszenie zza pleców)','Poddanie (gilotyna)','Poddanie (dźwignia na łokieć)','Poddanie (trójkąt nogami)','Poddanie (kimura)','Poddanie (duszenie ramieniem)','Poddanie (balacha)'];
const DEC_M=['Decyzja jednogłośna','Decyzja jednogłośna','Decyzja niejednogłośna','Decyzja większościowa'];

/* ============================ NARZĘDZIA ============================ */
const $=s=>document.querySelector(s);
const MON=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paź','lis','gru'];
const MONN=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
function pd(s){const[d,m,y]=s.split('.').map(Number);return new Date(y,m-1,d)}
function fd(d){return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear()}
function nice(s){const d=pd(s);return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()}
function niceRange(e){if(!e.dateEnd)return nice(e.date);const a=pd(e.date),b=pd(e.dateEnd);return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${MON[b.getMonth()]} ${b.getFullYear()}`:`${nice(e.date)} – ${nice(e.dateEnd)}`}
function daysTo(s){
 const today=new Date();
 today.setHours(0,0,0,0);
 return Math.round((pd(s)-today)/864e5);
}
function countdown(s){
 const n=daysTo(s);
 if(n<0)return 'termin minął';
 if(n===0)return 'dziś';
 if(n===1)return 'jutro';
 return `za ${n} dni`;
}
function countdownLabel(date){
 return `<span data-countdown="${date}">${countdown(date)}</span>`;
}
if(typeof window!=='undefined'){
 let timer;
 function syncCountdowns(){
  clearTimeout(timer);
  document.querySelectorAll('[data-countdown]').forEach(label=>{
   label.textContent=countdown(label.dataset.countdown);
  });
  const midnight=new Date();
  midnight.setHours(24,0,0,0);
  timer=setTimeout(syncCountdowns,Math.max(1,midnight.getTime()-Date.now()));
 }
 window.addEventListener('pageshow',syncCountdowns);
 window.addEventListener('focus',syncCountdowns);
 document.addEventListener('visibilitychange',syncCountdowns);
 syncCountdowns();
}
function pl(n,a,b,c){const m10=n%10,m100=n%100;if(n===1)return a;if(m10>=2&&m10<=4&&(m100<12||m100>14))return b;return c}
function ini(n){const p=n.split(' ');return(p[0][0]+(p.length>1?p[p.length-1][0]:'')).toUpperCase()}
function kg(w){return w.toFixed(1).replace('.',',')}
function rec(f){return f.wins+'-'+f.losses}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l')}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=hash(seed);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function cat(m){return m.startsWith('Decyzja')?'DEC':m.startsWith('Poddanie')?'SUB':'KO'}
function rtime(r,rl){const s=20+Math.floor(r()*(rl*60-25));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
const byDate=(a,b)=>pd(a.date)-pd(b.date);
const byDateDesc=(a,b)=>pd(b.date)-pd(a.date);

/* ============================ INDEKSY ============================ */
const ALL=[],BY_ID={},BY_NAME={};
ORDER.forEach(lg=>FIGHTERS[lg].forEach(f=>{f.league=lg;ALL.push(f);BY_ID[f.id]=f;BY_NAME[f.name]=f}));
const EV_BY_ID={};
ORDER.forEach(lg=>EVENTS[lg].forEach(e=>{e.league=lg;EV_BY_ID[e.id]=e}));

function styleOf(s){const m=s[0];if(m==='Zapasy')return'Zapaśnik';if(m==='BJJ')return'Grappler';if(m==='Kickboxing'||m==='Muay Thai')return'Stójkowicz';return'Wszechstronny'}
ALL.forEach(f=>{
 const r=rng('attr'+f.id),c=CLUB[f.club];
 f.city=f.city||c.city+(c.district?' ('+c.district+')':'');
 f.reach=f.reach||f.height+Math.round(r()*5-1);
 f.stance=f.stance||(r()<.74?'Klasyczna':'Odwrotna');
 f.style=f.style||styleOf(f.sports);
});

/* rejestr walk: ręcznie wpisane historie + wyniki wydarzeń */
const LOG=new Map();
function addLog(a,b,winner,method,round,event,date,time,cc){
 const key=date+'|'+[a,b].sort().join('|');
 if(LOG.has(key))return;
 const lgA=BY_NAME[a]?LEAGUES[BY_NAME[a].league]:LEAGUES.pro;
 if(!time)time=cat(method)==='DEC'?lgA.rl+':00':rtime(rng(key),lgA.rl);
 LOG.set(key,{a,b,winner,method,round,event,date,time,cc});
}
ALL.filter(f=>f.fights).forEach(f=>f.fights.forEach(x=>addLog(f.name,x[1],x[0]==='W'?f.name:x[1],x[2],x[3],x[4],x[5],x[6],x[7])));
ORDER.forEach(lg=>EVENTS[lg].forEach(e=>e.bouts.forEach(b=>{
 if(!b.winner)return;
 const A=side(b.a),B=side(b.b);
 addLog(A.name,B.name,b.winner==='a'?A.name:B.name,b.method,b.round,b.note&&e.bouts.length>1&&/Finał|Półfinał/.test(b.note)?e.title+' · '+b.note.replace(/ · .*/,'').replace(/ −56 kg/,''):e.title,b.date||e.date,b.time,A.cc!=='PL'?A.cc:B.cc!=='PL'?B.cc:undefined);
})));

function side(x){
 if(typeof x==='string'){const f=BY_ID[x],c=CLUB[f.club];return{f,name:f.name,rec:rec(f),color:c.color,club:c.name,cc:'PL'}}
 return{f:null,name:x.name,rec:x.rec||'',color:'#666',club:x.club||'',cc:x.cc||'PL'};
}

const HIST={};
function fightHistory(f){
 if(HIST[f.id])return HIST[f.id];
 const lg=LEAGUES[f.league];
 const list=[];
 LOG.forEach(e=>{
  if(e.a!==f.name&&e.b!==f.name)return;
  const opp=e.a===f.name?e.b:e.a;
  list.push({r:e.winner===f.name?'W':'L',opp,oppF:BY_NAME[opp]||null,method:e.method,round:e.round,time:e.time,event:e.event,date:e.date,cc:BY_NAME[opp]?null:e.cc});
 });
 const w=Math.max(0,f.wins-list.filter(x=>x.r==='W').length);
 const l=Math.max(0,f.losses-list.filter(x=>x.r==='L').length);
 if(w+l>0){
  const r=rng('gen'+f.id);
  const res=shuffle([...Array(w).fill('W'),...Array(l).fill('L')],r);
  const used=new Set(list.map(x=>x.opp));
  let d=new Date(pd(lg.last).getTime()-Math.floor(r()*25)*864e5);
  let pK=.22,pS=.24;
  if(f.sports.includes('BJJ'))pS+=.16;
  if(f.sports.includes('Zapasy'))pS+=.06;
  if(f.sports.includes('Kickboxing')||f.sports.includes('Muay Thai'))pK+=.16;
  if(f.league==='amat')pK=.03;
  if(f.league==='srednia')pK*=.6;
  res.forEach(rr=>{
   let opp;do{opp=pick(r,POOL)}while(used.has(opp)&&used.size<POOL.length);used.add(opp);
   const x=r();const m=x<pK?pick(r,KO_M):x<pK+pS?pick(r,SUB_M):pick(r,DEC_M);
   const dec=cat(m)==='DEC';
   const ser=pick(r,lg.evPool);
   const n=Math.max(1,Math.round((d-new Date(2024,5,1))/(70*864e5)));
   const ev=/Puchar|Open|Cup/.test(ser)?ser+' '+d.getFullYear():ser+' '+n;
   list.push({r:rr,opp,oppF:null,method:m,round:dec?lg.rounds:1+Math.floor(r()*lg.rounds),time:dec?lg.rl+':00':rtime(r,lg.rl),event:ev,date:fd(d),gen:true});
   d=new Date(d.getTime()-(35+Math.floor(r()*42))*864e5);
  });
 }
 list.sort(byDateDesc);
 HIST[f.id]=list;return list;
}
function stats(f){
 const h=fightHistory(f),wins=h.filter(x=>x.r==='W');
 const ko=wins.filter(x=>cat(x.method)==='KO').length,sub=wins.filter(x=>cat(x.method)==='SUB').length,dec=wins.length-ko-sub;
 let streak=0;const st=h[0]?h[0].r:null;for(const x of h){if(x.r===st)streak++;else break}
 return{ko,sub,dec,streak,st,form:h.slice(0,5),finish:wins.length?Math.round((ko+sub)/wins.length*100):0};
}
function streakTxt(s){if(!s.st)return'—';return s.st==='W'?`${s.streak} ${pl(s.streak,'wygrana','wygrane','wygranych')}`:`${s.streak} ${pl(s.streak,'porażka','porażki','porażek')}`}
function ranked(lg){return FIGHTERS[lg].slice().sort((a,b)=>a.rank-b.rank)}
function nextBout(f){
 for(const e of Object.values(EV_BY_ID).filter(e=>!e.done).sort(byDate)){
  const b=e.bouts.find(b=>b.a===f.id||b.b===f.id);if(b)return{e,b};
 }return null;
}
function autoBio(f){
 const c=CLUB[f.club],st=stats(f);
 const s={'Zapaśnik':'Opiera się na zapasach — szuka obaleń i kontroli z góry','Grappler':'Najlepiej czuje się w parterze, groźny z pleców i z dosiadu','Stójkowicz':'Preferuje walkę w stójce, dobrze pracuje na dystansie i w kontrach','Wszechstronny':'Wszechstronny zawodnik, płynnie łączy stójkę z parterem'}[f.style];
 let t=`Zawodnik klubu ${c.name} (${c.city}). ${s}.`;
 if(f.wins+f.losses===0)t+=' Debiut w lidze jeszcze przed nim.';
 else if(st.st==='W'&&st.streak>=3)t+=` Ma na koncie serię ${st.streak} wygranych z rzędu.`;
 else if(st.finish>=60&&f.wins>=2)t+=` ${st.finish}% zwycięstw kończy przed czasem.`;
 else if(st.st==='L')t+=' Ostatnią walkę przegrał i szuka powrotu na zwycięską ścieżkę.';
 return t;
}

/* ============================ UI ATOMY ============================ */


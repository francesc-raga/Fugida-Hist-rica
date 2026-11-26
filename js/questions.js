// Banc de preguntes (la primera opció de cada pregunta és la correcta; es barregen en temps d'execució)
const QUESTIONS = [
  // 0 · PREHISTÒRIA
  [
    { q: "Quin és el període més antic i més llarg de la Prehistòria?", o: ["El Paleolític", "El Neolític", "L'Edat del Bronze", "El Mesolític"] },
    { q: "Quin canvi fonamental defineix el Neolític?", o: ["L'aparició de l'agricultura i la ramaderia", "La invenció de l'escriptura", "L'ús generalitzat del ferro", "La construcció de les primeres ciutats emmurallades d'Europa"] },
    { q: "Quin esdeveniment marca convencionalment el final de la Prehistòria?", o: ["La invenció de l'escriptura", "La domesticació del gos", "La construcció de megàlits", "La fi de l'última glaciació"] },
    { q: "Com s'anomena la cova de Cantàbria famosa per les seves pintures de bisons?", o: ["Altamira", "Lascaux", "Chauvet", "Atapuerca"] },
    { q: "A quina regió van sorgir l'agricultura i la ramaderia cap al 9000 aC?", o: ["Al Creixent Fèrtil (Pròxim Orient)", "A la península Ibèrica", "A Escandinàvia", "A l'Amèrica del Nord"] },
    { q: "Com vivien els grups humans del Paleolític?", o: ["Com a nòmades caçadors-recol·lectors", "Com a agricultors sedentaris", "Com a comerciants marítims", "En grans ciutats emmurallades"] },
    { q: "Quin monument megalític consisteix en una gran pedra vertical clavada a terra?", o: ["El menhir", "El dolmen", "El cromlec", "El talaiot"] },
    { q: "Què és un dolmen?", o: ["Una construcció funerària de lloses verticals cobertes per una llosa horitzontal", "Una pedra vertical solitària", "Un cercle de pedres", "Un poblat fortificat"] },
    { q: "Quin metall es va començar a treballar primer a l'Edat dels Metalls?", o: ["El coure", "El ferro", "L'acer", "L'alumini"] },
    { q: "El bronze és un aliatge de coure i...", o: ["Estany", "Ferro", "Plata", "Plom"] },
    { q: "Quina espècie humana va conviure amb l'Homo sapiens a Europa fins fa uns 40.000 anys?", o: ["L'Homo neanderthalensis", "L'Homo habilis", "L'Australopithecus", "L'Homo erectus"] },
    { q: "Quin jaciment de Burgos ha proporcionat restes humanes de més de 800.000 anys?", o: ["Atapuerca", "Altamira", "Tautavel", "Olduvai"] },
    { q: "Quin animal va ser el primer a ser domesticat per l'ésser humà?", o: ["El gos", "El cavall", "La gallina", "El gat"] },
    { q: "Quin famós cromlec d'Anglaterra està format per grans pedres disposades en cercle?", o: ["Stonehenge", "Carnac", "Newgrange", "Göbekli Tepe"] },
    { q: "On es troba la Roca dels Moros, amb pintures rupestres d'art llevantí?", o: ["Al Cogul (les Garrigues)", "A Montserrat", "A Tossa de Mar", "A la Vall d'Aran"] },
    { q: "Quina eina de pedra tallada per les dues cares és típica del Paleolític inferior?", o: ["El bifaç", "La falç", "L'arada", "La destral de bronze"] },
    { q: "Com s'anomena el període de transició entre el Paleolític i el Neolític?", o: ["El Mesolític", "El Calcolític", "L'Edat del Ferro", "L'Holocè mitjà"] },
  ],
  // 1 · HISTÒRIA ANTIGA
  [
    { q: "Quin riu va fer possible la civilització egípcia?", o: ["El Nil", "El Tigris", "L'Eufrates", "L'Indus"] },
    { q: "Quin sistema d'escriptura utilitzaven els antics egipcis als monuments?", o: ["Els jeroglífics", "L'escriptura cuneïforme", "L'alfabet llatí", "Les runes"] },
    { q: "Per a quin faraó es va construir la Gran Piràmide de Gizeh?", o: ["Kheops", "Tutankamon", "Ramsès II", "Akhenaton"] },
    { q: "Quina civilització va inventar l'escriptura cuneïforme?", o: ["Els sumeris de Mesopotàmia", "Els egipcis", "Els grecs", "Els fenicis"] },
    { q: "Quin any es considera tradicionalment el final de l'Edat Antiga?", o: ["476 dC, amb la caiguda de l'Imperi romà d'Occident", "1492, amb l'arribada a Amèrica", "753 aC, amb la fundació de Roma", "313 dC, amb l'Edicte de Milà"] },
    { q: "Segons la tradició, en quin any es va fundar Roma?", o: ["753 aC", "476 dC", "44 aC", "1000 aC"] },
    { q: "Quina polis grega és considerada el bressol de la democràcia?", o: ["Atenes", "Esparta", "Corint", "Tebes"] },
    { q: "Quin poble navegant va difondre l'alfabet per la Mediterrània?", o: ["Els fenicis", "Els ibers", "Els celtes", "Els hitites"] },
    { q: "Quin emperador va permetre el culte cristià amb l'Edicte de Milà (313)?", o: ["Constantí", "Neró", "August", "Calígula"] },
    { q: "Qui va ser el primer emperador de Roma?", o: ["August (Octavi)", "Juli Cèsar", "Trajà", "Ròmul"] },
    { q: "Quin nom tenia la ciutat romana que avui és Tarragona?", o: ["Tàrraco", "Bàrcino", "Empòrion", "Ilerda"] },
    { q: "Com s'anomenava la colònia grega fundada a l'Empordà?", o: ["Empòrion", "Tàrraco", "Cartago Nova", "Gerunda"] },
    { q: "Quin rei de Babilònia va fer redactar un dels primers codis de lleis escrits?", o: ["Hammurabi", "Nabucodonosor", "Darios", "Sargon"] },
    { q: "Quin procés feien servir els egipcis per conservar els cossos dels difunts?", o: ["La momificació", "La incineració", "L'enterrament en dòlmens", "La congelació"] },
    { q: "Quins pobles habitaven la costa mediterrània peninsular abans de l'arribada dels romans?", o: ["Els ibers", "Els visigots", "Els vikings", "Els àrabs"] },
    { q: "Com s'anomenen les guerres entre Roma i Cartago?", o: ["Guerres Púniques", "Guerres Mèdiques", "Guerra del Peloponès", "Guerres de les Gàl·lies"] },
    { q: "Quin general cartaginès va travessar els Alps amb elefants?", o: ["Hanníbal", "Juli Cèsar", "Alexandre el Gran", "Escipió"] },
  ],
  // 2 · EDAT MITJANA
  [
    { q: "Quin sistema basat en els vincles de vassallatge va predominar a l'Edat Mitjana?", o: ["El feudalisme", "El capitalisme", "La democràcia", "L'absolutisme"] },
    { q: "Quins eren els tres estaments de la societat feudal?", o: ["Noblesa, clergat i pagesia", "Reis, burgesos i esclaus", "Patricis, plebeus i esclaus", "Obrers, burgesos i aristòcrates"] },
    { q: "Què era un feu?", o: ["Un territori cedit pel senyor a un vassall a canvi de fidelitat", "Un impost per a l'Església", "Un tipus d'armadura", "Un mercat setmanal"] },
    { q: "En quin any van entrar els musulmans a la península Ibèrica?", o: ["711", "476", "1492", "1066"] },
    { q: "Quin estil artístic té arcs de mig punt, murs gruixuts i poques finestres?", o: ["El romànic", "El gòtic", "El barroc", "El neoclàssic"] },
    { q: "Quin estil va introduir l'arc apuntat, la volta de creueria i els grans vitralls?", o: ["El gòtic", "El romànic", "El Renaixement", "El modernisme"] },
    { q: "Qui va ser coronat emperador el dia de Nadal de l'any 800?", o: ["Carlemany", "Otó I", "Guifré el Pilós", "Clodoveu"] },
    { q: "A quin comte de Barcelona s'atribueix, segons la llegenda, l'origen de les quatre barres?", o: ["Guifré el Pilós", "Jaume I", "Ramon Berenguer IV", "Pere el Gran"] },
    { q: "Quin rei va conquerir Mallorca (1229) i València (1238)?", o: ["Jaume I el Conqueridor", "Pere el Cerimoniós", "Alfons el Magnànim", "Ferran el Catòlic"] },
    { q: "Quina epidèmia va matar una gran part de la població europea a mitjan segle XIV?", o: ["La pesta negra", "La grip espanyola", "El còlera", "La verola"] },
    { q: "Quin esdeveniment de 1453 s'utilitza sovint per marcar el final de l'Edat Mitjana?", o: ["La caiguda de Constantinoble en mans dels otomans", "La mort de Carlemany", "La primera croada", "La signatura de la Carta Magna"] },
    { q: "Com s'anomenaven les expedicions militars cristianes per conquerir Terra Santa?", o: ["Croades", "Ràtzies", "Almogàvers", "Mesnades"] },
    { q: "Quina institució catalana es va crear el 1359 a les Corts de Cervera?", o: ["La Diputació del General (Generalitat)", "El Consell de Cent", "El Parlament Europeu", "La Reial Audiència"] },
    { q: "En quin espai dels monestirs es copiaven i il·lustraven els manuscrits?", o: ["A l'scriptorium", "Al claustre", "Al refetor", "A la sala capitular"] },
    { q: "Com s'anomenaven les associacions d'artesans d'un mateix ofici?", o: ["Gremis", "Sindicats", "Corts", "Mesnades"] },
    { q: "Com s'anomenava el pagès lligat a la terra del senyor que no la podia abandonar?", o: ["Serf", "Burgès", "Cavaller", "Abat"] },
    { q: "Quina crònica medieval va dictar el rei Jaume I?", o: ["El Llibre dels fets", "Tirant lo Blanc", "El Cantar de mio Cid", "La Divina Comèdia"] },
  ],
  // 3 · EDAT MODERNA
  [
    { q: "En quin any va arribar Cristòfor Colom a Amèrica?", o: ["1492", "1453", "1517", "1588"] },
    { q: "Qui va desenvolupar la impremta de tipus mòbils a Europa cap al 1450?", o: ["Johannes Gutenberg", "Leonardo da Vinci", "Galileu Galilei", "Martí Luter"] },
    { q: "Quin moviment cultural va recuperar els models de l'antiguitat clàssica i l'humanisme?", o: ["El Renaixement", "El barroc", "El romanticisme", "El gòtic"] },
    { q: "Qui va pintar la Gioconda?", o: ["Leonardo da Vinci", "Miquel Àngel", "Rafael", "Velázquez"] },
    { q: "Qui va iniciar la Reforma protestant el 1517 amb les seves 95 tesis?", o: ["Martí Luter", "Joan Calví", "Enric VIII", "Erasme de Rotterdam"] },
    { q: "Quina expedició va completar la primera volta al món (1519-1522)?", o: ["La de Magalhães i Elcano", "La de Colom", "La de Vasco da Gama", "La de James Cook"] },
    { q: "Quin sistema polític concentra tot el poder en el rei, com amb Lluís XIV de França?", o: ["L'absolutisme", "El feudalisme", "La democràcia parlamentària", "La república"] },
    { q: "Quina guerra va acabar per als catalans amb la caiguda de Barcelona l'11 de setembre de 1714?", o: ["La Guerra de Successió", "La Guerra dels Segadors", "La Guerra dels Trenta Anys", "La Guerra del Francès"] },
    { q: "Quin rei va promulgar els Decrets de Nova Planta?", o: ["Felip V", "Carles II", "Felip II", "Ferran VII"] },
    { q: "Quina revolta va començar el 1640 amb el Corpus de Sang?", o: ["La Guerra dels Segadors", "La Revolució Gloriosa", "La Guerra del Francès", "La revolta dels remences"] },
    { q: "Quin científic va defensar l'heliocentrisme i va ser jutjat per la Inquisició el 1633?", o: ["Galileu Galilei", "Isaac Newton", "Nicolau Copèrnic", "Johannes Kepler"] },
    { q: "Quin estil del segle XVII es caracteritza pel dramatisme, el moviment i els contrastos de llum?", o: ["El barroc", "El Renaixement", "El romànic", "L'impressionisme"] },
    { q: "Quin moviment del segle XVIII defensava la raó i criticava l'absolutisme?", o: ["La Il·lustració", "El romanticisme", "La Contrareforma", "L'humanisme"] },
    { q: "Quin tractat de 1659 va cedir el Rosselló i part de la Cerdanya a França?", o: ["El Tractat dels Pirineus", "El Tractat d'Utrecht", "La Pau de Westfàlia", "El Tractat de Tordesillas"] },
    { q: "Quin tractat de 1494 va repartir les noves terres entre Castella i Portugal?", o: ["El Tractat de Tordesillas", "El Tractat d'Utrecht", "El Tractat dels Pirineus", "El Tractat de Versalles"] },
    { q: "Quin pintor barroc va pintar Las Meninas?", o: ["Diego Velázquez", "Francisco de Goya", "El Greco", "Rembrandt"] },
    { q: "Quin esdeveniment de 1789 marca el final de l'Edat Moderna?", o: ["La Revolució Francesa", "La independència dels Estats Units", "La caiguda de Napoleó", "La Pau d'Utrecht"] },
  ],
  // 4 · EDAT CONTEMPORÀNIA
  [
    { q: "Quina fortalesa-presó va ser presa pel poble de París el 14 de juliol de 1789?", o: ["La Bastilla", "Versalles", "El Louvre", "Notre-Dame"] },
    { q: "Quin lema va popularitzar la Revolució Francesa?", o: ["Llibertat, igualtat, fraternitat", "Déu, pàtria i rei", "Pau, pa i treball", "Ordre i progrés"] },
    { q: "En quin any es va coronar Napoleó Bonaparte emperador dels francesos?", o: ["1804", "1789", "1815", "1848"] },
    { q: "En quina batalla de 1815 va ser derrotat definitivament Napoleó?", o: ["Waterloo", "Austerlitz", "Trafalgar", "Verdun"] },
    { q: "A quin país va començar la Revolució Industrial?", o: ["La Gran Bretanya", "França", "Alemanya", "Itàlia"] },
    { q: "Quina màquina, perfeccionada per James Watt, va ser clau en la Revolució Industrial?", o: ["La màquina de vapor", "El motor elèctric", "El motor de gasolina", "La turbina eòlica"] },
    { q: "Quina va ser la primera línia de ferrocarril de la península Ibèrica (1848)?", o: ["Barcelona–Mataró", "Madrid–Aranjuez", "Barcelona–Girona", "Bilbao–Santander"] },
    { q: "Qui van escriure el Manifest Comunista (1848)?", o: ["Karl Marx i Friedrich Engels", "Lenin i Trotski", "Adam Smith i David Ricardo", "Bakunin i Proudhon"] },
    { q: "Com s'anomena el moviment de recuperació de la llengua i la cultura catalanes al segle XIX?", o: ["La Renaixença", "La Il·lustració", "El noucentisme", "La Reforma"] },
    { q: "Quin fet va desencadenar la Primera Guerra Mundial el 1914?", o: ["L'assassinat de l'arxiduc Francesc Ferran a Sarajevo", "La invasió de Polònia", "L'atac a Pearl Harbor", "La caiguda del mur de Berlín"] },
    { q: "En quin any va acabar la Segona Guerra Mundial?", o: ["1945", "1918", "1939", "1950"] },
    { q: "Durant quins anys va tenir lloc la Guerra Civil espanyola?", o: ["1936-1939", "1914-1918", "1898-1901", "1939-1945"] },
    { q: "De quin moviment artístic va ser Antoni Gaudí una gran figura?", o: ["El modernisme", "El barroc", "El neoclassicisme", "El cubisme"] },
    { q: "En quin any va caure el mur de Berlín?", o: ["1989", "1961", "1945", "1991"] },
    { q: "Quina indústria va ser el motor de la industrialització catalana al segle XIX?", o: ["La tèxtil (amb les colònies industrials)", "La siderúrgica", "L'automobilística", "L'electrònica"] },
    { q: "Com s'anomenen les barreres improvisades als carrers durant les revolucions de 1830 i 1848?", o: ["Barricades", "Trinxeres", "Muralles", "Empalissades"] },
    { q: "Quina revolució de 1917 va portar els bolxevics al poder?", o: ["La Revolució Russa", "La Revolució Francesa", "La Revolució Gloriosa", "La Revolució dels Clavells"] },
  ],
];

// Preguntes addicionals per a cada etapa (normalitzades automàticament)
const EXTRA_QUESTIONS = {
  "prehistoria": [
    {
      "id": "pre_01",
      "pregunta": "Quin fet marca l'inici de la Prehistòria?",
      "opcions": [
        "L'aparició dels primers homínids",
        "La invenció de l'escriptura",
        "El descobriment de l'agricultura",
        "La caiguda de l'Imperi Romà"
      ],
      "correcta": 0
    },
    {
      "id": "pre_02",
      "pregunta": "Quin esdeveniment posa fi a la Prehistòria i dona pas a la Història?",
      "opcions": [
        "El domini del foc",
        "L'aparició de l'escriptura",
        "La construcció dels primers poblats",
        "L'ús del ferro"
      ],
      "correcta": 1
    },
    {
      "id": "pre_03",
      "pregunta": "Quines són les tres grans etapes de la Prehistòria en ordre cronològic?",
      "opcions": [
        "Neolític, Paleolític i Edat dels Metalls",
        "Edat dels Metalls, Paleolític i Neolític",
        "Paleolític, Neolític i Edat dels Metalls",
        "Paleolític, Edat del Bronze i Edat Antiga"
      ],
      "correcta": 2
    },
    {
      "id": "pre_04",
      "pregunta": "Com era l'economia dels grups humans durant el Paleolític?",
      "opcions": [
        "Productora, basada en l'agricultura",
        "Industrial i comercial",
        "Ramadera i artesanal",
        "Depredadora, basada en la caça, la pesca i la recol·lecció"
      ],
      "correcta": 3
    },
    {
      "id": "pre_05",
      "pregunta": "Per què els humans del Paleolític eren nòmades?",
      "opcions": [
        "Perquè es desplaçaven buscant aliment i seguint els ramats d'animals",
        "Perquè fugien constantment d'altres tribus",
        "Perquè comerciaven amb ciutats llunyanes",
        "Perquè no sabien construir cap mena d'abric"
      ],
      "correcta": 0
    },
    {
      "id": "pre_06",
      "pregunta": "Quin va ser el descobriment més important del Paleolític per escalfar-se, cuinar i protegir-se?",
      "opcions": [
        "La roda",
        "El domini del foc",
        "La ceràmica",
        "L'arada"
      ],
      "correcta": 1
    },
    {
      "id": "pre_07",
      "pregunta": "Amb quina tècnica fabricaven les eines de pedra al Paleolític?",
      "opcions": [
        "Fonent la pedra en forns",
        "Polint la pedra amb sorra i aigua",
        "Tallant i colpejant la pedra (com el sílex) per treure'n tall",
        "Esculpint-la amb cisells de bronze"
      ],
      "correcta": 2
    },
    {
      "id": "pre_08",
      "pregunta": "Quina característica tenen les pintures rupestres del Paleolític (com les d'Altamira)?",
      "opcions": [
        "Són figures humanes molt esquemàtiques i d'un sol color",
        "Representen escenes agrícoles i de dansa",
        "Són dibuixos geomètrics fets a l'aire lliure",
        "Representen animals aïllats de manera molt realista i policroma"
      ],
      "correcta": 3
    },
    {
      "id": "pre_09",
      "pregunta": "Què va suposar la Revolució Neolítica?",
      "opcions": [
        "L'aparició de l'agricultura i la ramaderia (economia productora)",
        "El descobriment de la metal·lúrgia del ferro",
        "La invenció de la vela per navegar",
        "L'extinció dels dinosaures"
      ],
      "correcta": 0
    },
    {
      "id": "pre_10",
      "pregunta": "Quina va ser la conseqüència directa de l'aparició de l'agricultura al Neolític?",
      "opcions": [
        "L'augment del nomadisme",
        "El sedentarisme i la creació dels primers poblats estables",
        "L'abandonament de les eines de pedra",
        "La desaparició del comerç"
      ],
      "correcta": 1
    },
    {
      "id": "pre_11",
      "pregunta": "Quins dos invents tècnics són propis del Neolític?",
      "opcions": [
        "L'espasa de ferro i el carro de guerra",
        "El papir i la tinta",
        "La ceràmica i el teler (teixits)",
        "La moneda i la brúixola"
      ],
      "correcta": 2
    },
    {
      "id": "pre_12",
      "pregunta": "Com són les pintures rupestres de la zona llevantina (Neolític)?",
      "opcions": [
        "Policromes i sense presència humana",
        "Esculpides en marbre blanc",
        "Pintades exclusivament amb pintura blava",
        "Esquemàtiques, monocromes i mostren escenes de grups humans caçant o ballant"
      ],
      "correcta": 3
    },
    {
      "id": "pre_13",
      "pregunta": "Quin és l'ordre cronològic correcte de l'Edat dels Metalls?",
      "opcions": [
        "Edat del Coure, Edat del Bronze i Edat del Ferro",
        "Edat del Ferro, Edat del Coure i Edat del Bronze",
        "Edat del Bronze, Edat del Ferro i Edat del Coure",
        "Edat de l'Or, Edat de la Plata i Edat del Coure"
      ],
      "correcta": 0
    },
    {
      "id": "pre_14",
      "pregunta": "Quins tres invents de l'Edat dels Metalls van impulsar el transport i l'agricultura?",
      "opcions": [
        "La impremta, la pólvora i el timó",
        "La roda, la vela i l'arada",
        "El molí de vent, l'estrep i la ferradura",
        "La màquina de vapor, el telègraf i el ferrocarril"
      ],
      "correcta": 1
    },
    {
      "id": "pre_15",
      "pregunta": "Què és un dolmen?",
      "opcions": [
        "Una cabana circular feta de fang i palla",
        "Una eina de sílex per tallar carn",
        "Un monument megalític format per pedres verticals cobertes per una llosa horitzontal",
        "Una pintura feta sobre ossos d'animals"
      ],
      "correcta": 2
    },
    {
      "id": "pre_16",
      "pregunta": "Quina funció tenien principalment els dòlmens?",
      "opcions": [
        "Servien d'habitatge per al cap de la tribu",
        "Eren magatzems per guardar el gra de la collita",
        "Eren torres de vigilància contra animals salvatges",
        "Eren tombes col·lectives (monuments funeraris)"
      ],
      "correcta": 3
    },
    {
      "id": "pre_17",
      "pregunta": "Com s'anomena el monument megalític format per una sola pedra llarga clavada verticalment a terra?",
      "opcions": [
        "Menhir",
        "Cromlec",
        "Talaiot",
        "Ziggurat"
      ],
      "correcta": 0
    },
    {
      "id": "pre_18",
      "pregunta": "A quina espècie humana pertanyem tots els éssers humans actuals?",
      "opcions": [
        "Homo habilis",
        "Homo sapiens",
        "Homo erectus",
        "Australopithecus"
      ],
      "correcta": 1
    },
    {
      "id": "pre_19",
      "pregunta": "Per què és famós el jaciment arqueològic d'Atapuerca (Burgos)?",
      "opcions": [
        "Perquè hi ha les piràmides més antigues d'Europa",
        "Perquè s'hi va inventar l'escriptura cuneïforme",
        "Perquè s'hi han trobat les restes d'homínids més antigues d'Europa occidental (Homo antecessor)",
        "Perquè era la capital de l'Imperi Romà a Hispània"
      ],
      "correcta": 2
    },
    {
      "id": "pre_20",
      "pregunta": "Amb què es relacionen les petites escultures femenines del Paleolític anomenades 'Venus'?",
      "opcions": [
        "Amb retrats de reines egípcies",
        "Amb joguines per als infants",
        "Amb monedes per al comerç",
        "Amb el culte a la fertilitat i la maternitat"
      ],
      "correcta": 3
    },
    {
      "id": "pre_21",
      "pregunta": "On va sorgir per primera vegada el Neolític fa uns 10.000 anys?",
      "opcions": [
        "Al Creixent Fèrtil (Pròxim Orient)",
        "A la península Escandinava",
        "A les illes Britàniques",
        "A Austràlia"
      ],
      "correcta": 0
    },
    {
      "id": "pre_22",
      "pregunta": "Quins van ser els primers cereals que es van conrear al Pròxim Orient?",
      "opcions": [
        "El blat de moro i la patata",
        "El blat i l'ordi",
        "L'arròs i el cacau",
        "El tomàquet i el gira-sol"
      ],
      "correcta": 1
    },
    {
      "id": "pre_23",
      "pregunta": "Quins són els monuments megalítics característics de la cultura talaiòtica de Mallorca i Menorca?",
      "opcions": [
        "Piràmides, esfinxs i obeliscs",
        "Aqüeductes, amfiteatres i termes",
        "Talaiots, taules i navetes",
        "Castells, muralles i catedrals"
      ],
      "correcta": 2
    },
    {
      "id": "pre_24",
      "pregunta": "Quin aliatge s'obté barrejant coure i estany?",
      "opcions": [
        "L'acer",
        "El ferro forjat",
        "El llautó",
        "El bronze"
      ],
      "correcta": 3
    },
    {
      "id": "pre_25",
      "pregunta": "Com es va transformar la societat amb l'aparició d'excedents agrícoles i dels metalls?",
      "opcions": [
        "Va aparèixer l'especialització del treball i les primeres desigualtats socials",
        "Tothom feia exactament les mateixes tasques",
        "Van desaparèixer tots els poblats",
        "Es va prohibir el comerç entre tribus"
      ],
      "correcta": 0
    }
  ],
  "historia_antiga": [
    {
      "id": "ant_01",
      "pregunta": "Quines van ser les dues grans civilitzacions fluvials més antigues?",
      "opcions": [
        "Grècia i Roma",
        "Mesopotàmia i Egipte",
        "Cartago i Fenícia",
        "Ibers i Celtes"
      ],
      "correcta": 1
    },
    {
      "id": "ant_02",
      "pregunta": "Entre quins dos rius es va desenvolupar la civilització de Mesopotàmia?",
      "opcions": [
        "Nil i Jordà",
        "Tíber i Po",
        "Tigris i Eufrates",
        "Ebre i Guadalquivir"
      ],
      "correcta": 2
    },
    {
      "id": "ant_03",
      "pregunta": "Com s'anomena el sistema d'escriptura sobre tauletes d'argila inventat a Mesopotàmia?",
      "opcions": [
        "Escriptura jeroglífica",
        "Alfabet llatí",
        "Escriptura gòtica",
        "Escriptura cuneïforme"
      ],
      "correcta": 3
    },
    {
      "id": "ant_04",
      "pregunta": "Què és el Codi d'Hammurabi?",
      "opcions": [
        "Un dels primers conjunts de lleis escrites de la història (Mesopotàmia)",
        "Un llibre de receptes de cuina egípcia",
        "Un tractat de pau entre Grècia i Pèrsia",
        "Un mapa de l'Imperi Romà"
      ],
      "correcta": 0
    },
    {
      "id": "ant_05",
      "pregunta": "Quin riu era essencial per a l'agricultura i la vida de l'Antic Egipte?",
      "opcions": [
        "El riu Eufrates",
        "El riu Nil",
        "El riu Danubi",
        "El riu Rin"
      ],
      "correcta": 1
    },
    {
      "id": "ant_06",
      "pregunta": "Com s'anomenava el sobirà de l'Antic Egipte, considerat un déu vivent?",
      "opcions": [
        "Emperador",
        "Cònsol",
        "Faraó",
        "Califa"
      ],
      "correcta": 2
    },
    {
      "id": "ant_07",
      "pregunta": "Quina funció tenien les grans piràmides de Gizeh (Keops, Kefren i Micerí)?",
      "opcions": [
        "Eren palaus on vivia la família reial",
        "Eren mercats per vendre blat",
        "Eren fortaleses militars contra els romans",
        "Eren tombes monumentals per als faraons"
      ],
      "correcta": 3
    },
    {
      "id": "ant_08",
      "pregunta": "Per què els antics egipcis momificaven els cossos dels difunts?",
      "opcions": [
        "Per conservar el cos intacte per a la vida després de la mort",
        "Per evitar epidèmies a les ciutats",
        "Per estudiar anatomia humana",
        "Per poder-los exposar als museus"
      ],
      "correcta": 0
    },
    {
      "id": "ant_09",
      "pregunta": "Com s'anomenaven les ciutats-estat independents de l'Antiga Grècia?",
      "opcions": [
        "Províncies",
        "Polis",
        "Feus",
        "Comtats"
      ],
      "correcta": 1
    },
    {
      "id": "ant_10",
      "pregunta": "Quina polis grega és considerada el bressol de la democràcia?",
      "opcions": [
        "Esparta",
        "Troia",
        "Atenes",
        "Tebes"
      ],
      "correcta": 2
    },
    {
      "id": "ant_11",
      "pregunta": "Quina era la plaça pública on es reunien els ciutadans i es feia mercat a les ciutats gregues?",
      "opcions": [
        "El fòrum",
        "El coliseu",
        "La termòpila",
        "L'àgora"
      ],
      "correcta": 3
    },
    {
      "id": "ant_12",
      "pregunta": "Què era l'acròpoli d'una ciutat grega?",
      "opcions": [
        "La part alta i emmurallada de la ciutat on hi havia els temples principals",
        "El port comercial de la ciutat",
        "El barri on vivien els esclaus",
        "L'estadi on se celebraven les curses de carros"
      ],
      "correcta": 0
    },
    {
      "id": "ant_13",
      "pregunta": "Quin rei de Macedònia va crear un immens imperi que s'estenia des de Grècia fins a l'Índia?",
      "opcions": [
        "Juli Cèsar",
        "Alexandre el Gran",
        "Pericles",
        "Leònides"
      ],
      "correcta": 1
    },
    {
      "id": "ant_14",
      "pregunta": "Quines són les tres grans etapes de la història de l'Antiga Roma en ordre cronològic?",
      "opcions": [
        "Imperi, República i Monarquia",
        "República, Monarquia i Imperi",
        "Monarquia, República i Imperi",
        "Democràcia, Oligarquia i Tirania"
      ],
      "correcta": 2
    },
    {
      "id": "ant_15",
      "pregunta": "Quina institució dirigia la política exterior i les finances durant la República Romana?",
      "opcions": [
        "L'Assemblea de Plebeus",
        "El Faraó",
        "El Consell d'Ancians d'Esparta",
        "El Senat"
      ],
      "correcta": 3
    },
    {
      "id": "ant_16",
      "pregunta": "Quins eren els dos grans grups socials d'homes lliures a Roma?",
      "opcions": [
        "Patricis i plebeus",
        "Senyors feudals i serfs",
        "Burgesos i proletaris",
        "Clergat i noblesa"
      ],
      "correcta": 0
    },
    {
      "id": "ant_17",
      "pregunta": "Contra quina potència va lluitar Roma a les Guerres Púniques (amb generals com Hanníbal)?",
      "opcions": [
        "Egipte",
        "Cartago",
        "Macedònia",
        "Pèrsia"
      ],
      "correcta": 1
    },
    {
      "id": "ant_18",
      "pregunta": "Qui es va convertir en el primer emperador de Roma l'any 27 aC?",
      "opcions": [
        "Neró",
        "Constantí",
        "Octavi August",
        "Ròmul"
      ],
      "correcta": 2
    },
    {
      "id": "ant_19",
      "pregunta": "Com s'anomena el procés pel qual els pobles conquerits van adoptar la llengua (llatí) i les lleis de Roma?",
      "opcions": [
        "Hel·lenització",
        "Cristianització",
        "Feudalització",
        "Romanització"
      ],
      "correcta": 3
    },
    {
      "id": "ant_20",
      "pregunta": "Quina construcció romana servia per transportar aigua potable fins a les ciutats?",
      "opcions": [
        "Aqüeducte",
        "Amfiteatre",
        "Termes",
        "Arc de triomf"
      ],
      "correcta": 0
    },
    {
      "id": "ant_21",
      "pregunta": "Quins dos grans grups de pobles preromans habitaven la península Ibèrica abans de l'arribada dels romans?",
      "opcions": [
        "Vikings i francs",
        "Ibers i celtes",
        "Visigots i musulmans",
        "Grecs i etruscs"
      ],
      "correcta": 1
    },
    {
      "id": "ant_22",
      "pregunta": "Quina ciutat catalana va ser una de les capitals provincials més importants de la Hispània romana?",
      "opcions": [
        "Girona (Gerunda)",
        "Lleida (Ilerda)",
        "Tarragona (Tàrraco)",
        "Badalona (Baetulo)"
      ],
      "correcta": 2
    },
    {
      "id": "ant_23",
      "pregunta": "Quin emperador romà va legalitzar el cristianisme amb l'Edicte de Milà l'any 313?",
      "opcions": [
        "Calígula",
        "Trajà",
        "Marc Aureli",
        "Constantí"
      ],
      "correcta": 3
    },
    {
      "id": "ant_24",
      "pregunta": "Com anomenaven els romans els pobles situats fora de les fronteres de l'Imperi?",
      "opcions": [
        "Bàrbars",
        "Patricis",
        "Ciutadans",
        "Senadors"
      ],
      "correcta": 0
    },
    {
      "id": "ant_25",
      "pregunta": "En quin any va caure l'Imperi Romà d'Occident, fet que marca el final de l'Edat Antiga?",
      "opcions": [
        "Any 711 dC",
        "Any 476 dC",
        "Any 1492 dC",
        "Any 44 aC"
      ],
      "correcta": 1
    }
  ],
  "edat_mitjana": [
    {
      "id": "mit_01",
      "pregunta": "Com s'anomenava l'Imperi Romà d'Orient que va sobreviure fins al 1453?",
      "opcions": [
        "Imperi Carolingi",
        "Imperi Otomà",
        "Imperi Bizantí",
        "Regne Visigot"
      ],
      "correcta": 2
    },
    {
      "id": "mit_02",
      "pregunta": "Quina era la capital de l'Imperi Bizantí?",
      "opcions": [
        "Roma",
        "Atenes",
        "Alexandria",
        "Constantinoble"
      ],
      "correcta": 3
    },
    {
      "id": "mit_03",
      "pregunta": "Qui va ser el profeta fundador de la religió islàmica al segle VII?",
      "opcions": [
        "Mahoma",
        "Abraham",
        "Moisès",
        "Averrois"
      ],
      "correcta": 0
    },
    {
      "id": "mit_04",
      "pregunta": "Com s'anomena el llibre sagrat de l'islam?",
      "opcions": [
        "La Bíblia",
        "L'Alcorà",
        "La Torà",
        "El Codi de Justinià"
      ],
      "correcta": 1
    },
    {
      "id": "mit_05",
      "pregunta": "Què és l'Hègira (any 622), que marca l'inici del calendari musulmà?",
      "opcions": [
        "La conquesta de Jerusalem",
        "La construcció de la mesquita de Còrdova",
        "La fugida de Mahoma de la Meca a Medina",
        "La mort de Carlemany"
      ],
      "correcta": 2
    },
    {
      "id": "mit_06",
      "pregunta": "Quin rei dels francs va ser coronat emperador l'any 800 i va intentar reconstruir l'imperi d'Occident?",
      "opcions": [
        "Clodoveu",
        "Lluís XIV",
        "Guillem el Conqueridor",
        "Carlemany"
      ],
      "correcta": 3
    },
    {
      "id": "mit_07",
      "pregunta": "Quins eren els tres estaments de la societat feudal europea?",
      "opcions": [
        "Noblesa, clergat i treballadors (pagesos/serfs)",
        "Patricis, plebeus i esclaus",
        "Burgesia, proletariat i aristocràcia",
        "Faraons, escribes i artesans"
      ],
      "correcta": 0
    },
    {
      "id": "mit_08",
      "pregunta": "Què era un feu a l'Edat Mitjana?",
      "opcions": [
        "Un impost que pagaven els comerciants als ports",
        "Les terres que un senyor cedia a un vassall a canvi de fidelitat i suport militar",
        "El castell on vivia exclusivament el rei",
        "Una arma usada pels cavallers"
      ],
      "correcta": 1
    },
    {
      "id": "mit_09",
      "pregunta": "Com s'anomenaven els pagesos medievals que estaven lligats a la terra i no la podien abandonar sense permís del senyor?",
      "opcions": [
        "Vassalls",
        "Gremis",
        "Serfs",
        "Burgesos"
      ],
      "correcta": 2
    },
    {
      "id": "mit_10",
      "pregunta": "En quin any van entrar els musulmans a la península Ibèrica derrotant els visigots?",
      "opcions": [
        "Any 476",
        "Any 1492",
        "Any 800",
        "Any 711"
      ],
      "correcta": 3
    },
    {
      "id": "mit_11",
      "pregunta": "Com s'anomenava el territori de la península Ibèrica sota domini musulmà?",
      "opcions": [
        "Al-Àndalus",
        "Hispània",
        "Marca Hispànica",
        "Septimània"
      ],
      "correcta": 0
    },
    {
      "id": "mit_12",
      "pregunta": "Què era la Marca Hispànica creada per l'Imperi Carolingi?",
      "opcions": [
        "Una moneda d'or usada a Barcelona",
        "Una franja fronterera fortificada al sud dels Pirineus per frenar els musulmans",
        "Un tractat de comerç amb Itàlia",
        "El palau dels reis visigots a Toledo"
      ],
      "correcta": 1
    },
    {
      "id": "mit_13",
      "pregunta": "Quin comte de Barcelona del segle IX va unir diversos comtats catalans i va iniciar una dinastia hereditària?",
      "opcions": [
        "Jaume I",
        "Ramon Berenguer IV",
        "Guifré el Pilós",
        "Pere el Gran"
      ],
      "correcta": 2
    },
    {
      "id": "mit_14",
      "pregunta": "Quin rei de la Corona d'Aragó va conquerir Mallorca i València al segle XIII?",
      "opcions": [
        "Alfons el Magnànim",
        "Ferran el Catòlic",
        "Martí l'Humà",
        "Jaume I el Conqueridor"
      ],
      "correcta": 3
    },
    {
      "id": "mit_15",
      "pregunta": "Quines són les característiques principals de l'arquitectura romànica (segles XI-XII)?",
      "opcions": [
        "Murs gruixuts, arcs de mig punt, finestres petites i interior fosc",
        "Grans finestrals amb vitralls i molta llum",
        "Columnes dòriques i frontons triangulars",
        "Ús del ferro i el vidre com a materials principals"
      ],
      "correcta": 0
    },
    {
      "id": "mit_16",
      "pregunta": "Quins elements arquitectònics van permetre construir catedrals gòtiques més altes i lluminoses?",
      "opcions": [
        "La cúpula de formigó i l'arc de mig punt",
        "L'arc apuntat (ogival), la volta de creueria i els arcbotants",
        "Les bigues de fusta i les parets de tova",
        "Les columnes salomòniques i els frontons partits"
      ],
      "correcta": 1
    },
    {
      "id": "mit_17",
      "pregunta": "Què eren els gremis a les ciutats medievals?",
      "opcions": [
        "Grups de mercenaris que defensaven els castells",
        "Consells de nobles que elegien el Papa",
        "Associacions d'artesans d'un mateix ofici que regulaven la producció i els preus",
        "Ordes militars que anaven a les Croades"
      ],
      "correcta": 2
    },
    {
      "id": "mit_18",
      "pregunta": "Quina malaltia va provocar una catàstrofe demogràfica a Europa a partir de l'any 1348?",
      "opcions": [
        "La grip espanyola",
        "La verola",
        "El còlera",
        "La Pesta Negra"
      ],
      "correcta": 3
    },
    {
      "id": "mit_19",
      "pregunta": "Com s'anomenaven els barris on vivien les comunitats jueves a les ciutats catalanes medievals?",
      "opcions": [
        "Calls",
        "Morerias",
        "Raval",
        "Burgs"
      ],
      "correcta": 0
    },
    {
      "id": "mit_20",
      "pregunta": "Quin era l'objectiu de les Croades organitzades pels papes i reis europeus?",
      "opcions": [
        "Conquerir el continent americà",
        "Recuperar Terra Santa (Jerusalem) del domini musulmà",
        "Expulsar els vikings d'Anglaterra",
        "Unificar Alemanya i Itàlia"
      ],
      "correcta": 1
    },
    {
      "id": "mit_21",
      "pregunta": "Què eren les Corts a la Corona d'Aragó?",
      "opcions": [
        "Els tribunals de la Inquisició",
        "Les festes que se celebraven als palaus",
        "Assemblees convocades pel rei on participaven la noblesa, el clergat i les ciutats",
        "Els exèrcits formats pels pagesos"
      ],
      "correcta": 2
    },
    {
      "id": "mit_22",
      "pregunta": "Quina va ser la capital del Califat d'Al-Àndalus al segle X, famosa per la seva gran mesquita?",
      "opcions": [
        "Granada",
        "Sevilla",
        "Saragossa",
        "Còrdova"
      ],
      "correcta": 3
    },
    {
      "id": "mit_23",
      "pregunta": "Quins dos regnes europeus es van enfrontar a la Guerra dels Cent Anys (1337-1453)?",
      "opcions": [
        "França i Anglaterra",
        "Castella i Portugal",
        "Aragó i França",
        "Alemanya i Polònia"
      ],
      "correcta": 0
    },
    {
      "id": "mit_24",
      "pregunta": "Quin va ser l'últim regne musulmà de la península Ibèrica, conquerit pels Reis Catòlics el 1492?",
      "opcions": [
        "El Regne de Toledo",
        "El Regne nassarita de Granada",
        "La Taifa de València",
        "El Regne de Múrcia"
      ],
      "correcta": 1
    },
    {
      "id": "mit_25",
      "pregunta": "Quin fet de l'any 1453 se sol utilitzar (juntament amb el 1492) per marcar el final de l'Edat Mitjana?",
      "opcions": [
        "El naixement de Cristòfor Colom",
        "La signatura de la Carta Magna",
        "La conquesta de Constantinoble pels turcs otomans",
        "L'inici de la Revolució Industrial"
      ],
      "correcta": 2
    }
  ],
  "edat_moderna": [
    {
      "id": "mod_01",
      "pregunta": "Quin esdeveniment de 1492 marca habitualment l'inici de l'Edat Moderna?",
      "opcions": [
        "La Revolució Francesa",
        "La invenció de la màquina de vapor",
        "La caiguda de l'Imperi Romà",
        "L'arribada de Cristòfor Colom a Amèrica"
      ],
      "correcta": 3
    },
    {
      "id": "mod_02",
      "pregunta": "Quina característica defineix l'Humanisme dels segles XV i XVI?",
      "opcions": [
        "L'antropocentrisme (l'ésser humà com a centre) i la recuperació de la cultura clàssica",
        "El teocentrisme absolut i el rebuig de la ciència",
        "La defensa de la dictadura del proletariat",
        "El retorn a la vida nòmada"
      ],
      "correcta": 0
    },
    {
      "id": "mod_03",
      "pregunta": "Quin invent de Johannes Gutenberg (cap al 1440) va permetre difondre ràpidament les idees humanistes?",
      "opcions": [
        "El telègraf",
        "La impremta de tipus mòbils",
        "El telescopi",
        "La brúixola magnètica"
      ],
      "correcta": 1
    },
    {
      "id": "mod_04",
      "pregunta": "En quin país va néixer el moviment artístic del Renaixement al segle XV?",
      "opcions": [
        "Anglaterra",
        "Alemanya",
        "Itàlia (especialment a Florència)",
        "França"
      ],
      "correcta": 2
    },
    {
      "id": "mod_05",
      "pregunta": "Quin artista renaixentista va pintar 'La Gioconda' (Mona Lisa) i 'L'Últim Sopar'?",
      "opcions": [
        "Rafael Sanzio",
        "Donatello",
        "Sandro Botticelli",
        "Leonardo da Vinci"
      ],
      "correcta": 3
    },
    {
      "id": "mod_06",
      "pregunta": "Qui va pintar els frescos de la volta de la Capella Sixtina i va esculpir el 'David'?",
      "opcions": [
        "Miquel Àngel Buonarroti",
        "Diego Velázquez",
        "Rembrandt",
        "El Greco"
      ],
      "correcta": 0
    },
    {
      "id": "mod_07",
      "pregunta": "Què va establir el Tractat de Tordesillas (1494) entre Castella i Portugal?",
      "opcions": [
        "La unió dels dos regnes sota un sol rei",
        "El repartiment de les terres descobertes i per descobrir mitjançant un meridià",
        "La prohibició del comerç d'espècies amb l'Índia",
        "La creació de la Unió Europea"
      ],
      "correcta": 1
    },
    {
      "id": "mod_08",
      "pregunta": "Qui va iniciar l'expedició que va fer la primera volta al món (completada per Juan Sebastián Elcano el 1522)?",
      "opcions": [
        "Vasco da Gama",
        "Amerigo Vespucci",
        "Fernão de Magalhães",
        "Hernán Cortés"
      ],
      "correcta": 2
    },
    {
      "id": "mod_09",
      "pregunta": "Quins dos grans imperis precolombins van ser conquerits per Hernán Cortés i Francisco Pizarro?",
      "opcions": [
        "Maies i Olmeques",
        "Sioux i Apatxes",
        "Guaranís i Maputxes",
        "Asteques i Inques"
      ],
      "correcta": 3
    },
    {
      "id": "mod_10",
      "pregunta": "Qui va iniciar la Reforma Protestant a Alemanya l'any 1517 criticant la venda d'indulgències?",
      "opcions": [
        "Martí Luter",
        "Joan Calví",
        "Erasme de Rotterdam",
        "Ignasi de Loiola"
      ],
      "correcta": 0
    },
    {
      "id": "mod_11",
      "pregunta": "Com va respondre l'Església catòlica a l'expansió del protestantisme?",
      "opcions": [
        "Acceptant totes les tesis de Luter",
        "Convocant el Concili de Trento i impulsant la Contrareforma",
        "Traslladant el Papa a Londres",
        "Dissolent tots els ordes religiosos"
      ],
      "correcta": 1
    },
    {
      "id": "mod_12",
      "pregunta": "Quin monarca anglès va trencar amb el Papa de Roma i va crear l'Església Anglicana?",
      "opcions": [
        "Ricard Cor de Lleó",
        "Carles I d'Anglaterra",
        "Enric VIII",
        "Jordi III"
      ],
      "correcta": 2
    },
    {
      "id": "mod_13",
      "pregunta": "Quina teoria va formular l'astrònom Nicolau Copèrnic al segle XVI?",
      "opcions": [
        "La teoria de la relativitat",
        "La teoria geocèntrica (la Terra és el centre de l'univers)",
        "La llei de la gravitació universal",
        "La teoria heliocèntrica (la Terra i els planetes giren al voltant del Sol)"
      ],
      "correcta": 3
    },
    {
      "id": "mod_14",
      "pregunta": "Què és la monarquia absoluta?",
      "opcions": [
        "Un sistema on el rei concentra tots els poders (legislatiu, executiu i judicial) per dret diví",
        "Un sistema on el rei és elegit cada quatre anys pels ciutadans",
        "Un govern dirigit per un parlament democràtic",
        "Una república sense rei ni noblesa"
      ],
      "correcta": 0
    },
    {
      "id": "mod_15",
      "pregunta": "Quin rei de França va ser el màxim representant de l'absolutisme, conegut com el 'Rei Sol'?",
      "opcions": [
        "Napoleó Bonaparte",
        "Lluís XIV",
        "Francesc I",
        "Lluís XVI"
      ],
      "correcta": 1
    },
    {
      "id": "mod_16",
      "pregunta": "Quin estil artístic del segle XVII es caracteritza pel moviment, el dramatisme i el contrast de llums?",
      "opcions": [
        "El Romànic",
        "El Neoclassicisme",
        "El Barroc",
        "El Cubisme"
      ],
      "correcta": 2
    },
    {
      "id": "mod_17",
      "pregunta": "Qui va pintar l'obra mestra del Barroc espanyol 'Las Meninas'?",
      "opcions": [
        "Francisco de Goya",
        "Pablo Picasso",
        "Salvador Dalí",
        "Diego Velázquez"
      ],
      "correcta": 3
    },
    {
      "id": "mod_18",
      "pregunta": "Quin conflicte va enfrontar Catalunya amb la monarquia de Felip IV entre 1640 i 1652?",
      "opcions": [
        "La Guerra dels Segadors",
        "La Guerra del Francès",
        "La Guerra Carlina",
        "La Guerra dels Trenta Anys"
      ],
      "correcta": 0
    },
    {
      "id": "mod_19",
      "pregunta": "Què va perdre Catalunya arran del Tractat dels Pirineus (1659) entre Espanya i França?",
      "opcions": [
        "Les Illes Balears",
        "El Rosselló, el Conflent, el Vallespir, el Capcir i l'Alta Cerdanya",
        "La Vall d'Aran",
        "El Principat d'Andorra"
      ],
      "correcta": 1
    },
    {
      "id": "mod_20",
      "pregunta": "Per què va esclatar la Guerra de Successió Espanyola (1701-1714)?",
      "opcions": [
        "Per la independència de les colònies americanes",
        "Per l'invasió de Napoleó",
        "Per la mort sense descendència de Carles II i la disputa entre Felip d'Anjou i l'arxiduc Carles",
        "Per l'expulsió dels jueus"
      ],
      "correcta": 2
    },
    {
      "id": "mod_21",
      "pregunta": "Quina conseqüència van tenir els Decrets de Nova Planta de Felip V per a la Corona d'Aragó?",
      "opcions": [
        "Van ampliar l'autonomia de Catalunya i València",
        "Van instaurar la república federal",
        "Van convertir el català en l'única llengua oficial",
        "Van abolir les seves lleis i institucions pròpies, imposant les de Castella"
      ],
      "correcta": 3
    },
    {
      "id": "mod_22",
      "pregunta": "En quina data va caure la ciutat de Barcelona durant la Guerra de Successió (actual Diada Nacional)?",
      "opcions": [
        "11 de setembre de 1714",
        "23 d'abril de 1616",
        "14 d'abril de 1931",
        "12 d'octubre de 1492"
      ],
      "correcta": 0
    },
    {
      "id": "mod_23",
      "pregunta": "Com s'anomena el moviment intel·lectual del segle XVIII que defensava l'ús de la raó i la ciència?",
      "opcions": [
        "El Romanticisme",
        "La Il·lustració",
        "El Feudalisme",
        "L'Escolàstica"
      ],
      "correcta": 1
    },
    {
      "id": "mod_24",
      "pregunta": "Quin pensador il·lustrat va formular la teoria de la divisió de poders (legislatiu, executiu i judicial)?",
      "opcions": [
        "Voltaire",
        "Rousseau",
        "Montesquieu",
        "Maquiavel"
      ],
      "correcta": 2
    },
    {
      "id": "mod_25",
      "pregunta": "Què era el 'Despotisme Il·lustrat' al segle XVIII?",
      "opcions": [
        "Un sistema democràtic sense reis",
        "Una revolta dels pagesos contra els impostos",
        "La prohibició de tots els llibres científics",
        "El govern de monarques absoluts que aplicaven reformes per modernitzar el país sense donar poder al poble"
      ],
      "correcta": 3
    }
  ],
  "edat_contemporania": [
    {
      "id": "con_01",
      "pregunta": "Quin esdeveniment de 1789 marca l'inici de l'Edat Contemporània?",
      "opcions": [
        "La Revolució Francesa",
        "La Primera Guerra Mundial",
        "La Revolució Russa",
        "La caiguda del Mur de Berlín"
      ],
      "correcta": 0
    },
    {
      "id": "con_02",
      "pregunta": "Quin va ser el lema de la Revolució Francesa?",
      "opcions": [
        "Pau, pa i terra",
        "Llibertat, igualtat, fraternitat",
        "Tot per al poble, però sense el poble",
        "Déu, Pàtria i Rei"
      ],
      "correcta": 1
    },
    {
      "id": "con_03",
      "pregunta": "Quin fet simbolitza l'esclat popular de la Revolució Francesa el 14 de juliol de 1789?",
      "opcions": [
        "L'execució de Napoleó",
        "La signatura del Tractat de Versalles",
        "La presa de la presó de la Bastilla",
        "La coronació de Lluís XVI"
      ],
      "correcta": 2
    },
    {
      "id": "con_04",
      "pregunta": "Qui es va coronar emperador dels francesos el 1804 i va conquerir gran part d'Europa?",
      "opcions": [
        "Robespierre",
        "Lluís XVIII",
        "Charles de Gaulle",
        "Napoleó Bonaparte"
      ],
      "correcta": 3
    },
    {
      "id": "con_05",
      "pregunta": "En quina batalla de 1815 va ser derrotat definitivament Napoleó Bonaparte?",
      "opcions": [
        "Batalla de Waterloo",
        "Batalla de Trafalgar",
        "Batalla de Stalingrad",
        "Batalla del Bruc"
      ],
      "correcta": 0
    },
    {
      "id": "con_06",
      "pregunta": "Quin era l'objectiu del Congrés de Viena (1814-1815) després de la derrota de Napoleó?",
      "opcions": [
        "Estendre la democràcia per tot Europa",
        "Restaurar l'absolutisme i refer el mapa d'Europa",
        "Crear la Unió Europea",
        "Independitzar les colònies africanes"
      ],
      "correcta": 1
    },
    {
      "id": "con_07",
      "pregunta": "En quin país va començar la Primera Revolució Industrial a finals del segle XVIII?",
      "opcions": [
        "Espanya",
        "Rússia",
        "Gran Bretanya (Regne Unit)",
        "Itàlia"
      ],
      "correcta": 2
    },
    {
      "id": "con_08",
      "pregunta": "Quin invent perfeccionat per James Watt va ser el motor de la Primera Revolució Industrial?",
      "opcions": [
        "El motor d'explosió",
        "L'ordinador personal",
        "El reactor nuclear",
        "La màquina de vapor"
      ],
      "correcta": 3
    },
    {
      "id": "con_09",
      "pregunta": "Quines dues noves classes socials van sorgir arran de la Revolució Industrial?",
      "opcions": [
        "Burgesia industrial i proletariat (classe obrera)",
        "Senyors feudals i serfs",
        "Patricis i plebeus",
        "Clergat i artesans gremials"
      ],
      "correcta": 0
    },
    {
      "id": "con_10",
      "pregunta": "Quins dos grans estats europeus es van unificar entre 1870 i 1871 gràcies al nacionalisme?",
      "opcions": [
        "França i Espanya",
        "Itàlia i Alemanya",
        "Suècia i Noruega",
        "Grècia i Turquia"
      ],
      "correcta": 1
    },
    {
      "id": "con_11",
      "pregunta": "Què es va acordar a la Conferència de Berlín (1884-1885)?",
      "opcions": [
        "La fi de la Segona Guerra Mundial",
        "La creació de l'euro",
        "El repartiment colonial del continent africà entre les potències europees",
        "L'abolició de l'esclavitud a Amèrica"
      ],
      "correcta": 2
    },
    {
      "id": "con_12",
      "pregunta": "Quin fet va desencadenar l'inici de la Primera Guerra Mundial l'estiu de 1914?",
      "opcions": [
        "El bombardeig de Pearl Harbor",
        "La invasió de Polònia",
        "La caiguda de la Borsa de Nova York",
        "L'assassinat de l'arxiduc Francesc Ferran d'Àustria a Sarajevo"
      ],
      "correcta": 3
    },
    {
      "id": "con_13",
      "pregunta": "Com s'anomena el tractat de pau de 1919 que va imposar dures condicions i reparacions a Alemanya?",
      "opcions": [
        "Tractat de Versalles",
        "Tractat de Tordesillas",
        "Tractat de Roma",
        "Tractat d'Utrecht"
      ],
      "correcta": 0
    },
    {
      "id": "con_14",
      "pregunta": "Quin règim polític va enderrocar la Revolució Russa de 1917?",
      "opcions": [
        "La república democràtica",
        "L'autocràcia dels tsars (tsarisme)",
        "El règim nazi",
        "L'Imperi Napoleònic"
      ],
      "correcta": 1
    },
    {
      "id": "con_15",
      "pregunta": "Qui va liderar els bolxevics a la Revolució d'Octubre de 1917 a Rússia?",
      "opcions": [
        "Gorbatxov",
        "Nicolau II",
        "Lenin",
        "Mussolini"
      ],
      "correcta": 2
    },
    {
      "id": "con_16",
      "pregunta": "Què va provocar l'inici de la Gran Depressió econòmica mundial l'any 1929?",
      "opcions": [
        "L'esgotament del carbó a Europa",
        "La Guerra Freda",
        "La pujada del preu del petroli el 1973",
        "El crac de la Borsa de Nova York (Dijous Negre)"
      ],
      "correcta": 3
    },
    {
      "id": "con_17",
      "pregunta": "Quins líders totalitaris van governar Itàlia i Alemanya durant el període d'entreguerres?",
      "opcions": [
        "Benito Mussolini i Adolf Hitler",
        "Winston Churchill i Charles de Gaulle",
        "Franklin D. Roosevelt i Stalin",
        "Napoleó i Bismarck"
      ],
      "correcta": 0
    },
    {
      "id": "con_18",
      "pregunta": "Quin fet va provocar l'esclat de la Segona Guerra Mundial l'1 de setembre de 1939?",
      "opcions": [
        "L'atac a Pearl Harbor",
        "La invasió alemanya de Polònia",
        "La Revolució Cubana",
        "La construcció del Mur de Berlín"
      ],
      "correcta": 1
    },
    {
      "id": "con_19",
      "pregunta": "Com s'anomena l'extermini sistemàtic de sis milions de jueus per part de l'Alemanya nazi?",
      "opcions": [
        "L'Apartheid",
        "La Perestroika",
        "L'Holocaust (o Xoà)",
        "El Pla Marshall"
      ],
      "correcta": 2
    },
    {
      "id": "con_20",
      "pregunta": "Quina operació militar aliada del 6 de juny de 1944 (Dia D) va obrir un front occidental per alliberar Europa?",
      "opcions": [
        "La Batalla d'Anglaterra",
        "L'Operació Barbarroja",
        "La Guerra Llampec",
        "El Desembarcament de Normandia"
      ],
      "correcta": 3
    },
    {
      "id": "con_21",
      "pregunta": "Quines dues superpotències es van enfrontar durant la Guerra Freda (1947-1991)?",
      "opcions": [
        "Estats Units (EUA) i Unió Soviètica (URSS)",
        "Regne Unit i França",
        "Alemanya i Japó",
        "Espanya i Portugal"
      ],
      "correcta": 0
    },
    {
      "id": "con_22",
      "pregunta": "Quin mur construït el 1961 simbolitzava la divisió d'Europa en dos blocs fins a la seva caiguda el 1989?",
      "opcions": [
        "El Mur d'Adrià",
        "El Mur de Berlín",
        "La Gran Muralla",
        "La Línia Maginot"
      ],
      "correcta": 1
    },
    {
      "id": "con_23",
      "pregunta": "Amb quin tractat signat el 1957 es va crear la Comunitat Econòmica Europea (origen de la UE)?",
      "opcions": [
        "Tractat de Versalles",
        "Tractat dels Pirineus",
        "Tractat de Roma",
        "Tractat de Viena"
      ],
      "correcta": 2
    },
    {
      "id": "con_24",
      "pregunta": "En quin any va desaparèixer oficialment la Unió Soviètica (URSS)?",
      "opcions": [
        "1945",
        "1968",
        "1975",
        "1991"
      ],
      "correcta": 3
    },
    {
      "id": "con_25",
      "pregunta": "En quin any van entrar en circulació els bitllets i monedes d'euro a gran part de la Unió Europea?",
      "opcions": [
        "2002",
        "1986",
        "1957",
        "2010"
      ],
      "correcta": 0
    }
  ]
};

['prehistoria', 'historia_antiga', 'edat_mitjana', 'edat_moderna', 'edat_contemporania'].forEach((key, idx) => {
  for (const item of EXTRA_QUESTIONS[key]) {
    const correctOpt = item.opcions[item.correcta];
    const others = item.opcions.filter((_, i) => i !== item.correcta);
    QUESTIONS[idx].push({ q: item.pregunta, o: [correctOpt, ...others] });
  }
});

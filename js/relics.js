// Les 25 relíquies històriques (5 per etapa) amb icona, dada educativa i preguntes específiques
const RELIC_DEFS = [
  // 0 · PREHISTÒRIA
  [
    {
      id: 'bifac', icon: '🪨', name: 'Bifaç de sílex',
      desc: 'Eina de pedra tallada per les dues cares típica del Paleolític.',
      questions: [
        {
          q: 'Què era un bifaç de sílex i en quina etapa es va utilitzar principalment?',
          o: [
            'Una eina de pedra tallada per les dues cares típica del Paleolític',
            'Un recipient de fang cuit propi del Neolític',
            'Una moneda de bronze utilitzada en el comerç prehistòric',
            'Una pedra gegant clavada verticalment com a monument funerari',
          ],
        },
        {
          q: 'Per a quines tasques feien servir el bifaç els grups humans del Paleolític?',
          o: [
            'Per tallar carn, raspar pells, treballar la fusta i trencar ossos',
            'Per llaurar els camps amb l’ajuda de bous',
            'Per fondre coure i estany en forns de pedra',
            'Per escriure lleis sobre tauletes d’argila',
          ],
        },
      ],
    },
    {
      id: 'torxa', icon: '🔥', name: 'Torxa de foc',
      desc: 'El domini del foc va permetre cuinar, escalfar-se i protegir-se.',
      questions: [
        {
          q: 'Quins avantatges fonamentals va aportar el domini del foc als humans del Paleolític?',
          o: [
            'Cuinar els aliments, escalfar-se, il·luminar les coves i espantar els depredadors',
            'Fondre ferro i fabricar armes d’acer des del primer moment',
            'Impulsar màquines de vapor per transportar mercaderies',
            'Construir muralles de maó cuit al voltant de grans ciutats',
          ],
        },
        {
          q: 'Com aconseguien encendre foc les comunitats prehistòriques?',
          o: [
            'Fregant fustes seques o colpejant pedres com el sílex i la pirita per fer espurnes',
            'Utilitzant lents de vidre polit fabricades als tallers gremials',
            'Amb pólvora portada a través de les rutes comercials marítimes',
            'Només podien obtenir-lo comprant brases als pobles sedentaris veïns',
          ],
        },
      ],
    },
    {
      id: 'venus', icon: '🗿', name: 'Venus paleolítica',
      desc: 'Petita escultura vinculada al culte a la fertilitat.',
      questions: [
        {
          q: 'Què simbolitzaven les petites figuretes femenines conegudes com a Venus paleolítiques?',
          o: [
            'El culte a la fertilitat, la maternitat i la supervivència del grup',
            'El retrat oficial de les reines de les primeres ciutats estat',
            'Peces d’escacs utilitzades pels nobles guerrers',
            'Deesses gregues esculpides a mida real per als temples',
          ],
        },
        {
          q: 'Amb quins materials s’esculpien habitualment les Venus del Paleolític superior?',
          o: [
            'Amb pedra tova, ivori de mamut, os o banya',
            'Amb bronze fos en motlles industrials',
            'Amb ferro forjat i incrustacions de vidre',
            'Amb papir premsat i tinta negra',
          ],
        },
      ],
    },
    {
      id: 'vas', icon: '🏺', name: 'Vas de ceràmica',
      desc: 'Invent clau del Neolític per emmagatzemar gra i líquids.',
      questions: [
        {
          q: 'En quina etapa prehistòrica es va inventar la ceràmica i per a què servia?',
          o: [
            'Al Neolític, per emmagatzemar el gra de les collites, guardar líquids i cuinar',
            'Al Paleolític inferior, per transportar aigua durant les caceres de mamuts',
            'A l’Edat del Ferro, exclusivament per fabricar escuts i cascs',
            'A l’Antiga Roma, per substituir els barrils de plàstic',
          ],
        },
        {
          q: 'Quin estil de ceràmica neolítica mediterrània es decorava prement la vora d’una petxina sobre el fang tendre?',
          o: [
            'La ceràmica cardial',
            'La porcellana barroca',
            'L’escriptura cuneïforme',
            'El mosaic hel·lenístic',
          ],
        },
      ],
    },
    {
      id: 'llanca', icon: '🗡️', name: 'Punta de llança de bronze',
      desc: "Metall obtingut de l'aliatge de coure i estany.",
      questions: [
        {
          q: 'Quins dos metalls es fonien per obtenir el bronze d’aquestes puntes de llança?',
          o: [
            'El coure i l’estany',
            'El ferro i el carbó',
            'L’or i el mercuri',
            'L’alumini i el plom',
          ],
        },
        {
          q: 'Quin avantatge tenia una punta de llança de bronze respecte a una de coure pur?',
          o: [
            'Era molt més dura, resistent i mantenia millor el tall',
            'Pesava deu vegades menys que la fusta',
            'No necessitava calor ni forns per ser fabricada',
            'Era magnètica i assenyalava sempre el nord',
          ],
        },
      ],
    },
  ],

  // 1 · HISTÒRIA ANTIGA
  [
    {
      id: 'cuneiforme', icon: '🧱', name: 'Tauleta cuneïforme',
      desc: "Primer sistema d'escriptura inventat a Mesopotàmia.",
      questions: [
        {
          q: 'On es va inventar l’escriptura cuneïforme i com es realitzava?',
          o: [
            'A Mesopotàmia, prement un punxó de canya en forma de falca sobre argila tendra',
            'A l’Antic Egipte, pintant jeroglífics amb pinzell sobre pergamí',
            'A Atenes, gravant lletres llatines amb impremta de tipus mòbils',
            'A Roma, esculpint runes sobre escuts de fusta',
          ],
        },
        {
          q: 'Per a quina necessitat pràctica van aparèixer les primeres tauletes cuneïformes a Sumèria?',
          o: [
            'Per registrar impostos, collites, bestiar i intercanvis comercials als temples i palaus',
            'Per publicar diaris impresos per a tota la pagesia',
            'Per redactar constitucions democràtiques amb sufragi universal',
            'Per enviar missatges xifrats per telègraf',
          ],
        },
      ],
    },
    {
      id: 'escarabat', icon: '🪲', name: "Escarabat d'or egipci",
      desc: "Amulet sagrat vinculat al déu sol Ra a l'Antic Egipte.",
      questions: [
        {
          q: 'Amb quin déu i quina creença es vinculava l’amulet de l’escarabat a l’Antic Egipte?',
          o: [
            'Amb el déu solar Ra (Khepri) i el cicle de renaixement i vida eterna',
            'Amb el déu grec Posidó i les tempestes marítimes',
            'Amb la fundació de la República Romana per Ròmul i Rem',
            'Amb la prohibició de momificar els faraons',
          ],
        },
        {
          q: 'Quina funció funerària tenien sovint els escarabats sagrats egipcis?',
          o: [
            'Es col·locaven com a amulet protector sobre el cor de les mòmies per al Més Enllà',
            'S’utilitzaven com a projectils per a les catapultes de setge',
            'Servien de moneda única a totes les polis gregues',
            'Marcaven la frontera militar de l’Imperi Romà al Danubi',
          ],
        },
      ],
    },
    {
      id: 'papir', icon: '📜', name: 'Rotlle de papir',
      desc: "Suport d'escriptura fabricat amb una planta del riu Nil.",
      questions: [
        {
          q: 'D’on s’obtenia el papir utilitzat pels escribes de l’Antiguitat?',
          o: [
            'De les làmines entrellaçades i premsades de la tija d’una planta aquàtica del riu Nil',
            'De la pell adobada d’ovelles i vedells als monestirs europeus',
            'De la pasta de cel·lulosa industrial obtinguda en fàbriques de vapor',
            'De fibres sintètiques barrejades amb argila mesopotàmica',
          ],
        },
        {
          q: 'Quina ciutat de l’Egipte hel·lenístic va ser cèlebre per reunir centenars de milers de rotlles de papir a la seva Gran Biblioteca?',
          o: [
            'Alexandria',
            'Esparta',
            'Tàrraco',
            ' Numància',
          ],
        },
      ],
    },
    {
      id: 'casc', icon: '🪖', name: 'Casc espartà',
      desc: "Equipament dels guerrers hoplites de l'Antiga Grècia.",
      questions: [
        {
          q: 'Com s’anomenaven els ciutadans soldats d’infanteria pesant de les polis gregues que duien casc de bronze, escut rodó i llança?',
          o: [
            'Hoplites',
            'Mosqueters',
            'Gladiadors',
            'Vassalls',
          ],
        },
        {
          q: 'En quina formació tàctica tancada combatien els hoplites espartans i grecs?',
          o: [
            'En falange, avançant units darrere un mur d’escuts i llances',
            'En trinxeres amb armes de foc de repetició',
            'En tornejos individuals amb estrep i armadura gòtica completa',
            'Des de galions artillats amb canons de bronze',
          ],
        },
      ],
    },
    {
      id: 'denari', icon: '🪙', name: 'Denari romà',
      desc: "Moneda de plata que va impulsar el comerç per tot l'Imperi Romà.",
      questions: [
        {
          q: 'De quin metall estava fet el denari i quin paper va tenir a l’Antiga Roma?',
          o: [
            'Era una moneda de plata que va facilitar el comerç i el pagament de les legions per tot l’Imperi',
            'Era un bitllet de paper emès pel Banc Central Europeu',
            'Era un lingot de ferro exclusiu dels reis visigots',
            'Era una fitxa de ceràmica usada només per votar a l’àgora d’Atenes',
          ],
        },
        {
          q: 'Quina relació té el denari romà amb la llengua catalana actual?',
          o: [
            'Del mot llatí «denarius» deriva la nostra paraula «diner»',
            'Era el nom amb què els romans anomenaven la ciutat de Barcelona',
            'Designava els aqüeductes que portaven aigua a Tàrraco',
            'Significava «ciutadà estranger» fora de les fronteres de l’Imperi',
          ],
        },
      ],
    },
  ],

  // 2 · EDAT MITJANA
  [
    {
      id: 'corona', icon: '👑', name: 'Corona feudal',
      desc: 'Símbol del poder dels monarques sobre els seus vassalls.',
      questions: [
        {
          q: 'Com funcionava el poder del rei durant el feudalisme medieval?',
          o: [
            'El monarca governava mitjançant pactes de vassallatge amb la noblesa, que li devia fidelitat i auxili militar',
            'El rei era escollit cada quatre anys per sufragi universal dels serfs',
            'Concentrava una administració industrial moderna sense cap privilegi nobiliari',
            'Només tenia autoritat religiosa dins dels monestirs',
          ],
        },
        {
          q: 'Com s’anomenava la cerimònia en què un vassall jurava fidelitat al seu senyor o monarca a canvi d’un feu?',
          o: [
            'Cerimònia d’homenatge i investidura',
            'Ostracisme democràtic',
            'Decret de Nova Planta',
            'Assemblea constituent',
          ],
        },
      ],
    },
    {
      id: 'espasa', icon: '⚔️', name: 'Espasa forjada',
      desc: "Arma fabricada als tallers dels gremis d'artesans medievals.",
      questions: [
        {
          q: 'Quina institució agrupava els ferrers i espasers a les ciutats medievals i en regulava la qualitat i els preus?',
          o: [
            'El gremi d’artesans (amb mestres, oficials i aprenents)',
            'El sindicat obrer industrial del segle XIX',
            'El senat patrici romà',
            'La companyia privilegiada d’Índies',
          ],
        },
        {
          q: 'Quin estament de la societat feudal tenia com a funció pròpia la guerra i l’ús de l’espasa?',
          o: [
            'La noblesa («bellatores»), especialment els cavallers',
            'Els serfs de la gleva lligats a la terra',
            'Els monjos copistes dels monestirs',
            'El proletariat fabril urbà',
          ],
        },
      ],
    },
    {
      id: 'manuscrit', icon: '📖', name: 'Manuscrit il·luminat',
      desc: "Llibre copiat a mà i decorat amb pa d'or als monestirs.",
      questions: [
        {
          q: 'En quina dependència dels monestirs medievals es copiaven i il·lustraven a mà els manuscrits?',
          o: [
            'A l’scriptorium, on treballaven els monjos copistes i miniaturistes',
            'A les impremtes de vapor dels burgs comercials',
            'Al pati d’armes dels castells fronterers',
            'A les llotges marítimes dels mercaders',
          ],
        },
        {
          q: 'Per què s’anomenen «manuscrits il·luminats» aquests llibres medievals?',
          o: [
            'Perquè s’embellien amb miniatures de colors vius i làmines de pa d’or o plata que reflectien la llum',
            'Perquè es llegien únicament amb bombetes elèctriques',
            'Perquè recollien les idees filosòfiques de la Il·lustració del segle XVIII',
            'Perquè s’escrivien amb tinta fosforescent sobre tauletes d’argila',
          ],
        },
      ],
    },
    {
      id: 'escut', icon: '🛡️', name: 'Escut heràldic',
      desc: 'Emblema que identificava cada llinatge noble als tornejos.',
      questions: [
        {
          q: 'Per a què van néixer els emblemes i colors dels escuts heràldics al segle XII?',
          o: [
            'Per reconèixer els cavallers i el seu llinatge a les batalles i tornejos quan el casc els tapava la cara',
            'Per indicar el preu del blat als mercats setmanals',
            'Per marcar les fronteres colonials a l’Àfrica al segle XIX',
            'Per distingir els diferents gremis de teixidors urbans',
          ],
        },
        {
          q: 'Quin senyal heràldic identificava el casal dels comtes de Barcelona i reis de la Corona d’Aragó?',
          o: [
            'Quatre pals vermells verticals sobre camp d’or (les quatre barres)',
            'Una àliga imperial bicèfala negra sobre fons blanc',
            'Tres flors de lis blanques sobre fons verd',
            'Una creu de Sant Jordi groga sobre fons porpra',
          ],
        },
      ],
    },
    {
      id: 'astrolabi', icon: '🧭', name: 'Astrolabi medieval',
      desc: 'Instrument introduït per la cultura islàmica per orientar-se pels estels.',
      questions: [
        {
          q: 'Per a què servia l’astrolabi utilitzat per astrònoms i navegants medievals?',
          o: [
            'Per mesurar l’altura dels astres sobre l’horitzó, determinar la latitud i calcular l’hora',
            'Per mesurar la pressió del vapor a les locomotores',
            'Per fondre monedes d’or d’igual pes als calls',
            'Per amplificar la veu dels predicadors a les catedrals gòtiques',
          ],
        },
        {
          q: 'A través de quin territori va arribar principalment el coneixement de l’astrolabi a l’Europa cristiana medieval?',
          o: [
            'A través d’Al-Àndalus i dels traductors d’obres científiques àrabs (com a Ripoll o Toledo)',
            'A través de les expedicions vikingues a Groenlàndia',
            'A través de les colònies americanes al segle XIII',
            'A través del regne franc de Carlemany abans de l’aparició de l’islam',
          ],
        },
      ],
    },
  ],

  // 3 · EDAT MODERNA
  [
    {
      id: 'impremta', icon: '🔠', name: "Tipus mòbils d'impremta",
      desc: 'Invenció de Gutenberg que va revolucionar la difusió dels llibres.',
      questions: [
        {
          q: 'Què eren exactament els «tipus mòbils» de la impremta perfeccionada per Johannes Gutenberg cap al 1450?',
          o: [
            'Petites peces metàl·liques amb lletres en relleu que es podien combinar, entintar i reutilitzar per imprimir molts exemplars',
            'Segells de fusta sencers que calia tallar de nou per a cada llibre i no es podien modificar',
            'Màquines d’escriure elèctriques connectades per telègraf',
            'Plomes d’oca metàl·liques per als monjos copistes',
          ],
        },
        {
          q: 'Quina conseqüència històrica va tenir la impremta de tipus mòbils a l’Edat Moderna?',
          o: [
            'Va multiplicar la producció de llibres, en va reduir el preu i va escampar ràpidament l’Humanisme i la Reforma',
            'Va fer desaparèixer l’alfabet llatí a tot Europa',
            'Va provocar el retorn al feudalisme i l’analfabetisme generalitzat',
            'Es va utilitzar únicament per imprimir bitllets d’euro',
          ],
        },
      ],
    },
    {
      id: 'bruixola', icon: '🧭', name: 'Brúixola magnètica',
      desc: 'Instrument essencial per a les grans expedicions oceàniques.',
      questions: [
        {
          q: 'Per què la brúixola magnètica va ser clau per als descobriments geogràfics dels segles XV i XVI?',
          o: [
            'Perquè la seva agulla imantada indicava el nord magnètic i permetia mantenir el rumb lluny de la costa',
            'Perquè calculava exactament la profunditat dels oceans amb ultrasons',
            'Perquè permetia impulsar les caravel·les sense vent ni veles',
            'Perquè preveia els terratrèmols abans de sortir del port',
          ],
        },
        {
          q: 'Amb quin altre avenç nàutic es va combinar la brúixola per fer possibles els viatges transoceànics de Colom o Vasco da Gama?',
          o: [
            'Amb la caravel·la, l’astrolabi i els mapes portolans',
            'Amb el vaixell de vapor d’hèlix d’acer',
            'Amb el submarí nuclear i el radar',
            'Amb el trirrem de rems sense vela llatina',
          ],
        },
      ],
    },
    {
      id: 'globus', icon: '🌍', name: 'Globus terraqüi antic',
      desc: 'Prova de la primera volta al món de Magalhães i Elcano.',
      questions: [
        {
          q: 'Quina expedició marítima (1519-1522) va completar la primera circumnavegació del globus terraqüi?',
          o: [
            'L’expedició iniciada per Fernão de Magalhães i culminada per Juan Sebastián Elcano',
            'El primer viatge de Cristòfor Colom a les illes del Carib el 1492',
            'La ruta de Marco Polo per l’Àsia central al segle XIII',
            'La conquesta del Perú per Francisco Pizarro',
          ],
        },
        {
          q: 'Què va quedar demostrat de manera pràctica amb la primera volta al món del segle XVI?',
          o: [
            'L’esfericitat de la Terra i la connexió dels grans oceans del planeta',
            'Que Amèrica i l’Índia formaven un únic continent sense cap oceà entremig',
            'Que el Sol girava al voltant de la Terra cada vint-i-quatre hores',
            'Que era impossible navegar cap a l’oest des d’Europa',
          ],
        },
      ],
    },
    {
      id: 'paleta', icon: '🎨', name: 'Paleta de pintor renaixentista',
      desc: "Símbol de l'esclat artístic de Leonardo i Miquel Àngel.",
      questions: [
        {
          q: 'Quins principis caracteritzen la pintura del Renaixement representat per Leonardo da Vinci, Rafael i Miquel Àngel?',
          o: [
            'L’ús de la perspectiva per crear profunditat, l’harmonia de proporcions i l’estudi de l’anatomia humana',
            'Les figures rígides, planes i sense fons pròpies del romànic',
            'L’abstracció geomètrica total sense cap figura humana',
            'La pintura monocroma esquemàtica sobre parets de coves',
          ],
        },
        {
          q: 'Com s’anomenaven les famílies riques, prínceps o papes (com els Mèdici a Florència) que protegien i pagaven les obres dels artistes renaixentistes?',
          o: [
            'Mecenes',
            'Serfs',
            'Hoplites',
            'Sindicats',
          ],
        },
      ],
    },
    {
      id: 'telescopi', icon: '🔭', name: 'Telescopi de Galileu',
      desc: 'Eina que va confirmar la teoria heliocèntrica de Copèrnic.',
      questions: [
        {
          q: 'Quin model de l’univers va defensar Galileu Galilei gràcies a les observacions fetes amb el seu telescopi?',
          o: [
            'L’heliocentrisme de Copèrnic, segons el qual la Terra i els planetes giren al voltant del Sol',
            'El geocentrisme medieval, segons el qual tot l’univers gira al voltant de la Terra',
            'La idea que la Terra és un disc pla sostingut per quatre columnes',
            'Que les estrelles són llànties penjades d’una cúpula de cristall fixa',
          ],
        },
        {
          q: 'Quina institució eclesiàstica va jutjar Galileu l’any 1633 i el va obligar a retractar-se de les seves idees heliocèntriques?',
          o: [
            'El tribunal de la Inquisició romana',
            'El Parlament britànic',
            'El Consell de Cent de Barcelona',
            'La Lliga Hanseàtica',
          ],
        },
      ],
    },
  ],

  // 4 · EDAT CONTEMPORÀNIA
  [
    {
      id: 'escarapella', icon: '🎖️', name: 'Escarapel·la tricolor',
      desc: 'Símbol de la Revolució Francesa de 1789.',
      questions: [
        {
          q: 'Quins colors formaven l’escarapel·la de la Revolució Francesa de 1789 i què representava?',
          o: [
            'Blau, blanc i vermell; simbolitzava la unió de la nació i els ideals de llibertat, igualtat i fraternitat',
            'Negre i groc; simbolitzava la restauració de la monarquia absoluta per dret diví',
            'Verd i porpra; representava els gremis medievals de París',
            'Només blanc; era l’emblema dels partidaris del feudalisme',
          ],
        },
        {
          q: 'Quin text fonamental aprovat el 1789 pels revolucionaris francesos reconeixia la llibertat i la igualtat jurídica dels ciutadans?',
          o: [
            'La Declaració dels Drets de l’Home i del Ciutadà',
            'El Codi d’Hammurabi',
            'L’Edicte de Milà',
            'Els Decrets de Nova Planta',
          ],
        },
      ],
    },
    {
      id: 'engranatge', icon: '⚙️', name: 'Engranatge de vapor',
      desc: 'Motor de la Primera Revolució Industrial a Gran Bretanya.',
      questions: [
        {
          q: 'Com va transformar la màquina de vapor de James Watt la producció durant la Primera Revolució Industrial?',
          o: [
            'Va permetre moure telers i maquinària a les fàbriques cremant carbó, multiplicant la producció',
            'Va substituir el carbó per plaques solars al segle XVIII',
            'Va fer que els tallers familiars manuals desapareguessin a l’Antiga Roma',
            'Es va utilitzar únicament per bombar aigua als aqüeductes medievals',
          ],
        },
        {
          q: 'Quina nova classe social assalariada treballava als telers i engranatges de les fàbriques industrials?',
          o: [
            'El proletariat (classe obrera)',
            'L’estament dels cavallers feudals',
            'Els patricis senatorials',
            'Els escribes del temple',
          ],
        },
      ],
    },
    {
      id: 'locomotora', icon: '🚂', name: 'Locomotora en miniatura',
      desc: 'El ferrocarril va transformar el transport al segle XIX.',
      questions: [
        {
          q: 'Quin enginyer britànic va construir la cèlebre locomotora de vapor «The Rocket» (1829) que va impulsar el ferrocarril modern?',
          o: [
            'George Stephenson',
            'Johannes Gutenberg',
            'Galileu Galilei',
            'Leonardo da Vinci',
          ],
        },
        {
          q: 'Quina va ser la primera línia de ferrocarril inaugurada a Catalunya i a la península Ibèrica l’any 1848?',
          o: [
            'La línia Barcelona – Mataró',
            'La línia Girona – Perpinyà',
            'La línia Tarragona – València',
            'La línia Lleida – Saragossa',
          ],
        },
      ],
    },
    {
      id: 'mur', icon: '🧱', name: 'Fragment del Mur de Berlín',
      desc: 'Símbol de la fi de la Guerra Freda el 1989.',
      questions: [
        {
          q: 'Què va simbolitzar el Mur de Berlín entre el 1961 i la seva caiguda el 9 de novembre de 1989?',
          o: [
            'La divisió d’Alemanya i d’Europa en dos blocs (capitalista i comunista) durant la Guerra Freda',
            'La frontera nord de l’Imperi Romà davant les tribus germàniques',
            'Les barricades aixecades a París contra el rei Carles X el 1830',
            'La separació entre França i Anglaterra durant la Guerra dels Cent Anys',
          ],
        },
        {
          q: 'Què va passar a Alemanya l’any 1990 poc després de l’enderrocament del Mur de Berlín?',
          o: [
            'La reunificació d’Alemanya en un sol estat democràtic',
            'L’inici de la Primera Guerra Mundial',
            'La coronació de Napoleó Bonaparte',
            'La divisió de Berlín en vuit regnes feudals',
          ],
        },
      ],
    },
    {
      id: 'euro', icon: '💶', name: "Moneda d'Euro",
      desc: 'Moneda única posada en circulació a la Unió Europea el 2002.',
      questions: [
        {
          q: 'Quan van començar a circular els bitllets i les monedes d’euro entre la ciutadania europea?',
          o: [
            'L’1 de gener de l’any 2002',
            'L’any 1957, el mateix dia de la signatura del Tractat de Roma',
            'L’any 1945, just en acabar la Segona Guerra Mundial',
            'L’any 1815, arran dels acords del Congrés de Viena',
          ],
        },
        {
          q: 'Quin objectiu principal tenia la implantació de l’euro a la Unió Europea?',
          o: [
            'Facilitar el comerç, els viatges i la integració econòmica entre els països membres sense canvis de divisa',
            'Substituir totes les llengües europees pel llatí clàssic',
            'Finançar les expedicions colonials del segle XVI',
            'Tancar les fronteres comercials entre França, Alemanya i Espanya',
          ],
        },
      ],
    },
  ],
];

// Genera posicions aleatòries vàlides (transitables, lluny de portals i edificis) per als 25 objectes d'una partida
function generateAllRelics() {
  const all = [];
  for (let eraIdx = 0; eraIdx < 5; eraIdx++) {
    const tmpWorld = buildWorld(eraIdx);
    const placed = [];

    for (const def of RELIC_DEFS[eraIdx]) {
      let chosen = null;
      for (let tries = 0; tries < 400; tries++) {
        const tx = 3 + Math.floor(Math.random() * (MAP_W - 6));
        const ty = 3 + Math.floor(Math.random() * (MAP_H - 6));
        const idx = ty * MAP_W + tx;
        if (tmpWorld.solid[idx]) continue;
        const px = (tx + 0.5) * TILE;
        const py = (ty + 0.5) * TILE;
        if (tmpWorld.isSolidPx(px, py, 14)) continue;

        // Evita solapar-se amb portals o el punt inicial
        if (Math.hypot(px - tmpWorld.spawn.x, py - tmpWorld.spawn.y) < 110) continue;
        let nearPortal = false;
        for (const p of tmpWorld.portals) {
          if (Math.hypot(px - p.x, py - p.y) < 115) { nearPortal = true; break; }
        }
        if (nearPortal) continue;

        // Separa bé les 5 relíquies pel mapa perquè calgui explorar
        let tooClose = false;
        const minGap = tries < 250 ? 220 : 120;
        for (const prev of placed) {
          if (Math.hypot(px - prev.x, py - prev.y) < minGap) { tooClose = true; break; }
        }
        if (tooClose) continue;

        chosen = { x: px, y: py };
        break;
      }

      if (!chosen) {
        chosen = { x: tmpWorld.spawn.x + 120 + placed.length * 40, y: tmpWorld.spawn.y };
      }

      placed.push({
        ...def,
        eraIdx,
        x: chosen.x,
        y: chosen.y,
        collected: false,
        requireExit: false,
        qCursor: Math.floor(Math.random() * def.questions.length),
      });
    }
    all.push(placed);
  }
  return all;
}

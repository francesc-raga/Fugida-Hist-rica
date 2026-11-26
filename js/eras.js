// Configuració de les 5 etapes històriques
const SKINS = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'];

const ERAS = [
  {
    key: 'pre', name: 'PREHISTÒRIA', years: 'c. 2,5 milions aC – 3000 aC',
    court: 'CONSELL DEL CLAN', judge: 'el Xaman del clan',
    guardName: 'Guerrer del clan',
    execLabel: 'Sentència del clan',
    pal: { ground: '#5f8f3c', ground2: '#527d33', road: '#8b6a43', road2: '#7a5c38', plaza: '#9a7b52', water: '#2f6fa8', water2: '#3d86c4', tree: '#2e5e22', tree2: '#3f7a2c', trunk: '#5a3b1e', sky: '#203018' },
    guardLooks: [
      { top: '#6b4a2b', bottom: '#4a3320', hat: 'band', hatColor: '#b22', hair: '#2b1a0e', weapon: 'spear', paint: true },
      { top: '#7d5a36', bottom: '#4a3320', hat: 'fur', hatColor: '#8a6b4a', hair: '#2b1a0e', weapon: 'spear', paint: true },
    ],
    civLooks: [
      { top: '#8a6b4a', bottom: '#6b4f33', hair: '#3a2412' },
      { top: '#a07850', bottom: '#6b4f33', hair: '#1d120a', dress: true },
      { top: '#7a5a3a', bottom: '#5a4028', hair: '#5b3a1e', hat: 'fur', hatColor: '#9a7b5a' },
      { top: '#b08a60', bottom: '#7a5a3a', hair: '#24160b', dress: true },
    ],
    talk: [
      "Hem après a fer foc fregant pals i picant sílex. El foc ens protegeix de les feres!",
      "Seguim els ramats de mamuts i rens. Som nòmades: on va la caça, anem nosaltres.",
      "El xaman pinta bisons i cavalls a la cova. Diuen que així la caça serà bona.",
      "Amb aquest sílex tallat faig un bifaç. Serveix per tallar, raspar i trencar ossos.",
      "Més enllà del riu diuen que hi ha pobles que planten llavors i ja no es mouen. Que estrany!",
      "Recollim baies, arrels i fruits secs. Les dones i els homes del clan ho compartim tot.",
      "Aquelles pedres grans al prat són per honorar els avantpassats. En diem menhirs.",
    ],
    guardTalk: ["Grrr... No t'acostis a la cova sagrada, estranger.", "El clan et vigila. Un pas en fals i et clavo la llança!", "Fas olor de lluny... d'on surts tu?"],
    arrestLines: ["T'hem caçat com un cérvol! Ara el Xaman et posarà a prova.", "Estranger! Has profanat les lleis del clan. Respon al Xaman!"],
    freeLines: ["Els esperits diuen que ets savi. Vés en pau, estranger."],
    deathLines: ["Els esperits no et reconeixen. El clan ha decidit."],
    music: { root: 50, scale: [0, 3, 5, 7, 10], tempo: 88, wave: 'sine', bass: 'triangle', perc: 'tribal' },
  },
  {
    key: 'ant', name: 'HISTÒRIA ANTIGA', years: '3000 aC – 476 dC',
    court: 'TRIBUNAL DE L\'ANTIGUITAT', judge: 'el Magistrat de l\'Antiguitat',
    guardName: 'Guàrdia de l\'Antiguitat',
    execLabel: 'Sentència antiga',
    pal: { ground: '#d6be86', ground2: '#bfa872', road: '#c8b48e', road2: '#b39d76', plaza: '#e8dcc0', water: '#1e6b99', water2: '#3589bd', tree: '#477d32', tree2: '#639b43', trunk: '#73502d', sky: '#3a2a10' },
    guardLooks: [
      { top: '#1e3a8a', bottom: '#d4a017', hat: 'band', hatColor: '#d4a017', hair: '#111', weapon: 'spear', belt: '#facc15', skinIdx: 2 }, // Babiloni
      { top: '#f2ead0', bottom: '#f2ead0', hat: 'nemes', hatColor: '#2a4fa0', hair: '#111', weapon: 'spear', belt: '#d4a017', skinIdx: 2 }, // Egipci
      { top: '#b45309', bottom: '#78350f', hat: 'roman', hatColor: '#d97706', hair: '#222', weapon: 'spear', shield: '#d97706', skinIdx: 1 }, // Hoplita grec
      { top: '#a8231e', bottom: '#8a1c18', hat: 'roman', hatColor: '#c9a23a', hair: '#222', weapon: 'gladius', armor: '#b0a080', shield: '#a8231e' }, // Legionari romà
    ],
    civLooks: [
      { top: '#1d4ed8', bottom: '#e5d5ab', hair: '#111', hat: 'band', hatColor: '#d4a017', skinIdx: 2 }, // Mesopotami
      { top: '#f4efdc', bottom: '#f4efdc', hair: '#111', skinIdx: 2 }, // Egipci
      { top: '#f8fafc', bottom: '#bae6fd', hair: '#3a2412', dress: true, skinIdx: 0 }, // Ciutadà grec
      { top: '#ffffff', bottom: '#991b1b', hair: '#3a2412', hat: 'none', tabard: '#991b1b', toga: true }, // Senador romà
    ],
    talk: [
      "A Mesopotàmia, entre el Tigris i l'Eufrates, aixequem grans ziggurats i escrivim en tauletes d'argila!",
      "El Codi d'Hammurabi està gravat en pedra perquè tothom conegui les lleis de Babilònia.",
      "El Nil inunda els camps cada any i a Gizeh aixequem les grans piràmides per als faraons.",
      "A l'acròpoli d'Atenes brilla el Partenó de marbre blanc dedicat a la deessa Atena!",
      "A l'àgora grega debatem les lleis de la polis i al teatre representem tragèdies i comèdies.",
      "Roma ha unit tot el Mediterrani amb calçades, ponts, aqüeductes i el llatí!",
      "Al Colosseu i al Fòrum romà s'hi aplega tot el poble, entre patricis i plebeus.",
    ],
    guardTalk: [
      "Per Marduk i les lleis d'Hammurabi, no entris al recinte sagrat!",
      "El faraó vigila les terres del Nil. Circula, estranger!",
      "L'acròpoli i els santuaris estan sota custòdia dels hoplites i de les legions. SPQR!",
    ],
    arrestLines: ["Alto! En nom dels sobirans i del Senat, quedes detingut!", "Agafeu aquest foraster! El Tribunal de l'Antiguitat jutjarà la teva saviesa."],
    freeLines: ["Tens la saviesa d'un escriba i d'un filòsof grec. Quedes lliure!"],
    deathLines: ["Has profanat les lleis de l'Antiguitat. El tribunal ha parlat."],
    music: { root: 50, scale: [0, 1, 4, 5, 7, 8, 10], tempo: 100, wave: 'triangle', bass: 'sine', perc: 'frame' },
  },
  {
    key: 'med', name: 'EDAT MITJANA', years: '476 – 1492',
    court: 'TRIBUNAL FEUDAL', judge: 'el Senyor del castell',
    guardName: 'Guàrdia feudal',
    execLabel: 'Sentència feudal',
    pal: { ground: '#5d8a40', ground2: '#527c38', road: '#8d8a80', road2: '#7a776e', plaza: '#a19c8e', water: '#2b5f8a', water2: '#3a77a6', tree: '#2f5a26', tree2: '#3d6e30', trunk: '#4e3420', sky: '#1a2030' },
    guardLooks: [
      { top: '#8a8f99', bottom: '#4a4f5a', hat: 'kettle', hatColor: '#9aa0aa', hair: '#3a2412', weapon: 'halberd', tabard: '#c8a400', tabard2: '#b81d1d' },
      { top: '#8a8f99', bottom: '#3a3f4a', hat: 'kettle', hatColor: '#8a909a', hair: '#222', weapon: 'halberd', tabard: '#1d4fb8', tabard2: '#f0e0a0' },
    ],
    civLooks: [
      { top: '#7a5c3a', bottom: '#5a4a32', hair: '#5a3a1e', hat: 'hood', hatColor: '#6b5a3a' },
      { top: '#8a3a2a', bottom: '#6a2a1a', hair: '#c8a060', dress: true, hat: 'bonnet', hatColor: '#eee' },
      { top: '#3a5a2a', bottom: '#4a3a2a', hair: '#2a1a0a' },
      { top: '#5a3a6a', bottom: '#3a2a4a', hair: '#8a6a3a', dress: true },
      { top: '#2a2a2a', bottom: '#2a2a2a', hair: '#555', hat: 'hood', hatColor: '#2a2a2a', dress: true },
    ],
    talk: [
      "Treballo les terres del senyor. Li he de pagar part de la collita i fer jornals al castell.",
      "Sóc ferrer. Forjo espases, ferradures i eines per als pagesos.",
      "Al monestir els monjos copien llibres a mà a l'scriptorium. Triguen mesos!",
      "Diumenge hi ha torneig! Els cavallers justaran amb llances davant del senyor.",
      "La nova catedral té arcs apuntats i vitralls de colors. És d'estil gòtic.",
      "Els gremis controlen els oficis: preus, qualitat i aprenents.",
      "Diuen que la pesta ve dels vaixells... Que Déu ens protegeixi.",
    ],
    guardTalk: ["Alto! El castell és propietat del senyor. No hi entris.", "Circula, vilatà, o tastaràs la meva alabarda.", "Paga el teu delme i no facis aldarulls."],
    arrestLines: ["En nom del senyor, quedes arrestat!", "Agafeu aquest bergant! Serà jutjat al castell."],
    freeLines: ["Ets més instruït que un clergue. Vés-te'n lliure."],
    deathLines: ["Pel poder que em confereix el meu feu... ets culpable."],
    music: { root: 50, scale: [0, 2, 3, 5, 7, 9, 10], tempo: 104, wave: 'square', bass: 'triangle', perc: 'drum' },
  },
  {
    key: 'mod', name: 'EDAT MODERNA', years: '1492 – 1789',
    court: 'TRIBUNAL REIAL', judge: 'el Magistrat del Rei',
    guardName: 'Mosqueter / Guàrdia reial',
    execLabel: 'Sentència reial',
    pal: { ground: '#6a9446', ground2: '#5e863e', road: '#b8b0a0', road2: '#a49c8c', plaza: '#d8cfba', water: '#22608f', water2: '#3478aa', tree: '#2f6a2c', tree2: '#418a3a', trunk: '#5a3a20', sky: '#202838' },
    guardLooks: [
      { top: '#1f3f8f', bottom: '#2a2a2a', hat: 'feather', hatColor: '#222', feather: '#e33', hair: '#6a4a2a', weapon: 'musket', tabard: '#2a56b8', cross: true },
      { top: '#b01e1e', bottom: '#f0f0f0', hat: 'morion', hatColor: '#c0c4cc', hair: '#3a2412', weapon: 'musket', belt: '#f0f0f0' },
    ],
    civLooks: [
      { top: '#6a2a6a', bottom: '#2a2a2a', hair: '#ddd', hat: 'tricorn', hatColor: '#222' },
      { top: '#c87aa0', bottom: '#c87aa0', hair: '#f0e0c0', dress: true },
      { top: '#2a6a5a', bottom: '#3a3a3a', hair: '#5a3a1e', hat: 'beret', hatColor: '#222' },
      { top: '#e0c070', bottom: '#e0c070', hair: '#5a3a1e', dress: true },
      { top: '#4a4a6a', bottom: '#2a2a2a', hair: '#222' },
    ],
    talk: [
      "Al port han arribat galions carregats de plata i cacau del Nou Món!",
      "A la impremta fem llibres en hores, no en mesos. Gutenberg va canviar el món!",
      "Sóc pintor. Busco la perspectiva perfecta, com els mestres del Renaixement.",
      "El rei té tot el poder: diuen que el seu dret ve directament de Déu.",
      "Galileu diu que la Terra gira al voltant del Sol... Compte, que la Inquisició escolta.",
      "Al palau es fan balls i banquets mentre al carrer el pa és car.",
      "Els il·lustrats diuen que la raó ha de guiar la societat. Bones idees!",
    ],
    guardTalk: ["Tots per un i un per tots! Però tu, circula.", "Els jardins del palau són només per a la cort.", "En nom de Sa Majestat, comporta't."],
    arrestLines: ["En nom del Rei, deteniu-vos! Quedeu arrestat!", "Mosqueters! A ell! Que el jutgi el Magistrat."],
    freeLines: ["Sou més culte que un il·lustrat. El Rei us concedeix la gràcia."],
    deathLines: ["Per ordre de Sa Majestat... sou culpable."],
    music: { root: 55, scale: [0, 2, 4, 5, 7, 9, 11], tempo: 116, wave: 'sawtooth', bass: 'triangle', perc: 'none' },
  },
  {
    key: 'con', name: 'EDAT CONTEMPORÀNIA', years: '1789 – actualitat',
    court: 'CONSELL DE GUERRA', judge: 'el Coronel imperial',
    guardName: 'Soldat napoleònic / Gendarme',
    execLabel: 'Sentència militar',
    pal: { ground: '#5f7f48', ground2: '#56743f', road: '#6d6a66', road2: '#5e5b57', plaza: '#a8a294', water: '#2a5878', water2: '#386e94', tree: '#2f5a2c', tree2: '#3e7038', trunk: '#4a3420', sky: '#202020' },
    guardLooks: [
      { top: '#1c3a8a', bottom: '#f0f0f0', hat: 'shako', hatColor: '#111', feather: '#d22', hair: '#3a2412', weapon: 'rifle', belt: '#f0f0f0' },
      { top: '#16224a', bottom: '#16224a', hat: 'bicorne', hatColor: '#111', hair: '#222', weapon: 'rifle', belt: '#e0c050' },
    ],
    civLooks: [
      { top: '#2a2a2a', bottom: '#3a3a3a', hair: '#3a2412', hat: 'tophat', hatColor: '#111' },
      { top: '#6a4a8a', bottom: '#6a4a8a', hair: '#5a3a1e', dress: true, hat: 'bonnet', hatColor: '#e0d0c0' },
      { top: '#5a6a7a', bottom: '#3a3a3a', hair: '#222', hat: 'cap', hatColor: '#333' },
      { top: '#8a3a2a', bottom: '#4a4a4a', hair: '#222', hat: 'cap', hatColor: '#444' },
      { top: '#aa8a5a', bottom: '#aa8a5a', hair: '#c8a060', dress: true },
    ],
    talk: [
      "Llibertat, igualtat, fraternitat! La Revolució ha canviat França per sempre.",
      "Treballo catorze hores a la fàbrica tèxtil. Fins i tot hi treballen nens...",
      "El tren de vapor uneix ciutats en hores! El món va més de pressa que mai.",
      "Napoleó s'ha coronat emperador. Ha imposat el seu codi civil a mitja Europa.",
      "Els obrers ens organitzem en sindicats per demanar millors condicions.",
      "Les barricades tornen a omplir els carrers. El poble vol drets i sufragi!",
      "Aquests bulevards amples són nous: diuen que així les tropes passen més de pressa...",
    ],
    guardTalk: ["Vive l'Empereur! Circuleu, ciutadà.", "Documentació en regla? Bé... no facis res sospitós.", "El ministeri està tancat al públic."],
    arrestLines: ["Halte-là! Quedes detingut per ordre de l'Emperador!", "Gendarmeria! Mans enlaire, ciutadà."],
    freeLines: ["Coneixeu la història millor que un acadèmic. Quedeu lliure."],
    deathLines: ["El Consell de Guerra ha dictat sentència."],
    music: { root: 48, scale: [0, 2, 3, 5, 7, 8, 11], tempo: 112, wave: 'square', bass: 'sawtooth', perc: 'march' },
  },
];

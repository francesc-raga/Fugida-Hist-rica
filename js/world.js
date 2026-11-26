// Generador de mapes i escenes per a les 5 etapes històriques
const TILE = 32;
const MAP_W = 56;
const MAP_H = 44;
const WORLD_W = MAP_W * TILE;
const WORLD_H = MAP_H * TILE;

// Tipus de rajola (terreny base)
// 0: terreny, 1: camí/carrer, 2: plaça/pedra, 3: aigua (bloqueja), 4: zona restringida, 5: vies de tren
function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildWorld(eraIdx) {
  const rng = makeRng((eraIdx + 1) * 7919 + 42);
  const tiles = new Uint8Array(MAP_W * MAP_H);
  const solid = new Uint8Array(MAP_W * MAP_H);
  const restricted = new Uint8Array(MAP_W * MAP_H);

  const buildings = [];   // { x, y, w, h, kind, label, color, roof, ... } (en coordenades de píxels)
  const props = [];       // { x, y, kind, r, data }
  const scenes = [];      // escenes animades ambientals
  const npcs = [];        // civils
  const guards = [];      // autoritats
  const vehicles = [];    // trens, barques, galions, mamuts

  const setTile = (tx, ty, val) => {
    if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return;
    tiles[ty * MAP_W + tx] = val;
    if (val === 3) solid[ty * MAP_W + tx] = 1;
  };
  const fillRect = (x0, y0, w, h, val) => {
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) setTile(x, y, val);
  };
  const markSolidRect = (x0, y0, w, h) => {
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++)
        if (x >= 0 && y >= 0 && x < MAP_W && y < MAP_H) solid[y * MAP_W + x] = 1;
  };
  const markRestricted = (x0, y0, w, h) => {
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        if (x >= 0 && y >= 0 && x < MAP_W && y < MAP_H) {
          restricted[y * MAP_W + x] = 1;
          if (tiles[y * MAP_W + x] === 0) tiles[y * MAP_W + x] = 4;
        }
      }
  };
  const addBuilding = (tx, ty, tw, th, kind, opts = {}) => {
    buildings.push({ x: tx * TILE, y: ty * TILE, w: tw * TILE, h: th * TILE, tx, ty, tw, th, kind, ...opts });
    if (!opts.walkable) markSolidRect(tx, ty, tw, th);
  };

  // Murs invisibles perimetrals (vores del mapa)
  for (let x = 0; x < MAP_W; x++) { solid[x] = 1; solid[(MAP_H - 1) * MAP_W + x] = 1; }
  for (let y = 0; y < MAP_H; y++) { solid[y * MAP_W] = 1; solid[y * MAP_W + MAP_W - 1] = 1; }

  // Portals (es personalitzen per mapa)
  let portalPrev = { x: 6 * TILE, y: 22 * TILE, target: (eraIdx + 4) % 5, dir: 'prev' };
  let portalNext = { x: 49 * TILE, y: 22 * TILE, target: (eraIdx + 1) % 5, dir: 'next' };
  let spawn = { x: 28 * TILE, y: 22 * TILE };

  if (eraIdx === 0) {
    // =========================================================================
    // 0 · PREHISTÒRIA: Coves, fogueres, boscos densos, mamuts i tribus
    // =========================================================================
    // Riu serpentejant a l'est
    for (let y = 1; y < MAP_H - 1; y++) {
      const cx = Math.floor(39 + Math.sin(y * 0.22) * 2.5);
      fillRect(cx, y, 4, 1, 3);
    }
    // Ponts de troncs sobre el riu
    fillRect(36, 14, 10, 3, 1);
    for (let x = 36; x < 46; x++) for (let y = 14; y < 17; y++) solid[y * MAP_W + x] = 0;
    fillRect(36, 28, 10, 3, 1);
    for (let x = 36; x < 46; x++) for (let y = 28; y < 31; y++) solid[y * MAP_W + x] = 0;

    // Camins de terra
    fillRect(5, 21, 35, 3, 1);
    fillRect(26, 8, 3, 28, 1);
    fillRect(14, 14, 24, 2, 1);
    fillRect(14, 28, 24, 2, 1);
    fillRect(44, 15, 7, 15, 1);

    // Plaça del poblat (centre)
    fillRect(22, 18, 11, 9, 2);

    // Zona restringida: Cova Sagrada del Xaman (nord)
    markRestricted(20, 3, 15, 9);
    addBuilding(23, 3, 9, 5, 'cave', { label: 'COVA SAGRADA' });
    scenes.push({ kind: 'cave_painting', x: 27.5 * TILE, y: 8.6 * TILE, label: 'Pintures rupestres' });

    // Cabanes prehistòriques
    const huts = [[11, 10], [16, 10], [11, 25], [16, 32], [29, 32], [33, 10]];
    for (const [hx, hy] of huts) addBuilding(hx, hy, 3, 3, 'hut');

    // Fogueres del poblat
    scenes.push({ kind: 'campfire', x: 27.5 * TILE, y: 22.5 * TILE, label: 'Foguera tribal' });
    scenes.push({ kind: 'campfire', x: 14.5 * TILE, y: 17.5 * TILE });
    scenes.push({ kind: 'flint', x: 24 * TILE, y: 24 * TILE, label: 'Talla de sílex' });

    // Cromlec / Menhirs al sud-est
    addBuilding(46, 33, 5, 5, 'megalith', { label: 'CROMLEC', walkable: true });
    scenes.push({ kind: 'ritual', x: 48.5 * TILE, y: 35.5 * TILE });

    // Boscos densos i roques
    for (let i = 0; i < 110; i++) {
      const tx = 2 + Math.floor(rng() * (MAP_W - 4));
      const ty = 2 + Math.floor(rng() * (MAP_H - 4));
      if (tiles[ty * MAP_W + tx] === 0 && !solid[ty * MAP_W + tx] && !restricted[ty * MAP_W + tx]) {
        if (Math.hypot(tx - 6, ty - 22) < 4 || Math.hypot(tx - 49, ty - 22) < 4) continue;
        const isRock = rng() < 0.2;
        props.push({ x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, kind: isRock ? 'rock' : 'tree', r: isRock ? 12 : 14 });
        solid[ty * MAP_W + tx] = 1;
      }
    }

    // Ramat de mamuts caminant al sud-oest
    for (let i = 0; i < 4; i++) {
      vehicles.push({
        kind: 'mammoth',
        x: (7 + i * 3.5) * TILE,
        y: (35 + (i % 2) * 3) * TILE,
        vx: 16 + rng() * 8,
        vy: 0,
        minX: 4 * TILE,
        maxX: 24 * TILE,
        phase: rng() * 6,
      });
    }

    portalPrev = { x: 6 * TILE, y: 22 * TILE, target: 4, dir: 'prev' };
    portalNext = { x: 49 * TILE, y: 22 * TILE, target: 1, dir: 'next' };
    spawn = { x: 27.5 * TILE, y: 25 * TILE };

  } else if (eraIdx === 1) {
    // =========================================================================
    // 1 · HISTÒRIA ANTIGA: Les 4 Grans Civilitzacions
    //     NO: Mesopotàmia | SO: Egipte | NE: Grècia | SE: Roma
    // =========================================================================
    // Gran riu / estret central (separa les civilitzacions fluvials a l'oest de Grècia i Roma a l'est)
    fillRect(25, 1, 4, MAP_H - 2, 3);

    // Tres grans ponts de pedra que uneixen Orient i el Mediterrani clàssic
    fillRect(24, 10, 6, 3, 2);
    for (let x = 24; x < 30; x++) for (let y = 10; y < 13; y++) solid[y * MAP_W + x] = 0;

    fillRect(22, 19, 10, 6, 2); // Gran plaça-pont central
    for (let x = 22; x < 32; x++) for (let y = 19; y < 25; y++) solid[y * MAP_W + x] = 0;

    fillRect(24, 33, 6, 3, 2);
    for (let x = 24; x < 30; x++) for (let y = 33; y < 36; y++) solid[y * MAP_W + x] = 0;

    // Calçades i avingudes que connecten les 4 civilitzacions i els portals
    fillRect(4, 21, 49, 3, 1);
    fillRect(14, 10, 12, 2, 1);
    fillRect(14, 10, 3, 12, 1);
    fillRect(14, 24, 3, 12, 1);
    fillRect(14, 34, 12, 2, 1);
    fillRect(29, 10, 15, 2, 1);
    fillRect(42, 10, 2, 12, 1);
    fillRect(29, 34, 12, 2, 1);
    fillRect(39, 24, 2, 12, 1);

    // -------------------------------------------------------------------------
    // 1) NORD-OEST: MESOPOTÀMIA (Ziggurat, Porta d'Ixtar i escribes cuneïformes)
    // -------------------------------------------------------------------------
    fillRect(5, 3, 18, 13, 2);
    markRestricted(5, 3, 10, 8);
    addBuilding(6, 4, 8, 6, 'ziggurat', { label: 'ZIGGURAT (MESOPOTÀMIA)' });
    addBuilding(16, 4, 6, 4, 'ishtar_gate', { label: "PORTA D'IXTAR" });
    addBuilding(18, 12, 4, 3, 'adobe');
    scenes.push({ kind: 'scribe', x: 10.5 * TILE, y: 12.5 * TILE, label: 'Escriba cuneïforme' });

    // -------------------------------------------------------------------------
    // 2) SUD-OEST: ANTIC EGIPTE (Piràmide, Esfinx, Temple de Ra i obeliscs)
    // -------------------------------------------------------------------------
    fillRect(4, 26, 18, 14, 2);
    markRestricted(4, 27, 10, 9);
    addBuilding(5, 28, 8, 7, 'pyramid', { label: 'PIRÀMIDE (EGIPTE)' });
    addBuilding(15, 27, 6, 5, 'temple', { label: 'TEMPLE DE RA' });
    addBuilding(15, 36, 6, 3, 'sphinx', { label: 'GRAN ESFINX' });
    scenes.push({ kind: 'stonecut', x: 9.5 * TILE, y: 37.5 * TILE, label: 'Picapedrers' });
    props.push({ x: 14.2 * TILE, y: 27.5 * TILE, kind: 'obelisk', r: 10 });
    props.push({ x: 21.8 * TILE, y: 27.5 * TILE, kind: 'obelisk', r: 10 });

    // -------------------------------------------------------------------------
    // 3) NORD-EST: ANTIGA GRÈCIA (Acròpoli amb Partenó, Teatre grec i Àgora)
    // -------------------------------------------------------------------------
    fillRect(31, 3, 21, 14, 2);
    markRestricted(31, 3, 11, 8);
    addBuilding(32, 4, 9, 6, 'parthenon', { label: 'PARTENÓ (GRÈCIA)' });
    addBuilding(44, 4, 7, 6, 'greek_theater', { label: 'TEATRE GREC' });
    addBuilding(33, 13, 2, 2, 'stall');
    addBuilding(37, 13, 2, 2, 'stall');

    // -------------------------------------------------------------------------
    // 4) SUD-EST: ANTIGA ROMA (Colosseu, Aqüeducte, Arc de Triomf i Domus)
    // -------------------------------------------------------------------------
    fillRect(31, 26, 21, 15, 2);
    addBuilding(32, 26, 5, 3, 'triumphal_arch', { label: 'ARC DE TRIOMF' });
    addBuilding(32, 31, 6, 4, 'domus', { label: 'DOMUS ROMANA' });
    addBuilding(31, 37, 9, 3, 'aqueduct', { label: 'AQÜEDUCTE ROMÀ' });
    addBuilding(42, 27, 9, 8, 'colosseum', { label: 'COLOSSEU (ROMA)' });

    // Vegetació característica per regió: palmeres a Orient/Egipte, oliveres a Grècia i xiprers a Roma
    for (const [px, py] of [[23.8, 6], [23.8, 15], [23.8, 29], [23.8, 39], [4.2, 18], [4.2, 38]]) {
      props.push({ x: px * TILE, y: py * TILE, kind: 'palm', r: 10 });
    }
    for (const [ox, oy] of [[30.2, 6], [30.2, 15], [52.5, 8], [52.5, 15], [46, 14]]) {
      props.push({ x: ox * TILE, y: oy * TILE, kind: 'olive_tree', r: 11 });
    }
    for (const [cx, cy] of [[30.2, 28], [30.2, 38], [52.2, 28], [52.2, 38], [41, 38]]) {
      props.push({ x: cx * TILE, y: cy * TILE, kind: 'cypress', r: 9 });
    }

    // Embarcacions i fauna fluvial/mediterrània
    vehicles.push({ kind: 'trireme', x: 27 * TILE, y: 5 * TILE, vx: 0, vy: 18, minY: 2.5 * TILE, maxY: 8.5 * TILE, phase: 0 });
    vehicles.push({ kind: 'nile_boat', x: 26.8 * TILE, y: 28 * TILE, vx: 0, vy: 18, minY: 26 * TILE, maxY: 31.5 * TILE, phase: 1.4 });
    vehicles.push({ kind: 'croc', x: 26.5 * TILE, y: 38.5 * TILE, vx: 0, vy: 12, minY: 36.8 * TILE, maxY: 41.5 * TILE, phase: 0.7 });

    portalPrev = { x: 5.5 * TILE, y: 22.5 * TILE, target: 0, dir: 'prev' };
    portalNext = { x: 51.5 * TILE, y: 22.5 * TILE, target: 2, dir: 'next' };
    spawn = { x: 27 * TILE, y: 22 * TILE };

  } else if (eraIdx === 2) {
    // =========================================================================
    // 2 · EDAT MITJANA: Vila emmurallada, castell feudal, ferreria, torneig
    // =========================================================================
    // Fossat d'aigua al voltant del castell (nord-oest)
    fillRect(4, 3, 18, 13, 3);
    fillRect(6, 5, 14, 9, 2);
    for (let x = 6; x < 20; x++) for (let y = 5; y < 14; y++) solid[y * MAP_W + x] = 0;
    // Pont llevadís
    fillRect(11, 14, 4, 3, 1);
    for (let x = 11; x < 15; x++) for (let y = 14; y < 17; y++) solid[y * MAP_W + x] = 0;

    // Carrers empedrats
    fillRect(4, 21, 48, 3, 1);
    fillRect(12, 16, 3, 22, 1);
    fillRect(27, 6, 3, 32, 1);
    fillRect(39, 10, 3, 26, 1);
    fillRect(12, 33, 30, 3, 1);

    // Plaça del mercat medieval
    fillRect(22, 17, 13, 11, 2);

    // Zona restringida: Castell Feudal
    markRestricted(6, 5, 14, 9);
    addBuilding(8, 6, 10, 6, 'castle', { label: 'CASTELL FEUDAL' });

    // Catedral / Església gòtica
    addBuilding(32, 4, 8, 7, 'church', { label: 'CATEDRAL' });

    // Ferreria (amb espurnes animades)
    addBuilding(17, 27, 5, 4, 'forge', { label: 'FERRERIA' });
    scenes.push({ kind: 'forge', x: 19.5 * TILE, y: 31.6 * TILE, label: 'Forjant espases' });

    // Llista del torneig de cavallers (sud-est)
    fillRect(34, 26, 15, 7, 2);
    scenes.push({ kind: 'joust', x: 41.5 * TILE, y: 29.5 * TILE, label: 'Torneig de cavallers' });

    // Cases medievals i parades
    const houses = [[4, 26, 5, 4], [4, 34, 6, 4], [17, 37, 5, 4], [25, 37, 6, 4], [43, 13, 6, 5], [43, 5, 6, 5]];
    for (const [x, y, w, h] of houses) addBuilding(x, y, w, h, 'medieval_house');
    for (const [sx, sy] of [[24, 18], [31, 18], [24, 25], [31, 25]]) addBuilding(sx, sy, 2, 2, 'stall');

    // Arbres fora de la vila
    for (let i = 0; i < 45; i++) {
      const tx = 2 + Math.floor(rng() * (MAP_W - 4));
      const ty = 2 + Math.floor(rng() * (MAP_H - 4));
      if (tiles[ty * MAP_W + tx] === 0 && !solid[ty * MAP_W + tx] && !restricted[ty * MAP_W + tx]) {
        if (Math.hypot(tx - 6, ty - 22) < 4 || Math.hypot(tx - 50, ty - 22) < 4) continue;
        props.push({ x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, kind: 'tree', r: 12 });
        solid[ty * MAP_W + tx] = 1;
      }
    }

    portalPrev = { x: 6 * TILE, y: 22.5 * TILE, target: 1, dir: 'prev' };
    portalNext = { x: 50 * TILE, y: 22.5 * TILE, target: 3, dir: 'next' };
    spawn = { x: 28 * TILE, y: 22.5 * TILE };

  } else if (eraIdx === 3) {
    // =========================================================================
    // 3 · EDAT MODERNA: Ciutat renaixentista/barroca, palaus, port amb galions, impremta
    // =========================================================================
    // Port i mar al sud
    fillRect(1, 34, MAP_W - 2, 9, 3);
    // Molls de pedra que s'endinsen al mar
    fillRect(12, 32, 4, 8, 2);
    for (let x = 12; x < 16; x++) for (let y = 32; y < 40; y++) solid[y * MAP_W + x] = 0;
    fillRect(36, 32, 4, 8, 2);
    for (let x = 36; x < 40; x++) for (let y = 32; y < 40; y++) solid[y * MAP_W + x] = 0;

    // Traçat renaixentista simètric
    fillRect(4, 19, 48, 4, 1);
    fillRect(4, 30, 48, 3, 1);
    fillRect(25, 6, 5, 27, 1);
    fillRect(12, 10, 3, 22, 1);
    fillRect(40, 10, 3, 22, 1);

    // Plaça elegant central amb font
    fillRect(20, 15, 15, 11, 2);
    scenes.push({ kind: 'fountain', x: 27.5 * TILE, y: 20.5 * TILE, label: 'Plaça Reial' });

    // Zona restringida: Palau Reial i jardins (nord)
    markRestricted(18, 2, 19, 10);
    addBuilding(21, 3, 13, 6, 'palace', { label: 'PALAU REIAL' });

    // Impremta (oest)
    addBuilding(5, 11, 6, 5, 'printshop', { label: 'IMPREMTA' });
    scenes.push({ kind: 'printing', x: 8 * TILE, y: 16.8 * TILE, label: 'Premsa de Gutenberg' });

    // Taller d'artistes / Pintor a la plaça
    scenes.push({ kind: 'painter', x: 22.5 * TILE, y: 23.5 * TILE, label: 'Pintor renaixentista' });

    // Palaus i cases barroques
    const buildingsList = [
      [5, 24, 6, 5], [16, 24, 4, 5], [35, 24, 4, 5], [44, 11, 7, 6], [44, 24, 7, 5], [5, 3, 9, 6], [41, 3, 10, 6]
    ];
    for (const [x, y, w, h] of buildingsList) addBuilding(x, y, w, h, 'renaissance');

    // Galions al port
    vehicles.push({ kind: 'galleon', x: 24 * TILE, y: 38 * TILE, vx: 14, vy: 0, minX: 18 * TILE, maxX: 32 * TILE, phase: 0 });
    vehicles.push({ kind: 'galleon', x: 46 * TILE, y: 37.5 * TILE, vx: -10, vy: 0, minX: 42 * TILE, maxX: 51 * TILE, phase: 1.5 });

    // Xiprers i arbres ornamentals
    for (let i = 0; i < 32; i++) {
      const tx = 3 + Math.floor(rng() * (MAP_W - 6));
      const ty = 3 + Math.floor(rng() * 29);
      if (tiles[ty * MAP_W + tx] === 0 && !solid[ty * MAP_W + tx] && !restricted[ty * MAP_W + tx]) {
        props.push({ x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, kind: 'cypress', r: 9 });
        solid[ty * MAP_W + tx] = 1;
      }
    }

    portalPrev = { x: 6 * TILE, y: 21 * TILE, target: 2, dir: 'prev' };
    portalNext = { x: 50 * TILE, y: 21 * TILE, target: 4, dir: 'next' };
    spawn = { x: 27.5 * TILE, y: 25 * TILE };

  } else {
    // =========================================================================
    // 4 · EDAT CONTEMPORÀNIA: Neoclàssic, barricades, fàbriques, tren de vapor
    // =========================================================================
    // Grans bulevards (estil Haussmann)
    fillRect(3, 18, 50, 5, 1);
    fillRect(3, 30, 50, 4, 1);
    fillRect(25, 4, 6, 36, 1);
    fillRect(12, 8, 4, 30, 1);
    fillRect(40, 8, 4, 30, 1);

    // Vies de ferrocarril al sud (travessen tot el mapa)
    fillRect(1, 37, MAP_W - 2, 2, 5);

    // Plaça de la Revolució
    fillRect(21, 15, 14, 11, 2);

    // Zona restringida: Ministeri / Quarter Imperial (nord)
    markRestricted(19, 2, 18, 9);
    addBuilding(22, 3, 12, 6, 'neoclassic', { label: 'MINISTERI IMPERIAL' });

    // Fàbriques de la Revolució Industrial (oest)
    addBuilding(4, 6, 7, 7, 'factory', { label: 'FÀBRICA TÈXTIL' });
    addBuilding(4, 24, 7, 5, 'factory', { label: 'FONERIA' });
    scenes.push({ kind: 'smoke', x: 5.5 * TILE, y: 6.5 * TILE });
    scenes.push({ kind: 'smoke', x: 9.5 * TILE, y: 6.5 * TILE });
    scenes.push({ kind: 'smoke', x: 5.5 * TILE, y: 24.5 * TILE });

    // Edificis burgesos neoclàssics
    const blocks = [[17, 24, 7, 5], [32, 24, 7, 5], [45, 6, 7, 8], [45, 24, 7, 5], [38, 3, 5, 4], [13, 3, 5, 4]];
    for (const [x, y, w, h] of blocks) addBuilding(x, y, w, h, 'bourgeois');

    // Barricades revolucionàries als carrers!
    addBuilding(13, 19, 2, 2, 'barricade', { label: 'BARRICADA' });
    addBuilding(41, 31, 2, 2, 'barricade');
    scenes.push({ kind: 'protest', x: 15.8 * TILE, y: 20 * TILE, label: 'Barricada' });

    // Tren de vapor circulant per les vies!
    vehicles.push({ kind: 'train', x: 6 * TILE, y: 38 * TILE, vx: 115, vy: 0, minX: -12 * TILE, maxX: (MAP_W + 12) * TILE, phase: 0 });

    // Fanals i arbres de bulevard
    for (let x = 6; x < MAP_W - 6; x += 6) {
      if (x > 20 && x < 35) continue;
      props.push({ x: x * TILE, y: 17.5 * TILE, kind: 'lamp', r: 6 });
      props.push({ x: x * TILE, y: 23.5 * TILE, kind: 'lamp', r: 6 });
    }

    portalPrev = { x: 6 * TILE, y: 20.5 * TILE, target: 3, dir: 'prev' };
    portalNext = { x: 50 * TILE, y: 20.5 * TILE, target: 0, dir: 'next' };
    spawn = { x: 28 * TILE, y: 22.5 * TILE };
  }

  // Assegura que els portals no estan bloquejats
  for (const p of [portalPrev, portalNext]) {
    const ptx = Math.floor(p.x / TILE), pty = Math.floor(p.y / TILE);
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const nx = ptx + dx, ny = pty + dy;
        if (nx > 0 && ny > 0 && nx < MAP_W - 1 && ny < MAP_H - 1) solid[ny * MAP_W + nx] = 0;
      }
  }

  // Funció auxiliar per trobar una posició caminable
  const findWalkable = (preferRoad = true, avoidRestricted = true, minSpawnDist = 120) => {
    for (let tries = 0; tries < 240; tries++) {
      const tx = 3 + Math.floor(rng() * (MAP_W - 6));
      const ty = 3 + Math.floor(rng() * (MAP_H - 6));
      const idx = ty * MAP_W + tx;
      if (solid[idx]) continue;
      if (avoidRestricted && restricted[idx]) continue;
      if (preferRoad && tiles[idx] !== 1 && tiles[idx] !== 2 && tries < 120) continue;
      const px = (tx + 0.5) * TILE, py = (ty + 0.5) * TILE;
      if (Math.hypot(px - spawn.x, py - spawn.y) < minSpawnDist) continue;
      return { x: px, y: py };
    }
    return { x: spawn.x + minSpawnDist, y: spawn.y };
  };

  const era = ERAS[eraIdx];

  // Civils caminant pels carrers (20 NPCs)
  for (let i = 0; i < 20; i++) {
    const pos = findWalkable(true, true, 100);
    const look = era.civLooks[Math.floor(rng() * era.civLooks.length)];
    const skin = SKINS[look.skinIdx !== undefined ? look.skinIdx : Math.floor(rng() * SKINS.length)];
    const ang = rng() * Math.PI * 2;
    npcs.push({
      x: pos.x, y: pos.y, vx: Math.cos(ang), vy: Math.sin(ang),
      speed: 38 + rng() * 22, dir: ang,
      look, skin, anim: rng() * 10,
      turnTimer: 1 + rng() * 3,
      fleeTimer: 0,
      talkLine: era.talk[i % era.talk.length],
      bubble: null, bubbleTimer: 0,
    });
  }

  // Autoritats / Guàrdies patrullant i perseguint (11 guàrdies per època)
  for (let i = 0; i < 11; i++) {
    const pos = findWalkable(true, i >= 2, 220);
    const look = era.guardLooks[i % era.guardLooks.length];
    const skin = SKINS[look.skinIdx !== undefined ? look.skinIdx : Math.floor(rng() * SKINS.length)];
    const ang = rng() * Math.PI * 2;
    guards.push({
      x: pos.x, y: pos.y, homeX: pos.x, homeY: pos.y,
      vx: Math.cos(ang), vy: Math.sin(ang),
      speed: 95 + rng() * 22,
      chaseSpeed: 235 + eraIdx * 7 + rng() * 16,
      dir: ang,
      look, skin, anim: rng() * 10,
      turnTimer: 1.5 + rng() * 3,
      state: 'patrol', // 'patrol' | 'chase'
      alertTimer: 0,
      talkLine: era.guardTalk[i % era.guardTalk.length],
      bubble: null, bubbleTimer: 0,
    });
  }

  return {
    eraIdx, tiles, solid, restricted,
    buildings, props, scenes, npcs, guards, vehicles,
    portals: [portalPrev, portalNext],
    spawn,
    isSolidPx(px, py, r = 9) {
      const pts = [[px - r, py - r], [px + r, py - r], [px - r, py + r], [px + r, py + r]];
      for (const [x, y] of pts) {
        const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
        if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return true;
        if (solid[ty * MAP_W + tx]) return true;
      }
      return false;
    },
    isRestrictedPx(px, py) {
      const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
      if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return false;
      return restricted[ty * MAP_W + tx] === 1;
    },
  };
}

// Motor d'àudio sintètic (Web Audio API) amb composicions i instruments propis de cada època
const Sfx = (() => {
  let ctx = null, master = null, musicGain = null, sfxGain = null;
  let musicOn = true, musicPaused = false, eraIdx = 0, tense = false, step = 0, nextTime = 0, timer = null;
  let noiseBuf = null;

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.65; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = musicOn ? 0.32 : 0; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.72; sfxGain.connect(master);
    timer = setInterval(schedule, 45);
  }

  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  function ensureNoise() {
    if (noiseBuf || !ctx) return;
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function tone(freq, dur, type = 'square', vol = 0.3, when = 0, dest = sfxGain, slideTo = null, attack = 0.005) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.06);
  }

  function noise(dur, vol = 0.3, when = 0, filterFreq = 2000, type = 'lowpass', dest = sfxGain, q = 1) {
    if (!ctx) return;
    ensureNoise();
    const t = ctx.currentTime + when;
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = filterFreq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random()); s.stop(t + dur + 0.06);
  }

  // ==================== INSTRUMENTS HISTÒRICS SINTÈTICS ====================

  // Flauta d'os prehistòrica (buf suau + vibrato)
  function playBoneFlute(midi, dur, when, vol = 0.22) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const freq = mtof(midi);
    const o = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibG = ctx.createGain();
    const g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
    vib.frequency.value = 5.2; vibG.gain.value = 4.5;
    vib.connect(vibG); vibG.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.06);
    g.gain.setValueAtTime(vol * 0.85, t + Math.max(0.07, dur - 0.08));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(musicGain);
    o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    // Buf d'aire
    noise(dur * 0.8, vol * 0.14, when, freq * 1.8, 'bandpass', musicGain, 4);
  }

  // Corda pinçada (lira egípcia, llaüt medieval o clavecí barroc)
  function playPluck(midi, dur, when, style = 'lute', vol = 0.18) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const freq = mtof(midi);
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();

    if (style === 'harpsichord') {
      o.type = 'sawtooth';
      f.type = 'bandpass'; f.frequency.setValueAtTime(2200, t); f.Q.value = 0.8;
    } else if (style === 'lyre') {
      o.type = 'triangle';
      f.type = 'lowpass'; f.frequency.setValueAtTime(2800, t);
      f.frequency.exponentialRampToValueAtTime(650, t + dur);
    } else {
      o.type = 'sawtooth';
      f.type = 'lowpass'; f.frequency.setValueAtTime(1900, t);
      f.frequency.exponentialRampToValueAtTime(380, t + dur);
    }
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(musicGain);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // Vent antic / medieval (aulos, xeremia, flauta dolça)
  function playReed(midi, dur, when, vol = 0.14, bright = 1600) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = 'square'; o.frequency.setValueAtTime(mtof(midi), t);
    f.type = 'lowpass'; f.frequency.value = bright; f.Q.value = 2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(musicGain);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // Metall napoleònic (trompeta / trompa / tuba de marxa militar)
  function playBrass(midi, dur, when, vol = 0.16) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(mtof(midi), t);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(600, t);
    f.frequency.exponentialRampToValueAtTime(2400, t + 0.05);
    f.frequency.exponentialRampToValueAtTime(1100, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.025);
    g.gain.setValueAtTime(vol * 0.85, t + Math.max(0.03, dur - 0.05));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(musicGain);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // ==================== PARTITURES PER ÈPOCA (32 passos cadascuna) ====================
  // Notes en format MIDI (null = silenci)
  const TRACKS = [
    // 0 · PREHISTÒRIA: Ritual tribal en Re menor pentatònica (flauta d'os + tambors de pell + sonalls)
    {
      name: 'Ritual tribal i flauta d\'os',
      bpm: 94,
      melody: [
        62, null, 65, null, 69, null, 65, 62,
        60, null, 62, null, null, null, 57, null,
        62, null, 65, 67, 69, null, 72, null,
        69, 67, 65, null, 62, null, null, null,
      ],
      bass: [
        38, null, null, null, 38, null, 45, null,
        38, null, null, null, 36, null, 38, null,
        38, null, null, null, 43, null, 45, null,
        38, null, null, null, 38, null, null, null,
      ],
    },
    // 1 · HISTÒRIA ANTIGA: Melodia del Nil en escala Hijaz / Frígia dominant (Re - Mib - Fa# - Sol - La - Sib - Do)
    {
      name: 'Harpia del Nil i darbouka',
      bpm: 108,
      melody: [
        62, null, 63, 66, 67, null, 66, 63,
        62, null, 66, 67, 69, null, null, null,
        70, null, 69, 67, 66, null, 63, 62,
        66, 63, 62, null, 57, null, 62, null,
      ],
      bass: [
        50, 57, 50, 57, 51, 58, 50, 57,
        50, 57, 54, 57, 50, 57, 50, null,
        55, 58, 50, 57, 51, 54, 50, 57,
        51, 54, 50, 57, 45, 50, 50, null,
      ],
    },
    // 2 · EDAT MITJANA: Dansa medieval / Estampida en mode Dòric (Re - Mi - Fa - Sol - La - Si - Do)
    {
      name: 'Dansa de trobadors (Estampida)',
      bpm: 122,
      melody: [
        62, 65, 69, 67, 65, 64, 62, null,
        65, 67, 69, 71, 69, 67, 65, null,
        72, 71, 69, 67, 69, 65, 67, 64,
        65, 64, 62, 60, 62, null, 62, null,
      ],
      bass: [
        50, null, 57, null, 48, null, 55, null,
        53, null, 57, null, 50, null, 57, null,
        48, null, 55, null, 50, null, 57, null,
        53, null, 48, null, 50, null, 50, null,
      ],
    },
    // 3 · EDAT MODERNA: Minuet barroc per a clavecí en Sol major (estil Bach / Lully)
    {
      name: 'Minuet de cort al clavecí',
      bpm: 118,
      melody: [
        74, null, 67, 69, 71, 72, 74, null,
        67, null, 67, null, 76, null, 72, 74,
        76, 78, 79, null, 67, null, 67, null,
        72, 74, 72, 71, 69, 71, 67, null,
      ],
      bass: [
        55, 59, 62, 59, 55, 59, 62, 59,
        52, 55, 59, 55, 48, 52, 55, 52,
        48, 55, 52, 55, 50, 54, 57, 54,
        48, 52, 50, 54, 55, 59, 55, null,
      ],
    },
    // 4 · EDAT CONTEMPORÀNIA: Marxa heroica / napoleònica del s. XIX en Do menor (metalls + caixa militar)
    {
      name: 'Marxa imperial del segle XIX',
      bpm: 116,
      melody: [
        60, null, 60, 63, 67, null, 67, null,
        68, 67, 65, 63, 62, null, 55, null,
        60, null, 63, 67, 72, null, 70, 68,
        67, 65, 63, 62, 60, null, null, null,
      ],
      bass: [
        48, null, 55, null, 48, null, 55, null,
        53, null, 48, null, 43, null, 50, null,
        48, null, 51, null, 48, null, 53, null,
        55, null, 43, null, 48, null, 48, null,
      ],
    },
  ];

  function schedule() {
    if (!ctx || !musicOn || musicPaused) return;
    const tr = TRACKS[eraIdx] || TRACKS[0];
    const spb = 60 / (tr.bpm * (tense ? 1.18 : 1)) / 2; // corxeres
    if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;

    while (nextTime < ctx.currentTime + 0.18) {
      const when = nextTime - ctx.currentTime;
      const s = step % 32;
      const mel = tr.melody[s];
      const bas = tr.bass[s];

      if (eraIdx === 0) {
        // Prehistòria: flauta d'os + bordó greu + tambors tribals + sonalls
        if (mel !== null) playBoneFlute(mel, spb * 1.9, when, 0.24);
        if (bas !== null) tone(mtof(bas), spb * 3.5, 'sine', 0.18, when, musicGain, null, 0.04);
        if (s % 4 === 0) tone(86, 0.24, 'sine', 0.36, when, musicGain, 44);
        if (s % 8 === 3 || s % 8 === 6) tone(135, 0.14, 'sine', 0.22, when, musicGain, 78);
        if (s % 2 === 1) noise(0.05, 0.08, when, 3600, 'highpass', musicGain);
      } else if (eraIdx === 1) {
        // Història Antiga: aulos/ney + lira egípcia + darbouka (dum-tek-tek-dum-tek)
        if (mel !== null) playReed(mel, spb * 1.5, when, 0.13, 1750);
        if (bas !== null) playPluck(bas, spb * 1.4, when, 'lyre', 0.17);
        if (s % 8 === 0 || s % 8 === 5) tone(108, 0.22, 'sine', 0.32, when, musicGain, 58); // dum
        if (s % 8 === 2 || s % 8 === 3 || s % 8 === 6) noise(0.06, 0.13, when, 2900, 'bandpass', musicGain, 2); // tek
      } else if (eraIdx === 2) {
        // Edat Mitjana: flauta/xeremia + llaüt + bordó de viola de roda + tamborí
        if (mel !== null) playReed(mel, spb * 1.15, when, 0.13, 2100);
        if (bas !== null) playPluck(bas, spb * 1.7, when, 'lute', 0.18);
        if (s % 16 === 0) {
          tone(mtof(38), spb * 15, 'triangle', 0.09, when, musicGain, null, 0.08); // bordó Re
          tone(mtof(45), spb * 15, 'triangle', 0.06, when, musicGain, null, 0.08); // bordó La
        }
        if (s % 4 === 0) tone(98, 0.18, 'sine', 0.28, when, musicGain, 54);
        if (s % 4 === 2) noise(0.07, 0.09, when, 1800, 'bandpass', musicGain);
      } else if (eraIdx === 3) {
        // Edat Moderna: clavecí barroc a dues veus + coixí de cordes suau
        if (mel !== null) playPluck(mel, spb * 1.6, when, 'harpsichord', 0.17);
        if (bas !== null) playPluck(bas, spb * 1.3, when, 'harpsichord', 0.12);
        if (s % 8 === 0 && bas !== null) tone(mtof(bas - 12), spb * 7.5, 'triangle', 0.12, when, musicGain, null, 0.06);
      } else {
        // Edat Contemporània: fanfàrria de metalls + tuba + caixa militar napoleònica
        if (mel !== null) playBrass(mel, spb * 1.45, when, 0.15);
        if (bas !== null) playBrass(bas, spb * 1.3, when, 0.14);
        if (s % 4 === 0) tone(78, 0.22, 'sine', 0.34, when, musicGain, 44); // bombo
        if (s % 2 === 1 || s % 8 === 6) noise(0.08, 0.15, when, 2400, 'bandpass', musicGain, 1.4); // caixa militar
      }

      // Capa extra d'urgència en persecució GTA
      if (tense && s % 2 === 0) {
        tone(66, 0.12, 'sine', 0.22, when, musicGain, 38);
      }

      step++;
      nextTime += spb;
    }
  }

  return {
    init,
    setEra(i) { eraIdx = i; step = 0; },
    setTense(t) { tense = t; },
    setPaused(p) {
      musicPaused = !!p;
      if (musicGain) musicGain.gain.value = (!musicPaused && musicOn) ? 0.32 : 0;
      if (!musicPaused && ctx) nextTime = ctx.currentTime + 0.08;
    },
    getTrackName(i = eraIdx) { return (TRACKS[i] || TRACKS[0]).name; },
    toggleMusic() { musicOn = !musicOn; if (musicGain) musicGain.gain.value = (!musicPaused && musicOn) ? 0.32 : 0; return musicOn; },
    get musicOn() { return musicOn; },
    step() { noise(0.04, 0.05, 0, 800); },
    talk() { tone(500 + Math.random() * 300, 0.05, 'square', 0.06); },
    push() { noise(0.15, 0.3, 0, 600); tone(200, 0.15, 'square', 0.1, 0, sfxGain, 90); },
    alert() {
      const e = eraIdx;
      if (e === 0) { tone(110, 0.8, 'sawtooth', 0.15, 0, sfxGain, 160, 0.1); }
      else if (e === 4) { tone(660, 0.12, 'square', 0.12); tone(880, 0.12, 'square', 0.12, 0.14); tone(660, 0.12, 'square', 0.12, 0.28); }
      else { tone(392, 0.15, 'sawtooth', 0.12); tone(523, 0.15, 'sawtooth', 0.12, 0.16); tone(659, 0.3, 'sawtooth', 0.12, 0.32); }
    },
    star() { tone(880, 0.1, 'square', 0.08); tone(1320, 0.12, 'square', 0.06, 0.08); },
    portal() { tone(200, 1.2, 'sine', 0.25, 0, sfxGain, 1600, 0.2); tone(300, 1.2, 'triangle', 0.15, 0.1, sfxGain, 2400, 0.2); noise(1.2, 0.15, 0, 1500, 'bandpass'); },
    denied() { tone(180, 0.25, 'square', 0.12); tone(140, 0.3, 'square', 0.12, 0.2); },
    arrest() { noise(0.3, 0.4, 0, 400); tone(150, 0.4, 'sawtooth', 0.15, 0, sfxGain, 60); tone(98, 0.8, 'sawtooth', 0.12, 0.3); },
    correct() { tone(660, 0.1, 'square', 0.1); tone(880, 0.1, 'square', 0.1, 0.1); tone(1320, 0.2, 'square', 0.1, 0.2); },
    wrong() { tone(220, 0.25, 'sawtooth', 0.14); tone(165, 0.4, 'sawtooth', 0.14, 0.2); },
    freed() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.15, i * 0.12)); },
    relic() {
      [587, 740, 880, 1175, 1480].forEach((f, i) => tone(f, 0.22, 'triangle', 0.16, i * 0.065));
      tone(1760, 0.32, 'sine', 0.12, 0.28);
    },
    drumroll(d = 2) { for (let t = 0; t < d; t += 0.05) noise(0.05, 0.08 + t * 0.06, t, 900, 'bandpass'); },
    hit() { noise(0.5, 0.5, 0, 300); tone(80, 0.5, 'sine', 0.4, 0, sfxGain, 30); },
    splash() { noise(0.8, 0.4, 0, 1200, 'bandpass'); },
    volley() { for (let i = 0; i < 5; i++) noise(0.35, 0.5, i * 0.03, 900); },
    blade() { noise(0.6, 0.2, 0, 4000, 'highpass'); },
    wasted() { tone(196, 1.6, 'sawtooth', 0.12, 0, sfxGain, 98, 0.02); tone(147, 1.8, 'sawtooth', 0.1, 0.1, sfxGain, 73, 0.02); },
    victory() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.3, 'triangle', 0.16, i * 0.15)); },
    whistle() { tone(2200, 0.25, 'sine', 0.12, 0, sfxGain, 2600); },
    train() { tone(330, 0.6, 'sawtooth', 0.08, 0, sfxGain, 300); tone(415, 0.6, 'sawtooth', 0.06); },
  };
})();

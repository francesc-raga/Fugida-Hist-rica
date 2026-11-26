// Sistema de Judici / Interrogatori (5 preguntes) i Escena d'Execució + Game Over estil GTA
const Trial = (() => {
  const usedByEra = [new Set(), new Set(), new Set(), new Set(), new Set()];
  let active = false;
  let eraIdx = 0;
  let quiz = [];
  let qIndex = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let totalCorrect = 0;
  let locked = false;
  let onDone = null;

  function pickQuestions(eIdx, count = 5) {
    const bank = QUESTIONS[eIdx];
    const used = usedByEra[eIdx];
    let pool = bank.map((q, i) => ({ q, i })).filter(item => !used.has(item.i));
    if (pool.length < count) {
      used.clear();
      pool = bank.map((q, i) => ({ q, i }));
    }
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, count);
    chosen.forEach(item => used.add(item.i));

    return chosen.map(({ q }) => {
      const opts = q.o.map((text, idx) => ({ text, correct: idx === 0 }));
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return { prompt: q.q, opts };
    });
  }

  function drawGuardPortrait(canvas, eIdx) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const era = ERAS[eIdx];
    const look = era.guardLooks[0];

    ctx.fillStyle = era.pal.sky;
    ctx.fillRect(0, 0, w, h);
    // Fons dramàtic amb rajos
    ctx.fillStyle = 'rgba(255,220,140,0.08)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(w / 2, h);
      ctx.lineTo(i * 28, 0);
      ctx.lineTo(i * 28 + 14, 0);
      ctx.fill();
    }

    // Espatlles / uniforme
    ctx.fillStyle = look.top;
    ctx.fillRect(20, 68, 72, 44);
    if (look.tabard) {
      ctx.fillStyle = look.tabard;
      ctx.fillRect(36, 70, 40, 42);
    }
    if (look.belt) {
      ctx.fillStyle = look.belt;
      ctx.fillRect(24, 86, 64, 8);
    }

    // Coll i cara
    ctx.fillStyle = SKINS[look.skinIdx !== undefined ? look.skinIdx : 1];
    ctx.fillRect(46, 56, 20, 16);
    ctx.fillRect(34, 24, 44, 38);

    // Ulls severs i celles
    ctx.fillStyle = '#111';
    ctx.fillRect(42, 38, 6, 5);
    ctx.fillRect(64, 38, 6, 5);
    ctx.fillRect(40, 33, 10, 3);
    ctx.fillRect(62, 33, 10, 3);
    // Boca seriosa
    ctx.fillRect(48, 52, 16, 3);

    // Casc / Barret segons època
    ctx.fillStyle = look.hatColor || '#333';
    if (eIdx === 0) {
      ctx.fillRect(32, 20, 48, 8);
      ctx.fillStyle = '#c82020';
      ctx.fillRect(38, 46, 8, 3); ctx.fillRect(66, 46, 8, 3); // pintura de guerra
    } else if (eIdx === 1) {
      ctx.fillRect(26, 14, 60, 44);
      ctx.fillStyle = SKINS[2];
      ctx.fillRect(36, 26, 40, 34);
      ctx.fillStyle = '#111';
      ctx.fillRect(42, 38, 6, 5); ctx.fillRect(64, 38, 6, 5); ctx.fillRect(48, 52, 16, 3);
      ctx.fillStyle = '#d4a017';
      ctx.fillRect(28, 22, 56, 4);
    } else if (eIdx === 2) {
      ctx.fillStyle = '#8b919b';
      ctx.fillRect(24, 14, 64, 16);
      ctx.fillRect(32, 8, 48, 12);
    } else if (eIdx === 3) {
      ctx.fillStyle = '#1c1c1c';
      ctx.fillRect(20, 18, 72, 8);
      ctx.fillRect(32, 8, 48, 12);
      ctx.fillStyle = '#e53935';
      ctx.fillRect(72, 6, 12, 16); // ploma de mosqueter
    } else {
      ctx.fillStyle = '#151820';
      ctx.fillRect(32, 4, 48, 24);
      ctx.fillStyle = '#e53935';
      ctx.fillRect(52, 2, 8, 10);
      ctx.fillStyle = '#d4a017';
      ctx.fillRect(44, 14, 24, 4);
    }
  }

  function start(eIdx, callback) {
    active = true;
    eraIdx = eIdx;
    onDone = callback;
    quiz = pickQuestions(eIdx, 5);
    qIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    locked = false;

    const era = ERAS[eIdx];
    const modal = document.getElementById('trial-modal');
    document.getElementById('trial-court').textContent = era.court;
    document.getElementById('trial-era').textContent = `${era.name} (${era.years})`;
    document.getElementById('trial-quote').textContent = `«${era.arrestLines[Math.floor(Math.random() * era.arrestLines.length)]}»`;
    document.getElementById('trial-feedback').textContent = 'Respon 4 o 5 preguntes bé per quedar lliure. Si en falles 2, seràs condemnat!';
    document.getElementById('trial-feedback').className = 'trial-feedback';
    drawGuardPortrait(document.getElementById('trial-portrait'), eIdx);

    modal.classList.remove('hidden');
    renderQuestion();
  }

  function renderQuestion() {
    const item = quiz[qIndex];
    document.getElementById('trial-progress').textContent = `Pregunta ${qIndex + 1} / 5  ·  Encerts: ${correctCount}  ·  Errors: ${wrongCount}/1 permès`;
    document.getElementById('trial-question').textContent = item.prompt;

    const box = document.getElementById('trial-options');
    box.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    item.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'trial-opt';
      btn.innerHTML = `<span class="opt-key">${letters[i]}</span><span>${opt.text}</span>`;
      btn.onclick = () => choose(i, btn);
      box.appendChild(btn);
    });
  }

  function choose(optIdx, btnEl) {
    if (locked) return;
    locked = true;
    const item = quiz[qIndex];
    const chosen = item.opts[optIdx];
    const buttons = document.querySelectorAll('#trial-options .trial-opt');
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (item.opts[i].correct) b.classList.add('correct');
    });

    const fb = document.getElementById('trial-feedback');
    if (chosen.correct) {
      correctCount++;
      totalCorrect++;
      Sfx.correct();
      fb.textContent = '✓ Resposta correcta!';
      fb.className = 'trial-feedback ok';
    } else {
      wrongCount++;
      btnEl.classList.add('wrong');
      Sfx.wrong();
      fb.textContent = wrongCount >= 2
        ? '✗ Segon error! El tribunal dicta sentència de mort...'
        : '✗ Error! Ja has gastat l\'únic error permès. Compte!';
      fb.className = 'trial-feedback bad';
    }

    document.getElementById('trial-progress').textContent = `Pregunta ${qIndex + 1} / 5  ·  Encerts: ${correctCount}  ·  Errors: ${wrongCount}/1 permès`;

    setTimeout(() => {
      if (wrongCount >= 2) {
        finish(false);
      } else if (qIndex + 1 >= quiz.length) {
        finish(true);
      } else {
        qIndex++;
        locked = false;
        renderQuestion();
      }
    }, 1100);
  }

  function finish(survived) {
    const era = ERAS[eraIdx];
    const modal = document.getElementById('trial-modal');
    if (survived) {
      Sfx.freed();
      document.getElementById('trial-quote').textContent = `«${era.freeLines[0]}»`;
      document.getElementById('trial-feedback').textContent = `ABSOLT! Has encertat ${correctCount} de 5 preguntes. Quedes en llibertat!`;
      document.getElementById('trial-feedback').className = 'trial-feedback ok';
      setTimeout(() => {
        modal.classList.add('hidden');
        active = false;
        if (onDone) onDone(true);
      }, 1500);
    } else {
      modal.classList.add('hidden');
      playExecution(eraIdx, () => {
        active = false;
        if (onDone) onDone(false);
      });
    }
  }

  // Escena animada estilitzada (retro pixel-art) pròpia de cada època + pantalla EXECUTAT estil GTA
  function playExecution(eIdx, doneCb) {
    const overlay = document.getElementById('exec-overlay');
    const canvas = document.getElementById('exec-canvas');
    const titleEl = document.getElementById('exec-title');
    const subEl = document.getElementById('exec-sub');
    const wastedBox = document.getElementById('wasted-box');

    const era = ERAS[eIdx];
    const titles = [
      'LLANCES DEL CLAN',
      'ELS COCODRILS DEL NIL',
      'LA FORCA FEUDAL',
      'LA GUILLOTINA',
      'ESCAMOT D\'AFUSELLAMENT',
    ];
    titleEl.textContent = titles[eIdx];
    subEl.textContent = `«${era.deathLines[0]}»`;
    wastedBox.classList.add('hidden');
    overlay.classList.remove('hidden');

    Sfx.drumroll(1.9);
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const startT = performance.now();
    let struck = false;

    function frame(now) {
      const elapsed = (now - startT) / 1000;
      const p = Math.min(1, elapsed / 2.2);

      // Fons dramàtic
      ctx.fillStyle = '#0e0b12';
      ctx.fillRect(0, 0, W, H);

      // Cel roig/ocre segons època
      ctx.fillStyle = eIdx === 1 ? '#4a2c14' : eIdx === 4 ? '#1e2430' : '#2c1518';
      ctx.fillRect(0, 0, W, H * 0.68);
      ctx.fillStyle = '#1b1a1e';
      ctx.fillRect(0, H * 0.68, W, H * 0.32);

      if (eIdx === 0) {
        // Prehistòria: guerrers amb llances avançant en silueta
        ctx.fillStyle = '#ff7b00';
        ctx.beginPath(); ctx.arc(W / 2, H * 0.68, 45, Math.PI, 0); ctx.fill();
        // Protagonista al centre
        ctx.fillStyle = '#00e5ff'; ctx.fillRect(W / 2 - 8, H * 0.54, 16, 26);
        ctx.fillStyle = '#f1c27d'; ctx.fillRect(W / 2 - 6, H * 0.46, 12, 12);
        // Llances acostant-se des dels dos costats
        const dist = (1 - Math.min(1, p * 1.15)) * 120;
        ctx.fillStyle = '#111';
        ctx.fillRect(40, H * 0.5, 16, 36);
        ctx.fillRect(W - 56, H * 0.5, 16, 36);
        ctx.fillStyle = '#d4c8a0';
        ctx.fillRect(56, H * 0.56, W / 2 - 64 - dist, 4);
        ctx.fillRect(W / 2 + 8 + dist, H * 0.56, W / 2 - 64 - dist, 4);
      } else if (eIdx === 1) {
        // Història Antiga: passarel·la sobre el Nil amb cocodrils
        ctx.fillStyle = '#1e5b88';
        ctx.fillRect(0, H * 0.66, W, H * 0.34);
        ctx.fillStyle = '#7a5230';
        ctx.fillRect(0, H * 0.52, W * 0.45, 10);
        // Cocodrils nedant sota la passarel·la
        const cx = W * 0.52 + Math.sin(elapsed * 5) * 14;
        ctx.fillStyle = '#2d6a2d';
        ctx.fillRect(cx, H * 0.72, 54, 14);
        ctx.fillStyle = '#aed581';
        ctx.fillRect(cx + 6, H * 0.72, 6, 4);
        // Protagonista caient cap a l'aigua al final
        const py = p < 0.75 ? H * 0.38 : H * 0.38 + ((p - 0.75) / 0.25) * 65;
        ctx.fillStyle = '#00e5ff'; ctx.fillRect(W * 0.42, py, 14, 24);
      } else if (eIdx === 2) {
        // Edat Mitjana: silueta del patíbul medieval
        ctx.fillStyle = '#111';
        ctx.fillRect(W * 0.32, H * 0.2, 12, H * 0.5);
        ctx.fillRect(W * 0.32, H * 0.2, 95, 10);
        ctx.fillRect(W * 0.25, H * 0.68, 160, 14);
        // Corda i silueta
        ctx.fillStyle = '#c8a86b';
        ctx.fillRect(W * 0.32 + 78, H * 0.24, 4, 28 + (p > 0.85 ? 16 : 0));
        ctx.fillStyle = '#00e5ff';
        ctx.fillRect(W * 0.32 + 73, H * 0.42 + (p > 0.85 ? 14 : 0), 14, 24);
      } else if (eIdx === 3) {
        // Edat Moderna: silueta de la guillotina a la plaça
        ctx.fillStyle = '#111';
        ctx.fillRect(W * 0.38, H * 0.14, 10, H * 0.56);
        ctx.fillRect(W * 0.58, H * 0.14, 10, H * 0.56);
        ctx.fillRect(W * 0.36, H * 0.14, W * 0.26, 10);
        // Fulla metàl·lica baixant ràpid al final
        const bladeY = p < 0.8 ? H * 0.2 : H * 0.2 + ((p - 0.8) / 0.2) * (H * 0.42);
        ctx.fillStyle = '#cfd8dc';
        ctx.beginPath();
        ctx.moveTo(W * 0.41, bladeY);
        ctx.lineTo(W * 0.57, bladeY);
        ctx.lineTo(W * 0.57, bladeY + 18);
        ctx.lineTo(W * 0.41, bladeY + 8);
        ctx.fill();
      } else {
        // Edat Contemporània: escamot d'afusellament napoleònic
        for (let i = 0; i < 4; i++) {
          const sx = 45 + i * 26;
          ctx.fillStyle = '#1c3a8a'; ctx.fillRect(sx, H * 0.48, 14, 28);
          ctx.fillStyle = '#111'; ctx.fillRect(sx + 2, H * 0.38, 10, 10);
          ctx.fillStyle = '#5a3a1e'; ctx.fillRect(sx + 12, H * 0.53, 24, 3);
          if (p > 0.82 && p < 0.96) {
            ctx.fillStyle = '#ffeb3b';
            ctx.beginPath(); ctx.arc(sx + 40, H * 0.54, 8, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.fillStyle = '#00e5ff'; ctx.fillRect(W - 76, H * 0.5, 14, 26);
      }

      // Tall dramàtic a negre + efecte sonor a l'instant final
      if (p >= 0.88 && !struck) {
        struck = true;
        if (eIdx === 1) Sfx.splash();
        else if (eIdx === 3) Sfx.blade();
        else if (eIdx === 4) Sfx.volley();
        else Sfx.hit();
      }
      if (p >= 0.94) {
        ctx.fillStyle = 'rgba(0,0,0,0.92)';
        ctx.fillRect(0, 0, W, H);
      }

      if (elapsed < 2.4) {
        requestAnimationFrame(frame);
      } else {
        Sfx.wasted();
        wastedBox.classList.remove('hidden');
        if (doneCb) doneCb();
      }
    }
    requestAnimationFrame(frame);
  }

  return {
    start,
    get isActive() { return active; },
    get totalCorrect() { return totalCorrect; },
    addCorrect() { totalCorrect++; },
    resetHistory() { usedByEra.forEach(s => s.clear()); totalCorrect = 0; },
  };
})();

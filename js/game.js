// Nucli principal del joc: bucle, físiques, IA de guàrdies, sistema de cerca GTA i portals
(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const miniCanvas = document.getElementById('minimap-canvas');
  const mctx = miniCanvas.getContext('2d');

  // Estat del joc
  let running = false;
  let paused = false;
  let videoPlaying = false;
  let relicQuizActive = false;
  let relicQuizLocked = false;
  let gameOver = false;
  let eraIdx = 0;
  let world = null;
  let wanted = 0; // 0..5
  let wantedDecayTimer = 0;
  let arrestsSurvived = 0;
  let eraTrialsPassed = new Set();
  let visitedEras = new Set([0]);
  let allRelics = [];
  let playSeconds = 0;
  let relicBannerTimer = 0;
  let invulnTimer = 0;
  let restrictedCooldown = 0;
  let transition = { active: false, t: 0, targetEra: 0, color: '#29b6f6', switched: false };
  let shockwaves = []; // efectes visuals d'aldarulls
  let particles = [];
  let toastText = '';
  let toastTimer = 0;
  let timeSec = 0;
  let stepTimer = 0;

  const player = {
    x: 0, y: 0, dir: 0, anim: 0,
    speed: 155, sprintSpeed: 235,
    skin: '#f1c27d',
    look: { top: '#1e293b', bottom: '#0f172a', hair: '#2b1a0e', hat: 'hood', hatColor: '#1e293b' },
    bubble: null, bubbleTimer: 0,
  };

  const keys = new Set();

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function showToast(msg, dur = 3.2) {
    toastText = msg;
    toastTimer = dur;
  }

  // ==================== CINEMÀTIQUES EN VÍDEO PER ÈPOCA ====================
  const ERA_VIDEO_FILES = [
    'prehistoria.mp4',
    'antiga.mp4',
    'mitjana.mp4',
    'moderna.mp4',
    'contemporania.mp4',
  ];
  const videoOverlay = document.getElementById('video-overlay');
  const eraVideo = document.getElementById('era-video');
  const btnSkipVideo = document.getElementById('btn-skip-video');

  function getEraVideoSrc(idx) {
    const file = ERA_VIDEO_FILES[idx] || ERA_VIDEO_FILES[0];
    return window.location.protocol === 'file:' ? `videos/${file}` : `/videos/${file}`;
  }

  function finishVideo() {
    if (!videoPlaying) return;
    videoPlaying = false;
    eraVideo.onended = null;
    eraVideo.onerror = null;
    try { eraVideo.pause(); } catch (_) {}
    eraVideo.removeAttribute('src');
    eraVideo.load();
    videoOverlay.classList.add('hidden');
    keys.clear();
    if (!Trial.isActive && !relicQuizActive && !gameOver) {
      paused = false;
      Sfx.setPaused(false);
    }
  }

  function playEraVideo(idx) {
    if (!videoOverlay || !eraVideo) return;
    if (videoPlaying) finishVideo();

    videoPlaying = true;
    paused = true;
    keys.clear();
    Sfx.setPaused(true);

    const src = getEraVideoSrc(idx);
    eraVideo.onended = () => finishVideo();
    eraVideo.onerror = () => finishVideo();
    eraVideo.currentTime = 0;
    eraVideo.src = src;
    videoOverlay.classList.remove('hidden');

    const playPromise = eraVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Si el navegador bloqueja l'autoplay o el fitxer no existeix, ignorem silenciosament
        finishVideo();
      });
    }
  }

  if (btnSkipVideo) {
    btnSkipVideo.addEventListener('click', () => finishVideo());
  }

  function loadEra(idx, fromDir = null) {
    eraIdx = idx;
    visitedEras.add(idx);
    world = buildWorld(idx);
    Render.bakeGround(world);
    Sfx.setEra(idx);

    // Si venim d'un portal, apareixem a prop del portal oposat (amb un petit marge segur)
    if (fromDir === 'next') {
      player.x = world.portals[0].x + 64;
      player.y = world.portals[0].y;
    } else if (fromDir === 'prev') {
      player.x = world.portals[1].x - 64;
      player.y = world.portals[1].y;
    } else {
      player.x = world.spawn.x;
      player.y = world.spawn.y;
    }

    wanted = 0;
    Sfx.setTense(false);
    invulnTimer = 2.0;
    shockwaves = [];
    particles = [];
    updateHud();
    const musicBtn = document.getElementById('btn-music');
    if (musicBtn) musicBtn.title = `Música actual: ${Sfx.getTrackName(idx)}`;
    showToast(`${ERAS[idx].name} (${ERAS[idx].years}) · ♪ ${Sfx.getTrackName(idx)}`, 4.0);
  }

  function triggerPortal(portal) {
    if (transition.active) return;
    Sfx.portal();
    transition = {
      active: true,
      t: 0,
      targetEra: portal.target,
      dir: portal.dir,
      color: portal.dir === 'prev' ? '#29b6f6' : '#ffca28',
      switched: false,
    };
  }

  function addWanted(amount, reason) {
    if (invulnTimer > 0) return;
    const prev = wanted;
    wanted = Math.min(5, wanted + amount);
    wantedDecayTimer = 8.0;
    if (wanted > prev) {
      Sfx.star();
      if (prev === 0) Sfx.alert();
      Sfx.setTense(true);
      if (reason) showToast(`⚠ ${reason}`, 2.4);
    }
    // Alerta els guàrdies propers
    for (const g of world.guards) {
      if (Math.hypot(g.x - player.x, g.y - player.y) < 380) {
        g.state = 'chase';
        g.alertTimer = 10;
      }
    }
    updateHud();
  }

  function triggerAction() {
    if (!running || paused || gameOver || transition.active || Trial.isActive || relicQuizActive) return;

    // 1. Comprova si som prop d'un portal
    for (const p of world.portals) {
      if (Math.hypot(player.x - p.x, player.y - p.y) < 58) {
        triggerPortal(p);
        return;
      }
    }

    // 1b. Comprova si som prop d'una relíquia pendent per respondre la pregunta i recollir-la
    const eraRelics = allRelics[eraIdx] || [];
    for (const r of eraRelics) {
      if (!r.collected && Math.hypot(player.x - r.x, player.y - r.y) < 52) {
        openRelicQuiz(r);
        return;
      }
    }

    // 2. Comprova si hi ha un civil o guàrdia a prop per parlar-hi o empènyer-lo
    let nearestNpc = null, minD = 64;
    for (const n of world.npcs) {
      const d = Math.hypot(player.x - n.x, player.y - n.y);
      if (d < minD) { minD = d; nearestNpc = n; }
    }
    if (nearestNpc) {
      nearestNpc.bubble = nearestNpc.talkLine;
      nearestNpc.bubbleTimer = 4.2;
      Sfx.talk();
      showToast(`Ciutadà: «${nearestNpc.talkLine}»`, 4.0);
      return;
    }

    // 3. Altrament, causa un aldarull estil GTA (crida / empenta) per cridar l'atenció!
    causeDisturbance();
  }

  function causeDisturbance() {
    if (!running || paused || gameOver || transition.active || Trial.isActive) return;
    Sfx.push();
    shockwaves.push({ x: player.x, y: player.y, r: 8, maxR: 130, alpha: 1 });
    player.bubble = 'Ei, vigileu!';
    player.bubbleTimer = 1.6;

    // Espanta civils propers
    let scared = false;
    for (const n of world.npcs) {
      if (Math.hypot(n.x - player.x, n.y - player.y) < 160) {
        n.fleeTimer = 4.0;
        n.bubble = 'Auxili! Guàrdies!';
        n.bubbleTimer = 2.5;
        scared = true;
      }
    }
    // Alerta guàrdies propers
    let guardHeard = false;
    for (const g of world.guards) {
      if (Math.hypot(g.x - player.x, g.y - player.y) < 320) {
        g.state = 'chase';
        g.alertTimer = 10;
        g.bubble = 'Alto! Què fas?!';
        g.bubbleTimer = 2.5;
        guardHeard = true;
      }
    }
    if (guardHeard || scared) {
      addWanted(1, 'Aldarulls al carrer! Els guàrdies et busquen!');
    } else {
      showToast('Has fet soroll, però no hi ha cap guàrdia a prop.', 1.8);
    }
  }

  function arrestPlayer(guard) {
    if (Trial.isActive || invulnTimer > 0) return;
    paused = true;
    Sfx.arrest();
    Sfx.setTense(false);
    Trial.start(eraIdx, (survived) => {
      if (survived) {
        const firstInEra = !eraTrialsPassed.has(eraIdx);
        eraTrialsPassed.add(eraIdx);
        arrestsSurvived++;
        wanted = 0;
        invulnTimer = 4.0;
        // Allunya els guàrdies propers i torna'ls a patrulla
        for (const g of world.guards) {
          g.state = 'patrol';
          g.alertTimer = 0;
          if (Math.hypot(g.x - player.x, g.y - player.y) < 240) {
            g.x = g.homeX;
            g.y = g.homeY;
          }
        }
        // Si estava en zona restringida, el portem al punt d'aparició segur
        if (world.isRestrictedPx(player.x, player.y)) {
          player.x = world.spawn.x;
          player.y = world.spawn.y;
        }
        paused = false;
        updateHud();
        showToast(
          firstInEra
            ? 'Quedes lliure! Els guàrdies ara corren molt més a poc a poc.'
            : 'Quedes lliure! Nivell de cerca reiniciat.',
          3.5
        );
      } else {
        gameOver = true;
        document.getElementById('wasted-stats').textContent =
          `Època: ${ERAS[eraIdx].name} · Detencions superades: ${arrestsSurvived} · Èpoques visitades: ${visitedEras.size}/5`;
      }
    });
  }

  // Controls de teclat
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();

    if (videoPlaying) {
      if (k === ' ') finishVideo();
      return;
    }

    keys.add(k);

    if (relicQuizActive) {
      const map = { '1': 0, 'a': 0, '2': 1, 'b': 1, '3': 2, 'c': 2, '4': 3, 'd': 3 };
      if (map[k] !== undefined) {
        const btns = document.querySelectorAll('#relic-q-options .trial-opt');
        if (btns[map[k]] && !btns[map[k]].disabled) btns[map[k]].click();
      }
      return;
    }

    if (Trial.isActive) {
      const map = { '1': 0, 'a': 0, '2': 1, 'b': 1, '3': 2, 'c': 2, '4': 3, 'd': 3 };
      if (map[k] !== undefined) {
        const btns = document.querySelectorAll('#trial-options .trial-opt');
        if (btns[map[k]] && !btns[map[k]].disabled) btns[map[k]].click();
      }
      return;
    }

    if (k === 'e') triggerAction();
    if (k === ' ') causeDisturbance();
    if (k === 'm') {
      const on = Sfx.toggleMusic();
      document.getElementById('btn-music').textContent = on ? '🔊 Música: SÍ' : '🔇 Música: NO';
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  // Actualització del HUD superior i la brúixola de portals
  function updateHud() {
    const era = ERAS[eraIdx];
    document.getElementById('hud-era').textContent = era.name;
    document.getElementById('hud-years').textContent = era.years;
    document.getElementById('hud-arrests').textContent = arrestsSurvived;

    const starsEl = document.getElementById('hud-stars');
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += `<span class="star ${i <= wanted ? 'on' : ''}">★</span>`;
    }
    starsEl.innerHTML = html;
    updateRelicHud();
  }

  function updateRelicHud() {
    if (!allRelics || !allRelics[eraIdx]) return;
    const eraRelics = allRelics[eraIdx];
    const eraFound = eraRelics.filter(r => r.collected).length;
    let totalFound = 0;
    for (const list of allRelics) totalFound += list.filter(r => r.collected).length;

    const iconsEl = document.getElementById('hud-era-relics');
    if (iconsEl) {
      iconsEl.innerHTML = eraRelics.map(r =>
        `<span class="relic-slot ${r.collected ? 'found' : ''}" title="${r.collected ? r.name : 'Relíquia per descobrir'}">${r.icon}</span>`
      ).join('');
    }
    const eraCnt = document.getElementById('hud-era-count');
    if (eraCnt) eraCnt.textContent = `${eraFound}/5`;
    const totCnt = document.getElementById('hud-total-count');
    if (totCnt) totCnt.textContent = `${totalFound}/25`;
  }

  function showRelicBanner(relic) {
    const banner = document.getElementById('relic-banner');
    if (!banner) return;
    document.getElementById('relic-banner-icon').textContent = relic.icon;
    document.getElementById('relic-banner-name').textContent = relic.name;
    document.getElementById('relic-banner-desc').textContent = relic.desc;
    banner.classList.remove('hidden');
    relicBannerTimer = 4.0;
  }

  function openRelicQuiz(relic) {
    if (relicQuizActive || Trial.isActive || videoPlaying || gameOver || relic.collected) return;
    relicQuizActive = true;
    relicQuizLocked = false;
    paused = true;
    keys.clear();

    const qList = relic.questions || [];
    const qObj = qList[relic.qCursor % qList.length];
    relic.qCursor = (relic.qCursor + 1) % qList.length;

    const opts = qObj.o.map((text, idx) => ({ text, correct: idx === 0 }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }

    document.getElementById('relic-q-icon').textContent = relic.icon;
    document.getElementById('relic-q-name').textContent = relic.name;
    document.getElementById('relic-q-era').textContent = ERAS[eraIdx].name;
    document.getElementById('relic-q-prompt').textContent = qObj.q;

    const fb = document.getElementById('relic-q-feedback');
    fb.textContent = 'Encerta la pregunta per poder recollir aquesta relíquia!';
    fb.className = 'trial-feedback';

    const box = document.getElementById('relic-q-options');
    box.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'trial-opt';
      btn.innerHTML = `<span class="opt-key">${letters[i]}</span><span>${opt.text}</span>`;
      btn.onclick = () => {
        if (relicQuizLocked) return;
        relicQuizLocked = true;

        const allBtns = box.querySelectorAll('.trial-opt');
        allBtns.forEach((b, idx) => {
          b.disabled = true;
          if (opts[idx].correct) b.classList.add('correct');
        });

        if (opt.correct) {
          Trial.addCorrect();
          Sfx.relic();
          fb.textContent = `✓ Resposta correcta! Has aconseguit: ${relic.name}!`;
          fb.className = 'trial-feedback ok';

          setTimeout(() => {
            document.getElementById('relic-modal').classList.add('hidden');
            relicQuizActive = false;
            relic.collected = true;
            relic.requireExit = false;
            spawnRelicParticles(relic.x, relic.y);
            showRelicBanner(relic);
            updateRelicHud();
            invulnTimer = Math.max(invulnTimer, 1.8);

            let totalFound = 0;
            for (const list of allRelics) totalFound += list.filter(item => item.collected).length;
            if (totalFound >= 25) {
              triggerVictory();
            } else {
              paused = false;
            }
          }, 950);
        } else {
          btn.classList.add('wrong');
          Sfx.wrong();
          relic.requireExit = true;
          fb.textContent = '✗ Incorrecte! No has pogut agafar la relíquia. Allunya\'t o prem [E] per tornar-ho a intentar.';
          fb.className = 'trial-feedback bad';

          setTimeout(() => {
            document.getElementById('relic-modal').classList.add('hidden');
            relicQuizActive = false;
            invulnTimer = Math.max(invulnTimer, 1.2);
            paused = false;
            showToast(`⚠ No has pogut agafar «${relic.name}». Prem [E] o torna-hi a passar per reintentar-ho!`, 3.2);
          }, 1350);
        }
      };
      box.appendChild(btn);
    });

    document.getElementById('relic-modal').classList.remove('hidden');
  }

  function spawnRelicParticles(x, y) {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + Math.random() * 0.25;
      const spd = 45 + Math.random() * 95;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.55 + Math.random() * 0.45,
        maxLife: 1.0,
        color: i % 2 === 0 ? '#fde047' : '#38bdf8',
        size: 3 + Math.random() * 3,
      });
    }
  }

  function triggerVictory() {
    gameOver = true;
    paused = true;
    wanted = 0;
    Sfx.setTense(false);
    Sfx.victory();
    const banner = document.getElementById('relic-banner');
    if (banner) banner.classList.add('hidden');

    const mins = Math.floor(playSeconds / 60);
    const secs = Math.floor(playSeconds % 60);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    document.getElementById('vstat-time').textContent = timeStr;
    document.getElementById('vstat-arrests').textContent = arrestsSurvived;
    document.getElementById('vstat-correct').textContent = Trial.totalCorrect;
    document.getElementById('victory-overlay').classList.remove('hidden');
  }

  function updateCompass() {
    if (!world) return;
    const pPrev = world.portals[0];
    const pNext = world.portals[1];

    const setArrow = (idArrow, idDist, idName, portal) => {
      const dx = portal.x - player.x, dy = portal.y - player.y;
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      const dist = Math.round(Math.hypot(dx, dy) / 16);
      document.getElementById(idArrow).style.transform = `rotate(${deg}deg)`;
      document.getElementById(idDist).textContent = `${dist}m`;
      document.getElementById(idName).textContent = ERAS[portal.target].name;
    };
    setArrow('arrow-prev', 'dist-prev', 'name-prev', pPrev);
    setArrow('arrow-next', 'dist-next', 'name-next', pNext);

    // Pista contextual
    let hint = '[WASD / Fletxes] Moure · [Shift] Córrer · [E] Parlar / Relíquia / Portal · [Espai] Aldarull';
    const eraRelics = allRelics[eraIdx] || [];
    for (const r of eraRelics) {
      if (!r.collected && Math.hypot(player.x - r.x, player.y - r.y) < 68) {
        hint = `${r.icon} Prem [E] o acosta't per respondre sobre «${r.name}» i recollir-la!`;
        break;
      }
    }
    for (const p of world.portals) {
      if (Math.hypot(player.x - p.x, player.y - p.y) < 75) {
        hint = `🌀 Prem [E] o camina al centre per viatjar a ${ERAS[p.target].name}`;
        break;
      }
    }
    if (world.isRestrictedPx(player.x, player.y)) {
      hint = '⚠ ZONA RESTRINGIDA! Surt-ne abans que t\'atrapin els guàrdies!';
    }
    document.getElementById('hud-hint').textContent = hint;
  }

  function update(dt) {
    timeSec += dt;

    // Transició de portal temporal
    if (transition.active) {
      transition.t += dt;
      if (transition.t >= 0.45 && !transition.switched) {
        transition.switched = true;
        loadEra(transition.targetEra, transition.dir);
      }
      if (transition.t >= 0.95) {
        transition.active = false;
        playEraVideo(eraIdx);
      }
      return;
    }

    if (paused || gameOver) return;

    playSeconds += dt;
    if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);
    if (restrictedCooldown > 0) restrictedCooldown = Math.max(0, restrictedCooldown - dt);
    if (toastTimer > 0) toastTimer = Math.max(0, toastTimer - dt);
    if (player.bubbleTimer > 0) player.bubbleTimer = Math.max(0, player.bubbleTimer - dt);
    if (relicBannerTimer > 0) {
      relicBannerTimer -= dt;
      if (relicBannerTimer <= 0) {
        const banner = document.getElementById('relic-banner');
        if (banner) banner.classList.add('hidden');
      }
    }

    // Moviment del jugador
    let mx = 0, my = 0;
    if (keys.has('w') || keys.has('arrowup')) my -= 1;
    if (keys.has('s') || keys.has('arrowdown')) my += 1;
    if (keys.has('a') || keys.has('arrowleft')) mx -= 1;
    if (keys.has('d') || keys.has('arrowright')) mx += 1;

    if (mx !== 0 || my !== 0) {
      const len = Math.hypot(mx, my);
      mx /= len; my /= len;
      const spd = keys.has('shift') ? player.sprintSpeed : player.speed;
      const nx = player.x + mx * spd * dt;
      const ny = player.y + my * spd * dt;
      if (!world.isSolidPx(nx, player.y)) player.x = nx;
      if (!world.isSolidPx(player.x, ny)) player.y = ny;
      player.dir = Math.atan2(my, mx);
      player.anim += dt * (keys.has('shift') ? 14 : 9);
      stepTimer -= dt;
      if (stepTimer <= 0) { Sfx.step(); stepTimer = keys.has('shift') ? 0.22 : 0.34; }
    }

    // Creuament automàtic de portals en entrar al centre
    for (const p of world.portals) {
      if (Math.hypot(player.x - p.x, player.y - p.y) < 26) {
        triggerPortal(p);
        return;
      }
    }

    // Trobar relíquies històriques: obre una pregunta sobre la relíquia per poder agafar-la
    const eraRelics = allRelics[eraIdx] || [];
    for (const r of eraRelics) {
      if (r.collected) continue;
      const d = Math.hypot(player.x - r.x, player.y - r.y);
      if (r.requireExit && d > 44) {
        r.requireExit = false;
      }
      if (!r.requireExit && d < 28) {
        openRelicQuiz(r);
        return;
      }
    }

    // Actualitza partícules
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.94;
      pt.vy *= 0.94;
      pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    // Comprova zona restringida
    if (world.isRestrictedPx(player.x, player.y) && restrictedCooldown <= 0 && invulnTimer <= 0) {
      restrictedCooldown = 3.5;
      addWanted(wanted === 0 ? 2 : 1, 'Has entrat en una ZONA RESTRINGIDA!');
    }

    // Actualitza vehicles / criatures (mamuts, barques, galions, tren de vapor)
    for (const v of world.vehicles) {
      v.x += v.vx * dt;
      v.y += v.vy * dt;
      if (v.kind === 'train') {
        if (v.x > v.maxX) { v.x = v.minX; Sfx.train(); }
      } else {
        if (v.minX !== undefined && (v.x < v.minX || v.x > v.maxX)) v.vx *= -1;
        if (v.minY !== undefined && (v.y < v.minY || v.y > v.maxY)) v.vy *= -1;
      }
    }

    // Actualitza civils
    for (const n of world.npcs) {
      if (n.bubbleTimer > 0) n.bubbleTimer -= dt;
      if (n.fleeTimer > 0) {
        n.fleeTimer -= dt;
        const ang = Math.atan2(n.y - player.y, n.x - player.x);
        n.vx = Math.cos(ang); n.vy = Math.sin(ang);
      } else {
        n.turnTimer -= dt;
        if (n.turnTimer <= 0) {
          n.turnTimer = 1.5 + Math.random() * 3.5;
          const ang = Math.random() * Math.PI * 2;
          n.vx = Math.cos(ang); n.vy = Math.sin(ang);
        }
      }
      const spd = n.fleeTimer > 0 ? n.speed * 1.9 : n.speed;
      const nx = n.x + n.vx * spd * dt, ny = n.y + n.vy * spd * dt;
      if (!world.isSolidPx(nx, ny, 8)) {
        n.x = nx; n.y = ny;
        n.anim += dt * 6;
      } else {
        n.vx *= -1; n.vy *= -1;
      }
    }

    // Funció ràpida de línia de visió (evita detectar a través d'edificis gruixuts)
    const hasLineOfSight = (x1, y1, x2, y2) => {
      const steps = Math.min(14, Math.max(2, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 24)));
      for (let s = 1; s < steps; s++) {
        const px = x1 + ((x2 - x1) * s) / steps;
        const py = y1 + ((y2 - y1) * s) / steps;
        const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
        if (tx >= 0 && ty >= 0 && tx < MAP_W && ty < MAP_H) {
          if (world.solid[ty * MAP_W + tx] && world.tiles[ty * MAP_W + tx] !== 3) return false;
        }
      }
      return true;
    };

    // Actualitza guàrdies i nivell de cerca GTA (els guàrdies detecten i persegueixen activament el jugador!)
    let anyChasingNear = false;
    for (const g of world.guards) {
      if (g.bubbleTimer > 0) g.bubbleTimer -= dt;
      const dx = player.x - g.x, dy = player.y - g.y;
      const dist = Math.hypot(dx, dy);

      // Detecció activa del jugador (per proximitat o dins del con de visió del guàrdia)
      if (invulnTimer <= 0 && g.state !== 'chase') {
        const fx = Math.cos(g.dir || 0), fy = Math.sin(g.dir || 0);
        const dot = dist > 0 ? (dx / dist) * fx + (dy / dist) * fy : 1;
        const inCone = dist < 285 && dot >= 0.30;
        const veryClose = dist < 175;
        if ((veryClose || inCone) && hasLineOfSight(g.x, g.y, player.x, player.y)) {
          g.state = 'chase';
          g.alertTimer = 11;
          g.bubble = 'Alto! Foraster sospitós!';
          g.bubbleTimer = 2.4;
          if (wanted === 0) {
            addWanted(1, `Un ${ERAS[eraIdx].guardName} t'ha descobert i et persegueix!`);
          }
        }
      }

      // Si el jugador ja és buscat, tots els guàrdies propers s'uneixen a la persecució
      if (wanted > 0 && invulnTimer <= 0 && dist < 420 + wanted * 65) {
        g.state = 'chase';
        g.alertTimer = 10;
      }

      const calmed = eraTrialsPassed.has(eraIdx);

      if (g.state === 'chase') {
        g.alertTimer -= dt;
        if (dist < 460) anyChasingNear = true;
        if (g.alertTimer <= 0 || wanted === 0 || invulnTimer > 0) {
          g.state = 'patrol';
        } else {
          const ang = Math.atan2(dy, dx);
          const spd = calmed
            ? (g.chaseSpeed + wanted * 10) * 0.52
            : g.chaseSpeed + wanted * 16;

          // Direcció amb esquiva intel·ligent d'obstacles a alta velocitat
          const offsets = [0, 0.42, -0.42, 0.85, -0.85, 1.3, -1.3];
          let moved = false;
          for (const off of offsets) {
            const tryAng = ang + off;
            const nx = g.x + Math.cos(tryAng) * spd * dt;
            const ny = g.y + Math.sin(tryAng) * spd * dt;
            if (!world.isSolidPx(nx, ny, 8)) {
              g.x = nx;
              g.y = ny;
              g.dir = tryAng;
              moved = true;
              break;
            }
          }
          if (!moved) g.dir = ang;
          g.anim += dt * (calmed ? 10 : 19);

          // Captura!
          if (dist < 22 && invulnTimer <= 0) {
            arrestPlayer(g);
            return;
          }
        }
      } else {
        // Patrulla tranquil·la
        g.turnTimer -= dt;
        if (g.turnTimer <= 0) {
          g.turnTimer = 1.8 + Math.random() * 3.0;
          const ang = Math.random() * Math.PI * 2;
          g.vx = Math.cos(ang); g.vy = Math.sin(ang);
          g.dir = ang;
        }
        const patrolSpd = calmed ? g.speed * 0.60 : g.speed;
        const nx = g.x + g.vx * patrolSpd * dt, ny = g.y + g.vy * patrolSpd * dt;
        if (!world.isSolidPx(nx, ny, 8)) {
          g.x = nx; g.y = ny; g.anim += dt * (calmed ? 4.5 : 6);
        } else {
          g.vx *= -1; g.vy *= -1; g.dir = Math.atan2(g.vy, g.vx);
        }
      }
    }

    // Refredament del nivell de cerca si el jugador s'amaga lluny dels guàrdies
    if (wanted > 0 && !anyChasingNear) {
      wantedDecayTimer -= dt;
      if (wantedDecayTimer <= 0) {
        wanted = Math.max(0, wanted - 1);
        wantedDecayTimer = 6.0;
        if (wanted === 0) {
          Sfx.setTense(false);
          showToast('Has despistat les autoritats!', 2.2);
        }
        updateHud();
      }
    }

    // Ones de xoc d'aldarulls
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += 240 * dt;
      sw.alpha -= 1.8 * dt;
      if (sw.alpha <= 0) shockwaves.splice(i, 1);
    }

    updateCompass();
  }

  function render() {
    if (!world) return;
    const vw = canvas.width, vh = canvas.height;
    const camX = Math.max(0, Math.min(WORLD_W - vw, player.x - vw / 2));
    const camY = Math.max(0, Math.min(WORLD_H - vh, player.y - vh / 2));

    ctx.clearRect(0, 0, vw, vh);
    ctx.save();
    ctx.translate(-Math.round(camX), -Math.round(camY));

    // 1. Terreny pre-renderitzat
    const ground = Render.bakeGround(world);
    ctx.drawImage(ground, 0, 0);

    // 2. Reflexos animats de l'aigua
    Render.drawWaterShimmer(ctx, world, camX, camY, vw, vh, timeSec);

    // 3. Escenes ambientals animades
    for (const s of world.scenes) Render.drawScene(ctx, s, timeSec);

    // 4. Portals temporals
    for (const p of world.portals) Render.drawPortal(ctx, p, timeSec);

    // 5. Vehicles / criatures
    for (const v of world.vehicles) Render.drawVehicle(ctx, v, timeSec);

    // 6. Edificis
    for (const b of world.buildings) Render.drawBuilding(ctx, b, timeSec);

    // 7. Props (arbres, fanals, palmeres)
    const pal = ERAS[eraIdx].pal;
    for (const pr of world.props) Render.drawProp(ctx, pr, pal);

    // 8. Ones d'aldarulls i partícules
    for (const sw of shockwaves) {
      ctx.strokeStyle = `rgba(255, 213, 79, ${sw.alpha})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
    }
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    // 8b. Relíquies històriques de l'època actual
    const eraRelics = allRelics[eraIdx] || [];
    for (const r of eraRelics) Render.drawRelic(ctx, r, player, timeSec);

    // 9. Personatges ordenats per Y (profunditat 2D)
    const actors = [
      ...world.npcs.map(n => ({ y: n.y, draw: () => Render.drawPerson(ctx, n, false) })),
      ...world.guards.map(g => ({ y: g.y, draw: () => Render.drawPerson(ctx, g, true) })),
      {
        y: player.y,
        draw: () => {
          if (invulnTimer > 0 && Math.floor(timeSec * 12) % 2 === 0) ctx.globalAlpha = 0.55;
          Render.drawPerson(ctx, player, false, true);
          ctx.globalAlpha = 1;
        },
      },
    ];
    actors.sort((a, b) => a.y - b.y);
    for (const a of actors) a.draw();

    ctx.restore();

    // Vinyeta vermella subtil si estàs perseguit
    if (wanted > 0 && !paused) {
      const pulse = (Math.sin(timeSec * 7) * 0.5 + 0.5) * 0.14;
      ctx.fillStyle = `rgba(220, 20, 20, ${pulse})`;
      ctx.fillRect(0, 0, vw, vh);
    }

    // Toast informatiu flotant
    if (toastTimer > 0 && toastText) {
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(toastText).width + 28;
      ctx.fillStyle = 'rgba(10, 14, 22, 0.88)';
      ctx.fillRect(vw / 2 - tw / 2, 74, tw, 32);
      ctx.strokeStyle = '#ffca28';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(vw / 2 - tw / 2, 74, tw, 32);
      ctx.fillStyle = '#fff';
      ctx.fillText(toastText, vw / 2, 95);
    }

    // Transició de portal temporal (flaix d'energia)
    if (transition.active) {
      const alpha = transition.t < 0.45 ? transition.t / 0.45 : Math.max(0, 1 - (transition.t - 0.45) / 0.5);
      ctx.fillStyle = transition.color;
      ctx.globalAlpha = alpha * 0.92;
      ctx.fillRect(0, 0, vw, vh);
      ctx.globalAlpha = 1;
    }

    // Minimapa
    Render.drawMinimap(mctx, world, player, miniCanvas.width, miniCanvas.height, allRelics[eraIdx] || []);
  }

  let lastTs = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (running && !videoPlaying) {
      update(dt);
      render();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  function startNewGame(startEra = 0) {
    Sfx.init();
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('exec-overlay').classList.add('hidden');
    document.getElementById('victory-overlay').classList.add('hidden');
    document.getElementById('trial-modal').classList.add('hidden');
    document.getElementById('relic-modal').classList.add('hidden');
    document.getElementById('relic-banner').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');

    Trial.resetHistory();
    allRelics = generateAllRelics();
    playSeconds = 0;
    relicBannerTimer = 0;
    relicQuizActive = false;
    relicQuizLocked = false;
    running = true;
    paused = false;
    gameOver = false;
    arrestsSurvived = 0;
    eraTrialsPassed = new Set();
    visitedEras = new Set([startEra]);
    loadEra(startEra);
    render();
    playEraVideo(startEra);
  }

  // Selector d'època inicial (botons i vinyetes del collage GTA)
  let selectedStartEra = 0;
  function selectStartEra(idx) {
    selectedStartEra = idx;
    document.querySelectorAll('.era-pill').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.era) === idx);
    });
    document.querySelectorAll('.gta-panel').forEach(panel => {
      panel.classList.toggle('active-era', Number(panel.dataset.era) === idx);
    });
  }
  document.querySelectorAll('.era-pill, .gta-panel').forEach(el => {
    el.addEventListener('click', () => selectStartEra(Number(el.dataset.era)));
  });

  // Botons de la interfície
  document.getElementById('btn-start').addEventListener('click', () => startNewGame(selectedStartEra));
  document.getElementById('btn-restart').addEventListener('click', () => startNewGame(selectedStartEra));
  document.getElementById('btn-victory-restart').addEventListener('click', () => startNewGame(selectedStartEra));
  document.getElementById('btn-music').addEventListener('click', () => {
    Sfx.init();
    const on = Sfx.toggleMusic();
    document.getElementById('btn-music').textContent = on ? '🔊 Música: SÍ' : '🔇 Música: NO';
  });
})();

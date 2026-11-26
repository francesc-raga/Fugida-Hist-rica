// Motor de renderització zenital 2D orgànic i detallat (sense quadrícula tipus Minecraft)
const Render = (() => {
  let groundCanvas = null;
  let groundEra = -1;

  function tileAt(world, tx, ty) {
    if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return 0;
    return world.tiles[ty * MAP_W + tx];
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function bakeGround(world) {
    if (groundCanvas && groundEra === world.eraIdx) return groundCanvas;
    groundCanvas = document.createElement('canvas');
    groundCanvas.width = WORLD_W;
    groundCanvas.height = WORLD_H;
    const g = groundCanvas.getContext('2d');
    const eraIdx = world.eraIdx;
    const pal = ERAS[eraIdx].pal;
    const rng = makeRng(eraIdx * 977 + 31);

    // 1. CAPA BASE CONTÍNUA I ORGÀNICA (sense cap efecte d'escaquer!)
    if (eraIdx === 1) {
      // Història Antiga: oest àrid/al·luvial (Mesopotàmia i Egipte) i est verd mediterrani (Grècia i Roma)
      const baseGrad = g.createLinearGradient(0, 0, WORLD_W, 0);
      baseGrad.addColorStop(0, '#d8bd80');
      baseGrad.addColorStop(0.45, '#cfb273');
      baseGrad.addColorStop(0.54, '#8fa365');
      baseGrad.addColorStop(1, '#799452');
      g.fillStyle = baseGrad;
      g.fillRect(0, 0, WORLD_W, WORLD_H);
    } else {
      const baseGrad = g.createLinearGradient(0, 0, WORLD_W, WORLD_H);
      baseGrad.addColorStop(0, pal.ground);
      baseGrad.addColorStop(0.5, pal.ground2);
      baseGrad.addColorStop(1, pal.ground);
      g.fillStyle = baseGrad;
      g.fillRect(0, 0, WORLD_W, WORLD_H);
    }

    // Clapes naturals de vegetació, molsa, terra o dunes de sorra amb degradats suaus
    for (let i = 0; i < 280; i++) {
      const cx = rng() * WORLD_W;
      const cy = rng() * WORLD_H;
      const rad = 35 + rng() * 110;
      const grd = g.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
      if (eraIdx === 1) {
        if (cx < WORLD_W * 0.48) {
          grd.addColorStop(0, cy < WORLD_H * 0.5 ? 'rgba(186, 146, 86, 0.28)' : 'rgba(242, 218, 152, 0.34)');
        } else {
          grd.addColorStop(0, rng() < 0.5 ? 'rgba(95, 135, 62, 0.28)' : 'rgba(175, 185, 130, 0.24)');
        }
      } else if (eraIdx === 0) {
        // Prat salvatge i terra humida a la Prehistòria
        grd.addColorStop(0, rng() < 0.55 ? 'rgba(62, 108, 36, 0.28)' : 'rgba(122, 94, 54, 0.20)');
      } else {
        // Gespa suau europea
        grd.addColorStop(0, rng() < 0.5 ? 'rgba(72, 118, 48, 0.22)' : 'rgba(118, 152, 72, 0.18)');
      }
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd;
      g.beginPath();
      g.arc(cx, cy, rad, 0, Math.PI * 2);
      g.fill();
    }

    // Herbes fines, floretes silvestres i còdols naturals escampats pel terreny
    for (let i = 0; i < 900; i++) {
      const px = rng() * WORLD_W;
      const py = rng() * WORLD_H;
      const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
      if (tileAt(world, tx, ty) !== 0) continue;
      if (eraIdx === 1 && px < WORLD_W * 0.48) {
        // Ones de sorra a Mesopotàmia i Egipte
        g.strokeStyle = 'rgba(160, 125, 65, 0.25)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(px, py, 12 + rng() * 10, 0.2 * Math.PI, 0.8 * Math.PI);
        g.stroke();
      } else {
        // Brins d'herba corbats i petites flors
        g.strokeStyle = rng() < 0.5 ? 'rgba(38, 74, 24, 0.45)' : 'rgba(130, 175, 78, 0.42)';
        g.lineWidth = 1.3;
        g.beginPath();
        g.moveTo(px, py);
        g.quadraticCurveTo(px - 2, py - 5, px - 4 + rng() * 8, py - 8);
        g.stroke();
        if (rng() < 0.09 && eraIdx <= 3) {
          g.fillStyle = rng() < 0.5 ? '#fde047' : '#f9a8d4';
          g.beginPath();
          g.arc(px, py - 6, 1.8, 0, Math.PI * 2);
          g.fill();
        }
      }
    }

    // 2. RIUS, FOSSATS I PORTS AMB RIBES NATURALS ORGÀNIQUES
    // Primer pas: riba de sorra/fang o moll suau
    g.save();
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        if (tileAt(world, tx, ty) !== 3) continue;
        const cx = (tx + 0.5) * TILE, cy = (ty + 0.5) * TILE;
        g.fillStyle = eraIdx >= 2 ? '#6e6a60' : '#c6ab76';
        g.beginPath();
        g.arc(cx, cy, TILE * 0.82, 0, Math.PI * 2);
        g.fill();
      }
    }
    // Segon pas: aigua poc profunda (vora turquesa/blava)
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        if (tileAt(world, tx, ty) !== 3) continue;
        const cx = (tx + 0.5) * TILE, cy = (ty + 0.5) * TILE;
        g.fillStyle = pal.water2;
        g.beginPath();
        g.arc(cx, cy, TILE * 0.68, 0, Math.PI * 2);
        g.fill();
      }
    }
    // Tercer pas: aigua profunda interior
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        if (tileAt(world, tx, ty) !== 3) continue;
        const cx = (tx + 0.5) * TILE, cy = (ty + 0.5) * TILE;
        const deep = tileAt(world, tx - 1, ty) === 3 && tileAt(world, tx + 1, ty) === 3;
        g.fillStyle = deep ? '#1d4f7a' : pal.water;
        g.beginPath();
        g.arc(cx, cy, TILE * 0.58, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();

    // 3. CAMINS, CARRERS, PONTS I PLACES AMB VORES SUAVITZADES I TEXTURA REALISTA
    // Vora/vorera exterior dels camins
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        const t = tileAt(world, tx, ty);
        if (t !== 1 && t !== 2) continue;
        const cx = (tx + 0.5) * TILE, cy = (ty + 0.5) * TILE;
        if (eraIdx === 0) {
          // Vora difuminada de terra batuda
          const rg = g.createRadialGradient(cx, cy, 6, cx, cy, TILE * 0.82);
          rg.addColorStop(0, pal.road);
          rg.addColorStop(0.7, pal.road2);
          rg.addColorStop(1, 'rgba(122, 92, 56, 0)');
          g.fillStyle = rg;
          g.beginPath();
          g.arc(cx, cy, TILE * 0.82, 0, Math.PI * 2);
          g.fill();
        } else {
          // Vorera de pedra / vora arrodonida
          g.fillStyle = eraIdx === 4 ? '#949088' : 'rgba(70, 58, 42, 0.45)';
          roundRectPath(g, tx * TILE - 3, ty * TILE - 3, TILE + 6, TILE + 6, eraIdx >= 3 ? 6 : 12);
          g.fill();
        }
      }
    }

    // Cos central dels camins i places
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        const t = tileAt(world, tx, ty);
        if (t !== 1 && t !== 2) continue;
        const x = tx * TILE, y = ty * TILE;
        const cx = x + TILE / 2, cy = y + TILE / 2;
        const nearWater = tileAt(world, tx, ty - 1) === 3 || tileAt(world, tx, ty + 1) === 3 ||
                          tileAt(world, tx - 1, ty) === 3 || tileAt(world, tx + 1, ty) === 3;

        if (eraIdx === 0) {
          // Prehistòria: sender orgànic de terra trepitjada, o passarel·la de troncs si creua el riu
          if (nearWater && (tx >= 36 && tx <= 45)) {
            // Pont rústic de troncs lligats sobre el riu
            g.fillStyle = '#5c3c1e';
            for (let lx = 0; lx < TILE; lx += 8) {
              roundRectPath(g, x + lx, y + 1, 7, TILE - 2, 3);
              g.fill();
              g.strokeStyle = '#3b2310';
              g.lineWidth = 1;
              g.stroke();
            }
            if (tileAt(world, tx, ty - 1) === 3) {
              g.fillStyle = '#8b6840'; g.fillRect(x, y + 2, TILE, 3);
            }
            if (tileAt(world, tx, ty + 1) === 3) {
              g.fillStyle = '#8b6840'; g.fillRect(x, y + TILE - 5, TILE, 3);
            }
          } else {
            const rg = g.createRadialGradient(cx, cy, 4, cx, cy, TILE * 0.68);
            rg.addColorStop(0, t === 2 ? '#a58458' : '#8f6d44');
            rg.addColorStop(1, 'rgba(130, 98, 60, 0.15)');
            g.fillStyle = rg;
            g.beginPath();
            g.arc(cx, cy, TILE * 0.68, 0, Math.PI * 2);
            g.fill();
            // Petits còdols arrodonits
            for (let p = 0; p < 3; p++) {
              g.fillStyle = rng() < 0.5 ? 'rgba(85, 65, 42, 0.45)' : 'rgba(195, 170, 130, 0.35)';
              g.beginPath();
              g.ellipse(x + 5 + rng() * 22, y + 5 + rng() * 22, 2.5, 1.6, rng() * 3, 0, Math.PI * 2);
              g.fill();
            }
          }
        } else if (eraIdx === 1) {
          // Història Antiga: gres ocre a Mesopotàmia/Egipte, marbre blanc a Grècia i travertí/calçada a Roma
          if (tx >= 30 && ty < 19) {
            g.fillStyle = t === 2 ? '#efece4' : '#d6d1c4'; // Acròpoli i Àgora grega de marbre
            g.strokeStyle = 'rgba(130, 125, 115, 0.25)';
          } else if (tx >= 30 && ty >= 25) {
            g.fillStyle = t === 2 ? '#ded5c0' : '#aba292'; // Calçada i Fòrum romà
            g.strokeStyle = 'rgba(85, 78, 68, 0.28)';
          } else {
            g.fillStyle = t === 2 ? '#e5d5ab' : '#c7af80'; // Pedra calcària i maó oriental
            g.strokeStyle = 'rgba(120, 95, 52, 0.28)';
          }
          roundRectPath(g, x - 1, y - 1, TILE + 2, TILE + 2, 5);
          g.fill();
          g.lineWidth = 1;
          roundRectPath(g, x + 2, y + 2, 13, 13, 2); g.stroke();
          roundRectPath(g, x + 17, y + 2, 13, 13, 2); g.stroke();
          roundRectPath(g, x + 4, y + 17, 16, 13, 2); g.stroke();
        } else if (eraIdx === 2) {
          // Edat Mitjana: pont llevadís de fusta o llambordes arrodonides orgàniques
          if (tx >= 11 && tx < 15 && ty >= 14 && ty < 17) {
            g.fillStyle = '#6d4c2d';
            g.fillRect(x, y, TILE, TILE);
            g.strokeStyle = '#432c18';
            for (let py = 4; py < TILE; py += 8) {
              g.beginPath(); g.moveTo(x, y + py); g.lineTo(x + TILE, y + py); g.stroke();
            }
          } else {
            g.fillStyle = t === 2 ? '#9d9789' : '#858075';
            roundRectPath(g, x - 1, y - 1, TILE + 2, TILE + 2, 6);
            g.fill();
            // Llambordes ovalades naturals
            for (let cy2 = 5; cy2 < TILE; cy2 += 10) {
              for (let cx2 = (cy2 % 20 === 5 ? 5 : 10); cx2 < TILE; cx2 += 11) {
                g.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.12)';
                g.beginPath();
                g.ellipse(x + cx2, y + cy2, 4.2, 3.2, 0, 0, Math.PI * 2);
                g.fill();
              }
            }
          }
        } else if (eraIdx === 3) {
          // Edat Moderna: paviment renaixentista elegant de lloses i marbre a la plaça
          g.fillStyle = t === 2 ? '#dcd3be' : '#b7afa0';
          g.fillRect(x - 0.5, y - 0.5, TILE + 1, TILE + 1);
          if (t === 2) {
            g.strokeStyle = 'rgba(130, 118, 98, 0.28)';
            g.lineWidth = 1;
            g.beginPath();
            g.moveTo(x, y); g.lineTo(x + TILE, y + TILE);
            g.moveTo(x + TILE, y); g.lineTo(x, y + TILE);
            g.stroke();
          } else {
            g.fillStyle = 'rgba(255,255,255,0.08)';
            roundRectPath(g, x + 3, y + 3, 12, 12, 2); g.fill();
            roundRectPath(g, x + 17, y + 17, 12, 12, 2); g.fill();
          }
        } else {
          // Edat Contemporània: bulevard asfaltat/empedrat amb voreres grises elegants
          g.fillStyle = t === 2 ? '#b6b0a2' : '#585a5e';
          g.fillRect(x - 0.5, y - 0.5, TILE + 1, TILE + 1);
          if (t === 2) {
            g.strokeStyle = 'rgba(80, 76, 70, 0.22)';
            g.strokeRect(x + 2, y + 2, TILE - 4, TILE - 4);
          } else if (ty === 20 && tx % 2 === 0) {
            // Línia discontínua central del bulevard
            g.fillStyle = 'rgba(235, 228, 200, 0.38)';
            roundRectPath(g, x + 4, y + 14, 22, 3, 1.5);
            g.fill();
          }
        }
      }
    }

    // 4. VIES DE FERROCARRIL AMB BALAST DE GRAVA I TRAVESSES REALISTES
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        if (tileAt(world, tx, ty) !== 5) continue;
        const x = tx * TILE, y = ty * TILE;
        const bal = g.createLinearGradient(x, y, x, y + TILE);
        bal.addColorStop(0, 'rgba(90, 82, 72, 0.55)');
        bal.addColorStop(0.5, '#6b6257');
        bal.addColorStop(1, 'rgba(90, 82, 72, 0.55)');
        g.fillStyle = bal;
        g.fillRect(x, y, TILE, TILE);
        // Travesses de fusta
        for (let sx = 3; sx < TILE; sx += 8) {
          g.fillStyle = '#432d1b';
          roundRectPath(g, x + sx, y + 3, 4.5, TILE - 6, 1);
          g.fill();
        }
        // Rails d'acer amb brillantor metàl·lica
        g.fillStyle = '#7c858e';
        g.fillRect(x, y + 7, TILE, 3.5);
        g.fillRect(x, y + TILE - 10.5, TILE, 3.5);
        g.fillStyle = '#dce3ea';
        g.fillRect(x, y + 7.5, TILE, 1.2);
        g.fillRect(x, y + TILE - 10, TILE, 1.2);
      }
    }

    // 5. PERÍMETRE SUBTIL I CREÏBLE PER A LES ZONES RESTRINGIDES (sense quadrícula vermella!)
    g.save();
    for (let ty = 1; ty < MAP_H - 1; ty++) {
      for (let tx = 1; tx < MAP_W - 1; tx++) {
        if (!world.restricted[ty * MAP_W + tx]) continue;
        const x = tx * TILE, y = ty * TILE;
        const topEdge = !world.restricted[(ty - 1) * MAP_W + tx];
        const botEdge = !world.restricted[(ty + 1) * MAP_W + tx];
        const leftEdge = !world.restricted[ty * MAP_W + tx - 1];
        const rightEdge = !world.restricted[ty * MAP_W + tx + 1];

        g.strokeStyle = 'rgba(200, 45, 35, 0.65)';
        g.lineWidth = 2;
        g.setLineDash([6, 5]);
        g.beginPath();
        if (topEdge) { g.moveTo(x, y + 2); g.lineTo(x + TILE, y + 2); }
        if (botEdge) { g.moveTo(x, y + TILE - 2); g.lineTo(x + TILE, y + TILE - 2); }
        if (leftEdge) { g.moveTo(x + 2, y); g.lineTo(x + 2, y + TILE); }
        if (rightEdge) { g.moveTo(x + TILE - 2, y); g.lineTo(x + TILE - 2, y + TILE); }
        g.stroke();
        g.setLineDash([]);

        // Pilons / estaques de perímetre cada 2 caselles
        if ((topEdge || botEdge) && tx % 2 === 0) {
          const py = topEdge ? y + 2 : y + TILE - 2;
          g.fillStyle = eraIdx === 0 ? '#5c3a1e' : eraIdx === 3 ? '#d4a017' : '#7f1d1d';
          g.beginPath(); g.arc(x + TILE / 2, py, 3.5, 0, Math.PI * 2); g.fill();
        }
      }
    }
    g.restore();

    groundEra = world.eraIdx;
    return groundCanvas;
  }

  // Reflexos suaus i orgànics sobre l'aigua
  function drawWaterShimmer(ctx, world, camX, camY, vw, vh, t) {
    const x0 = Math.max(0, Math.floor(camX / TILE));
    const y0 = Math.max(0, Math.floor(camY / TILE));
    const x1 = Math.min(MAP_W - 1, Math.ceil((camX + vw) / TILE));
    const y1 = Math.min(MAP_H - 1, Math.ceil((camY + vh) / TILE));

    ctx.save();
    ctx.strokeStyle = 'rgba(225, 245, 255, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        if (world.tiles[ty * MAP_W + tx] !== 3) continue;
        const cx = (tx + 0.5) * TILE, cy = (ty + 0.5) * TILE;
        const wave = Math.sin(t * 2.2 + tx * 0.9 + ty * 0.7) * 5;
        ctx.beginPath();
        ctx.moveTo(cx - 8 + wave, cy - 5);
        ctx.quadraticCurveTo(cx + wave, cy - 8, cx + 8 + wave, cy - 5);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ==================== EDIFICIS ORGÀNICS I DETALLATS ====================
  function drawBuilding(ctx, b, t) {
    const { x, y, w, h, kind } = b;
    ctx.save();

    if (kind === 'cave') {
      // Massís rocós natural amb relleu, esquerdes, molsa i boca de cova il·luminada pel foc
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.ellipse(x + w / 2 + 8, y + h / 2 + 12, w * 0.52, h * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      const rockGrad = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
      rockGrad.addColorStop(0, '#8d8273');
      rockGrad.addColorStop(0.55, '#685e52');
      rockGrad.addColorStop(1, '#463e35');
      ctx.fillStyle = rockGrad;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + h - 8);
      ctx.quadraticCurveTo(x - 6, y + h * 0.45, x + 28, y + 14);
      ctx.quadraticCurveTo(x + w * 0.35, y - 8, x + w * 0.68, y + 8);
      ctx.quadraticCurveTo(x + w + 8, y + h * 0.38, x + w - 10, y + h - 8);
      ctx.quadraticCurveTo(x + w * 0.5, y + h + 6, x + 12, y + h - 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2f2923';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Facetes de roca i molsa superior
      ctx.fillStyle = 'rgba(155, 145, 128, 0.35)';
      ctx.beginPath();
      ctx.ellipse(x + w * 0.42, y + h * 0.32, w * 0.28, h * 0.16, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(72, 112, 46, 0.45)';
      ctx.beginPath();
      ctx.ellipse(x + w * 0.3, y + 22, 34, 12, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Arc natural fosc de l'entrada de la cova + resplendor càlida interior
      const mx = x + w * 0.5, my = y + h - 6;
      const mouthGlow = ctx.createRadialGradient(mx, my - 10, 4, mx, my + 8, 52);
      mouthGlow.addColorStop(0, 'rgba(255, 145, 40, 0.45)');
      mouthGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mouthGlow;
      ctx.beginPath(); ctx.arc(mx, my, 52, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#18110c';
      ctx.beginPath();
      ctx.moveTo(mx - 44, my);
      ctx.quadraticCurveTo(mx - 38, my - 48, mx, my - 50);
      ctx.quadraticCurveTo(mx + 38, my - 48, mx + 44, my);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3b3026';
      ctx.lineWidth = 4;
      ctx.stroke();

    } else if (kind === 'hut') {
      // Cabana cònica prehistòrica realista de palla i pells amb pals de fusta radiants
      const cx = x + w / 2, cy = y + h / 2, rad = w * 0.46;
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath(); ctx.arc(cx + 6, cy + 7, rad, 0, Math.PI * 2); ctx.fill();

      const cone = ctx.createRadialGradient(cx - rad * 0.3, cy - rad * 0.3, 4, cx, cy, rad);
      cone.addColorStop(0, '#d2a86e');
      cone.addColorStop(0.65, '#9e7340');
      cone.addColorStop(1, '#684722');
      ctx.fillStyle = cone;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();

      // Pals i fibres del sostre cònic
      ctx.strokeStyle = 'rgba(65, 40, 18, 0.45)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
        ctx.lineTo(cx + Math.cos(a) * (rad + 2), cy + Math.sin(a) * (rad + 2));
        ctx.stroke();
      }
      // Entrada amb pell i obertura superior per al fum
      ctx.fillStyle = '#2b1a0e';
      ctx.beginPath(); ctx.arc(cx, cy + rad - 5, 9, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c49a62';
      ctx.lineWidth = 2;
      ctx.stroke();

    } else if (kind === 'megalith') {
      // Cromlec megalític amb ombres allargades, pedres tallades irregulars i altar central
      const cx = x + w / 2, cy = y + h / 2;
      const ringGrd = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 0.45);
      ringGrd.addColorStop(0, 'rgba(140, 125, 90, 0.35)');
      ringGrd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ringGrd;
      ctx.beginPath(); ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2); ctx.fill();

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const sx = cx + Math.cos(a) * (w * 0.36);
        const sy = cy + Math.sin(a) * (h * 0.36);
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.ellipse(sx + 8, sy + 6, 12, 6, 0.4, 0, Math.PI * 2); ctx.fill();
        const stGrd = ctx.createLinearGradient(sx - 8, sy - 8, sx + 8, sy + 8);
        stGrd.addColorStop(0, '#b8bec4');
        stGrd.addColorStop(1, '#686e75');
        ctx.fillStyle = stGrd;
        ctx.beginPath(); ctx.ellipse(sx, sy, 9, 7, a, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3f444a'; ctx.lineWidth = 1.5; ctx.stroke();
      }
      // Dolmen / llosa central
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      roundRectPath(ctx, cx - 14, cy - 8, 34, 22, 6); ctx.fill();
      ctx.fillStyle = '#9aa1a8';
      roundRectPath(ctx, cx - 17, cy - 11, 34, 22, 6); ctx.fill();
      ctx.strokeStyle = '#525860'; ctx.stroke();

    } else if (kind === 'pyramid') {
      // Gran Piràmide realista en 3D zenital (4 cares triangulars amb il·luminació solar i filades de pedra)
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.moveTo(x + w, y + 12);
      ctx.lineTo(x + w + 26, y + 28);
      ctx.lineTo(x + w + 26, y + h + 22);
      ctx.lineTo(x + 22, y + h + 22);
      ctx.lineTo(x + 8, y + h);
      ctx.closePath();
      ctx.fill();

      const ax = x + w / 2, ay = y + h / 2;
      const faces = [
        { pts: [[x, y], [x + w, y], [ax, ay]], col: '#f1d58a' },       // Nord (molt il·luminada)
        { pts: [[x, y + h], [x, y], [ax, ay]], col: '#e2be6e' },       // Oest
        { pts: [[x + w, y], [x + w, y + h], [ax, ay]], col: '#c49a48' }, // Est (ombra mitjana)
        { pts: [[x + w, y + h], [x, y + h], [ax, ay]], col: '#a87e33' }, // Sud (ombra)
      ];
      for (const f of faces) {
        ctx.fillStyle = f.col;
        ctx.beginPath();
        ctx.moveTo(f.pts[0][0], f.pts[0][1]);
        ctx.lineTo(f.pts[1][0], f.pts[1][1]);
        ctx.lineTo(f.pts[2][0], f.pts[2][1]);
        ctx.closePath();
        ctx.fill();
      }
      // Filades concèntriques de blocs de pedra calcària
      ctx.strokeStyle = 'rgba(92, 66, 22, 0.28)';
      ctx.lineWidth = 1;
      for (let s = 1; s <= 7; s++) {
        const p = s / 8;
        ctx.strokeRect(x + (w * p) / 2, y + (h * p) / 2, w * (1 - p), h * (1 - p));
      }
      // Plataforma superior en construcció i rampa amb trineu de fusta
      ctx.fillStyle = '#d9b462';
      roundRectPath(ctx, ax - 18, ay - 16, 36, 32, 3);
      ctx.fill();
      ctx.strokeStyle = '#7c581e'; ctx.lineWidth = 1.5; ctx.stroke();

      const ramp = ctx.createLinearGradient(x + w - 28, 0, x + w + 28, 0);
      ramp.addColorStop(0, '#c8a050'); ramp.addColorStop(1, '#d8be84');
      ctx.fillStyle = ramp;
      roundRectPath(ctx, x + w - 26, ay - 12, 50, 24, 3);
      ctx.fill();

    } else if (kind === 'temple') {
      // Temple egipci amb pílons d'entrada, columnata hipòstila i disc solar alat
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      roundRectPath(ctx, x + 8, y + 10, w, h, 6); ctx.fill();

      const tGrd = ctx.createLinearGradient(x, y, x, y + h);
      tGrd.addColorStop(0, '#efe1b8'); tGrd.addColorStop(1, '#cbb582');
      ctx.fillStyle = tGrd;
      roundRectPath(ctx, x, y, w, h, 5); ctx.fill();
      ctx.strokeStyle = '#8b7344'; ctx.lineWidth = 2; ctx.stroke();

      // Pati interior i fris blau lapislàtzuli
      ctx.fillStyle = '#d8c596';
      roundRectPath(ctx, x + 16, y + 16, w - 32, h - 32, 3); ctx.fill();
      ctx.strokeStyle = '#1e40af'; ctx.lineWidth = 3;
      ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);

      // Columnes rodones de capitell de lotus amb ombra
      for (let cx = x + 26; cx <= x + w - 26; cx += 30) {
        for (const cy of [y + 22, y + h - 22]) {
          ctx.fillStyle = 'rgba(0,0,0,0.25)';
          ctx.beginPath(); ctx.arc(cx + 3, cy + 3, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f8efd4';
          ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#9a7b3e'; ctx.lineWidth = 1.2; ctx.stroke();
        }
      }
      // Disc solar daurat central
      ctx.fillStyle = '#eab308';
      ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2; ctx.stroke();

    } else if (kind === 'ziggurat') {
      // Ziggurat mesopotàmic esglaonat (3 terrasses de tova rogenca + escala triple + santuari blau lapislàtzuli)
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      roundRectPath(ctx, x + 9, y + 11, w, h, 5); ctx.fill();

      const levels = [
        { padX: 0, padY: 0, c1: '#c88a4b', c2: '#9a622d' },
        { padX: 24, padY: 18, c1: '#d99e5e', c2: '#ab7038' },
        { padX: 48, padY: 36, c1: '#e6b274', c2: '#ba8044' },
      ];
      for (const lv of levels) {
        const lx = x + lv.padX, ly = y + lv.padY, lw = w - lv.padX * 2, lh = h - lv.padY * 2;
        const grd = ctx.createLinearGradient(lx, ly, lx + lw, ly + lh);
        grd.addColorStop(0, lv.c1); grd.addColorStop(1, lv.c2);
        ctx.fillStyle = grd;
        roundRectPath(ctx, lx, ly, lw, lh, 4); ctx.fill();
        ctx.strokeStyle = '#683f1a'; ctx.lineWidth = 1.6; ctx.stroke();

        // Contraforts rítmics mesopotàmics i jardins penjants als replans
        ctx.fillStyle = 'rgba(72, 128, 48, 0.72)';
        ctx.beginPath(); ctx.arc(lx + 10, ly + 10, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(lx + lw - 10, ly + 10, 5, 0, Math.PI * 2); ctx.fill();
      }

      // Gran escala cerimonial frontal al sud
      ctx.fillStyle = '#e8c488';
      roundRectPath(ctx, x + w / 2 - 16, y + h - 42, 32, 46, 2); ctx.fill();
      ctx.strokeStyle = '#784c22'; ctx.lineWidth = 1.2;
      for (let sy = y + h - 38; sy < y + h + 2; sy += 5) {
        ctx.beginPath(); ctx.moveTo(x + w / 2 - 15, sy); ctx.lineTo(x + w / 2 + 15, sy); ctx.stroke();
      }

      // Temple superior esmaltat en blau de Babilònia i or
      const sx = x + w / 2 - 28, sy = y + h / 2 - 20;
      const topGrd = ctx.createLinearGradient(sx, sy, sx + 56, sy + 40);
      topGrd.addColorStop(0, '#2563eb'); topGrd.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = topGrd;
      roundRectPath(ctx, sx, sy, 56, 36, 3); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();

    } else if (kind === 'ishtar_gate') {
      // Porta d'Ixtar de Babilònia en maó vidrat blau cobalt amb merlets i relleus daurats
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      roundRectPath(ctx, x + 7, y + 9, w, h, 5); ctx.fill();

      // Passadís processional central i dues grans torres laterals blaves
      ctx.fillStyle = '#1e3a8a';
      roundRectPath(ctx, x, y + 10, w, h - 20, 4); ctx.fill();

      for (const tx2 of [x, x + w - 54]) {
        const bGrd = ctx.createLinearGradient(tx2, y, tx2 + 54, y + h);
        bGrd.addColorStop(0, '#2563eb'); bGrd.addColorStop(1, '#172554');
        ctx.fillStyle = bGrd;
        roundRectPath(ctx, tx2, y, 54, h, 4); ctx.fill();
        ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2; ctx.stroke();
        // Relleus daurats de lleons i dracs (Mušḫuššu)
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(tx2 + 27, y + h / 2, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
      }
      // Arc daurat central
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, x + w / 2 - 20, y + h - 26, 40, 26, 6); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.stroke();

    } else if (kind === 'sphinx') {
      // Gran Esfinx de Gizeh esculpida en pedra calcària daurada mirant cap a l'est
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.ellipse(x + w * 0.48 + 6, y + h / 2 + 7, w * 0.46, h * 0.38, 0, 0, Math.PI * 2); ctx.fill();

      // Potes davanteres esteses
      ctx.fillStyle = '#dfc17b';
      roundRectPath(ctx, x + w * 0.52, y + h * 0.16, w * 0.42, 16, 6); ctx.fill();
      ctx.strokeStyle = '#8b6b2e'; ctx.lineWidth = 1.4; ctx.stroke();
      roundRectPath(ctx, x + w * 0.52, y + h - 32, w * 0.42, 16, 6); ctx.fill();
      ctx.stroke();

      // Cos de lleó ajagut
      const spGrd = ctx.createLinearGradient(x, y, x, y + h);
      spGrd.addColorStop(0, '#ebd08e'); spGrd.addColorStop(1, '#b89043');
      ctx.fillStyle = spGrd;
      ctx.beginPath(); ctx.ellipse(x + w * 0.38, y + h / 2, w * 0.34, h * 0.34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7c5d24'; ctx.lineWidth = 1.6; ctx.stroke();

      // Cap faraònic amb Nemes blau i daurat
      const hx = x + w * 0.64, hy = y + h / 2;
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath(); ctx.ellipse(hx, hy, 16, 19, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#d4a359';
      ctx.beginPath(); ctx.arc(hx + 4, hy, 10, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'parthenon') {
      // Partenó grec de marbre blanc pentèlic amb columnata dòrica períptera i teulada clàssica
      ctx.fillStyle = 'rgba(0,0,0,0.30)';
      roundRectPath(ctx, x + 8, y + 10, w, h, 5); ctx.fill();

      // Estilòbat de 3 graons de marbre blanc
      for (let st = 0; st < 3; st++) {
        const p = st * 5;
        ctx.fillStyle = st === 0 ? '#dcd8ce' : st === 1 ? '#ebe8df' : '#f8f6f0';
        roundRectPath(ctx, x + p, y + p, w - p * 2, h - p * 2, 3);
        ctx.fill();
        ctx.strokeStyle = '#b8b2a4'; ctx.lineWidth = 1; ctx.stroke();
      }

      // Naos interior i teulada a dues aigües de marbre i terracota clara
      const roofTop = ctx.createLinearGradient(x, y + 20, x, y + h / 2);
      roofTop.addColorStop(0, '#f5efe2'); roofTop.addColorStop(1, '#e2d9c5');
      ctx.fillStyle = roofTop;
      roundRectPath(ctx, x + 24, y + 22, w - 48, h - 44, 2); ctx.fill();
      ctx.fillStyle = '#d4c9b2';
      ctx.fillRect(x + 24, y + h / 2, w - 48, h / 2 - 22);
      ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x + 22, y + h / 2); ctx.lineTo(x + w - 22, y + h / 2); ctx.stroke();

      // Columnata períptera dòrica (tot el perímetre!)
      const drawCol = (cx, cy) => {
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath(); ctx.arc(cx + 2.5, cy + 2.5, 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(cx, cy, 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#a8a296'; ctx.lineWidth = 1; ctx.stroke();
      };
      for (let cx = x + 18; cx <= x + w - 18; cx += 24) {
        drawCol(cx, y + 16);
        drawCol(cx, y + h - 16);
      }
      for (let cy = y + 40; cy <= y + h - 40; cy += 24) {
        drawCol(x + 18, cy);
        drawCol(x + w - 18, cy);
      }

    } else if (kind === 'greek_theater') {
      // Teatre grec semicircular (koilon esglaonat de pedra + orkhestra circular + skene)
      const cx = x + w / 2, cy = y + h - 28;
      const maxR = Math.min(w * 0.48, h - 22);

      ctx.fillStyle = 'rgba(0,0,0,0.26)';
      ctx.beginPath(); ctx.arc(cx + 5, cy + 5, maxR, Math.PI, 0); ctx.fill();

      // Grades concèntriques (cavea / koilon)
      for (let r = maxR; r >= 32; r -= 13) {
        ctx.fillStyle = r % 26 < 13 ? '#e7e2d6' : '#d5cfc0';
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#9e9788'; ctx.lineWidth = 1.2; ctx.stroke();
      }
      // Escales radials
      ctx.strokeStyle = '#aba494'; ctx.lineWidth = 1.4;
      for (let i = 1; i <= 5; i++) {
        const a = Math.PI + (i / 6) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28);
        ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
        ctx.stroke();
      }
      // Orkhestra circular i edifici d'escena (skene)
      ctx.fillStyle = '#efe6ce';
      ctx.beginPath(); ctx.arc(cx, cy - 2, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8c8270'; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.fillStyle = '#c8bca4';
      roundRectPath(ctx, cx - 48, y + h - 22, 96, 16, 3); ctx.fill();
      ctx.strokeStyle = '#786e5c'; ctx.stroke();

    } else if (kind === 'colosseum') {
      // Colosseu romà (amfiteatre el·líptic amb graderies, arcades de travertí i arena daurada)
      const cx = x + w / 2, cy = y + h / 2;
      const rx = w * 0.48, ry = h * 0.46;

      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      ctx.beginPath(); ctx.ellipse(cx + 8, cy + 10, rx, ry, 0, 0, Math.PI * 2); ctx.fill();

      // Anell exterior de travertí
      const colGrd = ctx.createRadialGradient(cx - 20, cy - 20, 12, cx, cy, rx);
      colGrd.addColorStop(0, '#d6c7a9'); colGrd.addColorStop(0.75, '#dfd3ba'); colGrd.addColorStop(1, '#9e8f73');
      ctx.fillStyle = colGrd;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5c5240'; ctx.lineWidth = 3; ctx.stroke();

      // Anells concèntrics de les càvees
      for (const f of [0.84, 0.68]) {
        ctx.strokeStyle = 'rgba(92, 80, 62, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, cy, rx * f, ry * f, 0, 0, Math.PI * 2); ctx.stroke();
      }
      // Vomitoris i pals del velarium radials
      ctx.strokeStyle = 'rgba(92, 80, 62, 0.45)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * rx * 0.52, cy + Math.sin(a) * ry * 0.52);
        ctx.lineTo(cx + Math.cos(a) * rx * 0.96, cy + Math.sin(a) * ry * 0.96);
        ctx.stroke();
      }

      // Arena central de sorra amb mur del podi
      ctx.fillStyle = '#e7cf96';
      ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.50, ry * 0.46, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.5; ctx.stroke();

    } else if (kind === 'aqueduct') {
      // Aqüeducte romà amb pilars de carreus, ombres d'arcades i canal superior d'aigua blava
      for (let px = x + 10; px < x + w - 18; px += 36) {
        // Ombra projectada en forma d'arc
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        roundRectPath(ctx, px + 6, y + h - 8, 16, 22, 3); ctx.fill();
        ctx.beginPath(); ctx.arc(px + 24, y + h + 8, 12, Math.PI, 0); ctx.fill();
      }
      ctx.fillStyle = '#d4cab8';
      roundRectPath(ctx, x, y + 18, w, h - 36, 4); ctx.fill();
      ctx.strokeStyle = '#6e6658'; ctx.lineWidth = 2; ctx.stroke();

      // Contraforts de pedra
      ctx.fillStyle = '#beb39e';
      for (let px = x + 8; px <= x + w - 20; px += 36) {
        roundRectPath(ctx, px, y + 12, 14, h - 24, 2); ctx.fill();
        ctx.strokeRect(px, y + 12, 14, h - 24);
      }
      // Canal d'aigua cristal·lina (specus) al capdamunt
      const spec = ctx.createLinearGradient(x, 0, x + w, 0);
      spec.addColorStop(0, '#38bdf8'); spec.addColorStop(0.5, '#7dd3fc'); spec.addColorStop(1, '#0284c7');
      ctx.fillStyle = spec;
      roundRectPath(ctx, x + 4, y + h / 2 - 6, w - 8, 12, 3); ctx.fill();

    } else if (kind === 'triumphal_arch') {
      // Arc de Triomf romà de marbre amb quàdriga daurada superior
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      roundRectPath(ctx, x + 6, y + 8, w, h, 4); ctx.fill();

      ctx.fillStyle = '#ede8dc';
      roundRectPath(ctx, x, y + 10, w, h - 20, 4); ctx.fill();
      ctx.strokeStyle = '#8c8474'; ctx.lineWidth = 2; ctx.stroke();

      // Pilars laterals i passatge central
      ctx.fillStyle = '#ded7c6';
      roundRectPath(ctx, x + 6, y + 6, 36, h - 12, 3); ctx.fill();
      roundRectPath(ctx, x + w - 42, y + 6, 36, h - 12, 3); ctx.fill();

      // Estàtua de quàdriga de bronze daurat al cim
      ctx.fillStyle = '#d4af37';
      ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, 18, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#78530d'; ctx.lineWidth = 1.5; ctx.stroke();

    } else if (kind === 'domus') {
      // Domus romana amb teulada de teula vermella inclinada cap a l'impluvium central d'aigua
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      roundRectPath(ctx, x + 6, y + 8, w, h, 5); ctx.fill();

      const roof = ctx.createLinearGradient(x, y, x, y + h);
      roof.addColorStop(0, '#c85a3b'); roof.addColorStop(1, '#963b22');
      ctx.fillStyle = roof;
      roundRectPath(ctx, x, y, w, h, 4); ctx.fill();
      ctx.strokeStyle = '#5c2112'; ctx.lineWidth = 1.8; ctx.stroke();

      // Atri i impluvium d'aigua blava + jardí peristil
      ctx.fillStyle = '#e5dcc8';
      roundRectPath(ctx, x + 22, y + 20, w - 44, h - 40, 3); ctx.fill();
      ctx.fillStyle = '#38bdf8';
      roundRectPath(ctx, x + 32, y + 28, 38, h - 56, 2); ctx.fill();
      ctx.fillStyle = '#4d8c42';
      ctx.beginPath(); ctx.arc(x + w - 44, y + h / 2, 12, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'adobe') {
      // Casa mediterrània/egípcia de tova amb terrat, bigues de fusta, catifa i àmfores
      ctx.fillStyle = 'rgba(0,0,0,0.26)';
      roundRectPath(ctx, x + 6, y + 7, w, h, 5); ctx.fill();
      ctx.fillStyle = '#dfc89a';
      roundRectPath(ctx, x, y, w, h, 5); ctx.fill();
      ctx.fillStyle = '#c8af7e';
      roundRectPath(ctx, x + 7, y + 7, w - 14, h - 14, 3); ctx.fill();
      ctx.strokeStyle = '#947a4e'; ctx.lineWidth = 1.5; ctx.stroke();
      // Catifa o tendal al terrat i àmfora de terrissa
      ctx.fillStyle = '#b93829';
      roundRectPath(ctx, x + 14, y + 14, 24, 16, 2); ctx.fill();
      ctx.fillStyle = '#b86b35';
      ctx.beginPath(); ctx.arc(x + w - 18, y + h - 18, 5, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'stall') {
      // Parada de mercat amb tendal ondulat i cistells de fruita/espècies
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      roundRectPath(ctx, x + 4, y + 5, w, h, 4); ctx.fill();
      ctx.fillStyle = '#6d4c2f';
      roundRectPath(ctx, x, y, w, h, 4); ctx.fill();
      for (let sx = 2; sx < w - 2; sx += 12) {
        ctx.fillStyle = (sx / 12) % 2 === 0 ? '#c53030' : '#f7f1de';
        roundRectPath(ctx, x + sx, y + 2, 11, h * 0.68, 3);
        ctx.fill();
      }
      // Cistells de mercaderies visibles a la vora
      const goods = ['#eab308', '#dc2626', '#65a30d', '#d97706'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = goods[i];
        ctx.beginPath();
        ctx.arc(x + 10 + i * 14, y + h - 8, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

    } else if (kind === 'castle') {
      // Castell feudal de pedra amb pati d'armes, camí de ronda i 4 torres circulars amb teulada cònica
      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      roundRectPath(ctx, x + 8, y + 10, w, h, 8); ctx.fill();

      ctx.fillStyle = '#6d727a';
      roundRectPath(ctx, x, y, w, h, 6); ctx.fill();
      ctx.strokeStyle = '#3b3f46'; ctx.lineWidth = 3; ctx.stroke();

      // Pati d'armes interior empedrat
      ctx.fillStyle = '#8e8a7e';
      roundRectPath(ctx, x + 18, y + 18, w - 36, h - 36, 4); ctx.fill();

      // Torre de l'homenatge central amb estendard onejant
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      roundRectPath(ctx, x + w * 0.34 + 5, y + h * 0.28 + 6, w * 0.32, h * 0.44, 5); ctx.fill();
      const keepGrd = ctx.createLinearGradient(x, y, x, y + h);
      keepGrd.addColorStop(0, '#9aa0aa'); keepGrd.addColorStop(1, '#686e78');
      ctx.fillStyle = keepGrd;
      roundRectPath(ctx, x + w * 0.34, y + h * 0.28, w * 0.32, h * 0.44, 5); ctx.fill();
      ctx.strokeStyle = '#3b3f46'; ctx.lineWidth = 2; ctx.stroke();

      // 4 torres circulars als angles amb teulada cònica blava/pissarra
      const corners = [[x + 4, y + 4], [x + w - 4, y + 4], [x + 4, y + h - 4], [x + w - 4, y + h - 4]];
      for (const [tx2, ty2] of corners) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath(); ctx.arc(tx2 + 4, ty2 + 5, 20, 0, Math.PI * 2); ctx.fill();
        const tGrd = ctx.createRadialGradient(tx2 - 6, ty2 - 6, 2, tx2, ty2, 20);
        tGrd.addColorStop(0, '#78869b');
        tGrd.addColorStop(0.7, '#465264');
        tGrd.addColorStop(1, '#2b3340');
        ctx.fillStyle = tGrd;
        ctx.beginPath(); ctx.arc(tx2, ty2, 20, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#222831'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#eab308';
        ctx.beginPath(); ctx.arc(tx2, ty2, 3, 0, Math.PI * 2); ctx.fill();
      }

      // Estendard reial onejant
      const wave = Math.sin(t * 5) * 3;
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + h / 2 - 10);
      ctx.quadraticCurveTo(x + w / 2 + 12, y + h / 2 - 14 + wave, x + w / 2 + 24, y + h / 2 - 8);
      ctx.lineTo(x + w / 2 + 22, y + h / 2 + 2);
      ctx.quadraticCurveTo(x + w / 2 + 12, y + h / 2 - 2 + wave, x + w / 2, y + h / 2);
      ctx.closePath();
      ctx.fill();

    } else if (kind === 'church') {
      // Catedral gòtica amb teulada de pissarra de dues aigües, creuer, contraforts i agulla
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      roundRectPath(ctx, x + 8, y + 10, w, h, 6); ctx.fill();

      ctx.fillStyle = '#8b8880';
      roundRectPath(ctx, x, y, w, h, 5); ctx.fill();

      // Teulada de pissarra en creu llatina amb carener il·luminat
      const roofL = ctx.createLinearGradient(x, y, x + w, y);
      roofL.addColorStop(0, '#5a6b82'); roofL.addColorStop(0.5, '#3b495c'); roofL.addColorStop(1, '#2c3746');
      ctx.fillStyle = roofL;
      roundRectPath(ctx, x + w * 0.28, y + 8, w * 0.44, h - 16, 4); ctx.fill();
      roundRectPath(ctx, x + 10, y + h * 0.32, w - 20, h * 0.34, 4); ctx.fill();

      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + 10); ctx.lineTo(x + w / 2, y + h - 10);
      ctx.moveTo(x + 12, y + h * 0.49); ctx.lineTo(x + w - 12, y + h * 0.49);
      ctx.stroke();

      // Agulla del campanar
      ctx.fillStyle = '#d4af37';
      ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.49, 9, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'forge' || kind === 'medieval_house' || kind === 'printshop' || kind === 'renaissance') {
      // Teulades a dues o quatre aigües de teula àrab / terracota amb carener i xemeneia!
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      roundRectPath(ctx, x + 6, y + 8, w, h, 5); ctx.fill();

      const isDark = kind === 'forge';
      const cLight = isDark ? '#9a583b' : (kind === 'renaissance' ? '#d4744e' : '#b85238');
      const cShade = isDark ? '#683824' : (kind === 'renaissance' ? '#9e4c2e' : '#823421');

      // Vessant superior (assolellat) i inferior (ombrejat)
      ctx.fillStyle = cShade;
      roundRectPath(ctx, x, y, w, h, 5); ctx.fill();
      ctx.fillStyle = cLight;
      ctx.beginPath();
      ctx.moveTo(x + 3, y + 3);
      ctx.lineTo(x + w - 3, y + 3);
      ctx.lineTo(x + w - 16, y + h / 2);
      ctx.lineTo(x + 16, y + h / 2);
      ctx.closePath();
      ctx.fill();

      // Línies de teules subtils i carener central
      ctx.strokeStyle = 'rgba(45, 18, 10, 0.25)';
      ctx.lineWidth = 1;
      for (let tx2 = x + 12; tx2 < x + w - 12; tx2 += 10) {
        ctx.beginPath(); ctx.moveTo(tx2, y + 4); ctx.lineTo(tx2, y + h - 4); ctx.stroke();
      }
      ctx.strokeStyle = '#e5a988';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x + 14, y + h / 2); ctx.lineTo(x + w - 14, y + h / 2); ctx.stroke();

      // Xemeneia de pedra (roent si és la ferreria!)
      ctx.fillStyle = '#57534e';
      roundRectPath(ctx, x + 18, y + 12, 18, 18, 3); ctx.fill();
      if (kind === 'forge') {
        const glow = ctx.createRadialGradient(x + 27, y + 21, 2, x + 27, y + 21, 16);
        glow.addColorStop(0, '#fde047');
        glow.addColorStop(0.5, '#f97316');
        glow.addColorStop(1, 'rgba(249,115,22,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(x + 27, y + 21, 16, 0, Math.PI * 2); ctx.fill();
      }

    } else if (kind === 'palace') {
      // Palau reial renaixentista/barroc amb ales simètriques, teulada mansarda blava i gran cúpula daurada
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      roundRectPath(ctx, x + 8, y + 10, w, h, 7); ctx.fill();

      ctx.fillStyle = '#ece3cc';
      roundRectPath(ctx, x, y, w, h, 6); ctx.fill();
      ctx.strokeStyle = '#9c8c6c'; ctx.lineWidth = 2; ctx.stroke();

      const roofGrd = ctx.createLinearGradient(x, y, x, y + h);
      roofGrd.addColorStop(0, '#4f83b8'); roofGrd.addColorStop(1, '#284b70');
      ctx.fillStyle = roofGrd;
      roundRectPath(ctx, x + 10, y + 10, w - 20, h - 20, 4); ctx.fill();

      // Pati d'honor i cúpula central daurada amb nervis
      ctx.fillStyle = '#f5eedc';
      roundRectPath(ctx, x + w * 0.32, y + h * 0.22, w * 0.36, h * 0.56, 4); ctx.fill();

      const cx = x + w / 2, cy = y + h / 2;
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.arc(cx + 4, cy + 5, 30, 0, Math.PI * 2); ctx.fill();
      const dome = ctx.createRadialGradient(cx - 10, cy - 10, 4, cx, cy, 30);
      dome.addColorStop(0, '#fff7b2');
      dome.addColorStop(0.55, '#d4af37');
      dome.addColorStop(1, '#856010');
      ctx.fillStyle = dome;
      ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5c4008'; ctx.lineWidth = 1.5; ctx.stroke();

    } else if (kind === 'neoclassic' || kind === 'bourgeois') {
      // Edifici Haussmann / Neoclàssic amb mansarda de zinc, lluernes i columnata
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      roundRectPath(ctx, x + 7, y + 9, w, h, 6); ctx.fill();

      ctx.fillStyle = '#dcd6c8';
      roundRectPath(ctx, x, y, w, h, 5); ctx.fill();

      const zinc = ctx.createLinearGradient(x, y, x, y + h);
      zinc.addColorStop(0, '#788796'); zinc.addColorStop(0.5, '#54616e'); zinc.addColorStop(1, '#3c4650');
      ctx.fillStyle = zinc;
      roundRectPath(ctx, x + 9, y + 9, w - 18, h - 18, 4); ctx.fill();

      // Pati interior clar o cúpula neoclàssica
      ctx.fillStyle = '#cfc9ba';
      roundRectPath(ctx, x + 24, y + 24, w - 48, h - 48, 3); ctx.fill();

      if (kind === 'neoclassic') {
        // Pòrtic clàssic i bandera tricolor onejant
        for (let cx = x + 22; cx <= x + w - 22; cx += 24) {
          ctx.fillStyle = '#f8f5ec';
          ctx.beginPath(); ctx.arc(cx, y + h - 8, 5, 0, Math.PI * 2); ctx.fill();
        }
        const bx = x + w / 2 - 15, by = y + h / 2 - 8;
        ctx.fillStyle = '#1d4ed8'; ctx.fillRect(bx, by, 10, 16);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(bx + 10, by, 10, 16);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(bx + 20, by, 10, 16);
      }

    } else if (kind === 'factory') {
      // Fàbrica de maó vermell de la Revolució Industrial amb teulada en dent de serra i claraboies
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      roundRectPath(ctx, x + 8, y + 10, w, h, 5); ctx.fill();

      ctx.fillStyle = '#8c4230';
      roundRectPath(ctx, x, y, w, h, 4); ctx.fill();
      ctx.strokeStyle = '#4c2117'; ctx.lineWidth = 2; ctx.stroke();

      for (let sy = y + 8; sy < y + h - 16; sy += 24) {
        ctx.fillStyle = '#5b3328';
        ctx.fillRect(x + 8, sy, w - 16, 12);
        const glass = ctx.createLinearGradient(x, sy + 12, x, sy + 20);
        glass.addColorStop(0, '#bae6fd'); glass.addColorStop(1, '#64748b');
        ctx.fillStyle = glass;
        ctx.fillRect(x + 8, sy + 12, w - 16, 8);
      }

      // Gran xemeneia circular de maó amb ombra
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath(); ctx.arc(x + 40, y + 30, 16, 0, Math.PI * 2); ctx.fill();
      const ch = ctx.createRadialGradient(x + 31, y + 21, 3, x + 36, y + 26, 16);
      ch.addColorStop(0, '#b45842'); ch.addColorStop(1, '#4a1f16');
      ctx.fillStyle = ch;
      ctx.beginPath(); ctx.arc(x + 36, y + 26, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#171717';
      ctx.beginPath(); ctx.arc(x + 36, y + 26, 7, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'barricade') {
      // Barricada realista de sacs de sorra, bótes de fusta, roda de carro i bandera revolucionària
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath(); ctx.ellipse(x + w / 2 + 3, y + h / 2 + 5, w * 0.48, h * 0.4, 0, 0, Math.PI * 2); ctx.fill();

      // Sacs terrosos apilats
      const sacks = [[14, 18], [30, 16], [46, 20], [20, 32], [38, 34], [28, 44]];
      for (const [sx, sy] of sacks) {
        ctx.fillStyle = '#bfa67a';
        ctx.beginPath(); ctx.ellipse(x + sx, y + sy, 11, 6.5, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#78623d'; ctx.lineWidth = 1.2; ctx.stroke();
      }
      // Bóta de roure i roda de carro
      ctx.fillStyle = '#784824';
      ctx.beginPath(); ctx.arc(x + 48, y + 38, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#27272a'; ctx.lineWidth = 2; ctx.stroke();

      ctx.strokeStyle = '#5c3818'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x + 16, y + 40, 10, 0, Math.PI * 2); ctx.stroke();

      // Bandera vermella onejant
      const wv = Math.sin(t * 6) * 3;
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x + w / 2, y + 26); ctx.lineTo(x + w / 2, y - 10); ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y - 10);
      ctx.quadraticCurveTo(x + w / 2 + 12, y - 13 + wv, x + w / 2 + 22, y - 7);
      ctx.lineTo(x + w / 2 + 20, y + 3);
      ctx.quadraticCurveTo(x + w / 2 + 10, y - 1 + wv, x + w / 2, y + 2);
      ctx.closePath();
      ctx.fill();
    }

    // Rètol elegant i discret de l'edifici
    if (b.label) {
      ctx.font = 'bold 10.5px Georgia, serif';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(b.label).width + 14;
      const lx = x + w / 2 - tw / 2, ly = y + h / 2 - 9;
      ctx.fillStyle = 'rgba(14, 12, 10, 0.82)';
      roundRectPath(ctx, lx, ly, tw, 18, 9);
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 168, 67, 0.7)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.fillText(b.label, x + w / 2, y + h / 2 + 3.5);
    }

    ctx.restore();
  }

  // ==================== ARBRES, ROCS I FANALS NATURALS ====================
  function drawProp(ctx, p, pal) {
    const { x, y, kind } = p;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath(); ctx.ellipse(x + 5, y + 7, 14, 9, 0, 0, Math.PI * 2); ctx.fill();

    if (kind === 'tree') {
      // Capçada frondosa multicapa amb volum i llum solar
      ctx.fillStyle = pal.trunk;
      roundRectPath(ctx, x - 3.5, y - 1, 7, 11, 2); ctx.fill();

      const lobes = [[-7, -3, 11], [7, -2, 11], [0, -10, 12], [0, 1, 12]];
      ctx.fillStyle = pal.tree;
      for (const [ox, oy, r] of lobes) {
        ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal.tree2;
      ctx.beginPath(); ctx.arc(x - 4, y - 8, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 4, y - 5, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(185, 225, 115, 0.35)';
      ctx.beginPath(); ctx.arc(x - 5, y - 10, 5, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'rock') {
      // Roca natural facetada amb ombra i líquens
      const rg = ctx.createLinearGradient(x - 10, y - 10, x + 10, y + 10);
      rg.addColorStop(0, '#abaeb2'); rg.addColorStop(1, '#5f6368');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(x - 12, y + 3);
      ctx.quadraticCurveTo(x - 13, y - 9, x - 2, y - 10);
      ctx.quadraticCurveTo(x + 12, y - 9, x + 13, y + 2);
      ctx.quadraticCurveTo(x + 6, y + 10, x - 8, y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3c4043'; ctx.lineWidth = 1.4; ctx.stroke();

    } else if (kind === 'palm') {
      // Palmera datilera amb fulles arquejades i dàtils/cocos al centre
      ctx.fillStyle = '#6e4726';
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + 0.2;
        const ex = x + Math.cos(a) * 19, ey = y - 3 + Math.sin(a) * 16;
        const grd = ctx.createLinearGradient(x, y - 3, ex, ey);
        grd.addColorStop(0, '#2e6f21'); grd.addColorStop(1, '#65a30d');
        ctx.strokeStyle = grd;
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y - 3);
        ctx.quadraticCurveTo(x + Math.cos(a + 0.25) * 11, y - 6 + Math.sin(a + 0.25) * 9, ex, ey);
        ctx.stroke();
      }
      ctx.fillStyle = '#78350f';
      ctx.beginPath(); ctx.arc(x - 2, y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 2, y - 3, 2.2, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'obelisk') {
      // Obelisc egipci esvelt amb piramidió daurat i ombra projectada
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.moveTo(x + 5, y + 5); ctx.lineTo(x + 28, y + 14); ctx.lineTo(x + 22, y + 18); ctx.lineTo(x - 2, y + 7);
      ctx.fill();
      ctx.fillStyle = '#dfd0a2';
      roundRectPath(ctx, x - 6, y - 6, 12, 12, 2); ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 5); ctx.lineTo(x + 5, y - 5); ctx.lineTo(x, y); ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#8b6f38'; ctx.lineWidth = 1.2; ctx.strokeRect(x - 6, y - 6, 12, 12);

    } else if (kind === 'cypress') {
      // Xiprer mediterrani cònic tupit
      const cg = ctx.createRadialGradient(x - 3, y - 8, 2, x, y - 4, 14);
      cg.addColorStop(0, '#4d8c42'); cg.addColorStop(1, '#1d4420');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.ellipse(x, y - 5, 9, 14, 0, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'olive_tree') {
      // Olivera grega/mediterrània de tronc retorçat i fullatge verd platejat
      ctx.fillStyle = '#6b5742';
      roundRectPath(ctx, x - 3.5, y - 1, 7, 10, 3); ctx.fill();
      const lobes = [[-7, -4, 10], [7, -4, 10], [0, -10, 11], [0, -1, 10]];
      ctx.fillStyle = '#5c7c48';
      for (const [ox, oy, r] of lobes) {
        ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#9db484';
      ctx.beginPath(); ctx.arc(x - 4, y - 8, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 4, y - 5, 6, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'lamp') {
      // Fanal de gas de ferro forjat amb càlid halo daurat
      const halo = ctx.createRadialGradient(x, y - 10, 2, x, y - 10, 24);
      halo.addColorStop(0, 'rgba(255, 244, 180, 0.85)');
      halo.addColorStop(0.4, 'rgba(255, 210, 95, 0.28)');
      halo.addColorStop(1, 'rgba(255, 210, 95, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(x, y - 10, 24, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#1f2937';
      roundRectPath(ctx, x - 2, y - 10, 4, 14, 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(x, y - 11, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#374151'; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();
  }

  // ==================== ESCENES AMBIENTALS REALISTES (FOGUERES, FORJA, TORNEIG...) ====================
  function drawScene(ctx, s, t) {
    const { x, y, kind } = s;
    ctx.save();

    if (kind === 'campfire') {
      // 1. Terra cremada i cendra sota la foguera
      const ash = ctx.createRadialGradient(x, y, 3, x, y, 22);
      ash.addColorStop(0, 'rgba(35, 24, 16, 0.82)');
      ash.addColorStop(0.65, 'rgba(62, 46, 32, 0.45)');
      ash.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ash;
      ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();

      // 2. Resplendor càlida de la llum del foc sobre l'entorn
      const flicker = Math.sin(t * 11 + x * 0.1) * 3 + Math.cos(t * 17 + y) * 2;
      const fireLight = ctx.createRadialGradient(x, y, 4, x, y, 42 + flicker);
      fireLight.addColorStop(0, 'rgba(255, 190, 70, 0.50)');
      fireLight.addColorStop(0.45, 'rgba(255, 105, 20, 0.24)');
      fireLight.addColorStop(1, 'rgba(255, 80, 0, 0)');
      ctx.fillStyle = fireLight;
      ctx.beginPath(); ctx.arc(x, y, 42 + flicker, 0, Math.PI * 2); ctx.fill();

      // 3. Cercle de pedres de riu al voltant del foc
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + 0.2;
        const sx = x + Math.cos(a) * 14.5;
        const sy = y + Math.sin(a) * 12.5;
        ctx.fillStyle = i % 2 === 0 ? '#78716c' : '#57534e';
        ctx.beginPath(); ctx.ellipse(sx, sy, 4.2, 3.2, a, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#292524'; ctx.lineWidth = 1; ctx.stroke();
      }

      // 4. Troncs de llenya disposats en estrella amb puntes roents
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a);
        ctx.fillStyle = '#4a2c14';
        roundRectPath(ctx, 2, -2.5, 12, 5, 2);
        ctx.fill();
        ctx.fillStyle = '#ea580c';
        ctx.beginPath(); ctx.arc(3, 0, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // 5. Brases incandescents al cor de la foguera
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2); ctx.fill();

      // 6. Llengües de foc orgàniques en moviment + espurnes i fum suau
      for (let f = 0; f < 3; f++) {
        const sway = Math.sin(t * 12 + f * 2.1 + x) * 3.5;
        const fh = 13 + Math.sin(t * 16 + f * 1.7) * 3.5;
        const ox = (f - 1) * 3.5;
        ctx.fillStyle = f === 1 ? '#f97316' : '#ef4444';
        ctx.beginPath();
        ctx.moveTo(x + ox - 5, y + 2);
        ctx.quadraticCurveTo(x + ox - 6, y - fh * 0.5, x + ox + sway, y - fh);
        ctx.quadraticCurveTo(x + ox + 6, y - fh * 0.5, x + ox + 5, y + 2);
        ctx.closePath();
        ctx.fill();
      }
      // Nucli groc brillant de la flama
      const coreSway = Math.sin(t * 15 + x) * 2;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(x - 3.5, y + 2);
      ctx.quadraticCurveTo(x - 3, y - 5, x + coreSway, y - 9.5);
      ctx.quadraticCurveTo(x + 3, y - 5, x + 3.5, y + 2);
      ctx.closePath();
      ctx.fill();

      // Espurnes pujant
      for (let sp = 0; sp < 3; sp++) {
        const p = (t * 1.4 + sp * 0.33 + (x % 7) * 0.1) % 1;
        const sx = x + Math.sin(t * 6 + sp * 2) * 6;
        const sy = y - 6 - p * 22;
        ctx.fillStyle = `rgba(253, 224, 71, ${1 - p})`;
        ctx.beginPath(); ctx.arc(sx, sy, 1.4, 0, Math.PI * 2); ctx.fill();
      }

    } else if (kind === 'cave_painting' || kind === 'stonecut' || kind === 'forge' || kind === 'printing' || kind === 'painter' || kind === 'flint' || kind === 'scribe') {
      const swing = Math.sin(t * 7 + x) * 4;
      if (kind === 'forge') {
        // Enclusa de ferro forjat, bóta d'aigua i espurnes vives
        ctx.fillStyle = '#334155';
        roundRectPath(ctx, x - 10, y - 5, 20, 10, 3); ctx.fill();
        ctx.fillStyle = '#6d4c2f';
        ctx.beginPath(); ctx.arc(x + 18, y + 4, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(x + 18, y + 4, 4, 0, Math.PI * 2); ctx.fill();
        if (Math.sin(t * 14) > 0.35) {
          for (let k = 0; k < 4; k++) {
            ctx.fillStyle = k % 2 === 0 ? '#fde047' : '#fb923c';
            ctx.beginPath();
            ctx.arc(x + Math.cos(t * 20 + k * 1.6) * 9, y - 4 + Math.sin(t * 20 + k * 1.6) * 6, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (kind === 'painter') {
        // Cavallet de fusta amb llenç emmarcat
        ctx.strokeStyle = '#6d4c2f'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x + 10, y + 8); ctx.lineTo(x + 18, y - 10); ctx.lineTo(x + 26, y + 8); ctx.stroke();
        ctx.fillStyle = '#f8f2dc';
        roundRectPath(ctx, x + 11, y - 9, 14, 13, 2); ctx.fill();
        ctx.fillStyle = '#2563eb';
        roundRectPath(ctx, x + 13, y - 7, 10, 5, 1); ctx.fill();
      } else if (kind === 'printing') {
        // Premsa de fusta de Gutenberg amb plecs de paper blanc
        ctx.fillStyle = '#5c3a1e';
        roundRectPath(ctx, x - 14, y - 8, 28, 16, 3); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        roundRectPath(ctx, x - 6, y - 5 + swing * 0.35, 12, 9, 1); ctx.fill();
      } else if (kind === 'stonecut') {
        // Bloc de pedra calcària tallada
        ctx.fillStyle = '#e5d19c';
        roundRectPath(ctx, x - 13, y - 9, 26, 18, 3); ctx.fill();
        ctx.strokeStyle = '#9c7c3e'; ctx.stroke();
      } else if (kind === 'flint') {
        // Nucli de sílex i ascles a terra
        ctx.fillStyle = '#475569';
        ctx.beginPath(); ctx.ellipse(x + 2, y + 2, 7, 5, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.ellipse(x - 6, y + 6, 3, 2, -0.4, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'scribe') {
        // Taula baixa d'escriba amb rotlle de papir estès
        ctx.fillStyle = '#7c5329';
        roundRectPath(ctx, x - 10, y - 6, 22, 12, 2); ctx.fill();
        ctx.fillStyle = '#fef3c7';
        roundRectPath(ctx, x - 6, y - 4, 14, 8, 1); ctx.fill();
      }

      drawPerson(ctx, {
        x: x - 14, y: y + 4, dir: 0, anim: t * 5,
        skin: '#e0ac69',
        look: { top: '#7a5a3a', bottom: '#4a3520', hair: '#2a1a0a' },
      }, false);

    } else if (kind === 'joust') {
      // Llista de torneig amb tanca de fusta decorada i dos cavallers a cavall justant!
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      roundRectPath(ctx, x - 180, y - 1, 360, 6, 3); ctx.fill();
      ctx.fillStyle = '#784824';
      roundRectPath(ctx, x - 180, y - 3, 360, 5, 2.5); ctx.fill();
      for (let px = -170; px <= 170; px += 34) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(x + px, y - 0.5, 2.5, 0, Math.PI * 2); ctx.fill();
      }

      const p = (t * 0.42) % 1;
      const k1x = x - 155 + p * 310;
      const k2x = x + 155 - p * 310;

      const drawKnightHorse = (kx, ky, dirSign, col) => {
        ctx.save();
        ctx.translate(kx, ky);
        ctx.scale(dirSign, 1);
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath(); ctx.ellipse(0, 7, 17, 7, 0, 0, Math.PI * 2); ctx.fill();
        // Cos del cavall ambualdrapa heràldica
        ctx.fillStyle = dirSign > 0 ? '#5c3a21' : '#e5e0d5';
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = col;
        roundRectPath(ctx, -9, -6, 16, 12, 4); ctx.fill();
        // Cap del cavall
        ctx.fillStyle = dirSign > 0 ? '#4a2e18' : '#d6d0c4';
        ctx.beginPath(); ctx.ellipse(15, -1, 7, 4.5, 0.2, 0, Math.PI * 2); ctx.fill();
        // Cavaller amb elm i llança de torneig
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath(); ctx.arc(-1, -3, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(4, 3); ctx.lineTo(32, 2); ctx.stroke();
        ctx.restore();
      };
      drawKnightHorse(k1x, y - 16, 1, '#dc2626');
      drawKnightHorse(k2x, y + 16, -1, '#2563eb');

    } else if (kind === 'fountain') {
      // Font monumental de marbre amb brolladors d'aigua cristal·lina
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.arc(x + 4, y + 5, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d6cfc2';
      ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.fill();
      const wGrd = ctx.createRadialGradient(x, y, 4, x, y, 24);
      wGrd.addColorStop(0, '#7dd3fc'); wGrd.addColorStop(1, '#0284c7');
      ctx.fillStyle = wGrd;
      ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();

      for (let ring = 0; ring < 2; ring++) {
        const r = 7 + ((t * 14 + ring * 9) % 16);
        ctx.strokeStyle = `rgba(255,255,255,${0.65 - r / 28})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#ece6d8';
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'smoke') {
      // Columnes suaus de fum de vapor i carbó
      for (let i = 0; i < 5; i++) {
        const p = (t * 0.45 + i * 0.2) % 1;
        const grd = ctx.createRadialGradient(x + p * 34, y - p * 42, 2, x + p * 34, y - p * 42, 10 + p * 18);
        grd.addColorStop(0, `rgba(75, 80, 88, ${(1 - p) * 0.48})`);
        grd.addColorStop(1, 'rgba(75, 80, 88, 0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(x + p * 34, y - p * 42, 10 + p * 18, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  // ==================== CRIATURES I VEHICLES REALISTES ====================
  function drawVehicle(ctx, v, t) {
    const { x, y, kind } = v;
    ctx.save();

    if (kind === 'mammoth') {
      const bob = Math.sin(t * 4.5 + v.phase) * 2;
      const flip = v.vx < 0 ? -1 : 1;
      ctx.translate(x, y + bob);
      ctx.scale(flip, 1);

      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.ellipse(0, 11, 24, 11, 0, 0, Math.PI * 2); ctx.fill();

      // Pelatge llanut amb volum
      const fur = ctx.createRadialGradient(-4, -5, 4, 0, 0, 22);
      fur.addColorStop(0, '#7c5333'); fur.addColorStop(1, '#462b17');
      ctx.fillStyle = fur;
      ctx.beginPath(); ctx.ellipse(-2, 0, 21, 14, 0, 0, Math.PI * 2); ctx.fill();

      // Cap, orelles i trompa corbada
      ctx.fillStyle = '#5a3820';
      ctx.beginPath(); ctx.arc(16, -2, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5a3820'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(24, -1); ctx.quadraticCurveTo(33, 0, 30, 8); ctx.stroke();

      // Ullals corbats d'ivori
      ctx.strokeStyle = '#f8f0dc'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(22, -6); ctx.quadraticCurveTo(35, -12, 34, -2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, 4); ctx.quadraticCurveTo(35, 10, 34, 1); ctx.stroke();

    } else if (kind === 'nile_boat') {
      // Faluca egípcia de fusta amb proa esvelta, rems i vela llatina
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath(); ctx.ellipse(3, 3, 12, 28, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#8c5a2b';
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(13, 0, 0, 28);
      ctx.quadraticCurveTo(-13, 0, 0, -28);
      ctx.fill();
      ctx.strokeStyle = '#4e2f14'; ctx.lineWidth = 1.5; ctx.stroke();

      // Vela blanca bombada pel vent
      ctx.fillStyle = '#fbf6e8';
      ctx.beginPath();
      ctx.moveTo(-16, -4);
      ctx.quadraticCurveTo(0, -11, 16, -4);
      ctx.quadraticCurveTo(0, 1, -16, -4);
      ctx.fill();
      ctx.strokeStyle = '#bfa980'; ctx.stroke();

    } else if (kind === 'trireme') {
      // Trirrem grega / fenícia amb esperó de bronze, fileres de rems animats i vela quadrada
      ctx.translate(x, y);
      const oarSwing = Math.sin(t * 6) * 4;
      ctx.strokeStyle = '#d6c29f';
      ctx.lineWidth = 1.6;
      for (let oy = -18; oy <= 18; oy += 6) {
        ctx.beginPath();
        ctx.moveTo(-8, oy); ctx.lineTo(-21, oy + oarSwing);
        ctx.moveTo(8, oy); ctx.lineTo(21, oy + oarSwing);
        ctx.stroke();
      }
      // Buc esvelt de cedre i esperó de bronze
      ctx.fillStyle = '#6e4221';
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.quadraticCurveTo(13, 0, 0, 32);
      ctx.quadraticCurveTo(-13, 0, 0, -32);
      ctx.fill();
      ctx.strokeStyle = '#3b210e'; ctx.lineWidth = 1.5; ctx.stroke();

      const ramY = v.vy >= 0 ? 34 : -34;
      ctx.fillStyle = '#d97706';
      ctx.beginPath(); ctx.arc(0, ramY, 3.5, 0, Math.PI * 2); ctx.fill();

      // Vela quadrada amb franja porpra/vermella
      ctx.fillStyle = '#f8f2e4';
      roundRectPath(ctx, -18, -5, 36, 9, 3); ctx.fill();
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-16, -2, 32, 3);

    } else if (kind === 'croc') {
      // Cocodril del Nil sinuós amb escates dorsals
      const wag = Math.sin(t * 5.5 + v.phase) * 3.5;
      ctx.fillStyle = '#2e5929';
      ctx.beginPath();
      ctx.moveTo(x + wag, y - 22);
      ctx.quadraticCurveTo(x + 7, y, x + 3, y + 16);
      ctx.quadraticCurveTo(x, y + 22, x - 3, y + 16);
      ctx.quadraticCurveTo(x - 7, y, x + wag, y - 22);
      ctx.fill();
      ctx.fillStyle = '#a3e635';
      ctx.beginPath(); ctx.arc(x - 2.2, y + 12, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 2.2, y + 12, 1.3, 0, Math.PI * 2); ctx.fill();

    } else if (kind === 'galleon') {
      // Galió renaixentista detallat amb buc corbat, coberta de fusta, bauprès i veles inflades
      const bob = Math.sin(t * 2.3 + v.phase) * 2.5;
      const flip = v.vx < 0 ? -1 : 1;
      ctx.translate(x, y + bob);
      ctx.scale(flip, 1);

      // Estela blanca a l'aigua
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-44, -6); ctx.lineTo(-62, -12); ctx.moveTo(-44, 6); ctx.lineTo(-62, 12); ctx.stroke();

      // Buc de roure
      ctx.fillStyle = '#5c361a';
      ctx.beginPath();
      ctx.moveTo(-40, -13);
      ctx.lineTo(20, -15);
      ctx.quadraticCurveTo(44, 0, 20, 15);
      ctx.lineTo(-40, 13);
      ctx.quadraticCurveTo(-46, 0, -40, -13);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2f1a0b'; ctx.lineWidth = 2; ctx.stroke();

      // Coberta i bauprès
      ctx.fillStyle = '#9c6b3e';
      roundRectPath(ctx, -32, -9, 52, 18, 6); ctx.fill();
      ctx.strokeStyle = '#5c361a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(52, 0); ctx.stroke();

      // Dues grans veles quadrades inflades amb la creu vermella
      for (const mx of [-14, 12]) {
        ctx.fillStyle = '#faf5e8';
        ctx.beginPath();
        ctx.moveTo(mx - 3, -24);
        ctx.quadraticCurveTo(mx + 9, 0, mx - 3, 24);
        ctx.quadraticCurveTo(mx + 2, 0, mx - 3, -24);
        ctx.fill();
        ctx.strokeStyle = '#cbbfa8'; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-1, -5, 3, 10); ctx.fillRect(-4, -1.5, 9, 3);

    } else if (kind === 'train') {
      // Locomotora de vapor clàssica + 3 vagons de fusta envernissada
      for (let i = 3; i >= 0; i--) {
        const cx = x - i * 74;
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        roundRectPath(ctx, cx - 30, y - 11, 66, 28, 5); ctx.fill();

        if (i === 0) {
          // Caldera cilíndrica negra i cabina vermella amb detalls de llautó
          const boiler = ctx.createLinearGradient(cx, y - 14, cx, y + 14);
          boiler.addColorStop(0, '#4b5563'); boiler.addColorStop(0.4, '#1f2937'); boiler.addColorStop(1, '#0f172a');
          ctx.fillStyle = boiler;
          roundRectPath(ctx, cx - 10, y - 12, 42, 24, 8); ctx.fill();

          ctx.fillStyle = '#991b1b';
          roundRectPath(ctx, cx - 32, y - 14, 24, 28, 3); ctx.fill();
          ctx.strokeStyle = '#d4a017'; ctx.lineWidth = 1.8; ctx.stroke();

          ctx.fillStyle = '#eab308';
          ctx.beginPath(); ctx.arc(cx + 8, y, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#111827';
          ctx.beginPath(); ctx.arc(cx + 22, y, 5.5, 0, Math.PI * 2); ctx.fill();

          // Plomall blanc de vapor
          for (let s = 0; s < 4; s++) {
            const p = (t * 2.2 + s * 0.25) % 1;
            ctx.fillStyle = `rgba(241, 245, 249, ${(1 - p) * 0.65})`;
            ctx.beginPath();
            ctx.arc(cx + 22 - p * 44, y - p * 14, 6 + p * 11, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Vagó de passatgers del segle XIX amb sostre bombat i claraboia
          const roof = ctx.createLinearGradient(cx, y - 14, cx, y + 14);
          roof.addColorStop(0, '#334e68'); roof.addColorStop(0.5, '#486581'); roof.addColorStop(1, '#243b53');
          ctx.fillStyle = roof;
          roundRectPath(ctx, cx - 32, y - 13, 64, 26, 4); ctx.fill();
          ctx.strokeStyle = '#d4a017'; ctx.lineWidth = 1.2; ctx.stroke();
          ctx.fillStyle = '#627d98';
          roundRectPath(ctx, cx - 24, y - 6, 48, 12, 3); ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  // ==================== PERSONATGES ARTICULATS I NATURALS ====================
  function drawPerson(ctx, p, isGuard, isPlayer = false) {
    const x = p.x, y = p.y;
    const step = Math.sin(p.anim || 0) * 3.2;
    const look = p.look || {};
    const dAng = p.dir || 0;

    ctx.save();

    // Con de visió o aura de persecució dels guàrdies
    if (isGuard) {
      if (p.state === 'chase') {
        const pulse = 20 + Math.sin(performance.now() * 0.012) * 3;
        const rg = ctx.createRadialGradient(x, y + 2, 4, x, y + 2, pulse);
        rg.addColorStop(0, 'rgba(239, 68, 68, 0.38)');
        rg.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(x, y + 2, pulse, 0, Math.PI * 2); ctx.fill();
      } else {
        const coneGrd = ctx.createRadialGradient(x, y, 8, x, y, 165);
        coneGrd.addColorStop(0, 'rgba(250, 204, 21, 0.16)');
        coneGrd.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = coneGrd;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arc(x, y, 165, dAng - 0.62, dAng + 0.62);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Ombra suau el·líptica
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath(); ctx.ellipse(x, y + 8.5, 9.5, 5, 0, 0, Math.PI * 2); ctx.fill();

    // Peus arrodonits animats
    ctx.fillStyle = '#292524';
    ctx.beginPath(); ctx.ellipse(x - 3.5, y + 5.5 + step * 0.5, 2.8, 2.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 3.5, y + 5.5 - step * 0.5, 2.8, 2.2, 0, 0, Math.PI * 2); ctx.fill();

    // Espatlles i tors arrodonit (no quadrat!)
    ctx.fillStyle = look.top || '#3b82f6';
    ctx.beginPath();
    ctx.ellipse(x, y - 0.5, 8.2, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (look.tabard) {
      ctx.fillStyle = look.tabard;
      roundRectPath(ctx, x - 5, y - 5.5, 10, 10, 3);
      ctx.fill();
    }
    if (look.belt) {
      ctx.strokeStyle = look.belt;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - 7, y + 1.5); ctx.lineTo(x + 7, y + 1.5); ctx.stroke();
    }

    // Mans oscil·lant amb la caminada
    const skinCol = p.skin || '#f1c27d';
    ctx.fillStyle = skinCol;
    ctx.beginPath(); ctx.arc(x - 8, y - 0.5 - step * 0.45, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 8, y - 0.5 + step * 0.45, 2.4, 0, Math.PI * 2); ctx.fill();

    // Bufanda cian ondulant del viatger del temps (protagonista)
    if (isPlayer) {
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 4.5);
      ctx.quadraticCurveTo(x, y - 3, x + 5, y - 4.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 4);
      ctx.quadraticCurveTo(x - 10, y + 1 + step * 0.5, x - 8, y + 6);
      ctx.stroke();
    }

    // Arma detallada del guàrdia (llança, alabarda, gladius, mosquet)
    if (isGuard && look.weapon) {
      const fx = Math.cos(dAng), fy = Math.sin(dAng);
      ctx.strokeStyle = (look.weapon === 'musket' || look.weapon === 'rifle') ? '#451a03' : '#78350f';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + fx * 3, y + fy * 3);
      ctx.lineTo(x + fx * 19, y + fy * 19);
      ctx.stroke();
      // Punta metàl·lica o canó
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x + fx * 15, y + fy * 15);
      ctx.lineTo(x + fx * 22, y + fy * 22);
      ctx.stroke();

      if (look.shield) {
        ctx.fillStyle = look.shield;
        ctx.beginPath(); ctx.ellipse(x - 8.5, y - 1, 3.5, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.2; ctx.stroke();
      }
    }

    // Cap amb volum suau
    ctx.fillStyle = skinCol;
    ctx.beginPath(); ctx.arc(x, y - 8.5, 6.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1; ctx.stroke();

    // Cabells naturals o casc/barret d'època arrodonit
    if (look.hat && look.hat !== 'none') {
      ctx.fillStyle = look.hatColor || '#333';
      if (look.hat === 'roman') {
        ctx.beginPath(); ctx.arc(x, y - 10.5, 6.5, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#dc2626';
        roundRectPath(ctx, x - 2, y - 18, 4, 7, 2); ctx.fill();
      } else if (look.hat === 'shako' || look.hat === 'tophat') {
        ctx.beginPath(); ctx.ellipse(x, y - 11, 7.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
        roundRectPath(ctx, x - 5, y - 18.5, 10, 8, 2); ctx.fill();
      } else if (look.hat === 'bicorne' || look.hat === 'tricorn') {
        ctx.beginPath();
        ctx.moveTo(x - 9, y - 10.5);
        ctx.quadraticCurveTo(x, y - 18, x + 9, y - 10.5);
        ctx.closePath();
        ctx.fill();
      } else if (look.hat === 'nemes') {
        ctx.beginPath(); ctx.arc(x, y - 9.5, 7.2, Math.PI * 0.85, Math.PI * 0.15); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - 6, y - 12); ctx.lineTo(x + 6, y - 12); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.ellipse(x, y - 11.5, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
      }
      if (look.feather) {
        ctx.strokeStyle = look.feather; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x + 4, y - 13); ctx.quadraticCurveTo(x + 9, y - 18, x + 6, y - 20); ctx.stroke();
      }
    } else if (look.hair) {
      ctx.fillStyle = look.hair;
      ctx.beginPath(); ctx.arc(x, y - 10, 6.2, Math.PI * 0.9, Math.PI * 0.1); ctx.fill();
    }

    // Indicador d'alerta sobre guàrdies perseguint
    if (isGuard && p.state === 'chase') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(x, y - 26, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', x, y - 22);
    }

    // Bafarada de diàleg arrodonida
    if (p.bubble && p.bubbleTimer > 0) {
      ctx.font = '11.5px Georgia, serif';
      ctx.textAlign = 'center';
      const text = p.bubble.length > 46 ? p.bubble.slice(0, 44) + '…' : p.bubble;
      const tw = Math.min(240, ctx.measureText(text).width + 16);
      ctx.fillStyle = 'rgba(15, 18, 26, 0.92)';
      roundRectPath(ctx, x - tw / 2, y - 42, tw, 20, 8);
      ctx.fill();
      ctx.strokeStyle = isGuard ? '#ef4444' : '#fde68a';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.fillText(text, x, y - 28.5);
    }

    ctx.restore();
  }

  // ==================== PORTALS, RELÍQUIES I MINIMAPA ====================
  function drawPortal(ctx, portal, t) {
    const isPrev = portal.dir === 'prev';
    const c1 = isPrev ? '#38bdf8' : '#fbbf24';
    const c2 = isPrev ? '#0284c7' : '#d97706';
    const { x, y } = portal;

    ctx.save();
    // Base d'anell de pedra rúnica a terra
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.arc(x, y + 3, 30, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.stroke();

    // Vòrtex lumínic
    const pulse = Math.sin(t * 4) * 5;
    const grad = ctx.createRadialGradient(x, y, 4, x, y, 42 + pulse);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.35, c1);
    grad.addColorStop(0.72, c2 + '88');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(x, y, 42 + pulse, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = c1; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(x, y, 21, t * 2, t * 2 + Math.PI * 1.4); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 13, -t * 3, -t * 3 + Math.PI); ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const a = t * 2.4 + (i / 8) * Math.PI * 2;
      const r = 18 + Math.sin(t * 5 + i) * 7;
      ctx.fillStyle = i % 2 === 0 ? '#fff' : c1;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.2, 0, Math.PI * 2); ctx.fill();
    }

    const targetName = ERAS[portal.target].name;
    const label = isPrev ? `◀ ${targetName}` : `${targetName} ▶`;
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width + 16;
    ctx.fillStyle = 'rgba(10,14,22,0.9)';
    roundRectPath(ctx, x - tw / 2, y - 52, tw, 20, 10);
    ctx.fill();
    ctx.strokeStyle = c1; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = c1;
    ctx.fillText(label, x, y - 38.5);
    ctx.restore();
  }

  function drawRelic(ctx, relic, player, t) {
    if (relic.collected) return;
    const { x, y } = relic;
    const bob = Math.sin(t * 4.2 + x * 0.05) * 4;
    const pulse = Math.sin(t * 5 + y * 0.05) * 3;

    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.ellipse(x, y + 11, 11 - bob * 0.3, 5, 0, 0, Math.PI * 2); ctx.fill();

    const grad = ctx.createRadialGradient(x, y + bob, 3, x, y + bob, 26 + pulse);
    grad.addColorStop(0, 'rgba(255, 248, 196, 0.95)');
    grad.addColorStop(0.45, 'rgba(255, 202, 40, 0.55)');
    grad.addColorStop(0.8, 'rgba(41, 182, 246, 0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(x, y + bob, 26 + pulse, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(255, 213, 79, 0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(x, y + bob, 14, t * 2.2, t * 2.2 + Math.PI * 1.3); ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const a = t * 3 + (i * Math.PI) / 2;
      const rx = x + Math.cos(a) * 16;
      const ry = y + bob + Math.sin(a) * 12;
      ctx.fillStyle = i % 2 === 0 ? '#fff59d' : '#38bdf8';
      ctx.beginPath(); ctx.arc(rx, ry, 1.8, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = 'rgba(14, 18, 28, 0.92)';
    ctx.beginPath(); ctx.arc(x, y + bob, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffca28'; ctx.lineWidth = 2; ctx.stroke();

    ctx.font = '15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(relic.icon, x, y + bob + 1);
    ctx.textBaseline = 'alphabetic';

    if (player && Math.hypot(player.x - x, player.y - y) < 115) {
      ctx.font = 'bold 10.5px Georgia, serif';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(relic.name).width + 14;
      ctx.fillStyle = 'rgba(10, 14, 22, 0.9)';
      roundRectPath(ctx, x - tw / 2, y + bob - 33, tw, 17, 8);
      ctx.fill();
      ctx.strokeStyle = '#ffca28'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.fillText(relic.name, x, y + bob - 21);
    }
    ctx.restore();
  }

  function drawMinimap(mctx, world, player, w, h, relics = []) {
    const ground = bakeGround(world);
    mctx.drawImage(ground, 0, 0, w, h);

    const sx = w / MAP_W, sy = h / MAP_H;

    // Edificis al minimapa
    mctx.fillStyle = 'rgba(30, 26, 22, 0.72)';
    for (const b of world.buildings) {
      mctx.fillRect((b.x / TILE) * sx, (b.y / TILE) * sy, (b.w / TILE) * sx, (b.h / TILE) * sy);
    }

    // Portals (blau i daurat)
    for (const p of world.portals) {
      mctx.fillStyle = p.dir === 'prev' ? '#29b6f6' : '#ffca28';
      mctx.beginPath();
      mctx.arc((p.x / TILE) * sx, (p.y / TILE) * sy, 4.5, 0, Math.PI * 2);
      mctx.fill();
      mctx.strokeStyle = '#000'; mctx.lineWidth = 1; mctx.stroke();
    }

    // Relíquies: només quan el jugador és a prop
    for (const r of relics) {
      if (r.collected) continue;
      if (Math.hypot(player.x - r.x, player.y - r.y) < 210) {
        mctx.fillStyle = '#fde047';
        mctx.beginPath();
        mctx.arc((r.x / TILE) * sx, (r.y / TILE) * sy, 3.5, 0, Math.PI * 2);
        mctx.fill();
        mctx.strokeStyle = '#0284c7'; mctx.lineWidth = 1; mctx.stroke();
      }
    }

    // Guàrdies (punts vermells)
    mctx.fillStyle = '#ff3b30';
    for (const g of world.guards) {
      mctx.beginPath();
      mctx.arc((g.x / TILE) * sx, (g.y / TILE) * sy, 3, 0, Math.PI * 2);
      mctx.fill();
    }

    // Jugador (punt cian brillant)
    mctx.fillStyle = '#00e5ff';
    mctx.beginPath();
    mctx.arc((player.x / TILE) * sx, (player.y / TILE) * sy, 3.8, 0, Math.PI * 2);
    mctx.fill();
    mctx.strokeStyle = '#fff';
    mctx.lineWidth = 1.3;
    mctx.stroke();
  }

  return { bakeGround, drawWaterShimmer, drawBuilding, drawProp, drawScene, drawVehicle, drawPerson, drawPortal, drawRelic, drawMinimap };
})();

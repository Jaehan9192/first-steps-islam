/* 성지키기 · Protect the Masjid (v7) — Starlit Desert-Night Fortress Real-Time Action Defense.
   Zero shared assets with 마스지드 마을: 100% custom starlit night canvas art.
   Threats are natural desert hazards only (sandstorm vortices, locust swarms, ember gusts) — no people, no faces,
   no religious symbols, no gore. Between-wave quiz gives FIXED reward (+2 wall repair + full windbreak charge).
   No "rest state": uses "잠깐 쉬어 가요" / "다시 도전해요" / "승리했어요". SFX off by default, no music. */
(function () {
  "use strict";
  var F = window.FSG, t = F.t, $ = function (id) { return document.getElementById(id); };
  var cv = $("cv"), ctx = cv.getContext("2d");
  var W = 390, H = 844, DPR = 1;
  var WAVES = 5, MAX_HP = 10, SHIELD_NEED = 6;

  function fit() {
    var r = $("app").getBoundingClientRect();
    W = Math.max(320, Math.floor(r.width)); H = Math.max(500, Math.floor(r.height));
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.floor(W * DPR); cv.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  addEventListener("resize", fit); fit();

  // Precomputed stars
  var STARS = [];
  for (var i = 0; i < 85; i++) STARS.push({ x: Math.random(), y: Math.random() * 0.62, r: 0.7 + Math.random() * 1.6, ph: Math.random() * 6.28 });

  var G = {
    phase: "start", // start | wave | quiz | end
    wave: 1,
    hp: MAX_HP,
    combo: 0,
    bestCombo: 0,
    cleared: 0,
    waveTotal: 0,
    waveDone: 0,
    spawnLeft: 0,
    spawnT: 0,
    shield: 0, // 0..SHIELD_NEED
    threats: [],
    arcs: [],
    pulses: [],
    parts: [],
    floats: [],
    drops: [],
    rings: [],
    shock: null,
    giantOrd: 0,
    t: 0,
    shake: 0,
    tid: 1
  };

  function wallY() { return H - 185; }
  function wcfg(w) {
    return {
      count: 6 + w * 2,
      gap: Math.max(0.68, 1.45 - w * 0.16),
      spd: 58 + w * 13
    };
  }
  function showHint(msg, dur) {
    var el = $("hint");
    if (!msg) { el.hidden = true; return; }
    el.textContent = msg; el.hidden = false;
    clearTimeout(showHint._t);
    if (dur) showHint._t = setTimeout(function () { el.hidden = true; }, dur);
  }
  function syncHUD() {
    $("hpL").textContent = t("dWallHp");
    $("hpV").textContent = G.hp + "/" + MAX_HP;
    $("hpBar").style.width = Math.round((G.hp / MAX_HP) * 100) + "%";
    $("wvL").textContent = t("dWave");
    $("wvV").textContent = G.wave + "/" + WAVES;
    var wp = G.waveTotal > 0 ? Math.min(100, Math.round((G.waveDone / G.waveTotal) * 100)) : 0;
    $("wvBar").style.width = wp + "%";
    $("cmbV").textContent = "×" + G.combo;
    var pct = Math.min(100, Math.round((G.shield / SHIELD_NEED) * 100));
    $("bShield").disabled = G.phase !== "wave" || G.shield < SHIELD_NEED;
    $("bShieldS").textContent = G.shield >= SHIELD_NEED ? t("dShieldReady") : pct + "%";
  }

  /* ---------- spawning & combat ---------- */
  var spawnOrd = 0;
  function spawnThreat(forceKind) {
    var c = wcfg(G.wave);
    var kinds = G.wave === 1 ? ["storm", "locust"] : ["storm", "locust", "ember"];
    var kind = kinds[spawnOrd % kinds.length];
    spawnOrd++;
    // Giant Sandstorm Vortex: appears in waves 3–5 (every 3rd threat), needs 3–4 taps
    if (G.wave >= 3 && (spawnOrd % 3 === 0)) { kind = "giant"; }
    if (forceKind) kind = forceKind;
    if (kind === "giant") {
      var ghp = G.wave >= 5 ? 4 : 3;
      G.giantOrd++;
      var gx = 70 + Math.random() * (W - 140);
      G.threats.push({ id: G.tid++, kind: "giant", x: gx, y: 110, vx: (Math.random() - 0.5) * 14,
        spd: c.spd * 0.62, hp: ghp, maxHp: ghp, r: 50, ph: Math.random() * 6.28, flash: 0, crack: 0 });
      return G.threats[G.threats.length - 1];
    }
    var x = 44 + Math.random() * (W - 88);
    G.threats.push({
      id: G.tid++,
      kind: kind,
      x: x,
      y: 96,
      vx: (Math.random() - 0.5) * (kind === "locust" ? 55 : 22),
      spd: c.spd * (kind === "locust" ? 1.28 : kind === "ember" ? 1.15 : 0.92),
      hp: kind === "locust" ? 1 : 2,
      maxHp: kind === "locust" ? 1 : 2,
      r: kind === "storm" ? 30 : kind === "ember" ? 24 : 26,
      ph: Math.random() * 6.28,
      flash: 0
    });
    return G.threats[G.threats.length - 1];
  }

  function floatText(x, y, txt, col, big) {
    G.floats.push({ x: x, y: y, txt: txt, col: col, life: 0.9, max: 0.9, big: !!big });
  }
  function splashDrops(x, y, n) {
    for (var i = 0; i < n; i++) {
      var a = -Math.PI + Math.random() * Math.PI, spd = 70 + Math.random() * 150;
      G.drops.push({ x: x, y: y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 30, life: 0.5 + Math.random() * 0.35, max: 0.85, r: 1.8 + Math.random() * 2.6 });
    }
  }

  function burst(x, y, n, col) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * 6.28, spd = 40 + Math.random() * 120;
      G.parts.push({ x: x, y: y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 0.45 + Math.random() * 0.35, max: 0.8, r: 2 + Math.random() * 3, col: col });
    }
  }

  function hitThreat(th) {
    if (!th || th.dead) return;
    // launch turquoise oasis water arc from nearest watchtower/fountain
    var sx = th.x < W * 0.33 ? W * 0.16 : th.x > W * 0.67 ? W * 0.84 : W * 0.5;
    var sy = wallY() + 10;
    G.arcs.push({ sx: sx, sy: sy, tx: th.x, ty: th.y, life: 0.24, max: 0.24 });
    F.sfx("water");

    th.hp--; th.flash = 0.18; th.y = Math.max(th.kind === "giant" ? 110 : 96, th.y - (th.kind === "giant" ? 8 : 16));
    burst(th.x, th.y, 10, "#68f0ff");
    splashDrops(th.x, th.y, th.kind === "giant" ? 16 : 9);
    if (th.kind === "giant") { th.crack = 1; G.rings.push({ x: th.x, y: th.y, life: 0.35, max: 0.35, r0: th.r, col: "#bff8ff" }); }
    if (th.hp <= 0) {
      th.dead = true;
      G.cleared++; G.waveDone++;
      G.combo++; if (G.combo > G.bestCombo) G.bestCombo = G.combo;
      if (G.shield < SHIELD_NEED) G.shield += th.kind === "giant" ? 2 : 1;
      if (G.shield > SHIELD_NEED) G.shield = SHIELD_NEED;
      burst(th.x, th.y, th.kind === "giant" ? 36 : 18, th.kind === "ember" ? "#ffcf6e" : "#aef8ff");
      splashDrops(th.x, th.y, th.kind === "giant" ? 26 : 12);
      G.rings.push({ x: th.x, y: th.y, life: 0.45, max: 0.45, r0: th.r * 0.6, col: "#d8fbff" });
      if (th.kind === "giant") { G.shake = 4; floatText(th.x, th.y - 20, t("dBlocked") + "  +" + t("dCombo") + " ×" + G.combo, "#ffe48a", true); }
      else floatText(th.x, th.y - 14, G.combo >= 2 ? "+" + t("dCombo") + " ×" + G.combo : t("dBlocked"), G.combo >= 2 ? "#ffe48a" : "#bff8ff");
    } else if (th.kind === "giant") {
      floatText(th.x + (Math.random() - 0.5) * 20, th.y - th.r * 0.6, th.hp + "/" + th.maxHp, "#ffffff");
    }
    syncHUD();
  }

  function fireAutoWater() {
    if (G.phase !== "wave" || !G.threats.length) return;
    // target the threat closest to the wall (highest y)
    var best = G.threats[0];
    for (var i = 1; i < G.threats.length; i++) if (G.threats[i].y > best.y) best = G.threats[i];
    hitThreat(best);
  }

  function triggerShield() {
    if (G.phase !== "wave" || G.shield < SHIELD_NEED) return;
    G.shield = 0;
    G.pulses.push({ y: wallY(), life: 0.65, max: 0.65 });
    G.shock = { x: W * 0.5, y: wallY() + 20, life: 0.7, max: 0.7 };
    F.sfx("shield"); G.shake = 3;
    G.threats.forEach(function (th) {
      if (th.dead) return;
      th.dead = true; G.cleared++; G.waveDone++;
      G.combo++; if (G.combo > G.bestCombo) G.bestCombo = G.combo;
      burst(th.x, th.y, 16, "#ffe48a");
      floatText(th.x, th.y - 12, t("dBlocked"), "#ffe48a");
    });
    syncHUD();
  }

  /* ---------- wave flow & between-wave quiz ---------- */
  function startWave(w) {
    G.wave = w; G.phase = "wave";
    var c = wcfg(w);
    G.waveTotal = c.count; G.waveDone = 0; G.spawnLeft = c.count; G.spawnT = 0.4;
    G.threats = [];
    syncHUD();
    showHint(w === 1 ? t("dTapHint") : t("dWave") + " " + w + " / " + WAVES, 2800);
  }

  function waveCleared() {
    G.phase = "quiz";
    F.sfx("clear");
    if (G.wave >= WAVES) {
      F.upd(function (g) {
        g.defend = g.defend || { best: 0, wins: 0, bestCombo: 0 };
        g.defend.wins = (g.defend.wins || 0) + 1;
        g.defend.best = WAVES;
        g.defend.bestCombo = Math.max(g.defend.bestCombo || 0, G.bestCombo);
      });
      finish(true);
      return;
    }
    F.upd(function (g) {
      g.defend = g.defend || { best: 0, wins: 0, bestCombo: 0 };
      g.defend.best = Math.max(g.defend.best || 0, G.wave);
      g.defend.bestCombo = Math.max(g.defend.bestCombo || 0, G.bestCombo);
    });
    // Between-wave power-up quiz (1 quick Islam question, FIXED reward: +2 wall repair + full windbreak charge)
    F.ask({ title: t("dWaveClear") + " · " + t("dQuizTitle"), bonus: t("dQuizBonus") }, function (ok) {
      if (ok) {
        G.hp = Math.min(MAX_HP, G.hp + 2);
        G.shield = SHIELD_NEED;
        showHint(t("dQuizWinNote"), 2400);
      } else {
        showHint(t("dQuizMissNote"), 2200);
      }
      startWave(G.wave + 1);
    });
  }

  function finish(win) {
    G.phase = "end";
    showHint("");
    $("eT").textContent = win ? t("win") : t("rest");
    $("eB").textContent = win ? t("dWinBody") : t("dRestBody") + " " + t("nothingLost");
    $("stWL").textContent = t("dStatWaves"); $("stWV").textContent = (win ? WAVES : G.wave - 1) + "/" + WAVES;
    $("stCL").textContent = t("dStatCleared"); $("stCV").textContent = String(G.cleared);
    $("stBL").textContent = t("dStatCombo"); $("stBV").textContent = "×" + G.bestCombo;
    $("eGo").textContent = win ? t("back") : t("retry");
    $("eExit").textContent = t("hub");
    $("ovEnd").hidden = false;
    $("eGo").onclick = function () {
      $("ovEnd").hidden = true;
      if (win) { F.exit(); return; }
      G.hp = MAX_HP; G.combo = 0; startWave(G.wave);
    };
    $("eExit").onclick = function () { F.exit(); };
  }

  /* ---------- update ---------- */
  function update(dt) {
    G.t += dt;
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 11);
    G.floats = G.floats.filter(function (f) { f.life -= dt; f.y -= dt * 46; return f.life > 0; });
    G.drops = G.drops.filter(function (d) { d.life -= dt; d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 380 * dt; return d.life > 0; });
    G.rings = G.rings.filter(function (r) { r.life -= dt; return r.life > 0; });
    if (G.shock) { G.shock.life -= dt; if (G.shock.life <= 0) G.shock = null; }

    if (G.phase === "wave") {
      G.spawnT -= dt;
      if (G.spawnLeft > 0 && G.spawnT <= 0) {
        spawnThreat(); G.spawnLeft--; G.spawnT = wcfg(G.wave).gap;
      }
      var wy = wallY();
      G.threats.forEach(function (th) {
        if (th.dead) return;
        th.ph += dt * 4.5;
        if (th.flash > 0) th.flash -= dt;
        if (th.crack > 0) th.crack = Math.max(0, th.crack - dt * 2.2);
        th.y += th.spd * dt;
        th.x += (th.vx + Math.sin(th.ph) * (th.kind === "locust" ? 42 : 18)) * dt;
        if (th.x < 34) { th.x = 34; th.vx = Math.abs(th.vx); }
        if (th.x > W - 34) { th.x = W - 34; th.vx = -Math.abs(th.vx); }
        if (th.y >= wy - 14) {
          th.dead = true; G.waveDone++;
          G.hp = Math.max(0, G.hp - 1);
          G.combo = 0; G.shake = th.kind === "giant" ? 4 : 3; F.sfx("hurt");
          burst(th.x, wy - 8, th.kind === "giant" ? 26 : 14, "#ff9e5e");
          syncHUD();
        }
      });
      G.threats = G.threats.filter(function (th) { return !th.dead; });
      if (G.hp <= 0) { finish(false); return; }
      if (G.spawnLeft <= 0 && G.threats.length === 0) { waveCleared(); return; }
    }

    G.arcs = G.arcs.filter(function (a) { a.life -= dt; return a.life > 0; });
    G.pulses = G.pulses.filter(function (p) { p.life -= dt; p.y -= dt * 680; return p.life > 0; });
    G.parts = G.parts.filter(function (p) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt; return p.life > 0; });
  }

  /* ---------- Starlit Desert-Night Fortress Rendering ---------- */
  function drawSky() {
    var sg = ctx.createLinearGradient(0, 0, 0, H);
    sg.addColorStop(0, "#04091b");
    sg.addColorStop(0.45, "#0d1b3e");
    sg.addColorStop(0.75, "#192954");
    sg.addColorStop(1, "#1e1a2b");
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);

    // Subtle indigo nebula band
    var nb = ctx.createRadialGradient(W * 0.72, H * 0.24, 10, W * 0.72, H * 0.24, W * 0.65);
    nb.addColorStop(0, "rgba(86, 130, 230, 0.16)"); nb.addColorStop(1, "rgba(86, 130, 230, 0)");
    ctx.fillStyle = nb; ctx.fillRect(0, 0, W, H * 0.7);

    // Twinkling stars
    STARS.forEach(function (s) {
      var a = 0.35 + 0.65 * Math.abs(Math.sin(G.t * 1.8 + s.ph));
      ctx.fillStyle = "rgba(235, 244, 255, " + a + ")";
      ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 6.29); ctx.fill();
    });

    // Glowing crescent moon
    var mx = W * 0.82, my = 112;
    var mg = ctx.createRadialGradient(mx, my, 8, mx, my, 60);
    mg.addColorStop(0, "rgba(255, 242, 195, 0.34)"); mg.addColorStop(1, "rgba(255, 242, 195, 0)");
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 60, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#fff4cf"; ctx.beginPath(); ctx.arc(mx, my, 18, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#0a1432"; ctx.beginPath(); ctx.arc(mx + 7, my - 4, 16, 0, 6.29); ctx.fill();

    // Distant dark desert dunes & mesas
    var wy = wallY();
    ctx.fillStyle = "#101833";
    ctx.beginPath(); ctx.moveTo(0, wy);
    ctx.quadraticCurveTo(W * 0.25, wy - 76, W * 0.52, wy - 36);
    ctx.quadraticCurveTo(W * 0.8, wy - 86, W, wy - 28);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  function drawFortress() {
    var wy = wallY();
    // Warm sandstone fortress wall
    var wg = ctx.createLinearGradient(0, wy, 0, H);
    wg.addColorStop(0, "#7a5638"); wg.addColorStop(0.35, "#4c3424"); wg.addColorStop(1, "#211612");
    ctx.fillStyle = wg; ctx.fillRect(0, wy + 8, W, H - wy);

    // Battlements / crenellations
    ctx.fillStyle = "#8f6743";
    var bw = 22;
    for (var x = 6; x < W; x += bw + 12) {
      ctx.fillRect(x, wy - 6, bw, 16);
      ctx.fillStyle = "#b88a5c"; ctx.fillRect(x, wy - 6, bw, 3);
      ctx.fillStyle = "#8f6743";
    }
    // Masonry lines
    ctx.fillStyle = "rgba(25, 14, 8, 0.35)";
    for (var row = 0; row < 4; row++) {
      var ry = wy + 24 + row * 18;
      ctx.fillRect(0, ry, W, 2);
      for (var c = (row % 2) * 20; c < W; c += 42) ctx.fillRect(c, ry - 18, 2, 18);
    }

    // Central arched fortress gate + glowing oasis fountain
    var cx = W * 0.5;
    ctx.fillStyle = "#2b1c14";
    ctx.beginPath(); ctx.arc(cx, wy + 52, 26, Math.PI, 0); ctx.lineTo(cx + 26, wy + 92); ctx.lineTo(cx - 26, wy + 92); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#d9a85c"; ctx.lineWidth = 2.5; ctx.stroke();
    // Oasis water fountain glow
    var fg = ctx.createRadialGradient(cx, wy + 82, 4, cx, wy + 82, 42);
    fg.addColorStop(0, "rgba(96, 232, 245, 0.7)"); fg.addColorStop(1, "rgba(96, 232, 245, 0)");
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx, wy + 82, 42, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#5ee6f5"; ctx.beginPath(); ctx.ellipse(cx, wy + 84, 24, 8, 0, 0, 6.29); ctx.fill();

    // Twin watchtowers with flickering warm amber torches
    [W * 0.14, W * 0.86].forEach(function (tx) {
      ctx.fillStyle = "#6c4c32"; ctx.fillRect(tx - 24, wy - 30, 48, 70);
      ctx.fillStyle = "#9e7249"; ctx.fillRect(tx - 28, wy - 36, 56, 8);
      // Amber torchlight pool
      var flk = 0.85 + 0.15 * Math.sin(G.t * 14 + tx);
      var tg = ctx.createRadialGradient(tx, wy - 44, 2, tx, wy - 44, 52 * flk);
      tg.addColorStop(0, "rgba(255, 210, 105, 0.88)");
      tg.addColorStop(0.35, "rgba(255, 145, 55, 0.34)");
      tg.addColorStop(1, "rgba(255, 145, 55, 0)");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(tx, wy - 44, 52 * flk, 0, 6.29); ctx.fill();
      // Torch stand & flame
      ctx.fillStyle = "#3a2517"; ctx.fillRect(tx - 2, wy - 44, 4, 10);
      ctx.fillStyle = "#ffdf78"; ctx.beginPath(); ctx.arc(tx, wy - 46, 5 * flk, 0, 6.29); ctx.fill();
    });
  }

  function drawThreat(th) {
    ctx.save(); ctx.translate(th.x, th.y);
    var fl = th.flash > 0;
    if (th.kind === "storm") {
      // Swirling sandstorm vortex
      for (var i = 0; i < 6; i++) {
        var yy = -18 + i * 7;
        var ww = (26 - i * 3.2) * (fl ? 1.15 : 1);
        var ox = Math.sin(G.t * 10 + i * 1.1 + th.ph) * 4;
        ctx.fillStyle = fl ? "#ffffff" : (i % 2 ? "rgba(235, 190, 118, 0.9)" : "rgba(196, 142, 74, 0.85)");
        ctx.beginPath(); ctx.ellipse(ox, yy, ww, 5.5, 0, 0, 6.29); ctx.fill();
      }
      ctx.strokeStyle = "rgba(255, 232, 175, 0.7)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, -4, 24, G.t * 5, G.t * 5 + 4.2); ctx.stroke();
    } else if (th.kind === "giant") {
      // Giant Sandstorm Vortex — large layered swirl, no faces / symbols
      var gr = th.r;
      var halo = ctx.createRadialGradient(0, 0, gr * 0.3, 0, 0, gr * 1.35);
      halo.addColorStop(0, "rgba(214, 160, 86, 0.28)"); halo.addColorStop(1, "rgba(214, 160, 86, 0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, gr * 1.35, 0, 6.29); ctx.fill();
      for (var gi = 0; gi < 9; gi++) {
        var gy = -gr * 0.95 + gi * (gr * 0.24);
        var gw = (gr * 1.02 - gi * gr * 0.095) * (fl ? 1.1 : 1) * (1 - (th.crack || 0) * 0.06);
        var gox = Math.sin(G.t * 8 + gi * 0.9 + th.ph) * (5 + gi * 0.4);
        ctx.fillStyle = fl ? "#ffffff" : (gi % 2 ? "rgba(236, 192, 120, 0.92)" : "rgba(184, 128, 66, 0.9)");
        ctx.beginPath(); ctx.ellipse(gox, gy, gw, gr * 0.15, 0, 0, 6.29); ctx.fill();
      }
      ctx.strokeStyle = "rgba(255, 232, 175, 0.75)"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, -4, gr * 0.82, G.t * 4, G.t * 4 + 4.4); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -4, gr * 0.5, -G.t * 5, -G.t * 5 + 3.6); ctx.stroke();
      // orbiting sand grains
      for (var sg2 = 0; sg2 < 10; sg2++) {
        var sa = sg2 * 0.628 + G.t * 3.2 + th.ph;
        ctx.fillStyle = "rgba(255, 224, 160, 0.8)";
        ctx.beginPath(); ctx.arc(Math.cos(sa) * gr * 1.12, Math.sin(sa) * gr * 0.7, 2.2, 0, 6.29); ctx.fill();
      }
      // crack lines appear as it breaks apart
      var dmg = 1 - th.hp / th.maxHp;
      if (dmg > 0) {
        ctx.strokeStyle = "rgba(190, 248, 255, " + (0.55 + (th.crack || 0) * 0.45) + ")"; ctx.lineWidth = 2;
        for (var ck = 0; ck < Math.round(dmg * 6) + 1; ck++) {
          var ca = ck * 1.05 + th.ph;
          ctx.beginPath(); ctx.moveTo(Math.cos(ca) * gr * 0.2, Math.sin(ca) * gr * 0.2);
          ctx.lineTo(Math.cos(ca + 0.2) * gr * 0.6, Math.sin(ca + 0.2) * gr * 0.55);
          ctx.lineTo(Math.cos(ca - 0.1) * gr * 0.95, Math.sin(ca - 0.1) * gr * 0.9); ctx.stroke();
        }
      }
      // crisp radial HP ring
      ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.38)";
      ctx.beginPath(); ctx.arc(0, 0, gr + 9, 0, 6.29); ctx.stroke();
      ctx.strokeStyle = th.hp <= 1 ? "#ffd27a" : "#8ff4ff";
      ctx.beginPath(); ctx.arc(0, 0, gr + 9, -Math.PI / 2, -Math.PI / 2 + 6.2832 * (th.hp / th.maxHp)); ctx.stroke();
      if (th.crack > 0) {
        ctx.strokeStyle = "rgba(210, 250, 255, " + th.crack + ")"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, gr + 9 + (1 - th.crack) * 16, 0, 6.29); ctx.stroke();
      }
    } else if (th.kind === "locust") {
      // Fluttering locust swarm (tiny dark wing-flecks, no faces/creatures mocked)
      for (var k = 0; k < 11; k++) {
        var ang = k * 0.62 + G.t * 3 + th.ph;
        var rad = 6 + (k % 4) * 5.5;
        var lx = Math.cos(ang) * rad, ly = Math.sin(ang * 1.3) * rad * 0.7;
        ctx.fillStyle = fl ? "#ffffff" : (k % 2 ? "#c4d66b" : "#899e44");
        ctx.beginPath(); ctx.ellipse(lx, ly, 4.5, 2.2, Math.sin(G.t * 16 + k) * 0.6, 0, 6.29); ctx.fill();
      }
    } else {
      // Ember gust (windblown glowing desert sparks)
      var eg = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
      eg.addColorStop(0, fl ? "rgba(255,255,255,0.95)" : "rgba(255, 185, 75, 0.92)");
      eg.addColorStop(0.5, "rgba(255, 92, 36, 0.55)");
      eg.addColorStop(1, "rgba(255, 92, 36, 0)");
      ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.29); ctx.fill();
      for (var e = 0; e < 7; e++) {
        var ea = e * 0.9 + G.t * 6 + th.ph;
        ctx.fillStyle = "#fff1b0";
        ctx.beginPath(); ctx.arc(Math.cos(ea) * 12, Math.sin(ea) * 10 - 2, 2.5, 0, 6.29); ctx.fill();
      }
    }
    // Small HP pips for 2-HP threats
    if (th.maxHp > 1) {
      for (var h = 0; h < th.maxHp; h++) {
        ctx.fillStyle = h < th.hp ? "#ffe48a" : "rgba(0,0,0,0.45)";
        ctx.fillRect(-10 + h * 11, -30, 9, 4);
      }
    }
    ctx.restore();
  }

  function render() {
    ctx.save();
    if (G.shake > 0) { var amp = Math.min(4, G.shake); ctx.translate((Math.random() - 0.5) * amp * 2, (Math.random() - 0.5) * amp); }
    drawSky();
    drawFortress();

    // Water arcs
    G.arcs.forEach(function (a) {
      var u = a.life / a.max;
      ctx.save();
      ctx.strokeStyle = "rgba(110, 242, 255, " + u + ")";
      ctx.lineWidth = 6 * u + 2; ctx.lineCap = "round";
      ctx.shadowColor = "#58e8ff"; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy);
      ctx.quadraticCurveTo((a.sx + a.tx) * 0.5, Math.min(a.sy, a.ty) - 40, a.tx, a.ty);
      ctx.stroke();
      // impact splash ring
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(a.tx, a.ty, (1 - u) * 34 + 6, 0, 6.29); ctx.stroke();
      ctx.restore();
    });

    // Golden windbreak pulses
    G.pulses.forEach(function (p) {
      var u = p.life / p.max;
      ctx.save();
      var pg = ctx.createLinearGradient(0, p.y - 24, 0, p.y + 32);
      pg.addColorStop(0, "rgba(255, 224, 120, 0)");
      pg.addColorStop(0.5, "rgba(255, 224, 120, " + (0.85 * u) + ")");
      pg.addColorStop(1, "rgba(255, 224, 120, 0)");
      ctx.fillStyle = pg; ctx.fillRect(0, p.y - 24, W, 56);
      ctx.strokeStyle = "rgba(255, 246, 200, " + u + ")"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, p.y); ctx.lineTo(W, p.y); ctx.stroke();
      ctx.restore();
    });

    // Sweeping golden shockwave ring from the windbreak
    if (G.shock) {
      var su = 1 - G.shock.life / G.shock.max;
      ctx.save();
      var sr = 20 + su * Math.max(W, H) * 0.95;
      ctx.strokeStyle = "rgba(255, 232, 150, " + (0.95 * (1 - su)) + ")"; ctx.lineWidth = 10 * (1 - su) + 2;
      ctx.shadowColor = "#ffd86a"; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(G.shock.x, G.shock.y, sr, Math.PI, 0); ctx.stroke();
      ctx.strokeStyle = "rgba(255, 248, 215, " + (0.55 * (1 - su)) + ")"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(G.shock.x, G.shock.y, sr * 0.82, Math.PI, 0); ctx.stroke();
      ctx.restore();
    }

    // Hit rings
    G.rings.forEach(function (r) {
      var ru = 1 - r.life / r.max;
      ctx.strokeStyle = r.col; ctx.globalAlpha = 1 - ru; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r0 + ru * 34, 0, 6.29); ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Threats
    G.threats.forEach(drawThreat);

    // Turquoise splash droplets
    G.drops.forEach(function (d) {
      ctx.globalAlpha = Math.max(0, d.life / d.max);
      ctx.fillStyle = "#9af6ff";
      ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r * 0.8, d.r * 1.25, Math.atan2(d.vy, d.vx) + Math.PI / 2, 0, 6.29); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath(); ctx.arc(d.x - d.r * 0.25, d.y - d.r * 0.3, d.r * 0.35, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Particles
    G.parts.forEach(function (p) {
      ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
    });
    // Floating hit popups (+Combo / Blocked)
    G.floats.forEach(function (f) {
      var fu = f.life / f.max;
      ctx.save();
      ctx.globalAlpha = Math.min(1, fu * 1.6);
      ctx.font = "900 " + (f.big ? 19 : 15) + "px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 4; ctx.strokeStyle = "rgba(4, 9, 27, 0.75)";
      var fx = Math.max(50, Math.min(W - 50, f.x));
      ctx.strokeText(f.txt, fx, f.y);
      ctx.fillStyle = f.col; ctx.fillText(f.txt, fx, f.y);
      ctx.restore();
    });
    ctx.restore();
  }

  /* ---------- input ---------- */
  cv.addEventListener("pointerdown", function (e) {
    if (G.phase !== "wave") return;
    var r = cv.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    var best = null, bd = Infinity;
    G.threats.forEach(function (th) {
      var d = Math.hypot(th.x - x, th.y - y);
      var reach = th.r + 26;
      if (d < reach && d < bd) { bd = d; best = th; }
    });
    if (best) hitThreat(best);
  });
  $("bWater").onclick = fireAutoWater;
  $("bShield").onclick = triggerShield;

  /* ---------- menus & loop ---------- */
  function renderStart() {
    var tk = F.tickets();
    $("sKick").textContent = t("hub");
    $("sTitle").textContent = t("dTitle");
    $("sIntro").textContent = t("dIntro");
    $("sTk").textContent = "🎟 " + t("tickets") + " " + tk;
    $("sGo").textContent = t("dStart") + " · " + t("ticketUse");
    $("sGo").hidden = tk < 1;
    $("sNoTk").textContent = t("noTicket"); $("sNoTk").hidden = tk >= 1;
    $("sQuiz").textContent = t("toQuiz"); $("sQuiz").hidden = tk >= 1;
    $("sKh").textContent = "🔒 " + t("dKhandaq"); $("sKhB").textContent = t("dKBody");
  }
  $("sGo").onclick = function () {
    if (!F.spend()) { renderStart(); return; }
    $("ovStart").hidden = true;
    G.hp = MAX_HP; G.combo = 0; G.bestCombo = 0; G.cleared = 0; G.shield = 0;
    startWave(1);
  };
  $("sQuiz").onclick = function () { F.exit("games-quiz"); };
  $("sKh").onclick = function () { $("sKhB").hidden = !$("sKhB").hidden; };
  $("bExit").textContent = "‹ " + t("exit"); $("bExit").onclick = function () { F.exit(); };
  function sfxBtn() { $("bSfx").textContent = (F.sfxOn() ? "🔊 " : "🔇 ") + t("sfx"); }
  $("bSfx").onclick = function () { F.setSfx(!F.sfxOn()); sfxBtn(); F.sfx("tap"); }; sfxBtn();
  $("ttl").textContent = t("dTitle");
  $("bWaterT").textContent = t("dWaterBtn");
  $("bShieldT").textContent = t("dShieldBtn");
  syncHUD();
  renderStart();

  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden && $("ovEnd").hidden && $("ovStart").hidden && !document.querySelector(".fsg-quiz")) update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.__DG = { G: G, update: update, spawnThreat: spawnThreat, hitThreat: hitThreat, fireAutoWater: fireAutoWater, triggerShield: triggerShield, startWave: startWave, finish: finish };
})();

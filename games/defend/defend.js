/* 성지키기 · Protect the Masjid — gentle quiz-driven defense.
   Threats are only weather and insects (sandstorms, locust swarms): no people, no faces, no symbols, nothing hurt.
   Correct answers give wall reinforcements. Running out of calm shows "let's take a short rest" (never "game over"). */
(function () {
  "use strict";
  var F = window.FSG, t = F.t, $ = function (id) { return document.getElementById(id); };
  var W = 180, H = 320, cv = $("cv"), ctx = cv.getContext("2d"); ctx.imageSmoothingEnabled = false;
  var IMG = {}, NAMES = ["bg", "masjid_7", "def_wall", "def_windbreak", "def_sandstorm", "def_locust", "def_repair", "decor_palm_a", "decor_lantern"];
  function load() { return Promise.all(NAMES.map(function (n) { return new Promise(function (res) { var i = new Image(); i.onload = function () { IMG[n] = i; res(); }; i.onerror = function () { res(); }; i.src = "../masjid/assets/" + n + ".png"; }); })); }
  var LANE = [34, 90, 146], WALL_Y = 150, MAS_Y = 196, WAVES = 5, MAXLV = 4;
  var G = { phase: "start", wave: 1, calm: 5, walls: [1, 1, 1], snap: null, threats: [], parts: [], spawnLeft: 0, spawnT: 0, reinf: 0, qLeft: 0, t: 0, shake: 0 };
  function wcfg(w) { return { n: 4 + w * 2, gap: Math.max(0.9, 2.1 - w * 0.22), spd: 12 + w * 3 }; }

  /* ---------- flow ---------- */
  function hint(s) { $("hint").textContent = s || ""; $("hint").hidden = !s; }
  function goBtn(s, fn) { var b = $("go"); if (!s) { b.hidden = true; return; } b.textContent = s; b.hidden = false; b.onclick = function () { b.hidden = true; fn(); }; }
  function prep() {
    G.phase = "prep"; G.threats = []; G.qLeft = 2; hint(t("dPrep")); goBtn(null); askNext();
  }
  function askNext() {
    if (G.qLeft <= 0) { G.snap = { walls: G.walls.slice() }; G.phase = "ready"; hint(t("dWave") + " " + G.wave + " / " + WAVES); goBtn(t("dStart"), startWave); return; }
    G.qLeft--;
    setTimeout(function () { F.ask({ title: t("dWave") + " " + G.wave + " · " + t("dPrep"), bonus: t("dShield") }, function (ok) {
      if (ok) { G.reinf++; G.phase = "place"; hint(t("dChoose")); } else askNext(); }); }, 250);
  }
  function place(lane) {
    if (G.phase !== "place" || G.reinf <= 0) return;
    if (G.walls[lane] >= MAXLV) { F.sfx("soft"); return; }
    G.walls[lane]++; G.reinf--; F.sfx("bump"); burst(LANE[lane], WALL_Y - 6, 10, "#ffe08a");
    if (G.reinf <= 0) { G.phase = "prep"; askNext(); }
  }
  function startWave() { var c = wcfg(G.wave); G.phase = "wave"; G.spawnLeft = c.n; G.spawnT = 0.6; G.calm = 5; hint(t("dTap")); setTimeout(function () { if (G.phase === "wave") hint(""); }, 3200); }
  var order = 0;
  function spawn() { var c = wcfg(G.wave), kind = (order % 3 === 2) ? "locust" : "storm", lane = (order * 7 + G.wave) % 3; order++;
    G.threats.push({ kind: kind, lane: lane, x: LANE[lane] + (Math.random() - 0.5) * 6, y: -24, hp: kind === "storm" ? 2 : 1, spd: c.spd * (kind === "locust" ? 1.35 : 1), wob: Math.random() * 6, hit: 0 }); }
  function waveDone() {
    G.phase = "between"; hint(""); F.sfx("clear");
    if (G.wave >= WAVES) { F.upd(function (g) { g.defend.wins = (g.defend.wins || 0) + 1; g.defend.best = WAVES; }); end(true); return; }
    F.upd(function (g) { g.defend.best = Math.max(g.defend.best || 0, G.wave); });
    G.wave++; hint(t("dWaveDone")); goBtn(t("dNextWave"), prep);
  }
  function end(win) { G.phase = "end"; hint(""); goBtn(null);
    $("eT").textContent = win ? t("win") : t("rest"); $("eB").textContent = win ? t("dWinBody") : t("dRestBody") + " " + t("nothingLost");
    $("eGo").textContent = win ? t("back") : t("retry"); $("eExit").textContent = win ? t("hub") : t("back"); $("ovEnd").hidden = false;
    $("eGo").onclick = function () { $("ovEnd").hidden = true; if (win) F.exit(); else { G.walls = G.snap.walls.slice(); G.threats = []; G.phase = "ready"; hint(t("dWave") + " " + G.wave + " / " + WAVES); goBtn(t("dStart"), startWave); } };
    $("eExit").onclick = function () { F.exit(); }; }

  /* ---------- update ---------- */
  function update(dt) {
    G.t += dt; if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 10);
    if (G.phase === "wave") {
      G.spawnT -= dt; if (G.spawnLeft > 0 && G.spawnT <= 0) { spawn(); G.spawnLeft--; G.spawnT = wcfg(G.wave).gap; }
      G.threats.forEach(function (th) {
        th.y += th.spd * dt; th.wob += dt * 3; if (th.hit > 0) th.hit -= dt;
        if (!th.passed && th.y >= WALL_Y - 12) {
          if (G.walls[th.lane] > 0) { G.walls[th.lane]--; th.dead = true; G.shake = 2; F.sfx("bump"); burst(th.x, WALL_Y - 10, 12, th.kind === "storm" ? "#e8cf98" : "#9fbf6a"); }
          else th.passed = true;
        }
        if (th.passed && th.y >= MAS_Y - 30) { th.dead = true; G.calm--; G.shake = 3; F.sfx("soft"); burst(th.x, MAS_Y - 30, 10, "#e8cf98"); }
      });
      G.threats = G.threats.filter(function (th) { return !th.dead; });
      if (G.calm <= 0) { end(false); return; }
      if (G.spawnLeft <= 0 && !G.threats.length) waveDone();
    }
    G.parts = G.parts.filter(function (p) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 20 * dt; return p.life > 0; });
  }
  function burst(x, y, n, c) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, s = 10 + Math.random() * 30; G.parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 10, life: 0.5 + Math.random() * 0.5, c: c }); } }

  /* ---------- render ---------- */
  function img(n, x, y, sc, a) { var i = IMG[n]; if (!i) return; var w = Math.round(i.width * (sc || 1)), h = Math.round(i.height * (sc || 1)); ctx.globalAlpha = a == null ? 1 : a; ctx.drawImage(i, Math.round(x - w / 2), Math.round(y - h), w, h); ctx.globalAlpha = 1; }
  function render() {
    ctx.save(); if (G.shake) ctx.translate(Math.round((Math.random() - 0.5) * G.shake), 0);
    if (IMG.bg) ctx.drawImage(IMG.bg, 0, 0); else { ctx.fillStyle = "#e6c58a"; ctx.fillRect(0, 0, W, H); }
    img("decor_palm_a", 14, 300); img("decor_palm_a", 168, 296); img("decor_lantern", 40, 304, 0.8); img("decor_lantern", 140, 304, 0.8);
    img("masjid_7", 90, 312, 0.95);
    /* walls */
    for (var l = 0; l < 3; l++) { var lv = G.walls[l], x = LANE[l];
      if (G.phase === "place") { ctx.fillStyle = "rgba(255,224,138," + (0.25 + 0.2 * Math.sin(G.t * 6)) + ")"; ctx.fillRect(x - 24, WALL_Y - 36, 48, 42); }
      if (lv > 0) { img("def_wall", x, WALL_Y + 4, 1, 1); if (lv >= 3) img("def_windbreak", x, WALL_Y - 16, 0.8); }
      else { ctx.fillStyle = "rgba(90,60,30,.35)"; ctx.fillRect(x - 18, WALL_Y - 4, 36, 6); }
      for (var k = 0; k < MAXLV; k++) { ctx.fillStyle = k < lv ? "#ffd66b" : "rgba(0,0,0,.35)"; ctx.fillRect(x - 13 + k * 7, WALL_Y + 8, 5, 4); } }
    /* threats (weather + insects only) */
    G.threats.forEach(function (th) { var sc = th.kind === "storm" ? 0.62 : 0.55, a = th.hit > 0 ? 0.55 : 0.95;
      img(th.kind === "storm" ? "def_sandstorm" : "def_locust", th.x + Math.sin(th.wob) * 3, th.y + 14, sc * (th.hp === 1 && th.kind === "storm" ? 0.8 : 1), a); });
    G.parts.forEach(function (p) { ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); });
    ctx.restore();
    /* HUD */
    ctx.fillStyle = "rgba(6,30,24,.72)"; ctx.fillRect(0, 0, W, 18);
    ctx.font = "bold 9px system-ui, sans-serif"; ctx.fillStyle = "#ffe08a"; ctx.textAlign = "left"; ctx.fillText("W " + G.wave + "/" + WAVES, 5, 12);
    for (var c = 0; c < 5; c++) { ctx.fillStyle = c < G.calm ? "#7fd1a8" : "rgba(255,255,255,.2)"; ctx.fillRect(W - 66 + c * 12, 5, 10, 8); }
    if (G.reinf > 0) { ctx.fillStyle = "#ffe08a"; ctx.textAlign = "center"; ctx.fillText("+" + G.reinf, W / 2, 12); }
  }
  var last = performance.now();
  function loop(now) { var dt = Math.min(0.05, (now - last) / 1000); last = now; if (!document.hidden && $("ovEnd").hidden && !document.querySelector(".fsg-quiz")) update(dt); render(); requestAnimationFrame(loop); }

  /* ---------- input ---------- */
  cv.addEventListener("pointerdown", function (e) {
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    if (G.phase === "place") { var best = -1, bd = 1e9; for (var l = 0; l < 3; l++) { var d = Math.abs(LANE[l] - x); if (d < bd) { bd = d; best = l; } } if (y > WALL_Y - 70 && y < WALL_Y + 40) place(best); return; }
    if (G.phase !== "wave") return;
    var hit = null, hd = 1e9; G.threats.forEach(function (th) { var d = Math.hypot(th.x - x, th.y - y); if (d < 26 && d < hd) { hd = d; hit = th; } });
    if (hit) { hit.hp--; hit.hit = 0.15; hit.spd *= 0.8; F.sfx("tap"); burst(hit.x, hit.y, 6, hit.kind === "storm" ? "#f1dcae" : "#b5d38a"); if (hit.hp <= 0) { hit.dead = true; burst(hit.x, hit.y, 14, "#fff3c4"); G.threats = G.threats.filter(function (q) { return !q.dead; }); } }
  });
  function fit() { var r = $("wrap").getBoundingClientRect(), s = Math.min(r.width / W, (innerHeight - $("bar").offsetHeight - 8) / H); cv.style.width = Math.floor(W * s) + "px"; cv.style.height = Math.floor(H * s) + "px"; }
  addEventListener("resize", fit);

  /* ---------- menus ---------- */
  function renderStart() { var tk = F.tickets();
    $("sKick").textContent = t("hub"); $("sTitle").textContent = t("dTitle"); $("sIntro").textContent = t("dIntro"); $("sTk").textContent = "🎟 " + t("tickets") + " " + tk;
    $("sGo").textContent = t("dStart") + " · " + t("ticketUse"); $("sGo").hidden = tk < 1; $("sNoTk").textContent = t("noTicket"); $("sNoTk").hidden = tk >= 1;
    $("sQuiz").textContent = t("toQuiz"); $("sQuiz").hidden = tk >= 1; $("sKh").textContent = "🔒 " + t("dKhandaq"); $("sKhB").textContent = t("dKBody"); }
  $("sGo").onclick = function () { if (!F.spend()) { renderStart(); return; } $("ovStart").hidden = true; G.wave = 1; G.walls = [1, 1, 1]; G.calm = 5; prep(); };
  $("sQuiz").onclick = function () { F.exit("games-quiz"); };
  $("sKh").onclick = function () { $("sKhB").hidden = !$("sKhB").hidden; };
  $("bExit").textContent = "‹ " + t("exit"); $("bExit").onclick = function () { F.exit(); };
  function sfxBtn() { $("bSfx").textContent = (F.sfxOn() ? "🔊 " : "🔇 ") + t("sfx"); }
  $("bSfx").onclick = function () { F.setSfx(!F.sfxOn()); sfxBtn(); F.sfx("tap"); }; sfxBtn();
  $("ttl").textContent = t("dTitle");
  renderStart(); fit(); load().then(function () { requestAnimationFrame(loop); });
  window.__DG = { G: G, place: place, startWave: startWave, update: update, LANE: LANE };
})();

/* 지크르 100걸음 (100 Steps of Dhikr) — v7 viral 9:16 voice + tap challenge.
   Rules: faceless white stickman only, no prophets/companions, no Kaaba, no Arabic baked into images
   (live DOM Arabic font only), no music (optional SFX off by default), no "rest state", no randomness/payments. */
(function () {
  "use strict";
  var F = window.FSG, t = F.t, $ = function (id) { return document.getElementById(id); };
  var cv = $("cv"), ctx = cv.getContext("2d");
  var GOAL = 100;
  var THEMES = ["ice", "lava", "rope"];
  var saved = (F.games().dhikr) || {};
  var state = {
    theme: THEMES.indexOf(saved.theme) >= 0 ? saved.theme : "ice",
    phrase: typeof saved.phrase === "number" && saved.phrase >= 0 && saved.phrase < 4 ? saved.phrase : 0,
    step: 0,
    camZ: 0,
    hopT: 1, // 0..1 during hop
    hopFrom: 0,
    hopTo: 0,
    squash: 0,
    t0: null,
    elapsed: 0,
    done: false,
    time: 0
  };
  var parts = [], rings = [], butterflies = [], snow = [];
  for (var i = 0; i < 42; i++) snow.push({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() * 1.8, vx: (Math.random() - 0.5) * 0.04, vy: 0.04 + Math.random() * 0.08, ph: Math.random() * 6.28 });
  var extraButterflies = [];
  for (var eb = 0; eb < 10; eb++) extraButterflies.push({ x: Math.random(), y: 0.3 + Math.random() * 0.5, ph: Math.random() * 6.28, spd: 0.025 + Math.random() * 0.05, col: eb % 3 === 0 ? "#ffffff" : eb % 2 ? "#ffd36b" : "#ffb3d1" });
  for (var b = 0; b < 10; b++) butterflies.push({ x: Math.random(), y: 0.25 + Math.random() * 0.45, ph: Math.random() * 6.28, spd: 0.03 + Math.random() * 0.05, col: b % 2 ? "#ffe57f" : "#ff9ec4" });

  /* ---------- color & math helpers ---------- */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function smooth(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  function mixHex(h1, h2, u) {
    u = clamp(u, 0, 1);
    var a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
    var r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, u));
    var g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, u));
    var bl = Math.round(lerp(a & 255, b & 255, u));
    return "rgb(" + r + "," + g + "," + bl + ")";
  }
  function fmtTime(sec) {
    var s = Math.max(0, Math.round(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  /* ---------- resize ---------- */
  var W = 390, H = 844, DPR = 1;
  function fit() {
    var r = $("app").getBoundingClientRect();
    W = Math.max(320, Math.floor(r.width)); H = Math.max(500, Math.floor(r.height));
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.floor(W * DPR); cv.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  addEventListener("resize", fit); fit();

  /* ---------- UI setup ---------- */
  function phrases() { return t("dkPhrases"); }
  function curPhrase() { return phrases()[state.phrase] || phrases()[0]; }
  /* Reels-clean HUD: selectors are visible at step 0; collapse automatically once the run starts (step >= 1). */
  var hudOpen = true;
  function syncSelHud() {
    var show = state.step === 0 || hudOpen;
    $("selBox").hidden = !show;
    $("bSetup").hidden = state.step === 0;
    $("bSetup").textContent = "🎚 " + t("dkSetup");
    $("bSetup").setAttribute("aria-expanded", String(show));
  }
  function renderUI() {
    syncSelHud();
    $("bExit").textContent = "‹ " + t("exit");
    $("bSfx").textContent = (F.sfxOn() ? "🔊 " : "🔇 ") + t("sfx");
    $("hookTxt").textContent = t("dkHook");
    var p = curPhrase();
    $("arTxt").textContent = p.ar;
    $("trTxt").textContent = p.tr;
    $("mnTxt").textContent = p.mean;
    $("tapBtn").textContent = p.btn;
    var pct = clamp(state.step, 0, GOAL);
    $("pFill").style.width = pct + "%";
    $("cntTxt").textContent = state.step + " / " + GOAL;

    var ts = t("dkThemesShort");
    $("themePills").innerHTML = THEMES.map(function (id, idx) {
      return '<button class="pill" type="button" data-th="' + id + '" aria-pressed="' + (state.theme === id) + '">' + F.esc(ts[idx]) + "</button>";
    }).join("");
    $("themePills").querySelectorAll("button").forEach(function (btn) {
      btn.onclick = function () { setTheme(btn.getAttribute("data-th")); };
    });

    $("phrasePills").innerHTML = phrases().map(function (ph, idx) {
      return '<button class="pill" type="button" data-ph="' + idx + '" aria-pressed="' + (state.phrase === idx) + '">' + F.esc(ph.tr.split(" (")[0]) + "</button>";
    }).join("");
    $("phrasePills").querySelectorAll("button").forEach(function (btn) {
      btn.onclick = function () { setPhrase(+btn.getAttribute("data-ph")); };
    });
    syncMicUI();
  }

  function setTheme(id) {
    if (THEMES.indexOf(id) < 0) return;
    state.theme = id;
    F.upd(function (g) { g.dhikr = g.dhikr || {}; g.dhikr.theme = id; });
    renderUI();
  }
  function setPhrase(idx) {
    state.phrase = clamp(idx, 0, 3);
    F.upd(function (g) { g.dhikr = g.dhikr || {}; g.dhikr.phrase = state.phrase; });
    renderUI();
  }
  function resetRun() {
    hudOpen = true;
    state.step = 0; state.camZ = 0; state.hopT = 1; state.hopFrom = 0; state.hopTo = 0;
    state.squash = 0; state.t0 = null; state.elapsed = 0; state.done = false;
    parts = []; rings = [];
    $("ovDone").hidden = true;
    renderUI();
  }

  /* ---------- stepping forward ---------- */
  function stepForward(source) {
    if (state.done) return;
    if (!state.t0) state.t0 = performance.now();
    state.hopFrom = state.step;
    state.step = Math.min(GOAL, state.step + 1);
    state.hopTo = state.step;
    state.hopT = 0;
    state.elapsed = (performance.now() - state.t0) / 1000;

    var btn = $("tapBtn"); btn.classList.add("pop"); setTimeout(function () { btn.classList.remove("pop"); }, 90);
    F.sfx(state.step === GOAL ? "clear" : "step");

    // burst particles at landing spot
    var u = state.step / GOAL;
    var pCol = state.theme === "ice" ? (u < 0.5 ? "#8be9ff" : "#ffe680") :
               state.theme === "lava" ? (u < 0.5 ? "#ff944d" : "#70f0e8") :
               (u < 0.5 ? "#e8f2ff" : "#ffd875");
    rings.push({ z: state.step, r: 0, life: 1, col: pCol });
    for (var i = 0; i < (state.step % 10 === 0 ? 18 : 8); i++) {
      var a = Math.random() * 6.28, spd = 30 + Math.random() * 75;
      parts.push({ x: W * 0.5 + (Math.random() - 0.5) * 24, y: H * 0.67, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 45, life: 0.7 + Math.random() * 0.5, max: 1.2, sz: 2 + Math.random() * 3, col: i % 3 === 0 ? "#ffffff" : pCol });
    }
    $("pFill").style.width = state.step + "%";
    $("cntTxt").textContent = state.step + " / " + GOAL;
    if (state.step === 1) hudOpen = false;
    syncSelHud();

    if (state.step >= GOAL) {
      state.done = true;
      completeRun();
    }
  }

  function completeRun() {
    var sec = Math.max(1, Math.round(state.elapsed || 1));
    var totalDone = 1;
    F.upd(function (g) {
      g.dhikr = g.dhikr || { done: 0, bestSec: null };
      g.dhikr.done = (g.dhikr.done || 0) + 1;
      if (!g.dhikr.bestSec || sec < g.dhikr.bestSec) g.dhikr.bestSec = sec;
      totalDone = g.dhikr.done;
    });
    // celebration burst
    for (var i = 0; i < 48; i++) {
      var a = Math.random() * 6.28, spd = 60 + Math.random() * 140;
      parts.push({ x: W * 0.5, y: H * 0.45, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 60, life: 1.4 + Math.random() * 0.8, max: 2.2, sz: 3 + Math.random() * 4, col: ["#ffe680", "#ffffff", "#7ef2c8", "#ff9ec4"][i % 4] });
    }
    setTimeout(function () {
      var p = curPhrase(), thName = t("dkThemes")[THEMES.indexOf(state.theme)];
      $("dKick").textContent = t("dkTitle");
      $("dTitle").textContent = t("dkDoneTitle");
      $("dSub").textContent = t("dkDoneSub");
      $("dAr").textContent = p.ar;
      $("dTr").textContent = p.tr + " · " + p.mean;
      $("dTimeL").textContent = t("dkTime");
      $("dTimeV").textContent = fmtTime(sec);
      $("dTotL").textContent = t("dkTotal");
      $("dTotV").textContent = totalDone + " " + t("dkTimesUnit");
      $("dThemePill").textContent = thName;
      $("bCopy").textContent = t("dkCopy");
      $("bSave").textContent = t("dkSavePng");
      $("bAgain").textContent = t("retry");
      $("bOther").textContent = t("dkOtherTheme");
      $("bDoneExit").textContent = t("back");
      $("ovDone").hidden = false;
    }, 520);
  }

  var BRAND_NAME = "첫걸음 이슬람 · First Steps", BRAND_URL = "jaehan9192.github.io/first-steps-islam", lastPng = null;
  /* ---------- share text + PNG card (NO Arabic baked into raster PNG) ---------- */
  function shareText() {
    var p = curPhrase(), thName = t("dkThemes")[THEMES.indexOf(state.theme)];
    return t("dkShareTpl").replace("{phrase}", p.tr).replace("{time}", fmtTime(state.elapsed)).replace("{theme}", thName);
  }
  $("bCopy").onclick = function () {
    var txt = shareText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(function () {});
    }
    $("bCopy").textContent = t("dkCopied");
    setTimeout(function () { $("bCopy").textContent = t("dkCopy"); }, 1600);
  };
  $("bSave").onclick = function () {
    var c = document.createElement("canvas"); c.width = 720; c.height = 1280;
    var x = c.getContext("2d");
    // paradise gradient card (no Arabic text inside image)
    var g = x.createLinearGradient(0, 0, 0, 1280);
    g.addColorStop(0, "#1d6fa3"); g.addColorStop(0.5, "#67c7e8"); g.addColorStop(0.75, "#ffe9a8"); g.addColorStop(1, "#2f8f5b");
    x.fillStyle = g; x.fillRect(0, 0, 720, 1280);
    // draw current canvas scene into card center
    x.drawImage(cv, 0, 0, cv.width, cv.height, 0, 0, 720, 1280);
    // subtle bottom plate
    x.fillStyle = "rgba(7, 22, 34, 0.78)";
    x.fillRect(48, 860, 624, 372);
    x.strokeStyle = "#f0c85a"; x.lineWidth = 3; x.strokeRect(48, 860, 624, 372);
    x.fillStyle = "#ffe680"; x.font = "900 62px system-ui, sans-serif"; x.textAlign = "center";
    x.fillText("100 / 100", 360, 945);
    x.fillStyle = "#ffffff"; x.font = "800 32px system-ui, sans-serif";
    var trSafe = curPhrase().tr.replace(/[\u0600-\u06FF]/g, "").trim() || "Dhikr 100 Steps";
    x.fillText(trSafe, 360, 1005);
    x.fillStyle = "#d9f5e8"; x.font = "700 24px system-ui, sans-serif";
    x.fillText(fmtTime(state.elapsed) + "  ·  First Steps", 360, 1065);
    x.fillStyle = "#f5dc88"; x.font = "700 22px system-ui, sans-serif";
    x.fillText("100 Steps of Dhikr", 360, 1122);
    // subtle branded footer (no Arabic text baked into the PNG)
    x.strokeStyle = "rgba(245, 220, 136, 0.35)"; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(150, 1150); x.lineTo(570, 1150); x.stroke();
    x.fillStyle = "rgba(255,255,255,0.88)"; x.font = "800 21px system-ui, sans-serif";
    x.fillText(BRAND_NAME, 360, 1180);
    x.fillStyle = "rgba(217,245,232,0.78)"; x.font = "700 18px system-ui, sans-serif";
    x.fillText(BRAND_URL, 360, 1208);
    lastPng = { brand: BRAND_NAME, url: BRAND_URL };
    var a = document.createElement("a"); a.download = "dhikr-100-steps.png"; a.href = c.toDataURL("image/png"); a.click();
  };
  $("bAgain").onclick = resetRun;
  $("bOther").onclick = function () {
    var next = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length];
    state.theme = next;
    F.upd(function (g) { g.dhikr = g.dhikr || {}; g.dhikr.theme = next; });
    resetRun();
  };
  $("bDoneExit").onclick = function () { F.exit(); };

  /* ---------- Mic Voice Mode (Web Audio RMS onset spike + 280ms cooldown) ---------- */
  var mic = { on: false, stream: null, ac: null, an: null, buf: null, sensIdx: 1, lastTrigger: 0, prevRms: 0, level: 0, calibrating: false, calStart: 0, calSamples: [], noise: 0, th: 0 };
  var SENS_TH = [0.095, 0.055, 0.028];
  var SENS_MULT = [3.2, 2.3, 1.7]; // low / normal / high sensitivity
  function syncMicUI() {
    $("bMic").textContent = (mic.on ? "🎤 " + t("dkMic") + " ON" : "🎤 " + t("dkMic"));
    $("bMic").setAttribute("aria-pressed", String(mic.on));
    $("bSens").hidden = !mic.on;
    $("mMeter").hidden = !mic.on;
    $("bSens").textContent = t("dkSens")[mic.sensIdx];
  }
  function stopMic() {
    mic.on = false; mic.level = 0; mic.calibrating = false;
    if (mic.stream) { mic.stream.getTracks().forEach(function (tr) { tr.stop(); }); mic.stream = null; }
    if (mic.ac) { try { mic.ac.close(); } catch (e) {} mic.ac = null; }
    mic.an = null;
    syncMicUI();
  }
  function startMic() {
    $("micNote").hidden = true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $("micNote").textContent = t("dkMicDenied"); $("micNote").hidden = false; syncMicUI(); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
      mic.stream = stream;
      var AC = window.AudioContext || window.webkitAudioContext;
      mic.ac = new AC();
      var src = mic.ac.createMediaStreamSource(stream);
      mic.an = mic.ac.createAnalyser(); mic.an.fftSize = 512;
      src.connect(mic.an);
      mic.buf = new Float32Array(mic.an.fftSize);
      mic.on = true; mic.prevRms = 0;
      // auto ambient-noise calibration (~500ms) before listening for dhikr onsets
      mic.calibrating = true; mic.calStart = performance.now(); mic.calSamples = []; mic.noise = 0;
      $("micNote").textContent = t("dkMicCal"); $("micNote").hidden = false;
      syncMicUI();
    }).catch(function () {
      mic.on = false;
      $("micNote").textContent = t("dkMicDenied"); $("micNote").hidden = false;
      syncMicUI();
    });
  }
  $("bMic").onclick = function () { if (mic.on) stopMic(); else startMic(); };
  $("bSens").onclick = function () { mic.sensIdx = (mic.sensIdx + 1) % 3; syncMicUI(); };
  function pollMic(now) {
    if (!mic.on || !mic.an || !mic.buf) return;
    mic.an.getFloatTimeDomainData(mic.buf);
    var sum = 0; for (var i = 0; i < mic.buf.length; i++) sum += mic.buf[i] * mic.buf[i];
    var rms = Math.sqrt(sum / mic.buf.length);
    mic.level = clamp(rms * 6, 0, 1);
    $("mBar").style.width = Math.round(mic.level * 100) + "%";
    if (mic.calibrating) {
      mic.calSamples.push(rms);
      if (now - mic.calStart >= 500) {
        var arr = mic.calSamples.slice().sort(function (a, b) { return a - b; });
        mic.noise = arr[Math.floor(arr.length * 0.8)] || 0; // robust noise floor (80th percentile)
        mic.calibrating = false;
        $("micNote").textContent = t("dkMicOn");
      }
      mic.prevRms = rms;
      return;
    }
    // threshold = ambient floor × sensitivity margin, never below a small absolute floor
    var th = Math.max(SENS_TH[mic.sensIdx] * 0.45, mic.noise * SENS_MULT[mic.sensIdx] + 0.004);
    mic.th = th;
    if (rms > th && rms > mic.prevRms * 1.25 && (now - mic.lastTrigger) > 280) {
      mic.lastTrigger = now;
      stepForward("mic");
    }
    mic.prevRms = mic.prevRms * 0.7 + rms * 0.3;
  }

  /* ---------- Tap / keyboard ---------- */
  var lastTapAt = 0;
  $("tapBtn").addEventListener("pointerdown", function (e) { e.preventDefault(); lastTapAt = performance.now(); stepForward("tap"); });
  $("tapBtn").addEventListener("click", function () { if (performance.now() - lastTapAt > 120) stepForward("tap"); });
  cv.addEventListener("pointerdown", function (e) { e.preventDefault(); stepForward("canvas"); });
  addEventListener("keydown", function (e) { if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); stepForward("key"); } });
  $("bExit").onclick = function () { stopMic(); F.exit(); };
  $("bSfx").onclick = function () { F.setSfx(!F.sfxOn()); renderUI(); F.sfx("step"); };
  $("bSetup").onclick = function () { hudOpen = !hudOpen; syncSelHud(); };

  /* ---------- 2.5D Perspective Rendering ---------- */
  function proj(wx, wy, dz) {
    var horizonY = H * 0.42;
    var focal = W * 0.85;
    var z = Math.max(0.35, dz + 2.1);
    var s = focal / z;
    return { x: W * 0.5 + wx * s, y: horizonY + (1.55 - wy) * s * 0.42, s: s };
  }

  function drawMosqueHorizon(cx, hy, sc, u) {
    if (sc < 4) return;
    ctx.save();
    ctx.translate(cx, hy);
    var glowR = sc * (1.2 + u * 0.8);
    var gr = ctx.createRadialGradient(0, -sc * 0.45, 2, 0, -sc * 0.45, glowR);
    gr.addColorStop(0, "rgba(255, 238, 165, " + (0.35 + u * 0.45) + ")");
    gr.addColorStop(1, "rgba(255, 238, 165, 0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, -sc * 0.45, glowR, 0, 6.29); ctx.fill();

    // Base sanctuary body (original geometric illustration, no Kaaba, no text)
    var bw = sc * 1.15, bh = sc * 0.52;
    ctx.fillStyle = mixHex("#3c4b68", "#fff5de", u);
    ctx.fillRect(-bw / 2, -bh, bw, bh);
    // Pointed arch doorway
    ctx.fillStyle = mixHex("#1c2840", "#c58f2b", u);
    ctx.beginPath(); ctx.moveTo(-sc * 0.14, 0); ctx.lineTo(-sc * 0.14, -sc * 0.24);
    ctx.quadraticCurveTo(0, -sc * 0.36, sc * 0.14, -sc * 0.24); ctx.lineTo(sc * 0.14, 0); ctx.closePath(); ctx.fill();
    // Side arches
    [-0.36, 0.36].forEach(function (ox) {
      ctx.beginPath(); ctx.arc(ox * sc, -sc * 0.14, sc * 0.08, Math.PI, 0); ctx.lineTo(ox * sc + sc * 0.08, 0); ctx.lineTo(ox * sc - sc * 0.08, 0); ctx.closePath(); ctx.fill();
    });
    // Golden central dome
    ctx.fillStyle = mixHex("#5a6c8e", "#f3c64f", u);
    ctx.beginPath(); ctx.arc(0, -bh, sc * 0.36, Math.PI, 0); ctx.closePath(); ctx.fill();
    // Dome finial
    ctx.strokeStyle = mixHex("#8ea4c8", "#fff0a8", u); ctx.lineWidth = Math.max(1.5, sc * 0.03);
    ctx.beginPath(); ctx.moveTo(0, -bh - sc * 0.36); ctx.lineTo(0, -bh - sc * 0.48); ctx.stroke();
    // Twin slender minarets
    [-0.68, 0.68].forEach(function (mx) {
      var mw = sc * 0.11, mh = sc * 0.96;
      ctx.fillStyle = mixHex("#344460", "#fbf0d4", u);
      ctx.fillRect(mx * sc - mw / 2, -mh, mw, mh);
      ctx.fillStyle = mixHex("#5a6c8e", "#f3c64f", u);
      ctx.beginPath(); ctx.arc(mx * sc, -mh, mw * 0.6, Math.PI, 0); ctx.fill();
    });
    ctx.restore();
  }

  function drawSunbeams(hy, k, now) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var ox = W * 0.5, oy = hy * 0.5;
    for (var i = 0; i < 9; i++) {
      var ang = Math.PI * 0.5 + (i - 4) * 0.2 + Math.sin(now * 0.0004 + i) * 0.03;
      var spread = 0.045 + (i % 2) * 0.02;
      var len = H * 1.1;
      var bg = ctx.createLinearGradient(ox, oy, ox + Math.cos(ang) * len, oy + Math.sin(ang) * len);
      bg.addColorStop(0, "rgba(255, 226, 140, " + (0.30 * k) + ")");
      bg.addColorStop(1, "rgba(255, 226, 140, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(ang - spread) * len, oy + Math.sin(ang - spread) * len);
      ctx.lineTo(ox + Math.cos(ang + spread) * len, oy + Math.sin(ang + spread) * len);
      ctx.closePath(); ctx.fill();
    }
    // warm golden wash over the lower world
    var wg = ctx.createLinearGradient(0, hy, 0, H);
    wg.addColorStop(0, "rgba(255, 214, 120, " + (0.16 * k) + ")");
    wg.addColorStop(1, "rgba(255, 190, 90, " + (0.05 * k) + ")");
    ctx.fillStyle = wg; ctx.fillRect(0, hy, W, H - hy);
    ctx.restore();
  }

  function drawSkyAndVista(u, now) {
    var hy = H * 0.42;
    var th = state.theme;
    var topC, midC, botC;
    if (th === "ice") {
      topC = mixHex("#060b20", "#2f8fe0", u);
      midC = mixHex("#10264a", "#8adfff", u);
      botC = mixHex("#183b64", "#fff0be", u);
    } else if (th === "lava") {
      topC = mixHex("#160508", "#238ad8", smooth((u - 0.25) / 0.75));
      midC = mixHex("#4d1314", "#7be0ff", smooth((u - 0.2) / 0.8));
      botC = mixHex("#a82c12", "#e8ffd6", smooth((u - 0.3) / 0.7));
    } else {
      topC = mixHex("#080e1d", "#f08a43", u);
      midC = mixHex("#1a253b", "#ffd27a", u);
      botC = mixHex("#2f3c54", "#fff5d1", u);
    }
    var sg = ctx.createLinearGradient(0, 0, 0, hy + 40);
    sg.addColorStop(0, topC); sg.addColorStop(0.62, midC); sg.addColorStop(1, botC);
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hy + 40);

    // Stars (fade out as world brightens)
    if (u < 0.75) {
      ctx.fillStyle = "rgba(255,255,255," + (0.85 * (1 - u / 0.75)) + ")";
      for (var s = 0; s < 48; s++) {
        var sx = ((s * 97 + 13) % 100) / 100 * W;
        var sy = ((s * 53 + 7) % 100) / 100 * (hy * 0.85);
        var tw = 0.7 + 0.5 * Math.sin(now * 0.003 + s);
        ctx.fillRect(sx, sy, tw * 2, tw * 2);
      }
    }

    // Theme 1: Aurora ribbons at early steps
    if (th === "ice" && u < 0.65) {
      ctx.save(); ctx.globalAlpha = (1 - u / 0.65) * 0.55;
      for (var a = 0; a < 2; a++) {
        var ag = ctx.createLinearGradient(0, hy * 0.15, W, hy * 0.6);
        ag.addColorStop(0, "rgba(40,255,190,0)"); ag.addColorStop(0.5, a ? "rgba(95,180,255,.7)" : "rgba(60,255,180,.75)"); ag.addColorStop(1, "rgba(40,255,190,0)");
        ctx.fillStyle = ag;
        ctx.beginPath(); ctx.moveTo(0, hy * 0.45);
        for (var x = 0; x <= W; x += 24) {
          var y = hy * (0.24 + a * 0.1) + Math.sin(x * 0.015 + now * 0.001 + a * 2) * 18;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, hy * 0.55); ctx.lineTo(0, hy * 0.55); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    // Rising sun as world brightens
    if (u > 0.25) {
      var su = smooth((u - 0.25) / 0.75);
      var sunY = lerp(hy + 20, hy * 0.52, su);
      var sunR = lerp(16, 38, su);
      var rg = ctx.createRadialGradient(W * 0.5, sunY, 4, W * 0.5, sunY, sunR * 3.2);
      rg.addColorStop(0, "rgba(255,248,200," + (0.9 * su) + ")");
      rg.addColorStop(0.4, "rgba(255,220,130," + (0.35 * su) + ")");
      rg.addColorStop(1, "rgba(255,220,130,0)");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(W * 0.5, sunY, sunR * 3.2, 0, 6.29); ctx.fill();
      ctx.fillStyle = "rgba(255,252,224," + su + ")"; ctx.beginPath(); ctx.arc(W * 0.5, sunY, sunR * 0.55, 0, 6.29); ctx.fill();
    }

    // Lower world ground / chasm fill
    var g1, g2;
    if (th === "ice") {
      g1 = mixHex("#0b1a34", "#3fa35b", u); g2 = mixHex("#071024", "#246e3c", u);
    } else if (th === "lava") {
      var lu = smooth((u - 0.42) / 0.58);
      g1 = mixHex("#8f1e0a", "#1ea8c9", lu); g2 = mixHex("#d94a14", "#1b7899", lu);
    } else {
      g1 = mixHex("#0c1322", "#3a8c4e", u); g2 = mixHex("#060a14", "#246134", u);
    }
    var gg = ctx.createLinearGradient(0, hy, 0, H);
    gg.addColorStop(0, g1); gg.addColorStop(1, g2);
    ctx.fillStyle = gg; ctx.fillRect(0, hy, W, H - hy);

    // Lava glowing magma veins OR turquoise river shimmer (Theme 2)
    if (th === "lava") {
      var lu2 = smooth((u - 0.42) / 0.58);
      ctx.strokeStyle = lu2 < 0.5 ? "rgba(255, 190, 60, " + (0.55 * (1 - lu2 * 2)) + ")" : "rgba(210, 255, 255, " + (0.45 * (lu2 - 0.5) * 2) + ")";
      ctx.lineWidth = 3;
      for (var v = 0; v < 5; v++) {
        var vy = hy + 30 + v * 95 + ((now * 0.03 + v * 40) % 70);
        ctx.beginPath(); ctx.moveTo(0, vy);
        ctx.bezierCurveTo(W * 0.3, vy - 18, W * 0.7, vy + 18, W, vy - 6);
        ctx.stroke();
      }
    }

    // Side cliffs / lush hills
    var hillC1 = th === "ice" ? mixHex("#1a3558", "#2d8a4b", u) : th === "lava" ? mixHex("#291012", "#2f8e4a", smooth((u - 0.35) / 0.65)) : mixHex("#131d2e", "#2d7c43", u);
    var hillC2 = th === "ice" ? mixHex("#244c78", "#48b663", u) : th === "lava" ? mixHex("#3d1618", "#4bb864", smooth((u - 0.35) / 0.65)) : mixHex("#1b283e", "#52b862", u);
    // Left cliff/hill
    ctx.fillStyle = hillC1;
    ctx.beginPath(); ctx.moveTo(0, hy + 20); ctx.lineTo(0, hy - 55);
    ctx.quadraticCurveTo(W * 0.18, hy - 35 + u * 16, W * 0.35, hy + 4);
    ctx.lineTo(W * 0.22, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    // Right cliff/hill
    ctx.fillStyle = hillC2;
    ctx.beginPath(); ctx.moveTo(W, hy + 20); ctx.lineTo(W, hy - 60);
    ctx.quadraticCurveTo(W * 0.82, hy - 32 + u * 16, W * 0.65, hy + 4);
    ctx.lineTo(W * 0.78, H); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();

    // Theme 2 waterfalls when morphed (u > 0.5)
    if (th === "lava" && u > 0.45) {
      var wu = smooth((u - 0.45) / 0.55);
      ctx.fillStyle = "rgba(220, 250, 255, " + (0.78 * wu) + ")";
      [0.14, 0.84].forEach(function (fx, idx) {
        var wx = W * fx, ww = 16 + idx * 4;
        ctx.fillRect(wx - ww / 2, hy - 14, ww, H * 0.38);
        ctx.fillStyle = "rgba(255,255,255," + (0.5 * wu) + ")";
        for (var k = 0; k < 5; k++) {
          var fy = hy - 10 + ((now * 0.12 + k * 48) % (H * 0.36));
          ctx.fillRect(wx - ww * 0.3, fy, ww * 0.6, 12);
        }
        ctx.fillStyle = "rgba(220, 250, 255, " + (0.78 * wu) + ")";
      });
    }

    // Theme 3 misty fog bands early, blossoming trees late
    if (th === "rope") {
      if (u < 0.7) {
        ctx.fillStyle = "rgba(185, 205, 230, " + (0.14 * (1 - u / 0.7)) + ")";
        for (var fg = 0; fg < 4; fg++) {
          var fx2 = ((now * 0.015 * (fg % 2 ? 1 : -1) + fg * 120) % (W + 160)) - 80;
          ctx.beginPath(); ctx.ellipse(fx2, hy + 45 + fg * 55, 130, 22, 0, 0, 6.29); ctx.fill();
        }
      }
      if (u > 0.45) {
        var tu = smooth((u - 0.45) / 0.55);
        [[0.12, hy + 28], [0.88, hy + 34], [0.08, hy + 130], [0.92, hy + 140]].forEach(function (tr) {
          ctx.fillStyle = "rgba(95, 62, 40, " + tu + ")";
          ctx.fillRect(W * tr[0] - 4, tr[1], 8, 36);
          ctx.fillStyle = "rgba(255, 196, 218, " + tu + ")";
          ctx.beginPath(); ctx.arc(W * tr[0], tr[1] - 6, 22, 0, 6.29); ctx.fill();
          ctx.fillStyle = "rgba(255, 230, 240, " + (tu * 0.85) + ")";
          ctx.beginPath(); ctx.arc(W * tr[0] - 8, tr[1] - 12, 12, 0, 6.29); ctx.fill();
        });
      }
    }

    // Horizon landmark: Golden-domed mosque (especially prominent in Ice theme and at 100/100)
    var mScale = lerp(24, th === "ice" ? 115 : 88, smooth(u));
    var climax = smooth((state.step - 80) / 20); // 0 at step 80 → 1 at step 100
    if (climax > 0) drawSunbeams(hy, climax, now);
    mScale *= 1 + climax * 0.14;
    if (climax > 0) {
      // grander golden halo behind the mosque in the final stretch
      var hx = W * 0.5, hyy = hy - mScale * 0.3, hr = mScale * (1.6 + climax * 1.1);
      var hg = ctx.createRadialGradient(hx, hyy, mScale * 0.3, hx, hyy, hr);
      hg.addColorStop(0, "rgba(255, 236, 160, " + (0.55 * climax) + ")");
      hg.addColorStop(0.5, "rgba(255, 206, 110, " + (0.22 * climax) + ")");
      hg.addColorStop(1, "rgba(255, 206, 110, 0)");
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(hx, hyy, hr, 0, 6.29); ctx.fill();
    }
    drawMosqueHorizon(W * 0.5, hy + 8, mScale, u);

    // Wildflowers along meadow edges when u > 0.45
    if (u > 0.45) {
      var flu = smooth((u - 0.45) / 0.55);
      var flN = 28 + Math.round(climax * 34); // denser wildflowers in the 80→100 climax
      for (var fl = 0; fl < flN; fl++) {
        var side = fl % 2 === 0 ? 0.04 + ((fl * 17) % 18) / 100 : 0.78 + ((fl * 19) % 18) / 100;
        var fy2 = hy + 35 + ((fl * 43) % Math.floor(H - hy - 60));
        if (fl >= 28) { side = fl % 2 === 0 ? 0.02 + ((fl * 23) % 24) / 100 : 0.74 + ((fl * 29) % 24) / 100; }
        ctx.fillStyle = ["#fff3a1", "#ff9ec4", "#ffffff", "#a8f5ff"][fl % 4];
        ctx.globalAlpha = flu * 0.9;
        ctx.beginPath(); ctx.arc(W * side, fy2, 2.5 + (fl % 3), 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  function drawPath(u) {
    var th = state.theme;
    var first = Math.max(0, Math.floor(state.camZ) - 1);
    var last = Math.min(GOAL, first + 18);

    if (th === "rope") {
      // Glowing white tightrope receding to horizon
      var pNear = proj(0, 0, -0.5), pFar = proj(0, 0, 18);
      ctx.save();
      ctx.strokeStyle = mixHex("#d6eaff", "#fff5c2", u);
      ctx.shadowColor = mixHex("#9bd4ff", "#ffe380", u); ctx.shadowBlur = 14;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(pNear.x, pNear.y); ctx.lineTo(pFar.x, pFar.y); ctx.stroke();
      ctx.restore();
      // Step-marker glowing beads along the rope
      for (var i = last; i >= first; i--) {
        var dz = i - state.camZ; if (dz < -0.6) continue;
        var pt = proj(0, 0, dz);
        var rad = clamp(pt.s * 0.055, 2, 10);
        ctx.fillStyle = i <= state.step ? "#ffe680" : "rgba(255,255,255,.78)";
        ctx.beginPath(); ctx.arc(pt.x, pt.y, rad, 0, 6.29); ctx.fill();
      }
      return;
    }

    // Floating platforms (Ice & Lava themes) drawn back-to-front
    for (var k = last; k >= first; k--) {
      var dz2 = k - state.camZ; if (dz2 < -0.6) continue;
      var sway = Math.sin(k * 0.55) * 0.22;
      var pt2 = proj(sway, 0, dz2);
      var pw = clamp(pt2.s * 0.34, 14, 145);
      var ph = clamp(pt2.s * 0.09, 4, 34);
      var doneStep = k <= state.step;
      var topCol = th === "ice" ? mixHex("#7ae2ff", "#9df0a0", u) : mixHex("#452725", "#65e6d8", smooth((u - 0.4) / 0.6));
      var rimCol = doneStep ? "#ffe680" : (th === "ice" ? mixHex("#c7f6ff", "#f5dc88", u) : mixHex("#ff6f2c", "#d8fff8", smooth((u - 0.4) / 0.6)));
      var sideCol = th === "ice" ? mixHex("#204d78", "#2d7a47", u) : mixHex("#241112", "#1e6e7a", smooth((u - 0.4) / 0.6));

      ctx.save();
      ctx.fillStyle = sideCol;
      ctx.beginPath(); ctx.ellipse(pt2.x, pt2.y + ph * 0.35, pw * 0.5, ph * 0.52, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = topCol;
      ctx.beginPath(); ctx.ellipse(pt2.x, pt2.y, pw * 0.5, ph * 0.46, 0, 0, 6.29); ctx.fill();
      ctx.strokeStyle = rimCol; ctx.lineWidth = Math.max(1.2, ph * 0.12);
      ctx.beginPath(); ctx.ellipse(pt2.x, pt2.y, pw * 0.48, ph * 0.42, 0, 0, 6.29); ctx.stroke();
      ctx.restore();
    }
  }

  function drawStickman(u) {
    // Interpolate stickman position along the hop
    var ht = clamp(state.hopT, 0, 1);
    var curZ = lerp(state.hopFrom, state.hopTo, ht);
    var arcY = Math.sin(ht * Math.PI) * 0.92;
    var sway = state.theme === "rope" ? 0 : Math.sin(curZ * 0.55) * 0.22;
    var pt = proj(sway, arcY, curZ - state.camZ);
    var gPt = proj(sway, 0, curZ - state.camZ);
    var sc = clamp(pt.s * 0.28, 22, 68);

    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.ellipse(gPt.x, gPt.y, sc * (0.34 - arcY * 0.12), sc * 0.11, 0, 0, 6.29); ctx.fill();

    // Squash & stretch
    var sx = 1 + state.squash * 0.22 - (arcY > 0.1 ? 0.08 : 0);
    var sy = 1 - state.squash * 0.18 + (arcY > 0.1 ? 0.1 : 0);

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.scale(sx, sy);

    // Soft glowing aura around the faceless white stickman
    var aura = ctx.createRadialGradient(0, -sc * 0.55, 2, 0, -sc * 0.55, sc * 0.9);
    aura.addColorStop(0, "rgba(255, 250, 215, " + (0.28 + u * 0.25) + ")");
    aura.addColorStop(1, "rgba(255, 250, 215, 0)");
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -sc * 0.55, sc * 0.9, 0, 6.29); ctx.fill();

    var swing = Math.sin(ht * Math.PI) * 0.7;
    ctx.strokeStyle = "#ffffff"; ctx.fillStyle = "#ffffff";
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(255, 244, 195, 0.85)"; ctx.shadowBlur = 10;

    // Legs
    ctx.lineWidth = Math.max(3, sc * 0.1);
    ctx.beginPath();
    ctx.moveTo(0, -sc * 0.36); ctx.lineTo(-sc * (0.16 + swing * 0.14), -sc * (0.04 + swing * 0.12));
    ctx.moveTo(0, -sc * 0.36); ctx.lineTo(sc * (0.16 + swing * 0.14), -sc * (0.04 - swing * 0.04));
    ctx.stroke();

    // Torso
    ctx.lineWidth = Math.max(3.5, sc * 0.12);
    ctx.beginPath(); ctx.moveTo(0, -sc * 0.36); ctx.lineTo(0, -sc * 0.74); ctx.stroke();

    // Arms (raised joyfully on hop)
    ctx.lineWidth = Math.max(2.6, sc * 0.085);
    ctx.beginPath();
    ctx.moveTo(0, -sc * 0.66); ctx.lineTo(-sc * 0.26, -sc * (0.48 + swing * 0.28));
    ctx.moveTo(0, -sc * 0.66); ctx.lineTo(sc * 0.26, -sc * (0.48 + swing * 0.28));
    ctx.stroke();

    // Faceless white head (pure white circle, NO facial features)
    ctx.beginPath(); ctx.arc(0, -sc * 0.9, sc * 0.15, 0, 6.29); ctx.fill();
    ctx.restore();
  }

  function drawAtmosphere(u, dt, now) {
    // Snowflakes / embers / golden motes
    snow.forEach(function (p) {
      var up = state.theme === "lava" && u < 0.5;
      p.y += (up ? -p.vy : p.vy) * dt;
      p.x += (p.vx + Math.sin(now * 0.001 + p.ph) * 0.015) * dt;
      if (p.y > 1) p.y = 0; if (p.y < 0) p.y = 1;
      if (p.x > 1) p.x = 0; if (p.x < 0) p.x = 1;
      ctx.fillStyle = state.theme === "lava" && u < 0.5 ? "rgba(255,155,70,.75)" : (u > 0.55 ? "rgba(255,244,180,.7)" : "rgba(225,245,255,.6)");
      ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s * 1.4, 0, 6.29); ctx.fill();
    });
    // Floating light motes in the 80→100 climax
    var cl = smooth((state.step - 80) / 20);
    if (cl > 0) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (var mi = 0; mi < 26; mi++) {
        var mxp = ((mi * 37 + 11) % 100) / 100 * W + Math.sin(now * 0.0009 + mi) * 14;
        var myp = H - (((now * (0.018 + (mi % 5) * 0.006) + mi * 97) % (H * 0.75)));
        var mr = 1.6 + (mi % 4) * 0.9;
        var mg2 = ctx.createRadialGradient(mxp, myp, 0, mxp, myp, mr * 3);
        mg2.addColorStop(0, "rgba(255, 244, 190, " + (0.85 * cl) + ")");
        mg2.addColorStop(1, "rgba(255, 220, 130, 0)");
        ctx.fillStyle = mg2; ctx.beginPath(); ctx.arc(mxp, myp, mr * 3, 0, 6.29); ctx.fill();
      }
      ctx.restore();
    }
    // Butterflies when lush (u > 0.55)
    if (u > 0.55) {
      var bu = smooth((u - 0.55) / 0.45);
      var bfList = cl > 0 ? butterflies.concat(extraButterflies) : butterflies;
      bfList.forEach(function (bf) {
        bf.x += bf.spd * dt; if (bf.x > 1.05) bf.x = -0.05;
        var bx = bf.x * W, by = bf.y * H + Math.sin(now * 0.004 + bf.ph) * 16;
        var wing = 3 + Math.abs(Math.sin(now * 0.018 + bf.ph)) * 5;
        ctx.fillStyle = bf.col; ctx.globalAlpha = bu * 0.9;
        ctx.beginPath(); ctx.ellipse(bx - wing * 0.6, by, wing, 3.5, -0.3, 0, 6.29); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + wing * 0.6, by, wing, 3.5, 0.3, 0, 6.29); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    // Landing rings
    rings = rings.filter(function (r) {
      r.life -= dt * 1.8; r.r += dt * 1.6;
      if (r.life <= 0) return false;
      var sway = state.theme === "rope" ? 0 : Math.sin(r.z * 0.55) * 0.22;
      var pt = proj(sway, 0, r.z - state.camZ);
      ctx.strokeStyle = r.col; ctx.globalAlpha = clamp(r.life, 0, 1); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(pt.x, pt.y, r.r * 38, r.r * 13, 0, 0, 6.29); ctx.stroke();
      ctx.globalAlpha = 1; return true;
    });
    // Burst particles
    parts = parts.filter(function (p) {
      p.life -= dt; if (p.life <= 0) return false;
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt;
      ctx.fillStyle = p.col; ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1; return true;
    });
  }

  /* ---------- main loop ---------- */
  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    state.time += dt;
    if (state.hopT < 1) {
      state.hopT = Math.min(1, state.hopT + dt * 4.2);
      if (state.hopT >= 1) state.squash = 1;
    }
    if (state.squash > 0) state.squash = Math.max(0, state.squash - dt * 5);
    var targetCam = Math.max(0, state.step - 1.15);
    state.camZ += (targetCam - state.camZ) * Math.min(1, dt * 6);
    pollMic(now);

    var u = clamp(state.step / GOAL, 0, 1);
    drawSkyAndVista(u, now);
    drawPath(u);
    drawStickman(u);
    drawAtmosphere(u, dt, now);
    requestAnimationFrame(loop);
  }

  renderUI();
  requestAnimationFrame(loop);

  /* test/debug hooks */
  window.__DK = {
    state: function () { return Object.assign({}, state, { micOn: mic.on, hudOpen: hudOpen, selVisible: !$("selBox").hidden, calibrating: mic.calibrating, noise: mic.noise, threshold: mic.th }); },
    png: function () { return lastPng; },
    step: stepForward,
    setTheme: setTheme,
    setPhrase: setPhrase,
    setStep: function (n) { state.step = clamp(n, 0, GOAL); hudOpen = state.step === 0; state.camZ = Math.max(0, state.step - 1.15); state.hopFrom = state.hopTo = state.step; state.hopT = 1; renderUI(); if (state.step >= GOAL && !state.done) { state.done = true; completeRun(); } },
    reset: resetRun
  };
})();

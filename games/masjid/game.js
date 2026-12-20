/* 오아시스 성채 마을 (Oasis Citadel Village) — Core Engine
   Sims-style free village builder + Clash-style persistent soldier RPG defense on your own village map.
   100% fixed rewards (no gacha/gambling), faceless characters, natural hazards, encouraging rest state only. */
(function () {
  "use strict";
  var F = window.FSG, D = window.OV_DATA, A = window.OV_ART;
  var $ = function (id) { return document.getElementById(id); };
  var L = D.I18N[F.lang] || D.I18N.en;
  var SAVE_KEY = "fs-oasis-v8";

  var cv = $("cv"), ctx = cv.getContext("2d");
  var W = 390, H = 844, DPR = 1;
  var cam = { x: 195, y: 215, z: 0.92 };

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function defaultSave() {
    return {
      gold: 260,
      tod: "day",
      nextUid: 50,
      buildings: D.starterBuildings(),
      soldiers: { shield: 1, archer: 1, healer: 0, tide: 0 }, // 0 = not yet recruited; 1..10 = level
      maxStage: 1,
      stars: {}, // stageId -> 1..3
      milestones: {},
      claimedLessons: 0,
      daily: { day: todayKey(), upgrade1: 0, build1: 0, win1: 0, quiz1: 0, claimed: {} },
      lastSeen: Date.now()
    };
  }

  function loadSave() {
    try {
      var raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      if (raw && Array.isArray(raw.buildings) && raw.buildings.length) {
        if (!raw.daily || raw.daily.day !== todayKey()) {
          raw.daily = { day: todayKey(), upgrade1: 0, build1: 0, win1: 0, quiz1: 0, claimed: {} };
        }
        return raw;
      }
    } catch (e) {}
    return defaultSave();
  }

  var sv = loadSave();
  function persist() {
    sv.lastSeen = Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(sv)); } catch (e) {}
  }

  /* ---------- Derived village stats ---------- */
  function calcProsperity() {
    var sum = 0;
    sv.buildings.forEach(function (b) {
      var def = D.BUILDINGS[b.type];
      if (def) sum += def.beauty[(b.lv || 1) - 1] || 0;
    });
    return sum;
  }
  function calcGoldPerMin() {
    var base = 0;
    sv.buildings.forEach(function (b) {
      var def = D.BUILDINGS[b.type];
      if (def) base += def.prod[(b.lv || 1) - 1] || 0;
    });
    var prosBonus = 1 + Math.min(1.5, calcProsperity() / 600);
    return Math.round(base * prosBonus);
  }
  function calcBarracksBuff() {
    var buff = 0;
    sv.buildings.forEach(function (b) {
      if (b.type === "barracks") buff += D.BUILDINGS.barracks.buff[(b.lv || 1) - 1] || 0;
    });
    return buff;
  }
  function countType(type) {
    var n = 0; sv.buildings.forEach(function (b) { if (b.type === type) n++; }); return n;
  }
  function buildingAt(gx, gy) {
    for (var i = 0; i < sv.buildings.length; i++) {
      if (sv.buildings[i].gx === gx && sv.buildings[i].gy === gy) return sv.buildings[i];
    }
    return null;
  }
  function canPlace(gx, gy, ignoreUid) {
    if (gx < 0 || gy < 0 || gx >= A.GRID || gy >= A.GRID) return false;
    var ex = buildingAt(gx, gy);
    return !ex || ex.uid === ignoreUid;
  }
  function getMosque() {
    for (var i = 0; i < sv.buildings.length; i++) if (sv.buildings[i].type === "mosque") return sv.buildings[i];
    return sv.buildings[0];
  }

  /* ---------- UI state ---------- */
  var mode = "view"; // "view" | "place" | "move" | "battle"
  var placeType = null;
  var selUid = null;
  var activeSheet = null;
  var buildCat = "village";
  var selStage = Math.min(20, sv.maxStage || 1);
  var toastTimer = null;

  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  /* ---------- Strolling Faceless Villagers ---------- */
  var villagers = [];
  var ROBES = ["#f5eedc", "#2e7d68", "#355c8a", "#c47d3b", "#8a4b63"];
  var SCARVES = ["#ffe680", "#ffffff", "#85e8d8", "#f0b86e"];
  function syncVillagers() {
    var target = Math.min(12, 3 + countType("house") * 2);
    while (villagers.length < target) {
      var idx = villagers.length;
      villagers.push({
        gx: 2 + Math.random() * 6, gy: 2 + Math.random() * 6,
        tx: 2 + Math.random() * 6, ty: 2 + Math.random() * 6,
        spd: 0.45 + Math.random() * 0.35,
        robe: ROBES[idx % ROBES.length], scarf: SCARVES[idx % SCARVES.length],
        ph: Math.random() * 6.28
      });
    }
    if (villagers.length > target) villagers.length = target;
  }
  syncVillagers();

  function updateVillagers(dt) {
    villagers.forEach(function (v) {
      var dx = v.tx - v.gx, dy = v.ty - v.gy, dist = Math.hypot(dx, dy);
      if (dist < 0.15) {
        var b = sv.buildings[Math.floor(Math.random() * sv.buildings.length)];
        v.tx = Math.max(0.5, Math.min(A.GRID - 0.5, (b ? b.gx : 4) + 0.5 + (Math.random() - 0.5) * 1.4));
        v.ty = Math.max(0.5, Math.min(A.GRID - 0.5, (b ? b.gy : 4) + 0.5 + (Math.random() - 0.5) * 1.4));
      } else {
        v.gx += (dx / dist) * v.spd * dt;
        v.gy += (dy / dist) * v.spd * dt;
      }
    });
  }

  /* ---------- Camera & Input ---------- */
  function resetCam() {
    cam.z = Math.min(1.28, Math.max(1.02, W / 355));
    cam.x = W * 0.5;
    cam.y = H * 0.28;
  }
  function fit() {
    var r = $("app").getBoundingClientRect();
    W = Math.max(320, Math.floor(r.width)); H = Math.max(520, Math.floor(r.height));
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.floor(W * DPR); cv.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    resetCam();
  }
  addEventListener("resize", fit); fit();

  var drag = { down: false, moved: false, sx: 0, sy: 0, cx: 0, cy: 0 };
  cv.addEventListener("pointerdown", function (e) {
    drag.down = true; drag.moved = false;
    drag.sx = e.clientX; drag.sy = e.clientY; drag.cx = cam.x; drag.cy = cam.y;
  });
  addEventListener("pointermove", function (e) {
    if (!drag.down) return;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (Math.hypot(dx, dy) > 8) drag.moved = true;
    if (drag.moved) {
      cam.x = Math.max(W * 0.12, Math.min(W * 0.88, drag.cx + dx));
      cam.y = Math.max(H * 0.14, Math.min(H * 0.56, drag.cy + dy));
    }
  });
  addEventListener("pointerup", function (e) {
    if (!drag.down) return;
    drag.down = false;
    if (!drag.moved) handleCanvasTap(e.clientX, e.clientY);
  });

  function handleCanvasTap(clientX, clientY) {
    if (mode === "battle") return;
    var rect = cv.getBoundingClientRect();
    var sx = clientX - rect.left, sy = clientY - rect.top;
    var tile = A.screenToIso(sx, sy, cam);
    if (tile.gx < 0 || tile.gy < 0 || tile.gx >= A.GRID || tile.gy >= A.GRID) {
      if (mode === "view") { selUid = null; syncSelBar(); }
      return;
    }
    if (mode === "place" && placeType) {
      if (!canPlace(tile.gx, tile.gy)) return;
      var def = D.BUILDINGS[placeType];
      var cost = def.cost[0];
      if (sv.gold < cost) { toast(L.needGold); return; }
      if (countType(placeType) >= def.max) { toast(L.maxCount); setMode("view"); return; }
      sv.gold -= cost;
      var nb = { uid: sv.nextUid++, type: placeType, gx: tile.gx, gy: tile.gy, lv: 1, fxT: 1 };
      sv.buildings.push(nb);
      sv.daily.build1 = (sv.daily.build1 || 0) + 1;
      F.sfx("good");
      syncVillagers();
      persist();
      selUid = nb.uid;
      if (countType(placeType) >= def.max || sv.gold < cost) setMode("view");
      syncHud(); syncSelBar();
      return;
    }
    if (mode === "move" && selUid) {
      if (!canPlace(tile.gx, tile.gy, selUid)) return;
      var mb = findB(selUid);
      if (mb) { mb.gx = tile.gx; mb.gy = tile.gy; mb.fxT = 0.8; F.sfx("tap"); persist(); }
      setMode("view"); syncSelBar();
      return;
    }
    var hit = buildingAt(tile.gx, tile.gy);
    selUid = hit ? hit.uid : null;
    if (hit) F.sfx("tap");
    syncSelBar();
  }

  function findB(uid) {
    for (var i = 0; i < sv.buildings.length; i++) if (sv.buildings[i].uid === uid) return sv.buildings[i];
    return null;
  }

  function setMode(m, pType) {
    mode = m;
    placeType = pType || null;
    var showBanner = m === "place" || m === "move";
    $("modeBanner").hidden = !showBanner;
    if (showBanner) $("modeTxt").textContent = m === "place" ? L.placeHint : L.moveHint;
    if (m === "place") { selUid = null; syncSelBar(); }
  }

  /* ---------- HUD & Selected Building Bar ---------- */
  function syncHud() {
    $("bExit").textContent = "‹ " + L.exit;
    $("bSfx").textContent = F.sfxOn() ? "🔊" : "🔇";
    $("vGold").textContent = Math.floor(sv.gold);
    $("vPros").textContent = calcProsperity();
    $("vStg").textContent = sv.maxStage;
    $("lBuild").textContent = L.tabBuild;
    $("lSoldiers").textContent = L.tabSoldiers;
    $("lMissions").textContent = L.tabMissions;
    $("lBattle").textContent = L.tabBattle;
    $("todGroup").querySelectorAll("button").forEach(function (b) {
      var td = b.getAttribute("data-tod");
      b.textContent = (td === "day" ? "☀️ " : td === "dusk" ? "🌇 " : "🌙 ") + L[td];
      b.setAttribute("aria-pressed", String(sv.tod === td));
    });
  }

  function syncSelBar() {
    var b = selUid && mode === "view" ? findB(selUid) : null;
    $("selBar").hidden = !b;
    if (!b) return;
    var def = D.BUILDINGS[b.type], info = L.b[b.type] || { n: b.type };
    var lv = b.lv || 1, isMax = lv >= def.maxLv;
    var nextCost = isMax ? 0 : def.cost[lv];
    $("selTitle").textContent = def.icon + " " + info.n + " · Lv." + lv;
    var stats = [];
    if (def.hp[lv - 1]) stats.push(L.hp + " " + def.hp[lv - 1]);
    if (def.prod[lv - 1]) stats.push("🪙 +" + def.prod[lv - 1] + "/m");
    if (def.beauty[lv - 1]) stats.push("✨ +" + def.beauty[lv - 1]);
    if (def.atk) stats.push(L.atk + " " + def.atk[lv - 1]);
    $("selMeta").textContent = stats.join("  ·  ");
    $("bSelUp").textContent = isMax ? L.maxLv : L.upgrade + " (🪙 " + nextCost + ")";
    $("bSelUp").disabled = isMax;
    $("bSelMove").textContent = L.move;
    $("bSelSell").textContent = L.sell;
    $("bSelSell").disabled = !!def.core;
  }

  $("bSelClose").onclick = function () { selUid = null; syncSelBar(); };
  $("bSelMove").onclick = function () { if (selUid) setMode("move"); };
  $("bSelUp").onclick = function () {
    var b = findB(selUid); if (!b) return;
    var def = D.BUILDINGS[b.type], lv = b.lv || 1;
    if (lv >= def.maxLv) return;
    var cost = def.cost[lv];
    if (sv.gold < cost) { toast(L.needGold); return; }
    sv.gold -= cost; b.lv = lv + 1; b.fxT = 1;
    sv.daily.upgrade1 = (sv.daily.upgrade1 || 0) + 1;
    F.sfx("clear");
    persist(); syncHud(); syncSelBar();
  };
  $("bSelSell").onclick = function () {
    var b = findB(selUid); if (!b) return;
    var def = D.BUILDINGS[b.type]; if (def.core) return;
    var refund = Math.round((def.cost[(b.lv || 1) - 1] || 20) * 0.7);
    sv.gold += refund;
    sv.buildings = sv.buildings.filter(function (x) { return x.uid !== b.uid; });
    selUid = null; F.sfx("coin");
    syncVillagers(); persist(); syncHud(); syncSelBar();
  };

  /* ---------- Sheets: Build / Soldiers / Missions / Campaign ---------- */
  function openSheet(name) {
    activeSheet = name;
    $("sheetOv").hidden = false;
    $("bSheetClose").textContent = L.close;
    renderSheet();
  }
  function closeSheet() {
    activeSheet = null;
    $("sheetOv").hidden = true;
  }
  $("bSheetClose").onclick = closeSheet;
  $("sheetOv").addEventListener("click", function (e) { if (e.target === $("sheetOv")) closeSheet(); });

  function renderSheet() {
    var body = $("sheetBody");
    if (activeSheet === "build") {
      $("sheetTitle").textContent = "🏗 " + L.tabBuild;
      var cats = [["village", L.catVillage], ["decor", L.catDecor], ["defense", L.catDefense]];
      var html = '<div class="tabs">' + cats.map(function (c) {
        return '<button class="tab-btn" type="button" data-cat="' + c[0] + '" aria-pressed="' + (buildCat === c[0]) + '">' + F.esc(c[1]) + '</button>';
      }).join("") + '</div><div class="grid2">';
      D.BUILD_ORDER.forEach(function (id) {
        var def = D.BUILDINGS[id];
        if (def.cat !== buildCat || def.core) return;
        var info = L.b[id] || { n: id, d: "" };
        var cnt = countType(id), full = cnt >= def.max;
        html += '<div class="item-card">' +
          '<div class="item-top"><div class="item-ic">' + def.icon + '</div><div><div class="item-nm">' + F.esc(info.n) + '</div><div class="item-sub">' + cnt + '/' + def.max + ' · ✨+' + def.beauty[0] + '</div></div></div>' +
          '<div class="item-desc">' + F.esc(info.d) + '</div>' +
          '<button class="item-btn" type="button" data-build="' + id + '" ' + (full ? 'disabled' : '') + '>' + (full ? F.esc(L.maxCount) : '🪙 ' + def.cost[0] + ' ' + F.esc(L.build)) + '</button>' +
        '</div>';
      });
      html += '</div>';
      body.innerHTML = html;
      body.querySelectorAll("[data-cat]").forEach(function (b) {
        b.onclick = function () { buildCat = b.getAttribute("data-cat"); renderSheet(); };
      });
      body.querySelectorAll("[data-build]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-build");
          if (sv.gold < D.BUILDINGS[id].cost[0]) { toast(L.needGold); return; }
          closeSheet(); setMode("place", id);
        };
      });
    }
    else if (activeSheet === "soldiers") {
      $("sheetTitle").textContent = "🛡 " + L.tabSoldiers;
      var buffPct = Math.round(calcBarracksBuff() * 100);
      var html2 = (buffPct > 0 ? '<div style="font-size:11.5px;color:#8ee8d8;margin-bottom:8px;font-weight:800">⚔️ ' + F.esc(L.b.barracks.n) + ' +' + buffPct + '% HP & ATK</div>' : '') + '<div class="grid2">';
      D.SOLDIER_ORDER.forEach(function (id) {
        var u = D.SOLDIERS[id], info = L.u[id] || { n: id, r: "", d: "" };
        var lv = sv.soldiers[id] || 0;
        var st = D.soldierStats(id, Math.max(1, lv));
        var btnTxt = lv === 0 ? ('🪙 ' + u.hireGold + ' ' + L.hire) : (lv >= 10 ? L.maxLv : ('🪙 ' + st.upGold + ' ' + L.lvUp + ' (Lv' + (lv + 1) + ')'));
        html2 += '<div class="item-card">' +
          '<div class="item-top"><div class="item-ic">' + u.icon + '</div><div><div class="item-nm">' + F.esc(info.n) + (lv > 0 ? ' Lv.' + lv : '') + '</div><div class="item-sub">' + F.esc(info.r) + ' · 💧' + u.cost + '</div></div></div>' +
          '<div class="item-desc">' + F.esc(info.d) + '</div>' +
          '<div style="font-size:10.5px;color:#ffe680;font-weight:800">' + L.hp + ' ' + st.hp + ' · ' + L.atk + ' ' + st.atk + '</div>' +
          '<button class="item-btn" type="button" data-sol="' + id + '" ' + (lv >= 10 ? 'disabled' : '') + '>' + F.esc(btnTxt) + '</button>' +
        '</div>';
      });
      html2 += '</div>';
      body.innerHTML = html2;
      body.querySelectorAll("[data-sol]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-sol");
          var lv = sv.soldiers[id] || 0;
          var cost = lv === 0 ? D.SOLDIERS[id].hireGold : D.soldierStats(id, lv).upGold;
          if (lv >= 10) return;
          if (sv.gold < cost) { toast(L.needGold); return; }
          sv.gold -= cost; sv.soldiers[id] = lv + 1;
          F.sfx("clear"); persist(); syncHud(); renderSheet();
        };
      });
    }
    else if (activeSheet === "missions") {
      $("sheetTitle").textContent = "📜 " + L.tabMissions;
      var pros = calcProsperity();
      var html3 = '<div class="stage-info"><b style="color:#ffe680">📖 ' + F.esc(L.quizTitle) + '</b><div style="font-size:11.5px;color:#e8d4aa">' + F.esc(L.quizDesc) + '</div>' +
        '<button class="item-btn" type="button" id="bPlayQuiz" style="margin-top:4px">' + F.esc(L.quizBtn) + '</button></div>';

      // First Steps Lessons linked fixed reward
      var appLessons = 0;
      try {
        var rs = JSON.parse(localStorage.getItem("fs-state-v1") || "{}") || {};
        if (Array.isArray(rs.doneLessons)) appLessons = rs.doneLessons.length;
        else if (rs.done && typeof rs.done === "object") appLessons = Object.keys(rs.done).length;
      } catch (e) {}
      var unclaimedLessons = Math.max(0, appLessons - (sv.claimedLessons || 0));
      if (unclaimedLessons > 0) {
        var lGold = unclaimedLessons * 60;
        html3 += '<div class="m-row"><div><b>🎓 ' + F.esc(L.lessonBonusTitle) + ' (' + unclaimedLessons + ')</b><small>🪙 +' + lGold + '</small></div>' +
          '<button class="m-btn" type="button" id="bClaimLessons">' + F.esc(L.claim) + '</button></div>';
      }

      html3 += '<div style="font-size:12px;font-weight:900;color:#ffe680;margin:8px 0 6px">' + F.esc(L.dailyTitle) + '</div>';
      var dList = [
        { id: "upgrade1", reward: 60 },
        { id: "build1",   reward: 50 },
        { id: "win1",     reward: 90 },
        { id: "quiz1",    reward: 60 }
      ];
      dList.forEach(function (m) {
        var done = (sv.daily[m.id] || 0) >= 1;
        var cl = !!(sv.daily.claimed && sv.daily.claimed[m.id]);
        html3 += '<div class="m-row"><div><b>' + F.esc(L.m[m.id]) + '</b><small>🪙 +' + m.reward + '</small></div>' +
          '<button class="m-btn" type="button" data-dm="' + m.id + '" data-rw="' + m.reward + '" ' + (!done || cl ? 'disabled' : '') + '>' + F.esc(cl ? L.claimed : L.claim) + '</button></div>';
      });

      html3 += '<div style="font-size:12px;font-weight:900;color:#7cf2dc;margin:10px 0 6px">✨ ' + F.esc(L.milestoneTitle) + ' (' + pros + ')</div>';
      D.MILESTONES.forEach(function (ms) {
        var done = pros >= ms.req, cl = !!sv.milestones[ms.id];
        html3 += '<div class="m-row"><div><b>✨ ' + L.prosperity + ' ' + ms.req + '</b><small>🪙 +' + ms.gold + '</small></div>' +
          '<button class="m-btn" type="button" data-ms="' + ms.id + '" data-rw="' + ms.gold + '" ' + (!done || cl ? 'disabled' : '') + '>' + F.esc(cl ? L.claimed : L.claim) + '</button></div>';
      });

      body.innerHTML = html3;
      var qBtn = $("bPlayQuiz");
      if (qBtn) qBtn.onclick = function () {
        closeSheet();
        F.ask({ title: L.quizTitle, bonus: "+80 🪙" }, function (ok) {
          sv.daily.quiz1 = (sv.daily.quiz1 || 0) + 1;
          sv.gold += ok ? 80 : 20;
          persist(); syncHud();
          toast(ok ? L.quizOk : L.quizMiss);
        });
      };
      var clBtn = $("bClaimLessons");
      if (clBtn) clBtn.onclick = function () {
        sv.gold += unclaimedLessons * 60;
        sv.claimedLessons = appLessons;
        F.sfx("coin"); persist(); syncHud(); renderSheet();
      };
      body.querySelectorAll("[data-dm]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-dm"), rw = +b.getAttribute("data-rw");
          sv.daily.claimed[id] = true; sv.gold += rw;
          F.sfx("coin"); persist(); syncHud(); renderSheet();
        };
      });
      body.querySelectorAll("[data-ms]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-ms"), rw = +b.getAttribute("data-rw");
          sv.milestones[id] = true; sv.gold += rw;
          F.sfx("coin"); persist(); syncHud(); renderSheet();
        };
      });
    }
    else if (activeSheet === "battle") {
      $("sheetTitle").textContent = "⚔️ " + L.selectStage;
      var stg = D.STAGES[selStage - 1] || D.STAGES[0];
      var isFirst = !sv.stars[stg.id];
      var html4 = '<div class="stage-grid">';
      D.STAGES.forEach(function (s) {
        var locked = s.id > sv.maxStage;
        var stCount = sv.stars[s.id] || 0;
        var starStr = stCount ? "★".repeat(stCount) + "☆".repeat(3 - stCount) : (s.boss ? "👑" : "☆☆☆");
        html4 += '<button class="stg-btn' + (selStage === s.id ? ' sel' : '') + (s.boss ? ' boss' : '') + '" type="button" data-stg="' + s.id + '" ' + (locked ? 'disabled' : '') + '>' +
          '<span class="stg-num">' + s.id + '</span><span class="stg-stars">' + starStr + '</span></button>';
      });
      html4 += '</div>';
      html4 += '<div class="stage-info">' +
        '<div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffe680">' + F.esc(L.stage) + ' ' + stg.id + (stg.boss ? ' · 👑 ' + F.esc(L.bossTag) : '') + '</b><span style="font-size:11.5px;color:#8ee8d8">' + stg.waves + ' ' + F.esc(L.wave) + '</span></div>' +
        '<div style="font-size:12px;color:#e8d4aa">' + F.esc(L.reward) + ': 🪙 ' + stg.rewardGold + (isFirst ? '  +  ' + F.esc(L.firstBonus) + ' 🪙 ' + stg.firstBonus : '') + '</div>' +
      '</div>';
      html4 += '<button class="item-btn" type="button" id="bStartStg" style="padding:12px;font-size:14px">⚔️ ' + F.esc(L.startBattle) + '</button>';
      body.innerHTML = html4;
      body.querySelectorAll("[data-stg]").forEach(function (b) {
        b.onclick = function () { selStage = +b.getAttribute("data-stg"); renderSheet(); };
      });
      $("bStartStg").onclick = function () { closeSheet(); startBattle(selStage); };
    }
  }

  /* ---------- Clash-Style Real-Time Defense Battle (Right on Your Village Map!) ---------- */
  var bt = null;
  function startBattle(stageId) {
    var stg = D.STAGES[Math.max(0, Math.min(19, (stageId || 1) - 1))];
    mode = "battle"; selUid = null; syncSelBar();
    $("villageTop").hidden = true;
    $("villageDock").hidden = true;
    $("battleTop").hidden = false;
    $("battleDock").hidden = false;

    // Build HP map for player's actual village structures
    var bHp = {};
    sv.buildings.forEach(function (b) {
      var def = D.BUILDINGS[b.type], mh = def.hp[(b.lv || 1) - 1] || 0;
      if (mh > 0) bHp[b.uid] = { hp: mh, max: mh, cd: 0 };
    });

    // Queue waves
    var queue = [];
    for (var w = 1; w <= stg.waves; w++) {
      var n = stg.count + (w - 1) * 2;
      for (var i = 0; i < n; i++) {
        var eType = stg.types[(i + w) % stg.types.length];
        queue.push({ w: w, type: eType, delay: 0.7 + i * 0.95 });
      }
      if (stg.boss && w === stg.waves) {
        queue.push({ w: w, type: "boss", delay: 1.8 });
      }
    }

    bt = {
      stg: stg,
      speed: 1,
      elixir: 5.5,
      maxElixir: 10,
      wave: 1,
      queue: queue,
      spawnT: 0.6,
      bHp: bHp,
      units: [],
      enemies: [],
      projs: [],
      fx: [],
      uid: 1,
      over: false
    };

    // Deploy 2 free starter guardians from player's recruited roster to hold the line immediately!
    spawnSoldier("shield", 4.3, 6.4);
    if ((sv.soldiers.archer || 0) > 0) spawnSoldier("archer", 5.2, 6.1);
    else spawnSoldier("shield", 5.4, 6.4);

    renderBattleCards();
    syncBattleHud();
    F.sfx("shield");
  }

  function spawnSoldier(type, gx, gy) {
    if (!bt) return;
    var lv = Math.max(1, sv.soldiers[type] || 1);
    var def = D.SOLDIERS[type], st = D.soldierStats(type, lv);
    var buff = 1 + calcBarracksBuff();
    var m = getMosque();
    var sx = gx != null ? gx : Math.max(1, Math.min(8.5, m.gx + 0.5 + (Math.random() - 0.5) * 2.4));
    var sy = gy != null ? gy : Math.max(1, Math.min(8.5, m.gy + 1.8 + (Math.random() - 0.5) * 1.2));
    bt.units.push({
      uid: bt.uid++, type: type, gx: sx, gy: sy,
      hp: Math.round(st.hp * buff), maxHp: Math.round(st.hp * buff),
      atk: Math.round(st.atk * buff), rng: st.rng, spd: st.spd, rate: st.rate,
      color: def.color, accent: def.accent, healer: !!def.healer, splash: def.splash || 0,
      cd: 0.2, atkFx: 0, hitFx: 0, dirX: 0
    });
    bt.fx.push({ kind: "ring", gx: sx, gy: sy, life: 0.45, max: 0.45, rad: 28, col: "#7ef5e2" });
  }

  function spawnEnemy(type) {
    if (!bt) return;
    var sc = bt.stg.scale;
    // Spawn along outer south-east / south-west oasis edges
    var side = Math.random();
    var gx = side < 0.5 ? 0.4 + Math.random() * 9.0 : 9.4;
    var gy = side < 0.5 ? 9.4 : 0.6 + Math.random() * 8.6;
    var base = type === "boss" ? { hp: 560, atk: 34, spd: 0.62, rng: 0.9, rate: 1.5 } :
               type === "ember" ? { hp: 145, atk: 20, spd: 0.85, rng: 0.8, rate: 1.15 } :
               type === "locust" ? { hp: 75, atk: 12, spd: 1.48, rng: 0.65, rate: 0.72 } :
               { hp: 105, atk: 15, spd: 1.05, rng: 0.7, rate: 0.95 };
    bt.enemies.push({
      uid: bt.uid++, type: type, gx: gx, gy: gy,
      hp: Math.round(base.hp * sc), maxHp: Math.round(base.hp * sc),
      atk: Math.round(base.atk * (0.85 + sc * 0.25)),
      spd: base.spd, rng: base.rng, rate: base.rate,
      cd: 0.3, hitFx: 0, slamT: 0
    });
  }

  function deployCard(type) {
    if (!bt || bt.over) return;
    var def = D.SOLDIERS[type];
    if (!def || (sv.soldiers[type] || 0) <= 0 || bt.elixir < def.cost) return;
    bt.elixir -= def.cost;
    spawnSoldier(type);
    F.sfx("step");
    syncBattleHud();
  }

  function castSkill(skillId) {
    if (!bt || bt.over) return;
    var m = getMosque();
    if (skillId === "shield") {
      if (bt.elixir < 3) return;
      bt.elixir -= 3;
      bt.fx.push({ kind: "ring", gx: m.gx + 0.5, gy: m.gy + 0.5, life: 0.7, max: 0.7, rad: 150, col: "#ffe680" });
      bt.enemies.forEach(function (e) {
        var dmg = Math.round(45 * bt.stg.scale * 0.8 + 30);
        e.hp -= dmg; e.hitFx = 0.25;
        var dx = e.gx - (m.gx + 0.5), dy = e.gy - (m.gy + 0.5), d = Math.max(0.1, Math.hypot(dx, dy));
        e.gx = Math.max(0.2, Math.min(9.6, e.gx + (dx / d) * 1.4));
        e.gy = Math.max(0.2, Math.min(9.6, e.gy + (dy / d) * 1.4));
        bt.fx.push({ kind: "txt", gx: e.gx, gy: e.gy, txt: "-" + dmg, col: "#ffe680", life: 0.7, max: 0.7 });
      });
      F.sfx("shield");
    } else if (skillId === "heal") {
      if (bt.elixir < 4) return;
      bt.elixir -= 4;
      bt.fx.push({ kind: "ring", gx: m.gx + 0.5, gy: m.gy + 0.5, life: 0.75, max: 0.75, rad: 150, col: "#6bf5c8" });
      bt.units.forEach(function (u) {
        var h = Math.round(u.maxHp * 0.45);
        u.hp = Math.min(u.maxHp, u.hp + h);
        bt.fx.push({ kind: "txt", gx: u.gx, gy: u.gy, txt: "+" + h, col: "#7ef5c8", life: 0.7, max: 0.7 });
      });
      var mHp = bt.bHp[m.uid];
      if (mHp) mHp.hp = Math.min(mHp.max, mHp.hp + Math.round(mHp.max * 0.18));
      F.sfx("water");
    }
    syncBattleHud();
  }

  function renderBattleCards() {
    var tray = $("cardTray");
    var html = D.SOLDIER_ORDER.map(function (id) {
      var u = D.SOLDIERS[id], info = L.u[id] || { n: id };
      var owned = (sv.soldiers[id] || 0) > 0;
      return '<button class="deploy-card" type="button" data-dep="' + id + '" ' + (!owned ? 'disabled' : '') + '>' +
        '<span class="ic">' + u.icon + '</span><span class="nm">' + F.esc(info.n.split(" ")[0]) + '</span><span class="cost">💧' + u.cost + '</span></button>';
    }).join("");
    html += '<button class="deploy-card skill" type="button" data-sk="shield"><span class="ic">✨</span><span class="nm">' + F.esc(L.skillShield.split(" ")[0]) + '</span><span class="cost">💧3</span></button>';
    html += '<button class="deploy-card skill" type="button" data-sk="heal"><span class="ic">💚</span><span class="nm">' + F.esc(L.skillHeal.split(" ")[0]) + '</span><span class="cost">💧4</span></button>';
    tray.innerHTML = html;
    tray.querySelectorAll("[data-dep]").forEach(function (b) { b.onclick = function () { deployCard(b.getAttribute("data-dep")); }; });
    tray.querySelectorAll("[data-sk]").forEach(function (b) { b.onclick = function () { castSkill(b.getAttribute("data-sk")); }; });
  }

  function syncBattleHud() {
    if (!bt) return;
    $("bStgTitle").textContent = "⚔️ " + L.stage + " " + bt.stg.id;
    $("bWaveInfo").textContent = L.wave + " " + bt.wave + "/" + bt.stg.waves + " · " + (bt.enemies.length + bt.queue.length);
    $("bRetreat").textContent = L.retreat;
    $("bSpd").textContent = bt.speed + "x";
    var m = getMosque(), mh = bt.bHp[m.uid] || { hp: 1, max: 1 };
    var pct = Math.max(0, Math.round(mh.hp / mh.max * 100));
    $("bMasjidLbl").textContent = "🕌 " + L.masjidHp;
    $("bMasjidBar").style.width = pct + "%";
    $("bMasjidVal").textContent = pct + "%";

    // Boss HP bar
    var boss = null;
    for (var i = 0; i < bt.enemies.length; i++) if (bt.enemies[i].type === "boss") boss = bt.enemies[i];
    $("bBossRow").hidden = !boss;
    if (boss) {
      $("bBossLbl").textContent = "👑 " + L.e.boss;
      $("bBossBar").style.width = Math.max(0, Math.round(boss.hp / boss.maxHp * 100)) + "%";
    }

    // Elixir bar & card affordability
    $("bElixirTxt").textContent = "💧 " + Math.floor(bt.elixir) + "/" + bt.maxElixir;
    $("bElixirBar").style.width = Math.round(bt.elixir / bt.maxElixir * 100) + "%";
    $("cardTray").querySelectorAll("[data-dep]").forEach(function (b) {
      var id = b.getAttribute("data-dep"), owned = (sv.soldiers[id] || 0) > 0;
      b.disabled = !owned || bt.elixir < D.SOLDIERS[id].cost;
    });
    $("cardTray").querySelectorAll("[data-sk]").forEach(function (b) {
      var cost = b.getAttribute("data-sk") === "shield" ? 3 : 4;
      b.disabled = bt.elixir < cost;
    });
  }

  function updateBattle(dt) {
    if (!bt || bt.over) return;
    var stepDt = dt * bt.speed;
    bt.elixir = Math.min(bt.maxElixir, bt.elixir + stepDt * 0.95);

    // Spawn enemies from wave queue
    if (bt.queue.length > 0) {
      var next = bt.queue[0];
      if (next.w > bt.wave && bt.enemies.length === 0) bt.wave = next.w;
      if (next.w <= bt.wave) {
        bt.spawnT -= stepDt;
        if (bt.spawnT <= 0) {
          bt.queue.shift();
          spawnEnemy(next.type);
          bt.spawnT = bt.queue.length && bt.queue[0].w === bt.wave ? 0.85 : 1.4;
        }
      }
    }

    // Watchtowers & Healing Springs auto-act!
    sv.buildings.forEach(function (b) {
      var bh = bt.bHp[b.uid]; if (!bh || bh.hp <= 0) return;
      var def = D.BUILDINGS[b.type], lv = b.lv || 1;
      bh.cd = Math.max(0, bh.cd - stepDt);
      if (b.type === "tower" && bh.cd <= 0 && bt.enemies.length) {
        var best = null, bd = def.rng[lv - 1];
        bt.enemies.forEach(function (e) {
          var d = Math.hypot(e.gx - (b.gx + 0.5), e.gy - (b.gy + 0.5));
          if (d <= bd) { bd = d; best = e; }
        });
        if (best) {
          bh.cd = def.rate;
          bt.projs.push({ gx: b.gx + 0.5, gy: b.gy + 0.5, tx: best.gx, ty: best.gy, target: best, dmg: def.atk[lv - 1], col: "#ffe680", spd: 6.5, r: 3.4 });
        }
      } else if (b.type === "spring" && bh.cd <= 0 && bt.units.length) {
        bh.cd = 1.6;
        var rng = def.rng[lv - 1], healAmt = def.heal[lv - 1];
        var healed = false;
        bt.units.forEach(function (u) {
          if (u.hp < u.maxHp && Math.hypot(u.gx - (b.gx + 0.5), u.gy - (b.gy + 0.5)) <= rng) {
            u.hp = Math.min(u.maxHp, u.hp + healAmt);
            bt.fx.push({ kind: "txt", gx: u.gx, gy: u.gy, txt: "+" + healAmt, col: "#7ef5c8", life: 0.6, max: 0.6 });
            healed = true;
          }
        });
        if (healed) bt.fx.push({ kind: "ring", gx: b.gx + 0.5, gy: b.gy + 0.5, life: 0.5, max: 0.5, rad: 38, col: "#6bf5c8" });
      }
    });

    // Soldier AI
    bt.units.forEach(function (u) {
      u.cd = Math.max(0, u.cd - stepDt);
      u.atkFx = Math.max(0, u.atkFx - stepDt * 3.5);
      u.hitFx = Math.max(0, u.hitFx - stepDt * 4);
      if (u.healer) {
        // Heal most injured ally
        var low = null, lowR = 0.99;
        bt.units.forEach(function (a) {
          var r = a.hp / a.maxHp;
          if (r < lowR) { lowR = r; low = a; }
        });
        if (low) {
          var d = Math.hypot(low.gx - u.gx, low.gy - u.gy);
          if (d <= u.rng) {
            if (u.cd <= 0) {
              u.cd = u.rate; u.atkFx = 1;
              low.hp = Math.min(low.maxHp, low.hp + u.atk);
              bt.fx.push({ kind: "txt", gx: low.gx, gy: low.gy, txt: "+" + u.atk, col: "#ffe680", life: 0.6, max: 0.6 });
            }
          } else {
            u.gx += ((low.gx - u.gx) / d) * u.spd * stepDt;
            u.gy += ((low.gy - u.gy) / d) * u.spd * stepDt;
          }
          return;
        }
      }
      // Target nearest enemy
      var target = null, td = 99;
      bt.enemies.forEach(function (e) {
        var d = Math.hypot(e.gx - u.gx, e.gy - u.gy);
        if (d < td) { td = d; target = e; }
      });
      if (!target) return;
      u.dirX = target.gx >= u.gx ? 1 : -1;
      if (td <= u.rng) {
        if (u.cd <= 0) {
          u.cd = u.rate; u.atkFx = 1;
          if (u.rng > 1.2) {
            bt.projs.push({ gx: u.gx, gy: u.gy, tx: target.gx, ty: target.gy, target: target, dmg: u.atk, splash: u.splash, col: u.splash ? "#6bf0ff" : "#fff1a8", spd: 6.2, r: u.splash ? 4.5 : 3 });
          } else {
            target.hp -= u.atk; target.hitFx = 0.2;
            bt.fx.push({ kind: "txt", gx: target.gx, gy: target.gy, txt: "-" + u.atk, col: "#ffffff", life: 0.55, max: 0.55 });
          }
        }
      } else {
        u.gx += ((target.gx - u.gx) / td) * u.spd * stepDt;
        u.gy += ((target.gy - u.gy) / td) * u.spd * stepDt;
      }
    });

    // Enemy AI (targets nearby soldiers, then blocking walls/defenses, then Central Masjid!)
    var mosque = getMosque();
    bt.enemies.forEach(function (e) {
      e.cd = Math.max(0, e.cd - stepDt);
      e.hitFx = Math.max(0, e.hitFx - stepDt * 4);
      if (e.slamT > 0) e.slamT = Math.max(0, e.slamT - stepDt * 1.4);

      var tgtUnit = null, ud = 1.65;
      bt.units.forEach(function (u) {
        var d = Math.hypot(u.gx - e.gx, u.gy - e.gy);
        if (d < ud) { ud = d; tgtUnit = u; }
      });
      if (tgtUnit) {
        if (ud <= e.rng) {
          if (e.cd <= 0) {
            e.cd = e.rate; tgtUnit.hp -= e.atk; tgtUnit.hitFx = 0.2;
            if (e.type === "boss") e.slamT = 1;
            bt.fx.push({ kind: "txt", gx: tgtUnit.gx, gy: tgtUnit.gy, txt: "-" + e.atk, col: "#ff8c8c", life: 0.55, max: 0.55 });
          }
        } else {
          e.gx += ((tgtUnit.gx - e.gx) / ud) * e.spd * stepDt;
          e.gy += ((tgtUnit.gy - e.gy) / ud) * e.spd * stepDt;
        }
        return;
      }

      // Check blocking walls/towers along path, else march to Central Masjid
      var tgtB = mosque, bd = Math.hypot(mosque.gx + 0.5 - e.gx, mosque.gy + 0.5 - e.gy);
      sv.buildings.forEach(function (b) {
        var bh = bt.bHp[b.uid];
        if (!bh || bh.hp <= 0 || b.uid === mosque.uid) return;
        if (b.type !== "wall" && b.type !== "tower" && b.type !== "gate") return;
        var d = Math.hypot(b.gx + 0.5 - e.gx, b.gy + 0.5 - e.gy);
        if (d < 1.35 && d < bd) { bd = d; tgtB = b; }
      });
      if (bd <= e.rng + 0.25) {
        if (e.cd <= 0) {
          e.cd = e.rate;
          var tbh = bt.bHp[tgtB.uid];
          if (tbh) tbh.hp = Math.max(0, tbh.hp - e.atk);
          if (e.type === "boss") e.slamT = 1;
          bt.fx.push({ kind: "txt", gx: tgtB.gx + 0.5, gy: tgtB.gy + 0.5, txt: "-" + e.atk, col: "#ffaa6b", life: 0.55, max: 0.55 });
        }
      } else {
        var dx = tgtB.gx + 0.5 - e.gx, dy = tgtB.gy + 0.5 - e.gy;
        e.gx += (dx / bd) * e.spd * stepDt;
        e.gy += (dy / bd) * e.spd * stepDt;
      }
    });

    // Projectiles
    bt.projs = bt.projs.filter(function (pr) {
      var tx = pr.target && pr.target.hp > 0 ? pr.target.gx : pr.tx;
      var ty = pr.target && pr.target.hp > 0 ? pr.target.gy : pr.ty;
      var dx = tx - pr.gx, dy = ty - pr.gy, d = Math.hypot(dx, dy);
      if (d < 0.25) {
        if (pr.splash) {
          bt.fx.push({ kind: "ring", gx: tx, gy: ty, life: 0.4, max: 0.4, rad: 38, col: "#6bf0ff" });
          bt.enemies.forEach(function (e) {
            if (Math.hypot(e.gx - tx, e.gy - ty) <= pr.splash) {
              e.hp -= pr.dmg; e.hitFx = 0.2;
              bt.fx.push({ kind: "txt", gx: e.gx, gy: e.gy, txt: "-" + pr.dmg, col: "#85f4ff", life: 0.55, max: 0.55 });
            }
          });
        } else if (pr.target && pr.target.hp > 0) {
          pr.target.hp -= pr.dmg; pr.target.hitFx = 0.2;
          bt.fx.push({ kind: "txt", gx: pr.target.gx, gy: pr.target.gy, txt: "-" + pr.dmg, col: "#ffe680", life: 0.55, max: 0.55 });
        }
        return false;
      }
      pr.gx += (dx / d) * pr.spd * stepDt;
      pr.gy += (dy / d) * pr.spd * stepDt;
      return true;
    });

    // Clean dead & update FX
    bt.units = bt.units.filter(function (u) { return u.hp > 0; });
    bt.enemies = bt.enemies.filter(function (e) { return e.hp > 0; });
    bt.fx = bt.fx.filter(function (f) { f.life -= stepDt; return f.life > 0; });

    // Check Win / Rest
    var mHp = bt.bHp[mosque.uid];
    if (mHp && mHp.hp <= 0) {
      endBattle(false);
    } else if (bt.queue.length === 0 && bt.enemies.length === 0) {
      endBattle(true);
    }
    syncBattleHud();
  }

  function endBattle(won) {
    if (!bt || bt.over) return;
    bt.over = true;
    var stg = bt.stg, mosque = getMosque(), mh = bt.bHp[mosque.uid] || { hp: 0, max: 1 };
    var ratio = mh.hp / mh.max;
    var stars = won ? (ratio >= 0.8 ? 3 : ratio >= 0.45 ? 2 : 1) : 0;
    var firstClear = won && !sv.stars[stg.id];
    var goldEarned = won ? (stg.rewardGold + (firstClear ? stg.firstBonus : 0)) : Math.round(stg.rewardGold * 0.35);

    sv.gold += goldEarned;
    if (won) {
      sv.stars[stg.id] = Math.max(sv.stars[stg.id] || 0, stars);
      if (stg.id >= sv.maxStage && sv.maxStage < 20) sv.maxStage = stg.id + 1;
      sv.daily.win1 = (sv.daily.win1 || 0) + 1;
      F.sfx("clear");
    } else {
      F.sfx("soft");
    }
    persist();

    var card = $("modalCard");
    card.innerHTML = (won ? '<div class="modal-stars">' + "★".repeat(stars) + "☆".repeat(3 - stars) + '</div>' : '<div class="modal-stars">🌙</div>') +
      '<h2>' + F.esc(won ? L.winTitle : L.restTitle) + '</h2>' +
      '<p>' + F.esc(won ? L.winSub : L.restSub) + '</p>' +
      '<div class="modal-reward">🪙 +' + goldEarned + (firstClear ? '  (' + F.esc(L.firstBonus) + '!)' : '') + '</div>' +
      '<div class="modal-btns">' +
        '<button class="item-btn sec" type="button" id="mBack">' + F.esc(L.backVillage) + '</button>' +
        '<button class="item-btn" type="button" id="mNext">' + F.esc(won && stg.id < 20 ? L.nextStage : L.goUpgrade) + '</button>' +
      '</div>';
    $("modalOv").hidden = false;
    $("mBack").onclick = function () { exitBattle(); };
    $("mNext").onclick = function () {
      if (won && stg.id < 20) { $("modalOv").hidden = true; selStage = stg.id + 1; startBattle(selStage); }
      else { exitBattle(); openSheet("soldiers"); }
    };
  }

  function exitBattle() {
    bt = null; mode = "view";
    $("modalOv").hidden = true;
    $("battleTop").hidden = true;
    $("battleDock").hidden = true;
    $("villageTop").hidden = false;
    $("villageDock").hidden = false;
    syncHud(); syncSelBar();
  }

  /* ---------- Offline Income Popup (up to 8 hours) ---------- */
  function checkOfflineIncome() {
    var elapsedMin = Math.floor((Date.now() - (sv.lastSeen || Date.now())) / 60000);
    if (elapsedMin < 10) return;
    var cappedMin = Math.min(480, elapsedMin);
    var earned = Math.max(15, Math.round((calcGoldPerMin() * cappedMin) * 0.15));
    var card = $("modalCard");
    card.innerHTML = '<div class="modal-stars">🕌✨</div><h2>' + F.esc(L.offlineTitle) + '</h2><p>' + F.esc(L.offlineSub) + '</p>' +
      '<div class="modal-reward">🪙 +' + earned + '</div>' +
      '<button class="item-btn" type="button" id="mClaimOff" style="padding:11px">' + F.esc(L.claim) + '</button>';
    $("modalOv").hidden = false;
    $("mClaimOff").onclick = function () {
      sv.gold += earned; persist(); syncHud();
      $("modalOv").hidden = true; F.sfx("coin");
    };
  }

  /* ---------- Passive live income every 4 seconds in village mode ---------- */
  setInterval(function () {
    if (mode === "battle") return;
    var gpm = calcGoldPerMin();
    sv.gold += gpm / 15;
    $("vGold").textContent = Math.floor(sv.gold);
  }, 4000);

  /* ---------- Wire Controls ---------- */
  $("bExit").onclick = function () { persist(); F.exit(); };
  $("bSfx").onclick = function () { F.setSfx(!F.sfxOn()); syncHud(); F.sfx("tap"); };
  $("bZIn").onclick = function () { cam.z = Math.min(1.45, cam.z + 0.12); };
  $("bZOut").onclick = function () { cam.z = Math.max(0.62, cam.z - 0.12); };
  $("bZReset").onclick = resetCam;
  $("bModeCancel").onclick = function () { setMode("view"); };
  $("todGroup").querySelectorAll("button").forEach(function (b) {
    b.onclick = function () { sv.tod = b.getAttribute("data-tod"); persist(); syncHud(); };
  });
  $("bOpenBuild").onclick = function () { openSheet("build"); };
  $("bOpenSoldiers").onclick = function () { openSheet("soldiers"); };
  $("bOpenMissions").onclick = function () { openSheet("missions"); };
  $("bOpenBattle").onclick = function () { openSheet("battle"); };
  $("bRetreat").onclick = exitBattle;
  $("bSpd").onclick = function () { if (!bt) return; bt.speed = bt.speed === 1 ? 2 : 1; syncBattleHud(); };

  /* ---------- Main Render Loop (Painter's Depth Sort) ---------- */
  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (mode === "battle") updateBattle(dt);
    else updateVillagers(dt);

    sv.buildings.forEach(function (b) { if (b.fxT && b.fxT > 0) b.fxT = Math.max(0, b.fxT - dt * 1.4); });

    A.drawSkyAndOasis(ctx, W, H, cam, sv.tod, now);
    var selB = selUid ? findB(selUid) : null;
    A.drawIslandGrid(ctx, cam, sv.tod, selB ? { gx: selB.gx, gy: selB.gy } : null, mode, function (gx, gy) { return canPlace(gx, gy, selUid); });

    // Collect depth-sorted drawables (buildings, villagers, soldiers, enemies)
    var list = [];
    sv.buildings.forEach(function (b) {
      if (bt && bt.bHp[b.uid] && bt.bHp[b.uid].hp <= 0 && b.type !== "mosque") return;
      list.push({ k: "b", d: b.gx + b.gy + (b.type === "path" ? -0.45 : 0), obj: b });
    });
    if (mode !== "battle") {
      villagers.forEach(function (v) { list.push({ k: "v", d: v.gx + v.gy - 0.1, obj: v }); });
    } else if (bt) {
      bt.units.forEach(function (u) { list.push({ k: "u", d: u.gx + u.gy, obj: u }); });
      bt.enemies.forEach(function (e) { list.push({ k: "e", d: e.gx + e.gy, obj: e }); });
    }
    list.sort(function (a, b) { return a.d - b.d; });

    list.forEach(function (it) {
      if (it.k === "b") A.drawBuilding(ctx, it.obj, cam, sv.tod, now, it.obj.uid === selUid, bt ? bt.bHp : null);
      else if (it.k === "v") A.drawVillager(ctx, it.obj, cam, now);
      else if (it.k === "u") A.drawSoldier(ctx, it.obj, cam, now);
      else if (it.k === "e") A.drawEnemy(ctx, it.obj, cam, now);
    });

    A.drawNightLights(ctx, sv.buildings, cam, sv.tod, now);
    if (bt) A.drawProjectilesAndFx(ctx, bt.projs, bt.fx, cam);

    requestAnimationFrame(loop);
  }

  syncHud();
  syncSelBar();
  checkOfflineIncome();
  requestAnimationFrame(loop);

  /* Test & screenshot hooks */
  window.__OV = {
    state: function () { return { gold: Math.floor(sv.gold), prosperity: calcProsperity(), buildings: sv.buildings.length, tod: sv.tod, mode: mode, maxStage: sv.maxStage, soldiers: sv.soldiers, battle: bt ? { stage: bt.stg.id, units: bt.units.length, enemies: bt.enemies.length, elixir: bt.elixir } : null }; },
    setTod: function (tod) { sv.tod = tod; syncHud(); },
    openSheet: openSheet,
    closeSheet: closeSheet,
    startBattle: startBattle,
    exitBattle: exitBattle,
    deploy: deployCard,
    castSkill: castSkill,
    selectBuilding: function (uid) { selUid = uid; syncSelBar(); },
    giveGold: function (n) { sv.gold += n; syncHud(); },
    upgradeMosque: function (lv) { var m = getMosque(); if (m) { m.lv = Math.min(4, lv); m.fxT = 1; syncHud(); } }
  };
})();

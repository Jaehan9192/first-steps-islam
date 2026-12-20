/* 오아시스 성채 마을 (Oasis Citadel Village) v9 — Core Engine
   Zoomed-in 8x8 illustrated village builder + Tap-to-Harvest coin dopamine loop + 1-Tap Quick Build +
   Floating Action Ring + True Clash Royale Tap-to-Drop Defense RPG!
   100% fixed rewards (no gacha/gambling), faceless characters, natural hazards, encouraging rest state only. */
(function () {
  "use strict";
  var F = window.FSG, D = window.OV_DATA, A = window.OV_ART;
  var $ = function (id) { return document.getElementById(id); };
  var L = D.I18N[F.lang] || D.I18N.en;
  var SAVE_KEY = "fs-oasis-v8";

  var audioCtx = null;
  function sfx(freq, dur, type, vol) {
    if (!F || !F.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || "sine"; o.frequency.value = freq || 520;
      g.gain.setValueAtTime(vol || 0.06, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (dur || 0.08));
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + (dur || 0.08));
    } catch (e) {}
  }


  var cv = $("cv"), ctx = cv.getContext("2d");
  var W = 390, H = 844, DPR = 1;
  var cam = { x: 195, y: 235, z: 1.15 };

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function defaultSave() {
    return {
      gridVersion: 18,
      gold: 280,
      tod: "day",
      nextUid: 50,
      buildings: D.starterBuildings(),
      soldiers: { shield: 1, archer: 1, healer: 0, tide: 0 },
      maxStage: 1,
      stars: {},
      milestones: {},
      claimedLessons: 0,
      guideStep: 0, // 0=harvest, 1=build, 2=battle, 3=done
      daily: { day: todayKey(), upgrade1: 0, build1: 0, win1: 0, quiz1: 0, claimed: {} },
      lastSeen: Date.now()
    };
  }

  // Mandatory spacing: at least 1 open tile between all non-path structures (orthogonal neighbours).
  function spacingOkIn(list, type, gx, gy, ignoreUid) {
    if (type === "path") return true;
    for (var i = 0; i < list.length; i++) {
      var o = list[i];
      if (o.uid === ignoreUid || o.type === "path") continue;
      if (Math.abs(o.gx - gx) + Math.abs(o.gy - gy) === 1) return false;
    }
    return true;
  }
  function tileFreeFor(list, gx, gy) {
    if (gx < 0 || gy < 0 || gx >= A.GRID || gy >= A.GRID) return false;
    if (D.isRoadTile(gx, gy) || (D.isPondTile && D.isPondTile(gx, gy))) return false;
    for (var i = 0; i < list.length; i++) if (list[i].gx === gx && list[i].gy === gy) return false;
    return true;
  }
  // Move any non-path building that touches another structure onto the nearest valid spaced tile.
  function enforceSpacing(buildings) {
    var placed = [], movers = [];
    var sorted = buildings.slice().sort(function (a, b) { return (a.type === "mosque" ? -1 : 0) - (b.type === "mosque" ? -1 : 0); });
    sorted.forEach(function (b) {
      if (b.type === "path" || spacingOkIn(placed, b.type, b.gx, b.gy, null)) placed.push(b);
      else movers.push(b);
    });
    movers.forEach(function (b) {
      var best = null, bd = 999;
      for (var y = 1; y < A.GRID - 1; y++) {
        for (var x = 1; x < A.GRID - 1; x++) {
          if (!tileFreeFor(placed, x, y) || !spacingOkIn(placed, b.type, x, y, null)) continue;
          var dd = Math.hypot(x - b.gx, y - b.gy) + Math.hypot(x - 7, y - 7) * 0.05;
          if (dd < bd) { bd = dd; best = { x: x, y: y }; }
        }
      }
      if (best) { b.gx = best.x; b.gy = best.y; }
      placed.push(b);
    });
    return buildings;
  }

  function migrateToGrid16(buildings, fromOldGrid) {
    var occ = {};
    var out = [];
    var overflow = [];
    buildings.forEach(function (b) {
      var gx = fromOldGrid ? b.gx + 4 : b.gx;
      var gy = fromOldGrid ? b.gy + 4 : b.gy;
      if (b.type === "mosque") { gx = 7; gy = 7; }
      if (gx >= 0 && gx < A.GRID && gy >= 0 && gy < A.GRID && !D.isRoadTile(gx, gy) && !(D.isPondTile && D.isPondTile(gx, gy)) && !occ[gx + "," + gy]) {
        b.gx = gx; b.gy = gy;
        occ[gx + "," + gy] = true;
        out.push(b);
      } else {
        overflow.push(b);
      }
    });
    overflow.forEach(function (b) {
      // Place on nearest open non-road tile near center (7,7)
      var best = null, bd = 999;
      for (var y = 2; y < A.GRID - 2; y++) {
        for (var x = 2; x < A.GRID - 2; x++) {
          if (!D.isRoadTile(x, y) && !(D.isPondTile && D.isPondTile(x, y)) && !occ[x + "," + y]) {
            var d = Math.hypot(x - 7, y - 7);
            if (d < bd) { bd = d; best = { x: x, y: y }; }
          }
        }
      }
      if (best) {
        b.gx = best.x; b.gy = best.y;
        occ[best.x + "," + best.y] = true;
        out.push(b);
      }
    });
    return out;
  }

  function loadSave() {
    try {
      var raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      if (raw && Array.isArray(raw.buildings) && raw.buildings.length) {
        var oldGrid = (raw.gridVersion || 0) < 16;
        raw.buildings = migrateToGrid16(raw.buildings, oldGrid);
        if ((raw.gridVersion || 0) < 18) {
          // v17 Era-1 starter camps that were never edited get the new airy v18 starter layout.
          var OLD_STARTER = { mosque: "7,7", bazaar: "9,5", tower: "6,9" };
          var untouched = raw.buildings.length === 7 && raw.buildings.every(function (b) {
            if (b.type === "tent") return (b.gx === 5 || b.gx === 11) && b.gy === 5;
            if (b.type === "wall") return (b.gx === 6 || b.gx === 8) && b.gy === 10;
            return OLD_STARTER[b.type] === b.gx + "," + b.gy;
          });
          if (untouched) {
            var fresh = D.starterBuildings();
            raw.buildings.forEach(function (b, i) { b.gx = fresh[i] ? fresh[i].gx : b.gx; b.gy = fresh[i] ? fresh[i].gy : b.gy; });
            // match by type rather than index to be safe
            var pool = fresh.slice();
            raw.buildings.forEach(function (b) {
              for (var k = 0; k < pool.length; k++) {
                if (pool[k].type === b.type) { b.gx = pool[k].gx; b.gy = pool[k].gy; pool.splice(k, 1); break; }
              }
            });
          }
          enforceSpacing(raw.buildings);
        }
        raw.gridVersion = 18;
        if (!raw.daily || raw.daily.day !== todayKey()) {
          raw.daily = { day: todayKey(), upgrade1: 0, build1: 0, win1: 0, quiz1: 0, claimed: {} };
        }
        if (typeof raw.guideStep !== "number") {
          raw.guideStep = Object.keys(raw.stars || {}).length > 0 ? 3 : 0;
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
  function hasSpacingConflict(gx, gy, type, ignoreUid) {
    return !spacingOkIn(sv.buildings, type, gx, gy, ignoreUid);
  }
  // type: building type being placed/moved (paths are exempt from the 1-tile alley rule)
  function canPlace(gx, gy, ignoreUid, type) {
    if (gx < 0 || gy < 0 || gx >= A.GRID || gy >= A.GRID) return false;
    if (D.isRoadTile(gx, gy)) return false;
    if (D.isPondTile && D.isPondTile(gx, gy)) return false;
    var ex = buildingAt(gx, gy);
    if (ex && ex.uid !== ignoreUid) return false;
    if (type && hasSpacingConflict(gx, gy, type, ignoreUid)) return false;
    return true;
  }
  // For quick-build tile taps: ok if ANY buildable type could go there (paths always can).
  function tileBlockedBySpacing(gx, gy) {
    return hasSpacingConflict(gx, gy, "tent", null);
  }
  function getMosque() {
    for (var i = 0; i < sv.buildings.length; i++) if (sv.buildings[i].type === "mosque") return sv.buildings[i];
    return sv.buildings[0];
  }
  function findB(uid) {
    for (var i = 0; i < sv.buildings.length; i++) if (sv.buildings[i].uid === uid) return sv.buildings[i];
    return null;
  }

  /* ---------- UI State ---------- */
  var mode = "view"; // "view" | "place" | "move" | "battle"
  var placeType = null;
  var selUid = null;
  var quickTile = null; // { gx, gy } when empty tile tapped
  var activeSheet = null;
  var buildCat = "village";
  var selStage = Math.min(20, sv.maxStage || 1);
  var toastTimer = null;
  var bossBannerTimer = null;
  var eraBannerTimer = null;

  function currentEraLabel() {
    var mq = getMosque();
    var idx = Math.max(0, Math.min(3, ((mq && mq.lv) || 1) - 1));
    return (L.eras && L.eras[idx]) || ("Era " + (idx + 1));
  }
  function showEraAdvanceBanner(eraLabel) {
    var eb = $("eraBanner");
    eb.textContent = (L.eraAdvance || "✨ {era}").replace("{era}", eraLabel);
    eb.hidden = false;
    clearTimeout(eraBannerTimer);
    eraBannerTimer = setTimeout(function () { eb.hidden = true; }, 3400);
  }

  // Village FX & Flying Harvest Coins
  var vFx = [];
  var flyingCoins = [];
  var harvestTimers = {}; // uid -> seconds accumulated
  var harvestReady = {};  // uid -> ready gold amount
  var harvestCombo = 0;

  // Prime starter Bazaar & Farm with ready coins immediately so players experience Tap-to-Harvest right away!
  sv.buildings.forEach(function (b) {
    var def = D.BUILDINGS[b.type];
    if (def && def.harvest) {
      if (b.type === "bazaar" || b.type === "farm" || b.type === "tent") {
        harvestReady[b.uid] = def.harvest[(b.lv || 1) - 1];
        harvestTimers[b.uid] = 0;
      } else {
        harvestTimers[b.uid] = Math.random() * (def.harvestSec * 0.5);
      }
    }
  });

  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function popGoldChip() {
    var chip = $("goldChip");
    chip.classList.remove("pop");
    void chip.offsetWidth;
    chip.classList.add("pop");
    setTimeout(function () { chip.classList.remove("pop"); }, 180);
  }

  /* ---------- Tap-to-Harvest Dopamine Loop ---------- */
  function spawnCoinFountain(b, amount) {
    var sc = A.isoToScreen(b.gx + 0.5, b.gy + 0.5, cam);
    var chipRect = $("goldChip").getBoundingClientRect();
    var appRect = $("app").getBoundingClientRect();
    var tx = (chipRect.left - appRect.left) + chipRect.width * 0.5;
    var ty = (chipRect.top - appRect.top) + chipRect.height * 0.5;

    var count = Math.min(9, Math.max(5, Math.round(amount / 6)));
    for (var i = 0; i < count; i++) {
      flyingCoins.push({
        sx: sc.x + (Math.random() - 0.5) * 18,
        sy: sc.y - 24 * cam.z + (Math.random() - 0.5) * 12,
        cx: sc.x + (Math.random() - 0.5) * 110,
        cy: Math.min(sc.y, ty) - 40 - Math.random() * 60,
        tx: tx, ty: ty,
        t: -i * 0.06,
        spd: 1.55 + Math.random() * 0.35
      });
    }
    vFx.push({ kind: "text", gx: b.gx + 0.5, gy: b.gy + 0.5, txt: "+🪙" + amount, col: "#ffe57a", t: 0.95, maxT: 0.95, big: true });
    vFx.push({ kind: "ring", gx: b.gx + 0.5, gy: b.gy + 0.5, col: "#ffd95c", rad: 38, t: 0.45, maxT: 0.45 });
    b._pop = 1;
  }

  function harvestBuilding(b) {
    var amt = harvestReady[b.uid];
    if (!amt || amt <= 0) return false;
    delete harvestReady[b.uid];
    harvestTimers[b.uid] = 0;
    sv.gold += amt;
    harvestCombo = Math.min(8, harvestCombo + 1);
    sfx(580 + harvestCombo * 55, 0.08, "triangle", 0.09);
    spawnCoinFountain(b, amt);
    popGoldChip();
    if (sv.guideStep === 0) sv.guideStep = 1;
    persist();
    syncHud();
    return true;
  }

  function harvestAll() {
    var total = 0;
    sv.buildings.forEach(function (b) {
      var amt = harvestReady[b.uid];
      if (amt && amt > 0) {
        total += amt;
        delete harvestReady[b.uid];
        harvestTimers[b.uid] = 0;
        spawnCoinFountain(b, amt);
      }
    });
    if (total > 0) {
      sv.gold += total;
      sfx(760, 0.10, "triangle", 0.10);
      popGoldChip();
      toast("🪙 +" + total + " " + L.harvested);
      if (sv.guideStep === 0) sv.guideStep = 1;
      persist();
      syncHud();
    }
  }

  function updateHarvest(dt) {
    var readyCount = 0, readySum = 0;
    sv.buildings.forEach(function (b) {
      if (b._pop && b._pop > 0) b._pop = Math.max(0, b._pop - dt * 3.2);
      var def = D.BUILDINGS[b.type];
      if (!def || !def.harvest) return;
      if (harvestReady[b.uid]) {
        readyCount++;
        readySum += harvestReady[b.uid];
      } else {
        harvestTimers[b.uid] = (harvestTimers[b.uid] || 0) + dt;
        if (harvestTimers[b.uid] >= def.harvestSec) {
          harvestTimers[b.uid] = 0;
          harvestReady[b.uid] = def.harvest[(b.lv || 1) - 1];
          readyCount++;
          readySum += harvestReady[b.uid];
        }
      }
    });
    var btn = $("harvestAllBtn");
    if (mode === "view" && readyCount >= 2 && !quickTile) {
      btn.textContent = "🪙 " + L.harvestAll + " (+" + readySum + ")";
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  }

  /* ---------- Ambient Caravan Camels (Village Mode Only — near Oasis Pond & Bazaar) ---------- */
  var camels = [
    { gx: 8.6,  gy: 4.5, tx: 8.6,  ty: 4.5, wait: 1.5, spd: 0.34, dir: 1,  moving: false, ph: 0.4 },
    { gx: 10.6, gy: 5.5, tx: 10.6, ty: 5.5, wait: 2.8, spd: 0.30, dir: -1, moving: false, ph: 2.1 },
    { gx: 8.8,  gy: 2.8, tx: 8.8,  ty: 2.8, wait: 0.8, spd: 0.32, dir: 1,  moving: false, ph: 4.0 }
  ];
  var CAMEL_SPOTS = [
    { gx: 8.5, gy: 4.4 }, { gx: 8.5, gy: 3.3 }, { gx: 10.5, gy: 5.5 },
    { gx: 11.4, gy: 4.6 }, { gx: 8.6, gy: 5.6 }, { gx: 9.6, gy: 2.6 }
  ];
  function updateCamels(dt) {
    camels.forEach(function (cm) {
      var dx = cm.tx - cm.gx, dy = cm.ty - cm.gy, dist = Math.hypot(dx, dy);
      if (dist < 0.12) {
        cm.moving = false;
        cm.wait -= dt;
        if (cm.wait <= 0) {
          var sp = CAMEL_SPOTS[Math.floor(Math.random() * CAMEL_SPOTS.length)];
          cm.tx = sp.gx + (Math.random() - 0.5) * 0.4;
          cm.ty = sp.gy + (Math.random() - 0.5) * 0.4;
          cm.wait = 2.5 + Math.random() * 3.5;
        }
      } else {
        cm.moving = true;
        cm.dir = (dx - dy) >= 0 ? 1 : -1;
        cm.gx += (dx / dist) * cm.spd * dt;
        cm.gy += (dy / dist) * cm.spd * dt;
      }
    });
  }

  /* ---------- Strolling Faceless Villagers ---------- */
  var villagers = [];
  var ROBES = ["#f5eedc", "#2e7d68", "#355c8a", "#c47d3b", "#8a4b63"];
  var SCARVES = ["#ffe680", "#ffffff", "#85e8d8", "#f0b86e"];
  function syncVillagers() {
    var target = Math.min(10, 3 + countType("house") * 2);
    while (villagers.length < target) {
      var idx = villagers.length;
      villagers.push({
        gx: 4.5 + Math.random() * 6, gy: 4.5 + Math.random() * 6,
        tx: 4.5 + Math.random() * 6, ty: 4.5 + Math.random() * 6,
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
        v.tx = Math.max(0.5, Math.min(A.GRID - 0.5, (b ? b.gx : 3.5) + 0.5 + (Math.random() - 0.5) * 1.4));
        v.ty = Math.max(0.5, Math.min(A.GRID - 0.5, (b ? b.gy : 3.5) + 0.5 + (Math.random() - 0.5) * 1.4));
      } else {
        v.gx += (dx / dist) * v.spd * dt;
        v.gy += (dy / dist) * v.spd * dt;
      }
    });
  }

  /* ---------- Locked 16x16 Camera: auto-fitted, rock-steady (no pan / pinch / wheel / zoom rail) ---------- */
  function fitOverview() {
    // Full 16x16 desert plateau overview: all 3 outer raid gates + central oasis, centered between HUD and dock.
    var topPad = 128, botPad = 176;
    var availH = Math.max(260, H - topPad - botPad);
    var zFit = Math.min((W - 10) / (A.GRID * A.TW), availH / (A.GRID * A.TH + 60));
    cam.z = Math.max(0.34, Math.min(0.72, zFit));
    cam.x = W * 0.5;
    cam.y = topPad + 30 * cam.z + (availH - (A.GRID * A.TH + 30) * cam.z) * 0.5;
  }
  function resetCam() { fitOverview(); }
  function fit() {
    var rect = $("app").getBoundingClientRect();
    W = Math.max(320, rect.width); H = Math.max(520, rect.height);
    DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    resetCam();
  }
  window.addEventListener("resize", fit);

  // Locked camera: pointer only detects taps (small finger jitter tolerated); the map never moves.
  var drag = { active: false, moved: false, sx: 0, sy: 0, id: null };
  var hoverTile = null;
  cv.addEventListener("pointerdown", function (e) {
    if (drag.active) return;
    drag.active = true; drag.moved = false; drag.id = e.pointerId;
    drag.sx = e.clientX; drag.sy = e.clientY;
  });
  cv.addEventListener("pointermove", function (e) {
    var rect = cv.getBoundingClientRect();
    hoverTile = A.screenToIso(e.clientX - rect.left, e.clientY - rect.top, cam);
    if (!drag.active || e.pointerId !== drag.id) return;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 14) drag.moved = true;
  });
  cv.addEventListener("pointerup", function (e) {
    if (!drag.active || e.pointerId !== drag.id) return;
    drag.active = false;
    if (!drag.moved) handleCanvasTap(e.clientX, e.clientY);
  });
  cv.addEventListener("pointercancel", function () { drag.active = false; });

  function handleCanvasTap(clientX, clientY) {
    var rect = cv.getBoundingClientRect();
    var lx = clientX - rect.left, ly = clientY - rect.top;
    var t = A.screenToIso(lx, ly, cam);

    // 1. TRUE Clash Royale Tap-to-Drop Deployment in Battle Mode!
    if (mode === "battle") {
      if (battle && battle.selectedCard) {
        var gx = Math.max(0.4, Math.min(A.GRID - 0.4, t.gx + 0.5));
        var gy = Math.max(0.4, Math.min(A.GRID - 0.4, t.gy + 0.5));
        deployCardAt(battle.selectedCard, gx, gy);
      }
      return;
    }

    // 2. Check Floating Coin Bubble hit first (generous tap radius!)
    if (mode === "view") {
      for (var i = 0; i < sv.buildings.length; i++) {
        var cb = sv.buildings[i];
        if (cb._coinHit && Math.hypot(lx - cb._coinHit.x, ly - cb._coinHit.y) <= cb._coinHit.r) {
          harvestBuilding(cb);
          return;
        }
      }
    }

    if (t.gx < 0 || t.gy < 0 || t.gx >= A.GRID || t.gy >= A.GRID) {
      selUid = null; quickTile = null;
      syncFloatRing(); syncQuickBuild();
      return;
    }

    // 3. Place mode (from full Build sheet)
    if (mode === "place" && placeType) {
      if (!canPlace(t.gx, t.gy, null, placeType)) {
        toast(tileBlockedBySpacing(t.gx, t.gy) && !buildingAt(t.gx, t.gy) && placeType !== "path" && !D.isRoadTile(t.gx, t.gy) ? L.gapRule : L.placeHint);
        return;
      }
      placeBuildingOnTile(placeType, t.gx, t.gy);
      return;
    }

    // 4. Move mode
    if (mode === "move" && selUid) {
      var mb = findB(selUid);
      if (mb && !canPlace(t.gx, t.gy, mb.uid, mb.type)) {
        if (!buildingAt(t.gx, t.gy) && hasSpacingConflict(t.gx, t.gy, mb.type, mb.uid)) toast(L.gapRule);
        return;
      }
      if (mb) {
        mb.gx = t.gx; mb.gy = t.gy; mb._pop = 1;
        vFx.push({ kind: "dust", gx: t.gx + 0.5, gy: t.gy + 0.5, col: "#ffe6a3", t: 0.45, maxT: 0.45 });
        sfx(520, 0.06, "triangle", 0.08);
        setMode("view"); persist(); syncFloatRing();
      }
      return;
    }

    // 5. Tap existing building -> Harvest if coin ready, otherwise show Floating Action Ring!
    var b = buildingAt(t.gx, t.gy);
    if (b) {
      quickTile = null; syncQuickBuild();
      if (harvestReady[b.uid]) {
        harvestBuilding(b);
        return;
      }
      b._pop = 1;
      selUid = (selUid === b.uid) ? null : b.uid;
      sfx(460, 0.04, "sine", 0.06);
      syncFloatRing();
      return;
    }

    // 6. Tap ANY empty non-road tile -> Open Dead-Simple 1-Tap Quick-Build Tray right there!
    selUid = null; syncFloatRing();
    if (D.isRoadTile(t.gx, t.gy) || (D.isPondTile && D.isPondTile(t.gx, t.gy))) { toast(L.roadBlocked); quickTile = null; syncQuickBuild(); return; }
    quickTile = (quickTile && quickTile.gx === t.gx && quickTile.gy === t.gy) ? null : { gx: t.gx, gy: t.gy };
    if (quickTile && tileBlockedBySpacing(t.gx, t.gy)) toast(L.gapRule);
    sfx(420, 0.04, "sine", 0.05);
    syncQuickBuild();
  }

  function placeBuildingOnTile(type, gx, gy) {
    if (!canPlace(gx, gy, null, type)) {
      toast(!buildingAt(gx, gy) && hasSpacingConflict(gx, gy, type, null) ? L.gapRule : L.placeHint);
      return;
    }
    var def = D.BUILDINGS[type];
    var cost = def.cost[0];
    if (sv.gold < cost) { toast(L.needGold); setMode("view"); return; }
    if (countType(type) >= def.max) { toast(L.maxCount); setMode("view"); return; }
    sv.gold -= cost;
    var nb = { uid: sv.nextUid++, type: type, gx: gx, gy: gy, lv: 1, _pop: 1 };
    sv.buildings.push(nb);
    sv.daily.build1 = (sv.daily.build1 || 0) + 1;
    if (sv.guideStep < 2) sv.guideStep = 2;
    vFx.push({ kind: "dust", gx: gx + 0.5, gy: gy + 0.5, col: "#ffe8a6", t: 0.55, maxT: 0.55 });
    vFx.push({ kind: "ring", gx: gx + 0.5, gy: gy + 0.5, col: "#7cf5d2", rad: 42, t: 0.5, maxT: 0.5 });
    sfx(640, 0.09, "triangle", 0.10);
    syncVillagers();
    quickTile = null;
    syncQuickBuild();
    setMode("view");
    persist(); syncHud();
  }

  /* ---------- HUD, Guide Banner, Floating Action Ring, 1-Tap Quick-Build ---------- */
  function setMode(m, pType) {
    mode = m; placeType = pType || null;
    var mb = $("modeBanner");
    if (m === "place" || m === "move") {
      mb.hidden = false;
      $("modeTxt").textContent = m === "place" ? L.placeHint : L.moveHint;
    } else mb.hidden = true;
  }

  function syncGuideBanner() {
    var gb = $("guideBanner");
    if (mode !== "view" || Object.keys(sv.stars || {}).length > 0 || sv.guideStep >= 3) {
      gb.hidden = true;
      return;
    }
    gb.hidden = false;
    gb.textContent = sv.guideStep === 0 ? L.guide1 : sv.guideStep === 1 ? L.guide2 : L.guide3;
  }

  function syncHud() {
    $("vGold").textContent = Math.floor(sv.gold).toLocaleString();
    $("vPros").textContent = calcProsperity().toLocaleString();
    $("vStg").textContent = Math.min(20, sv.maxStage || 1);
    if ($("eraPill")) $("eraPill").textContent = currentEraLabel();
    $("bSfx").textContent = F.sound ? "🔊" : "🔇";
    Array.prototype.forEach.call($("todGroup").children, function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.tod === sv.tod ? "true" : "false");
    });
    syncGuideBanner();
  }

  function positionFloatRing() {
    var ring = $("floatRing");
    var b = selUid ? findB(selUid) : null;
    if (!b || mode !== "view") { ring.hidden = true; return; }
    var sc = A.isoToScreen(b.gx + 0.5, b.gy + 0.5, cam);
    var left = Math.max(126, Math.min(W - 126, sc.x));
    var top = sc.y - 54 * cam.z;
    if (top < 158) {
      ring.classList.add("below");
      top = Math.min(H - 180, sc.y + 26 * cam.z);
    } else {
      ring.classList.remove("below");
    }
    ring.style.left = left + "px";
    ring.style.top = top + "px";
  }

  function syncFloatRing() {
    var ring = $("floatRing");
    var b = selUid ? findB(selUid) : null;
    if (!b || mode !== "view") { ring.hidden = true; return; }
    var def = D.BUILDINGS[b.type], info = L.b[b.type];
    var lv = b.lv || 1, nextCost = lv < def.maxLv ? def.cost[lv] : 0;
    $("frTitle").textContent = def.icon + " " + info.n + " Lv." + lv;
    var meta = [];
    if (def.hp[lv - 1]) meta.push("❤️" + def.hp[lv - 1]);
    if (def.prod[lv - 1]) meta.push("🪙" + def.prod[lv - 1] + "/m");
    if (def.atk) meta.push("⚔️" + def.atk[lv - 1]);
    if (def.heal) meta.push("💚+" + def.heal[lv - 1]);
    meta.push("✨" + def.beauty[lv - 1]);
    $("frMeta").textContent = meta.join(" · ");

    var upBtn = $("bFrUp");
    if (lv >= def.maxLv) { upBtn.textContent = L.maxLv; upBtn.disabled = true; }
    else { upBtn.textContent = "⬆️ 🪙" + nextCost; upBtn.disabled = sv.gold < nextCost; }
    $("bFrMove").textContent = "↔ " + L.move;
    var sellBtn = $("bFrSell");
    sellBtn.textContent = "💰 " + L.sell;
    sellBtn.disabled = !!def.core;
    ring.hidden = false;
    positionFloatRing();
  }

  function syncQuickBuild() {
    var qb = $("quickBuild");
    if (!quickTile || mode !== "view") { qb.hidden = true; return; }
    $("qbTitle").textContent = "🏗️ " + L.quickBuildTitle;
    var strip = $("qbStrip");
    strip.innerHTML = "";
    D.QUICK_BUILD_ORDER.forEach(function (id) {
      var def = D.BUILDINGS[id], info = L.b[id];
      var cnt = countType(id), cost = def.cost[0];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qb-item";
      btn.disabled = cnt >= def.max || sv.gold < cost || !canPlace(quickTile.gx, quickTile.gy, null, id);
      var thumb = def.sprite
        ? '<img src="' + def.sprite + '" alt="">'
        : '<div class="qb-ico">' + def.icon + '</div>';
      btn.innerHTML = thumb + '<span>' + info.n + '</span><small>🪙 ' + cost + '</small>';
      btn.onclick = function () {
        if (quickTile) placeBuildingOnTile(id, quickTile.gx, quickTile.gy);
      };
      strip.appendChild(btn);
    });
    qb.hidden = false;
  }

  /* ---------- Bottom Sheets (Build / Soldiers / Missions / Stage Select) ---------- */
  function openSheet(name) {
    activeSheet = name;
    selUid = null; quickTile = null;
    syncFloatRing(); syncQuickBuild();
    $("sheetOv").hidden = false;
    renderSheet();
  }
  function closeSheet() {
    activeSheet = null;
    $("sheetOv").hidden = true;
  }

  function renderSheet() {
    var body = $("sheetBody"); body.innerHTML = "";
    if (activeSheet === "build") {
      $("sheetTitle").textContent = "🏗 " + L.tabBuild;
      var tabs = document.createElement("div"); tabs.className = "cat-tabs";
      [["village", L.catVillage], ["decor", L.catDecor], ["defense", L.catDefense]].forEach(function (pair) {
        var bt = document.createElement("button"); bt.type = "button"; bt.className = "cat-btn";
        bt.textContent = pair[1]; bt.setAttribute("aria-selected", buildCat === pair[0] ? "true" : "false");
        bt.onclick = function () { buildCat = pair[0]; renderSheet(); };
        tabs.appendChild(bt);
      });
      body.appendChild(tabs);

      var grid = document.createElement("div"); grid.className = "card-grid"; grid.style.marginTop = "8px";
      D.BUILD_ORDER.forEach(function (id) {
        var def = D.BUILDINGS[id]; if (def.cat !== buildCat || def.core) return;
        var info = L.b[id], cnt = countType(id), cost = def.cost[0];
        var card = document.createElement("div"); card.className = "item-card";
        var visual = def.sprite
          ? '<img class="item-thumb" src="' + def.sprite + '" alt="">'
          : '<div class="item-ico">' + def.icon + '</div>';
        card.innerHTML =
          '<div class="item-top">' + visual +
            '<div><div class="item-name">' + info.n + '</div><div class="item-sub">' + cnt + '/' + def.max + ' · ✨+' + def.beauty[0] + '</div></div></div>' +
          '<div class="item-desc">' + info.d + '</div>';
        var cta = document.createElement("button"); cta.type = "button"; cta.className = "item-cta";
        cta.textContent = cnt >= def.max ? L.maxCount : (L.build + " · 🪙 " + cost);
        cta.disabled = cnt >= def.max || sv.gold < cost;
        cta.onclick = function () { closeSheet(); setMode("place", id); };
        card.appendChild(cta); grid.appendChild(card);
      });
      body.appendChild(grid);
    } else if (activeSheet === "soldiers") {
      $("sheetTitle").textContent = "🛡 " + L.tabSoldiers;
      var buffPct = Math.round(calcBarracksBuff() * 100);
      if (buffPct > 0) {
        var bn = document.createElement("div");
        bn.style.cssText = "font-size:12px;color:#8ee8d8;font-weight:800;margin-bottom:8px";
        bn.textContent = "⚔️ " + L.b.barracks.n + " +" + buffPct + "% HP / ATK";
        body.appendChild(bn);
      }
      var sGrid = document.createElement("div"); sGrid.className = "card-grid";
      D.SOLDIER_ORDER.forEach(function (id) {
        var def = D.SOLDIERS[id], info = L.u[id], lv = sv.soldiers[id] || 0;
        var st = D.soldierStats(id, Math.max(1, lv));
        var card = document.createElement("div"); card.className = "item-card";
        card.innerHTML =
          '<div class="item-top">' + (def.sprite ? '<img class="item-thumb unit" src="' + def.sprite + '" alt="">' : '<div class="item-ico">' + def.icon + '</div>') +
            '<div><div class="item-name">' + info.n + (lv > 0 ? ' Lv.' + lv : '') + '</div>' +
            '<div class="item-sub">' + info.r + ' · 💧' + def.cost + '</div></div></div>' +
          '<div class="item-desc">' + info.d + '</div>' +
          '<div class="item-sub">❤️ ' + st.hp + ' · ⚔️ ' + st.atk + '</div>';
        var cta = document.createElement("button"); cta.type = "button"; cta.className = "item-cta";
        if (lv === 0) {
          cta.textContent = L.hire + " · 🪙 " + def.hireGold;
          cta.disabled = sv.gold < def.hireGold;
          cta.onclick = function () {
            if (sv.gold < def.hireGold) return;
            sv.gold -= def.hireGold; sv.soldiers[id] = 1;
            sfx(660, 0.09, "triangle", 0.1);
            persist(); syncHud(); renderSheet();
          };
        } else if (lv >= 10) {
          cta.textContent = L.maxLv; cta.disabled = true;
        } else {
          cta.textContent = L.lvUp + " Lv." + (lv + 1) + " · 🪙 " + st.upGold;
          cta.disabled = sv.gold < st.upGold;
          cta.onclick = function () {
            if (sv.gold < st.upGold) return;
            sv.gold -= st.upGold; sv.soldiers[id] = lv + 1;
            sfx(720, 0.08, "triangle", 0.09);
            persist(); syncHud(); renderSheet();
          };
        }
        card.appendChild(cta); sGrid.appendChild(card);
      });
      body.appendChild(sGrid);
    } else if (activeSheet === "missions") {
      $("sheetTitle").textContent = "📜 " + L.tabMissions;
      var qBox = document.createElement("div"); qBox.className = "stage-info";
      qBox.innerHTML = '<b style="color:#f6cc58;font-size:13px">📚 ' + L.quizTitle + '</b><small style="color:#e8d4aa;font-size:11.5px">' + L.quizDesc + '</small>';
      var qBtn = document.createElement("button"); qBtn.type = "button"; qBtn.className = "item-cta";
      qBtn.textContent = L.quizBtn;
      qBtn.onclick = function () {
        closeSheet();
        F.ask({}, function (ok) {
          var gain = ok ? 80 : 20;
          sv.gold += gain; sv.daily.quiz1 = (sv.daily.quiz1 || 0) + 1;
          toast(ok ? L.quizOk : L.quizMiss);
          persist(); syncHud();
        });
      };
      qBox.appendChild(qBtn); body.appendChild(qBox);

      var appDone = 0;
      try {
        var st = JSON.parse(localStorage.getItem("fs-v1") || "null");
        if (st && st.done) appDone = Object.keys(st.done).length;
      } catch (e) {}
      var unclaimed = Math.max(0, appDone - (sv.claimedLessons || 0));
      if (unclaimed > 0) {
        var lRow = document.createElement("div"); lRow.className = "m-row";
        lRow.innerHTML = '<div><b>🎓 ' + L.lessonBonusTitle + ' (' + unclaimed + ')</b><small>🪙 +' + (unclaimed * 60) + '</small></div>';
        var lBtn = document.createElement("button"); lBtn.type = "button"; lBtn.className = "m-btn";
        lBtn.textContent = L.claim;
        lBtn.onclick = function () {
          sv.gold += unclaimed * 60; sv.claimedLessons = appDone;
          sfx(780, 0.1, "triangle", 0.1);
          persist(); syncHud(); renderSheet();
        };
        lRow.appendChild(lBtn); body.appendChild(lRow);
      }

      var dh = document.createElement("div"); dh.style.cssText = "font-size:12.5px;font-weight:900;color:#f6cc58;margin:6px 0";
      dh.textContent = "☀️ " + L.dailyTitle; body.appendChild(dh);
      [["upgrade1", 70], ["build1", 60], ["win1", 90], ["quiz1", 75]].forEach(function (pair) {
        var k = pair[0], g = pair[1], done = (sv.daily[k] || 0) >= 1, cl = !!sv.daily.claimed[k];
        var row = document.createElement("div"); row.className = "m-row";
        row.innerHTML = '<div><b>' + L.m[k] + '</b><small>🪙 +' + g + '</small></div>';
        var bt = document.createElement("button"); bt.type = "button"; bt.className = "m-btn";
        bt.textContent = cl ? L.claimed : L.claim; bt.disabled = !done || cl;
        bt.onclick = function () {
          sv.daily.claimed[k] = true; sv.gold += g;
          sfx(740, 0.08, "triangle", 0.09); persist(); syncHud(); renderSheet();
        };
        row.appendChild(bt); body.appendChild(row);
      });

      var mh = document.createElement("div"); mh.style.cssText = "font-size:12.5px;font-weight:900;color:#7cf2dc;margin:10px 0 6px";
      mh.textContent = "✨ " + L.milestoneTitle; body.appendChild(mh);
      var pros = calcProsperity();
      D.MILESTONES.forEach(function (ms) {
        var cl = !!sv.milestones[ms.id], ok = pros >= ms.req;
        var row = document.createElement("div"); row.className = "m-row";
        row.innerHTML = '<div><b>✨ ' + L.prosperity + ' ' + ms.req + '</b><small>' + pros + '/' + ms.req + ' · 🪙 +' + ms.gold + '</small></div>';
        var bt = document.createElement("button"); bt.type = "button"; bt.className = "m-btn";
        bt.textContent = cl ? L.claimed : L.claim; bt.disabled = !ok || cl;
        bt.onclick = function () {
          sv.milestones[ms.id] = true; sv.gold += ms.gold;
          sfx(820, 0.1, "triangle", 0.1); persist(); syncHud(); renderSheet();
        };
        row.appendChild(bt); body.appendChild(row);
      });
    } else if (activeSheet === "battle") {
      $("sheetTitle").textContent = "⚔️ " + L.selectStage;
      var sg = document.createElement("div"); sg.className = "stage-grid";
      D.STAGES.forEach(function (st) {
        var unlocked = st.id <= (sv.maxStage || 1);
        var stars = sv.stars[st.id] || 0;
        var bt = document.createElement("button"); bt.type = "button";
        bt.className = "stg-btn" + (st.id === selStage ? " sel" : "") + (st.boss ? " boss" : "");
        bt.disabled = !unlocked;
        bt.innerHTML = '<span class="stg-num">' + (st.boss ? "👑" : "") + st.id + '</span><span class="stg-stars">' +
          (stars ? "★".repeat(stars) + "☆".repeat(3 - stars) : (unlocked ? "☆☆☆" : "🔒")) + '</span>';
        bt.onclick = function () { selStage = st.id; renderSheet(); };
        sg.appendChild(bt);
      });
      body.appendChild(sg);

      var cur = D.STAGES[selStage - 1];
      var first = !sv.stars[cur.id];
      var info = document.createElement("div"); info.className = "stage-info";
      info.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#f6cc58;font-size:14px">' +
          L.stage + ' ' + cur.id + (cur.boss ? ' · 👑 ' + L.bossTag : '') + '</b><span style="font-size:12px;color:#8ee8d8">' + L.wave + ' ' + cur.waves + '</span></div>' +
        '<div style="font-size:12px;color:#e8d4aa">🪙 ' + L.reward + ': <b>+' + cur.rewardGold + '</b>' +
          (first ? ' · <span style="color:#7cf2dc">' + L.firstBonus + ' +' + cur.firstBonus + '</span>' : '') + '</div>';
      var go = document.createElement("button"); go.type = "button"; go.className = "item-cta";
      go.textContent = "⚔️ " + L.startBattle;
      go.onclick = function () { closeSheet(); startBattle(cur.id); };
      info.appendChild(go);
      body.appendChild(info);
    }
  }

  /* ---------- TRUE CLASH ROYALE TAP-TO-DROP BATTLE ENGINE ---------- */
  var battle = null;

  function showBossBanner() {
    var bb = $("bossBanner");
    bb.textContent = L.bossAlert;
    bb.hidden = false;
    clearTimeout(bossBannerTimer);
    bossBannerTimer = setTimeout(function () { bb.hidden = true; }, 3200);
  }

  function startBattle(stageId) {
    var st = D.STAGES[stageId - 1];
    var bMap = {};
    sv.buildings.forEach(function (b) {
      var def = D.BUILDINGS[b.type], lv = b.lv || 1;
      var maxHp = def.hp[lv - 1] || 0;
      bMap[b.uid] = { b: b, def: def, hp: maxHp, maxHp: maxHp, cd: 0 };
    });
    battle = {
      stage: st,
      bMap: bMap,
      units: [],
      enemies: [],
      projs: [],
      fx: [],
      elixir: 5.5,
      maxElixir: 10,
      speed: 1,
      wave: 1,
      spawnQueue: [],
      spawnTimer: 0.6,
      uidSeq: 1,
      shieldBuff: 0,
      activeLanes: st.lanes || [0, 1, 2],
      selectedCard: "shield", // Pre-select Shield Guard so player can IMMEDIATELY tap the field!
      lastCardTap: { id: null, at: 0 },
      shakeT: 0,
      ended: false
    };
    enqueueWave(1);
    mode = "battle";
    selUid = null; quickTile = null;
    syncFloatRing(); syncQuickBuild();
    $("villageTop").hidden = true;
    $("villageDock").hidden = true;
    $("harvestAllBtn").hidden = true;
    $("battleTop").hidden = false;
    $("battleDock").hidden = false;
    $("bHint").textContent = L.tapTileDeploy;
    $("bSpd").textContent = "1x";
    fitOverview();
    renderBattleCards();
    syncBattleHud();

    // Auto-deploy 2 starting defenders near the Central Masjid
    var mq = getMosque();
    spawnSoldier("shield", mq.gx + 0.5, Math.min(A.GRID - 1.2, mq.gy + 1.5));
    if (sv.soldiers.archer > 0) spawnSoldier("archer", Math.max(1.2, mq.gx - 0.8), mq.gy + 1.2);
  }

  function enqueueWave(w) {
    var st = battle.stage;
    battle.wave = w;
    var n = Math.round(st.count * (w === st.waves ? 1.25 : 0.85));
    for (var i = 0; i < n; i++) {
      battle.spawnQueue.push(st.types[i % st.types.length]);
    }
    if (st.boss && w === st.waves) battle.spawnQueue.push("boss");
  }

  function spawnSoldier(type, gx, gy) {
    var lv = sv.soldiers[type] || 1;
    var st = D.soldierStats(type, lv);
    var def = D.SOLDIERS[type];
    var buff = 1 + calcBarracksBuff();
    battle.units.push({
      id: battle.uidSeq++, type: type,
      gx: gx, gy: gy,
      hp: Math.round(st.hp * buff), maxHp: Math.round(st.hp * buff),
      atk: Math.round(st.atk * buff), rng: st.rng, spd: st.spd, rate: st.rate,
      healer: !!def.healer, splash: def.splash || 0,
      color: def.color, accent: def.accent, cd: 0.15, _swing: 0, _flash: 0, _dir: 1
    });
    battle.fx.push({ kind: "ring", gx: gx, gy: gy, col: "#ffe57a", rad: 36, t: 0.45, maxT: 0.45 });
    battle.fx.push({ kind: "dust", gx: gx, gy: gy, col: "#7cf5d2", t: 0.4, maxT: 0.4 });
  }

  function spawnEnemy(type) {
    var sc = battle.stage.scale;
    var lanes = battle.activeLanes || [0, 1, 2];
    // Boss Armored War Elephant always marches dramatically down the wide South Road (lane 1)!
    var laneId = type === "boss" ? 1 : lanes[Math.floor(Math.random() * lanes.length)];
    var rd = D.ROADS[laneId] || D.ROADS[1];
    var gx = rd.gate.gx + (Math.random() - 0.5) * 0.25;
    var gy = rd.gate.gy + (Math.random() - 0.5) * 0.25;
    var base = type === "boss"
      ? { hp: 820, atk: 38, spd: 0.88, rng: 1.10, rate: 1.30 }
      : type === "ember"
      ? { hp: 180, atk: 25, spd: 1.12, rng: 0.85, rate: 1.10 }
      : type === "locust"
      ? { hp: 85,  atk: 14, spd: 2.05, rng: 0.78, rate: 0.78 }
      : { hp: 125, atk: 17, spd: 1.45, rng: 0.80, rate: 0.92 };
    battle.enemies.push({
      id: battle.uidSeq++, type: type, lane: laneId, gx: gx, gy: gy,
      hp: Math.round(base.hp * sc), maxHp: Math.round(base.hp * sc),
      atk: Math.round(base.atk * sc), spd: base.spd, rng: base.rng, rate: base.rate,
      cd: 0.4, _flash: 0, _swing: 0, _dir: -1
    });
    if (type === "boss") {
      battle.shakeT = 0.45;
      showBossBanner();
      sfx(180, 0.22, "sawtooth", 0.11);
    }
  }

  function deployCardAt(type, gx, gy) {
    if (!battle || battle.ended) return;
    var def = D.SOLDIERS[type];
    if (!sv.soldiers[type] || battle.elixir < def.cost) return;
    battle.elixir -= def.cost;
    spawnSoldier(type, gx, gy);
    sfx(600, 0.08, "triangle", 0.09);
    battle.fx.push({ kind: "text", gx: gx, gy: gy, txt: L.deployOk, col: "#ffe680", t: 0.75, maxT: 0.75 });
    renderBattleCards();
  }

  function autoDeployCard(type) {
    if (!battle || battle.ended) return;
    var mq = getMosque();
    var gx = mq.gx + 0.5, gy = mq.gy + 0.5;
    if (battle.enemies.length) {
      var e = battle.enemies[0];
      gx = mq.gx + 0.5 + (e.gx - (mq.gx + 0.5)) * 0.48;
      gy = mq.gy + 0.5 + (e.gy - (mq.gy + 0.5)) * 0.48;
    }
    deployCardAt(type, Math.max(0.6, Math.min(A.GRID - 0.6, gx)), Math.max(0.6, Math.min(A.GRID - 0.6, gy)));
  }

  function castSkill(skillId) {
    if (!battle || battle.ended) return;
    var cost = skillId === "shield" ? 3 : 4;
    if (battle.elixir < cost) return;
    battle.elixir -= cost;
    var mq = getMosque();
    if (skillId === "shield") {
      battle.shieldBuff = 5.5;
      battle.fx.push({ kind: "ring", gx: mq.gx + 0.5, gy: mq.gy + 0.5, col: "#ffd859", rad: 120, t: 0.85, maxT: 0.85 });
      battle.fx.push({ kind: "text", gx: mq.gx + 0.5, gy: mq.gy + 0.5, txt: "✨ " + L.skillShield, col: "#ffe680", t: 1.0, maxT: 1.0, big: true });
      sfx(700, 0.12, "triangle", 0.10);
    } else {
      battle.units.forEach(function (u) { u.hp = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * 0.48)); });
      Object.keys(battle.bMap).forEach(function (k) {
        var bm = battle.bMap[k];
        if (bm.maxHp > 0 && bm.hp > 0) bm.hp = Math.min(bm.maxHp, bm.hp + Math.round(bm.maxHp * 0.25));
      });
      battle.fx.push({ kind: "ring", gx: mq.gx + 0.5, gy: mq.gy + 0.5, col: "#6bf5cf", rad: 130, t: 0.9, maxT: 0.9 });
      battle.fx.push({ kind: "text", gx: mq.gx + 0.5, gy: mq.gy + 0.5, txt: "💧 " + L.skillHeal, col: "#7cf5d2", t: 1.0, maxT: 1.0, big: true });
      sfx(840, 0.13, "sine", 0.10);
    }
    renderBattleCards();
  }

  function renderBattleCards() {
    if (!battle) return;
    var tray = $("cardTray"); tray.innerHTML = "";
    D.SOLDIER_ORDER.forEach(function (id) {
      var def = D.SOLDIERS[id], lv = sv.soldiers[id] || 0;
      var bt = document.createElement("button"); bt.type = "button";
      var canAfford = lv > 0 && battle.elixir >= def.cost;
      bt.className = "u-card" + (canAfford ? " ready" : "") + (battle.selectedCard === id ? " selected" : "");
      bt.disabled = lv === 0;
      bt.innerHTML = (def.sprite ? '<img class="u-port" src="' + def.sprite + '" alt="">' : '<span class="ico">' + def.icon + '</span>') + '<span class="nm">' + (L.u[id].s || L.u[id].n) + '</span><span class="cs">💧' + def.cost + '</span>';
      bt.onclick = function () {
        var now = Date.now();
        if (battle.lastCardTap.id === id && now - battle.lastCardTap.at < 380) {
          // Double-tap card = smart front-line auto deploy!
          autoDeployCard(id);
          battle.lastCardTap = { id: null, at: 0 };
        } else {
          battle.selectedCard = id;
          battle.lastCardTap = { id: id, at: now };
          sfx(520, 0.04, "sine", 0.05);
          renderBattleCards();
        }
      };
      tray.appendChild(bt);
    });
    [["shield", "✨", L.skillShield, 3], ["heal", "💧", L.skillHeal, 4]].forEach(function (sk) {
      var bt = document.createElement("button"); bt.type = "button"; bt.className = "u-card skill";
      bt.disabled = battle.elixir < sk[3];
      bt.innerHTML = '<span class="ico">' + sk[1] + '</span><span class="nm">' + sk[2] + '</span><span class="cs">💧' + sk[3] + '</span>';
      bt.onclick = function () { castSkill(sk[0]); };
      tray.appendChild(bt);
    });
  }

  function syncBattleHud() {
    if (!battle) return;
    var mq = getMosque(), bm = battle.bMap[mq.uid];
    var ratio = bm && bm.maxHp ? Math.max(0, bm.hp / bm.maxHp) : 0;
    $("bStgTitle").textContent = L.stage + " " + battle.stage.id;
    $("bWaveInfo").textContent = L.wave + " " + battle.wave + "/" + battle.stage.waves + " · " + (battle.enemies.length + battle.spawnQueue.length);
    $("bMasjidLbl").textContent = "🕌 " + L.masjidHp;
    $("bMasjidBar").style.width = Math.round(ratio * 100) + "%";
    $("bMasjidVal").textContent = Math.round(ratio * 100) + "%";
    $("bElixirTxt").textContent = "💧 " + Math.floor(battle.elixir) + "/" + battle.maxElixir;
    $("bElixirBar").style.width = Math.round((battle.elixir / battle.maxElixir) * 100) + "%";

    var boss = null;
    for (var i = 0; i < battle.enemies.length; i++) if (battle.enemies[i].type === "boss") boss = battle.enemies[i];
    $("bBossRow").hidden = !boss;
    if (boss) {
      $("bBossLbl").textContent = "👑 " + L.e.boss;
      $("bBossBar").style.width = Math.max(0, Math.round((boss.hp / boss.maxHp) * 100)) + "%";
    }
  }

  function updateBattle(dt) {
    if (!battle || battle.ended) return;
    var step = dt * battle.speed;
    if (battle.shakeT > 0) battle.shakeT = Math.max(0, battle.shakeT - dt);

    var prevE = Math.floor(battle.elixir);
    battle.elixir = Math.min(battle.maxElixir, battle.elixir + step * 0.88);
    if (Math.floor(battle.elixir) !== prevE) renderBattleCards();
    if (battle.shieldBuff > 0) battle.shieldBuff = Math.max(0, battle.shieldBuff - step);

    // Spawn waves
    if (battle.spawnQueue.length) {
      battle.spawnTimer -= step;
      if (battle.spawnTimer <= 0) {
        spawnEnemy(battle.spawnQueue.shift());
        battle.spawnTimer = Math.max(0.55, 1.3 - battle.stage.id * 0.03);
      }
    } else if (battle.enemies.length === 0) {
      if (battle.wave < battle.stage.waves) {
        enqueueWave(battle.wave + 1);
        battle.spawnTimer = 1.1;
      } else {
        endBattle(true);
        return;
      }
    }

    // Defensive buildings (Watchtowers & Healing Springs)
    Object.keys(battle.bMap).forEach(function (k) {
      var bm = battle.bMap[k];
      if (bm.hp <= 0) return;
      var lv = bm.b.lv || 1;
      if (bm.def.atk) {
        bm.cd -= step;
        if (bm.cd <= 0 && battle.enemies.length) {
          var rng = bm.def.rng[lv - 1], best = null, bd = 999;
          battle.enemies.forEach(function (e) {
            var d = Math.hypot(e.gx - (bm.b.gx + 0.5), e.gy - (bm.b.gy + 0.5));
            if (d <= rng && d < bd) { bd = d; best = e; }
          });
          if (best) {
            bm.cd = bm.def.rate;
            battle.projs.push({ gx: bm.b.gx + 0.5, gy: bm.b.gy + 0.5, target: best, dmg: bm.def.atk[lv - 1], spd: 7.5, col: "#ffe37a", r: 4.8 });
          }
        }
      } else if (bm.def.heal) {
        bm.cd -= step;
        if (bm.cd <= 0) {
          bm.cd = 1.35;
          var hr = bm.def.rng[lv - 1], hv = bm.def.heal[lv - 1];
          battle.units.forEach(function (u) {
            if (u.hp < u.maxHp && Math.hypot(u.gx - (bm.b.gx + 0.5), u.gy - (bm.b.gy + 0.5)) <= hr) {
              u.hp = Math.min(u.maxHp, u.hp + hv);
              battle.fx.push({ kind: "text", gx: u.gx, gy: u.gy, txt: "+" + hv, col: "#6bf5cf", t: 0.7, maxT: 0.7 });
            }
          });
        }
      }
    });

    // Faceless Defender Soldiers AI
    battle.units.forEach(function (u) {
      if (u._swing > 0) u._swing = Math.max(0, u._swing - step * 3.5);
      if (u._flash > 0) u._flash = Math.max(0, u._flash - step * 6);
      u.cd -= step;
      if (u.healer) {
        var hurt = null, lowR = 0.99;
        battle.units.forEach(function (a) {
          if (a !== u && a.hp / a.maxHp < lowR) { lowR = a.hp / a.maxHp; hurt = a; }
        });
        if (hurt) {
          var hd = Math.hypot(hurt.gx - u.gx, hurt.gy - u.gy);
          if (hd > u.rng) {
            u.gx += ((hurt.gx - u.gx) / hd) * u.spd * step;
            u.gy += ((hurt.gy - u.gy) / hd) * u.spd * step;
          } else if (u.cd <= 0) {
            u.cd = u.rate; u._swing = 1;
            hurt.hp = Math.min(hurt.maxHp, hurt.hp + u.atk);
            u._dir = (hurt.gx - hurt.gy) >= (u.gx - u.gy) ? 1 : -1;
            battle.fx.push({ kind: "heal", gx: hurt.gx, gy: hurt.gy, t: 0.75, maxT: 0.75 });
            battle.fx.push({ kind: "text", gx: hurt.gx, gy: hurt.gy, txt: "+" + u.atk, col: "#6effa8", t: 0.8, maxT: 0.8 });
          }
          return;
        }
      }
      var tgt = null, bd = 999;
      battle.enemies.forEach(function (e) {
        var d = Math.hypot(e.gx - u.gx, e.gy - u.gy);
        if (d < bd) { bd = d; tgt = e; }
      });
      if (!tgt) return;
      u._dir = (tgt.gx - tgt.gy) >= (u.gx - u.gy) ? 1 : -1;
      if (bd > u.rng) {
        u.gx += ((tgt.gx - u.gx) / bd) * u.spd * step;
        u.gy += ((tgt.gy - u.gy) / bd) * u.spd * step;
      } else if (u.cd <= 0) {
        u.cd = u.rate; u._swing = 1;
        if (u.rng > 1.2) {
          battle.projs.push({ gx: u.gx, gy: u.gy, target: tgt, dmg: u.atk, splash: u.splash, kind: u.splash ? "water" : "arrow", spd: 7.4, col: u.splash ? "#6bf0ff" : "#fff1a8", r: u.splash ? 5.6 : 4.2 });
        } else {
          tgt.hp -= u.atk; tgt._flash = 1;
          battle.fx.push({ kind: "shield", gx: tgt.gx, gy: tgt.gy, col: "#ffd859", rad: 34, t: 0.38, maxT: 0.38 });
          battle.fx.push({ kind: "spark", gx: tgt.gx, gy: tgt.gy, col: "#ffe680", t: 0.32, maxT: 0.32 });
          battle.fx.push({ kind: "text", gx: tgt.gx, gy: tgt.gy, txt: "-" + u.atk, col: "#ffe680", t: 0.65, maxT: 0.65 });
        }
      }
    });

    // Natural Hazards AI
    var mq = getMosque();
    battle.enemies.forEach(function (e) {
      if (e._flash > 0) e._flash = Math.max(0, e._flash - step * 6);
      if (e._swing > 0) e._swing = Math.max(0, e._swing - step * 3.2);
      e.cd -= step;
      var tgt = null, kind = null, bd = 999;
      battle.units.forEach(function (u) {
        var d = Math.hypot(u.gx - e.gx, u.gy - e.gy);
        if (d < 2.2 && d < bd) { bd = d; tgt = u; kind = "unit"; }
      });
      if (!tgt) {
        // Engage nearby blocking walls/towers close to the road; otherwise march cleanly down the road to Central Masjid!
        Object.keys(battle.bMap).forEach(function (k) {
          var bm = battle.bMap[k];
          if (bm.hp <= 0 || bm.def.walkable || bm.b.type === "mosque") return;
          var d = Math.hypot((bm.b.gx + 0.5) - e.gx, (bm.b.gy + 0.5) - e.gy);
          if (d < 2.2 && d < bd) { bd = d; tgt = bm; kind = "bldg"; }
        });
      }
      if (!tgt) tgt = battle.bMap[mq.uid], kind = "bldg";
      var tx = kind === "unit" ? tgt.gx : tgt.b.gx + 0.5;
      var ty = kind === "unit" ? tgt.gy : tgt.b.gy + 0.5;
      var dist = Math.hypot(tx - e.gx, ty - e.gy);
      e._dir = (tx - ty) >= (e.gx - e.gy) ? 1 : -1;
      if (dist > e.rng) {
        e.gx += ((tx - e.gx) / dist) * e.spd * step;
        e.gy += ((ty - e.gy) / dist) * e.spd * step;
      } else if (e.cd <= 0) {
        e.cd = e.rate; e._swing = 1;
        var dmg = battle.shieldBuff > 0 ? Math.round(e.atk * 0.45) : e.atk;
        tgt.hp -= dmg;
        if (kind === "unit") {
          tgt._flash = 1;
          if (tgt.type === "shield") battle.fx.push({ kind: "shield", gx: tx, gy: ty, col: "#7cf5d2", rad: 30, t: 0.35, maxT: 0.35 });
        }
        if (e.type === "boss") {
          battle.shakeT = 0.28;
          battle.fx.push({ kind: "bossSlam", gx: tx, gy: ty, t: 0.55, maxT: 0.55 });
        }
        battle.fx.push({ kind: "text", gx: tx, gy: ty, txt: "-" + dmg, col: "#ff8c7a", t: 0.65, maxT: 0.65 });
      }
    });

    // Projectiles
    for (var i = battle.projs.length - 1; i >= 0; i--) {
      var p = battle.projs[i];
      if (!p.target || p.target.hp <= 0) { battle.projs.splice(i, 1); continue; }
      var dx = p.target.gx - p.gx, dy = p.target.gy - p.gy, d = Math.hypot(dx, dy);
      if (d < 0.34) {
        battle.fx.push({ kind: "spark", gx: p.target.gx, gy: p.target.gy, col: p.splash ? "#7ef8ff" : "#fff099", t: 0.32, maxT: 0.32 });
        if (p.splash) {
          battle.fx.push({ kind: "ring", gx: p.target.gx, gy: p.target.gy, col: "#6bf0ff", rad: 54, t: 0.48, maxT: 0.48 });
          battle.enemies.forEach(function (en) {
            if (Math.hypot(en.gx - p.target.gx, en.gy - p.target.gy) <= p.splash) {
              en.hp -= p.dmg; en._flash = 1;
            }
          });
        } else {
          p.target.hp -= p.dmg; p.target._flash = 1;
        }
        battle.fx.push({ kind: "text", gx: p.target.gx, gy: p.target.gy, txt: "-" + p.dmg, col: "#fff3a6", t: 0.6, maxT: 0.6 });
        battle.projs.splice(i, 1);
      } else {
        p.gx += (dx / d) * p.spd * step;
        p.gy += (dy / d) * p.spd * step;
      }
    }

    battle.units = battle.units.filter(function (u) { return u.hp > 0; });
    battle.enemies = battle.enemies.filter(function (e) { return e.hp > 0; });
    for (var j = battle.fx.length - 1; j >= 0; j--) {
      battle.fx[j].t -= dt;
      if (battle.fx[j].t <= 0) battle.fx.splice(j, 1);
    }

    var mqBm = battle.bMap[mq.uid];
    if (!mqBm || mqBm.hp <= 0) { endBattle(false); return; }
    syncBattleHud();
  }

  function endBattle(won) {
    battle.ended = true;
    $("bossBanner").hidden = true;
    var st = battle.stage, mq = getMosque(), bm = battle.bMap[mq.uid];
    var ratio = bm && bm.maxHp ? Math.max(0, bm.hp / bm.maxHp) : 0;
    var stars = won ? (ratio >= 0.8 ? 3 : ratio >= 0.45 ? 2 : 1) : 0;
    var first = won && !sv.stars[st.id];
    var goldGain = won ? st.rewardGold + (first ? st.firstBonus : 0) : Math.round(st.rewardGold * 0.35);
    sv.gold += goldGain;
    if (won) {
      sv.stars[st.id] = Math.max(sv.stars[st.id] || 0, stars);
      if (st.id >= (sv.maxStage || 1) && st.id < 20) sv.maxStage = st.id + 1;
      sv.daily.win1 = (sv.daily.win1 || 0) + 1;
      sv.guideStep = 3;
      sfx(860, 0.14, "triangle", 0.11);
    } else {
      sfx(320, 0.14, "sine", 0.08);
    }
    persist();

    var card = $("modalCard");
    card.innerHTML =
      '<div class="modal-stars">' + (won ? "★".repeat(stars) + "☆".repeat(3 - stars) : "🌙") + '</div>' +
      '<h2>' + (won ? L.winTitle : L.restTitle) + '</h2>' +
      '<p>' + (won ? L.winSub : L.restSub) + '</p>' +
      '<div class="modal-reward">🪙 +' + goldGain + (first ? ' (' + L.firstBonus + '!)' : '') + '</div>' +
      '<div class="modal-btns">' +
        '<button class="item-cta" id="mBtn1" type="button">' + (won && st.id < 20 ? "⚔️ " + L.nextStage : "🛡 " + L.goUpgrade) + '</button>' +
        '<button class="item-cta sec" id="mBtn2" type="button">🏡 ' + L.backVillage + '</button>' +
      '</div>';
    $("modalOv").hidden = false;
    $("mBtn1").onclick = function () {
      $("modalOv").hidden = true;
      if (won && st.id < 20) { selStage = st.id + 1; startBattle(selStage); }
      else { exitBattle(); openSheet("soldiers"); }
    };
    $("mBtn2").onclick = function () { $("modalOv").hidden = true; exitBattle(); };
  }

  function exitBattle() {
    battle = null;
    mode = "view";
    $("bossBanner").hidden = true;
    $("battleTop").hidden = true;
    $("battleDock").hidden = true;
    $("villageTop").hidden = false;
    $("villageDock").hidden = false;
    syncHud();
  }

  /* ---------- Offline Income Check (8h cap) ---------- */
  function checkOfflineIncome() {
    var mins = Math.min(480, Math.floor((Date.now() - (sv.lastSeen || Date.now())) / 60000));
    var gain = Math.round(mins * calcGoldPerMin() * 0.45);
    if (mins >= 5 && gain >= 15) {
      var card = $("modalCard");
      card.innerHTML =
        '<div class="modal-stars">🕌✨</div>' +
        '<h2>' + L.offlineTitle + '</h2>' +
        '<p>' + L.offlineSub + '</p>' +
        '<div class="modal-reward">🪙 +' + gain + '</div>' +
        '<button class="item-cta" id="mClaimOff" type="button">' + L.claim + '</button>';
      $("modalOv").hidden = false;
      $("mClaimOff").onclick = function () {
        sv.gold += gain; $("modalOv").hidden = true;
        sfx(780, 0.1, "triangle", 0.1); persist(); syncHud();
      };
    }
  }

  /* ---------- Wire Controls ---------- */
  $("bExit").textContent = "← " + L.exit;
  $("bExit").onclick = function () { persist(); F.back(); };
  $("bSfx").onclick = function () { F.sound = !F.sound; syncHud(); if (F.sound) sfx(560, 0.05, "sine", 0.07); };
  Array.prototype.forEach.call($("todGroup").children, function (btn) {
    btn.textContent = L[btn.dataset.tod];
    btn.onclick = function () { sv.tod = btn.dataset.tod; persist(); syncHud(); };
  });
  $("bModeCancel").onclick = function () { setMode("view"); };
  $("harvestAllBtn").onclick = harvestAll;

  $("bFrClose").onclick = function () { selUid = null; syncFloatRing(); };
  $("bQbClose").onclick = function () { quickTile = null; syncQuickBuild(); };
  $("bFrUp").onclick = function () {
    var b = findB(selUid); if (!b) return;
    var def = D.BUILDINGS[b.type], lv = b.lv || 1;
    if (lv >= def.maxLv) return;
    var mq = getMosque();
    if (b.type !== "mosque" && lv >= (mq.lv || 1) + 1) { toast(L.needMosque); return; }
    var cost = def.cost[lv];
    if (sv.gold < cost) { toast(L.needGold); return; }
    sv.gold -= cost; b.lv = lv + 1; b._pop = 1;
    sv.daily.upgrade1 = (sv.daily.upgrade1 || 0) + 1;
    vFx.push({ kind: "ring", gx: b.gx + 0.5, gy: b.gy + 0.5, col: "#ffe57a", rad: b.type === "mosque" ? 88 : 48, t: 0.65, maxT: 0.65 });
    vFx.push({ kind: "spark", gx: b.gx + 0.5, gy: b.gy + 0.5, col: "#ffe680", t: 0.55, maxT: 0.55 });
    vFx.push({ kind: "text", gx: b.gx + 0.5, gy: b.gy + 0.5, txt: "⬆️ Lv." + b.lv, col: "#ffe57a", t: 0.9, maxT: 0.9, big: true });
    if (b.type === "mosque") {
      vFx.push({ kind: "dust", gx: b.gx + 0.5, gy: b.gy + 0.5, col: "#ffe89a", t: 0.75, maxT: 0.75 });
      showEraAdvanceBanner(currentEraLabel());
      sfx(880, 0.16, "triangle", 0.12);
    } else {
      sfx(740, 0.1, "triangle", 0.10);
    }
    persist(); syncHud(); syncFloatRing();
  };
  $("bFrMove").onclick = function () { if (selUid) { $("floatRing").hidden = true; setMode("move"); } };
  $("bFrSell").onclick = function () {
    var b = findB(selUid); if (!b || D.BUILDINGS[b.type].core) return;
    var refund = Math.round(D.BUILDINGS[b.type].cost[0] * 0.5);
    sv.gold += refund;
    delete harvestReady[b.uid];
    sv.buildings = sv.buildings.filter(function (x) { return x.uid !== b.uid; });
    selUid = null; syncVillagers(); persist(); syncHud(); syncFloatRing();
    toast("🪙 +" + refund);
  };

  $("lBuild").textContent = L.tabBuild;
  $("lSoldiers").textContent = L.tabSoldiers;
  $("lMissions").textContent = L.tabMissions;
  $("lBattle").textContent = L.tabBattle;
  $("bOpenBuild").onclick = function () { openSheet("build"); };
  $("bOpenSoldiers").onclick = function () { openSheet("soldiers"); };
  $("bOpenMissions").onclick = function () { openSheet("missions"); };
  $("bOpenBattle").onclick = function () { openSheet("battle"); };
  $("bSheetClose").textContent = L.close;
  $("bSheetClose").onclick = closeSheet;
  $("sheetOv").onclick = function (e) { if (e.target === $("sheetOv")) closeSheet(); };

  $("bRetreat").textContent = L.retreat;
  $("bRetreat").onclick = exitBattle;
  $("bSpd").onclick = function () {
    if (!battle) return;
    battle.speed = battle.speed === 1 ? 2 : 1;
    $("bSpd").textContent = battle.speed + "x";
  };

  /* ---------- Main Render Loop ---------- */
  var lastT = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    if (mode === "battle") {
      updateBattle(dt);
    } else {
      updateVillagers(dt);
      updateCamels(dt);
      updateHarvest(dt);
      for (var i = vFx.length - 1; i >= 0; i--) {
        vFx[i].t -= dt;
        if (vFx[i].t <= 0) vFx.splice(i, 1);
      }
      for (var c = flyingCoins.length - 1; c >= 0; c--) {
        flyingCoins[c].t += dt * flyingCoins[c].spd;
        if (flyingCoins[c].t >= 1) flyingCoins.splice(c, 1);
      }
    }

    ctx.save();
    // Locked camera: no screen shake, the map stays rock-steady.

    A.drawSkyAndOasis(ctx, W, H, cam, sv.tod, now);
    var hl = (mode === "place" || mode === "move") && hoverTile
      ? { gx: hoverTile.gx, gy: hoverTile.gy, ok: canPlace(hoverTile.gx, hoverTile.gy, mode === "move" ? selUid : null,
          mode === "move" ? ((findB(selUid) || {}).type) : placeType) }
      : null;
    A.drawIslandGrid(ctx, cam, sv.tod, now, {
      highlight: hl,
      quickTile: quickTile,
      quickBlocked: !!(quickTile && tileBlockedBySpacing(quickTile.gx, quickTile.gy)),
      battleMode: mode === "battle",
      activeLanes: battle ? battle.activeLanes : [0, 1, 2],
      deployActive: !!(battle && battle.selectedCard)
    });

    // Depth-sorted entities (buildings + villagers / soldiers / enemies)
    var list = [];
    sv.buildings.forEach(function (b) {
      var ratio = null;
      if (mode === "battle" && battle && battle.bMap[b.uid] && battle.bMap[b.uid].maxHp > 0) {
        if (battle.bMap[b.uid].hp <= 0) return;
        ratio = battle.bMap[b.uid].hp / battle.bMap[b.uid].maxHp;
      }
      list.push({ depth: b.gx + b.gy + (b.type === "path" ? -0.35 : 0.1), kind: "b", ref: b, ratio: ratio });
    });
    if (mode === "battle" && battle) {
      battle.units.forEach(function (u) { list.push({ depth: u.gx + u.gy + 0.15, kind: "u", ref: u }); });
      battle.enemies.forEach(function (e) { list.push({ depth: e.gx + e.gy + 0.18, kind: "e", ref: e }); });
    } else {
      villagers.forEach(function (v) { list.push({ depth: v.gx + v.gy + 0.05, kind: "v", ref: v }); });
      camels.forEach(function (cm) { list.push({ depth: cm.gx + cm.gy + 0.12, kind: "cm", ref: cm }); });
    }
    list.sort(function (a, b) { return a.depth - b.depth; });

    list.forEach(function (it) {
      if (it.kind === "b") {
        A.drawBuilding(ctx, it.ref, cam, sv.tod, now, it.ref.uid === selUid, it.ratio, mode === "view" ? (harvestReady[it.ref.uid] || 0) : 0);
      } else if (it.kind === "v") A.drawVillager(ctx, it.ref, cam, now);
      else if (it.kind === "u") A.drawSoldier(ctx, it.ref, cam, now);
      else if (it.kind === "e") A.drawEnemy(ctx, it.ref, cam, now);
    });

    A.drawNightLights(ctx, sv.buildings, cam, sv.tod, now);
    if (mode === "battle" && battle) {
      A.drawProjectilesAndFx(ctx, battle.projs, battle.fx, null, cam);
    } else {
      A.drawProjectilesAndFx(ctx, [], vFx, flyingCoins, cam);
    }

    ctx.restore();
    requestAnimationFrame(loop);
  }

  window.__OV_DEBUG = { cam: cam, GRID: A.GRID, fitOverview: fitOverview, resetCam: resetCam, getBattle: function () { return battle; },
    getSave: function () { return sv; }, canPlace: function (x, y, ig, t) { return canPlace(x, y, ig, t); } };
  fit();
  syncHud();
  checkOfflineIncome();
  requestAnimationFrame(loop);
})();

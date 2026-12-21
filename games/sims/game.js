/* 나의 무슬림 라이프 (My Muslim Life) — Core Life Simulator Engine
   100% Halal: Faceless characters, NO music, optional SFX OFF by default, NO gambling/gacha, NO "Game Over". */
(function () {
  "use strict";
  var D = window.SIMS_DATA;
  var ART = window.SIMS_ART;
  var SAVE_KEY = "fs-sims-v1";
  var APP_KEY = "fs-state-v1";

  // Detect language from URL ?lang= or FSG or localStorage
  var qs = new URLSearchParams(location.search);
  var lang = qs.get("lang") || (window.FSG && window.FSG.lang) || "ko";
  if (D.LANGS.indexOf(lang) < 0) lang = "ko";
  var isRtl = !!D.RTL[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? "rtl" : "ltr";

  var T = D.UI[lang] || D.UI.ko;
  var TU = (D.TOWN_UI && (D.TOWN_UI[lang] || D.TOWN_UI.en)) || {};
  function tr(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || obj.ko || "";
  }
  function fmt(str, map) {
    var s = String(str || "");
    if (map) for (var k in map) s = s.replace("{" + k + "}", map[k]);
    return s;
  }

  // Default state
  function makeDefaultState() {
    return {
      created: false,
      day: 1,
      monthIdx: 0,
      hour: 8.0,
      speed: 1, // 0=paused, 1=1x, 2=2x
      gold: 140,
      barakah: 15,
      char: {
        gender: "f",
        name: T.defaultNameF,
        head: "emerald",
        outfit: "abaya",
        ownedHeads: ["ivory", "emerald", "rose", "kufi_w", "kufi_e", "taqiyah", "casual_h"],
        ownedOutfits: ["abaya", "cardigan", "tunic", "thobe_w", "thobe_e", "smart"],
        skin: "light", glasses: "none", beard: "none", accent: "none",
        lookF: null, lookM: null
      },
      needs: { iman: 78, energy: 85, hunger: 80, wudu: 65, joy: 80, family: 45 },
      wuduReady: false,
      prayersDone: {},
      prayerStreak: 0,
      cookLv: 1,
      cookXp: 0,
      careerId: "creator",
      careerRank: 0, // 0..4
      careerXp: 0,
      houseTier: 0, // 0=studio, 1=apartment, 2=villa
      decorOwned: ["silk_rug"],
      ramadan: { active: false, day: 1, fastedDays: 0, taraweehDone: false, eidDone: false },
      family: { married: false, spouseName: T.spouseF, hasBaby: false },
      location: "home",
      groceries: 0,
      npcXp: {},
      nikah: { step: 0, prospectId: null, walimahDone: false },
      travels: [],
      npcBubbles: {},
      claimedAppAnswered: 0,
      quizIdx: 0,
      quizSolved: 0,
      // Runtime (reset on load)
      pos: { x: 0.48, y: 0.68 },
      target: null,
      moving: false,
      action: null,
      bubble: "",
      bubbleTimer: 0,
      spousePos: { x: 0.56, y: 0.66 },
      spouseTarget: null,
      spouseMoving: false,
      spouseAction: "idle",
      spouseBubble: "",
      floats: []
    };
  }

  function loadState() {
    var def = makeDefaultState();
    try {
      var raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      if (raw && typeof raw === "object") {
        for (var k in raw) {
          if (k in def && k !== "pos" && k !== "target" && k !== "action" && k !== "floats") {
            def[k] = raw[k];
          }
        }
      }
    } catch (e) {}
    normalizeChar(def.char);
    if (!def.location || !(D.LOCATIONS || []).some(function (l) { return l.id === def.location; })) def.location = "home";
    if (!def.npcXp || typeof def.npcXp !== "object") def.npcXp = {};
    if (!Array.isArray(def.travels)) def.travels = [];
    if (!def.nikah || typeof def.nikah !== "object") def.nikah = { step: 0, prospectId: null, walimahDone: false };
    if (def.family && def.family.married && def.nikah.step < 4) { def.nikah.step = 5; def.nikah.walimahDone = true; }
    def.npcBubbles = {};
    var h = D.HOUSES[def.houseTier] || D.HOUSES[0];
    var curLoc = def.location === "home" ? null : (D.LOCATIONS || []).find(function (l) { return l.id === def.location; });
    var cPos = (curLoc && curLoc.stations && curLoc.stations.center) || h.stations.center;
    def.pos = { x: cPos.x, y: cPos.y };
    def.spousePos = { x: Math.min(0.82, h.stations.center.x + 0.09), y: h.stations.center.y - 0.02 };
    return def;
  }

  // Backwards-compatible identity defaults + remember each gender's look
  function normalizeChar(c) {
    if (!c || typeof c !== "object") return;
    if (!Array.isArray(c.ownedHeads)) c.ownedHeads = ["ivory", "emerald", "rose", "kufi_w", "kufi_e", "taqiyah", "casual_h"];
    if (!Array.isArray(c.ownedOutfits)) c.ownedOutfits = ["abaya", "cardigan", "tunic", "thobe_w", "thobe_e", "smart"];
    ["peci", "jinnah"].forEach(function (id) { if (c.ownedHeads.indexOf(id) < 0) c.ownedHeads.push(id); });
    if (!findId(D.SKINS, c.skin)) c.skin = "light";
    if (!findId(D.GLASSES, c.glasses)) c.glasses = "none";
    if (!findId(D.BEARDS, c.beard)) c.beard = "none";
    if (!findId(D.ACCENTS, c.accent)) c.accent = "none";
    if (c.gender !== "m") c.gender = "f";
    var heads = c.gender === "f" ? D.HIJABS : D.MALE_HEADS;
    var outs = c.gender === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS;
    if (!findId(heads, c.head)) c.head = heads[0].id;
    if (!findId(outs, c.outfit)) c.outfit = outs[0].id;
    if (!c.lookF) c.lookF = { head: "emerald", outfit: "abaya" };
    if (!c.lookM) c.lookM = { head: "kufi_w", outfit: "thobe" };
  }
  function findId(arr, id) { for (var i = 0; i < (arr || []).length; i++) if (arr[i].id === id) return arr[i]; return null; }

  var state = loadState();
  var activeTab = "home";
  var lastRoomRect = { x: 0, y: 0, w: 390, h: 260 };
  var coachCooldown = 0;
  var dhikrIdx = 0;

  function saveState() {
    try {
      var copy = Object.assign({}, state);
      delete copy.pos; delete copy.target; delete copy.moving; delete copy.action;
      delete copy.spousePos; delete copy.spouseTarget; delete copy.spouseMoving; delete copy.floats;
      localStorage.setItem(SAVE_KEY, JSON.stringify(copy));
    } catch (e) {}
  }

  // Optional gentle SFX (OFF by default, uses FSG.sfx)
  function playSfx(name) {
    if (window.FSG && window.FSG.sfx) window.FSG.sfx(name);
  }

  // DOM helpers
  var $ = function (id) { return document.getElementById(id); };
  var cv = $("cv"), ctx = cv.getContext("2d");
  var toastTimer = null;

  function showToast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2800);
  }

  function showDhikr(item) {
    var r = $("dhikrRibbon");
    $("dhikrAr").textContent = item.ar;
    $("dhikrTr").textContent = item.tr;
    r.classList.add("show");
    clearTimeout(r._t);
    r._t = setTimeout(function () { r.classList.remove("show"); }, 3200);
  }

  function addFloat(text, color, nx, ny) {
    state.floats.push({
      text: text,
      color: color || "#f6cc58",
      x: nx != null ? nx : state.pos.x,
      y: ny != null ? ny : state.pos.y - 0.08,
      life: 1.0
    });
  }

  function clampNeed(k, delta) {
    state.needs[k] = Math.max(0, Math.min(100, (state.needs[k] || 0) + delta));
  }

  function getCurrentPrayer() {
    var h = state.hour;
    for (var i = 0; i < D.PRAYERS.length; i++) {
      var p = D.PRAYERS[i];
      if (h >= p.start && h < p.end) return p;
    }
    return null;
  }

  function isRamadanDaylight() {
    return state.ramadan.active && state.hour >= 5.5 && state.hour < 18.0;
  }

  function getDecorBonus(stat) {
    var sum = 0;
    state.decorOwned.forEach(function (id) {
      var it = D.DECOR.find(function (d) { return d.id === id; });
      if (it && it.stat === stat) sum += it.val;
    });
    return sum;
  }

  // Movement & Action Queue
  function getLocObj(locId) {
    return (D.LOCATIONS || []).find(function (l) { return l.id === (locId || state.location); }) || (D.LOCATIONS && D.LOCATIONS[0]);
  }

  function travelToLocation(locId, silent) {
    var loc = getLocObj(locId);
    if (!loc) return;
    state.location = loc.id;
    state.action = null;
    state.target = null;
    state.moving = false;
    var cPos;
    if (loc.id === "home") {
      var h = D.HOUSES[state.houseTier] || D.HOUSES[0];
      cPos = h.stations.center;
    } else {
      cPos = (loc.stations && loc.stations.center) || { x: 0.5, y: 0.65 };
    }
    state.pos = { x: cPos.x, y: cPos.y };
    if (!silent) {
      playSfx("tap");
      showToast(loc.icon + " " + tr(loc.name));
    }
    saveState();
    refreshHUD();
  }

  function walkToStation(stationKey, onArrive) {
    var st;
    if (state.location === "home") {
      var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
      st = house.stations[stationKey] || house.stations.center;
    } else {
      var loc = getLocObj(state.location);
      st = (loc && loc.stations && (loc.stations[stationKey] || loc.stations.center)) || { x: 0.5, y: 0.65 };
    }
    state.target = { x: st.x, y: st.y, onArrive: onArrive };
    state.moving = true;
  }

  function getNpcLevel(npcId) {
    var xp = (state.npcXp && state.npcXp[npcId]) || 0;
    return Math.min(5, 1 + Math.floor(xp / 4));
  }

  function addNpcXp(npcId, pts, bubble) {
    if (!state.npcXp) state.npcXp = {};
    state.npcXp[npcId] = ((state.npcXp[npcId] || 0) + pts);
    if (bubble) {
      state.npcBubbles[npcId] = bubble;
      setTimeout(function () { if (state.npcBubbles) state.npcBubbles[npcId] = ""; }, 2600);
    }
  }

  // === MUSLIM TOWN ACTIONS ===
  function doCongregationalPray() {
    closeSheet();
    if (state.location !== "masjid") travelToLocation("masjid", true);
    walkToStation("prayer", function () {
      playSfx("good");
      showDhikr(D.DHIKR[0]);
      startAction("pray", 2.2, "🕌", function () {
        var cur = getCurrentPrayer();
        if (cur) state.prayersDone[cur.id] = true;
        state.barakah += 30;
        clampNeed("iman", 28);
        clampNeed("family", 16);
        clampNeed("joy", 16);
        addFloat("🕌 +30✨", "#8af7cf");
        showToast(TU.congPrayDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doImamKhutbah() {
    closeSheet();
    if (state.location !== "masjid") travelToLocation("masjid", true);
    walkToStation("imam", function () {
      playSfx("good");
      showDhikr(D.DHIKR[1]);
      startAction("quran", 2.2, "📖", function () {
        state.barakah += 20;
        clampNeed("iman", 18);
        clampNeed("joy", 12);
        addNpcXp("imam_yunus", 2, "📖");
        addFloat("📖 +18 " + T.needs.iman, "#8af7cf");
        showToast(TU.khutbahDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doTownSadaqah() {
    if (state.gold < 25) { showToast(T.notEnoughGold); return; }
    closeSheet();
    var act = function () {
      state.gold -= 25; state.barakah += 30;
      clampNeed("iman", 20); clampNeed("family", 16); clampNeed("joy", 18);
      playSfx("good");
      addFloat("🤲 +30✨", "#8af7cf");
      showToast(TU.sadaqahDone);
      saveState(); refreshHUD();
    };
    if (state.location === "masjid") walkToStation("sadaqah", act);
    else act();
  }

  function doBuyGroceries() {
    if (state.gold < 25) { showToast(T.notEnoughGold); return; }
    state.gold -= 25;
    state.groceries = (state.groceries || 0) + 3;
    clampNeed("joy", 8);
    addNpcXp("hasan", 1, "🧺");
    playSfx("coin");
    addFloat("🧺 +3", "#f6cc58");
    showToast(TU.groceriesBought);
    saveState(); refreshHUD();
  }

  function doCafeShift() {
    closeSheet();
    if (state.location !== "bazaar") travelToLocation("bazaar", true);
    walkToStation("cafe", function () {
      playSfx("tap");
      startAction("work", 2.2, "☕", function () {
        var earn = 45 + state.careerRank * 10;
        state.gold += earn;
        state.barakah += 8;
        clampNeed("energy", -14);
        clampNeed("joy", 12);
        addNpcXp("sarah", 1, "☕");
        playSfx("coin");
        addFloat("+" + earn + "🪙 ☕", "#f6cc58");
        showToast(fmt(TU.cafeShiftDone, { g: earn }));
        saveState(); refreshHUD();
      });
    });
  }

  function doNeighborTea() {
    closeSheet();
    if (state.location !== "bazaar") travelToLocation("bazaar", true);
    walkToStation("wali", function () {
      playSfx("good");
      startAction("idle", 1.8, "🫖", function () {
        clampNeed("family", 20);
        clampNeed("joy", 18);
        state.barakah += 10;
        addNpcXp("hasan", 1, "🫖");
        addNpcXp("sarah", 1, "🫖");
        addFloat("🫖 +20 " + T.needs.family, "#8af7cf");
        showToast(TU.teaDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doSkillStudy() {
    closeSheet();
    if (state.location !== "work") travelToLocation("work", true);
    walkToStation("desk", function () {
      playSfx("tap");
      startAction("work", 2.0, "📚", function () {
        state.careerXp += 18;
        if (state.careerXp >= 30 && state.careerRank < 4) {
          state.careerRank++;
          state.careerXp = 0;
          playSfx("clear");
        }
        clampNeed("energy", -10);
        clampNeed("joy", 8);
        state.barakah += 6;
        addNpcXp("zayd", 1, "💡");
        addFloat("📚 XP +18", "#5eead4");
        showToast(TU.skillDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doCoffeeBreak() {
    closeSheet();
    if (state.location !== "work") travelToLocation("work", true);
    walkToStation("coffee", function () {
      playSfx("good");
      startAction("idle", 1.6, "☕", function () {
        clampNeed("energy", 22);
        clampNeed("joy", 16);
        clampNeed("family", 10);
        addNpcXp("tariq", 1, "☕");
        addFloat("☕ +22", "#f6cc58");
        showToast(TU.coffeeDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doDhikrWalk() {
    closeSheet();
    if (state.location !== "park") travelToLocation("park", true);
    walkToStation("walk", function () {
      playSfx("good");
      showDhikr(D.DHIKR[0]);
      startAction("idle", 2.0, "🌿", function () {
        clampNeed("iman", 15);
        clampNeed("joy", 22);
        clampNeed("energy", 10);
        state.barakah += 14;
        addNpcXp("maryam", 1, "🌿");
        addFloat("🌿 +14✨", "#8af7cf");
        showToast(TU.walkDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doParkPicnic() {
    closeSheet();
    if (state.location !== "park") travelToLocation("park", true);
    walkToStation("picnic", function () {
      playSfx("good");
      startAction("idle", 1.8, "🧺", function () {
        clampNeed("family", 22);
        clampNeed("joy", 24);
        clampNeed("hunger", 16);
        state.barakah += 12;
        addNpcXp("sarah", 1, "🧺");
        addNpcXp("maryam", 1, "🧺");
        addFloat("🧺 +24", "#f6cc58");
        showToast(TU.picnicDone);
        saveState(); refreshHUD();
      });
    });
  }

  function doWorldTravel(travelId) {
    var dest = (D.TRAVELS || []).find(function (t) { return t.id === travelId; });
    if (!dest) return;
    if (state.gold < dest.cost) { showToast(T.notEnoughGold); return; }
    state.gold -= dest.cost;
    if (state.travels.indexOf(dest.id) < 0) state.travels.push(dest.id);
    clampNeed("joy", 30);
    clampNeed("family", 14);
    state.barakah += 25;
    playSfx("clear");
    addFloat(dest.flag + " +25✨", "#f6cc58");
    showToast(dest.flag + " " + tr(dest.postcard));
    saveState(); refreshHUD();
    openSheet("town");
  }

  function renderMiniAvatars(container) {
    if (!container || !ART.renderCreatorPreview) return;
    container.querySelectorAll("canvas[data-av]").forEach(function (c) {
      try {
        var info = JSON.parse(c.getAttribute("data-av"));
        ART.renderCreatorPreview(c, info.gender, info.head, info.outfit, 0, info);
      } catch (e) {}
    });
  }

  function openNpcSheet(npcId) {
    var npc = (D.NPCS || []).find(function (x) { return x.id === npcId; });
    if (!npc) return;
    activeTab = "town";
    var titleEl = $("sheetTitle"), bodyEl = $("sheetBody");
    titleEl.textContent = "🤝 " + tr(npc.name);
    var lv = getNpcLevel(npc.id);
    var avJson = JSON.stringify({ gender: npc.gender, head: npc.head, outfit: npc.outfit, skin: npc.skin, beard: npc.beard, glasses: npc.glasses, accent: npc.accent }).replace(/"/g, "&quot;");
    var html = '<div class="npc-card" style="margin-bottom:10px;">' +
      '<canvas class="mini-av" data-av="' + avJson + '"></canvas>' +
      '<div class="npc-meta"><b>' + tr(npc.name) + '</b><span>' + tr(npc.role) + '</span>' +
      '<div class="npc-lv">⭐ ' + TU.friendLv + ' Lv.' + lv + '/5</div></div></div>' +
      '<div class="row-banner" style="margin-bottom:10px;"><div><span>"' + tr(npc.quote) + '"</span></div></div>' +
      '<div class="grid2">' +
      '<button class="card-btn" id="npcGreet">🤝 ' + TU.greetBtn + '</button>' +
      '<button class="card-btn" id="npcChat">💬 ' + TU.chatBtn + '</button>' +
      '<button class="card-btn gold" id="npcGift" style="grid-column:1/-1;">🌴 ' + TU.giftBtn + '</button>';
    if (npc.id === "imam_yunus" && !state.family.married) {
      html += '<button class="card-btn gold" id="npcNikahGo" style="grid-column:1/-1;">💍 ' + TU.nikahJourneyTitle + '</button>';
    }
    html += '</div>';
    bodyEl.innerHTML = html;
    renderMiniAvatars(bodyEl);
    $("sheetBackdrop").classList.add("open");
    renderMiniAvatars(bodyEl);

    $("npcGreet").onclick = function () {
      addNpcXp(npc.id, 1, "🤝");
      clampNeed("joy", 6); clampNeed("family", 8); state.barakah += 4;
      playSfx("tap");
      showToast(fmt(TU.greetToast, { name: tr(npc.name) }));
      saveState(); refreshHUD(); openNpcSheet(npc.id);
    };
    $("npcChat").onclick = function () {
      addNpcXp(npc.id, 2, "💬");
      clampNeed("joy", 10); clampNeed("family", 12); state.barakah += 7;
      playSfx("good");
      showToast("💬 " + tr(npc.quote));
      saveState(); refreshHUD(); openNpcSheet(npc.id);
    };
    $("npcGift").onclick = function () {
      if (state.gold < 15) { showToast(T.notEnoughGold); return; }
      state.gold -= 15;
      addNpcXp(npc.id, 4, "🌴");
      clampNeed("joy", 14); clampNeed("family", 18); state.barakah += 12;
      playSfx("clear");
      showToast(fmt(TU.giftToast, { name: tr(npc.name) }));
      saveState(); refreshHUD(); openNpcSheet(npc.id);
    };
    if ($("npcNikahGo")) $("npcNikahGo").onclick = function () { openSheet("family"); };
  }

  function startAction(type, durationSec, bubbleIcon, onComplete) {
    state.action = {
      type: type,
      dur: durationSec,
      elapsed: 0,
      progress: 0,
      onComplete: onComplete
    };
    state.bubble = bubbleIcon;
    state.bubbleTimer = durationSec + 1.0;
  }

  // === CORE SIMS ACTIONS ===
  function doWudu() {
    closeSheet();
    walkToStation(state.location === "masjid" ? "wudu" : "kitchen", function () {
      playSfx("water");
      startAction("wudu", 1.8, "💧", function () {
        state.wuduReady = true;
        clampNeed("wudu", 45 + getDecorBonus("wudu"));
        clampNeed("iman", 8);
        state.barakah += 5;
        addFloat("💧 " + T.needs.wudu + " +45", "#5eead4");
        showToast(T.wuduReady);
        saveState();
        refreshHUD();
      });
    });
  }

  function doPray(forcePrayerId) {
    closeSheet();
    walkToStation("prayer", function () {
      var dh = D.DHIKR[dhikrIdx++ % D.DHIKR.length];
      showDhikr(dh);
      playSfx("light");
      startAction("pray", 2.4, "🕌", function () {
        var cur = forcePrayerId ? D.PRAYERS.find(function (p) { return p.id === forcePrayerId; }) : getCurrentPrayer();
        var mult = state.wuduReady ? 1.5 : 1.0;
        var bGain = Math.round((12 + getDecorBonus("iman")) * mult);
        state.barakah += bGain;
        clampNeed("iman", 26 + getDecorBonus("iman"));
        clampNeed("joy", 12);
        clampNeed("energy", -4);
        if (cur && !state.prayersDone[cur.id]) {
          state.prayersDone[cur.id] = true;
          state.gold += 15;
          addFloat("🕌 +15🪙 +" + bGain + "✨", "#8af7cf");
          var doneCount = Object.keys(state.prayersDone).length;
          if (doneCount >= 5) {
            state.prayerStreak++;
            state.gold += 40;
            state.barakah += 30;
            showToast(T.prayAllDone + " (+40🪙)");
            playSfx("clear");
          } else {
            showToast(tr(cur.name) + " · " + T.prayDone);
            playSfx("good");
          }
        } else {
          addFloat("🕌 +" + bGain + "✨", "#8af7cf");
          showToast(T.noPrayerNow + " (+" + bGain + "✨)");
          playSfx("good");
        }
        if (!state.wuduReady) showToast(T.wuduNeed);
        saveState();
        refreshHUD();
      });
    });
  }

  function doQuran() {
    closeSheet();
    walkToStation("prayer", function () {
      var dh = D.DHIKR[dhikrIdx++ % D.DHIKR.length];
      showDhikr(dh);
      playSfx("light");
      startAction("pray", 2.0, "📖", function () {
        var bGain = 10 + getDecorBonus("iman");
        state.barakah += bGain;
        clampNeed("iman", 22);
        clampNeed("joy", 16);
        addFloat("📖 +" + bGain + "✨", "#f6cc58");
        showToast(dh.ar + " · " + dh.tr);
        saveState();
        refreshHUD();
      });
    });
  }

  function doSleep() {
    closeSheet();
    walkToStation("bed", function () {
      playSfx("soft");
      startAction("sleep", 2.2, "🌙", function () {
        clampNeed("energy", 65 + getDecorBonus("energy"));
        clampNeed("joy", 10);
        // Advance nicely to Fajr if late night
        if (state.hour >= 21 || state.hour < 4.5) {
          if (state.hour >= 21) advanceDay();
          state.hour = 4.75;
        } else {
          state.hour = (state.hour + 2.5) % 24;
        }
        addFloat("🛏️ " + T.needs.energy + " +65", "#93c5fd");
        saveState();
        refreshHUD();
      });
    });
  }

  function doCook(recipeId) {
    var rec = D.RECIPES.find(function (r) { return r.id === recipeId; });
    if (!rec) return;
    if (rec.travelReq && state.travels.indexOf(rec.travelReq) < 0) {
      var trv = (D.TRAVELS || []).find(function (x) { return x.id === rec.travelReq; });
      showToast(fmt(TU.travelLocked, { place: trv ? tr(trv.name) : rec.travelReq }));
      return;
    }
    if (state.cookLv < rec.reqLv) return;
    if (state.location !== "home") travelToLocation("home", true);
    if (isRamadanDaylight()) {
      showToast(T.fastingWarn);
      playSfx("soft");
      return;
    }
    if (state.gold < rec.cost) {
      showToast(T.notEnoughGold);
      return;
    }
    state.gold -= rec.cost;
    closeSheet();
    walkToStation("kitchen", function () {
      playSfx("tap");
      startAction("cook", 2.2, rec.icon, function () {
        var gBonus = 0;
        if (state.groceries > 0) { state.groceries--; gBonus = 12; }
        clampNeed("hunger", rec.hunger + gBonus + getDecorBonus("hunger"));
        clampNeed("joy", rec.joy);
        if (state.family.married) clampNeed("family", 10);
        state.cookXp += rec.xp;
        var needXp = state.cookLv * 40;
        if (state.cookLv < 5 && state.cookXp >= needXp) {
          state.cookXp -= needXp;
          state.cookLv++;
          playSfx("clear");
          addFloat("👩‍🍳 Lv." + state.cookLv + "!", "#f6cc58");
        } else {
          playSfx("good");
          addFloat(rec.icon + " +" + rec.hunger, "#fcd34d");
        }
        if (state.ramadan.active && state.hour < 5.5) {
          showToast(T.suhoorOk);
          state.barakah += 12;
        } else if (state.ramadan.active && state.hour >= 18.0) {
          showToast(T.iftarOk);
          state.barakah += 18;
          clampNeed("family", 14);
        } else {
          showToast(tr(rec.name) + " · Bismillah!");
        }
        saveState();
        refreshHUD();
      });
    });
  }

  function doWorkShift() {
    if (state.needs.energy < 15) {
      showToast(fmt(T.restCoach, { n: T.needs.energy }));
      playSfx("soft");
      return;
    }
    var car = D.CAREERS.find(function (c) { return c.id === state.careerId; }) || D.CAREERS[0];
    var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
    closeSheet();
    walkToStation("desk", function () {
      playSfx("tap");
      startAction("work", 2.5, car.icon, function () {
        var pay = car.basePay + state.careerRank * 20 + house.bonus + getDecorBonus("gold");
        state.gold += pay;
        state.barakah += 4;
        clampNeed("energy", -18);
        clampNeed("hunger", -10);
        clampNeed("joy", 6);
        state.hour = (state.hour + 2.0);
        if (state.hour >= 24) { state.hour -= 24; advanceDay(); }
        state.careerXp += 25;
        var needXp = (state.careerRank + 1) * 50;
        if (state.careerRank < 4 && state.careerXp >= needXp) {
          state.careerXp -= needXp;
          state.careerRank++;
          var rankTitle = (car.ranks[lang] || car.ranks.en)[state.careerRank];
          showToast(fmt(T.promoted, { r: rankTitle }));
          playSfx("clear");
          addFloat("🎉 " + rankTitle, "#f6cc58");
        } else {
          playSfx("coin");
          addFloat("+" + pay + "🪙", "#f6cc58");
        }
        saveState();
        refreshHUD();
      });
    });
  }

  function advanceDay() {
    state.day++;
    state.prayersDone = {};
    state.wuduReady = false;
    if (state.ramadan.active) {
      state.ramadan.day++;
      state.ramadan.fastedDays++;
      state.ramadan.taraweehDone = false;
      if (state.ramadan.day > 30) {
        state.ramadan.active = false;
        state.ramadan.eidDone = false;
        showToast(T.eidBtn);
      }
    } else if (state.day % 10 === 0) {
      state.monthIdx = (state.monthIdx + 1) % T.months.length;
      if (state.monthIdx === 3) {
        state.ramadan.active = true;
        state.ramadan.day = 1;
      }
    }
  }

  // === MAIN APP QUIZ SYNC ===
  function getAppAnsweredCount() {
    try {
      var app = JSON.parse(localStorage.getItem(APP_KEY) || "{}");
      return (app && app.games && app.games.answered) ? Number(app.games.answered) : 0;
    } catch (e) { return 0; }
  }

  function claimAppQuizBonus() {
    var total = getAppAnsweredCount();
    var diff = Math.max(0, total - (state.claimedAppAnswered || 0));
    if (diff <= 0) { showToast(T.appQuizClaimed); return; }
    var reward = diff * 15;
    state.claimedAppAnswered = total;
    state.gold += reward;
    state.barakah += diff * 5;
    playSfx("coin");
    addFloat("+" + reward + "🪙", "#f6cc58");
    showToast("+" + reward + "🪙");
    saveState();
    refreshHUD();
    openSheet("quiz");
  }

  // === UI LOCALIZATION & HUD ===
  function applyStaticStrings() {
    document.title = T.title + " · My Muslim Life";
    $("lblBack").textContent = T.back;
    $("lblWardrobe").textContent = T.wardrobe;
    $("lblWudu").textContent = T.actWudu.split(" ")[0];
    $("lblPray").textContent = T.actPray.split(" ")[0];
    $("lblQuran").textContent = T.actQuran.split(" ")[0];
    $("lblSleep").textContent = T.actSleep.split(" ")[0];
    var tabLabels = {
      home: T.tabs.home,
      town: TU.tabTown || "Town",
      cook: TU.tabCookShop || T.tabs.cook,
      family: TU.tabFamilyNikah || T.tabs.family,
      decor: TU.tabHomeRamadan || T.tabs.decor,
      quiz: T.tabs.quiz
    };
    document.querySelectorAll("[data-tk]").forEach(function (el) {
      var k = el.getAttribute("data-tk");
      el.textContent = tabLabels[k] || T.tabs[k] || "";
    });
    $("crTitle").textContent = T.createTitle;
    $("crSub").textContent = T.createSub;
    $("lblFemale").textContent = T.female;
    $("lblMale").textContent = T.male;
    $("crName").placeholder = T.namePh;
  }

  function refreshHUD() {
    $("valGold").textContent = Math.floor(state.gold);
    $("valBarakah").textContent = Math.floor(state.barakah);
    $("btnSpeed").textContent = state.speed === 0 ? "⏸" : state.speed + "×";
    $("btnSfx").textContent = (window.FSG && window.FSG.sfxOn()) ? "🔊" : "🔇";

    var hh = Math.floor(state.hour) % 24;
    var mm = Math.floor((state.hour - Math.floor(state.hour)) * 60);
    $("lblClock").textContent = (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;

    var monthName = state.ramadan.active ? T.months[3] : (T.months[state.monthIdx % T.months.length] || T.months[0]);
    $("lblDate").textContent = state.day + T.day + " · " + monthName;
    var rTag = $("ramadanTag");
    if (state.ramadan.active) {
      rTag.hidden = false;
      rTag.textContent = fmt(T.ramadanActive, { d: state.ramadan.day });
    } else {
      rTag.hidden = true;
    }

    // Character & House badges
    var car = D.CAREERS.find(function (c) { return c.id === state.careerId; }) || D.CAREERS[0];
    var rankTitle = (car.ranks[lang] || car.ranks.en)[state.careerRank] || "";
    $("badgeName").textContent = state.char.name || (state.char.gender === "f" ? T.defaultNameF : T.defaultNameM);
    $("badgeRole").textContent = car.icon + " " + rankTitle + (state.family.married ? " · 💍" : "") + (state.family.hasBaby ? "👶" : "");
    var curLoc = getLocObj(state.location);
    var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
    var badgeLabel = state.location === "home" ? tr(house.name) : tr(curLoc.name);
    $("houseBadge").innerHTML = "🗺️ <span>" + curLoc.icon + " " + badgeLabel + "</span> ▾";
    refreshQuickActions();

    // 5 Daily Prayers Strip
    var curP = getCurrentPrayer();
    var pHtml = "";
    D.PRAYERS.forEach(function (p) {
      var done = !!state.prayersDone[p.id];
      var active = curP && curP.id === p.id;
      var cls = "p-dot" + (done ? " done" : active ? " active" : "");
      pHtml += '<button class="' + cls + '" data-pid="' + p.id + '" type="button">' + (done ? "✓" : p.icon) + " " + tr(p.name) + "</button>";
    });
    $("prayersStrip").innerHTML = pHtml;
    $("prayersStrip").querySelectorAll(".p-dot").forEach(function (b) {
      b.onclick = function () { doPray(b.getAttribute("data-pid")); };
    });

    // 6 Sims Needs Strip
    var needKeys = ["iman", "energy", "hunger", "wudu", "joy", "family"];
    var nHtml = "";
    needKeys.forEach(function (k) {
      var v = Math.round(state.needs[k] || 0);
      var col = v >= 60 ? "#23b98a" : v >= 30 ? "#f6cc58" : "#e57a67";
      nHtml += '<div class="need-item"><div class="need-lbl"><span>' + T.needs[k] + "</span><span>" + v + '</span></div>' +
               '<div class="need-track"><div class="need-fill" style="width:' + v + "%;background:" + col + '"></div></div></div>';
    });
    $("needsBar").innerHTML = nHtml;
  }

  // === BOTTOM DRAWER SHEETS ===
  function setQA(id, ico, lbl, fn) {
    var el = $(id);
    if (!el) return;
    el.innerHTML = ico + " <span>" + lbl + "</span>";
    el.onclick = fn;
  }

  function refreshQuickActions() {
    var loc = state.location || "home";
    if (loc === "masjid") {
      setQA("qaWudu", "💧", T.actWudu.split(" ")[0], doWudu);
      setQA("qaPray", "🕌", TU.qaCongPray, doCongregationalPray);
      setQA("qaQuran", "📖", TU.qaKhutbah, doImamKhutbah);
      setQA("qaSleep", "🤲", TU.qaSadaqah, doTownSadaqah);
    } else if (loc === "bazaar") {
      setQA("qaWudu", "🧺", TU.qaGroceries, doBuyGroceries);
      setQA("qaPray", "☕", TU.qaCafeShift, doCafeShift);
      setQA("qaQuran", "🫖", TU.qaTea, doNeighborTea);
      setQA("qaSleep", "🏠", TU.qaGoHome, function () { travelToLocation("home"); });
    } else if (loc === "work") {
      setQA("qaWudu", "💼", TU.qaWorkShift, doWorkShift);
      setQA("qaPray", "📚", TU.qaSkill, doSkillStudy);
      setQA("qaQuran", "☕", TU.qaCoffee, doCoffeeBreak);
      setQA("qaSleep", "🏠", TU.qaGoHome, function () { travelToLocation("home"); });
    } else if (loc === "park") {
      setQA("qaWudu", "🌿", TU.qaWalk, doDhikrWalk);
      setQA("qaPray", "🧺", TU.qaPicnic, doParkPicnic);
      setQA("qaQuran", "✈️", TU.qaTravel, function () { openSheet("town"); });
      setQA("qaSleep", "🏠", TU.qaGoHome, function () { travelToLocation("home"); });
    } else {
      setQA("qaWudu", "💧", T.actWudu.split(" ")[0], doWudu);
      setQA("qaPray", "🕌", T.actPray.split(" ")[0], function () { doPray(); });
      setQA("qaQuran", "📖", T.actQuran.split(" ")[0], doQuran);
      setQA("qaSleep", "🛏️", T.actSleep.split(" ")[0], doSleep);
    }
  }

  function closeSheet() {
    $("sheetBackdrop").classList.remove("open");
    activeTab = "home";
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === "home");
    });
  }

  function openSheet(tab) {
    if (tab === "home") { closeSheet(); return; }
    activeTab = tab;
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === tab);
    });
    var titleEl = $("sheetTitle"), bodyEl = $("sheetBody");
    bodyEl.innerHTML = "";

    if (tab === "town") {
      titleEl.textContent = "🗺️ " + TU.townTitle;
      var tHtml = '<div class="loc-list">';
      (D.LOCATIONS || []).forEach(function (loc) {
        var isHere = state.location === loc.id;
        var npcNames = (loc.npcs || []).map(function (nid) {
          var n = (D.NPCS || []).find(function (x) { return x.id === nid; });
          return n ? tr(n.name) : "";
        }).filter(Boolean).join(" · ");
        tHtml += '<div class="loc-card' + (isHere ? " current" : "") + '">' +
          '<div class="loc-ico">' + loc.icon + '</div>' +
          '<div class="loc-info"><b>' + tr(loc.name) + '</b><small>' + tr(loc.desc) + '</small>' +
          (npcNames ? '<div class="loc-npcs">👥 ' + npcNames + '</div>' : '') + '</div>' +
          '<button class="btn-pill ' + (isHere ? "em" : "gold") + '" data-loc="' + loc.id + '"' + (isHere ? " disabled" : "") + '>' +
          (isHere ? TU.hereBadge : TU.goBtn) + '</button></div>';
      });
      tHtml += '</div>';

      tHtml += '<div class="sec-h">👥 ' + TU.neighborsTitle + '</div><div class="grid2">';
      (D.NPCS || []).forEach(function (npc) {
        var lv = getNpcLevel(npc.id);
        var avJ = JSON.stringify({ gender: npc.gender, head: npc.head, outfit: npc.outfit, skin: npc.skin, beard: npc.beard, glasses: npc.glasses, accent: npc.accent }).replace(/"/g, "&quot;");
        tHtml += '<div class="npc-card" data-npc="' + npc.id + '" style="cursor:pointer;">' +
          '<canvas class="mini-av" data-av="' + avJ + '"></canvas>' +
          '<div class="npc-meta"><b>' + tr(npc.name) + '</b><span>' + tr(npc.role) + '</span>' +
          '<div class="npc-lv">⭐ Lv.' + lv + '</div></div></div>';
      });
      tHtml += '</div>';

      tHtml += '<div class="sec-h">✈️ ' + TU.travelTitle + ' (' + TU.passportCount + ': ' + state.travels.length + '/' + (D.TRAVELS || []).length + ')</div><div class="grid2">';
      (D.TRAVELS || []).forEach(function (trv) {
        var vis = state.travels.indexOf(trv.id) >= 0;
        var rec = D.RECIPES.find(function (r) { return r.id === trv.recipeId; });
        tHtml += '<div class="travel-card' + (vis ? " visited" : "") + '">' +
          '<div class="travel-top"><span class="travel-flag">' + trv.flag + '</span><span class="sw-price">' + trv.cost + '🪙</span></div>' +
          '<div class="card-name">' + tr(trv.name) + '</div>' +
          '<div class="card-sub">' + (rec ? rec.icon + " " + tr(rec.name) : "") + ' · ' + tr(trv.souvenir) + '</div>' +
          '<button class="card-btn' + (vis ? "" : " gold") + '" data-trv="' + trv.id + '">' +
          (vis ? "✓ " + TU.visitedBtn : "✈️ " + TU.travelBtn) + '</button></div>';
      });
      tHtml += '</div>';

      bodyEl.innerHTML = tHtml;
      renderMiniAvatars(bodyEl);
      bodyEl.querySelectorAll("[data-loc]").forEach(function (b) {
        b.onclick = function () { travelToLocation(b.getAttribute("data-loc")); closeSheet(); };
      });
      bodyEl.querySelectorAll("[data-npc]").forEach(function (el) {
        el.onclick = function () { openNpcSheet(el.getAttribute("data-npc")); };
      });
      bodyEl.querySelectorAll("[data-trv]").forEach(function (b) {
        b.onclick = function () { doWorldTravel(b.getAttribute("data-trv")); };
      });
    } else if (tab === "cook") {
      titleEl.textContent = "🍲 " + (TU.tabCookShop || T.cookTitle) + " (" + T.cookLv + " " + state.cookLv + ")";
      var html = "";
      if (isRamadanDaylight()) {
        html += '<div class="row-banner"><div><b>🌙 ' + T.fastingWarn + '</b></div></div>';
      }
      html += '<div class="row-banner" style="margin-bottom:8px;"><div><b>🧺 ' + TU.groceriesTitle + ' (' + TU.groceriesStock + ': ' + (state.groceries || 0) + ')</b><span>' + TU.groceriesDesc + '</span></div>' +
        '<button class="btn-pill gold" id="btnBuyGroc" type="button">25🪙 +3</button></div>';
      html += '<div class="grid2">';
      D.RECIPES.forEach(function (r) {
        var trvLocked = r.travelReq && state.travels.indexOf(r.travelReq) < 0;
        var lvLocked = state.cookLv < r.reqLv;
        var locked = trvLocked || lvLocked;
        var lockText = "";
        if (trvLocked) {
          var trv = (D.TRAVELS || []).find(function (x) { return x.id === r.travelReq; });
          lockText = fmt(TU.travelLocked, { place: trv ? trv.flag : r.travelReq });
        } else if (lvLocked) {
          lockText = fmt(T.lockedLv, { n: r.reqLv });
        }
        html += '<div class="card">' +
          '<div class="card-top"><span class="card-ico">' + r.icon + '</span><span class="sw-price">' + (r.cost ? r.cost + "🪙" : "FREE") + "</span></div>" +
          '<div class="card-name">' + tr(r.name) + '</div>' +
          '<div class="card-sub">' + T.needs.hunger + " +" + r.hunger + " · " + T.needs.joy + " +" + r.joy + '</div>' +
          '<button class="card-btn' + (locked ? "" : " gold") + '" data-rec="' + r.id + '"' + (locked ? " disabled" : "") + ">" +
          (locked ? lockText : T.cookBtn) + "</button></div>";
      });
      html += "</div>";
      bodyEl.innerHTML = html;
      $("btnBuyGroc").onclick = function () { doBuyGroceries(); openSheet("cook"); };
      bodyEl.querySelectorAll("[data-rec]").forEach(function (b) {
        b.onclick = function () { doCook(b.getAttribute("data-rec")); };
      });
    } else if (tab === "work") {
      titleEl.textContent = "💼 " + T.workTitle;
      var curCar = D.CAREERS.find(function (c) { return c.id === state.careerId; }) || D.CAREERS[0];
      var curRank = (curCar.ranks[lang] || curCar.ranks.en)[state.careerRank];
      var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
      var pay = curCar.basePay + state.careerRank * 20 + house.bonus + getDecorBonus("gold");
      var wHtml = '<div class="row-banner"><div><b>' + curCar.icon + " " + tr(curCar.name) + " · Lv." + (state.careerRank + 1) + '</b>' +
        '<span>' + T.rank + ": " + curRank + " · " + T.pay + ": " + pay + "🪙</span></div>" +
        '<button class="btn-pill gold" id="btnWorkNow" type="button">' + T.workShift + "</button></div>";
      wHtml += '<div class="sec-h">' + T.switchJob + '</div><div class="grid2">';
      D.CAREERS.forEach(function (c) {
        var active = c.id === state.careerId;
        wHtml += '<div class="card' + (active ? " active" : "") + '">' +
          '<div class="card-top"><span class="card-ico">' + c.icon + '</span><span class="sw-price">' + c.basePay + '🪙+</span></div>' +
          '<div class="card-name">' + tr(c.name) + '</div>' +
          '<div class="card-sub">' + (c.ranks[lang] || c.ranks.en)[0] + ' → Lv.5</div>' +
          '<button class="card-btn" data-cid="' + c.id + '">' + (active ? T.equipped : T.switchJob) + "</button></div>";
      });
      wHtml += "</div>";
      bodyEl.innerHTML = wHtml;
      $("btnWorkNow").onclick = doWorkShift;
      bodyEl.querySelectorAll("[data-cid]").forEach(function (b) {
        b.onclick = function () {
          state.careerId = b.getAttribute("data-cid");
          state.careerRank = 0; state.careerXp = 0;
          saveState(); refreshHUD(); openSheet("work");
        };
      });
    } else if (tab === "decor") {
      titleEl.textContent = "🛋️ " + (TU.tabHomeRamadan || T.decorTitle);
      var dHtml = '<div style="margin-bottom:8px;"><button class="card-btn" id="btnOpenWorkFromHome" style="width:100%;padding:8px;">' + TU.careerQuickBtn + '</button></div>';
      dHtml += '<div class="sec-h">' + TU.ramadanSecTitle + '</div><div class="grid2" style="margin-bottom:6px;">';
      if (!state.ramadan.active) {
        dHtml += '<button class="card-btn gold" id="btnStartRam" style="grid-column:1/-1;padding:9px;">' + T.startRamadan + "</button>";
      } else {
        dHtml += '<div class="row-banner" style="grid-column:1/-1;"><div><b>' + fmt(T.ramadanActive, { d: state.ramadan.day }) + '</b><span>' + T.fastingWarn + '</span></div></div>';
        dHtml += '<button class="card-btn" id="btnTaraweeh">🕌 ' + T.taraweehBtn + "</button>";
        dHtml += '<button class="card-btn gold" id="btnEid">🎉 ' + T.eidBtn + "</button>";
      }
      dHtml += '</div>';

      dHtml += '<div class="sec-h">' + T.housesSec + '</div>';
      D.HOUSES.forEach(function (h) {
        var cur = state.houseTier === h.tier;
        var owned = state.houseTier >= h.tier;
        dHtml += '<div class="row-banner" style="margin-bottom:4px;"><div><b>🏠 ' + tr(h.name) + '</b><span>' + tr(h.desc) + '</span></div>' +
          '<button class="btn-pill ' + (cur ? "em" : "gold") + '" data-hid="' + h.tier + '"' + (cur ? " disabled" : "") + ">" +
          (cur ? T.currentHome : owned ? T.moveIn : h.price + "🪙 " + T.moveIn) + "</button></div>";
      });
      dHtml += '<div class="sec-h">' + T.furnitureSec + '</div><div class="grid2">';
      D.DECOR.forEach(function (it) {
        var owned = state.decorOwned.indexOf(it.id) >= 0;
        dHtml += '<div class="card' + (owned ? " owned" : "") + '">' +
          '<div class="card-top"><span class="card-ico">' + it.icon + '</span><span class="sw-price">' + (owned ? "✓" : it.price + "🪙") + '</span></div>' +
          '<div class="card-name">' + tr(it.name) + '</div>' +
          '<div class="card-sub">+' + it.val + " " + (T.needs[it.stat] || T.gold) + '</div>' +
          '<button class="card-btn' + (owned ? "" : " gold") + '" data-did="' + it.id + '"' + (owned ? " disabled" : "") + ">" +
          (owned ? T.placed : T.placeItem) + "</button></div>";
      });
      dHtml += "</div>";
      bodyEl.innerHTML = dHtml;
      $("btnOpenWorkFromHome").onclick = function () { openSheet("work"); };
      if ($("btnStartRam")) $("btnStartRam").onclick = function () {
        state.ramadan.active = true; state.ramadan.day = 1; state.monthIdx = 3;
        state.hour = 18.25;
        playSfx("clear"); showToast(fmt(T.ramadanActive, { d: 1 }));
        saveState(); refreshHUD(); openSheet("decor");
      };
      if ($("btnTaraweeh")) $("btnTaraweeh").onclick = function () {
        state.hour = 20.5; state.ramadan.taraweehDone = true;
        state.barakah += 25; clampNeed("iman", 25); clampNeed("joy", 15);
        playSfx("good"); showToast("🕌 " + T.taraweehBtn + " (+25✨)");
        saveState(); refreshHUD(); closeSheet(); doPray("isha");
      };
      if ($("btnEid")) $("btnEid").onclick = function () {
        state.ramadan.active = false; state.ramadan.eidDone = true;
        state.gold += 120; state.barakah += 50; clampNeed("joy", 40); clampNeed("family", 30);
        playSfx("clear"); showToast(T.eidDone + " (+120🪙)");
        addFloat("🎉 Eid Mubarak! +120🪙", "#f6cc58");
        saveState(); refreshHUD(); closeSheet();
      };
      bodyEl.querySelectorAll("[data-hid]").forEach(function (b) {
        b.onclick = function () {
          var tier = +b.getAttribute("data-hid");
          var h = D.HOUSES[tier];
          if (tier > state.houseTier) {
            if (state.gold < h.price) { showToast(T.notEnoughGold); return; }
            state.gold -= h.price;
          }
          state.houseTier = tier;
          if (state.location === "home") state.pos = { x: h.stations.center.x, y: h.stations.center.y };
          state.spousePos = { x: Math.min(0.82, h.stations.center.x + 0.09), y: h.stations.center.y - 0.02 };
          playSfx("clear"); showToast("🏠 " + tr(h.name));
          saveState(); refreshHUD(); openSheet("decor");
        };
      });
      bodyEl.querySelectorAll("[data-did]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-did");
          var it = D.DECOR.find(function (x) { return x.id === id; });
          if (!it || state.decorOwned.indexOf(id) >= 0) return;
          if (state.gold < it.price) { showToast(T.notEnoughGold); return; }
          state.gold -= it.price;
          state.decorOwned.push(id);
          clampNeed("joy", 12);
          playSfx("coin");
          addFloat(it.icon + " " + tr(it.name), "#8af7cf");
          saveState(); refreshHUD(); openSheet("decor");
        };
      });
    } else if (tab === "family") {
      titleEl.textContent = "💍 " + TU.nikahJourneyTitle;
      var nk = state.nikah || (state.nikah = { step: 0, prospectId: null, walimahDone: false });
      var spGender = state.char.gender === "f" ? "m" : "f";
      var pList = (D.PROSPECTS && D.PROSPECTS[spGender]) || [];
      var chosen = pList.find(function (p) { return p.id === nk.prospectId; }) || null;
      var fHtml = '<div class="row-banner" style="margin-bottom:8px;"><div><b>🕌 ' + TU.nikahJourneyTitle + '</b><span>' + TU.nikahNoDating + '</span></div></div>';

      // Step 1: Ta'aruf
      var s1Cls = nk.step > 0 ? "done" : "active";
      fHtml += '<div class="nikah-step ' + s1Cls + '"><div class="nikah-head"><b>' + TU.step1Title + '</b>' + (nk.step > 0 ? '<span>' + TU.stepDone + '</span>' : '') + '</div>' +
        '<div class="nikah-desc">' + TU.step1Desc + '</div>';
      if (nk.step === 0) {
        pList.forEach(function (p) {
          var avJ = JSON.stringify({ gender: p.gender, head: p.head, outfit: p.outfit, skin: p.skin, beard: p.beard, glasses: p.glasses, accent: p.accent }).replace(/"/g, "&quot;");
          fHtml += '<div class="prospect-card"><canvas class="mini-av" data-av="' + avJ + '"></canvas>' +
            '<div class="p-info"><b>' + tr(p.name) + '</b><small>' + tr(p.bio) + '</small>' +
            '<button class="btn-pill gold" data-pick-p="' + p.id + '" type="button">' + TU.chooseProspect + '</button></div></div>';
        });
      } else if (chosen) {
        fHtml += '<div class="npc-lv">💍 ' + tr(chosen.name) + '</div>';
      }
      fHtml += '</div>';

      // Step 2: Salat al-Istikhara
      var s2Cls = nk.step > 1 ? "done" : nk.step === 1 ? "active" : "locked";
      fHtml += '<div class="nikah-step ' + s2Cls + '"><div class="nikah-head"><b>' + TU.step2Title + '</b>' + (nk.step > 1 ? '<span>' + TU.stepDone + '</span>' : '') + '</div>' +
        '<div class="nikah-desc">' + TU.step2Desc + '</div>' +
        (nk.step === 1 ? '<button class="card-btn gold" id="btnStep2">' + TU.doIstikhara + '</button>' : '') + '</div>';

      // Step 3: Wali Meeting & Khitbah
      var s3Cls = nk.step > 2 ? "done" : nk.step === 2 ? "active" : "locked";
      fHtml += '<div class="nikah-step ' + s3Cls + '"><div class="nikah-head"><b>' + TU.step3Title + '</b>' + (nk.step > 2 ? '<span>' + TU.stepDone + '</span>' : '') + '</div>' +
        '<div class="nikah-desc">' + TU.step3Desc + '</div>' +
        (nk.step === 2 ? '<button class="card-btn gold" id="btnStep3">' + TU.doWali + '</button>' : '') + '</div>';

      // Step 4: Masjid Nikah Ceremony (verified blessed Dua in DOM!)
      var s4Cls = nk.step > 3 ? "done" : nk.step === 3 ? "active" : "locked";
      fHtml += '<div class="nikah-step ' + s4Cls + '"><div class="nikah-head"><b>' + TU.step4Title + '</b>' + (nk.step > 3 ? '<span>' + TU.stepDone + '</span>' : '') + '</div>' +
        '<div class="nikah-desc">' + TU.step4Desc + '</div>';
      if (nk.step >= 3) {
        fHtml += '<div class="nikah-dua-box"><div class="nikah-dua-ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</div>' +
          '<div class="nikah-dua-tr">' + TU.nikahDuaTr + '</div></div>';
      }
      if (nk.step === 3) {
        fHtml += '<button class="card-btn gold" id="btnStep4">' + TU.doNikah + '</button>';
      }
      fHtml += '</div>';

      // Step 5: Walimah Feast
      var s5Cls = nk.step > 4 ? "done" : nk.step === 4 ? "active" : "locked";
      fHtml += '<div class="nikah-step ' + s5Cls + '"><div class="nikah-head"><b>' + TU.step5Title + '</b>' + (nk.step > 4 ? '<span>' + TU.stepDone + '</span>' : '') + '</div>' +
        '<div class="nikah-desc">' + TU.step5Desc + '</div>' +
        (nk.step === 4 ? '<button class="card-btn gold" id="btnStep5">' + TU.doWalimah + '</button>' : '') + '</div>';

      if (state.family.married) {
        fHtml += '<div class="sec-h">💛 ' + TU.marriedBlessed + '</div>';
        if (state.houseTier < 1) {
          fHtml += '<div class="row-banner" style="margin-bottom:8px;"><div><span>' + TU.moveAptHint + '</span></div>' +
            '<button class="btn-pill gold" id="btnGoApt" type="button">🏠</button></div>';
        }
        fHtml += '<div class="grid2">';
        fHtml += '<div class="row-banner" style="grid-column:1/-1;"><div><b>💍 ' + T.spouseLabel + ": " + state.family.spouseName + '</b><span>' + T.needs.family + " " + Math.round(state.needs.family) + '/100</span></div></div>';
        fHtml += '<button class="card-btn" id="btnChatSpouse">🫖 ' + T.chatSpouse + "</button>";
        fHtml += '<button class="card-btn" id="btnPrayTogether">🕌 ' + T.prayTogether + "</button>";
        if (!state.family.hasBaby) {
          var hasCrib = state.decorOwned.indexOf("baby_crib") >= 0 && state.houseTier >= 1;
          fHtml += '<div class="card" style="grid-column:1/-1;"><div class="card-name">' + T.babyBtn + '</div>' +
            '<div class="card-sub">' + T.babyNeed + '</div>' +
            '<button class="card-btn gold" id="btnWelcomeBaby"' + (hasCrib ? "" : " disabled") + ">" + T.babyBtn + "</button></div>";
        } else {
          fHtml += '<button class="card-btn gold" id="btnRockBaby">👶 ' + T.rockBaby + "</button>";
          fHtml += '<button class="card-btn" id="btnStoryBaby">📖 ' + T.storyBaby + "</button>";
        }
        fHtml += '</div>';
      }

      bodyEl.innerHTML = fHtml;
      renderMiniAvatars(bodyEl);

      bodyEl.querySelectorAll("[data-pick-p]").forEach(function (b) {
        b.onclick = function () {
          var pid = b.getAttribute("data-pick-p");
          var p = pList.find(function (x) { return x.id === pid; });
          if (!p) return;
          nk.prospectId = p.id;
          nk.step = 1;
          state.family.spouseName = tr(p.name);
          state.barakah += 10;
          addNpcXp("imam_yunus", 2, "💍");
          playSfx("good");
          showToast("🤝 " + tr(p.name) + " · " + TU.step1Title);
          saveState(); refreshHUD(); openSheet("family");
        };
      });
      if ($("btnStep2")) $("btnStep2").onclick = function () {
        nk.step = 2;
        clampNeed("iman", 15);
        state.barakah += 15;
        playSfx("good");
        showDhikr(D.DHIKR[1]);
        showToast(TU.istikharaDone);
        saveState(); refreshHUD(); openSheet("family");
      };
      if ($("btnStep3")) $("btnStep3").onclick = function () {
        nk.step = 3;
        clampNeed("family", 18); clampNeed("joy", 15);
        state.barakah += 20;
        travelToLocation("bazaar", true);
        playSfx("good");
        showToast(TU.waliDone);
        saveState(); refreshHUD(); openSheet("family");
      };
      if ($("btnStep4")) $("btnStep4").onclick = function () {
        if (state.gold < 200) { showToast(T.notEnoughGold); return; }
        state.gold -= 200;
        nk.step = 4;
        state.family.married = true;
        state.barakah += 60;
        clampNeed("family", 35); clampNeed("joy", 40); clampNeed("iman", 20);
        travelToLocation("masjid", true);
        addNpcXp("imam_yunus", 3, "💍");
        playSfx("clear");
        showToast(TU.nikahDone);
        addFloat("💍 BarakAllahu Lakuma!", "#f6cc58");
        saveState(); refreshHUD(); openSheet("family");
      };
      if ($("btnStep5")) $("btnStep5").onclick = function () {
        if (state.gold < 120) { showToast(T.notEnoughGold); return; }
        state.gold -= 120;
        nk.step = 5;
        nk.walimahDone = true;
        state.barakah += 50;
        clampNeed("family", 30); clampNeed("joy", 35);
        (D.NPCS || []).forEach(function (n) { addNpcXp(n.id, 2, "🎉"); });
        travelToLocation("park", true);
        playSfx("clear");
        showToast(TU.walimahDone);
        addFloat("🎉 Walimah Mubarak!", "#f6cc58");
        saveState(); refreshHUD(); openSheet("family");
      };
      if ($("btnGoApt")) $("btnGoApt").onclick = function () { openSheet("decor"); };
      if ($("btnChatSpouse")) $("btnChatSpouse").onclick = function () {
        clampNeed("family", 20); clampNeed("joy", 20); state.spouseBubble = "💛";
        playSfx("good"); addFloat("🫖 +20 " + T.needs.family, "#f6cc58");
        saveState(); refreshHUD(); closeSheet();
      };
      if ($("btnPrayTogether")) $("btnPrayTogether").onclick = function () {
        clampNeed("family", 18); clampNeed("iman", 22); state.barakah += 20;
        state.spouseAction = "pray"; state.spouseBubble = "🕌";
        setTimeout(function () { state.spouseAction = "idle"; state.spouseBubble = ""; }, 3000);
        saveState(); refreshHUD(); doPray();
      };
      if ($("btnWelcomeBaby")) $("btnWelcomeBaby").onclick = function () {
        state.family.hasBaby = true;
        state.barakah += 50; clampNeed("family", 40); clampNeed("joy", 40);
        playSfx("clear"); showToast(T.babyDone);
        addFloat("👶 MashaAllah!", "#f6cc58");
        saveState(); refreshHUD(); closeSheet();
      };
      if ($("btnRockBaby")) $("btnRockBaby").onclick = function () {
        closeSheet();
        if (state.location !== "home") travelToLocation("home", true);
        walkToStation("crib", function () {
          startAction("idle", 1.8, "👶", function () {
            clampNeed("family", 22); clampNeed("joy", 22); state.barakah += 10;
            playSfx("good"); addFloat("👶 +22", "#8af7cf");
            saveState(); refreshHUD();
          });
        });
      };
      if ($("btnStoryBaby")) $("btnStoryBaby").onclick = function () {
        closeSheet();
        if (state.location !== "home") travelToLocation("home", true);
        walkToStation("crib", function () {
          showDhikr(D.DHIKR[1]);
          startAction("idle", 1.8, "📖", function () {
            clampNeed("family", 20); clampNeed("iman", 15); state.barakah += 15;
            playSfx("good"); addFloat("📖 +15✨", "#f6cc58");
            saveState(); refreshHUD();
          });
        });
      };
    } else if (tab === "quiz") {
      titleEl.textContent = "🪙 " + T.quizTitle;
      renderQuizSheet(bodyEl);
    }

    $("sheetBackdrop").classList.add("open");
  }

  function renderQuizSheet(bodyEl) {
    var appAns = getAppAnsweredCount();
    var claimable = Math.max(0, appAns - (state.claimedAppAnswered || 0));
    var q = D.QUIZ[state.quizIdx % D.QUIZ.length];
    var opts = q.o[lang] || q.o.en;
    var html = '<div class="row-banner"><div><b>🪙 ' + T.quizSub + '</b><span>' + T.quizTitle + " #" + (state.quizSolved + 1) + '</span></div></div>';
    if (claimable > 0) {
      html += '<button class="card-btn gold" id="btnClaimApp">' + fmt(T.appQuizSync, { g: claimable * 15 }) + "</button>";
    }
    html += '<div class="quiz-q">' + tr(q.q) + '</div>';
    opts.forEach(function (o, i) {
      html += '<button class="quiz-opt" data-qi="' + i + '" type="button">' + o + "</button>";
    });
    html += '<div class="quiz-res" id="quizRes" hidden></div>';
    html += '<button class="card-btn gold" id="btnNextQ" hidden>' + T.nextQ + "</button>";
    bodyEl.innerHTML = html;

    if ($("btnClaimApp")) $("btnClaimApp").onclick = claimAppQuizBonus;
    var answered = false;
    bodyEl.querySelectorAll(".quiz-opt").forEach(function (b) {
      b.onclick = function () {
        if (answered) return;
        answered = true;
        var pick = +b.getAttribute("data-qi");
        var ok = pick === q.a;
        bodyEl.querySelectorAll(".quiz-opt").forEach(function (x) {
          var xi = +x.getAttribute("data-qi");
          x.disabled = true;
          if (xi === q.a) x.classList.add("ok");
          else if (xi === pick) x.classList.add("bad");
        });
        var resEl = $("quizRes");
        resEl.hidden = false;
        if (ok) {
          state.gold += 35;
          state.barakah += 10;
          state.quizSolved++;
          clampNeed("iman", 8);
          if (window.FSG && window.FSG.upd) window.FSG.upd(function (g) { g.answered = (g.answered || 0) + 1; });
          playSfx("coin");
          addFloat("+35🪙 +10✨", "#f6cc58");
          resEl.textContent = T.quizCorrect;
        } else {
          playSfx("soft");
          resEl.textContent = fmt(T.quizWrong, { a: opts[q.a] });
        }
        $("btnNextQ").hidden = false;
        saveState();
        refreshHUD();
      };
    });
    $("btnNextQ").onclick = function () {
      state.quizIdx = (state.quizIdx + 1) % D.QUIZ.length;
      renderQuizSheet(bodyEl);
    };
  }

  // === CHARACTER CREATOR & WARDROBE MODAL ===
  var crGender = state.char.gender;
  var crHead = state.char.head;
  var crOutfit = state.char.outfit;
  var crSkin = state.char.skin, crGlasses = state.char.glasses, crBeard = state.char.beard, crAccent = state.char.accent;
  var crLooks = {};

  function crLookObj() { return { skin: crSkin, glasses: crGlasses, beard: crBeard, accent: crAccent }; }

  function openCreator() {
    crGender = state.char.gender;
    crHead = state.char.head;
    crOutfit = state.char.outfit;
    crSkin = state.char.skin; crGlasses = state.char.glasses; crBeard = state.char.beard; crAccent = state.char.accent;
    crLooks = {
      f: { head: state.char.lookF.head, outfit: state.char.lookF.outfit },
      m: { head: state.char.lookM.head, outfit: state.char.lookM.outfit }
    };
    crLooks[crGender] = { head: crHead, outfit: crOutfit };
    $("crName").value = state.char.name || (crGender === "f" ? T.defaultNameF : T.defaultNameM);
    $("crConfirm").textContent = state.created ? T.saveLook : T.startLife;
    renderCreatorUI();
    $("creatorBackdrop").classList.add("open");
  }

  function renderCreatorUI() {
    $("gFemale").classList.toggle("active", crGender === "f");
    $("gMale").classList.toggle("active", crGender === "m");
    $("lblPickHead").textContent = crGender === "f" ? T.pickHijab : T.pickHead;
    $("lblPickOutfit").textContent = T.pickOutfit;
    $("lblPickSkin").textContent = T.pickSkin;
    $("lblPickGlasses").textContent = T.pickGlasses;
    $("lblPickBeard").textContent = T.pickBeard;
    $("lblPickAccent").textContent = T.pickAccent;
    $("beardBlock").hidden = crGender !== "m";
    $("accentBlock").hidden = crGender !== "f";
    renderIdentityPills();

    var heads = crGender === "f" ? D.HIJABS : D.MALE_HEADS;
    var outfits = (crGender === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS).filter(function (o) { return !o.legacy || o.id === crOutfit; });
    if (!heads.some(function (h) { return h.id === crHead; })) crHead = heads[0].id;
    if (!outfits.some(function (o) { return o.id === crOutfit; })) crOutfit = outfits[0].id;

    var hHtml = "";
    heads.forEach(function (h) {
      var owned = h.price === 0 || state.char.ownedHeads.indexOf(h.id) >= 0;
      var active = h.id === crHead;
      hHtml += '<button class="sw-btn' + (active ? " active" : "") + '" data-ch="' + h.id + '" type="button">' +
        '<span class="sw-dot" style="background:' + h.color + '"></span>' +
        '<span class="sw-name">' + tr(h.name) + '</span>' +
        '<span class="sw-price">' + (owned ? (active ? "✓" : T.owned) : h.price + "🪙") + "</span></button>";
    });
    $("headGrid").innerHTML = hHtml;
    $("headGrid").querySelectorAll("[data-ch]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-ch");
        var item = heads.find(function (x) { return x.id === id; });
        var owned = item.price === 0 || state.char.ownedHeads.indexOf(id) >= 0;
        if (!owned) {
          if (state.gold < item.price) { showToast(T.notEnoughGold); return; }
          state.gold -= item.price;
          state.char.ownedHeads.push(id);
          playSfx("coin");
        }
        crHead = id;
        refreshHUD();
        renderCreatorUI();
      };
    });

    var oHtml = "";
    outfits.forEach(function (o) {
      var owned = o.price === 0 || state.char.ownedOutfits.indexOf(o.id) >= 0;
      var active = o.id === crOutfit;
      oHtml += '<button class="sw-btn' + (active ? " active" : "") + '" data-co="' + o.id + '" type="button">' +
        '<span class="sw-dot" style="background:' + o.color + ';border-color:' + o.accent + '"></span>' +
        '<span class="sw-name">' + tr(o.name) + '</span>' +
        '<span class="sw-price">' + (owned ? (active ? "✓" : T.owned) : o.price + "🪙") + "</span></button>";
    });
    $("outfitGrid").innerHTML = oHtml;
    $("outfitGrid").querySelectorAll("[data-co]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-co");
        var item = outfits.find(function (x) { return x.id === id; });
        var owned = item.price === 0 || state.char.ownedOutfits.indexOf(id) >= 0;
        if (!owned) {
          if (state.gold < item.price) { showToast(T.notEnoughGold); return; }
          state.gold -= item.price;
          state.char.ownedOutfits.push(id);
          playSfx("coin");
        }
        crOutfit = id;
        refreshHUD();
        renderCreatorUI();
      };
    });

    ART.renderCreatorPreview($("creatorCv"), crGender, crHead, crOutfit, performance.now() / 1000, crLookObj());
  }

  function renderIdentityPills() {
    $("skinRow").innerHTML = D.SKINS.map(function (sk) {
      return '<button class="id-pill skin-pill' + (sk.id === crSkin ? " active" : "") + '" data-skin="' + sk.id + '" type="button" title="' + tr(sk.name) + '" aria-label="' + tr(sk.name) + '"><span class="skin-dot" style="background:' + sk.base + '"></span></button>';
    }).join("");
    function pills(list, cur, attr) {
      return list.map(function (it) { return '<button class="id-pill' + (it.id === cur ? " active" : "") + '" data-' + attr + '="' + it.id + '" type="button">' + tr(it.name) + "</button>"; }).join("");
    }
    $("glassesRow").innerHTML = pills(D.GLASSES, crGlasses, "glasses");
    $("beardRow").innerHTML = pills(D.BEARDS, crBeard, "beard");
    $("accentRow").innerHTML = pills(D.ACCENTS, crAccent, "accent");
    var bind = function (sel, attr, set) {
      $(sel).querySelectorAll("[data-" + attr + "]").forEach(function (b) {
        b.onclick = function () { set(b.getAttribute("data-" + attr)); playSfx("tap"); renderCreatorUI(); };
      });
    };
    bind("skinRow", "skin", function (v) { crSkin = v; });
    bind("glassesRow", "glasses", function (v) { crGlasses = v; });
    bind("beardRow", "beard", function (v) { crBeard = v; });
    bind("accentRow", "accent", function (v) { crAccent = v; });
  }

  function switchGender(g) {
    if (g === crGender) return;
    crLooks[crGender] = { head: crHead, outfit: crOutfit };
    crGender = g;
    var heads = g === "f" ? D.HIJABS : D.MALE_HEADS;
    var outs = g === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS;
    var lk = crLooks[g] || {};
    crHead = findId(heads, lk.head) ? lk.head : heads[0].id;
    crOutfit = findId(outs, lk.outfit) ? lk.outfit : outs[0].id;
  }

  $("gFemale").onclick = function () {
    switchGender("f");
    if (!$("crName").value || $("crName").value === T.defaultNameM) $("crName").value = T.defaultNameF;
    renderCreatorUI();
  };
  $("gMale").onclick = function () {
    switchGender("m");
    if (!$("crName").value || $("crName").value === T.defaultNameF) $("crName").value = T.defaultNameM;
    renderCreatorUI();
  };
  $("crConfirm").onclick = function () {
    state.char.gender = crGender;
    state.char.head = crHead;
    state.char.outfit = crOutfit;
    state.char.skin = crSkin; state.char.glasses = crGlasses; state.char.beard = crBeard; state.char.accent = crAccent;
    crLooks[crGender] = { head: crHead, outfit: crOutfit };
    state.char.lookF = crLooks.f || state.char.lookF;
    state.char.lookM = crLooks.m || state.char.lookM;
    state.char.name = ($("crName").value || "").trim() || (crGender === "f" ? T.defaultNameF : T.defaultNameM);
    state.created = true;
    $("creatorBackdrop").classList.remove("open");
    playSfx("good");
    saveState();
    refreshHUD();
  };

  // === DIRECT ROOM CANVAS TAP INTERACTION ===
  cv.addEventListener("pointerdown", function (e) {
    var rect = cv.getBoundingClientRect();
    var px = e.clientX - rect.left;
    var py = e.clientY - rect.top;
    var r = lastRoomRect;
    if (!r.w || !r.h) return;
    var nx = (px - r.x) / r.w;
    var ny = (py - r.y) / r.h;
    if (nx < 0.08 || nx > 0.92 || ny < 0.15 || ny > 0.92) return;

    if (state.location === "home") {
      var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
      var keys = ["kitchen", "prayer", "bed", "desk"];
      if (state.family.hasBaby) keys.push("crib");
      var hit = null, bestD = 0.095;
      keys.forEach(function (k) {
        var st = house.stations[k];
        if (!st) return;
        var dist = Math.hypot(nx - st.x, ny - st.y);
        if (dist < bestD) { bestD = dist; hit = k; }
      });
      if (hit === "prayer") doPray();
      else if (hit === "kitchen") openSheet("cook");
      else if (hit === "bed") doSleep();
      else if (hit === "desk") openSheet("work");
      else if (hit === "crib") openSheet("family");
      else {
        state.target = { x: Math.max(0.22, Math.min(0.78, nx)), y: Math.max(0.38, Math.min(0.80, ny)), onArrive: null };
        state.moving = true;
        state.action = null;
      }
    } else {
      var loc = getLocObj(state.location);
      var npcHit = null, bestN = 0.085;
      (loc && loc.npcs || []).forEach(function (nid) {
        var npc = (D.NPCS || []).find(function (x) { return x.id === nid; });
        var p = npc && npc.posByLoc && npc.posByLoc[state.location];
        if (!p) return;
        var d = Math.hypot(nx - p.x, ny - p.y);
        if (d < bestN) { bestN = d; npcHit = nid; }
      });
      if (npcHit) { openNpcSheet(npcHit); return; }

      var tHit = null, bestT = 0.095;
      Object.keys((loc && loc.stations) || {}).forEach(function (k) {
        if (k === "center") return;
        var st = loc.stations[k];
        var d = Math.hypot(nx - st.x, ny - st.y);
        if (d < bestT) { bestT = d; tHit = k; }
      });
      if (tHit === "wudu") doWudu();
      else if (tHit === "prayer") doCongregationalPray();
      else if (tHit === "imam") doImamKhutbah();
      else if (tHit === "sadaqah") doTownSadaqah();
      else if (tHit === "nikah" || tHit === "walimah") openSheet("family");
      else if (tHit === "groceries") openSheet("cook");
      else if (tHit === "cafe") doCafeShift();
      else if (tHit === "boutique") openCreator();
      else if (tHit === "wali") {
        if (state.nikah && state.nikah.step === 2) openSheet("family");
        else doNeighborTea();
      }
      else if (tHit === "studio" || tHit === "desk") doWorkShift();
      else if (tHit === "coffee") doCoffeeBreak();
      else if (tHit === "walk") doDhikrWalk();
      else if (tHit === "picnic") doParkPicnic();
      else if (tHit === "travel") openSheet("town");
      else {
        state.target = { x: Math.max(0.18, Math.min(0.82, nx)), y: Math.max(0.32, Math.min(0.84, ny)), onArrive: null };
        state.moving = true;
        state.action = null;
      }
    }
  });

  // === BUTTON WIRING ===
  $("btnExit").onclick = function () {
    if (window.FSG && window.FSG.exit) window.FSG.exit("games");
    else location.href = "../../index.html#games";
  };
  $("btnWardrobe").onclick = openCreator;
  $("charBadge").onclick = openCreator;
  $("houseBadge").onclick = function () { openSheet("town"); };
  $("btnSpeed").onclick = function () {
    state.speed = state.speed === 1 ? 2 : state.speed === 2 ? 0 : 1;
    refreshHUD();
  };
  $("btnSfx").onclick = function () {
    if (window.FSG) {
      window.FSG.setSfx(!window.FSG.sfxOn());
      if (window.FSG.sfxOn()) playSfx("tap");
      refreshHUD();
    }
  };
  $("qaWudu").onclick = doWudu;
  $("qaPray").onclick = function () { doPray(); };
  $("qaQuran").onclick = doQuran;
  $("qaSleep").onclick = doSleep;
  $("sheetClose").onclick = closeSheet;
  $("sheetBackdrop").onclick = function (e) { if (e.target === $("sheetBackdrop")) closeSheet(); };
  document.querySelectorAll(".tab-btn").forEach(function (b) {
    b.onclick = function () { openSheet(b.getAttribute("data-tab")); };
  });

  // === MAIN SIMULATION LOOP ===
  var lastTs = performance.now();
  var hudTick = 0;

  function tick(ts) {
    var dt = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    var tSec = ts / 1000;

    // Resize canvas crisply
    var cw = cv.clientWidth || 390, ch = cv.clientHeight || 360;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) {
      cv.width = Math.round(cw * dpr);
      cv.height = Math.round(ch * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Advance simulation time & needs when not paused
    if (state.speed > 0 && state.created) {
      var simDt = dt * state.speed;
      state.hour += simDt * 0.16; // ~2.5 min per real-world 24h day at 1x
      if (state.hour >= 24) {
        state.hour -= 24;
        advanceDay();
      }
      // Gentle need drift (never punishes harshly, zero Game Over!)
      clampNeed("energy", -simDt * 0.35);
      clampNeed("hunger", -simDt * (isRamadanDaylight() ? 0.22 : 0.42));
      clampNeed("wudu",   -simDt * 0.20);
      clampNeed("iman",   -simDt * 0.15);
      clampNeed("joy",    -simDt * 0.18);
      clampNeed("family", -simDt * (state.family.married ? 0.08 : 0.14));

      // Gentle coaching reminder if any need < 20
      coachCooldown -= dt;
      if (coachCooldown <= 0) {
        var low = ["energy", "hunger", "iman", "wudu"].find(function (k) { return state.needs[k] < 20; });
        if (low) {
          showToast(fmt(T.restCoach, { n: T.needs[low] }));
          coachCooldown = 14;
        }
      }
    }

    // Move Player smoothly
    if (state.target) {
      var dx = state.target.x - state.pos.x;
      var dy = state.target.y - state.pos.y;
      var dist = Math.hypot(dx, dy);
      var spd = 0.26 * dt;
      if (dist <= spd) {
        state.pos.x = state.target.x;
        state.pos.y = state.target.y;
        var cb = state.target.onArrive;
        state.target = null;
        state.moving = false;
        if (cb) cb();
      } else {
        state.pos.x += (dx / dist) * spd;
        state.pos.y += (dy / dist) * spd;
      }
    }

    // Active action progress
    if (state.action) {
      state.action.elapsed += dt;
      state.action.progress = Math.min(1, state.action.elapsed / state.action.dur);
      if (state.action.elapsed >= state.action.dur) {
        var doneCb = state.action.onComplete;
        state.action = null;
        if (doneCb) doneCb();
      }
    }

    if (state.bubbleTimer > 0) {
      state.bubbleTimer -= dt;
      if (state.bubbleTimer <= 0) state.bubble = "";
    }

    // Gentle autonomous Spouse wandering when married
    if (state.family.married) {
      if (!state.spouseTarget && Math.random() < dt * 0.25) {
        var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
        var spots = [house.stations.center, house.stations.kitchen, house.stations.prayer, house.stations.desk];
        var pick = spots[Math.floor(Math.random() * spots.length)];
        state.spouseTarget = { x: pick.x + (Math.random() - 0.5) * 0.06, y: pick.y + (Math.random() - 0.5) * 0.04 };
        state.spouseMoving = true;
      }
      if (state.spouseTarget) {
        var sdx = state.spouseTarget.x - state.spousePos.x;
        var sdy = state.spouseTarget.y - state.spousePos.y;
        var sd = Math.hypot(sdx, sdy);
        if (sd <= 0.14 * dt) {
          state.spousePos.x = state.spouseTarget.x;
          state.spousePos.y = state.spouseTarget.y;
          state.spouseTarget = null;
          state.spouseMoving = false;
        } else {
          state.spousePos.x += (sdx / sd) * 0.14 * dt;
          state.spousePos.y += (sdy / sd) * 0.14 * dt;
        }
      }
    }

    // Update floating particles
    for (var i = state.floats.length - 1; i >= 0; i--) {
      state.floats[i].life -= dt * 0.65;
      if (state.floats[i].life <= 0) state.floats.splice(i, 1);
    }

    // Render room canvas
    lastRoomRect = ART.renderRoom(ctx, cw, ch, state, tSec);

    // Animate creator preview while modal open
    if ($("creatorBackdrop").classList.contains("open")) {
      ART.renderCreatorPreview($("creatorCv"), crGender, crHead, crOutfit, tSec, crLookObj());
    }

    hudTick += dt;
    if (hudTick >= 0.45) {
      hudTick = 0;
      refreshHUD();
    }

    requestAnimationFrame(tick);
  }

  // Expose clean inspection/test API
  window.__SIMS__ = {
    state: state,
    openCreator: openCreator,
    openSheet: openSheet,
    closeSheet: closeSheet,
    refreshHUD: refreshHUD,
    doWudu: doWudu,
    doPray: doPray,
    doCook: doCook,
    doWorkShift: doWorkShift,
    saveState: saveState
  };

  // Boot
  applyStaticStrings();
  refreshHUD();
  ART.loadImages(function () {
    if (!state.created) openCreator();
  });
  requestAnimationFrame(tick);
})();

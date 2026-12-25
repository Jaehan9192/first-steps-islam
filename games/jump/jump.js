/* 지크르 100걸음 (100 Steps of Dhikr) — v8 Viral Edition (Dramatic Abyss -> Paradise + 6 Fixed-Unlock Faceless Skins).
   Rules: faceless stylized silhouettes only, no prophets/companions, no Kaaba, no Arabic baked into raster PNGs,
   no music (optional Web Audio SFX off by default), encouraging rest state only, no gambling/gacha (100% fixed milestones). */
(function () {
  "use strict";
  var F = window.FSG, t = F.t, $ = function (id) { return document.getElementById(id); };
  var cv = $("cv"), ctx = cv.getContext("2d");
  var GOAL = 100;
  var THEMES = ["lava", "ice", "rope"];
  var SKIN_I18N = {
    ko: {
      btn: "✨ 스킨", title: "여행자 스킨", sub: "확정 조건을 달성하면 영구 해금돼요 (뽑기 없음 · 미리보기 가능)",
      close: "닫기", equipped: "장착됨", equip: "장착하기", preview: "미리보기", previewing: "미리보기 중",
      prevBanner: "미리보기 중 · 조건 달성 시 영구 해금",
      skins: {
        light: { name: "빛의 여행자", tag: "기본", req: "처음부터 사용 가능" },
        lantern: { name: "사막의 등불", tag: "등불 오라", req: "100걸음 1회 완주 또는 레슨 3개 완료" },
        starlight: { name: "별빛 순례자", tag: "은하수 궤적", req: "100걸음 3회 완주 또는 7일 연속 학습" },
        emerald: { name: "에메랄드 수호자", tag: "초록 잎사귀", req: "누적 지크르 500걸음 달성" },
        dawn: { name: "새벽빛 망토", tag: "여명 광륜", req: "누적 지크르 1,000걸음 달성" },
        master: { name: "천 걸음의 달인", tag: "황금 광채", req: "100걸음 10회 완주 또는 누적 2,000걸음" }
      }
    },
    en: {
      btn: "✨ Skins", title: "Traveler Skins", sub: "Fixed milestone unlocks (no gacha · preview any skin)",
      close: "Close", equipped: "Equipped", equip: "Equip", preview: "Preview", previewing: "Previewing",
      prevBanner: "Previewing · Reach milestone to unlock forever",
      skins: {
        light: { name: "Light Traveler", tag: "Starter", req: "Unlocked from the start" },
        lantern: { name: "Desert Lantern", tag: "Lantern Aura", req: "1 clear (100 steps) or 3 lessons" },
        starlight: { name: "Starlight Pilgrim", tag: "Star Trail", req: "3 clears or 7-day streak" },
        emerald: { name: "Emerald Guardian", tag: "Leaf Aura", req: "500 total dhikr steps" },
        dawn: { name: "Dawn Cloak", tag: "Sunbeam Rings", req: "1,000 total dhikr steps" },
        master: { name: "Master of Steps", tag: "Radiant Gold", req: "10 clears or 2,000 total steps" }
      }
    },
    id: {
      btn: "✨ Skin", title: "Skin Pengelana", sub: "Buka permanen lewat target pasti (tanpa gacha)",
      close: "Tutup", equipped: "Dipakai", equip: "Pakai", preview: "Pratinjau", previewing: "Pratinjau",
      prevBanner: "Pratinjau · Capai target untuk buka permanen",
      skins: {
        light: { name: "Pengelana Cahaya", tag: "Awal", req: "Terbuka sejak awal" },
        lantern: { name: "Lentera Gurun", tag: "Aura Lentera", req: "1× selesai 100 langkah atau 3 pelajaran" },
        starlight: { name: "Musafir Bintang", tag: "Jejak Bintang", req: "3× selesai atau 7 hari beruntun" },
        emerald: { name: "Penjaga Zamrud", tag: "Aura Daun", req: "Total 500 langkah dzikir" },
        dawn: { name: "Jubah Fajar", tag: "Cincin Fajar", req: "Total 1.000 langkah dzikir" },
        master: { name: "Ahli Seribu Langkah", tag: "Cahaya Emas", req: "10× selesai atau 2.000 langkah" }
      }
    },
    bn: {
      btn: "✨ স্কিন", title: "পথিকের স্কিন", sub: "নির্দিষ্ট লক্ষ্য পূরণে স্থায়ী আনলক (কোনো গ্যাচা নয়)",
      close: "বন্ধ", equipped: "ব্যবহৃত", equip: "ব্যবহার করুন", preview: "প্রিভিউ", previewing: "প্রিভিউ চলছে",
      prevBanner: "প্রিভিউ · স্থায়ী আনলকের জন্য লক্ষ্য পূরণ করুন",
      skins: {
        light: { name: "আলোর পথিক", tag: "শুরু", req: "শুরু থেকেই আনলক" },
        lantern: { name: "মরুর প্রদীপ", tag: "প্রদীপ আভা", req: "১ বার ১০০ কদম বা ৩টি পাঠ" },
        starlight: { name: "তারার মুসাফির", tag: "তারার রেখা", req: "৩ বার বা ৭ দিনের ধারা" },
        emerald: { name: "পান্না প্রহরী", tag: "পাতার আভা", req: "মোট ৫০০ জিকির কদম" },
        dawn: { name: "ভোরের চাদর", tag: "সূর্যবলয়", req: "মোট ১,০০০ জিকির কদম" },
        master: { name: "সহস্র কদমের সাধক", tag: "স্বর্ণালি আভা", req: "১০ বার বা ২,০০০ কদম" }
      }
    },
    ur: {
      btn: "✨ لباس", title: "مسافر کے لباس", sub: "طے شدہ ہدف پر مستقل ان لاک (کوئی قرعہ اندازی نہیں)",
      close: "بند", equipped: "منتخب", equip: "منتخب کریں", preview: "جھلک", previewing: "جھلک جاری",
      prevBanner: "جھلک · مستقل ان لاک کے لیے ہدف پورا کریں",
      skins: {
        light: { name: "نور کا مسافر", tag: "ابتدائی", req: "شروع سے دستیاب" },
        lantern: { name: "صحرا کا چراغ", tag: "چراغ کی روشنی", req: "1 مرتبہ 100 قدم یا 3 اسباق" },
        starlight: { name: "ستاروں کا مسافر", tag: "ستاروں کا نشان", req: "3 مرتبہ یا 7 دن کا سلسلہ" },
        emerald: { name: "زمرد محافظ", tag: "سبز پتیاں", req: "کل 500 ذکر قدم" },
        dawn: { name: "فجر کی چادر", tag: "شفق کا ہالہ", req: "کل 1,000 ذکر قدم" },
        master: { name: "ہزار قدم کا ماہر", tag: "سنہری نور", req: "10 مرتبہ یا 2,000 قدم" }
      }
    },
    ar: {
      btn: "✨ المظهر", title: "مظاهر السائر", sub: "فتح دائم بأهداف واضحة (دون سحب عشوائي)",
      close: "إغلاق", equipped: "مُختار", equip: "اختيار", preview: "معاينة", previewing: "قيد المعاينة",
      prevBanner: "معاينة · حقّق الهدف للفتح الدائم",
      skins: {
        light: { name: "سائر النور", tag: "أساسي", req: "متاح منذ البداية" },
        lantern: { name: "قنديل الصحراء", tag: "هالة القنديل", req: "إتمام ١٠٠ خطوة مرة أو ٣ دروس" },
        starlight: { name: "عابر النجوم", tag: "أثر النجوم", req: "٣ مرات أو ٧ أيام متتالية" },
        emerald: { name: "حارس الزمرد", tag: "أوراق خضراء", req: "٥٠٠ خطوة ذكر إجمالاً" },
        dawn: { name: "عباءة الفجر", tag: "حلقات الشروق", req: "١٬٠٠٠ خطوة ذكر إجمالاً" },
        master: { name: "سيد الألف خطوة", tag: "ضياء ذهبي", req: "١٠ مرات أو ٢٬٠٠٠ خطوة" }
      }
    }
  };
  var SI = SKIN_I18N[F.lang] || SKIN_I18N.en;

  var SKINS = [
    { id: "light", cloak: "#f7fbff", trim: "#ffe680", hood: "#ffffff", aura: "255,248,215", trail: "#ffe680", accent: "#ffffff", sw: "linear-gradient(135deg,#fff,#ffe48a)" },
    { id: "lantern", cloak: "#d9a441", trim: "#fff1b8", hood: "#f5d078", aura: "255,196,86", trail: "#ffb84d", accent: "#ffdf78", sw: "linear-gradient(135deg,#ff9a3c,#ffe07d)" },
    { id: "starlight", cloak: "#2a3575", trim: "#c5e4ff", hood: "#4353a8", aura: "160,210,255", trail: "#9fd4ff", accent: "#eef7ff", sw: "linear-gradient(135deg,#1d2660,#9ad0ff)" },
    { id: "emerald", cloak: "#146e5a", trim: "#8bf5c8", hood: "#1f9c7e", aura: "110,245,195", trail: "#6df0bc", accent: "#d0ffec", sw: "linear-gradient(135deg,#0f5c4a,#7af5c4)" },
    { id: "dawn", cloak: "#c85b6d", trim: "#ffd6a0", hood: "#e8847c", aura: "255,176,145", trail: "#ffb08a", accent: "#ffe9c8", sw: "linear-gradient(135deg,#b84560,#ffd39e)" },
    { id: "master", cloak: "#fff5d6", trim: "#f5c242", hood: "#ffffff", aura: "255,232,140", trail: "#fff099", accent: "#88fff0", sw: "linear-gradient(135deg,#ffd65c,#fff8dc,#88f5e0)" }
  ];

  function readAppRoot() {
    try { return JSON.parse(localStorage.getItem("fs-state-v1") || "{}") || {}; } catch (e) { return {}; }
  }
  function getProgressStats() {
    var root = readAppRoot();
    var g = F.games();
    var dk = g.dhikr || {};
    var lessons = 0;
    if (Array.isArray(root.doneLessons)) lessons = root.doneLessons.length;
    else if (root.done && typeof root.done === "object") lessons = Object.keys(root.done).length;
    else if (root.lessons && typeof root.lessons === "object") lessons = Object.keys(root.lessons).length;
    var streak = Number(root.streak || (root.progress && root.progress.streak) || 0);
    return {
      clears: Number(dk.done || 0),
      totalSteps: Number(dk.totalSteps || (dk.done || 0) * 100),
      lessons: lessons,
      streak: streak
    };
  }
  function skinStatus(id) {
    var st = getProgressStats();
    if (id === "light") return { ok: true, pct: 100 };
    if (id === "lantern") return { ok: st.clears >= 1 || st.lessons >= 3, pct: Math.min(100, Math.max(st.clears * 100, Math.round(st.lessons / 3 * 100))) };
    if (id === "starlight") return { ok: st.clears >= 3 || st.streak >= 7, pct: Math.min(100, Math.max(Math.round(st.clears / 3 * 100), Math.round(st.streak / 7 * 100))) };
    if (id === "emerald") return { ok: st.totalSteps >= 500, pct: Math.min(100, Math.round(st.totalSteps / 500 * 100)) };
    if (id === "dawn") return { ok: st.totalSteps >= 1000, pct: Math.min(100, Math.round(st.totalSteps / 1000 * 100)) };
    if (id === "master") return { ok: st.clears >= 10 || st.totalSteps >= 2000, pct: Math.min(100, Math.max(Math.round(st.clears / 10 * 100), Math.round(st.totalSteps / 2000 * 100))) };
    return { ok: false, pct: 0 };
  }
  function getSkinDef(id) {
    for (var i = 0; i < SKINS.length; i++) if (SKINS[i].id === id) return SKINS[i];
    return SKINS[0];
  }

  var saved = (F.games().dhikr) || {};
  var initSkin = saved.skin && skinStatus(saved.skin).ok ? saved.skin : "light";
  var state = {
    theme: THEMES.indexOf(saved.theme) >= 0 ? saved.theme : "lava",
    phrase: typeof saved.phrase === "number" && saved.phrase >= 0 && saved.phrase <= 5 ? saved.phrase : 0,
    skin: initSkin,
    previewSkin: null,
    step: 0,
    camZ: 0,
    hopT: 1,
    hopFrom: 0,
    hopTo: 0,
    squash: 0,
    shake: 0,
    t0: null,
    elapsed: 0,
    done: false,
    time: 0,
    pendingSteps: 0
  };

  /* v9 polish: per-skin landing shockwave + sparkle burst palettes */
  var SKIN_FX = {
    light:     { ring: "#fff4c2", ring2: "#ffffff", burst: ["#ffffff", "#ffe680", "#fff8dc", "#ffe680"], shape: "dot" },
    lantern:   { ring: "#ffb347", ring2: "#ffe1a0", burst: ["#ff9a3c", "#ffd27a", "#fff1b8", "#ff7a1f"], shape: "ember" },
    starlight: { ring: "#9fd4ff", ring2: "#e6f0ff", burst: ["#cfe8ff", "#ffffff", "#9fb8ff", "#e6f0ff"], shape: "star" },
    emerald:   { ring: "#5ff0b8", ring2: "#d0ffec", burst: ["#6df0bc", "#b8ffdf", "#3fd69a", "#eafff6"], shape: "leaf" },
    dawn:      { ring: "#ffb08a", ring2: "#ffd9c2", burst: ["#ffb08a", "#ffd6a0", "#ff8fa3", "#fff0e0"], shape: "dot" },
    master:    { ring: "#ffd95c", ring2: "#88fff0", burst: ["#ffe27a", "#fff8dc", "#88fff0", "#ffd24a"], shape: "star" }
  };

  function activeSkin() { return getSkinDef(state.previewSkin || state.skin); }

  var parts = [], rings = [], trail = [], butterflies = [], snow = [], lavaBubbles = [];
  for (var i = 0; i < 64; i++) {
    snow.push({ x: Math.random(), y: Math.random(), s: 0.8 + Math.random() * 2.4, vx: (Math.random() - 0.5) * 0.055, vy: 0.05 + Math.random() * 0.13, ph: Math.random() * 6.28, hot: Math.random() });
  }
  for (var lb = 0; lb < 18; lb++) {
    lavaBubbles.push({ x: Math.random(), y: 0.48 + Math.random() * 0.5, r: 4 + Math.random() * 14, ph: Math.random() * 6.28, spd: 0.7 + Math.random() * 1.4 });
  }
  var extraButterflies = [];
  for (var eb = 0; eb < 12; eb++) extraButterflies.push({ x: Math.random(), y: 0.25 + Math.random() * 0.5, ph: Math.random() * 6.28, spd: 0.025 + Math.random() * 0.05, col: eb % 3 === 0 ? "#ffffff" : eb % 2 ? "#ffd36b" : "#ffb3d1" });
  for (var b = 0; b < 12; b++) butterflies.push({ x: Math.random(), y: 0.22 + Math.random() * 0.45, ph: Math.random() * 6.28, spd: 0.03 + Math.random() * 0.05, col: b % 2 ? "#ffe57f" : "#ff9ec4" });

  /* v10: 3D blazing hellfire, cooling dhikr waves, ash & mist */
  var coolWaves = [], coolPulse = 0, ashFlakes = [], heatMist = [];
  for (var af = 0; af < 30; af++) ashFlakes.push({ x: Math.random(), y: Math.random(), vy: 0.08 + Math.random() * 0.14, vx: (Math.random() - 0.5) * 0.06, sz: 1.5 + Math.random() * 2.6, rot: Math.random() * 6.28, ph: Math.random() * 6.28 });
  for (var hm = 0; hm < 16; hm++) heatMist.push({ x: Math.random(), y: 0.45 + Math.random() * 0.55, r: 28 + Math.random() * 44, vy: 0.03 + Math.random() * 0.05, ph: Math.random() * 6.28 });
  function fireIntensity() {
    if (state.theme !== "lava") return 0;
    // Strongest at steps 0..25, smoothly extinguishing step-by-step through 65
    var base = 1 - smooth((state.step - 6) / 58);
    return clamp(base * (1 - coolPulse * 0.34), 0, 1);
  }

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

  var phaseGlow = 0;
  function renderUI_phraseOnly() { renderUI(); }
  /* ---------- UI setup ---------- */
  /* v8 polish: 5th dhikr (Tahlil, Arabic + ko pronunciation + meanings copied verbatim from data/v8.js Tasbih)
     and the 33·33·34 Sunnah combo mode (phrase index 5). Kept game-local so shared/strings.js stays untouched. */
  var TAHLIL = {
    ko: { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "La ilaha illallah (라 일라하 일랄라)", mean: "알라 외에는 경배받을 분이 없습니다.", btn: "라 일라하 일랄라 +1" },
    en: { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "La ilaha illallah", mean: "There is no god but Allah.", btn: "La ilaha illallah +1" },
    bn: { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "লা ইলাহা ইল্লাল্লাহ", mean: "আল্লাহ ছাড়া কোনো উপাস্য নেই।", btn: "লা ইলাহা ইল্লাল্লাহ +১" },
    id: { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "La ilaha illallah", mean: "Tiada tuhan selain Allah.", btn: "La ilaha illallah +1" },
    ur: { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "لا الہ الا اللہ", mean: "اللہ کے سوا کوئی معبود نہیں۔", btn: "لا الہ الا اللہ +1" },
    ar: { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", tr: "لا إله إلا الله", mean: "لا معبود بحق إلا الله.", btn: "لا إله إلا الله +١" }
  };
  var COMBO_LABEL = { ko: "33·33·34 콤보", en: "33·33·34 Combo", bn: "৩৩·৩৩·৩৪ কম্বো", id: "Kombo 33·33·34", ur: "33·33·34 کمبو", ar: "تتابع ٣٣·٣٣·٣٤" };
  var COMBO_IDX = 5, MAX_PHRASE = 5;
  function phrases() { return t("dkPhrases").concat([TAHLIL[F.lang] || TAHLIL.en]); }
  function isCombo() { return state.phrase === COMBO_IDX; }
  /* combo: steps 1–33 SubhanAllah (idx 1), 34–66 Alhamdulillah (idx 2), 67–100 Allahu Akbar (idx 3) */
  function comboPhase() { return state.step <= 33 ? 0 : state.step <= 66 ? 1 : 2; }
  function comboInfo() {
    var ph = comboPhase(), base = t("dkPhrases")[ph + 1];
    var within = ph === 0 ? state.step : ph === 1 ? state.step - 33 : state.step - 66;
    var total = ph === 2 ? 34 : 33;
    return { ph: ph, base: base, within: within, total: total,
      label: (ph + 1) + "/3 " + base.tr.split(" (")[0] + " (" + within + "/" + total + ")" };
  }
  function curPhrase() { if (isCombo()) return comboInfo().base; return phrases()[state.phrase] || phrases()[0]; }
  var hudOpen = true;
  function syncSelHud() {
    var show = state.step === 0 || hudOpen;
    $("selBox").hidden = !show;
    $("bSetup").hidden = state.step === 0;
    $("bSetup").textContent = "🎚 " + t("dkSetup");
    $("bSetup").setAttribute("aria-expanded", String(show));
    $("bSkin").hidden = state.step > 0 && !hudOpen;
    $("bSkin").textContent = SI.btn;
    $("previewPill").hidden = !state.previewSkin;
    if (state.previewSkin) $("previewPill").textContent = SI.prevBanner;
  }
  function renderUI() {
    syncSelHud();
    $("bExit").textContent = "‹ " + t("exit");
    $("bSfx").textContent = (F.sfxOn() ? "🔊 " : "🔇 ") + t("sfx");
    if (isCombo()) {
      var ci = comboInfo();
      $("hookTxt").textContent = "📿 " + (COMBO_LABEL[F.lang] || COMBO_LABEL.en) + " · " + ci.label;
      $("hookTxt").classList.add("combo");
    } else { $("hookTxt").textContent = t("dkHook"); $("hookTxt").classList.remove("combo"); }
    var p = curPhrase();
    $("arTxt").textContent = p.ar;
    $("trTxt").textContent = p.tr;
    $("mnTxt").textContent = p.mean;
    $("tapBtn").textContent = p.btn;
    var pct = clamp(state.step, 0, GOAL);
    $("pFill").style.width = pct + "%";
    $("cntTxt").textContent = state.step + " / " + GOAL;

    // Preserve exact order of dkThemesShort mapped to theme IDs: ice=0, lava=1, rope=2 in strings.js
    var themeOrder = ["ice", "lava", "rope"];
    var ts = t("dkThemesShort");
    $("themePills").innerHTML = themeOrder.map(function (id, idx) {
      return '<button class="pill" type="button" data-th="' + id + '" aria-pressed="' + (state.theme === id) + '">' + F.esc(ts[idx]) + "</button>";
    }).join("");
    $("themePills").querySelectorAll("button").forEach(function (btn) {
      btn.onclick = function () { setTheme(btn.getAttribute("data-th")); };
    });

    $("phrasePills").innerHTML = phrases().map(function (ph, idx) {
      return '<button class="pill" type="button" data-ph="' + idx + '" aria-pressed="' + (state.phrase === idx) + '">' + F.esc(ph.tr.split(" (")[0]) + "</button>";
    }).join("") + '<button class="pill combo-pill" type="button" data-ph="5" aria-pressed="' + isCombo() + '">📿 ' + F.esc(COMBO_LABEL[F.lang] || COMBO_LABEL.en) + "</button>";
    $("phrasePills").querySelectorAll("button").forEach(function (btn) {
      btn.onclick = function () { setPhrase(+btn.getAttribute("data-ph")); };
    });
    syncMicUI();
    renderPov();
  }

  /* ---------- Skins Sheet ---------- */
  function renderSkins() {
    $("skinTitle").textContent = SI.title;
    $("skinSub").textContent = SI.sub;
    $("bSkinClose").textContent = SI.close;
    $("skinGrid").innerHTML = SKINS.map(function (sk) {
      var st = skinStatus(sk.id);
      var info = SI.skins[sk.id] || { name: sk.id, tag: "", req: "" };
      var isEq = state.skin === sk.id && !state.previewSkin;
      var isPr = state.previewSkin === sk.id;
      var cls = "skin-card" + (isEq ? " equipped" : isPr ? " previewing" : "");
      var btnCls = st.ok ? (isEq ? "skin-btn act" : "skin-btn") : (isPr ? "skin-btn prev" : "skin-btn");
      var btnTxt = st.ok ? (isEq ? "✓ " + SI.equipped : SI.equip) : (isPr ? "👁 " + SI.previewing : "👁 " + SI.preview);
      return '<div class="' + cls + '">' +
        '<div class="skin-top">' +
          '<div class="skin-swatch" style="background:' + sk.sw + '"></div>' +
          '<div><div class="skin-name">' + F.esc(info.name) + '</div><div class="skin-tag">' + F.esc(info.tag) + '</div></div>' +
        '</div>' +
        '<div class="skin-req">' + F.esc(info.req) + '</div>' +
        '<div class="skin-bar"><i style="width:' + st.pct + '%"></i></div>' +
        '<button class="' + btnCls + '" type="button" data-sk="' + sk.id + '">' + F.esc(btnTxt) + '</button>' +
      '</div>';
    }).join("");
    $("skinGrid").querySelectorAll("button").forEach(function (btn) {
      btn.onclick = function () { selectSkin(btn.getAttribute("data-sk")); };
    });
  }
  function selectSkin(id) {
    var st = skinStatus(id);
    if (st.ok) {
      state.skin = id;
      state.previewSkin = null;
      F.upd(function (g) { g.dhikr = g.dhikr || {}; g.dhikr.skin = id; });
    } else {
      state.previewSkin = (state.previewSkin === id) ? null : id;
    }
    F.sfx("tap");
    renderSkins();
    syncSelHud();
  }
  $("bSkin").onclick = function () { renderSkins(); $("skinOv").hidden = false; };
  $("bSkinClose").onclick = function () { $("skinOv").hidden = true; };
  $("skinOv").addEventListener("click", function (e) { if (e.target === $("skinOv")) $("skinOv").hidden = true; });

  function setTheme(id) {
    if (THEMES.indexOf(id) < 0) return;
    state.theme = id;
    F.upd(function (g) { g.dhikr = g.dhikr || {}; g.dhikr.theme = id; });
    renderUI();
  }
  function setPhrase(idx) {
    state.phrase = clamp(idx, 0, MAX_PHRASE);
    F.upd(function (g) { g.dhikr = g.dhikr || {}; g.dhikr.phrase = state.phrase; });
    renderUI();
  }
  function resetRun() {
    hudOpen = true;
    state.step = 0; state.camZ = 0; state.hopT = 1; fpvCam.landT = 9; state.hopFrom = 0; state.hopTo = 0;
    state.squash = 0; state.shake = 0; state.t0 = null; state.elapsed = 0; state.done = false;
    parts = []; rings = []; trail = [];
    $("ovDone").hidden = true;
    renderUI();
  }

  function flushSteps() {
    if (state.pendingSteps <= 0) return;
    var add = state.pendingSteps;
    state.pendingSteps = 0;
    F.upd(function (g) {
      g.dhikr = g.dhikr || { done: 0, bestSec: null, totalSteps: 0 };
      g.dhikr.totalSteps = Number(g.dhikr.totalSteps || 0) + add;
    });
  }

  /* ---------- stepping forward ---------- */
  function stepForward(source) {
    if (state.done) return;
    if (state.step === 0 && state.previewSkin) {
      // keep preview visible if user wants, or revert to unlocked skin on step 1
      state.previewSkin = null;
    }
    if (!state.t0) state.t0 = performance.now();
    state.hopFrom = state.step;
    state.step = Math.min(GOAL, state.step + 1);
    state.hopTo = state.step;
    state.hopT = 0;
    state.shake = state.theme === "lava" && state.step < 68 ? 3.5 : 1.5;
    state.elapsed = (performance.now() - state.t0) / 1000;
    state.pendingSteps++;
    if (state.pendingSteps >= 5 || state.step >= GOAL) flushSteps();

    var btn = $("tapBtn"); btn.classList.add("pop"); setTimeout(function () { btn.classList.remove("pop"); }, 90);
    F.sfx(state.step === GOAL ? "clear" : "step");

    var u = state.step / GOAL;
    var sk = activeSkin();
    var fx = SKIN_FX[sk.id] || SKIN_FX.light;
    var pCol = fx.ring;
    rings.push({ z: state.step, r: 0, life: 1, col: pCol, col2: fx.ring2, skin: sk.id });
    coolPulse = 1;
    coolWaves.push({ z: state.step, r: 0, life: 1, isLava: state.theme === "lava" && state.step < 66 });
    if (state.theme === "lava" && state.step < 62) {
      for (var ei2 = 0; ei2 < 10; ei2++) {
        var ea = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
        var es = 55 + Math.random() * 125;
        parts.push({ x: W * 0.5 + (Math.random() - 0.5) * 44, y: H * 0.67, vx: Math.cos(ea) * es, vy: Math.sin(ea) * es - 45, life: 0.65 + Math.random() * 0.5, max: 1.15, sz: 2.2 + Math.random() * 3.0, col: ei2 % 3 === 0 ? "#fff2a8" : ei2 % 2 ? "#ff9028" : "#ff4510", shape: "ember" });
      }
    }
    var burstN = state.step % 10 === 0 ? 22 : 10;
    for (var i = 0; i < burstN; i++) {
      var a = Math.random() * 6.28, spd = 35 + Math.random() * 88;
      parts.push({ x: W * 0.5 + (Math.random() - 0.5) * 28, y: H * 0.66, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 52, life: 0.7 + Math.random() * 0.55, max: 1.25, sz: 2 + Math.random() * 3.4, col: fx.burst[i % fx.burst.length], shape: fx.shape });
    }
    $("pFill").style.width = state.step + "%";
    $("cntTxt").textContent = state.step + " / " + GOAL;
    if (state.step === 1) hudOpen = false;
    syncSelHud();

    if (isCombo() && (state.step === 33 || state.step === 66)) {
      phaseGlow = 1;
      for (var pg = 0; pg < 40; pg++) {
        var pa = Math.random() * 6.28, ps = 60 + Math.random() * 150;
        parts.push({ x: W * 0.5, y: H * 0.6, vx: Math.cos(pa) * ps, vy: Math.sin(pa) * ps - 80, life: 1.2 + Math.random() * 0.6, max: 1.8, sz: 3 + Math.random() * 4, col: ["#ffe680", "#ffffff", "#7ef2c8"][pg % 3] });
      }
      rings.push({ z: state.step, r: 0, life: 1.4, col: "#ffe680" });
    }
    if (state.step > 1 || isCombo()) renderUI_phraseOnly();

    if (state.step >= GOAL) {
      state.done = true;
      completeRun();
    }
  }

  function completeRun() {
    flushSteps();
    var sec = Math.max(1, Math.round(state.elapsed || 1));
    var totalDone = 1;
    F.upd(function (g) {
      g.dhikr = g.dhikr || { done: 0, bestSec: null, totalSteps: 0 };
      g.dhikr.done = (g.dhikr.done || 0) + 1;
      if (!g.dhikr.bestSec || sec < g.dhikr.bestSec) g.dhikr.bestSec = sec;
      totalDone = g.dhikr.done;
    });
    for (var i = 0; i < 64; i++) {
      var a = Math.random() * 6.28, spd = 70 + Math.random() * 170;
      parts.push({ x: W * 0.5, y: H * 0.44, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 70, life: 1.4 + Math.random() * 0.9, max: 2.3, sz: 3 + Math.random() * 4.5, col: ["#ffe680", "#ffffff", "#7ef2c8", "#ff9ec4"][i % 4] });
    }
    setTimeout(function () {
      var themeOrder = ["ice", "lava", "rope"];
      var p = curPhrase(), thName = t("dkThemes")[themeOrder.indexOf(state.theme)] || state.theme;
      $("dKick").textContent = t("dkTitle");
      $("dTitle").textContent = t("dkDoneTitle");
      $("dSub").textContent = t("dkDoneSub");
      $("dAr").textContent = p.ar;
      $("dTr").textContent = isCombo() ? ("📿 " + (COMBO_LABEL[F.lang] || COMBO_LABEL.en) + " · " + [1, 2, 3].map(function (i) { return t("dkPhrases")[i].tr.split(" (")[0]; }).join(" · ")) : p.tr + " · " + p.mean;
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
  function shareText() {
    var themeOrder = ["ice", "lava", "rope"];
    var p = curPhrase(), thName = t("dkThemes")[themeOrder.indexOf(state.theme)] || state.theme;
    return t("dkShareTpl").replace("{phrase}", p.tr).replace("{time}", fmtTime(state.elapsed)).replace("{theme}", thName);
  }
  $("bCopy").onclick = function () {
    var txt = shareText();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function () {});
    $("bCopy").textContent = t("dkCopied");
    setTimeout(function () { $("bCopy").textContent = t("dkCopy"); }, 1600);
  };
  $("bSave").onclick = function () {
    var c = document.createElement("canvas"); c.width = 720; c.height = 1280;
    var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, 1280);
    g.addColorStop(0, "#1d6fa3"); g.addColorStop(0.5, "#67c7e8"); g.addColorStop(0.75, "#ffe9a8"); g.addColorStop(1, "#2f8f5b");
    x.fillStyle = g; x.fillRect(0, 0, 720, 1280);
    x.drawImage(cv, 0, 0, cv.width, cv.height, 0, 0, 720, 1280);
    x.fillStyle = "rgba(7, 22, 34, 0.78)";
    x.fillRect(48, 860, 624, 372);
    x.strokeStyle = "#f0c85a"; x.lineWidth = 3; x.strokeRect(48, 860, 624, 372);
    x.fillStyle = "#ffe680"; x.font = "900 62px system-ui, sans-serif"; x.textAlign = "center";
    x.fillText("100 / 100", 360, 945);
    x.fillStyle = "#ffffff"; x.font = "800 32px system-ui, sans-serif";
    var trSafe = curPhrase().tr.replace(/[؀-ۿ]/g, "").trim() || "Dhikr 100 Steps";
    x.fillText(trSafe, 360, 1005);
    x.fillStyle = "#d9f5e8"; x.font = "700 24px system-ui, sans-serif";
    x.fillText(fmtTime(state.elapsed) + "  ·  First Steps", 360, 1065);
    x.fillStyle = "#f5dc88"; x.font = "700 22px system-ui, sans-serif";
    x.fillText("100 Steps of Dhikr", 360, 1122);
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
  $("bDoneExit").onclick = function () { flushSteps(); F.exit(); };

  /* ---------- Mic Voice Mode ---------- */
  var mic = { on: false, stream: null, ac: null, an: null, buf: null, sensIdx: 1, lastTrigger: 0, prevRms: 0, level: 0, calibrating: false, calStart: 0, calSamples: [], noise: 0, th: 0 };
  var SENS_TH = [0.095, 0.055, 0.028];
  var SENS_MULT = [3.2, 2.3, 1.7];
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
        mic.noise = arr[Math.floor(arr.length * 0.8)] || 0;
        mic.calibrating = false;
        $("micNote").textContent = t("dkMicOn");
      }
      mic.prevRms = rms;
      return;
    }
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
  $("bExit").onclick = function () { flushSteps(); stopMic(); F.exit(); };
  $("bSfx").onclick = function () { F.setSfx(!F.sfxOn()); renderUI(); F.sfx("step"); };
  $("bSetup").onclick = function () { hudOpen = !hudOpen; syncSelHud(); };

  /* ---------- v9: illustrated painted backgrounds (same-origin .webp, procedural fallback while loading) ---------- */
  var BG_ART = {}, BG_NAMES = ["inferno", "ice", "rope", "paradise"];
  BG_NAMES.forEach(function (nm) {
    var im = new Image();
    im.decoding = "async";
    im.onload = function () { if (im.naturalWidth > 0) BG_ART[nm] = im; };
    im.onerror = function () { BG_ART[nm] = null; };
    im.src = "bg/" + nm + ".webp";
  });
  var THEME_BG = { lava: "inferno", ice: "ice", rope: "rope" };
  function drawCoverArt(img, zoom, shiftY) {
    var iw = img.naturalWidth, ih = img.naturalHeight;
    var sc = Math.max(W / iw, H / ih) * zoom;
    var dw = iw * sc, dh = ih * sc;
    var dx = (W - dw) / 2;
    var dy = (H - dh) / 2 + shiftY;
    // keep the canvas fully covered even after the parallax shift
    dy = clamp(dy, H - dh, 0) ;
    if (dy > 0) dy = 0;
    ctx.drawImage(img, dx, dy, dw, dh);
  }
  /* v10: multi-layered 3D roaring hellfire & boiling molten lava river behind the platforms */
  function drawFlamePlume(x, baseY, width, height, phase, alpha, now) {
    var t1 = now * 0.0075 + phase;
    var t2 = now * 0.013 + phase * 1.7;
    var sway = Math.sin(t1) * width * 0.28 + Math.sin(t2) * width * 0.14;
    var tipY = baseY - height * (0.86 + 0.14 * Math.sin(t2 * 0.9));

    // Outer deep crimson-orange plume
    var g1 = ctx.createLinearGradient(x, baseY, x + sway * 0.5, tipY);
    g1.addColorStop(0, "rgba(255, 52, 8, " + (0.72 * alpha) + ")");
    g1.addColorStop(0.45, "rgba(255, 110, 18, " + (0.48 * alpha) + ")");
    g1.addColorStop(0.82, "rgba(255, 165, 35, " + (0.18 * alpha) + ")");
    g1.addColorStop(1, "rgba(255, 60, 0, 0)");
    ctx.fillStyle = g1;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.54, baseY);
    ctx.bezierCurveTo(x - width * 0.66, baseY - height * 0.36, x - width * 0.22 + sway * 0.5, baseY - height * 0.72, x + sway, tipY);
    ctx.bezierCurveTo(x + width * 0.28 + sway * 0.5, baseY - height * 0.68, x + width * 0.66, baseY - height * 0.32, x + width * 0.54, baseY);
    ctx.quadraticCurveTo(x, baseY + height * 0.14, x - width * 0.54, baseY);
    ctx.closePath(); ctx.fill();

    // Inner incandescent gold-white core tongue
    var g2 = ctx.createLinearGradient(x, baseY, x + sway * 0.4, baseY - height * 0.68);
    g2.addColorStop(0, "rgba(255, 246, 175, " + (0.76 * alpha) + ")");
    g2.addColorStop(0.5, "rgba(255, 180, 48, " + (0.40 * alpha) + ")");
    g2.addColorStop(1, "rgba(255, 100, 15, 0)");
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.26, baseY);
    ctx.bezierCurveTo(x - width * 0.30, baseY - height * 0.24, x - width * 0.08 + sway * 0.3, baseY - height * 0.48, x + sway * 0.55, baseY - height * 0.68);
    ctx.bezierCurveTo(x + width * 0.14 + sway * 0.3, baseY - height * 0.44, x + width * 0.30, baseY - height * 0.22, x + width * 0.26, baseY);
    ctx.quadraticCurveTo(x, baseY + height * 0.08, x - width * 0.26, baseY);
    ctx.closePath(); ctx.fill();
  }

  function drawHellfireBackdrop(fi, now) {
    var hy = H * 0.41;
    var pulse = 0.82 + 0.18 * Math.sin(now * 0.0055) + 0.08 * Math.sin(now * 0.013);
    ctx.save();

    // 1. Pulsing volcanic abyss bloom from deep chasm center
    ctx.globalCompositeOperation = "lighter";
    var abyssG = ctx.createRadialGradient(W * 0.5, H * 0.62, 6, W * 0.5, H * 0.62, W * 0.92);
    abyssG.addColorStop(0, "rgba(255, 128, 28, " + (0.38 * fi * pulse) + ")");
    abyssG.addColorStop(0.45, "rgba(255, 58, 10, " + (0.22 * fi * pulse) + ")");
    abyssG.addColorStop(1, "rgba(180, 18, 0, 0)");
    ctx.fillStyle = abyssG; ctx.fillRect(0, 0, W, H);

    // 2. Boiling animated molten lava river churning across the lower abyss
    var riverTop = H * 0.50;
    for (var rv = 0; rv < 7; rv++) {
      var frac = rv / 6;
      var ry = lerp(riverTop, H * 1.02, frac * frac);
      var rw = lerp(W * 0.18, W * 1.15, frac);
      var wave = Math.sin(now * 0.0032 + rv * 1.4) * (10 + frac * 18);
      var rg = ctx.createRadialGradient(W * 0.5 + wave, ry, 2, W * 0.5 + wave, ry, rw * 0.55);
      rg.addColorStop(0, "rgba(255, 240, 150, " + (0.42 * fi * (0.5 + 0.5 * frac)) + ")");
      rg.addColorStop(0.35, "rgba(255, 118, 22, " + (0.36 * fi) + ")");
      rg.addColorStop(0.75, "rgba(220, 38, 6, " + (0.16 * fi) + ")");
      rg.addColorStop(1, "rgba(180, 15, 0, 0)");
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.ellipse(W * 0.5 + wave, ry, rw * 0.55, 12 + frac * 34, 0, 0, 6.29); ctx.fill();
    }

    // Popping molten lava bubbles in the lower chasm
    lavaBubbles.forEach(function (b) {
      var cycle = (now * 0.0011 * b.spd + b.ph) % 1;
      var bx = (0.18 + b.x * 0.64) * W;
      var by = lerp(H * 0.56, H * 0.96, (b.y - 0.48) * 2);
      var br = b.r * (0.4 + cycle * 0.9);
      var ba = Math.sin(cycle * Math.PI) * fi * 0.58;
      if (ba > 0.02) {
        ctx.strokeStyle = "rgba(255, 225, 120, " + ba + ")";
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(bx, by, br, br * 0.36, 0, 0, 6.29); ctx.stroke();
      }
    });

    // 3. Roaring volumetric fire plumes leaping up along left & right canyon cliffs
    var sidePlumes = [
      { x: W * 0.03, y: H + 26, w: 76, h: H * 0.46, ph: 0.4 },
      { x: W * 0.14, y: H + 28, w: 62, h: H * 0.36, ph: 2.1 },
      { x: W * 0.05, y: H * 0.76, w: 42, h: H * 0.24, ph: 3.7 },
      { x: W * 0.97, y: H + 26, w: 76, h: H * 0.46, ph: 1.5 },
      { x: W * 0.86, y: H + 28, w: 62, h: H * 0.36, ph: 4.3 },
      { x: W * 0.95, y: H * 0.76, w: 42, h: H * 0.24, ph: 5.2 },
      { x: W * 0.28, y: H + 28, w: 58, h: H * 0.28, ph: 2.9 },
      { x: W * 0.72, y: H + 28, w: 58, h: H * 0.28, ph: 0.9 }
    ];
    for (var sp = 0; sp < sidePlumes.length; sp++) {
      var pl = sidePlumes[sp];
      drawFlamePlume(pl.x, pl.y, pl.w * (0.75 + 0.25 * fi), pl.h * (0.45 + 0.55 * fi), pl.ph, fi * 0.92, now);
    }

    // 4. Rising heat-shimmer bands in the canyon air
    for (var hs = 0; hs < 4; hs++) {
      var hy2 = H * (0.46 + hs * 0.11) - ((now * 0.028 + hs * 38) % (H * 0.16));
      var shA = fi * 0.09 * Math.sin(((now * 0.002 + hs) % 1) * Math.PI);
      if (shA > 0.005) {
        ctx.strokeStyle = "rgba(255, 195, 110, " + shA + ")";
        ctx.lineWidth = 10;
        ctx.beginPath();
        for (var sx = 0; sx <= W; sx += 28) {
          var sy = hy2 + Math.sin(sx * 0.03 + now * 0.006 + hs) * 5;
          if (sx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* returns true when the painted art was drawn (so the flat vector backdrop can be skipped) */
  function drawPaintedBackdrop(now) {
    var dark = BG_ART[THEME_BG[state.theme] || "inferno"];
    var para = BG_ART.paradise;
    if (!dark) return false;
    var step = state.step;
    // steps 0..62 stay intensely dark & dramatic; 62..100 cross-fade into paradise
    var pA = smooth((step - 62) / 38);
    if (pA > 0 && !para) pA = 0;
    var cam = clamp(state.camZ, 0, GOAL);
    // subtle vertical parallax: the painted world slowly drifts as we hop forward
    var drift = (cam / GOAL) * H * 0.035 + Math.sin(now * 0.0004) * 1.5;
    var fpvZoom = 0;
    if (isFpv()) {
      var frac = cam - Math.floor(cam);
      drift += frac * H * 0.012 + fpvCam.air * H * 0.030 + fpvCam.bob * 0.6 + fpvCam.land * H * 0.008;
      fpvZoom = 0.05 + (cam / GOAL) * 0.06 + fpvCam.air * 0.05;
    }
    ctx.save();
    if (pA < 1) {
      drawCoverArt(dark, 1.05 + (cam / GOAL) * 0.05 + fpvZoom, drift);
      // deepen the mood at the edges so the path & runner read clearly
      var vg = ctx.createRadialGradient(W * 0.5, H * 0.55, Math.min(W, H) * 0.26, W * 0.5, H * 0.55, Math.max(W, H) * 0.80);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, state.theme === "lava" ? "rgba(14,1,2,0.46)" : "rgba(0,2,10,0.40)");
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      if (state.theme === "lava") {
        var fi = fireIntensity();
        if (fi > 0.01) {
          drawHellfireBackdrop(fi, now);
        }
      }
    }
    if (pA > 0) {
      ctx.globalAlpha = pA;
      drawCoverArt(para, 1.05 + pA * 0.04 + fpvZoom, drift * 0.6);
      ctx.globalAlpha = 1;
      // golden light bloom peaking mid-transition
      var bloom = Math.sin(pA * Math.PI);
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var bg2 = ctx.createRadialGradient(W * 0.5, H * 0.26, 4, W * 0.5, H * 0.26, H * 0.8);
      bg2.addColorStop(0, "rgba(255, 236, 170, " + (0.42 * bloom + 0.10 * pA) + ")");
      bg2.addColorStop(0.5, "rgba(255, 214, 120, " + (0.18 * bloom + 0.04 * pA) + ")");
      bg2.addColorStop(1, "rgba(255, 200, 100, 0)");
      ctx.fillStyle = bg2; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    // v10: rising cooling silver-gold mist as fire extinguishes (steps 52..74)
    var mistA = smooth((step - 50) / 10) * (1 - smooth((step - 68) / 10));
    if (mistA > 0.01) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      heatMist.forEach(function (m) {
        var my = ((m.y - now * 0.00004 * (1 + m.vy * 8)) % 0.65 + 0.65) % 0.65 + 0.35;
        var mx = (m.x + Math.sin(now * 0.0007 + m.ph) * 0.04) * W;
        var mg = ctx.createRadialGradient(mx, my * H, 2, mx, my * H, m.r * 1.6);
        mg.addColorStop(0, "rgba(255, 238, 200, " + (0.20 * mistA) + ")");
        mg.addColorStop(1, "rgba(220, 235, 255, 0)");
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my * H, m.r * 1.6, 0, 6.29); ctx.fill();
      });
      ctx.restore();
    }
    // v10: volumetric 3D golden sunbeams fanning from the horizon (steps 68..100, peak at 76..86)
    var beamA = smooth((step - 66) / 8) * (0.45 + 0.55 * (1 - smooth((step - 86) / 14)));
    if (beamA > 0.01 && para) {
      var hyB = H * 0.38;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (var br = 0; br < 11; br++) {
        var ba = Math.PI * 0.5 + (br - 5) * 0.17 + Math.sin(now * 0.0007 + br) * 0.025;
        var bl = H * 0.95, bsp = 0.032 + (br % 2) * 0.014;
        var bgR = ctx.createLinearGradient(W * 0.5, hyB, W * 0.5 + Math.cos(ba) * bl, hyB + Math.sin(ba) * bl);
        bgR.addColorStop(0, "rgba(255, 245, 195, " + (0.28 * beamA) + ")");
        bgR.addColorStop(0.55, "rgba(255, 224, 145, " + (0.11 * beamA) + ")");
        bgR.addColorStop(1, "rgba(255, 210, 120, 0)");
        ctx.fillStyle = bgR;
        ctx.beginPath(); ctx.moveTo(W * 0.5, hyB);
        ctx.lineTo(W * 0.5 + Math.cos(ba - bsp) * bl, hyB + Math.sin(ba - bsp) * bl);
        ctx.lineTo(W * 0.5 + Math.cos(ba + bsp) * bl, hyB + Math.sin(ba + bsp) * bl);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    // v9 polish: soft rising golden-dawn veil across the horizon (steps 70..84)
    // hides the faint dark-river / paradise-stream ghosting mid cross-fade
    var veil = smooth((step - 68) / 7) * (1 - smooth((step - 80) / 7));
    if (veil > 0.01 && para) {
      var hy = H * 0.41;
      var rise = smooth((step - 68) / 16); // veil slowly rises as dawn breaks
      ctx.save();
      var vg2 = ctx.createLinearGradient(0, hy - H * (0.30 + rise * 0.10), 0, hy + H * 0.34);
      vg2.addColorStop(0, "rgba(255, 214, 140, 0)");
      vg2.addColorStop(0.42, "rgba(255, 222, 150, " + (0.32 * veil) + ")");
      vg2.addColorStop(0.58, "rgba(255, 236, 186, " + (0.44 * veil) + ")");
      vg2.addColorStop(0.80, "rgba(255, 214, 140, " + (0.30 * veil) + ")");
      vg2.addColorStop(1, "rgba(255, 206, 130, " + (0.22 * veil) + ")");
      ctx.fillStyle = vg2; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255, 212, 138, " + (0.14 * veil) + ")"; ctx.fillRect(0, hy + H * 0.30, W, H);
      ctx.globalCompositeOperation = "lighter";
      var sun = ctx.createRadialGradient(W * 0.5, hy - H * 0.02 * rise, 2, W * 0.5, hy - H * 0.02 * rise, W * 0.75);
      sun.addColorStop(0, "rgba(255, 248, 220, " + (0.48 * veil) + ")");
      sun.addColorStop(0.35, "rgba(255, 214, 130, " + (0.22 * veil) + ")");
      sun.addColorStop(1, "rgba(255, 190, 100, 0)");
      ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      // gentle sun rays fanning from the horizon
      for (var vr = 0; vr < 9; vr++) {
        var va = Math.PI * 0.5 + (vr - 4) * 0.2 + Math.sin(now * 0.0006 + vr) * 0.02;
        var vl = H * 0.9, vsp = 0.035;
        var rg = ctx.createLinearGradient(W * 0.5, hy, W * 0.5 + Math.cos(va) * vl, hy + Math.sin(va) * vl);
        rg.addColorStop(0, "rgba(255, 238, 180, " + (0.30 * veil) + ")");
        rg.addColorStop(1, "rgba(255, 238, 180, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.moveTo(W * 0.5, hy);
        ctx.lineTo(W * 0.5 + Math.cos(va - vsp) * vl, hy + Math.sin(va - vsp) * vl);
        ctx.lineTo(W * 0.5 + Math.cos(va + vsp) * vl, hy + Math.sin(va + vsp) * vl);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    // soft dark band at the very bottom keeps the dock/tap button legible
    var bt = ctx.createLinearGradient(0, H * 0.86, 0, H);
    bt.addColorStop(0, "rgba(0,0,0,0)"); bt.addColorStop(1, pA > 0.5 ? "rgba(4,20,12,0.38)" : "rgba(0,0,0,0.45)");
    ctx.fillStyle = bt; ctx.fillRect(0, H * 0.86, W, H * 0.14);
    ctx.restore();
    return true;
  }


  /* ================= v12: 1st-Person POV (FPV) — default ================= */
  var POV_KEY = "fs-dk-pov-v1";
  var POV_I18N = {
    ko: { label: "시점", fpv: "1인칭 (추천)", tpv: "3인칭" },
    en: { label: "View", fpv: "1st-person (recommended)", tpv: "3rd-person" },
    id: { label: "Sudut pandang", fpv: "Orang pertama (disarankan)", tpv: "Orang ketiga" },
    bn: { label: "দৃষ্টিভঙ্গি", fpv: "প্রথম পুরুষ (প্রস্তাবিত)", tpv: "তৃতীয় পুরুষ" },
    ur: { label: "نقطۂ نظر", fpv: "پہلا شخص (تجویز کردہ)", tpv: "تیسرا شخص" },
    ar: { label: "المنظور", fpv: "منظور الشخص الأول (موصى به)", tpv: "منظور الشخص الثالث" }
  };
  var PI = POV_I18N[F.lang] || POV_I18N.en;
  (function () {
    var v = null;
    try { v = localStorage.getItem(POV_KEY); } catch (e) {}
    state.pov = v === "tpv" ? "tpv" : "fpv";
  })();
  function isFpv() { return state.pov !== "tpv"; }
  function setPov(p) {
    if (p !== "fpv" && p !== "tpv") return;
    state.pov = p;
    try { localStorage.setItem(POV_KEY, p); } catch (e) {}
    state.camZ = isFpv() ? fpvPlayerZ() : Math.max(0, state.step - 1.15);
    F.sfx("tap");
    renderUI();
  }
  function renderPov() {
    var box = $("povPills"); if (!box) return;
    box.innerHTML = '<span class="pov-lbl">👁 ' + F.esc(PI.label) + '</span>' +
      ["fpv", "tpv"].map(function (p) {
        return '<button class="pill pov-pill" type="button" data-pov="' + p + '" aria-pressed="' + (state.pov === p) + '">' + F.esc(PI[p]) + "</button>";
      }).join("");
    box.querySelectorAll("button").forEach(function (btn) {
      btn.onclick = function () { setPov(btn.getAttribute("data-pov")); };
    });
  }

  /* camera motion state */
  var fpvCam = { air: 0, land: 0, bounce: 0, landT: 9, zoom: 1, tilt: 0, bob: 0, streak: 0 };
  function fpvPlayerZ() {
    var ht = clamp(state.hopT, 0, 1);
    if (ht >= 1) return state.step;
    return lerp(state.hopFrom, state.hopTo, smooth(ht));
  }
  function fpvSway(k) { return state.theme === "rope" ? Math.sin(now0() * 0.0022 + k * 0.55) * 0.028 * 1 : Math.sin(k * 0.55) * 0.22; }
  var _nowRef = 0;
  function now0() { return _nowRef; }
  function updateFpvCam(dt, now) {
    _nowRef = now;
    var ht = clamp(state.hopT, 0, 1);
    var air = ht < 1 ? Math.sin(ht * Math.PI) : 0;
    fpvCam.air = air;
    if (state.squash > 0.001 && fpvCam.landT > 1) fpvCam.landT = 0;
    fpvCam.landT += dt;
    var lt = fpvCam.landT;
    // snappy compression then gentle rebound bounce
    fpvCam.land = lt < 0.6 ? Math.exp(-lt * 7.5) * Math.cos(lt * 17) : 0;
    var idle = ht >= 1 ? 1 : 0;
    fpvCam.bob = Math.sin(now * 0.0019) * 2.6 * idle + Math.sin(now * 0.0038 + 1) * 0.9 * idle;
    fpvCam.zoom = 1 + air * 0.11;
    fpvCam.tilt = Math.sin(ht * Math.PI * 2) * 0.012 * (ht < 1 ? 1 : 0) + Math.sin(now * 0.0013) * 0.003 * idle;
    fpvCam.streak = air;
    // lateral eye sway follows the winding path
    var pz = fpvPlayerZ();
    var targetX = state.theme === "rope" ? 0 : Math.sin(pz * 0.55) * 0.22;
    fpvCam.eyeX = fpvCam.eyeX === undefined ? targetX : fpvCam.eyeX + (targetX - fpvCam.eyeX) * Math.min(1, dt * 7);
  }

  var FPV_NEAR = 0.70, FPV_EYE = 1.24;
  function projFpv(wx, wy, dz) {
    var horizonY = H * 0.372 + fpvCam.air * H * 0.028 + fpvCam.land * H * 0.012 + fpvCam.bob;
    var focal = W * 1.02 * fpvCam.zoom;
    var z = dz + FPV_NEAR;
    if (z < 0.22) z = 0.22;
    var s = focal / z;
    var eye = FPV_EYE + fpvCam.air * 0.55 - fpvCam.land * 0.10;
    var y = horizonY + (eye - wy) * s * 0.50;
    var ex = fpvCam.eyeX || 0;
    return { x: W * 0.5 + (wx - ex) * s, y: y, s: s };
  }

  /* FPV slab style for a step k (same palettes as 3rd-person) */
  function fpvSlabStyle(k, dz, u) {
    var th = state.theme;
    var pT = smooth((u - 0.62) / 0.30);
    var fi = fireIntensity();
    var doneStep = k <= state.step;
    if (th === "rope") {
      return { mode: pT > 0.55 ? "paradise" : "rope", paraAmt: pT, shadowA: 0.42,
        underGlow: pT > 0.35 ? "rgba(255, 224, 128, " + (pT * 0.34) + ")" : null,
        sideLeft: mixHex("#5a3b20", "#b8e2ce", pT), sideRight: mixHex("#2f1c0e", "#207558", pT),
        frontTop: mixHex("#6e4928", "#e2f2e8", pT), frontBot: mixHex("#362010", "#1e7a5c", pT),
        topBack: mixHex("#9e7244", "#ffffff", pT), topFront: mixHex("#7c552e", "#f7efd8", pT),
        rimCol: doneStep ? "#ffe680" : mixHex("#d6aa72", "#f5d678", pT),
        frontLip: doneStep ? "#fff2b0" : mixHex("#c4935a", "#ffe696", pT) };
    }
    if (th === "lava") {
      var lavaAmt = 1 - pT, hotGlow = clamp(fi * (1 - Math.max(0, dz) * 0.08), 0, 1);
      return { mode: pT > 0.62 ? "paradise" : "lava", lavaAmt: lavaAmt, paraAmt: pT, shadowA: 0.48,
        underGlow: pT < 0.65 ? "rgba(255, 86, 16, " + ((0.30 + 0.26 * hotGlow) * lavaAmt) + ")" : "rgba(255, 224, 128, " + (0.36 * pT) + ")",
        sideLeft: mixHex("#3d1614", "#1d7a5c", pT), sideRight: mixHex("#150608", "#0c4230", pT),
        frontTop: mixHex("#291012", "#269470", pT), frontBot: mixHex(hotGlow > 0.25 ? "#a8320a" : "#1c080a", "#0d4a36", pT),
        topBack: mixHex("#3a1b1f", "#fffdf5", pT), topFront: mixHex("#1e0d10", "#f2e5c2", pT),
        rimCol: doneStep ? (pT > 0.6 ? "#c9921c" : "#ffe680") : mixHex("#ff6e1f", "#d49b24", pT),
        frontLip: doneStep ? (pT > 0.6 ? "#ffe282" : "#fff4b8") : mixHex("#ff9e3d", "#f5cf68", pT) };
    }
    return { mode: pT > 0.62 ? "paradise" : "ice", iceAmt: 1 - pT, paraAmt: pT, shadowA: 0.40,
      underGlow: pT < 0.6 ? "rgba(110, 215, 255, " + (0.28 * (1 - pT)) + ")" : "rgba(255, 224, 128, " + (0.36 * pT) + ")",
      sideLeft: mixHex("#5ab8e8", "#c5ebda", pT), sideRight: mixHex("#14395e", "#1a6e54", pT),
      frontTop: mixHex("#459fd4", "#e8f5ee", pT), frontBot: mixHex("#102c4d", "#1b7d60", pT),
      topBack: mixHex("#bcefff", "#ffffff", pT), topFront: mixHex("#76d4fa", "#f8f0d8", pT),
      rimCol: doneStep ? "#ffe680" : mixHex("#d6f9ff", "#f2ca5c", pT),
      frontLip: doneStep ? "#fff4b8" : mixHex("#ffffff", "#ffe79a", pT) };
  }

  function drawFpvPath(u, now) {
    var cz = state.camZ;
    // past step 100 the marble path continues a few decorative slabs into the paradise garden
    var last = Math.min(GOAL + 7, Math.ceil(cz) + 9);
    var first = Math.max(0, Math.floor(cz) - 1);
    var rope = state.theme === "rope";
    var pT = smooth((u - 0.62) / 0.30);
    var list = [];
    for (var k = first; k <= last; k++) {
      var dz = k - cz;
      if (dz < -1.02) continue;
      var wx = rope ? Math.sin(now * 0.0022 + k * 0.55) * 0.028 : Math.sin(k * 0.55) * 0.22;
      var pt = projFpv(wx, 0, dz);
      var pw = clamp(pt.s * (rope ? 0.50 : 0.62), 6, W * 3.2);
      list.push({ k: k, dz: dz, wx: wx, pt: pt, pw: pw, ph: pw * (rope ? 0.30 : 0.40), thick: pw * 0.20 });
    }
    if (rope) {
      var railH = function (o) { return o.pw * 0.50; };
      ctx.save();
      [-1, 1].forEach(function (side) {
        ctx.strokeStyle = mixHex("#d9b478", "#ffe896", pT); ctx.lineWidth = 3;
        ctx.shadowColor = "rgba(255, 220, 120, 0.5)"; ctx.shadowBlur = 8;
        ctx.beginPath();
        for (var j = list.length - 1, n = 0; j >= 0; j--, n++) {
          var o = list[j], rx = o.pt.x + side * o.pw * 0.54, ry = o.pt.y - railH(o);
          if (n === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
      });
      ctx.restore();
      list.forEach(function (o) {
        ctx.strokeStyle = mixHex("rgba(195, 160, 110, 0.68)", "rgba(255, 232, 140, 0.65)", pT);
        ctx.lineWidth = Math.max(1, o.pw * 0.015);
        ctx.beginPath();
        ctx.moveTo(o.pt.x - o.pw * 0.54, o.pt.y - railH(o)); ctx.lineTo(o.pt.x - o.pw * 0.48, o.pt.y);
        ctx.moveTo(o.pt.x + o.pw * 0.54, o.pt.y - railH(o)); ctx.lineTo(o.pt.x + o.pw * 0.48, o.pt.y);
        ctx.stroke();
      });
    }
    // far -> near
    for (var i = list.length - 1; i >= 0; i--) {
      var o2 = list[i];
      if (o2.pw < 3) continue;
      draw3DBevelSlab(o2.pt.x, o2.pt.y, o2.pw, o2.ph, o2.thick, fpvSlabStyle(o2.k, o2.dz, u), now, o2.k);
      // highlight the very next slab to leap onto
      var nxt = Math.floor(cz + 0.0001) + 1;
      if (state.hopT >= 1 && o2.k === nxt && state.step < GOAL) {
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        var pl = 0.5 + 0.5 * Math.sin(now * 0.004);
        var ng = ctx.createRadialGradient(o2.pt.x, o2.pt.y, 2, o2.pt.x, o2.pt.y, o2.pw * 0.6);
        ng.addColorStop(0, "rgba(255, 236, 160, " + (0.20 + 0.14 * pl) + ")");
        ng.addColorStop(1, "rgba(255, 220, 120, 0)");
        ctx.fillStyle = ng; ctx.beginPath(); ctx.ellipse(o2.pt.x, o2.pt.y, o2.pw * 0.6, o2.ph * 0.7, 0, 0, 6.29); ctx.fill();
        ctx.restore();
      }
    }
  }

  /* Ground-level landing effects drawn in FPV (called from atmosphere) */
  function fpvRingScale(pt) { return clamp(pt.s / (W * 0.27), 0.6, 4.2); }

  function drawFpvForeground(u, now) {
    var sk = activeSkin();
    var fx = SKIN_FX[sk.id] || SKIN_FX.light;
    var aura = sk.aura;
    var pT = smooth((u - 0.60) / 0.40);
    // 1. Mid-air radial wind / ember speed streaks rushing past left & right edges
    var air = fpvCam.streak;
    if (air > 0.04) {
      var cx = W * 0.5, cy = H * 0.40;
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (var s = 0; s < 34; s++) {
        var side = s % 2 ? 1 : -1;
        var ang = (s / 34) * Math.PI * 2 + s * 0.37;
        var dx = Math.cos(ang), dy = Math.sin(ang) * 1.25;
        if (Math.abs(dx) < 0.35) continue; // keep the centre of view clear
        var prog = ((now * 0.0022 + s * 0.173) % 1);
        var r0 = lerp(W * 0.30, W * 1.05, prog), r1 = r0 + W * (0.10 + 0.22 * prog) * (0.5 + air);
        var a = air * Math.sin(prog * Math.PI) * 0.95;
        var col = state.theme === "lava" && pT < 0.5 ? (s % 3 === 0 ? fx.burst[s % fx.burst.length] : "#ff9a2a") : fx.burst[s % fx.burst.length];
        ctx.strokeStyle = col; ctx.globalAlpha = a;
        ctx.lineWidth = 1.8 + prog * 4.2;
        ctx.beginPath(); ctx.moveTo(cx + dx * r0, cy + dy * r0); ctx.lineTo(cx + dx * r1, cy + dy * r1); ctx.stroke();
      }
      // wind lines
      ctx.strokeStyle = "rgba(255,255,255," + (0.28 * air) + ")"; ctx.lineWidth = 1.4;
      for (var w2 = 0; w2 < 10; w2++) {
        var sg = w2 % 2 ? 1 : -1;
        var yy = H * (0.18 + ((w2 * 0.083 + (now * 0.0003)) % 0.7));
        var xx = sg > 0 ? W * (0.80 + (w2 % 3) * 0.05) : W * (0.20 - (w2 % 3) * 0.05);
        ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + sg * W * 0.16, yy + H * 0.05); ctx.stroke();
      }
      ctx.restore();
    }
    // 2. Luminous skin aura edge vignette (pulses brighter mid-air & on landing)
    var pulse = 0.34 + air * 0.30 + Math.max(0, fpvCam.land) * 0.25 + 0.05 * Math.sin(now * 0.002);
    ctx.save();
    var vg = ctx.createRadialGradient(W * 0.5, H * 0.55, Math.min(W, H) * 0.40, W * 0.5, H * 0.55, Math.max(W, H) * 0.74);
    vg.addColorStop(0, "rgba(" + aura + ", 0)");
    vg.addColorStop(0.75, "rgba(" + aura + ", " + (pulse * 0.35) + ")");
    vg.addColorStop(1, "rgba(" + aura + ", " + pulse + ")");
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    // corner light accents in the skin's second ring colour
    ctx.globalCompositeOperation = "lighter";
    [[0, 0], [W, 0], [0, H], [W, H]].forEach(function (c, ci) {
      var cg = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], W * 0.34);
      cg.addColorStop(0, fx.ring2);
      cg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.10 + air * 0.12;
      ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H);
    });
    ctx.restore();
  }
  /* ================= end v12 FPV ================= */

  /* ---------- 2.5D Perspective Rendering ---------- */
  function proj(wx, wy, dz) {
    if (isFpv()) return projFpv(wx, wy, dz);
    var horizonY = H * 0.41;
    var focal = W * 0.86;
    var z = Math.max(0.35, dz + 2.05);
    var s = focal / z;
    return { x: W * 0.5 + wx * s, y: horizonY + (1.58 - wy) * s * 0.42, s: s };
  }

  function drawPalmTree(x, y, sc, sway, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.strokeStyle = "#5c3b22"; ctx.lineWidth = Math.max(2.5, sc * 0.14); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sway * sc * 0.25, -sc * 0.55, sway * sc * 0.35, -sc); ctx.stroke();
    var tx = sway * sc * 0.35, ty = -sc;
    for (var f = 0; f < 6; f++) {
      var ang = -Math.PI + (f / 5) * Math.PI * 1.45 - 0.2 + sway * 0.15;
      var len = sc * (0.48 + (f % 2) * 0.12);
      ctx.strokeStyle = f % 2 === 0 ? "#248f52" : "#3ec272";
      ctx.lineWidth = Math.max(2, sc * 0.09);
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(ang) * len * 0.6, ty + Math.sin(ang) * len * 0.4 - sc * 0.12, tx + Math.cos(ang) * len, ty + Math.sin(ang) * len + sc * 0.18);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMosqueHorizon(cx, hy, sc, pT) {
    if (sc < 5) return;
    ctx.save();
    ctx.translate(cx, hy);
    var glowR = sc * (1.35 + pT * 1.15);
    var gr = ctx.createRadialGradient(0, -sc * 0.45, 2, 0, -sc * 0.45, glowR);
    gr.addColorStop(0, "rgba(255, 240, 170, " + (0.22 + pT * 0.65) + ")");
    gr.addColorStop(0.55, "rgba(255, 206, 110, " + (0.08 + pT * 0.28) + ")");
    gr.addColorStop(1, "rgba(255, 238, 165, 0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, -sc * 0.45, glowR, 0, 6.29); ctx.fill();

    // Original sanctuary silhouette (NO Kaaba, NO text)
    var bw = sc * 1.25, bh = sc * 0.54;
    ctx.fillStyle = mixHex("#2a1618", "#fff6e0", pT);
    ctx.fillRect(-bw / 2, -bh, bw, bh);
    // Warm turquoise decorative band
    ctx.fillStyle = mixHex("#452222", "#1e9b85", pT);
    ctx.fillRect(-bw / 2, -bh, bw, sc * 0.06);
    // Central pointed arch doorway
    ctx.fillStyle = mixHex("#180a0b", "#c98d28", pT);
    ctx.beginPath(); ctx.moveTo(-sc * 0.15, 0); ctx.lineTo(-sc * 0.15, -sc * 0.25);
    ctx.quadraticCurveTo(0, -sc * 0.39, sc * 0.15, -sc * 0.25); ctx.lineTo(sc * 0.15, 0); ctx.closePath(); ctx.fill();
    // Side arches
    [-0.38, 0.38].forEach(function (ox) {
      ctx.beginPath(); ctx.arc(ox * sc, -sc * 0.15, sc * 0.085, Math.PI, 0);
      ctx.lineTo(ox * sc + sc * 0.085, 0); ctx.lineTo(ox * sc - sc * 0.085, 0); ctx.closePath(); ctx.fill();
    });
    // Side domes
    [-0.42, 0.42].forEach(function (dx) {
      ctx.fillStyle = mixHex("#3d2224", "#27a88e", pT);
      ctx.beginPath(); ctx.arc(dx * sc, -bh, sc * 0.17, Math.PI, 0); ctx.closePath(); ctx.fill();
    });
    // Grand golden central dome
    ctx.fillStyle = mixHex("#5a2d24", "#f5c749", pT);
    ctx.beginPath(); ctx.arc(0, -bh, sc * 0.38, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mixHex("#ff8b52", "#fff6bd", pT); ctx.lineWidth = Math.max(1.5, sc * 0.032);
    ctx.beginPath(); ctx.moveTo(0, -bh - sc * 0.38); ctx.lineTo(0, -bh - sc * 0.52); ctx.stroke();
    // Twin slender minarets
    [-0.72, 0.72].forEach(function (mx) {
      var mw = sc * 0.11, mh = sc * 1.02;
      ctx.fillStyle = mixHex("#2a1618", "#fdf2d6", pT);
      ctx.fillRect(mx * sc - mw / 2, -mh, mw, mh);
      ctx.fillStyle = mixHex("#5a2d24", "#f5c749", pT);
      ctx.beginPath(); ctx.arc(mx * sc, -mh, mw * 0.65, Math.PI, 0); ctx.fill();
    });
    ctx.restore();
  }

  function drawSunbeams(hy, k, now) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var ox = W * 0.5, oy = hy * 0.48;
    for (var i = 0; i < 11; i++) {
      var ang = Math.PI * 0.5 + (i - 5) * 0.18 + Math.sin(now * 0.0005 + i) * 0.035;
      var spread = 0.042 + (i % 2) * 0.022;
      var len = H * 1.15;
      var bg = ctx.createLinearGradient(ox, oy, ox + Math.cos(ang) * len, oy + Math.sin(ang) * len);
      bg.addColorStop(0, "rgba(255, 232, 148, " + (0.34 * k) + ")");
      bg.addColorStop(1, "rgba(255, 232, 148, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(ang - spread) * len, oy + Math.sin(ang - spread) * len);
      ctx.lineTo(ox + Math.cos(ang + spread) * len, oy + Math.sin(ang + spread) * len);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawSkyAndVista(u, now) {
    if (drawPaintedBackdrop(now)) return;
    var th = state.theme;
    var hy = H * 0.41;
    // Keep step 0..64 deeply dark & intense; dramatic transformation 65..100!
    var pT = smooth((u - 0.60) / 0.40);
    var earlyGlow = smooth((u - 0.42) / 0.35);
    var climax = smooth((state.step - 78) / 22);

    // 1. Sky gradient
    var skyTop, skyMid, skyHor;
    if (th === "lava") {
      skyTop = mixHex("#080205", "#1b78b8", pT);
      skyMid = mixHex("#2c0508", "#58c4e8", pT);
      skyHor = mixHex("#8f1a0a", "#ffefb8", pT);
    } else if (th === "ice") {
      skyTop = mixHex("#030714", "#1b78b8", pT);
      skyMid = mixHex("#0b1c3b", "#64c9eb", pT);
      skyHor = mixHex("#1a3f6b", "#fff0be", pT);
    } else {
      skyTop = mixHex("#02030a", "#1c6cb0", pT);
      skyMid = mixHex("#0b0f22", "#5ec0e5", pT);
      skyHor = mixHex("#21294a", "#ffeeb8", pT);
    }
    var sg = ctx.createLinearGradient(0, 0, 0, hy + 20);
    sg.addColorStop(0, skyTop); sg.addColorStop(0.55, skyMid); sg.addColorStop(1, skyHor);
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hy + 24);

    // Volcanic pulsing horizon hellfire glow (lava, step 0..65)
    if (th === "lava" && pT < 0.95) {
      var pulse = 0.78 + Math.sin(now * 0.004) * 0.22;
      var hg = ctx.createRadialGradient(W * 0.5, hy + 6, 8, W * 0.5, hy + 6, W * 0.85);
      hg.addColorStop(0, "rgba(255, 110, 25, " + ((1 - pT) * 0.55 * pulse) + ")");
      hg.addColorStop(0.5, "rgba(180, 24, 12, " + ((1 - pT) * 0.32 * pulse) + ")");
      hg.addColorStop(1, "rgba(40, 4, 6, 0)");
      ctx.fillStyle = hg; ctx.fillRect(0, hy - 180, W, 220);
    }

    // Ice aurora ribbons when dark
    if (th === "ice" && pT < 0.8) {
      ctx.save();
      ctx.globalAlpha = (1 - pT) * 0.35;
      for (var ar = 0; ar < 3; ar++) {
        ctx.strokeStyle = ar === 1 ? "#68f0d4" : "#5ac8ff";
        ctx.lineWidth = 14 - ar * 3;
        ctx.beginPath();
        for (var ax = 0; ax <= W; ax += 28) {
          var ay = hy * 0.35 + ar * 26 + Math.sin(ax * 0.018 + now * 0.001 + ar) * 18;
          if (ax === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Stars when dark (ice & rope)
    if (th !== "lava" && pT < 0.75) {
      ctx.fillStyle = "#ffffff";
      for (var st = 0; st < 36; st++) {
        var sx = ((st * 97) % 100) / 100 * W;
        var sy = ((st * 53) % 100) / 100 * (hy - 18);
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(now * 0.002 + st));
        ctx.globalAlpha = (1 - pT / 0.75) * tw * 0.85;
        ctx.beginPath(); ctx.arc(sx, sy, st % 4 === 0 ? 1.8 : 1.1, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // 2. Parallax Jagged Abyss Cliffs / Mountains -> Lush Emerald Terraced Hills
    var par = (state.camZ * 8) % 120;
    // Far peaks
    ctx.fillStyle = th === "lava" ? mixHex("#1a0507", "#2d7b5f", pT) : mixHex("#0e182e", "#2d7b5f", pT);
    ctx.beginPath(); ctx.moveTo(0, hy + 10);
    var farPts = [
      [0, -45], [0.1, -92], [0.2, -55], [0.31, -118], [0.42, -32], [0.5, -18],
      [0.58, -32], [0.69, -114], [0.8, -58], [0.9, -98], [1, -46]
    ];
    for (var fp = 0; fp < farPts.length; fp++) {
      var hScale = lerp(1.0, 0.55, pT);
      ctx.lineTo(farPts[fp][0] * W, hy + farPts[fp][1] * hScale);
    }
    ctx.lineTo(W, hy + 10); ctx.closePath(); ctx.fill();

    // Near dramatic flanking volcanic/obsidian spires (left & right canyons framing the path)
    if (pT < 0.96) {
      ctx.save();
      ctx.globalAlpha = 1 - pT * 0.95;
      var spireCol = th === "lava" ? "#120305" : th === "ice" ? "#091529" : "#070914";
      var rimCol = th === "lava" ? "#ff5b1c" : th === "ice" ? "#5ddcff" : "#5670b8";
      // Left spire wall
      ctx.fillStyle = spireCol;
      ctx.beginPath(); ctx.moveTo(0, hy + 60); ctx.lineTo(0, hy - 140);
      ctx.lineTo(W * 0.11, hy - 86); ctx.lineTo(W * 0.19, hy - 122);
      ctx.lineTo(W * 0.27, hy - 35); ctx.lineTo(W * 0.16, hy + 95); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rimCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W * 0.11, hy - 86); ctx.lineTo(W * 0.19, hy - 122); ctx.lineTo(W * 0.27, hy - 35); ctx.stroke();
      // Right spire wall
      ctx.beginPath(); ctx.moveTo(W, hy + 60); ctx.lineTo(W, hy - 145);
      ctx.lineTo(W * 0.89, hy - 82); ctx.lineTo(W * 0.81, hy - 126);
      ctx.lineTo(W * 0.73, hy - 34); ctx.lineTo(W * 0.84, hy + 95); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W * 0.89, hy - 82); ctx.lineTo(W * 0.81, hy - 126); ctx.lineTo(W * 0.73, hy - 34); ctx.stroke();
      ctx.restore();
    }

    // 3. Abyssal Floor / Magma River -> Emerald Paradise Oasis Stream & Meadows
    var flTop, flMid, flBot;
    if (th === "lava") {
      flTop = mixHex("#b82208", "#3ad1b8", pT);
      flMid = mixHex("#5c0d07", "#1e9b78", pT);
      flBot = mixHex("#1f0405", "#196e4b", pT);
    } else if (th === "ice") {
      flTop = mixHex("#123966", "#3fd4b0", pT);
      flMid = mixHex("#091e3a", "#269967", pT);
      flBot = mixHex("#050f20", "#1a6944", pT);
    } else {
      flTop = mixHex("#131a34", "#3ed0b2", pT);
      flMid = mixHex("#070b18", "#279968", pT);
      flBot = mixHex("#03040a", "#196a46", pT);
    }
    var fg = ctx.createLinearGradient(0, hy, 0, H);
    fg.addColorStop(0, flTop); fg.addColorStop(0.45, flMid); fg.addColorStop(1, flBot);
    ctx.fillStyle = fg; ctx.fillRect(0, hy, W, H - hy);

    // Lava theme: glowing molten magma veins, bubbling lava pools & heat shimmer (step 0..70)
    if (th === "lava" && pT < 0.92) {
      var la = 1 - pT;
      ctx.save();
      // Glowing molten river veins converging to horizon
      for (var rv = -2; rv <= 2; rv++) {
        var xBot = W * (0.5 + rv * 0.24) + Math.sin(now * 0.002 + rv) * 18;
        var xTop = W * (0.5 + rv * 0.05);
        var lg = ctx.createLinearGradient(xTop, hy, xBot, H);
        lg.addColorStop(0, "rgba(255, 220, 90, " + (0.55 * la) + ")");
        lg.addColorStop(0.5, "rgba(255, 90, 20, " + (0.42 * la) + ")");
        lg.addColorStop(1, "rgba(255, 45, 10, " + (0.28 * la) + ")");
        ctx.strokeStyle = lg;
        ctx.lineWidth = rv === 0 ? 18 : 10;
        ctx.beginPath(); ctx.moveTo(xTop, hy + 2);
        ctx.quadraticCurveTo(lerp(xTop, xBot, 0.5) + Math.sin(now * 0.003 + rv * 2) * 26, lerp(hy, H, 0.5), xBot, H);
        ctx.stroke();
      }
      // Bubbling magma ripples
      lavaBubbles.forEach(function (b) {
        var tCycle = ((now * 0.001 * b.spd + b.ph) % 1);
        var bx = b.x * W;
        var by = hy + (b.y - 0.45) * (H - hy) * 1.65;
        var br = b.r * (0.4 + tCycle * 1.1);
        ctx.strokeStyle = "rgba(255, 198, 70, " + ((1 - tCycle) * 0.65 * la) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(bx, by, br * 1.6, br * 0.55, 0, 0, 6.29); ctx.stroke();
      });
      // Heat shimmer horizontal distortion bands near horizon
      for (var hs = 0; hs < 4; hs++) {
        var hsy = hy + 14 + hs * 22 + Math.sin(now * 0.005 + hs) * 4;
        ctx.fillStyle = "rgba(255, 150, 50, " + (0.07 * la) + ")";
        ctx.fillRect(0, hsy, W, 6);
      }
      ctx.restore();
    }

    // Paradise lush emerald banks, sparkling crystal stream & swaying date palms (step 60..100)
    if (pT > 0.05) {
      ctx.save();
      // Green meadows flanking the crystal stream
      ctx.fillStyle = "rgba(38, 158, 92, " + (pT * 0.92) + ")";
      ctx.beginPath(); ctx.moveTo(0, hy + 10); ctx.lineTo(W * 0.34, hy + 10); ctx.lineTo(W * 0.16, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W, hy + 10); ctx.lineTo(W * 0.66, hy + 10); ctx.lineTo(W * 0.84, H); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      // Water shimmer sparkles in center stream
      ctx.fillStyle = "rgba(255, 255, 255, " + (pT * 0.55) + ")";
      for (var ws = 0; ws < 14; ws++) {
        var wsy = hy + 18 + ((ws * 39 + now * 0.025) % (H - hy - 30));
        var wsw = 12 + (wsy - hy) * 0.09;
        var wsx = W * 0.5 + Math.sin(ws * 2.1 + now * 0.002) * (wsw * 0.55);
        ctx.fillRect(wsx - wsw * 0.3, wsy, wsw * 0.6, 2);
      }
      // Swaying oasis date palms along both banks
      var sway = Math.sin(now * 0.0018) * 0.35;
      [[0.12, hy + 46, 36], [0.88, hy + 50, 38], [0.06, hy + 145, 56], [0.94, hy + 150, 58], [0.16, hy + 230, 48], [0.84, hy + 235, 48]].forEach(function (pl, idx) {
        drawPalmTree(W * pl[0], pl[1], pl[2] * (0.5 + pT * 0.5), sway * (idx % 2 ? -1 : 1), pT);
      });
      // Wildflowers blooming along meadow banks
      var flN = 28 + Math.round(climax * 36);
      for (var fl = 0; fl < flN; fl++) {
        var side = fl % 2 === 0 ? 0.03 + ((fl * 17) % 19) / 100 : 0.78 + ((fl * 19) % 19) / 100;
        var fy2 = hy + 28 + ((fl * 41) % Math.floor(H - hy - 48));
        ctx.fillStyle = ["#fff3a1", "#ff9ec4", "#ffffff", "#a8f5ff"][fl % 4];
        ctx.globalAlpha = pT * 0.92;
        ctx.beginPath(); ctx.arc(W * side, fy2, 2.2 + (fl % 3), 0, 6.29); ctx.fill();
      }
      ctx.restore();
    }

    // Sunbeams & grand sunlit golden-domed mosque on the horizon
    if (climax > 0) drawSunbeams(hy, climax, now);
    var mScale = lerp(22, 118, Math.max(earlyGlow * 0.35, pT));
    mScale *= 1 + climax * 0.16;
    drawMosqueHorizon(W * 0.5, hy + 8, mScale, pT);
  }

  /* ---------- v10: True 3D Extruded Perspective Stepping Slabs ---------- */
  function draw3DBevelSlab(cx, cy, pw, ph, thick, sty, now, k) {
    // Perspective foreshortening: back edge narrower (-14%), front edge wider (+10%)
    var hwB = pw * 0.43, hwM = pw * 0.52, hwF = pw * 0.48;
    var hyB = ph * 0.46, hyM = ph * 0.04, hyF = ph * 0.48;

    var xBL = cx - hwB, yBL = cy - hyB;
    var xBR = cx + hwB, yBR = cy - hyB;
    var xMR = cx + hwM, yMR = cy + hyM;
    var xFR = cx + hwF * 0.72, yFR = cy + hyF;
    var xFL = cx - hwF * 0.72, yFL = cy + hyF;
    var xML = cx - hwM, yML = cy + hyM;

    ctx.save();
    // 1. Cast drop shadow into the abyss
    ctx.fillStyle = "rgba(0, 0, 0, " + sty.shadowA + ")";
    ctx.beginPath();
    ctx.ellipse(cx, cy + thick + ph * 0.34, pw * 0.56, ph * 0.48, 0, 0, 6.29);
    ctx.fill();

    // 2. Fiery under-glow (inferno) or luminous golden aura (paradise)
    if (sty.underGlow) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var ug = ctx.createRadialGradient(cx, cy + thick * 0.85, pw * 0.08, cx, cy + thick * 0.85, pw * 0.68);
      ug.addColorStop(0, sty.underGlow);
      ug.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ug;
      ctx.beginPath(); ctx.ellipse(cx, cy + thick * 0.85, pw * 0.68, ph * 0.95, 0, 0, 6.29); ctx.fill();
      ctx.restore();
    }

    // 3. Left-front 3D vertical bevel face
    ctx.fillStyle = sty.sideLeft;
    ctx.beginPath();
    ctx.moveTo(xML, yML); ctx.lineTo(xFL, yFL);
    ctx.lineTo(xFL + pw * 0.03, yFL + thick); ctx.lineTo(xML + pw * 0.05, yML + thick * 0.86);
    ctx.closePath(); ctx.fill();

    // 4. Right-front 3D vertical bevel face (deeper shadow)
    ctx.fillStyle = sty.sideRight;
    ctx.beginPath();
    ctx.moveTo(xFR, yFR); ctx.lineTo(xMR, yMR);
    ctx.lineTo(xMR - pw * 0.05, yMR + thick * 0.86); ctx.lineTo(xFR - pw * 0.03, yFR + thick);
    ctx.closePath(); ctx.fill();

    // 5. Center-front 3D vertical cliff/slab face with vertical gradient
    var fg = ctx.createLinearGradient(cx, yFL, cx, yFL + thick);
    fg.addColorStop(0, sty.frontTop);
    fg.addColorStop(1, sty.frontBot);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(xFL, yFL); ctx.lineTo(xFR, yFR);
    ctx.lineTo(xFR - pw * 0.03, yFR + thick); ctx.lineTo(xFL + pw * 0.03, yFL + thick);
    ctx.closePath(); ctx.fill();

    // 6. Top beveled face with perspective gradient
    var tg = ctx.createLinearGradient(cx, cy - hyB, cx, cy + hyF);
    tg.addColorStop(0, sty.topBack);
    tg.addColorStop(1, sty.topFront);
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(xBL, yBL); ctx.lineTo(xBR, yBR);
    ctx.lineTo(xMR, yMR); ctx.lineTo(xFR, yFR);
    ctx.lineTo(xFL, yFL); ctx.lineTo(xML, yML);
    ctx.closePath(); ctx.fill();

    // 7. Material-specific 3D surface details
    if (sty.mode === "lava" && pw > 24) {
      var crackPulse = 0.65 + 0.35 * Math.sin(now * 0.006 + k * 1.3);
      var crackA = sty.lavaAmt * crackPulse;
      if (crackA > 0.05) {
        // Outer orange magma glow along cracks
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "rgba(255, 105, 20, " + (crackA * 0.95) + ")";
        ctx.lineWidth = Math.max(1.8, ph * 0.14);
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(cx - pw * 0.30, cy - ph * 0.14);
        ctx.lineTo(cx - pw * 0.06, cy + ph * 0.08);
        ctx.lineTo(cx + pw * 0.12, cy - ph * 0.05);
        ctx.lineTo(cx + pw * 0.32, cy + ph * 0.10);
        // Branch crack spilling over the front 3D cliff face!
        ctx.moveTo(cx - pw * 0.06, cy + ph * 0.08);
        ctx.lineTo(cx - pw * 0.02, yFL + thick * 0.72);
        ctx.moveTo(cx + pw * 0.12, cy - ph * 0.05);
        ctx.lineTo(cx + pw * 0.16, yFR + thick * 0.52);
        ctx.stroke();
        // White-hot inner fissure core
        ctx.strokeStyle = "rgba(255, 236, 155, " + (crackA * 0.85) + ")";
        ctx.lineWidth = Math.max(0.8, ph * 0.05);
        ctx.stroke();
        ctx.restore();
      }
      // Subtle dark obsidian rock facet line on front face
      ctx.strokeStyle = "rgba(0,0,0,0.45)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - pw * 0.18, yFL); ctx.lineTo(cx - pw * 0.14, yFL + thick * 0.95); ctx.stroke();
    } else if (sty.mode === "ice" && pw > 24) {
      // Specular crystalline diagonal reflection + frost gleam
      ctx.strokeStyle = "rgba(255, 255, 255, " + (0.55 * sty.iceAmt) + ")";
      ctx.lineWidth = Math.max(1.2, ph * 0.09);
      ctx.beginPath();
      ctx.moveTo(cx - pw * 0.28, cy + ph * 0.18);
      ctx.lineTo(cx - pw * 0.04, cy - ph * 0.22);
      ctx.moveTo(cx + pw * 0.05, cy + ph * 0.24);
      ctx.lineTo(cx + pw * 0.24, cy - ph * 0.14);
      ctx.stroke();
    } else if (sty.mode === "paradise" && pw > 24) {
      // Chamfered gold inlay band across the 3D marble front face
      ctx.strokeStyle = "rgba(245, 212, 118, " + (0.85 * sty.paraAmt) + ")";
      ctx.lineWidth = Math.max(1.2, thick * 0.12);
      ctx.beginPath();
      ctx.moveTo(xFL + pw * 0.04, yFL + thick * 0.45);
      ctx.lineTo(xFR - pw * 0.04, yFR + thick * 0.45);
      ctx.stroke();
    }

    // 8. Crisp 3D top rim bevel highlight
    ctx.strokeStyle = sty.rimCol;
    ctx.lineWidth = Math.max(1.3, ph * 0.11);
    ctx.beginPath();
    ctx.moveTo(xBL, yBL); ctx.lineTo(xBR, yBR);
    ctx.lineTo(xMR, yMR); ctx.lineTo(xFR, yFR);
    ctx.lineTo(xFL, yFL); ctx.lineTo(xML, yML);
    ctx.closePath(); ctx.stroke();

    // Extra bright front-lip bevel so the 3D thickness pops cleanly
    ctx.strokeStyle = sty.frontLip;
    ctx.lineWidth = Math.max(1.4, ph * 0.10);
    ctx.beginPath();
    ctx.moveTo(xML, yML); ctx.lineTo(xFL, yFL); ctx.lineTo(xFR, yFR); ctx.lineTo(xMR, yMR);
    ctx.stroke();
    ctx.restore();
  }

  function drawPath(u, now) {
    if (isFpv()) { drawFpvPath(u, now); return; }
    var th = state.theme;
    var pT = smooth((u - 0.62) / 0.30); // full luminous 3D marble by ~step 92, blooming from 62..92
    var fi = fireIntensity();
    var first = Math.max(0, Math.floor(state.camZ) - 1);
    var last = Math.min(GOAL, first + 18);

    // Theme "rope": 3D Wooden Bridge Planks with Twin Perspective Side Rope Rails!
    if (th === "rope") {
      var prevL = null, prevR = null;
      var plankPts = [];
      for (var i = last; i >= first; i--) {
        var dz = i - state.camZ; if (dz < -0.6) continue;
        var rSway = Math.sin(now * 0.0022 + i * 0.55) * 0.028 * (1 - pT * 0.7);
        var pt = proj(rSway, 0, dz);
        var pw = clamp(pt.s * 0.42, 16, 164);
        var ph = clamp(pt.s * 0.095, 4, 34);
        var thick = clamp(pt.s * 0.065, 3, 22);
        var railH = clamp(pt.s * 0.22, 8, 66);
        plankPts.push({ i: i, pt: pt, pw: pw, ph: ph, thick: thick, railH: railH });
      }
      // Draw twin 3D perspective rope rails connecting planks
      ctx.save();
      ctx.strokeStyle = mixHex("#d9b478", "#ffe896", pT);
      ctx.shadowColor = mixHex("rgba(180, 140, 80, 0.5)", "rgba(255, 230, 120, 0.75)", pT);
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2.6;
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        for (var rj = 0; rj < plankPts.length; rj++) {
          var pp = plankPts[rj];
          var rx = pp.pt.x + side * pp.pw * 0.54;
          var ry = pp.pt.y - pp.railH;
          if (rj === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
      });
      ctx.shadowBlur = 0;
      ctx.restore();

      // Draw each 3D wooden plank (morphing to marble-gold in Paradise)
      for (var pj = 0; pj < plankPts.length; pj++) {
        var pk = plankPts[pj];
        var doneR = pk.i <= state.step;
        // Vertical rope suspenders
        ctx.strokeStyle = mixHex("rgba(195, 160, 110, 0.68)", "rgba(255, 232, 140, 0.65)", pT);
        ctx.lineWidth = Math.max(1, pk.pw * 0.015);
        ctx.beginPath();
        ctx.moveTo(pk.pt.x - pk.pw * 0.54, pk.pt.y - pk.railH); ctx.lineTo(pk.pt.x - pk.pw * 0.48, pk.pt.y);
        ctx.moveTo(pk.pt.x + pk.pw * 0.54, pk.pt.y - pk.railH); ctx.lineTo(pk.pt.x + pk.pw * 0.48, pk.pt.y);
        ctx.stroke();

        draw3DBevelSlab(pk.pt.x, pk.pt.y, pk.pw, pk.ph, pk.thick, {
          mode: pT > 0.55 ? "paradise" : "rope",
          paraAmt: pT,
          shadowA: 0.42,
          underGlow: pT > 0.35 ? "rgba(255, 224, 128, " + (pT * 0.34) + ")" : null,
          sideLeft: mixHex("#5a3b20", "#b8e2ce", pT),
          sideRight: mixHex("#2f1c0e", "#207558", pT),
          frontTop: mixHex("#6e4928", "#e2f2e8", pT),
          frontBot: mixHex("#362010", "#1e7a5c", pT),
          topBack: mixHex("#9e7244", "#ffffff", pT),
          topFront: mixHex("#7c552e", "#f7efd8", pT),
          rimCol: doneR ? "#ffe680" : mixHex("#d6aa72", "#f5d678", pT),
          frontLip: doneR ? "#fff2b0" : mixHex("#c4935a", "#ffe696", pT)
        }, now, pk.i);
      }
      return;
    }

    // Themes "lava" (3D obsidian + pulsing molten cracks) & "ice" (3D translucent glacial crystal) -> 3D white-marble & emerald-gold in Paradise
    for (var k = last; k >= first; k--) {
      var dz2 = k - state.camZ; if (dz2 < -0.6) continue;
      var sway = Math.sin(k * 0.55) * 0.22;
      var pt2 = proj(sway, 0, dz2);
      var pw2 = clamp(pt2.s * 0.38, 15, 160);
      var ph2 = clamp(pt2.s * 0.10, 4.5, 38);
      var thick2 = clamp(pt2.s * 0.115, 5, 44);
      var doneStep = k <= state.step;

      if (th === "lava") {
        var lavaAmt = 1 - pT;
        var hotGlow = clamp(fi * (1 - dz2 * 0.08), 0, 1);
        draw3DBevelSlab(pt2.x, pt2.y, pw2, ph2, thick2, {
          mode: pT > 0.62 ? "paradise" : "lava",
          lavaAmt: lavaAmt,
          paraAmt: pT,
          shadowA: 0.48,
          underGlow: pT < 0.65
            ? "rgba(255, 86, 16, " + ((0.30 + 0.26 * hotGlow) * lavaAmt) + ")"
            : "rgba(255, 224, 128, " + (0.36 * pT) + ")",
          sideLeft: mixHex("#3d1614", "#1d7a5c", pT),
          sideRight: mixHex("#150608", "#0c4230", pT),
          frontTop: mixHex("#291012", "#269470", pT),
          frontBot: mixHex(hotGlow > 0.25 ? "#a8320a" : "#1c080a", "#0d4a36", pT),
          topBack: mixHex("#3a1b1f", "#fffdf5", pT),
          topFront: mixHex("#1e0d10", "#f2e5c2", pT),
          rimCol: doneStep ? (pT > 0.6 ? "#c9921c" : "#ffe680") : mixHex("#ff6e1f", "#d49b24", pT),
          frontLip: doneStep ? (pT > 0.6 ? "#ffe282" : "#fff4b8") : mixHex("#ff9e3d", "#f5cf68", pT)
        }, now, k);
      } else {
        // Ice: faceted translucent 3D glacial crystal ledges -> 3D marble-gold paradise
        draw3DBevelSlab(pt2.x, pt2.y, pw2, ph2, thick2, {
          mode: pT > 0.62 ? "paradise" : "ice",
          iceAmt: 1 - pT,
          paraAmt: pT,
          shadowA: 0.40,
          underGlow: pT < 0.6
            ? "rgba(110, 215, 255, " + (0.28 * (1 - pT)) + ")"
            : "rgba(255, 224, 128, " + (0.36 * pT) + ")",
          sideLeft: mixHex("#5ab8e8", "#c5ebda", pT),
          sideRight: mixHex("#14395e", "#1a6e54", pT),
          frontTop: mixHex("#459fd4", "#e8f5ee", pT),
          frontBot: mixHex("#102c4d", "#1b7d60", pT),
          topBack: mixHex("#bcefff", "#ffffff", pT),
          topFront: mixHex("#76d4fa", "#f8f0d8", pT),
          rimCol: doneStep ? "#ffe680" : mixHex("#d6f9ff", "#f2ca5c", pT),
          frontLip: doneStep ? "#fff4b8" : mixHex("#ffffff", "#ffe79a", pT)
        }, now, k);
      }
    }
  }

  /* ---------- Faceless Stylized Cloaked Runner with 6 Distinct Skins ---------- */
  function drawRunner(u, now) {
    if (isFpv()) return;
    var sk = activeSkin();
    var ht = clamp(state.hopT, 0, 1);
    var curZ = lerp(state.hopFrom, state.hopTo, ht);
    var arcY = Math.sin(ht * Math.PI) * 0.96;
    var sway = state.theme === "rope" ? 0 : Math.sin(curZ * 0.55) * 0.22;
    var pt = proj(sway, arcY, curZ - state.camZ);
    var gPt = proj(sway, 0, curZ - state.camZ);
    var sc = clamp(pt.s * 0.30, 24, 72);

    // Record jump trail when hopping
    if (ht < 0.98) {
      trail.push({ x: pt.x + (Math.random() - 0.5) * 8, y: pt.y - sc * 0.45, life: 0.45, max: 0.45, col: sk.trail, sz: 3 + Math.random() * 4, skin: sk.id });
    }

    // v9: contrast halo behind the runner so the faceless silhouette pops on painted art
    if (BG_ART[THEME_BG[state.theme] || "inferno"]) {
      var halo = ctx.createRadialGradient(pt.x, pt.y - sc * 0.55, sc * 0.2, pt.x, pt.y - sc * 0.55, sc * 1.25);
      var parNow = smooth((state.step - 62) / 38) > 0.5;
      halo.addColorStop(0, parNow ? "rgba(255, 246, 214, 0.42)" : "rgba(0, 0, 0, 0.46)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(pt.x, pt.y - sc * 0.55, sc * 1.25, 0, 6.29); ctx.fill();
    }

    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.48)";
    ctx.beginPath(); ctx.ellipse(gPt.x, gPt.y, sc * (0.36 - arcY * 0.12), sc * 0.12, 0, 0, 6.29); ctx.fill();

    var sx = 1 + state.squash * 0.22 - (arcY > 0.1 ? 0.08 : 0);
    var sy = 1 - state.squash * 0.18 + (arcY > 0.1 ? 0.1 : 0);
    var wind = Math.sin(now * 0.008) * 0.08 + (arcY > 0.05 ? 0.16 : 0);

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.scale(sx, sy);

    // v9 polish: animated fluttering cloak ribbon trailing behind the faceless runner
    (function () {
      var air = clamp(arcY / 0.96, 0, 1);
      var flut = 0.55 + air * 0.75;            // ribbon streams further while airborne
      var w1 = Math.sin(now * 0.011) * 0.10, w2 = Math.sin(now * 0.017 + 1.3) * 0.12;
      var len = sc * (0.55 + flut * 0.75);
      var ribCol = sk.id === "master" ? "255, 222, 120" : sk.aura;
      ctx.save();
      var rg = ctx.createLinearGradient(0, -sc * 0.6, -len * 0.9, -sc * 0.2 + len * 0.35);
      rg.addColorStop(0, "rgba(" + ribCol + ", 0.78)");
      rg.addColorStop(1, "rgba(" + ribCol + ", 0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(-sc * 0.06, -sc * 0.70);
      ctx.quadraticCurveTo(-len * 0.55, -sc * (0.62 - air * 0.25) + w1 * sc, -len, -sc * (0.30 - air * 0.55) + w2 * sc);
      ctx.lineTo(-len * 0.92, -sc * (0.12 - air * 0.50) + w2 * sc * 1.2);
      ctx.quadraticCurveTo(-len * 0.45, -sc * (0.30 - air * 0.18) + w1 * sc, sc * 0.02, -sc * 0.46);
      ctx.closePath(); ctx.fill();
      // second thinner ribbon for flutter depth
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.moveTo(-sc * 0.02, -sc * 0.62);
      ctx.quadraticCurveTo(-len * 0.5, -sc * (0.40 - air * 0.2) - w2 * sc, -len * 0.85, -sc * (0.02 - air * 0.42) - w1 * sc);
      ctx.lineTo(-len * 0.74, sc * (0.10 + air * 0.36) - w1 * sc);
      ctx.quadraticCurveTo(-len * 0.4, -sc * (0.18 - air * 0.1) - w2 * sc, sc * 0.04, -sc * 0.40);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    })();

    // Skin-specific aura glow
    var auraR = sc * (sk.id === "master" ? 1.25 : 0.98);
    var aura = ctx.createRadialGradient(0, -sc * 0.56, 2, 0, -sc * 0.56, auraR);
    aura.addColorStop(0, "rgba(" + sk.aura + ", " + (0.42 + u * 0.25) + ")");
    aura.addColorStop(1, "rgba(" + sk.aura + ", 0)");
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -sc * 0.56, auraR, 0, 6.29); ctx.fill();

    // v9 polish: richer back effects — radiant rose-gold dawn halo / luminous golden twin light-wings
    if (sk.id === "dawn") {
      ctx.save();
      var dpulse = 0.5 + 0.5 * Math.sin(now * 0.004);
      var dg = ctx.createRadialGradient(0, -sc * 0.66, sc * 0.3, 0, -sc * 0.66, sc * 0.95);
      dg.addColorStop(0, "rgba(255, 190, 160, 0)");
      dg.addColorStop(0.7, "rgba(255, 176, 140, " + (0.22 + dpulse * 0.12) + ")");
      dg.addColorStop(1, "rgba(255, 200, 170, 0)");
      ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(0, -sc * 0.66, sc * 0.95, 0, 6.29); ctx.fill();
      // rose-gold halo ring behind the head, slowly rotating with sparkle beads
      ctx.translate(0, -sc * 0.92);
      ctx.rotate(now * 0.0008);
      ctx.scale(1, 0.36);
      ctx.strokeStyle = "rgba(255, 196, 160, 0.95)"; ctx.lineWidth = Math.max(1.8, sc * 0.05);
      ctx.shadowColor = "rgba(255, 170, 130, 0.9)"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(0, 0, sc * 0.36, 0, 6.29); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255, 226, 200, 0.7)"; ctx.lineWidth = Math.max(1, sc * 0.02);
      ctx.beginPath(); ctx.arc(0, 0, sc * 0.43, 0, 6.29); ctx.stroke();
      for (var db = 0; db < 6; db++) {
        var da = db * Math.PI / 3 + now * 0.001;
        ctx.fillStyle = db % 2 ? "#fff1e4" : "#ffc4a8";
        ctx.beginPath(); ctx.arc(Math.cos(da) * sc * 0.36, Math.sin(da) * sc * 0.36, sc * 0.035, 0, 6.29); ctx.fill();
      }
      ctx.restore();
      // soft dawn rays behind shoulders
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (var dr = 0; dr < 7; dr++) {
        var dra = -Math.PI + (dr + 0.5) * Math.PI / 7;
        ctx.strokeStyle = "rgba(255, 200, 160, " + (0.18 + 0.1 * Math.sin(now * 0.003 + dr)) + ")";
        ctx.lineWidth = Math.max(1.5, sc * 0.05);
        ctx.beginPath(); ctx.moveTo(Math.cos(dra) * sc * 0.42, -sc * 0.66 + Math.sin(dra) * sc * 0.42);
        ctx.lineTo(Math.cos(dra) * sc * 0.8, -sc * 0.66 + Math.sin(dra) * sc * 0.8); ctx.stroke();
      }
      ctx.restore();
    } else if (sk.id === "master") {
      var flap = Math.sin(now * 0.007) * 0.10 + (arcY > 0.05 ? 0.14 : 0);
      ctx.save();
      [-1, 1].forEach(function (dir) {
        ctx.save(); ctx.scale(dir, 1);
        // outer luminous wing glow
        ctx.shadowColor = "rgba(255, 220, 110, 0.95)"; ctx.shadowBlur = 16;
        var wg = ctx.createLinearGradient(0, -sc * 0.7, sc * 1.15, -sc * 0.9);
        wg.addColorStop(0, "rgba(255, 250, 225, 0.95)");
        wg.addColorStop(0.55, "rgba(255, 216, 96, 0.78)");
        wg.addColorStop(1, "rgba(255, 190, 60, 0.10)");
        ctx.fillStyle = wg;
        // three feather layers
        for (var fw = 0; fw < 3; fw++) {
          ctx.globalAlpha = 1 - fw * 0.22;
          ctx.beginPath();
          ctx.moveTo(sc * 0.04, -sc * (0.66 - fw * 0.07));
          ctx.quadraticCurveTo(sc * (0.62 + fw * 0.12), -sc * (1.12 + flap + fw * 0.10), sc * (1.18 - fw * 0.10), -sc * (0.70 + flap - fw * 0.16));
          ctx.quadraticCurveTo(sc * (0.86 - fw * 0.06), -sc * (0.62 - fw * 0.10), sc * 0.50, -sc * (0.46 - fw * 0.06));
          ctx.quadraticCurveTo(sc * 0.24, -sc * (0.44 - fw * 0.05), sc * 0.04, -sc * (0.52 - fw * 0.06));
          ctx.closePath(); ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.shadowBlur = 0;
        // feather vein lines
        ctx.strokeStyle = "rgba(255, 255, 240, 0.55)"; ctx.lineWidth = Math.max(1, sc * 0.018);
        for (var fv = 0; fv < 4; fv++) {
          ctx.beginPath(); ctx.moveTo(sc * 0.12, -sc * 0.60);
          ctx.quadraticCurveTo(sc * (0.5 + fv * 0.1), -sc * (0.78 + fv * 0.05 + flap * 0.5), sc * (0.78 + fv * 0.1), -sc * (0.62 + flap - fv * 0.07));
          ctx.stroke();
        }
        ctx.restore();
      });
      ctx.restore();
    }

    var swing = Math.sin(ht * Math.PI) * 0.7;
    // Legs
    ctx.strokeStyle = sk.trim; ctx.lineCap = "round"; ctx.lineWidth = Math.max(3, sc * 0.09);
    ctx.beginPath();
    ctx.moveTo(-sc * 0.07, -sc * 0.28); ctx.lineTo(-sc * (0.14 + swing * 0.12), -sc * (0.04 + swing * 0.10));
    ctx.moveTo(sc * 0.07, -sc * 0.28); ctx.lineTo(sc * (0.14 + swing * 0.12), -sc * (0.04 - swing * 0.03));
    ctx.stroke();

    // v10: radiant translucent golden light-wings blooming in Golden Dawn / Paradise (steps 70..100)
    var dawnWings = smooth((state.step - 69) / 11);
    if (dawnWings > 0.02 && sk.id !== "master") {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var wFlap = Math.sin(now * 0.005) * 0.10 + (arcY > 0.05 ? 0.12 : 0);
      [-1, 1].forEach(function (side) {
        ctx.save(); ctx.scale(side, 1);
        var wg = ctx.createLinearGradient(0, -sc * 0.72, sc * 1.15, -sc * 0.92);
        wg.addColorStop(0, "rgba(255, 248, 210, " + (0.72 * dawnWings) + ")");
        wg.addColorStop(0.5, "rgba(255, 214, 108, " + (0.44 * dawnWings) + ")");
        wg.addColorStop(1, "rgba(255, 190, 80, 0)");
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(sc * 0.08, -sc * 0.64);
        ctx.quadraticCurveTo(sc * 0.56, -sc * (1.12 + wFlap), sc * 1.16, -sc * (0.96 + wFlap * 1.2));
        ctx.quadraticCurveTo(sc * 0.88, -sc * (0.64 + wFlap * 0.5), sc * 0.64, -sc * 0.50);
        ctx.quadraticCurveTo(sc * 0.36, -sc * 0.42, sc * 0.08, -sc * 0.46);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255, 246, 198, " + (0.62 * dawnWings) + ")";
        ctx.lineWidth = Math.max(1.1, sc * 0.026);
        for (var fv = 0; fv < 3; fv++) {
          ctx.beginPath(); ctx.moveTo(sc * 0.12, -sc * (0.58 - fv * 0.04));
          ctx.quadraticCurveTo(sc * (0.52 + fv * 0.08), -sc * (0.86 + wFlap - fv * 0.07), sc * (0.94 - fv * 0.10), -sc * (0.78 + wFlap - fv * 0.12));
          ctx.stroke();
        }
        ctx.restore();
      });
      ctx.restore();
    }

    // Flowing cloak silhouette (clean stylized robe/cape, intense fire rim-lit in volcanic abyss)
    var rFire = fireIntensity();
    ctx.fillStyle = sk.cloak;
    ctx.shadowColor = rFire > 0.05 ? "rgba(255, 95, 18, " + (0.92 * rFire) + ")" : "rgba(" + sk.aura + ", 0.85)";
    ctx.shadowBlur = rFire > 0.05 ? 24 : 18;
    ctx.beginPath();
    ctx.moveTo(0, -sc * 0.78);
    ctx.quadraticCurveTo(-sc * (0.34 + wind * 0.5), -sc * 0.46, -sc * (0.30 + wind * 0.7), -sc * 0.12);
    ctx.quadraticCurveTo(0, -sc * 0.06, sc * (0.30 + wind * 0.4), -sc * 0.12);
    ctx.quadraticCurveTo(sc * (0.34 + wind * 0.2), -sc * 0.46, 0, -sc * 0.78);
    ctx.closePath(); ctx.fill();
    // v10: flickering warm orange fire rim-lighting on the runner's cloak in Inferno
    ctx.shadowBlur = 0;
    if (rFire > 0.05) {
      var rfFlick = 0.78 + 0.22 * Math.sin(now * 0.015);
      ctx.strokeStyle = "rgba(255, 148, 42, " + (0.92 * rFire * rfFlick) + ")";
      ctx.lineWidth = Math.max(2.0, sc * 0.048);
      ctx.stroke();
    } else {
      ctx.strokeStyle = "rgba(" + sk.aura + ", 0.55)"; ctx.lineWidth = Math.max(1.2, sc * 0.03);
      ctx.stroke();
    }

    // Cloak trim hem
    ctx.strokeStyle = sk.trim; ctx.lineWidth = Math.max(2, sc * 0.055);
    ctx.beginPath();
    ctx.moveTo(-sc * (0.28 + wind * 0.65), -sc * 0.15);
    ctx.quadraticCurveTo(0, -sc * 0.09, sc * (0.28 + wind * 0.35), -sc * 0.15);
    ctx.stroke();

    // Raised arms
    ctx.strokeStyle = sk.hood; ctx.lineWidth = Math.max(2.6, sc * 0.075);
    ctx.beginPath();
    ctx.moveTo(-sc * 0.1, -sc * 0.64); ctx.lineTo(-sc * 0.30, -sc * (0.46 + swing * 0.28));
    ctx.moveTo(sc * 0.1, -sc * 0.64); ctx.lineTo(sc * 0.30, -sc * (0.46 + swing * 0.28));
    ctx.stroke();

    // Faceless hooded head silhouette (pure smooth shape, ZERO facial features)
    ctx.fillStyle = sk.hood;
    ctx.beginPath(); ctx.arc(0, -sc * 0.88, sc * 0.16, 0, 6.29); ctx.fill();
    // Subtle turban/hood crown accent
    ctx.strokeStyle = sk.trim; ctx.lineWidth = Math.max(1.8, sc * 0.045);
    ctx.beginPath(); ctx.arc(0, -sc * 0.89, sc * 0.165, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();

    // v9 polish: richer orbiting props per skin
    if (sk.id === "light") {
      for (var lo = 0; lo < 3; lo++) {
        var loa = now * 0.0025 + lo * 2.09;
        ctx.fillStyle = "rgba(255, 250, 225, " + (0.55 + 0.4 * Math.sin(now * 0.005 + lo)) + ")";
        ctx.beginPath(); ctx.arc(Math.cos(loa) * sc * 0.46, -sc * 0.56 + Math.sin(loa) * sc * 0.2, sc * 0.035, 0, 6.29); ctx.fill();
      }
    } else if (sk.id === "lantern") {
      // warm glowing brass lantern swinging on a short chain beside the runner
      var swA = Math.sin(now * 0.004) * 0.22;
      var ax = sc * 0.40, ay = -sc * 0.70;
      var lx = ax + Math.sin(swA) * sc * 0.22;
      var ly = ay + Math.cos(swA) * sc * 0.22;
      var flick = 0.85 + Math.sin(now * 0.013) * 0.1 + Math.sin(now * 0.031) * 0.05;
      var lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, sc * 0.55);
      lg.addColorStop(0, "rgba(255, 226, 130, " + (0.85 * flick) + ")");
      lg.addColorStop(0.45, "rgba(255, 160, 50, " + (0.35 * flick) + ")");
      lg.addColorStop(1, "rgba(255, 140, 30, 0)");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, sc * 0.55, 0, 6.29); ctx.fill();
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(swA);
      ctx.strokeStyle = "#b8862b"; ctx.lineWidth = Math.max(1, sc * 0.022);
      ctx.beginPath(); ctx.moveTo(0, -sc * 0.25); ctx.lineTo(0, -sc * 0.15); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -sc * 0.15, sc * 0.05, Math.PI, 0); ctx.stroke();
      // brass cap
      ctx.fillStyle = "#c9963a";
      ctx.beginPath(); ctx.moveTo(-sc * 0.09, -sc * 0.10); ctx.lineTo(0, -sc * 0.18); ctx.lineTo(sc * 0.09, -sc * 0.10); ctx.closePath(); ctx.fill();
      // glass body with warm flame
      var gl = ctx.createLinearGradient(0, -sc * 0.10, 0, sc * 0.12);
      gl.addColorStop(0, "#fff3b0"); gl.addColorStop(1, "#ff9d2e");
      ctx.fillStyle = gl;
      ctx.beginPath(); ctx.moveTo(-sc * 0.075, -sc * 0.10); ctx.lineTo(sc * 0.075, -sc * 0.10);
      ctx.lineTo(sc * 0.095, sc * 0.10); ctx.lineTo(-sc * 0.095, sc * 0.10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 235, " + flick + ")";
      ctx.beginPath(); ctx.ellipse(0, sc * 0.01, sc * 0.03, sc * 0.055, 0, 0, 6.29); ctx.fill();
      // brass frame lines + base
      ctx.strokeStyle = "#8a5f1c"; ctx.lineWidth = Math.max(1, sc * 0.02);
      ctx.strokeRect(-sc * 0.085, -sc * 0.10, sc * 0.17, sc * 0.20);
      ctx.fillStyle = "#b8862b"; ctx.fillRect(-sc * 0.11, sc * 0.10, sc * 0.22, sc * 0.035);
      ctx.restore();
      // drifting warm sparks
      for (var lsp = 0; lsp < 4; lsp++) {
        var lph = ((now * 0.0006 + lsp * 0.25) % 1);
        ctx.fillStyle = "rgba(255, 210, 110, " + (1 - lph) * 0.9 + ")";
        ctx.beginPath(); ctx.arc(lx + Math.sin(lsp * 2.3 + now * 0.003) * sc * 0.12, ly - sc * 0.2 - lph * sc * 0.35, sc * 0.022, 0, 6.29); ctx.fill();
      }
    } else if (sk.id === "starlight") {
      // twinkling constellation: 5 stars orbiting, joined by faint lines
      var cst = [];
      for (var ss = 0; ss < 5; ss++) {
        var sa = now * 0.0022 + ss * 1.2566;
        cst.push([Math.cos(sa) * sc * (0.50 + (ss % 2) * 0.06), -sc * 0.58 + Math.sin(sa) * sc * 0.24]);
      }
      ctx.strokeStyle = "rgba(170, 205, 255, 0.38)"; ctx.lineWidth = Math.max(0.8, sc * 0.014);
      ctx.beginPath(); cst.forEach(function (c, ci) { if (ci === 0) ctx.moveTo(c[0], c[1]); else ctx.lineTo(c[0], c[1]); }); ctx.closePath(); ctx.stroke();
      cst.forEach(function (c, ci) {
        var tw = 0.55 + 0.45 * Math.abs(Math.sin(now * 0.006 + ci * 1.7));
        var sr2 = sc * (ci % 2 ? 0.045 : 0.065) * (0.8 + tw * 0.4);
        ctx.save(); ctx.translate(c[0], c[1]);
        ctx.fillStyle = "rgba(235, 245, 255, " + tw + ")";
        ctx.shadowColor = "rgba(150, 200, 255, 0.9)"; ctx.shadowBlur = 8;
        ctx.beginPath();
        for (var sk2 = 0; sk2 < 8; sk2++) { var rr2 = sk2 % 2 ? sr2 * 0.38 : sr2 * (sk2 % 4 === 0 ? 1.8 : 1.1); var an2 = sk2 * Math.PI / 4; ctx.lineTo(Math.cos(an2) * rr2, Math.sin(an2) * rr2); }
        ctx.closePath(); ctx.fill();
        ctx.restore();
      });
    } else if (sk.id === "emerald") {
      // swirling emerald leaves spiralling around the runner
      for (var lf = 0; lf < 6; lf++) {
        var la = now * 0.0035 + lf * 1.0472;
        var lr = sc * (0.46 + 0.06 * Math.sin(now * 0.004 + lf));
        var lfx = Math.cos(la) * lr, lfy = -sc * 0.54 + Math.sin(la) * lr * 0.42;
        var front = Math.sin(la) > 0;
        ctx.save(); ctx.translate(lfx, lfy); ctx.rotate(la + Math.PI / 2 + Math.sin(now * 0.006 + lf) * 0.5);
        ctx.globalAlpha = front ? 1 : 0.6;
        ctx.fillStyle = lf % 2 ? "#7af5c4" : "#3fd69a";
        ctx.beginPath(); ctx.moveTo(0, -sc * 0.10);
        ctx.quadraticCurveTo(sc * 0.06, 0, 0, sc * 0.10);
        ctx.quadraticCurveTo(-sc * 0.06, 0, 0, -sc * 0.10);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(230, 255, 245, 0.7)"; ctx.lineWidth = Math.max(0.7, sc * 0.012);
        ctx.beginPath(); ctx.moveTo(0, -sc * 0.08); ctx.lineTo(0, sc * 0.08); ctx.stroke();
        ctx.restore();
      }
      // faint swirl trail ring
      ctx.strokeStyle = "rgba(110, 245, 195, 0.22)"; ctx.lineWidth = Math.max(1, sc * 0.025);
      ctx.beginPath(); ctx.ellipse(0, -sc * 0.54, sc * 0.50, sc * 0.21, 0, 0, 6.29); ctx.stroke();
    }
    ctx.restore();
  }

  var embersX = [], motesX = [], petalsX = [];
  for (var ei = 0; ei < 84; ei++) embersX.push({ x: Math.random(), y: Math.random(), s: 1.0 + Math.random() * 2.5, vy: 0.09 + Math.random() * 0.20, vx: (Math.random() - 0.5) * 0.05, len: 5 + Math.random() * 14, ph: Math.random() * 6.28, hot: Math.random() });
  for (var mi = 0; mi < 48; mi++) motesX.push({ x: Math.random(), y: Math.random(), s: 1.0 + Math.random() * 2.6, vy: 0.02 + Math.random() * 0.05, ph: Math.random() * 6.28 });
  for (var pi2 = 0; pi2 < 24; pi2++) petalsX.push({ x: Math.random(), y: Math.random(), s: 3 + Math.random() * 3.8, vy: 0.05 + Math.random() * 0.06, vx: 0.02 + Math.random() * 0.04, ph: Math.random() * 6.28, rot: Math.random() * 6.28, col: ["#ffb3cf", "#ffd6e6", "#fff4c2", "#ffffff"][pi2 % 4] });

  function drawExtraArtParticles(dt, now) {
    if (!BG_ART[THEME_BG[state.theme] || "inferno"]) return;
    var pA = smooth((state.step - 62) / 38);
    var darkA = 1 - pA;
    if (darkA > 0.02) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      embersX.forEach(function (e) {
        e.y -= e.vy * dt * (state.theme === "ice" ? 0.6 : 1);
        e.x += Math.sin(now * 0.0015 + e.ph) * 0.0006;
        if (e.y < -0.03) { e.y = 1.03; e.x = Math.random(); }
        var flick = 0.55 + 0.45 * Math.sin(now * 0.006 + e.ph);
        var col = state.theme === "lava" ? (e.hot > 0.5 ? "255,120,30" : "255,200,90") : state.theme === "ice" ? "170,230,255" : "210,190,255";
        var ex = e.x * W, ey = e.y * H;
        if (state.theme === "lava") {
          var fiE = fireIntensity();
          var eA = (0.35 + 0.65 * fiE) * flick * darkA;
          // Glowing upward ember streak trail
          ctx.strokeStyle = "rgba(" + col + ", " + (eA * 0.72) + ")";
          ctx.lineWidth = Math.max(1.0, e.s * 0.75);
          ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - e.vx * W * 0.14, ey + e.len * (0.5 + 0.7 * fiE)); ctx.stroke();
        }
        var rr = e.s * (state.theme === "lava" ? 2.9 : 2.0);
        var g = ctx.createRadialGradient(ex, ey, 0, ex, ey, rr);
        g.addColorStop(0, "rgba(" + col + ", " + (0.92 * flick * darkA) + ")");
        g.addColorStop(1, "rgba(" + col + ", 0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, rr, 0, 6.29); ctx.fill();
      });
      ctx.restore();
    }
    if (pA > 0.02) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      motesX.forEach(function (m) {
        m.y -= m.vy * dt; m.x += Math.sin(now * 0.001 + m.ph) * 0.0004;
        if (m.y < -0.03) { m.y = 1.03; m.x = Math.random(); }
        var tw = 0.45 + 0.55 * Math.abs(Math.sin(now * 0.0025 + m.ph));
        var rr = m.s * 3.2;
        var g = ctx.createRadialGradient(m.x * W, m.y * H, 0, m.x * W, m.y * H, rr);
        g.addColorStop(0, "rgba(255, 244, 190, " + (0.9 * tw * pA) + ")");
        g.addColorStop(1, "rgba(255, 220, 120, 0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m.x * W, m.y * H, rr, 0, 6.29); ctx.fill();
      });
      ctx.restore();
      petalsX.forEach(function (pt) {
        pt.y += pt.vy * dt; pt.x += (pt.vx + Math.sin(now * 0.0016 + pt.ph) * 0.05) * dt; pt.rot += dt * 1.6;
        if (pt.y > 1.04) { pt.y = -0.04; pt.x = Math.random(); }
        if (pt.x > 1.05) pt.x = -0.05;
        ctx.save();
        ctx.globalAlpha = 0.85 * pA;
        ctx.translate(pt.x * W, pt.y * H); ctx.rotate(pt.rot);
        ctx.fillStyle = pt.col;
        ctx.beginPath(); ctx.ellipse(0, 0, pt.s, pt.s * 0.5, 0, 0, 6.29); ctx.fill();
        ctx.restore();
      });
    }
  }

  function drawAtmosphere(u, dt, now) {
    coolPulse = Math.max(0, coolPulse - dt * 2.1);
    drawExtraArtParticles(dt, now);
    var pT = smooth((u - 0.60) / 0.40);
    var cl = smooth((state.step - 78) / 22);
    var fi = fireIntensity();

    // v10: Foreground roaring 3D flame tongues along bottom & canyon corners (steps 0..55)
    if (fi > 0.03) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var fgFlames = [
        { x: W * 0.02, y: H + 8, w: 72, h: H * 0.25, ph: 1.1 },
        { x: W * 0.16, y: H + 12, w: 58, h: H * 0.16, ph: 2.7 },
        { x: W * 0.84, y: H + 12, w: 58, h: H * 0.16, ph: 4.1 },
        { x: W * 0.98, y: H + 8, w: 72, h: H * 0.25, ph: 0.3 }
      ];
      for (var ff = 0; ff < fgFlames.length; ff++) {
        var fpl = fgFlames[ff];
        drawFlamePlume(fpl.x, fpl.y, fpl.w, fpl.h * (0.4 + 0.6 * fi), fpl.ph, fi * 0.72, now);
      }
      ctx.restore();

      // Rising charred ash flakes in volcanic updraft
      ctx.save();
      ashFlakes.forEach(function (a) {
        a.y -= a.vy * dt * (0.6 + 0.6 * fi);
        a.x += (a.vx + Math.sin(now * 0.002 + a.ph) * 0.02) * dt;
        a.rot += dt * 2.2;
        if (a.y < -0.04) { a.y = 1.04; a.x = Math.random(); }
        if (a.x < -0.04) a.x = 1.04; if (a.x > 1.04) a.x = -0.04;
        ctx.save();
        ctx.translate(a.x * W, a.y * H); ctx.rotate(a.rot);
        ctx.fillStyle = "rgba(38, 12, 8, " + (0.62 * fi) + ")";
        ctx.fillRect(-a.sz, -a.sz * 0.5, a.sz * 2, a.sz);
        ctx.restore();
      });
      ctx.restore();
    }

    // v10: Cooling golden-white Dhikr wave pushing flames down on every tap
    coolWaves = coolWaves.filter(function (cw) {
      cw.life -= dt * 1.9; cw.r += dt * 2.4;
      if (cw.life <= 0) return false;
      var cSway = state.theme === "rope" ? 0 : Math.sin(cw.z * 0.55) * 0.22;
      var cpt = proj(cSway, 0, cw.z - state.camZ);
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var cs = isFpv() ? fpvRingScale(cpt) * 1.35 : 1;
      var cg = ctx.createRadialGradient(cpt.x, cpt.y, cw.r * 18 * cs, cpt.x, cpt.y, cw.r * 86 * cs);
      cg.addColorStop(0, "rgba(255, 252, 230, 0)");
      cg.addColorStop(0.7, "rgba(255, 244, 190, " + (0.42 * cw.life) + ")");
      cg.addColorStop(0.9, "rgba(180, 245, 255, " + (0.28 * cw.life) + ")");
      cg.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.ellipse(cpt.x, cpt.y, cw.r * 86 * cs, cw.r * 30 * cs, 0, 0, 6.29); ctx.fill();
      if (isFpv()) {
        ctx.strokeStyle = "rgba(255, 246, 200, " + (0.75 * cw.life) + ")"; ctx.lineWidth = 3.5 * cs * 0.6 + 1;
        ctx.beginPath(); ctx.ellipse(cpt.x, cpt.y, cw.r * 80 * cs, cw.r * 28 * cs, 0, 0, 6.29); ctx.stroke();
      }
      ctx.restore();
      return true;
    });

    // Rising embers (lava) / blizzard snow (ice) / golden light motes (paradise)
    snow.forEach(function (p) {
      var up = (state.theme === "lava" && pT < 0.7) || pT > 0.5;
      p.y += (up ? -p.vy : p.vy) * dt * (state.theme === "lava" && pT < 0.6 ? 1.55 : 1);
      p.x += (p.vx + Math.sin(now * 0.0018 + p.ph) * 0.025) * dt;
      if (p.y > 1.04) p.y = -0.04;
      if (p.y < -0.04) p.y = 1.04;
      if (p.x > 1.04) p.x = -0.04;
      if (p.x < -0.04) p.x = 1.04;

      var col = pT > 0.5 ? "#ffe888" : (state.theme === "lava" ? (p.hot > 0.4 ? "#ff8828" : "#ffdf6e") : "#d9f3ff");
      ctx.fillStyle = col;
      ctx.globalAlpha = state.theme === "lava" && pT < 0.6 ? 0.88 : 0.65;
      ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s * (state.theme === "lava" && pT < 0.6 ? 1.25 : 1), 0, 6.29); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Skin jump trail
    trail = trail.filter(function (tr) {
      tr.life -= dt; if (tr.life <= 0) return false;
      ctx.fillStyle = tr.col;
      ctx.globalAlpha = (tr.life / tr.max) * 0.78;
      ctx.beginPath(); ctx.arc(tr.x, tr.y, tr.sz * (tr.life / tr.max), 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1; return true;
    });

    // Butterflies in paradise
    if (pT > 0.15) {
      var bfList = cl > 0 ? butterflies.concat(extraButterflies) : butterflies;
      bfList.forEach(function (bf) {
        bf.x += bf.spd * dt; if (bf.x > 1.05) bf.x = -0.05;
        var bx = bf.x * W, by = bf.y * H + Math.sin(now * 0.004 + bf.ph) * 16;
        var wing = 3 + Math.abs(Math.sin(now * 0.018 + bf.ph)) * 5;
        ctx.fillStyle = bf.col; ctx.globalAlpha = pT * 0.92;
        ctx.beginPath(); ctx.ellipse(bx - wing * 0.6, by, wing, 3.5, -0.3, 0, 6.29); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + wing * 0.6, by, wing, 3.5, 0.3, 0, 6.29); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    // Landing rings
    rings = rings.filter(function (r) {
      r.life -= dt * 1.8; r.r += dt * 1.7;
      if (r.life <= 0) return false;
      var sway = state.theme === "rope" ? 0 : Math.sin(r.z * 0.55) * 0.22;
      var pt = proj(sway, 0, r.z - state.camZ);
      var rs = isFpv() ? fpvRingScale(pt) * 1.25 : 1;
      ctx.strokeStyle = r.col; ctx.globalAlpha = clamp(r.life, 0, 1); ctx.lineWidth = (r.col2 ? 3.2 : 2.6) * (isFpv() ? 1.6 : 1);
      ctx.shadowColor = r.col; ctx.shadowBlur = r.col2 ? 10 : 0;
      ctx.beginPath(); ctx.ellipse(pt.x, pt.y, r.r * 40 * rs, r.r * 14 * rs, 0, 0, 6.29); ctx.stroke();
      if (r.col2) {
        var r2 = Math.max(0, r.r - 0.35);
        ctx.strokeStyle = r.col2; ctx.globalAlpha = clamp(r.life, 0, 1) * 0.8; ctx.lineWidth = 1.6 * (isFpv() ? 1.5 : 1);
        ctx.beginPath(); ctx.ellipse(pt.x, pt.y, r2 * 40 * rs, r2 * 14 * rs, 0, 0, 6.29); ctx.stroke();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1; return true;
    });

    // Burst particles
    parts = parts.filter(function (p) {
      p.life -= dt; if (p.life <= 0) return false;
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt;
      ctx.fillStyle = p.col; ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
      if (p.shape === "star") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.life * 4);
        ctx.beginPath();
        for (var sp = 0; sp < 8; sp++) { var sr = sp % 2 ? p.sz * 0.45 : p.sz * 1.7, sa2 = sp * Math.PI / 4; ctx.lineTo(Math.cos(sa2) * sr, Math.sin(sa2) * sr); }
        ctx.closePath(); ctx.fill(); ctx.restore();
      } else if (p.shape === "leaf") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.life * 6 + p.x * 0.01);
        ctx.beginPath(); ctx.ellipse(0, 0, p.sz * 1.6, p.sz * 0.7, 0, 0, 6.29); ctx.fill(); ctx.restore();
      } else if (p.shape === "ember") {
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        var eg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.sz * 2.4);
        eg.addColorStop(0, p.col); eg.addColorStop(1, "rgba(255,120,30,0)");
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * 2.4, 0, 6.29); ctx.fill(); ctx.restore();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1; return true;
    });

    // Fiery crimson-orange edge vignette in Inferno (steps 0..60)
    if (pT < 0.7) {
      var vg = ctx.createRadialGradient(W * 0.5, H * 0.52, W * 0.24, W * 0.5, H * 0.52, W * 0.90);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      if (fi > 0.05) {
        vg.addColorStop(0.72, "rgba(110, 18, 4, " + (fi * 0.24) + ")");
        vg.addColorStop(1, "rgba(24, 3, 2, " + ((1 - pT) * 0.52) + ")");
      } else {
        vg.addColorStop(1, "rgba(12, 2, 4, " + ((1 - pT) * 0.42) + ")");
      }
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    }
    // Celebratory Step-100 Radiant Paradise Aura
    if (state.step >= 94) {
      var c100 = smooth((state.step - 94) / 6);
      var p100 = 0.85 + 0.15 * Math.sin(now * 0.004);
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var g100 = ctx.createRadialGradient(W * 0.5, H * 0.56, 8, W * 0.5, H * 0.56, W * 0.72);
      g100.addColorStop(0, "rgba(255, 248, 200, " + (0.16 * c100 * p100) + ")");
      g100.addColorStop(0.5, "rgba(140, 245, 205, " + (0.08 * c100 * p100) + ")");
      g100.addColorStop(1, "rgba(255, 225, 130, 0)");
      ctx.fillStyle = g100; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  }

  /* ---------- main loop ---------- */
  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    state.time += dt;
    if (state.hopT < 1 && !window.__DK_FREEZE) {
      state.hopT = Math.min(1, state.hopT + dt * 4.2);
      if (state.hopT >= 1) state.squash = 1;
    }
    if (state.squash > 0) state.squash = Math.max(0, state.squash - dt * 5);
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 18);
    updateFpvCam(dt, now);
    if (isFpv()) {
      state.camZ = fpvPlayerZ();
    } else {
      var targetCam = Math.max(0, state.step - 1.15);
      state.camZ += (targetCam - state.camZ) * Math.min(1, dt * 6);
    }
    pollMic(now);

    ctx.save();
    if (isFpv()) {
      // subtle horizon dip/tilt while springing into the air + landing bounce
      var sh = state.shake > 0.2 ? state.shake * 0.6 : 0;
      ctx.translate(W * 0.5 + (Math.random() - 0.5) * sh, H * 0.5 + (Math.random() - 0.5) * sh + fpvCam.land * 5);
      ctx.rotate(fpvCam.tilt);
      var zs = 1 + fpvCam.air * 0.025;
      ctx.scale(zs, zs);
      ctx.translate(-W * 0.5, -H * 0.5);
    } else if (state.shake > 0.2) ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
    var u = clamp(state.step / GOAL, 0, 1);
    drawSkyAndVista(u, now);
    drawPath(u, now);
    drawRunner(u, now);
    drawAtmosphere(u, dt, now);
    if (isFpv()) drawFpvForeground(u, now);
    if (phaseGlow > 0) {
      phaseGlow = Math.max(0, phaseGlow - dt * 0.55);
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var gg = ctx.createRadialGradient(W * 0.5, H * 0.6, 4, W * 0.5, H * 0.6, W * 0.9);
      gg.addColorStop(0, "rgba(255, 232, 150, " + (0.55 * phaseGlow) + ")");
      gg.addColorStop(1, "rgba(255, 210, 110, 0)");
      ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    ctx.restore();
    requestAnimationFrame(loop);
  }

  renderUI();
  requestAnimationFrame(loop);

  /* test/debug hooks */
  window.__DK = {
    state: function () { return Object.assign({}, state, { micOn: mic.on, hudOpen: hudOpen, selVisible: !$("selBox").hidden, calibrating: mic.calibrating, noise: mic.noise, threshold: mic.th, skinsCount: SKINS.length }); },
    png: function () { return lastPng; },
    step: stepForward,
    setTheme: setTheme,
    setPhrase: setPhrase,
    setSkin: function (id) { if (SKINS.some(function (s) { return s.id === id; })) { state.skin = id; state.previewSkin = null; renderUI(); } },
    openSkins: function () { renderSkins(); $("skinOv").hidden = false; },
    closeSkins: function () { $("skinOv").hidden = true; },
    setStep: function (n) { state.step = clamp(n, 0, GOAL); hudOpen = state.step === 0; state.camZ = isFpv() ? state.step : Math.max(0, state.step - 1.15); state.hopFrom = state.hopTo = state.step; state.hopT = 1; renderUI(); if (state.step >= GOAL && !state.done) { state.done = true; completeRun(); } },
    reset: resetRun,
    setPov: setPov,
    setHop: function (t) { state.hopT = clamp(t, 0, 1); },
    art: function () { var o = {}; BG_NAMES.forEach(function (n) { o[n] = !!BG_ART[n]; }); return o; }
  };
})();

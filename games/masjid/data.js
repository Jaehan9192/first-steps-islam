/* 오아시스 성채 마을 (Oasis Citadel Village) — Data, 6-Language i18n, Buildings, Soldiers, 20-Stage Campaign.
   100% Fixed rewards (no gambling/gacha), faceless characters, natural hazards only, encouraging rest state only. */
(function () {
  "use strict";

  var I18N = {
    ko: {
      title: "오아시스 성채 마을",
      exit: "나가기",
      gold: "골드",
      prosperity: "번영도",
      stage: "스테이지",
      day: "낮", dusk: "노을", night: "별밤",
      tabBuild: "건설·꾸미기", tabSoldiers: "병사·강화", tabMissions: "미션·학습", tabBattle: "방어전",
      catVillage: "마을·신앙", catDecor: "꾸미기·정원", catDefense: "방어·병영",
      placeHint: "지도의 빈 타일을 탭해 배치하세요 (취소하려면 ✕)",
      moveHint: "이동할 빈 타일을 탭하세요",
      cancel: "취소", close: "닫기", build: "건설", upgrade: "업그레이드", move: "이동", sell: "철거", maxLv: "최고 레벨",
      needGold: "골드가 부족해요! 방어전이나 퀴즈로 모아 보세요.",
      needMosque: "중앙 모스크 레벨을 먼저 올려 주세요.",
      maxCount: "이 건물은 최대 개수에 도달했어요.",
      hire: "고용하기", hired: "배치 가능", lvUp: "강화",
      hp: "체력", atk: "공격", rng: "사거리", prod: "생산", beauty: "번영도",
      startBattle: "방어전 시작!", selectStage: "캠페인 스테이지 (1~20)",
      bossTag: "보스전", reward: "보상", firstBonus: "첫 클리어 보너스",
      wave: "웨이브", enemiesLeft: "남은 위협", masjidHp: "중앙 모스크",
      retreat: "마을로", speed: "배속",
      winTitle: "승리했어요!", winSub: "마을과 병사들이 오아시스를 훌륭하게 지켜냈어요.",
      restTitle: "잠깐 쉬어 가요", restSub: "병사와 성벽을 조금 더 강화해서 다시 도전해요! 노력 보상 골드를 드렸어요.",
      nextStage: "다음 스테이지", backVillage: "마을로 돌아가기", goUpgrade: "병사 강화하러 가기",
      offlineTitle: "오아시스가 기다리고 있었어요!", offlineSub: "자리 비운 동안 마을이 모은 골드예요 (최대 8시간 누적)",
      claim: "수령하기", claimed: "완료",
      quizTitle: "학습 퀴즈 보너스", quizDesc: "첫걸음 레슨 퀴즈 1문제를 맞히면 확정 보너스 +80 골드를 받아요!",
      quizBtn: "퀴즈 풀고 +80 골드", quizOk: "정답이에요! +80 골드가 마을 금고에 들어왔어요.", quizMiss: "괜찮아요! 참여 보상으로 +20 골드를 드렸어요.",
      lessonBonusTitle: "첫걸음 학습 연동 보너스", lessonBonusDesc: "앱에서 완료한 레슨 수에 따라 확정 골드를 받을 수 있어요.",
      dailyTitle: "오늘의 미션", milestoneTitle: "번영도 달성 보상",
      elixirHint: "물 에너지로 병사 출격 · 스킬 발동!",
      skillShield: "등불 방풍막", skillHeal: "오아시스 치유파",
      deployOk: "출격!", tapTileDeploy: "카드를 누르면 즉시 전선에 출격해요",
      b: {
        mosque: { n: "중앙 모스크", d: "마을의 심장. 업그레이드할수록 외관이 웅장해지고 체력과 최대 건물 수가 늘어나요." },
        house: { n: "주민의 집", d: "주민이 늘어나고 꾸준히 골드를 생산해요. 밤엔 창문에 따뜻한 불이 켜져요." },
        farm: { n: "대추야자 농장", d: "오아시스 물길로 대추야자를 키워 안정적인 골드를 벌어들여요." },
        bazaar: { n: "바자르 상점", d: "활기찬 시장으로 높은 골드 수익과 번영도를 함께 올려줘요." },
        path: { n: "모자이크 돌길", d: "주민들이 걷는 아름다운 길. 레벨이 오르면 터키옥 타일로 변해요." },
        fountain: { n: "오아시스 분수대", d: "시원한 물줄기가 솟는 중앙 분수. 마을 번영도와 사기를 크게 높여줘요." },
        palm: { n: "대추야자 가로수", d: "바람에 흔들리는 야자수로 사막 마을에 푸른 생기를 더해요." },
        garden: { n: "꽃 정원", d: "장미와 재스민이 피고 나비가 날아드는 아름다운 정원이에요." },
        lantern: { n: "황금 등불 기둥", d: "노을과 별밤에 따뜻한 황금빛으로 마을을 밝혀줘요." },
        gate: { n: "아치형 정문", d: "마을 입구를 빛내는 웅장한 사암 아치문이에요." },
        wall: { n: "사암 성벽", d: "전투 시 모래폭풍과 위협을 앞에서 막아내는 든든한 방어벽이에요." },
        tower: { n: "감시 망루", d: "가까이 오는 위협에 빛의 화살을 자동 발사해요. 밤엔 봉화가 타올라요." },
        barracks: { n: "수호병 병영", d: "병사들의 공격력과 체력을 높여주는 훈련소예요." },
        spring: { n: "치유의 샘", d: "전투 중 주변 아군 병사의 체력을 꾸준히 회복시켜 줘요." }
      },
      u: {
        shield: { n: "방패 수호병", r: "전열 탱커", d: "높은 체력과 황동 방패로 최전선에서 위협을 막아내요." },
        archer: { n: "오아시스 궁수", r: "원거리 딜러", d: "성벽 뒤에서 빠른 빛의 화살을 연사해요." },
        healer: { n: "등불 치유사", r: "아군 회복", d: "따뜻한 등불 빛으로 주변 병사들의 체력을 회복시켜요." },
        tide: { n: "물길 수호자", r: "광역 공격", d: "시원한 물결 파동으로 몰려오는 무리와 불똥을 한 번에 쓸어내요." }
      },
      e: {
        storm: "모래폭풍 회오리", locust: "그림자 메뚜기 떼", ember: "흑요석 불똥 골렘", boss: "대형 모래 거신"
      },
      m: {
        upgrade1: "건물 1회 업그레이드",
        build1: "새 건물·장식 1개 배치",
        win1: "방어전 1회 승리",
        quiz1: "학습 퀴즈 1회 참여"
      }
    },
    en: {
      title: "Oasis Citadel Village",
      exit: "Back",
      gold: "Gold",
      prosperity: "Prosperity",
      stage: "Stage",
      day: "Day", dusk: "Dusk", night: "Night",
      tabBuild: "Build & Decor", tabSoldiers: "Soldiers", tabMissions: "Missions", tabBattle: "Defend",
      catVillage: "Village", catDecor: "Decor", catDefense: "Defense",
      placeHint: "Tap an open oasis tile to build (✕ to cancel)",
      moveHint: "Tap an open tile to move here",
      cancel: "Cancel", close: "Close", build: "Build", upgrade: "Upgrade", move: "Move", sell: "Remove", maxLv: "Max Lv",
      needGold: "Not enough gold! Win stages or answer a quiz.",
      needMosque: "Upgrade your Central Masjid first.",
      maxCount: "Maximum count reached for this building.",
      hire: "Recruit", hired: "Ready", lvUp: "Level Up",
      hp: "HP", atk: "ATK", rng: "Range", prod: "Income", beauty: "Beauty",
      startBattle: "Start Defense!", selectStage: "Campaign Stages (1–20)",
      bossTag: "BOSS", reward: "Reward", firstBonus: "First-Clear Bonus",
      wave: "Wave", enemiesLeft: "Hazards Left", masjidHp: "Central Masjid",
      retreat: "Village", speed: "Speed",
      winTitle: "Victory!", winSub: "Your village and guardians protected the oasis!",
      restTitle: "Take a Short Rest", restSub: "Upgrade your soldiers and walls, then try again! You earned effort gold.",
      nextStage: "Next Stage", backVillage: "Back to Village", goUpgrade: "Upgrade Soldiers",
      offlineTitle: "Your Oasis Missed You!", offlineSub: "Gold collected while you were away (up to 8h cap)",
      claim: "Claim", claimed: "Done",
      quizTitle: "Learning Quiz Bonus", quizDesc: "Answer 1 First Steps lesson quiz correctly for +80 fixed Gold!",
      quizBtn: "Quiz for +80 Gold", quizOk: "Correct! +80 Gold added to your treasury.", quizMiss: "Good try! +20 participation Gold added.",
      lessonBonusTitle: "First Steps Lesson Link", lessonBonusDesc: "Claim fixed Gold for lessons you completed in the app.",
      dailyTitle: "Daily Missions", milestoneTitle: "Prosperity Milestones",
      elixirHint: "Spend Water Energy to deploy guardians & skills!",
      skillShield: "Lantern Barrier", skillHeal: "Oasis Heal Wave",
      deployOk: "Deployed!", tapTileDeploy: "Tap a card to deploy onto the front line",
      b: {
        mosque: { n: "Central Masjid", d: "Heart of your village. Upgrades unlock grander domes, twin minarets & higher caps." },
        house: { n: "Villager Home", d: "Grows your village population and generates steady gold. Glows warmly at night." },
        farm: { n: "Date Palm Farm", d: "Irrigated oasis palms producing reliable gold over time." },
        bazaar: { n: "Bazaar Stall", d: "Lively market generating high gold and prosperity." },
        path: { n: "Mosaic Path", d: "Stone walkways that upgrade into turquoise-gold geometric tiles." },
        fountain: { n: "Oasis Fountain", d: "Shimmering water arcs that boost village prosperity and morale." },
        palm: { n: "Palm Tree", d: "Swaying desert palms adding lush oasis beauty." },
        garden: { n: "Flower Garden", d: "Blooming courtyard garden visited by butterflies." },
        lantern: { n: "Golden Lantern", d: "Casts warm golden light halos across your village at dusk and night." },
        gate: { n: "Archway Gate", d: "Grand sandstone horseshoe arch framing your village." },
        wall: { n: "Sandstone Wall", d: "Blocks and slows desert hazards during defense battles." },
        tower: { n: "Watchtower", d: "Auto-fires luminous bolts at nearby hazards. Brazier glows at night." },
        barracks: { n: "Guardian Barracks", d: "Strengthens all your deployed soldiers' HP and attack power." },
        spring: { n: "Healing Spring", d: "Continuously heals nearby defending soldiers during battle." }
      },
      u: {
        shield: { n: "Shield Guard", r: "Frontline Tank", d: "High-HP defender with a brass shield holding the line." },
        archer: { n: "Oasis Archer", r: "Ranged Striker", d: "Fires rapid glowing arrows from safety." },
        healer: { n: "Lantern Healer", r: "Support Healer", d: "Restores HP to nearby allies with golden light pulses." },
        tide: { n: "Tide Keeper", r: "Splash Mage", d: "Unleashes splashing water waves that melt swarms and embers." }
      },
      e: { storm: "Sandstorm Vortex", locust: "Shadow Locusts", ember: "Obsidian Ember", boss: "Giant Sand Colossus" },
      m: { upgrade1: "Upgrade any building once", build1: "Place 1 new building or decor", win1: "Win 1 defense stage", quiz1: "Complete 1 learning quiz" }
    }
  };
  // Lightweight localized packs for id, bn, ur, ar (falling back cleanly to en for any missing keys)
  I18N.id = Object.assign({}, I18N.en, {
    title: "Desa Benteng Oasis", exit: "Kembali", gold: "Emas", prosperity: "Kemakmuran", stage: "Tahap",
    day: "Siang", dusk: "Senja", night: "Malam",
    tabBuild: "Bangun", tabSoldiers: "Pasukan", tabMissions: "Misi", tabBattle: "Bertahan",
    startBattle: "Mulai Bertahan!", winTitle: "Menang!", restTitle: "Istirahat Sejenak",
    nextStage: "Tahap Berikutnya", backVillage: "Ke Desa", claim: "Ambil", quizBtn: "Kuis +80 Emas"
  });
  I18N.bn = Object.assign({}, I18N.en, {
    title: "মরূদ্যান দুর্গ গ্রাম", exit: "ফিরুন", gold: "স্বর্ণ", prosperity: "সমৃদ্ধি", stage: "ধাপ",
    day: "দিন", dusk: "গোধূলি", night: "রাত",
    tabBuild: "নির্মাণ", tabSoldiers: "সৈন্য", tabMissions: "মিশন", tabBattle: "প্রতিরক্ষা",
    startBattle: "প্রতিরক্ষা শুরু!", winTitle: "বিজয়!", restTitle: "একটু বিশ্রাম নিন",
    nextStage: "পরবর্তী ধাপ", backVillage: "গ্রামে ফিরুন", claim: "সংগ্রহ", quizBtn: "কুইজ +৮০ স্বর্ণ"
  });
  I18N.ur = Object.assign({}, I18N.en, {
    title: "نخلستان قلعہ بستی", exit: "واپس", gold: "سونا", prosperity: "خوشحالی", stage: "مرحلہ",
    day: "دن", dusk: "شام", night: "رات",
    tabBuild: "تعمیر", tabSoldiers: "سپاہی", tabMissions: "مشن", tabBattle: "دفاع",
    startBattle: "دفاع شروع کریں!", winTitle: "کامیابی!", restTitle: "تھوڑا آرام کریں",
    nextStage: "اگلا مرحلہ", backVillage: "بستی میں واپس", claim: "وصول کریں", quizBtn: "کوئز +80 سونا"
  });
  I18N.ar = Object.assign({}, I18N.en, {
    title: "قرية قلعة الواحة", exit: "عودة", gold: "ذهب", prosperity: "الازدهار", stage: "المرحلة",
    day: "نهار", dusk: "غسق", night: "ليل",
    tabBuild: "البناء", tabSoldiers: "الحماة", tabMissions: "المهام", tabBattle: "الدفاع",
    startBattle: "ابدأ الدفاع!", winTitle: "انتصار!", restTitle: "استراحة قصيرة",
    nextStage: "المرحلة التالية", backVillage: "العودة للقرية", claim: "استلام", quizBtn: "اختبار +٨٠ ذهب"
  });

  // Building definitions: 100% fixed costs, Lv1->Lv4
  var BUILDINGS = {
    mosque:   { id: "mosque",   cat: "village", max: 1,  maxLv: 4, cost: [0, 140, 320, 620],  hp: [420, 680, 1020, 1500], prod: [18, 34, 58, 95],  beauty: [25, 60, 110, 190], core: true, icon: "🕌" },
    house:    { id: "house",    cat: "village", max: 6,  maxLv: 4, cost: [60, 90, 160, 280],  hp: [120, 180, 260, 360],  prod: [16, 28, 46, 72],  beauty: [10, 22, 38, 60],   icon: "🏠" },
    farm:     { id: "farm",     cat: "village", max: 5,  maxLv: 4, cost: [70, 110, 190, 310], hp: [100, 150, 210, 290],  prod: [24, 42, 68, 105], beauty: [12, 24, 40, 62],   icon: "🌴" },
    bazaar:   { id: "bazaar",   cat: "village", max: 3,  maxLv: 4, cost: [110, 170, 280, 440],hp: [130, 190, 270, 380],  prod: [36, 62, 98, 148], beauty: [18, 36, 60, 92],   icon: "🎪" },

    path:     { id: "path",     cat: "decor",   max: 30, maxLv: 4, cost: [12, 22, 40, 65],    hp: [0, 0, 0, 0],          prod: [0, 0, 0, 0],      beauty: [4, 9, 16, 25],     walkable: true, icon: "💠" },
    fountain: { id: "fountain", cat: "decor",   max: 4,  maxLv: 4, cost: [85, 130, 220, 340], hp: [140, 200, 280, 380],  prod: [8, 15, 25, 40],   beauty: [28, 55, 92, 145],  icon: "⛲" },
    palm:     { id: "palm",     cat: "decor",   max: 14, maxLv: 4, cost: [25, 45, 75, 120],   hp: [0, 0, 0, 0],          prod: [2, 4, 8, 14],     beauty: [9, 18, 30, 46],    walkable: true, icon: "🌿" },
    garden:   { id: "garden",   cat: "decor",   max: 10, maxLv: 4, cost: [40, 70, 120, 190],  hp: [0, 0, 0, 0],          prod: [4, 8, 15, 24],    beauty: [16, 32, 54, 82],   walkable: true, icon: "🌺" },
    lantern:  { id: "lantern",  cat: "decor",   max: 14, maxLv: 4, cost: [35, 60, 100, 160],  hp: [80, 120, 170, 230],   prod: [0, 0, 0, 0],      beauty: [14, 28, 46, 72],   light: true, icon: "🏮" },
    gate:     { id: "gate",     cat: "decor",   max: 4,  maxLv: 4, cost: [95, 150, 240, 380], hp: [260, 420, 620, 880],  prod: [0, 0, 0, 0],      beauty: [26, 52, 86, 130],  icon: "🏛" },

    wall:     { id: "wall",     cat: "defense", max: 18, maxLv: 4, cost: [45, 80, 145, 240],  hp: [300, 520, 820, 1250], prod: [0, 0, 0, 0],      beauty: [6, 14, 24, 38],    wall: true, icon: "🧱" },
    tower:    { id: "tower",    cat: "defense", max: 6,  maxLv: 4, cost: [100, 165, 270, 420],hp: [220, 340, 500, 720],  prod: [0, 0, 0, 0],      beauty: [14, 28, 48, 76],   atk: [24, 38, 56, 82], rng: [2.8, 3.2, 3.6, 4.1], rate: 1.05, light: true, icon: "🗼" },
    barracks: { id: "barracks", cat: "defense", max: 2,  maxLv: 4, cost: [120, 200, 340, 520],hp: [260, 380, 540, 760],  prod: [0, 0, 0, 0],      beauty: [18, 34, 56, 88],   buff: [0.08, 0.16, 0.26, 0.38], icon: "⚔️" },
    spring:   { id: "spring",   cat: "defense", max: 3,  maxLv: 4, cost: [110, 180, 290, 450],hp: [200, 300, 430, 600],  prod: [0, 0, 0, 0],      beauty: [22, 44, 72, 110],  heal: [14, 24, 38, 56], rng: [2.4, 2.7, 3.0, 3.4], icon: "💧" }
  };
  var BUILD_ORDER = ["mosque","house","farm","bazaar","path","fountain","palm","garden","lantern","gate","wall","tower","barracks","spring"];

  // 4 Faceless Defender Units (Lv1 -> Lv10, fixed gold hire & upgrade)
  var SOLDIERS = {
    shield: { id: "shield", cost: 2, hireGold: 0,   upBase: 55,  hp: 210, hpG: 34, atk: 20, atkG: 4.5, rng: 0.72, spd: 1.45, rate: 0.95, color: "#1d8a68", accent: "#f5c84c", icon: "🛡" },
    archer: { id: "archer", cost: 3, hireGold: 75,  upBase: 65,  hp: 115, hpG: 18, atk: 30, atkG: 6.2, rng: 2.85, spd: 1.55, rate: 0.82, color: "#217aa8", accent: "#7ef5e2", icon: "🏹" },
    healer: { id: "healer", cost: 3, hireGold: 130, upBase: 75,  hp: 135, hpG: 20, atk: 24, atkG: 5.5, rng: 2.35, spd: 1.38, rate: 1.15, color: "#d49a2a", accent: "#fff1a8", healer: true, icon: "🏮" },
    tide:   { id: "tide",   cost: 4, hireGold: 210, upBase: 90,  hp: 145, hpG: 22, atk: 38, atkG: 7.5, rng: 2.55, spd: 1.32, rate: 1.25, color: "#1b5ea8", accent: "#6bf0ff", splash: 1.25, icon: "🌊" }
  };
  var SOLDIER_ORDER = ["shield", "archer", "healer", "tide"];

  function soldierStats(id, lv) {
    var d = SOLDIERS[id]; lv = Math.max(1, Math.min(10, lv || 1));
    return {
      hp: Math.round(d.hp + (lv - 1) * d.hpG),
      atk: Math.round(d.atk + (lv - 1) * d.atkG),
      rng: d.rng, spd: d.spd, rate: d.rate, cost: d.cost,
      upGold: lv >= 10 ? 0 : Math.round(d.upBase * Math.pow(1.38, lv - 1))
    };
  }

  // 20-Stage Persistent Campaign (Bosses at 5, 10, 15, 20)
  var STAGES = [];
  for (var s = 1; s <= 20; s++) {
    var isBoss = s % 5 === 0;
    var waves = isBoss ? 3 : (s <= 3 ? 2 : 3);
    var baseCount = 4 + Math.floor(s * 1.15);
    var scale = 1 + (s - 1) * 0.16;
    STAGES.push({
      id: s,
      boss: isBoss,
      waves: waves,
      count: baseCount,
      scale: scale,
      rewardGold: 65 + s * 22 + (isBoss ? 90 : 0),
      firstBonus: 55 + s * 18 + (isBoss ? 110 : 0),
      types: s === 1 ? ["storm"] : s === 2 ? ["storm", "locust"] : s <= 4 ? ["storm", "locust", "ember"] : ["storm", "locust", "ember"]
    });
  }

  var MILESTONES = [
    { id: "p150",  req: 150,  gold: 120 },
    { id: "p350",  req: 350,  gold: 220 },
    { id: "p650",  req: 650,  gold: 380 },
    { id: "p1000", req: 1000, gold: 600 },
    { id: "p1600", req: 1600, gold: 950 }
  ];

  // Charming starter 10x10 oasis village so new players immediately see a living, decorated village!
  function starterBuildings() {
    return [
      { uid: 1,  type: "mosque",   gx: 4, gy: 4, lv: 1 },
      { uid: 2,  type: "fountain", gx: 4, gy: 6, lv: 1 },
      { uid: 3,  type: "path",     gx: 4, gy: 5, lv: 1 },
      { uid: 4,  type: "path",     gx: 3, gy: 5, lv: 1 },
      { uid: 5,  type: "path",     gx: 5, gy: 5, lv: 1 },
      { uid: 6,  type: "house",    gx: 2, gy: 4, lv: 1 },
      { uid: 7,  type: "house",    gx: 6, gy: 4, lv: 1 },
      { uid: 8,  type: "farm",     gx: 2, gy: 6, lv: 1 },
      { uid: 9,  type: "garden",   gx: 6, gy: 6, lv: 1 },
      { uid: 10, type: "lantern",  gx: 3, gy: 6, lv: 1 },
      { uid: 11, type: "lantern",  gx: 5, gy: 6, lv: 1 },
      { uid: 12, type: "palm",     gx: 1, gy: 3, lv: 1 },
      { uid: 13, type: "palm",     gx: 7, gy: 3, lv: 1 },
      { uid: 14, type: "wall",     gx: 3, gy: 7, lv: 1 },
      { uid: 15, type: "wall",     gx: 5, gy: 7, lv: 1 },
      { uid: 16, type: "tower",    gx: 2, gy: 7, lv: 1 },
      { uid: 17, type: "barracks", gx: 6, gy: 7, lv: 1 }
    ];
  }

  window.OV_DATA = {
    I18N: I18N,
    BUILDINGS: BUILDINGS,
    BUILD_ORDER: BUILD_ORDER,
    SOLDIERS: SOLDIERS,
    SOLDIER_ORDER: SOLDIER_ORDER,
    soldierStats: soldierStats,
    STAGES: STAGES,
    MILESTONES: MILESTONES,
    starterBuildings: starterBuildings
  };
})();

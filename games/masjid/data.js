/* 오아시스 성채 마을 (Oasis Citadel Village) v9.5 — 16x16 Desert Plateau, 3 Open Roads, Dark-Iron Siege Legion (100% Faceless & Halal).
   100% Fixed rewards (no gambling/gacha), faceless characters, no religious symbols on enemies, encouraging rest state only. */
(function () {
  "use strict";

  var GRID = 16;

  // 3 Wide Open Desert-to-Citadel Marching Roads leading to Central Masjid (7, 7)
  var ROADS = [
    { id: 0, name: "west",  gate: { gx: 0.4,  gy: 7.5 }, target: { gx: 7.5, gy: 7.5 }, dx: 1,  dy: 0  },
    { id: 1, name: "south", gate: { gx: 7.5,  gy: 15.6 }, target: { gx: 7.5, gy: 7.5 }, dx: 0,  dy: -1 },
    { id: 2, name: "east",  gate: { gx: 15.6, gy: 7.5 }, target: { gx: 7.5, gy: 7.5 }, dx: -1, dy: 0  }
  ];

  // Peaceful 2x2 Emerald Oasis Pond nestled inside the village (clear of roads & buildings)
  function isPondTile(gx, gy) {
    return (gx === 9 || gx === 10) && (gy === 3 || gy === 4);
  }

  function isRoadTile(gx, gy) {
    if (gx === 7 && gy === 7) return false; // Central Masjid tile
    if (gy === 7 && gx >= 0 && gx <= 6) return true;   // West road
    if (gx === 7 && gy >= 8 && gy <= 15) return true;  // South road
    if (gy === 7 && gx >= 8 && gx <= 15) return true;  // East road
    return false;
  }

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
      cancel: "취소", close: "닫기", build: "건설", upgrade: "강화", move: "이동", sell: "판매", maxLv: "최고 Lv",
      needGold: "골드가 부족해요! 코인 수확·방어전·퀴즈로 모아 보세요.",
      needMosque: "중앙 모스크 레벨을 먼저 올려 주세요.",
      maxCount: "이 건물은 최대 개수에 도달했어요.",
      roadBlocked: "진격로는 병사들이 이동하는 길이라 비워 둬야 해요!",
      gapRule: "건물 사이는 최소 1칸 길을 비워 두세요!",
      hire: "고용하기", hired: "배치 가능", lvUp: "강화",
      hp: "체력", atk: "공격", rng: "사거리", prod: "수입", beauty: "번영도",
      startBattle: "방어전 시작!", selectStage: "캠페인 스테이지 (1~20)",
      bossTag: "보스전", reward: "보상", firstBonus: "첫 클리어 보너스",
      wave: "웨이브", enemiesLeft: "남은 적군", masjidHp: "중앙 모스크",
      retreat: "마을로", speed: "배속",
      winTitle: "승리했어요!", winSub: "마을과 수호병들이 오아시스 성채를 훌륭하게 지켜냈어요.",
      restTitle: "잠깐 쉬어 가요", restSub: "병사와 성벽을 조금 더 강화해서 다시 도전해요! 노력 보상 골드를 드렸어요.",
      nextStage: "다음 스테이지", backVillage: "마을 꾸미기", goUpgrade: "병사 강화",
      offlineTitle: "오아시스가 기다리고 있었어요!", offlineSub: "자리 비운 동안 마을이 모은 골드예요 (최대 8시간 누적)",
      claim: "수령하기", claimed: "완료",
      quizTitle: "학습 퀴즈 보너스", quizDesc: "첫걸음 레슨 퀴즈 1문제를 맞히면 확정 보너스 +80 골드를 받아요!",
      quizBtn: "퀴즈 풀고 +80 골드", quizOk: "정답이에요! +80 골드가 마을 금고에 들어왔어요.", quizMiss: "괜찮아요! 참여 보상으로 +20 골드를 드렸어요.",
      lessonBonusTitle: "첫걸음 학습 연동 보너스", lessonBonusDesc: "앱에서 완료한 레슨 수에 따라 확정 골드를 받을 수 있어요.",
      dailyTitle: "오늘의 미션", milestoneTitle: "번영도 달성 보상",
      elixirHint: "카드를 고른 뒤 진격로나 성채 근처를 탭해 소환! (카드 2번 탭 = 자동 배치)",
      skillShield: "방풍막", skillHeal: "치유파",
      deployOk: "소환!", tapTileDeploy: "붉은 화살표 진격로 앞에 탭해 소환! (카드 2번 탭 = 자동 배치)",
      harvestAll: "모두 수확",
      harvested: "골드 수확!",
      quickBuildTitle: "여기에 바로 짓기",
      bossAlert: "⚠️ 보스 출현: 철갑 전투 코끼리!",
      guide1: "🪙 바자르 위 코인을 눌러 수확해 보세요!",
      guide2: "🏗️ 빈 땅을 눌러 감시 망루를 하나 지어 보세요!",
      guide3: "⚔️ 이제 방어전을 눌러 스테이지 1을 막아 보세요!",
      eras: ["⛺ 1시대 · 유목민 캠프", "🌴 2시대 · 오아시스 마을", "🛡️ 3시대 · 사막 성채", "✨ 4시대 · 황금 오아시스"],
      eraAdvance: "✨ 시대 진화! {era}에 도달했어요!",
      b: {
        mosque: { n: "중앙 모스크", d: "마을의 심장. 업그레이드할수록 외관이 웅장해지고 체력과 수입이 크게 늘어나요." },
        tent: { n: "베두인 천막", d: "아라비아 줄무늬 천막과 카펫, 찻주전자가 어우러진 따뜻한 사막 휴식처예요." },
        house: { n: "주민의 집", d: "주민이 늘어나고 꾸준히 골드를 생산해요. 밤엔 창문에 따뜻한 불이 켜져요." },
        farm: { n: "대추야자 농장", d: "오아시스 물길로 대추야자를 키워 안정적인 골드를 벌어들여요." },
        bazaar: { n: "바자르 상점", d: "활기찬 시장으로 높은 골드 수익과 번영도를 함께 올려줘요." },
        path: { n: "모자이크 돌길", d: "주민들이 걷는 아름다운 길. 레벨이 오르면 터키옥 타일로 변해요." },
        fountain: { n: "오아시스 분수대", d: "시원한 물줄기가 솟는 중앙 분수. 마을 번영도와 사기를 크게 높여줘요." },
        palm: { n: "대추야자 가로수", d: "바람에 흔들리는 야자수로 사막 마을에 푸른 생기를 더해요." },
        garden: { n: "꽃 정원", d: "화려한 사막 꽃과 황금 등불이 어우러진 아름다운 정원이에요." },
        lantern: { n: "황금 등불 기둥", d: "노을과 별밤에 따뜻한 황금빛으로 마을을 밝혀줘요." },
        gate: { n: "아치형 정문", d: "마을 입구를 빛내는 웅장한 사암 아치문이에요." },
        wall: { n: "사암 성벽", d: "전투 시 공성 군단의 진격을 앞에서 막아내는 든든한 방어벽이에요." },
        tower: { n: "감시 망루", d: "가까이 오는 적군에 빛의 화살을 자동 발사해요. 밤엔 황금 봉화가 타올라요." },
        barracks: { n: "수호병 병영", d: "병사들의 공격력과 체력을 높여주는 훈련소예요." },
        spring: { n: "치유의 샘", d: "전투 중 주변 아군 병사의 체력을 꾸준히 회복시켜 줘요." }
      },
      u: {
        shield: { n: "방패 수호병", s: "방패", r: "전열 탱커", d: "높은 체력과 황동 방패로 최전선에서 진격을 막아내요." },
        archer: { n: "오아시스 궁수", s: "궁수", r: "원거리 딜러", d: "성벽 뒤에서 빠른 빛의 화살을 연사해요." },
        healer: { n: "등불 치유사", s: "치유", r: "아군 회복", d: "따뜻한 등불 빛으로 주변 병사들의 체력을 회복시켜요." },
        tide: { n: "물길 수호자", s: "물길", r: "광역 공격", d: "시원한 물결 파동으로 몰려오는 군단을 한 번에 쓸어내요." }
      },
      e: {
        storm: "흑철 창병", locust: "사막 약탈 기병", ember: "공성 파성추", boss: "철갑 전투 코끼리"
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
      tabBuild: "Build", tabSoldiers: "Soldiers", tabMissions: "Missions", tabBattle: "Defend",
      catVillage: "Village", catDecor: "Decor", catDefense: "Defense",
      placeHint: "Tap an open oasis tile to build (✕ to cancel)",
      moveHint: "Tap an open tile to move here",
      cancel: "Cancel", close: "Close", build: "Build", upgrade: "Upgrade", move: "Move", sell: "Sell", maxLv: "Max Lv",
      needGold: "Not enough gold! Harvest coins, win stages, or answer a quiz.",
      needMosque: "Upgrade your Central Masjid first.",
      maxCount: "Maximum count reached for this building.",
      roadBlocked: "Keep the main desert roads open for marching lanes!",
      gapRule: "Leave at least 1 open path tile between buildings!",
      hire: "Recruit", hired: "Ready", lvUp: "Level Up",
      hp: "HP", atk: "ATK", rng: "Range", prod: "Income", beauty: "Beauty",
      startBattle: "Start Defense!", selectStage: "Campaign Stages (1–20)",
      bossTag: "BOSS", reward: "Reward", firstBonus: "First-Clear Bonus",
      wave: "Wave", enemiesLeft: "Raiders Left", masjidHp: "Central Masjid",
      retreat: "Village", speed: "Speed",
      winTitle: "Victory!", winSub: "Your citadel and guardians defended the oasis!",
      restTitle: "Take a Short Rest", restSub: "Upgrade your soldiers and walls, then try again! You earned effort gold.",
      nextStage: "Next Stage", backVillage: "Decorate Village", goUpgrade: "Upgrade Soldiers",
      offlineTitle: "Your Oasis Missed You!", offlineSub: "Gold collected while you were away (up to 8h cap)",
      claim: "Claim", claimed: "Done",
      quizTitle: "Learning Quiz Bonus", quizDesc: "Answer 1 First Steps lesson quiz correctly for +80 fixed Gold!",
      quizBtn: "Quiz for +80 Gold", quizOk: "Correct! +80 Gold added to your treasury.", quizMiss: "Good try! +20 participation Gold added.",
      lessonBonusTitle: "First Steps Lesson Link", lessonBonusDesc: "Claim fixed Gold for lessons you completed in the app.",
      dailyTitle: "Daily Missions", milestoneTitle: "Prosperity Milestones",
      elixirHint: "Pick a card, then tap along the red roads to deploy! (Double-tap = auto)",
      skillShield: "Barrier", skillHeal: "Heal Wave",
      deployOk: "Deployed!", tapTileDeploy: "Tap along the red road lanes to deploy! (Double-tap = auto)",
      harvestAll: "Harvest All",
      harvested: "Gold harvested!",
      quickBuildTitle: "Quick Build Here",
      bossAlert: "⚠️ BOSS INCOMING: Armored War Elephant!",
      guide1: "🪙 Tap the coin bubble above your Bazaar to harvest!",
      guide2: "🏗️ Tap an empty tile to build a Watchtower!",
      guide3: "⚔️ Now tap Defend to protect Stage 1!",
      eras: ["⛺ Era 1 · Nomad Camp", "🌴 Era 2 · Oasis Village", "🛡️ Era 3 · Desert Citadel", "✨ Era 4 · Golden Oasis"],
      eraAdvance: "✨ Era Advance! You reached {era}!",
      b: {
        mosque: { n: "Central Masjid", d: "Heart of your citadel. Upgrades unlock grander domes, twin minarets & higher income." },
        tent: { n: "Bedouin Tent", d: "Iconic striped Arabian desert tent with woven rugs and brass teapot generating steady gold." },
        house: { n: "Villager Home", d: "Grows your village population and generates steady gold. Glows warmly at night." },
        farm: { n: "Date Palm Farm", d: "Irrigated oasis palms producing reliable gold over time." },
        bazaar: { n: "Bazaar Stall", d: "Lively market generating high gold and prosperity." },
        path: { n: "Mosaic Path", d: "Stone walkways that upgrade into turquoise-gold geometric tiles." },
        fountain: { n: "Oasis Fountain", d: "Shimmering water arcs inside the oasis that boost prosperity and morale." },
        palm: { n: "Palm Tree", d: "Swaying desert palms adding lush oasis beauty." },
        garden: { n: "Flower Garden", d: "Blooming courtyard garden with golden street lantern." },
        lantern: { n: "Golden Lantern", d: "Casts warm golden light halos across your village at dusk and night." },
        gate: { n: "Archway Gate", d: "Grand sandstone horseshoe arch framing your village." },
        wall: { n: "Sandstone Wall", d: "Blocks and slows siege raiders along the approaches." },
        tower: { n: "Watchtower", d: "Auto-fires luminous bolts at nearby siege raiders. Golden beacon glows at night." },
        barracks: { n: "Guardian Barracks", d: "Strengthens all your deployed soldiers' HP and attack power." },
        spring: { n: "Healing Spring", d: "Continuously heals nearby defending soldiers during battle." }
      },
      u: {
        shield: { n: "Shield Guard", s: "Shield", r: "Frontline Tank", d: "High-HP defender with a brass shield holding the line." },
        archer: { n: "Oasis Archer", s: "Archer", r: "Ranged Striker", d: "Fires rapid glowing arrows from safety." },
        healer: { n: "Lantern Healer", s: "Healer", r: "Support Healer", d: "Restores HP to nearby allies with golden light pulses." },
        tide: { n: "Tide Keeper", s: "Tide", r: "Splash Mage", d: "Unleashes splashing water waves that push back siege legions." }
      },
      e: { storm: "Iron Spearman", locust: "Desert Raider Cavalry", ember: "Iron Battering Ram", boss: "Armored War Elephant" },
      m: { upgrade1: "Upgrade any building once", build1: "Place 1 new building or decor", win1: "Win 1 defense stage", quiz1: "Complete 1 learning quiz" }
    }
  };

  I18N.id = Object.assign({}, I18N.en, {
    gapRule: "Sisakan minimal 1 petak jalan di antara bangunan!",
    title: "Desa Benteng Oasis", exit: "Kembali", gold: "Emas", prosperity: "Kemakmuran", stage: "Tahap",
    day: "Siang", dusk: "Senja", night: "Malam",
    tabBuild: "Bangun", tabSoldiers: "Pasukan", tabMissions: "Misi", tabBattle: "Bertahan",
    startBattle: "Mulai Bertahan!", winTitle: "Menang!", restTitle: "Istirahat Sejenak",
    nextStage: "Tahap Berikutnya", backVillage: "Hias Desa", claim: "Ambil", quizBtn: "Kuis +80 Emas",
    harvestAll: "Panen Semua", quickBuildTitle: "Bangun Cepat di Sini",
    bossAlert: "⚠️ BOS MUNCUL: Gajah Perang Baja!",
    e: { storm: "Tombak Besi", locust: "Kavaleri Gurun", ember: "Pelantak Besi", boss: "Gajah Perang Baja" },
    guide1: "🪙 Ketuk koin di atas Bazar untuk panen!",
    guide2: "🏗️ Ketuk tanah kosong untuk bangun Menara!",
    guide3: "⚔️ Ketuk Bertahan untuk lindungi Tahap 1!",
    eras: ["⛺ Era 1 · Kamp Nomaden", "🌴 Era 2 · Desa Oasis", "🛡️ Era 3 · Benteng Gurun", "✨ Era 4 · Oasis Emas"],
    eraAdvance: "✨ Era Baru! Mencapai {era}!"
  });
  I18N.bn = Object.assign({}, I18N.en, {
    gapRule: "ভবনগুলোর মাঝে অন্তত ১টি খালি পথ রাখুন!",
    title: "মরূদ্যান দুর্গ গ্রাম", exit: "ফিরুন", gold: "স্বর্ণ", prosperity: "সমৃদ্ধি", stage: "ধাপ",
    day: "দিন", dusk: "গোধূলি", night: "রাত",
    tabBuild: "নির্মাণ", tabSoldiers: "সৈন্য", tabMissions: "মিশন", tabBattle: "প্রতিরক্ষা",
    startBattle: "প্রতিরক্ষা শুরু!", winTitle: "বিজয়!", restTitle: "একটু বিশ্রাম নিন",
    nextStage: "পরবর্তী ধাপ", backVillage: "গ্রাম সাজান", claim: "সংগ্রহ", quizBtn: "কুইজ +৮০ স্বর্ণ",
    harvestAll: "সব সংগ্রহ", quickBuildTitle: "এখানে নির্মাণ করুন",
    bossAlert: "⚠️ বস আসছে: লৌহবর্ম যুদ্ধহাতি!",
    e: { storm: "লৌহ বর্শাধারী", locust: "মরু অশ্বারোহী", ember: "অবরোধ যন্ত্র", boss: "লৌহবর্ম যুদ্ধহাতি" },
    guide1: "🪙 বাজারের উপরের কয়েনে ট্যাপ করে সংগ্রহ করুন!",
    guide2: "🏗️ খালি জমিতে ট্যাপ করে প্রহরী মিনার বানান!",
    guide3: "⚔️ এবার প্রতিরক্ষায় ট্যাপ করে ধাপ ১ রক্ষা করুন!",
    eras: ["⛺ যুগ ১ · যাযাবর শিবির", "🌴 যুগ ২ · মরূদ্যান গ্রাম", "🛡️ যুগ ৩ · মরু দুর্গ", "✨ যুগ ৪ · সোনালি মরূদ্যান"],
    eraAdvance: "✨ যুগ উন্নীত! {era}-এ পৌঁছেছেন!"
  });
  I18N.ur = Object.assign({}, I18N.en, {
    gapRule: "عمارتوں کے درمیان کم از کم ایک راستہ خالی رکھیں!",
    title: "نخلستان قلعہ بستی", exit: "واپس", gold: "سونا", prosperity: "خوشحالی", stage: "مرحلہ",
    day: "دن", dusk: "شام", night: "رات",
    tabBuild: "تعمیر", tabSoldiers: "سپاہی", tabMissions: "مشن", tabBattle: "دفاع",
    startBattle: "دفاع شروع کریں!", winTitle: "کامیابی!", restTitle: "تھوڑا آرام کریں",
    nextStage: "اگلا مرحلہ", backVillage: "بستی سجائیں", claim: "وصول کریں", quizBtn: "کوئز +80 سونا",
    harvestAll: "سب جمع کریں", quickBuildTitle: "یہاں فوری تعمیر کریں",
    bossAlert: "⚠️ باس آ گیا: بکتر بند جنگی ہاتھی!",
    e: { storm: "آہنی نیزہ باز", locust: "صحرائی گھڑسوار", ember: "قلعہ شکن", boss: "بکتر بند جنگی ہاتھی" },
    guide1: "🪙 بازار کے اوپر سکے پر ٹیپ کر کے جمع کریں!",
    guide2: "🏗️ خالی جگہ پر ٹیپ کر کے نگہبان مینار بنائیں!",
    guide3: "⚔️ اب دفاع پر ٹیپ کر کے مرحلہ 1 بچائیں!",
    eras: ["⛺ دور 1 · خانہ بدوش خیمہ", "🌴 دور 2 · نخلستان بستی", "🛡️ دور 3 · صحرائی قلعہ", "✨ دور 4 · سنہرا نخلستان"],
    eraAdvance: "✨ نیا دور! آپ {era} تک پہنچ گئے!"
  });
  I18N.ar = Object.assign({}, I18N.en, {
    gapRule: "اترك مساحة ممر واحدة على الأقل بين المباني!",
    title: "قرية قلعة الواحة", exit: "عودة", gold: "ذهب", prosperity: "الازدهار", stage: "المرحلة",
    day: "نهار", dusk: "غسق", night: "ليل",
    tabBuild: "البناء", tabSoldiers: "الحماة", tabMissions: "المهام", tabBattle: "الدفاع",
    startBattle: "ابدأ الدفاع!", winTitle: "انتصار!", restTitle: "استراحة قصيرة",
    nextStage: "المرحلة التالية", backVillage: "تزيين القرية", claim: "استلام", quizBtn: "اختبار +٨٠ ذهب",
    harvestAll: "جمع الكل", quickBuildTitle: "بناء سريع هنا",
    bossAlert: "⚠️ زعيم قادم: فيل الحرب المدرّع!",
    e: { storm: "رمّاح الحديد", locust: "فارس الصحراء", ember: "مدقّ الحصار", boss: "فيل الحرب المدرّع" },
    guide1: "🪙 اضغط على العملة فوق السوق للجمع!",
    guide2: "🏗️ اضغط على أرض فارغة لبناء برج مراقبة!",
    guide3: "⚔️ اضغط على الدفاع لحماية المرحلة 1!",
    eras: ["⛺ العصر 1 · مخيم البادية", "🌴 العصر 2 · قرية الواحة", "🛡️ العصر 3 · قلعة الصحراء", "✨ العصر 4 · الواحة الذهبية"],
    eraAdvance: "✨ ارتقاء العصر! وصلت إلى {era}!"
  });

  // Building definitions: 100% fixed costs, Lv1->Lv4, sprite thumbnails + harvest config
  var BUILDINGS = {
    mosque:   { id: "mosque",   cat: "village", max: 1,  maxLv: 4, cost: [0, 140, 320, 620],  hp: [520, 800, 1180, 1750], prod: [20, 36, 62, 100], beauty: [25, 60, 110, 190], core: true, harvest: [20, 35, 55, 85], harvestSec: 18, sprite: "sprites/masjid_lv1.webp", sprite4: "sprites/masjid_lv4.webp", icon: "🕌" },
    tent:     { id: "tent",     cat: "village", max: 6,  maxLv: 4, cost: [55, 85, 145, 240],  hp: [115, 175, 250, 340],   prod: [18, 30, 48, 76],  beauty: [16, 32, 54, 86],   harvest: [18, 30, 48, 74], harvestSec: 14, sprite: "sprites/tent.webp", icon: "⛺" },
    house:    { id: "house",    cat: "village", max: 8,  maxLv: 4, cost: [60, 90, 160, 280],  hp: [130, 190, 270, 380],   prod: [16, 28, 46, 72],  beauty: [10, 22, 38, 60],   harvest: [15, 25, 40, 60], harvestSec: 15, sprite: "sprites/house.webp", icon: "🏠" },
    farm:     { id: "farm",     cat: "village", max: 6,  maxLv: 4, cost: [70, 110, 190, 310], hp: [110, 160, 220, 300],   prod: [24, 42, 68, 105], beauty: [12, 24, 40, 62],   harvest: [22, 36, 56, 82], harvestSec: 14, sprite: "sprites/farm.webp", icon: "🌴" },
    bazaar:   { id: "bazaar",   cat: "village", max: 4,  maxLv: 4, cost: [110, 170, 280, 440],hp: [140, 200, 280, 400],   prod: [36, 62, 98, 148], beauty: [18, 36, 60, 92],   harvest: [25, 42, 68, 105], harvestSec: 12, sprite: "sprites/bazaar.webp", icon: "🎪" },

    path:     { id: "path",     cat: "decor",   max: 40, maxLv: 4, cost: [12, 22, 40, 65],    hp: [0, 0, 0, 0],           prod: [0, 0, 0, 0],      beauty: [4, 9, 16, 25],     walkable: true, icon: "💠" },
    fountain: { id: "fountain", cat: "decor",   max: 4,  maxLv: 4, cost: [85, 130, 220, 340], hp: [150, 210, 290, 400],   prod: [8, 15, 25, 40],   beauty: [28, 55, 92, 145],  sprite: "sprites/fountain.webp", icon: "⛲" },
    palm:     { id: "palm",     cat: "decor",   max: 18, maxLv: 4, cost: [25, 45, 75, 120],   hp: [0, 0, 0, 0],           prod: [2, 4, 8, 14],     beauty: [9, 18, 30, 46],    walkable: true, icon: "🌿" },
    garden:   { id: "garden",   cat: "decor",   max: 12, maxLv: 4, cost: [40, 70, 120, 190],  hp: [0, 0, 0, 0],           prod: [4, 8, 15, 24],    beauty: [16, 32, 54, 82],   walkable: true, light: true, sprite: "sprites/garden.webp", icon: "🌺" },
    lantern:  { id: "lantern",  cat: "decor",   max: 16, maxLv: 4, cost: [35, 60, 100, 160],  hp: [80, 120, 170, 230],    prod: [0, 0, 0, 0],      beauty: [14, 28, 46, 72],   light: true, icon: "🏮" },
    gate:     { id: "gate",     cat: "decor",   max: 6,  maxLv: 4, cost: [95, 150, 240, 380], hp: [260, 420, 620, 880],   prod: [0, 0, 0, 0],      beauty: [26, 52, 86, 130],  icon: "🏛" },

    wall:     { id: "wall",     cat: "defense", max: 24, maxLv: 4, cost: [45, 80, 145, 240],  hp: [340, 560, 880, 1320],  prod: [0, 0, 0, 0],      beauty: [6, 14, 24, 38],    wall: true, sprite: "sprites/wall.webp", icon: "🧱" },
    tower:    { id: "tower",    cat: "defense", max: 8,  maxLv: 4, cost: [100, 165, 270, 420],hp: [240, 360, 520, 750],   prod: [0, 0, 0, 0],      beauty: [14, 28, 48, 76],   atk: [28, 44, 64, 92], rng: [3.6, 4.1, 4.6, 5.2], rate: 0.98, light: true, sprite: "sprites/tower.webp", icon: "🗼" },
    barracks: { id: "barracks", cat: "defense", max: 3,  maxLv: 4, cost: [120, 200, 340, 520],hp: [260, 380, 540, 760],   prod: [0, 0, 0, 0],      beauty: [18, 34, 56, 88],   buff: [0.08, 0.16, 0.26, 0.38], sprite: "sprites/barracks.webp", icon: "⚔️" },
    spring:   { id: "spring",   cat: "defense", max: 4,  maxLv: 4, cost: [110, 180, 290, 450],hp: [200, 300, 430, 600],   prod: [0, 0, 0, 0],      beauty: [22, 44, 72, 110],  heal: [16, 26, 40, 60], rng: [3.2, 3.6, 4.0, 4.5], icon: "💧" }
  };
  var BUILD_ORDER = ["tent","tower","wall","bazaar","farm","house","fountain","garden","barracks","spring","lantern","path","palm","gate","mosque"];
  var QUICK_BUILD_ORDER = ["tent","tower","wall","bazaar","farm","house","fountain","garden","barracks","spring","lantern","path"];

  // 4 Faceless Defender Units (Lv1 -> Lv10, fixed gold hire & upgrade)
  var SOLDIERS = {
    shield: { id: "shield", sprite: "sprites/unit_shield.webp", cost: 2, hireGold: 0,   upBase: 55,  hp: 235, hpG: 38, atk: 24, atkG: 5.0, rng: 0.85, spd: 1.85, rate: 0.88, color: "#1d8a68", accent: "#f5c84c", icon: "🛡" },
    archer: { id: "archer", sprite: "sprites/unit_archer.webp", cost: 3, hireGold: 75,  upBase: 65,  hp: 125, hpG: 20, atk: 34, atkG: 6.8, rng: 3.45, spd: 1.95, rate: 0.78, color: "#217aa8", accent: "#7ef5e2", icon: "🏹" },
    healer: { id: "healer", sprite: "sprites/unit_healer.webp", cost: 3, hireGold: 130, upBase: 75,  hp: 150, hpG: 23, atk: 28, atkG: 6.0, rng: 2.85, spd: 1.75, rate: 1.08, color: "#d49a2a", accent: "#fff1a8", healer: true, icon: "🏮" },
    tide:   { id: "tide",   sprite: "sprites/unit_tide.webp",   cost: 4, hireGold: 210, upBase: 90,  hp: 160, hpG: 25, atk: 44, atkG: 8.2, rng: 3.15, spd: 1.70, rate: 1.15, color: "#1b5ea8", accent: "#6bf0ff", splash: 1.45, icon: "🌊" }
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

  // 20-Stage Persistent Campaign (Boss Armored War Elephant at 5, 10, 15, 20)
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
      rewardGold: 70 + s * 22 + (isBoss ? 95 : 0),
      firstBonus: 60 + s * 18 + (isBoss ? 120 : 0),
      lanes: s === 1 ? [1] : s === 2 ? [0, 1] : [0, 1, 2],
      types: s === 1 ? ["storm"] : s === 2 ? ["storm", "locust"] : ["storm", "locust", "ember"]
    });
  }

  var MILESTONES = [
    { id: "p150",  req: 150,  gold: 120 },
    { id: "p350",  req: 350,  gold: 220 },
    { id: "p650",  req: 650,  gold: 380 },
    { id: "p1000", req: 1000, gold: 600 },
    { id: "p1600", req: 1600, gold: 950 }
  ];

  // Minimalist, serene Era-1 Arabian Desert Nomad Camp centered at (7, 7)
  // Keeps 2x2 emerald oasis pond at (9..10, 3..4) and 3 wide open desert roads completely clear!
  // Minimalist Era-1 Arabian Desert Nomad Camp (gridVersion 18):
  // every starter structure keeps at least 1 open alley tile from its neighbours,
  // the 3 open desert roads and the 2x2 emerald oasis pond stay clear.
  function starterBuildings() {
    return [
      { uid: 1, type: "mosque", gx: 7,  gy: 7,  lv: 1 },
      { uid: 2, type: "bazaar", gx: 9,  gy: 5,  lv: 1 },
      { uid: 3, type: "tent",   gx: 5,  gy: 5,  lv: 1 },
      { uid: 4, type: "tent",   gx: 11, gy: 5,  lv: 1 },
      { uid: 5, type: "tower",  gx: 5,  gy: 9,  lv: 1 },
      { uid: 6, type: "wall",   gx: 5,  gy: 11, lv: 1 },
      { uid: 7, type: "wall",   gx: 9,  gy: 11, lv: 1 }
    ];
  }

  window.OV_DATA = {
    GRID: GRID,
    ROADS: ROADS,
    isRoadTile: isRoadTile,
    isPondTile: isPondTile,
    I18N: I18N,
    BUILDINGS: BUILDINGS,
    BUILD_ORDER: BUILD_ORDER,
    QUICK_BUILD_ORDER: QUICK_BUILD_ORDER,
    SOLDIERS: SOLDIERS,
    SOLDIER_ORDER: SOLDIER_ORDER,
    soldierStats: soldierStats,
    STAGES: STAGES,
    MILESTONES: MILESTONES,
    starterBuildings: starterBuildings
  };
})();

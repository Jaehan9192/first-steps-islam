/* First Steps (working title) — phase-1 MVP prototype. Vanilla JS, no build step. */
(function () {
  "use strict";
  var CFG = window.APP_CONFIG, DAYS = window.CONTENT.days;
  if (window.BOOK_LESSONS && window.BOOK_LESSONS.days) window.BOOK_LESSONS.days.forEach(function (d) { DAYS.push(d); });
  /* v5: lighter lesson text from data/content_v5.js (original content.js untouched) */
  (function () {
    var V = window.CONTENT_V5; if (!V) return;
    DAYS.forEach(function (d) {
      var dv = V.days && V.days[d.id]; if (dv) { if (dv.goal) d.goal = dv.goal; if (dv.title) d.title = dv.title; }
      d.cards.forEach(function (c, i) {
        var cv = V.cards && V.cards[d.id + "." + i]; if (!cv) return;
        ["h", "p", "list", "note"].forEach(function (k) { if (cv[k]) c[k] = cv[k]; });
      });
    });
  })();
  /* i18n (2026-12-16): bn / id / ur / ar from data/i18n.js, keyed by data path */
  var XL = ["bn", "id", "ur", "ar"], ALL_LANGS = ["ko", "en"].concat(XL), RTL_LANGS = { ur: 1, ar: 1 };
  (function () {
    var I = window.I18N; if (!I) return;
    var roots = { APP_CONFIG: CFG, CONTENT: window.CONTENT, EXTRAS: window.EXTRAS, CONTENT_V5: window.CONTENT_V5, BOOK_LESSONS: window.BOOK_LESSONS };
    XL.forEach(function (lg) {
      var c = I[lg] && I[lg].c; if (!c) return;
      Object.keys(c).forEach(function (path) {
        var o = roots, parts;
        var m5 = /^CONTENT_V5\.(cards|days)\.(\d+\.\d+)\.(.+)$/.exec(path);
        if (m5) parts = ["CONTENT_V5", m5[1], m5[2]].concat(m5[3].replace(/\[(\d+)\]/g, ".$1").split("."));
        else parts = path.replace(/\[(\d+)\]/g, ".$1").split(".");
        for (var i = 0; i < parts.length - 1 && o; i++) o = o[parts[i]];
        if (!o) return;
        var leaf = o[parts[parts.length - 1]];
        if (leaf && typeof leaf === "object" && !Array.isArray(leaf) && ("ko" in leaf || "en" in leaf)) leaf[lg] = c[path];
      });
    });
  })();
  var TOTAL = DAYS.length, WEEK1 = 7;
  var $view = document.getElementById("view"), $tabs = document.getElementById("tabs");

  /* ------------------------------------------------------------ icons */

  var P = {
    star: '<path d="M12 3.5l2.5 5.4 5.9.7-4.4 4 1.2 5.8L12 16.5l-5.2 2.9 1.2-5.8-4.4-4 5.9-.7z"/>',
    pillars: '<path d="M4 20h16M5.5 9.5h13M6 9.5V7l6-3.5L18 7v2.5M7.5 9.5V20M12 9.5V20M16.5 9.5V20"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
    chat: '<path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9.5L5 19.5V6a1 1 0 0 1 1-1z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
    book: '<path d="M12 6.5C10.3 5.2 7.6 4.7 4.5 5v12.5c3.1-.3 5.8.2 7.5 1.5 1.7-1.3 4.4-1.8 7.5-1.5V5c-3.1-.3-5.8.2-7.5 1.5z"/><path d="M12 6.5V19"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    drop: '<path d="M12 3.5s5.8 6.3 5.8 10.6a5.8 5.8 0 0 1-11.6 0C6.2 9.8 12 3.5 12 3.5z"/><path d="M9.3 14.6a2.8 2.8 0 0 0 2 2.6"/>',
    shield: '<path d="M12 3.5l7 2.6v5.4c0 4.3-2.9 7.3-7 9-4.1-1.7-7-4.7-7-9V6.1z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    steps: '<path d="M3.5 20h5v-4h5v-4h5V8h2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
    sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
    mat: '<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 20.5v-8.5a3 3 0 0 1 6 0v8.5"/>',
    quran: '<path d="M5.5 4.5H16a2.5 2.5 0 0 1 2.5 2.5v13H8a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M5.5 17.5A2.5 2.5 0 0 1 8 15h10.5"/><path d="M9.5 8.5h5.5"/>',
    one: '<path d="M9.5 8.5L12 5.5v13M8.5 18.5h7"/>',
    list: '<path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20"/><path d="M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
    flag: '<path d="M5.5 20.5V4M5.5 4.5h11.5l-2.2 3.8 2.2 3.7H5.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    home: '<path d="M4 10.8L12 4l8 6.8V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    lib: '<path d="M4.5 4.5h3.5v15H4.5zM10 4.5h3.5v15H10z"/><path d="M16.3 6l2.9.8-3.3 13-2.9-.8z"/>',
    chart: '<path d="M5 20v-6M12 20V6M19 20v-9"/><path d="M3 20h18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    moon: '<path d="M20 14.3A8 8 0 1 1 9.7 4a6.3 6.3 0 0 0 10.3 10.3z"/>',
    sunrise: '<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 4v3M5.5 8.5l1.5 1.5M18.5 8.5L17 10M2.5 13.5h2M19.5 13.5h2"/>',
    sunset: '<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 8V4.5M10.5 6L12 7.5 13.5 6M4 14h1.5M18.5 14H20"/>',
    noon: '<circle cx="12" cy="11" r="3.6"/><path d="M12 3.5v2M4.5 11h2M17.5 11h2M6.7 5.7l1.4 1.4M17.3 5.7l-1.4 1.4M3 18.5h18"/>',
    afternoon: '<circle cx="12" cy="11" r="3.6"/><path d="M12 3.5v2M4.5 11h2M17.5 11h2M6.7 5.7l1.4 1.4M17.3 5.7l-1.4 1.4M3 18.5h18"/><path d="M9 21h9" opacity=".6"/>',
    night: '<path d="M18.5 14.8A7 7 0 1 1 9.2 5.5a5.6 5.6 0 0 0 9.3 9.3z"/><path d="M18 3.5v3M16.5 5h3"/>',
    play: '<path d="M8.5 5.8v12.4L18.5 12z"/>',
    ext: '<path d="M14 4.5h5.5V10M19.5 4.5l-8.5 8.5M17.5 14v4.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H10"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    trophy: '<path d="M7.5 4.5h9v4.8a4.5 4.5 0 0 1-9 0zM7.5 6.5H4.8a2.7 2.7 0 0 0 2.7 3.6M16.5 6.5h2.7a2.7 2.7 0 0 1-2.7 3.6M12 13.8v3.7M8.5 19.5h7"/>',
    seed: '<path d="M12 20v-7.5M12 12.5c0-3.8 2.9-5.8 6.8-5.8 0 3.8-2.9 5.8-6.8 5.8zM12 15.5c0-2.9-2-4.8-5.8-4.8 0 2.9 2 4.8 5.8 4.8z"/>',
    ques: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1 .9-1 1.7M12 16.8h.01"/>',
    redo: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4.5V9h-4.5M20 12a8 8 0 0 1-14 5.3L4 15M4 19.5V15h4.5"/>',
    monitor: '<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    chev: '<path d="M9.5 6l6 6-6 6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8l-1.8 4.6-4.6 1.8 1.8-4.6z"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    flag2: '<path d="M5 21V4"/><path d="M5 4.5h12l-2.5 4 2.5 4H5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>',
    spark: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'
  };
  function ic(name, cls) { return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.star) + "</svg>"; }


  /* Faceless, featureless side-view silhouettes of a robed figure (no facial features at all). */
  var FIGDEF = '<defs><linearGradient id="robeG" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#21806e"/><stop offset="1" stop-color="#0a4339"/></linearGradient></defs>';
  var FIGBASE = '<ellipse cx="60" cy="107" rx="48" ry="3" fill="currentColor" opacity=".10"/>';
  function P_(d, extra) { return '<path d="' + d + '" fill="url(#robeG)"' + (extra || "") + '/>'; }
  var FIG = {
    /* standing, arms resting in front */
    stand: FIGDEF + FIGBASE +
      P_("M52 8c10-2 17 5 17 14 0 5-1 8-3 10l3 4c-6 3-15 3-21 0l3-4c-2-3-2-7-1-12 1-6 0-11 2-12z") +
      P_("M46 34c-6 3-10 9-11 17l-4 53h44l-3-53c-1-8-5-14-11-17-3 3-6 4-8 4s-4-1-7-4z") +
      '<path d="M64 42c6 6 9 14 8 24" fill="none" stroke="#083830" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>',
    /* bowing (ruku): back straight and level, hands on knees */
    ruku: FIGDEF + FIGBASE +
      P_("M96 34c7-3 14 1 15 8 1 6-3 11-9 12-5 1-9-2-11-6z") +
      P_("M30 30c12-6 34-6 52 0 8 3 12 8 12 14l-4 6c-14 4-40 5-56 2-6-1-9-6-8-12 0-4 1-8 4-10z") +
      P_("M84 46c4 6 4 14 1 22l-3 8-6-2 3-10c1-6 1-12-1-16z") +
      P_("M40 50l-4 54h10l4-54z") + P_("M54 50l-1 54h10l1-54z") +
      P_("M30 103h18v3H28z") + P_("M47 103h18v3H45z"),
    /* prostrating (sujud): forehead to the ground, back raised */
    sujud: FIGDEF + FIGBASE +
      P_("M22 66c4-12 16-18 28-14 8 3 12 10 18 18l10 12c3 4 2 10-2 13l-6 5H30c-8 0-14-6-14-14 0-7 2-14 6-20z") +
      P_("M74 84c6-2 12 0 15 5l7 8c2 3 0 6-3 6H80c-4 0-7-3-7-7 0-5 0-9 1-12z") +
      P_("M26 92c-6 2-9 5-9 8h22v-8z") +
      '<path d="M12 105h96" stroke="currentColor" stroke-width="1.5" opacity=".25" stroke-linecap="round"/>',
    /* sitting on the heels */
    sit: FIGDEF + FIGBASE +
      P_("M44 10c9-2 16 5 16 13 0 5-1 8-3 10l3 4c-6 3-14 3-20 0l3-4c-2-3-2-7-1-12 1-6 0-10 2-11z") +
      P_("M40 35c-6 4-9 12-9 22l-2 28c-1 7 3 12 9 12h26c-4-5-6-10-6-17V56c0-9-3-17-8-21-3 2-5 3-5 3s-3-1-5-3z") +
      P_("M56 46c5 6 8 14 8 24l-1 14-6 0 1-14c0-8-2-16-6-22z") +
      P_("M22 94c-6 1-9 3-9 6s4 5 10 5h70c5 0 8-2 8-5s-3-5-8-5z")
  };

  /* ------------------------------------------------------------ i18n */
  var T = {
    ko: {
      today: "오늘", library: "보관함", record: "기록", settings: "설정",
      hello: "오늘도 한 걸음", start: "시작하기", resume: "이어서 하기", review: "복습하기", next: "다음", prev: "이전",
      startQuiz: "퀴즈 시작", startLesson: "레슨 시작", min: "약 5분", cards: "카드", quizN: "퀴즈 3문제",
      todayLesson: "오늘의 레슨", day: "일차", dayN: function (n) { return n + "일차"; },
      streak: "연속", days: "일", streakDays: function (n) { return n + "일 연속"; },
      weekProg: "이번 주 여정", videoTitle: "오늘 영상 복습", videoSub: "Daud의 영상으로 복습해요",
      example: "예시", videoNone: "오늘 영상 링크는 곧 올라와요. 먼저 오늘의 레슨부터 해 볼까요?",
      videoFail: "영상 목록을 불러오지 못했어요.", openVideo: "영상 보러 가기",
      doneToday: "오늘의 레슨 완료!", doneTodaySub: "내일 이어서 해도 좋고, 지금 더 하고 싶다면 다음 레슨도 열려 있어요.",
      nextLesson: "다음 레슨 미리 하기",       allDone: "모든 레슨 완주!", weekDone: "한 주 완주!", weekDoneSub: "첫 번째 주를 마쳤어요. 다음 레슨으로 계속 이어가요.", allDoneSub: "준비된 레슨을 모두 마쳤어요. 보관함에서 언제든 다시 볼 수 있어요.",
      welcomeBack: "다시 오신 걸 환영해요", welcomeBackSub: function (n) { return "쉬어 간 날은 괜찮아요. " + n + "일차부터 이어서 해요."; },
      persona1: "새로 무슬림이 되었어요", persona2: "궁금해서 왔어요", persona3: "다시 배우고 싶어요",
      greet1: "새로운 시작을 응원해요.", greet2: "궁금한 마음으로 오신 걸 환영해요.", greet3: "기초를 천천히 다시 다져 봐요.",
      obWelcome: "하루 5분이면 충분해요", obStart: "시작하기", obWho: "어떤 분이세요?", obWhoSub: "나중에 바꿀 수 있어요. 건너뛰어도 괜찮아요.",
      skip: "건너뛰기", obHow: "이렇게 진행돼요",
      how1: "하루 한 레슨", how1s: "짧은 카드 3~4장을 넘기며 읽어요.",
      how2: "퀴즈 3문제", how2s: "답을 고르면 바로 설명과 출처가 나와요. 틀려도 괜찮아요.",
      how3: "쉬어 가도 괜찮아요", how3s: "며칠 쉬었다 와도 마지막으로 끝낸 레슨 다음부터 이어져요.",
      disclaimer: "이 앱은 학습을 돕는 자료이고 파트와(종교 판결)가 아니에요. '감수 중' 표시가 있는 부분은 학자 확인을 받고 있어요.",
      obGo: "첫 레슨 시작", underReview: "감수 중 · under review", quizHead: "퀴즈", ofN: function (i, n) { return i + " / " + n; },
      correct: "정답이에요!", wrong: "아쉬워요, 다시 같이 봐요.", source: "출처", sourceNone: "출처 확인 중",
      lessonDone: "오늘도 한 걸음!", scoreOf: function (s, n) { return n + "문제 중 " + s + "문제 맞혔어요"; },
      toHome: "홈으로", retry: "퀴즈 다시 풀기", seeLesson: "레슨 다시 보기", nextDayBtn: "다음 레슨",
      streakNow: function (n) { return n + "일 연속으로 이어가는 중이에요"; }, streak0: "오늘부터 다시 시작해요",
      best: "최고 연속", lessonsDone: "끝낸 레슨", correctTotal: "맞힌 문제", recent: "최근 14일", rest: "쉬어 간 날", learned: "배운 날",
      restNote: "쉬어 간 날은 괜찮아요. 기록은 지워지지 않고 다음 레슨은 그대로 기다리고 있어요.",
      finished: "끝낸 레슨", notYet: "아직 안 배웠어요", surahCards: "수라 카드", surahCardsSub: "배운 수라를 다시 보고 읽어요",
      more: "더 해보기", quizApp: "이슬람 퀴즈 & 게임 (기존 앱)", quizAppSub: "퀴즈, 1:1 대결, 순례 점프 게임",
      language: "언어", textSize: "글자 크기", appearance: "화면 모드", thAuto: "자동", thLight: "밝게", thDark: "어둡게", sizeS: "작게", sizeM: "보통", sizeL: "크게",
      about: "앱 정보", reset: "진행 기록 지우기", resetAsk: "정말 지울까요?", resetBody: "끝낸 레슨, 퀴즈 기록, 연속 기록이 모두 사라져요. 되돌릴 수 없어요.",
      cancel: "취소", confirm: "지우기", replayIntro: "소개 다시 보기", version: "버전", working: "임시 이름이에요. 정식 이름은 아직 정해지지 않았어요.",
      bkJourney: "나의 여정", bkWeek1: "1주차 · 첫걸음", bkFurther: "더 읽어보기", bkCare: "학파에 따라 설명이 다를 수 있는 내용이에요. 베타 기간에 커뮤니티(구독자)의 검토를 부탁드려요.", bkOpenAny: "바로 열어 볼 수 있어요", bkBiblio: "참고 문헌", bkBiblioNote: "레슨 내용은 이 책을 바탕으로 앱의 짧은 문체로 다시 썼어요. 책의 사진과 그림은 사용하지 않았어요.", sourcesTitle: "출처와 감수", sourcesBody: "쿠란 영어 번역은 quran.com의 The Clear Quran(Dr. Mustafa Khattab), 하디스는 sunnah.com 번역을 쓰고, 아랍어 본문은 quran.com에서 가져온 그대로예요. 한국어 뜻풀이와 로마자 발음은 비공식이며 감수 중이에요.",
      gmReviewTag: "복습", gmReviewNote: "복습 문제예요 · 티켓은 새 문제에서 받아요", gmLessonBonus: "레슨을 끝까지 읽었어요! 플레이권 +{n}", gmNoTkTitle: "플레이권이 없어요", gmNoTkSuggest: "새 레슨을 끝까지 읽거나 새 퀴즈 문제를 풀면 플레이권을 받아요.", gmReadLesson: "레슨 보러 가기", gmQuizSub: "새 문제를 처음 맞히면 플레이권 {n}장. 복습 문제는 티켓이 없어요.", gmHow: "새 문제 정답 · 레슨 끝까지 읽기 → 플레이권 → 게임",
      qrTab: "꾸란", qrTitle: "꾸란 읽기", qrSub: "114개 수라 · 오프라인 15장 + 아야툴 쿠르시", qrSearch: "수라 번호, 이름, 뜻 검색...", qrAll: "전체 (114)", qrOffline: "추천·오프라인 (15+)", qrBookmarks: "북마크", qrContinue: "이어 읽기", qrKursi: "아야툴 쿠르시 (2:255)", qrKursiSub: "꾸란의 가장 위대한 구절 · 오프라인 지원", qrMecca: "메카", qrMedina: "메디나", qrVerses: "구절", qrOffBadge: "오프라인", qrPronKo: "한글 발음", qrFontSm: "작게", qrFontMd: "보통", qrFontLg: "크게", qrAudio: "암송 듣기 · 미샤리 알아파시", qrAudioPlay: "재생", qrAudioPause: "일시정지", qrBookmark: "북마크", qrBookmarked: "저장됨", qrNoBm: "아직 저장한 구절이 없어요. 읽으면서 별표를 누르면 여기에 모여요.", qrNoRes: "검색 결과가 없어요.", qrLoading: "수라를 불러오는 중...", qrOffFail: "이 수라는 인터넷 연결이 필요해요. 오프라인 탭의 15개 수라와 아야툴 쿠르시는 언제든 읽을 수 있어요.", qrRetry: "다시 시도",
      gmTitle: "미니게임", gmSub: "퀴즈를 맞히고 게임을 열어요", gmTickets: "플레이권", gmQuizBtn: "퀴즈 3문제 풀기", gmQuizSub: "정답 1개마다 플레이권 1장 (항상 같아요)", gmRule: "무작위 뽑기 없음 · 결제 없음 · 보상은 정답으로만", gmJump: "지크르 100걸음", gmJumpS: "용암 지옥에서 낙원까지 · 스킨 6종 · 33·33·34 콤보", gmDhikrDone: "{n}회 완주", gmWords: "오늘의 아랍어 짝맞추기", gmWordsS: "하루 1분 · 필수 이슬람 아랍어 20단어 짝맞추기 & 단어장", gmWordsDone: "{n}/20 단어", gmRitual: "우두·순나 순서 챌린지", gmRitualS: "우두 8단계 · 하루 5번 예배 · 라마단 이프타르 순서를 맞춰요", gmRitualDone: "{n}/3 모드 완료", gmDefend: "성지키기", gmDefendS: "별빛 밤하늘 요새에서 물줄기와 방풍막으로 지켜요", gmUnlock: "정답 {n}개를 모으면 열려요", gmCost1: "플레이권 1장", gmFree: "플레이권 없이 열려요", gmEarned: "모은 정답 {n}개", gmGot: "플레이권 +{n}", gmQuizDone: "퀴즈 끝!", gmAgain: "3문제 더 풀기", gmToHub: "미니게임으로", gmNeedTk: "플레이권이 없어요. 먼저 퀴즈를 풀어요.", gmNoQ: "아직 풀 수 있는 문제가 없어요.", gmHow: "퀴즈 정답 → 플레이권 → 게임",
      xtExplore: "더 알아보기", xtGuide: "첫 예배 가이드", xtGuideS: "한 단계씩 따라가요", xtTimes: "기도 시간 · 키블라", xtTimesS: "내 위치 기준, 대략",
      xtGloss: "용어 사전", xtGlossS: "초보자를 위한 쉬운 설명", xtFaq: "새 무슬림 FAQ", xtFaqS: "자주 묻는 질문",
      xtRemind: "오늘의 작은 알림", xtRemindDone: "오늘 레슨을 마쳤어요. 내일 또 한 걸음!", xtRemindTodo: "5분이면 오늘의 레슨을 끝낼 수 있어요.",
      xtSearch: "용어 검색", xtAll: "전체", xtBelief: "믿음", xtWorship: "예배·의식", xtQuran: "쿠란·하디스", xtLife: "생활",
      xtNoResult: "찾는 용어가 없어요.", xtApprox: "대략적인 계산값이에요. 지역 마스지드 시간표와 몇 분 차이가 날 수 있어요.",
      xtLoc: "위치", xtUseLoc: "내 위치 사용", xtMethod: "계산 방식", xtNext: "다음 기도", xtIn: "후", xtLocating: "위치를 찾는 중…", xtLocFail: "위치를 가져오지 못했어요. 도시를 골라 주세요.",
      xtFajr: "파즈르", xtSunrise: "일출", xtDhuhr: "주흐르", xtAsr: "아스르", xtMaghrib: "마그립", xtIsha: "이샤",
      xtQibla: "키블라 방향", xtQiblaS: "북쪽 기준 각도", xtCompassOn: "나침반 켜기", xtCompassOff: "나침반 끄기",
      xtCompassNote: "화살표만 보여 줘요. 나침반은 주변 자석·금속 때문에 오차가 생길 수 있어요.", xtNoCompass: "이 기기에서는 나침반을 쓸 수 없어요. 북쪽을 기준으로 각도를 확인해 주세요.",
      xtGuideStart: "가이드 시작", xtGuideDone: "가이드 마치기", xtGuideLesson: "살라 레슨 보기",
      xtGuideNote: "동작 순서와 설명은 일반적으로 가르치는 흐름을 따른 것이고, 세부는 학파마다 달라요.", xtCityPick: "도시 선택",
      xtContinue: "이어서", xtJourney: "나의 여정", xtTerms: "개 용어",
      v5Beta: "Beta", v5BetaLine: "베타 버전이에요. 내용은 커뮤니티(구독자)가 함께 검토하고 있어요.",
      v5VideoTitle: "Daud의 설명", v5VideoSoon: "Daud의 영상 준비 중", v5VoiceSoon: "Daud의 음성 설명 준비 중",
      v5VideoSoonSub: "곧 여기에서 Daud의 짧은 설명을 들을 수 있어요.", v5Watch: "영상 보기", v5Listen: "음성 듣기",
      v5Feedback: "오류 신고 · 의견 보내기", v5FbSubject: "[베타 의견]", v5FbBody: "화면", v5FbHint: "아래에 발견한 오류나 의견을 적어 주세요.",
      v5FbCopied: "받을 주소가 아직 없어요. 의견 내용을 복사해 두었어요.", v5FbFormMissing: "의견 보내기 링크가 아직 준비되지 않았어요.",
      resetDone: "기록을 지웠어요.", prototype: "프로토타입", lessonDoneSmall: "완료", locked: "잠김", quizReview: "퀴즈 다시", open: "열기", verses: "구절",
      v8Left: "남음",
      v8Trust: "광고 없음 · 위치 정보는 기기 안에서만 계산돼요",
      v8TrustMore: "기도 시간은 앱 안에서 계산하고, 위치는 저장만 하며 서버로 보내지 않아요.",
      v8MethodAuto: "이 도시의 기본 계산법: {m} (직접 바꿀 수 있어요)",
      v8Tasbih: "타스비",
      v8TasbihS: "지크르 세는 카운터",
      v8Target: "목표 횟수",
      v8Today: "오늘",
      v8Life: "전체",
      v8Rounds: "완료 회차",
      v8Tap: "탭해서 세기",
      v8Vibe: "진동",
      v8On: "켜짐",
      v8Off: "꺼짐",
      v8ResetCycle: "이번 회차 초기화",
      v8CycleDone: "{n}번 완료! 잘하셨어요",
      v8JumpGo: "지크르 100걸음 도전하기",
      v8TasbihNote: "횟수는 이 기기에만 저장돼요. 음악은 없어요.",
      v8Ramadan: "라마단 2027",
      v8RamadanTitle: "라마단 2027",
      v8RamIn: "라마단까지 {n}일",
      v8RamDay: "라마단 {n}일째",
      v8EidToday: "이드 무바라크!",
      v8RamOver: "2027 라마단이 지났어요",
      v8RamStart: "라마단 시작 (예상)",
      v8Eid: "이드 알피트르 (예상)",
      v8MoonNote: "북미 피크 위원회(FCNA) 발표 기준이에요. 현지 초승달 관측에 따라 하루 정도 달라질 수 있어요.",
      v8Timetable: "수후르 · 이프타르 시간표",
      v8TableNote: "수후르는 파즈르 시작, 이프타르는 마그립 시간이에요. 단식한 날은 체크해 두세요.",
      v8Date: "날짜",
      v8Suhoor: "수후르",
      v8Iftar: "이프타르",
      v8Fasted: "단식",
      v8ChangeCity: "도시 · 계산법 바꾸기",
      v8Recite: "이때 하는 말",
      v8ListenQuran: "낭송 듣기 · 따라 읽기",
      v8Play: "재생",
      v8Pause: "일시정지",
      v8AudioBy: "미샤리 라시드 알아파시 낭송 · 버튼을 눌러야 재생돼요",
      v8AudioFail: "오디오를 재생할 수 없어요",
      v8NoAudio: "이 단계의 말은 확인된 낭송 음원이 아직 없어서, 아랍어와 발음으로 보여 드려요.",
      v8c_kr: "대한민국",
      v8c_th: "태국",
      v8c_id: "인도네시아",
      v8c_pk: "파키스탄",
      v8c_bd: "방글라데시",
      v8c_in: "인도",
      v8c_my: "말레이시아",
      v8c_co: "콜롬비아",
      v8c_tr: "튀르키예",
      v8c_ae: "아랍에미리트",
      v8c_sa: "사우디아라비아",
      v8c_gb: "영국",
      v8c_us: "미국",
      v8c_ru: "러시아",
      v8c_eg: "이집트"
    },
    en: {
      today: "Today", library: "Library", record: "Progress", settings: "Settings",
      hello: "One step today", start: "Start", resume: "Continue", review: "Review", next: "Next", prev: "Back",
      startQuiz: "Start quiz", startLesson: "Start lesson", min: "about 5 min", cards: "cards", quizN: "3-question quiz",
      todayLesson: "Today's lesson", day: "Day", dayN: function (n) { return "Day " + n; },
      streak: "Streak", days: "d", streakDays: function (n) { return n + (n === 1 ? " day" : " days") + " streak"; },
      weekProg: "This week's journey", videoTitle: "Review with today's video", videoSub: "Revisit it with Daud's video",
      example: "EXAMPLE", videoNone: "Today's video link is coming soon. How about today's lesson first?",
      videoFail: "Could not load the video list.", openVideo: "Watch the video",
      doneToday: "Today's lesson is done!", doneTodaySub: "Come back tomorrow, or open the next lesson now if you feel like more.",
      nextLesson: "Start the next lesson now",       allDone: "All lessons complete!", weekDone: "Week one complete!", weekDoneSub: "You finished the first week. Keep going with the next lesson.", allDoneSub: "You finished every lesson. You can revisit any of them in the Library.",
      welcomeBack: "Welcome back", welcomeBackSub: function (n) { return "Rest days are fine. Let's continue from Day " + n + "."; },
      persona1: "I recently became Muslim", persona2: "I'm curious about Islam", persona3: "I want to refresh the basics",
      greet1: "We're cheering for your new start.", greet2: "Welcome — curiosity is a great start.", greet3: "Let's slowly rebuild the basics.",
      obWelcome: "Five minutes a day is enough", obStart: "Get started", obWho: "Which fits you?", obWhoSub: "You can change this later. Feel free to skip.",
      skip: "Skip", obHow: "How it works",
      how1: "One lesson a day", how1s: "Swipe through 3–4 short cards.",
      how2: "A 3-question quiz", how2s: "Pick an answer and see the explanation and source right away. Mistakes are fine.",
      how3: "Rest days are okay", how3s: "Come back after a break and you continue right after your last finished lesson.",
      disclaimer: "This app is a learning aid, not a fatwa. Parts marked \"under review\" are being checked by a scholar.",
      obGo: "Start the first lesson", underReview: "감수 중 · under review", quizHead: "Quiz", ofN: function (i, n) { return i + " / " + n; },
      correct: "Correct!", wrong: "Not quite. Let's look together.", source: "Source", sourceNone: "Source being checked",
      lessonDone: "One more step done!", scoreOf: function (s, n) { return s + " of " + n + " correct"; },
      toHome: "Home", retry: "Retake quiz", seeLesson: "Read lesson again", nextDayBtn: "Next lesson",
      streakNow: function (n) { return "You're on a " + n + "-day streak"; }, streak0: "Let's start again today",
      best: "Best streak", lessonsDone: "Lessons done", correctTotal: "Correct answers", recent: "Last 14 days", rest: "Rest day", learned: "Learned",
      restNote: "Rest days are okay. Your record stays, and your next lesson is waiting.",
      finished: "Finished lessons", notYet: "Not learned yet", surahCards: "Surah cards", surahCardsSub: "Revisit and read the surahs you learned",
      more: "More to try", quizApp: "Islamic Quiz & Games (existing app)", quizAppSub: "Quiz, 1:1 battle, pilgrimage jump game",
      language: "Language", textSize: "Text size", appearance: "Appearance", thAuto: "Auto", thLight: "Light", thDark: "Dark", sizeS: "Small", sizeM: "Medium", sizeL: "Large",
      about: "About", reset: "Reset my progress", resetAsk: "Erase everything?", resetBody: "Finished lessons, quiz records and your streak will be removed. This cannot be undone.",
      cancel: "Cancel", confirm: "Erase", replayIntro: "Replay the intro", version: "Version", working: "This is a working title. The final name has not been chosen.",
      bkJourney: "My journey", bkWeek1: "Week 1 · First steps", bkFurther: "Further reading", bkCare: "Schools of thought may explain this differently. During the beta we ask the community (subscribers) to review it.", bkOpenAny: "Open anytime", bkBiblio: "Bibliography", bkBiblioNote: "Lesson text is rewritten from this book in the app's short style. No photos or images from the book are used.", sourcesTitle: "Sources and review", sourcesBody: "English Qur'an translation: The Clear Quran (Dr. Mustafa Khattab) on quran.com; hadith from sunnah.com translations; Arabic text is taken as-is from quran.com. Korean glosses and transliterations are unofficial and under review.",
      gmReviewTag: "Review", gmReviewNote: "Review question · tickets come from new questions", gmLessonBonus: "You read the lesson to the end! +{n} play tickets", gmNoTkTitle: "No play tickets left", gmNoTkSuggest: "Read a new lesson to the end or answer new quiz questions to earn play tickets.", gmReadLesson: "Go to lessons", gmQuizSub: "{n} play ticket the first time you answer a new question correctly. Review questions give none.", gmHow: "New correct answer · read a lesson to the end → play ticket → game",
      qrTab: "Quran", qrTitle: "Read Quran", qrSub: "All 114 surahs · 15 offline & Ayat al-Kursi", qrSearch: "Search surah number or name...", qrAll: "All (114)", qrOffline: "Offline (15+)", qrBookmarks: "Bookmarks", qrContinue: "Continue Reading", qrKursi: "Ayat al-Kursi (2:255)", qrKursiSub: "The Verse of the Throne · Available offline", qrMecca: "Makki", qrMedina: "Madani", qrVerses: "verses", qrOffBadge: "Offline", qrPronKo: "Korean pron.", qrFontSm: "Small", qrFontMd: "Medium", qrFontLg: "Large", qrAudio: "Recitation · Mishary Alafasy", qrAudioPlay: "Play", qrAudioPause: "Pause", qrBookmark: "Bookmark", qrBookmarked: "Saved", qrNoBm: "No bookmarked verses yet. Tap the star while reading to save a verse here.", qrNoRes: "No matching surahs found.", qrLoading: "Loading surah...", qrOffFail: "This surah needs an internet connection. The 15 offline surahs and Ayat al-Kursi are always available.", qrRetry: "Try again",
      gmTitle: "Mini-games", gmSub: "Answer quizzes, unlock games", gmTickets: "Play tickets", gmQuizBtn: "Answer 3 quiz questions", gmQuizSub: "1 play ticket for each correct answer (always the same)", gmRule: "No random draws · No payments · Rewards only for correct answers", gmJump: "100 Steps of Dhikr", gmJumpS: "From lava abyss to paradise · 6 skins · 33·33·34 combo", gmDhikrDone: "{n} completed", gmWords: "Arabic Word Match", gmWordsS: "1-minute match · 20 essential daily Islamic Arabic words & wordbook", gmWordsDone: "{n}/20 words", gmRitual: "Wudu & Sunnah Steps", gmRitualS: "Order Wudu (8 steps), 5 Daily Prayers & Ramadan Iftar Sunnah", gmRitualDone: "{n}/3 modes", gmDefend: "Protect the Masjid", gmDefendS: "Defend the starlit fortress with water arcs & windbreaks", gmUnlock: "Opens after {n} correct answers", gmCost1: "1 play ticket", gmFree: "No ticket needed", gmEarned: "{n} correct answers so far", gmGot: "+{n} play tickets", gmQuizDone: "Quiz complete!", gmAgain: "3 more questions", gmToHub: "Back to mini-games", gmNeedTk: "No play tickets yet. Answer the quiz first.", gmNoQ: "No questions available yet.", gmHow: "Correct answer → play ticket → game",
      xtExplore: "Explore", xtGuide: "First prayer guide", xtGuideS: "Follow step by step", xtTimes: "Prayer times · Qiblah", xtTimesS: "For your location, approx.",
      xtGloss: "Glossary", xtGlossS: "Simple terms for beginners", xtFaq: "New Muslim FAQ", xtFaqS: "Common questions",
      xtRemind: "Today's small reminder", xtRemindDone: "Today's lesson is done. One more step tomorrow!", xtRemindTodo: "Five minutes is enough for today's lesson.",
      xtSearch: "Search terms", xtAll: "All", xtBelief: "Belief", xtWorship: "Worship", xtQuran: "Qur'an & Hadith", xtLife: "Daily life",
      xtNoResult: "No matching terms.", xtApprox: "Approximate calculation. Times may differ by a few minutes from your local mosque's timetable.",
      xtLoc: "Location", xtUseLoc: "Use my location", xtMethod: "Calculation method", xtNext: "Next prayer", xtIn: "left", xtLocating: "Finding your location…", xtLocFail: "Couldn't get your location. Please pick a city.",
      xtFajr: "Fajr", xtSunrise: "Sunrise", xtDhuhr: "Dhuhr", xtAsr: "Asr", xtMaghrib: "Maghrib", xtIsha: "Isha",
      xtQibla: "Qiblah direction", xtQiblaS: "degrees from north", xtCompassOn: "Turn on compass", xtCompassOff: "Turn off compass",
      xtCompassNote: "Arrow only. Compasses can be off near magnets or metal.", xtNoCompass: "Compass not available on this device. Use the angle from north.",
      xtGuideStart: "Start the guide", xtGuideDone: "Finish guide", xtGuideLesson: "Open the salah lesson",
      xtGuideNote: "The order and descriptions follow a commonly taught flow; details vary among schools.", xtCityPick: "Choose a city",
      xtContinue: "Continue", xtJourney: "My journey", xtTerms: " terms",
      v5Beta: "Beta", v5BetaLine: "Beta version. The content is being reviewed together with the community (subscribers).",
      v5VideoTitle: "From Daud", v5VideoSoon: "Daud's video coming soon", v5VoiceSoon: "Daud's voice explanation coming soon",
      v5VideoSoonSub: "Soon you'll be able to hear a short explanation from Daud right here.", v5Watch: "Watch video", v5Listen: "Listen",
      v5Feedback: "Report an error · Send feedback", v5FbSubject: "[Beta feedback]", v5FbBody: "Screen", v5FbHint: "Please write the error you found or your feedback below.",
      v5FbCopied: "No feedback address yet. Your feedback text was copied.", v5FbFormMissing: "The feedback link is not set up yet.",
      resetDone: "Progress erased.", prototype: "Prototype", lessonDoneSmall: "Done", locked: "Locked", quizReview: "Retake quiz", open: "Open", verses: "verses",
      v8Left: "left",
      v8Trust: "No ads · Your location is calculated only on this device",
      v8TrustMore: "Prayer times are calculated inside the app, and your location is only saved on your device, never sent to a server.",
      v8MethodAuto: "Default method for this city: {m} (you can change it)",
      v8Tasbih: "Tasbih",
      v8TasbihS: "Dhikr counter",
      v8Target: "Target count",
      v8Today: "Today",
      v8Life: "Lifetime",
      v8Rounds: "Rounds done",
      v8Tap: "Tap to count",
      v8Vibe: "Vibration",
      v8On: "On",
      v8Off: "Off",
      v8ResetCycle: "Reset this round",
      v8CycleDone: "{n} completed! Well done",
      v8JumpGo: "Try the 100 Steps of Dhikr",
      v8TasbihNote: "Counts are saved only on this device. No music.",
      v8Ramadan: "Ramadan 2027",
      v8RamadanTitle: "Ramadan 2027",
      v8RamIn: "{n} days until Ramadan",
      v8RamDay: "Ramadan day {n}",
      v8EidToday: "Eid Mubarak!",
      v8RamOver: "Ramadan 2027 has passed",
      v8RamStart: "Ramadan begins (expected)",
      v8Eid: "Eid al-Fitr (expected)",
      v8MoonNote: "Based on the Fiqh Council of North America (FCNA) announcement. Local moon sighting may shift dates by about a day.",
      v8Timetable: "Suhoor & Iftar timetable",
      v8TableNote: "Suhoor ends at Fajr; Iftar is at Maghrib. Tick the days you fasted.",
      v8Date: "Date",
      v8Suhoor: "Suhoor",
      v8Iftar: "Iftar",
      v8Fasted: "Fasted",
      v8ChangeCity: "Change city · method",
      v8Recite: "Words said here",
      v8ListenQuran: "Listen & follow the recitation",
      v8Play: "Play",
      v8Pause: "Pause",
      v8AudioBy: "Recited by Mishary Rashid Alafasy · plays only when you tap",
      v8AudioFail: "Couldn't play the audio",
      v8NoAudio: "No verified recitation audio for this step yet, so the Arabic and pronunciation are shown.",
      v8c_kr: "South Korea",
      v8c_th: "Thailand",
      v8c_id: "Indonesia",
      v8c_pk: "Pakistan",
      v8c_bd: "Bangladesh",
      v8c_in: "India",
      v8c_my: "Malaysia",
      v8c_co: "Colombia",
      v8c_tr: "Türkiye",
      v8c_ae: "United Arab Emirates",
      v8c_sa: "Saudi Arabia",
      v8c_gb: "United Kingdom",
      v8c_us: "United States",
      v8c_ru: "Russia",
      v8c_eg: "Egypt"
    }
  };

  /* ------------------------------------------------------------ state */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmt(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return fmt(d); }
  var qs = new URLSearchParams(location.search);
  function today() { var o = qs.get("today"); return /^\d{4}-\d{2}-\d{2}$/.test(o || "") ? o : fmt(new Date()); }

  (function () {
    var I = window.I18N || {};
    XL.forEach(function (lg) {
      var u = I[lg] && I[lg].ui; if (!u) return;
      var o = {}; for (var k in T.en) o[k] = u[k] != null ? u[k] : T.en[k];
      for (var k2 in u) if (!(k2 in o)) o[k2] = u[k2];
      if (lg === "id") {
        o.dayN = function (n) { return "Hari ke-" + n; };
        o.streakDays = function (n) { return n + " hari beruntun"; };
        o.welcomeBackSub = function (n) { return "Hari istirahat tidak apa-apa. Mari lanjutkan dari hari ke-" + n + "."; };
        o.scoreOf = function (sc, n) { return sc + " dari " + n + " benar"; };
        o.streakNow = function (n) { return "Anda sedang dalam " + n + " hari beruntun"; };
      } else if (lg === "bn") {
        o.dayN = function (n) { return bnNum(n) + " দিন"; };
        o.streakDays = function (n) { return bnNum(n) + " দিন ধারাবাহিক"; };
        o.welcomeBackSub = function (n) { return "বিরতির দিন হলেও সমস্যা নেই। " + bnNum(n) + " দিন থেকে চালিয়ে যাই।"; };
        o.scoreOf = function (sc, n) { return bnNum(n) + "টির মধ্যে " + bnNum(sc) + "টি সঠিক"; };
        o.streakNow = function (n) { return "আপনি " + bnNum(n) + " দিন ধরে ধারাবাহিক আছেন"; };
      } else if (lg === "ur") {
        o.dayN = function (n) { return "دن " + n; };
        o.streakDays = function (n) { return n + " دن کا تسلسل"; };
        o.welcomeBackSub = function (n) { return "آرام کے دن ٹھیک ہیں۔ دن " + n + " سے جاری رکھتے ہیں۔"; };
        o.scoreOf = function (sc, n) { return n + " میں سے " + sc + " درست"; };
        o.streakNow = function (n) { return "آپ " + n + " دن کے تسلسل پر ہیں"; };
      } else {
        o.dayN = function (n) { return "اليوم " + n; };
        o.streakDays = function (n) { return "تتابع " + n + " يوم"; };
        o.welcomeBackSub = function (n) { return "لا بأس بأيام الراحة. لنتابع من اليوم " + n + "."; };
        o.scoreOf = function (sc, n) { return sc + " من " + n + " صحيحة"; };
        o.streakNow = function (n) { return "أنت في تتابع لمدة " + n + " يوم"; };
      }
      o.ofN = function (i, n) { return i + " / " + n; };
      T[lg] = o;
    });
  })();
  function bnNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[+d]; }); }
  function isXL() { return XL.indexOf(st.lang) >= 0; }
  function defaults() {
    var nl = (navigator.language || "ko").toLowerCase();
    var dl = "en";
    if (nl.indexOf("ko") === 0) dl = "ko";
    else for (var li = 0; li < XL.length; li++) if (nl.indexOf(XL[li]) === 0) dl = XL[li];
    return { lang: dl, onboarded: false, persona: null, size: "m", theme: "auto", done: {}, active: [], bestStreak: 0, answered: 0, correct: 0, loc: null, method: "MWL", guideDone: false };
  }
  function load() {
    try { var raw = localStorage.getItem(CFG.storageKey); if (raw) { var o = JSON.parse(raw); var d = defaults(); for (var k in d) if (!(k in o)) o[k] = d[k]; return o; } } catch (e) {}
    return defaults();
  }
  var st = load();
  if (ALL_LANGS.indexOf(st.lang) < 0) st.lang = "en";
  function save() { try { localStorage.setItem(CFG.storageKey, JSON.stringify(st)); } catch (e) {} }
  function L(o) { return o == null ? "" : (typeof o === "object" && !Array.isArray(o) && ("ko" in o || "en" in o) ? (o[st.lang] != null ? o[st.lang] : (o.en != null ? o.en : o.ko)) : o); }
  function t(k) { var tb = T[st.lang] || T.en; var v = tb[k]; return v === undefined ? (T.en[k] !== undefined ? T.en[k] : T.ko[k]) : v; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function appName() { return L(CFG.name); }

  function currentDay() { for (var i = 1; i <= TOTAL; i++) if (!st.done[i]) return i; return TOTAL + 1; }
  function doneCount() { var n = 0; for (var i = 1; i <= TOTAL; i++) if (st.done[i]) n++; return n; }
  function streakCount() {
    var set = {}; st.active.forEach(function (d) { set[d] = 1; });
    var d = today(); if (!set[d]) d = addDays(d, -1);
    var n = 0; while (set[d]) { n++; d = addDays(d, -1); } return n;
  }
  function lastActive() { return st.active.length ? st.active.slice().sort().pop() : null; }
  function doneToday() { return st.active.indexOf(today()) >= 0; }
  function complete(day, score) {
    var r = st.done[day] || { best: 0, tries: 0 };
    r.best = Math.max(r.best, score); r.last = score; r.tries++; r.date = today();
    st.done[day] = r;
    if (st.active.indexOf(today()) < 0) st.active.push(today());
    st.bestStreak = Math.max(st.bestStreak, streakCount());
    save();
  }

  /* ------------------------------------------------------------ videos */
  var videos = null, videoErr = false, videosDoc = null;
  function loadVideos() {
    return fetch(CFG.videosFile, { cache: "no-cache" }).then(function (r) { return r.json(); })
      .then(function (j) { videos = j.videos || []; videosDoc = j; }).catch(function () { videoErr = true; videos = []; });
  }
  function videoFor(day) {
    if (!videos) return null; var td = today();
    var v = videos.filter(function (x) { return x.date === td; })[0];
    if (!v) v = videos.filter(function (x) { return !x.date && x.day === day; })[0];
    if (!v) v = videos.filter(function (x) { return x.day === day; })[0];
    return v || null;
  }

  /* ------------------------------------------------------------ rendering helpers */
  function tag() { return '<span class="tag-review">' + ic("clock") .replace('class="i "', 'class="i " style="width:.9em;height:.9em"') + esc(t("underReview")) + "</span>"; }
  function srcLink(s) { return s ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + " " + ic("ext") .replace('class="i "', 'class="i " style="width:.9em;height:.9em"') + "</a>" : ""; }
  function quoteBlock(q) {
    if (!q) return "";
    return '<div class="quote"><span class="lab">' + (st.lang === "ko" ? "영어 원문 (출처 번역)" : isXL() ? t("xQuoteLab") : "English text (source translation)") + "</span><q>" + esc(q.en) + "</q>" + (isXL() && q[st.lang] ? '<div class="mn qmn"><span class="qlab">' + esc(t("xMeaning")) + "</span>" + esc(q[st.lang]) + "</div>" : "") + srcLink({ label: q.ref, url: q.url }) + "</div>";
  }
  function cardHTML(c, day, idx, total) {
    var h = '<div class="lhero"><img src="' + heroImg(day.id) + '" alt=""><span class="pill glass lh-pill">' + esc(t("dayN")(day.id)) + " · " + esc(L(day.title)) + '</span></div><div class="lbody"><div class="bubble">' + ic(c.ico) + "</div>";
    h += '<div class="row" style="margin-top:12px;flex-wrap:wrap;gap:8px"><span class="pill">' + esc(t("dayN")(day.id)) + " · " + (idx + 1) + "/" + total + "</span>" + (c.review ? tag() : "") + "</div>";
    h += "<h2>" + esc(L(c.h)) + "</h2>";
    if (c.p) L(c.p).forEach(function (p) { h += "<p>" + esc(p) + "</p>"; });
    if (c.list) { var tg = c.ordered ? "ol" : "ul"; h += "<" + tg + ">" + L(c.list).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + tg + ">"; }
    if (c.times) h += '<div class="times">' + c.times.map(function (x) {
      var col = { fajr: "#8fb4d9", dhuhr: "#f0d36b", asr: "#e8b04b", maghrib: "#e07b4f", isha: "#3d4f7c" }[x.k];
      var tic = { fajr: "sunrise", dhuhr: "noon", asr: "afternoon", maghrib: "sunset", isha: "night" }[x.k];
      return '<div><i>' + ic(tic) + '</i><b>' + esc(L(x.n)) + '</b><span class="muted">' + esc(L(x.t)) + "</span></div>"; }).join("") + "</div>";
    if (c.figs) h += '<div class="figs">' + c.figs.map(function (f) { return '<div class="fig"><img src="art/pose-' + esc(f.k) + '.webp" alt="' + esc(L(f.n)) + '" loading="lazy"><span>' + esc(L(f.n)) + "</span></div>"; }).join("") + "</div>";
    if (c.verses) h += c.verses.map(verseHTML).join("");
    if (c.table) h += '<table class="tbl">' + c.table.map(function (r) { return '<tr><td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(L(r.n)) + "</a></td><td>" + r.c + " " + esc(t("verses")) + "</td></tr>"; }).join("") + "</table>";
    if (c.table2) h += '<table class="tbl tbl2">' + c.table2.map(function (r) { return "<tr><td>" + esc(L(r[0])) + "</td><td><b>" + esc(L(r[1])) + "</b></td></tr>"; }).join("") + "</table>";
    if (c.phrases) h += c.phrases.map(phraseHTML).join("");
    h += quoteBlock(c.quote) + quoteBlock(c.quote2);
    if (c.src) h += '<p class="small" style="margin-top:10px">' + esc(t("source")) + ": " + srcLink(c.src) + "</p>";
    if (c.note) h += '<div class="note">' + esc(L(c.note)) + "</div>";
    if (c.care) h += '<div class="care-note">' + ic("chat") + "<span>" + esc(L(c.care) === true || c.care === true ? t("bkCare") : L(c.care)) + "</span></div>";
    if (idx === total - 1 && day.book) h += bookCreditHTML(day.book);
    return h + "</div>";
  }
  function phraseHTML(f) {
    var src = f.src ? '<div class="psrc">' + srcLink(f.src) + "</div>" : "";
    var ar = (f.parts || [f.ar]).map(function (a) { return '<div class="ar" dir="rtl" lang="ar">' + a + "</div>"; }).join("");
    return '<div class="verse phrase">' + (f.when ? '<span class="key">' + esc(L(f.when)) + "</span>" : "") + ar +
      (phrasePron(f) ? '<div class="tr kpr">(' + esc(phrasePron(f)) + ")</div>" : "") +
      (st.lang === "ar" ? "" : '<div class="mn">' + esc(L(f.m)) + "</div>") + (f.tr ? '<div class="en">' + esc(f.tr) + "</div>" : "") + src + "</div>";
  }
  function bookCreditHTML(pg) {
    var B = window.BOOK_LESSONS && window.BOOK_LESSONS.book; if (!B) return "";
    return '<div class="book-credit">' + ic("book") + "<span>" + esc(t("bkFurther")) + ": " + esc(L(B.title)) + " " + esc(pg) + "</span></div>";
  }
  function verseHTML(v) {
    return '<div class="verse"><span class="key">' + esc(v.key) + '</span><div class="ar" dir="rtl" lang="ar">' + v.ar + '</div><div class="tr">' + esc(v.tr) + "</div>" +
      (st.lang === "ko" ? '<div class="mn">' + esc(v.ko) + '</div><div class="en">The Clear Quran: ' + esc(v.en) + "</div>" : st.lang === "ar" ? '<div class="en">The Clear Quran: ' + esc(v.en) + "</div>" : (isXL() && v[st.lang]) ? '<div class="mn"><span class="qlab">' + esc(t("xMeaning")) + "</span>" + esc(v[st.lang]) + '</div><div class="en">The Clear Quran: ' + esc(v.en) + "</div>" : '<div class="mn">' + esc(v.en) + '</div><div class="en">The Clear Quran · quran.com/' + esc(v.key.replace(":", "/")) + "</div>") + "</div>";
  }


  /* ------------------------------------------------------------ v3 helpers */
  var X = window.EXTRAS || { glossary: [], faq: [], guide: [] };
  function heroImg(n) { return "art/hero-" + (((n - 1) % 7) + 1) + ".webp"; }
  function findVerse(key) {
    var found = null;
    DAYS.forEach(function (d) { d.cards.forEach(function (c) { (c.verses || []).forEach(function (v) { if (v.key === key) found = v; }); }); });
    return found;
  }
  function journeyHTML(opts) {
    var cd = currentDay();
    /* smooth winding curve through 7 nodes */
    var pts = [], W0 = 0, WN = TOTAL;
    if (TOTAL > WEEK1) { W0 = Math.max(0, Math.min(cd - 4, TOTAL - WEEK1)); WN = WEEK1; }
    for (var i = W0; i < W0 + WN; i++) { var x = 7 + (i - W0) * (86 / (WN - 1)); var y = 50 + Math.sin(i * 1.15 + 0.4) * 26; pts.push([x, y]); }
    function path(upto) {
      var d = "M" + pts[0][0] + " " + pts[0][1];
      for (var k = 1; k <= Math.min(upto, pts.length - 1); k++) { var a = pts[k - 1], b = pts[k], mx = (a[0] + b[0]) / 2; d += " C" + mx + " " + a[1] + " " + mx + " " + b[1] + " " + b[0] + " " + b[1]; }
      return d;
    }
    var doneN = doneCount();
    var svg = '<svg class="curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + path(WN - 1) + '" fill="none" stroke="var(--line-2)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke-dasharray="1 7"/>' +
      (doneN > W0 ? '<path d="' + path(Math.min(doneN - W0, WN - 1)) + '" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' : "") + "</svg>";
    var nodes = pts.map(function (p, k) {
      var id = W0 + k + 1, scls = st.done[id] ? "done" : (id === cd ? "now" : "");
      var tag = scls === "done" || scls === "now" ? "button" : "div";
      var attr = tag === "button" ? ' data-act="lesson" data-v="' + id + '"' + (scls === "done" ? ' data-review="1"' : "") : "";
      return "<" + tag + ' class="jn ' + scls + '"' + attr + ' style="left:' + p[0] + "%;top:" + p[1] + '%" aria-label="' + esc(t("dayN")(id)) + '">' + (scls === "done" ? ic("check") : id) + "</" + tag + ">";
    }).join("");
    return '<div class="journey"><div class="jhead"><b>' + esc(TOTAL > WEEK1 ? t("bkJourney") : t("weekProg")) + '</b><span class="pill">' + doneCount() + "/" + TOTAL + '</span></div><div class="jpath">' + svg + nodes + "</div></div>";
  }

  /* ------------------------------------------------------------ views */
  var VIEWS = {}, TABS = ["home", "quran", "library", "progress", "settings"];

  VIEWS.onboarding = function (p) {
    var step = p.step || 0, dots = '<div class="dotsnav">' + [0, 1, 2].map(function (i) { return '<i class="' + (i === step ? "on" : "") + '"></i>'; }).join("") + "</div>";
    var top = '<div class="obtop"><img class="logo" src="icon-192.png" alt=""><div class="langseg">' + ALL_LANGS.map(function (lg) { return '<button data-act="lang" data-v="' + lg + '" aria-pressed="' + (st.lang === lg) + '">' + LANG_NAMES[lg] + "</button>"; }).join("") + '</div></div>';
    if (step === 0) return '<div class="ob"><img class="obg" src="art/onboard.webp" alt="">' + top +
      '<div class="obin"><div><div class="kick">' + esc(t("obWelcome")) + "</div><h1>" + esc(appName()) + '</h1><p class="tag">' + esc(L(CFG.tagline)) + "</p></div>" +
      '<div class="stack">' + dots + '<button class="btn gold" data-act="ob" data-v="1">' + esc(t("obStart")) + " " + ic("arrow") + '</button><p class="fine">' + esc(t("working")) + "</p></div></div></div>";
    if (step === 1) return '<div class="ob step"><img class="obg" src="art/hero-7.webp" alt="">' + top +
      '<div class="obin"><div><h1>' + esc(t("obWho")) + '</h1><p class="sub">' + esc(t("obWhoSub")) + '</p></div><div class="stack">' +
      [1, 2, 3].map(function (n) { return '<button class="choice ' + (st.persona === n ? "sel" : "") + '" data-act="persona" data-v="' + n + '"><span class="bubble">' + ic(["", "seed", "ques", "redo"][n]) + "</span>" + esc(t("persona" + n)) + '<span class="ck">' + ic("check") + "</span></button>"; }).join("") +
      '</div><div class="spacer"></div><div class="stack">' + dots + '<button class="btn ghost" data-act="ob" data-v="2">' + esc(t("skip")) + "</button></div></div></div>";
    return '<div class="ob step"><img class="obg" src="art/hero-6.webp" alt="">' + top +
      '<div class="obin"><div><h1>' + esc(t("obHow")) + '</h1></div><div class="stack">' +
      [["book", "how1"], ["check", "how2"], ["moon", "how3"]].map(function (x) { return '<div class="bul"><div class="bubble">' + ic(x[0]) + "</div><div><b>" + esc(t(x[1])) + '</b><p class="muted small">' + esc(t(x[1] + "s")) + "</p></div></div>"; }).join("") +
      '<div class="note">' + esc(t("disclaimer")) + '</div></div><div class="spacer"></div><div class="stack">' + dots + '<button class="btn gold" data-act="obfinish">' + esc(t("obGo")) + " " + ic("arrow") + "</button></div></div></div>";
  };

  VIEWS.home = function () {
    var cd = currentDay(), sc = streakCount(), h = "";
    var greet = st.persona ? t("greet" + st.persona) : L(CFG.tagline);
    var hr = new Date().getHours();
    var tod = st.lang === "ko" ? (hr < 5 ? "고요한 밤이에요" : hr < 12 ? "좋은 아침이에요" : hr < 18 ? "좋은 오후예요" : "좋은 저녁이에요") : isXL() ? (hr < 5 ? t("xNight") : hr < 12 ? t("xMorning") : hr < 18 ? t("xAfternoon") : t("xEvening")) : (hr < 5 ? "Peaceful night" : hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening");
    h += '<div class="top"><div><div class="hi">' + esc(tod) + " · " + esc(greet) + "</div><h1>" + esc(t("hello")) + '</h1></div><div class="topright">' + betaBadge() + '<div class="streak" title="' + esc(t("streak")) + '">' + ic("moon") + "<span>" + sc + "</span></div></div></div>";
    var la = lastActive(), gap = la && la < addDays(today(), -1) && cd <= TOTAL;
    h += homePrayerCard();
    if (gap) h += '<div class="notice" style="margin-bottom:14px"><b>' + esc(t("welcomeBack")) + "</b><br>" + esc(t("welcomeBackSub")(cd)) + "</div>";
    var wk = TOTAL > WEEK1 && cd === WEEK1 + 1;
    if (wk) {
      var dw = DAYS[cd - 1];
      h += '<div class="hero"><img class="bg" src="' + heroImg(dw.id) + '" alt=""><div class="top-row"><span class="pill glass">' + esc(t("dayN")(dw.id)) + " / " + TOTAL + '</span></div><div class="kicker">' + esc(t("weekProg")) + "</div><h2>" + esc(t("weekDone")) + "</h2><p>" + esc(t("weekDoneSub")) + '</p><button class="btn gold" data-act="lesson" data-v="' + dw.id + '">' + esc(L(dw.title)) + " " + ic("arrow") + "</button></div>";
    } else if (cd > TOTAL) {
      h += '<div class="hero"><img class="bg" src="art/hero-7.webp" alt=""><div class="top-row"><span class="pill glass">' + esc(t("weekProg")) + " · " + TOTAL + "/" + TOTAL + '</span></div><div class="kicker">' + esc(t("weekProg")) + "</div><h2>" + esc(t("allDone")) + "</h2><p>" + esc(t("allDoneSub")) + '</p><button class="btn gold" data-act="tab" data-v="library">' + esc(t("library")) + " " + ic("arrow") + "</button></div>";
    } else {
      var d = DAYS[cd - 1], doneT = doneToday();
      h += '<div class="hero"><img class="bg" src="' + heroImg(d.id) + '" alt=""><div class="top-row"><span class="pill glass">' + esc(t("dayN")(d.id)) + " / " + TOTAL + '</span><span class="pill glass">' + ic("clock").replace('class="i "', 'class="i " style="width:1em;height:1em"') + esc(t("min")) + "</span></div>" +
        '<div class="kicker">' + esc(doneT ? t("doneToday") : t("todayLesson")) + "</div><h2>" + esc(L(d.title)) + "</h2><p>" + esc(doneT ? t("doneTodaySub") : L(d.goal)) + "</p>" +
        '<button class="btn gold" data-act="lesson" data-v="' + d.id + '">' + esc(doneT ? t("nextLesson") : (st.done[d.id] ? t("start") : t("start"))) + " " + ic("arrow") + "</button></div>";
    }
    h += journeyHTML();
    /* daily reminder card (in-app only; no push notifications) */
    var dt = doneToday();
    h += '<button class="remind" style="width:100%;text-align:left" data-act="' + (cd > TOTAL ? "tab" : "lesson") + '" data-v="' + (cd > TOTAL ? "library" : Math.min(cd, TOTAL)) + '"><img class="rimg" src="art/feat-faq.webp" alt=""><span class="grow"><b>' + esc(t("xtRemind")) + "</b><p>" + esc(dt ? t("xtRemindDone") : t("xtRemindTodo")) + '</p></span><span class="go">' + ic("arrow") + "</span></button>";
    h += quranBanner();
    h += gamesBanner();
    h += homeTools8();
    /* explore */
    h += '<div class="sect"><div class="sect-h"><h3>' + esc(t("xtExplore")) + '</h3></div><div class="fgrid">' +
      [["guide", "feat-guide", "xtGuide", "xtGuideS", "steps"], ["times", "feat-times", "xtTimes", "xtTimesS", "clock"], ["glossary", "feat-glossary", "xtGloss", "xtGlossS", "book"], ["faq", "feat-faq", "xtFaq", "xtFaqS", "chat"]].map(function (x) {
        return '<button class="ftile" data-act="nav" data-v="' + x[0] + '"><img src="art/' + x[1] + '.webp" alt="" loading="lazy"><span class="fic">' + ic(x[4]) + "</span><b>" + esc(t(x[2])) + "</b><span>" + esc(t(x[3])) + "</span></button>"; }).join("") + "</div></div>";
    var vd = Math.min(cd, TOTAL), v = videoFor(vd);
    h += '<div class="sect"><div class="sect-h"><h3>' + esc(t("videoTitle")) + "</h3>" + (v && v.example ? '<span class="tag-ex">' + esc(t("example")) + "</span>" : "") + "</div>";
    if (v) h += '<a class="vcard" href="' + esc(v.url) + '" target="_blank" rel="noopener"><span class="play">' + ic("play", "fill") + '</span><span class="grow"><b>' + esc(L(v.title)) + '</b><span class="vs">' + esc(t("videoSub")) + " · " + esc(t("openVideo")) + "</span></span></a>";
    else h += '<div class="card"><p class="muted">' + esc(videoErr ? t("videoFail") : t("videoNone")) + "</p></div>";
    h += "</div>";
    return h;
  };

  function quranBanner() { return '<button class="remind qban" style="width:100%;text-align:left" data-act="tab" data-v="quran"><img class="rimg" src="art/feat-glossary.webp" alt=""><span class="grow"><b>' + esc(t("qrTitle")) + " · 114</b><p>" + esc(t("qrSub")) + '</p></span><span class="go">' + ic("arrow") + "</span></button>"; }
  function gamesBanner() { var g = gstate(); return '<button class="remind gban" style="width:100%;text-align:left" data-act="nav" data-v="games"><img class="rimg" src="art/game-jump.webp" alt=""><span class="grow"><b>' + esc(t("gmTitle")) + " · 🎟 " + g.tk + "</b><p>" + esc(t("gmSub")) + '</p></span><span class="go">' + ic("arrow") + "</span></button>"; }
  var LS = null; /* lesson state {day, i} */
  VIEWS.lesson = function (p) {
    LS = { day: p.day, i: 0, review: !!p.review };
    var d = DAYS[p.day - 1];
    return '<div class="lhead"><button class="iconbtn" data-act="lclose" aria-label="close">' + ic("x") + '</button><div class="bar"><i id="lbar" style="width:0%"></i></div><span class="pill" id="lcnt"></span><button class="iconbtn fb-btn" data-act="feedback" data-v="lesson" aria-label="' + esc(t("v5Feedback")) + '" title="' + esc(t("v5Feedback")) + '">' + ic("flag2") + '</button></div>' +
      '<div id="lbox" class="lcard"></div><div id="lslot"></div><div class="lfoot"><button class="btn ghost" id="lprev" data-act="lprev" aria-label="' + esc(t("prev")) + '">' + ic("back") + '</button><button class="btn" id="lnext" data-act="lnext"></button></div>';
  };
  function drawCard(dir) {
    var d = DAYS[LS.day - 1], n = d.cards.length, box = gid("lbox");
    box.className = "lcard " + (dir ? "swap-" + dir : "");
    box.innerHTML = cardHTML(d.cards[LS.i], d, LS.i, n);
    gid("lbar").style.width = ((LS.i + 1) / (n + 1) * 100) + "%";
    gid("lcnt").textContent = (LS.i + 1) + "/" + n;
    gid("lprev").style.visibility = LS.i === 0 ? "hidden" : "visible";
    var last = LS.i === n - 1, nb = gid("lnext");
    nb.innerHTML = esc(last ? t("startQuiz") : t("next")) + " " + ic("arrow");
    nb.className = "btn" + (last ? " gold" : "");
    var slot = gid("lslot");
    if (slot) slot.innerHTML = (LS.i === 0 ? explainSlotHTML(LS.day) : "") + betaLineHTML() + feedbackLinkHTML("lesson");
    (document.querySelector(".screen[data-view]") || document.querySelector(".screen")).scrollTop = 0;
  }

  var QS = null;
  VIEWS.quiz = function (p) {
    var d = DAYS[p.day - 1];
    var order = d.quiz.map(function (q, i) {
      var idx = q.o.ko.map(function (_, k) { return k; });
      for (var k = idx.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), tmp = idx[k]; idx[k] = idx[j]; idx[j] = tmp; }
      return idx;
    });
    QS = { day: p.day, i: 0, score: 0, order: order, picked: null };
    return '<div class="lhead"><button class="iconbtn" data-act="lclose" aria-label="close">' + ic("x") + '</button><div class="bar"><i id="qbar" style="width:0%"></i></div><span class="pill" id="qcnt"></span></div><div id="qbox"></div>';
  };
  function drawQ() {
    var d = DAYS[QS.day - 1], q = d.quiz[QS.i], n = d.quiz.length, box = gid("qbox");
    gid("qbar").style.width = (QS.i / n * 100) + "%";
    gid("qcnt").textContent = QS.i + 1 + " / " + n;
    var opts = L(q.o), ord = QS.order[QS.i];
    box.innerHTML = '<div class="qwrap"><div class="qcard"><img src="' + heroImg(d.id) + '" alt=""><div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill glass">' + esc(t("quizHead")) + " · " + esc(t("dayN")(d.id)) + "</span>" + (q.review ? tag() : "") + '</div><div class="qtext">' + esc(L(q.q)) + '</div></div><div class="opts">' +
      ord.map(function (oi, pos) { return '<button class="opt" data-act="pick" data-v="' + oi + '"><span class="k">' + "ABCD"[pos] + "</span><span>" + esc(opts[oi]) + "</span></button>"; }).join("") + '</div><div id="qexp"></div></div>';
    (document.querySelector(".screen[data-view]") || document.querySelector(".screen")).scrollTop = 0;
  }
  function pick(oi) {
    if (QS.picked !== null) return;
    var d = DAYS[QS.day - 1], q = d.quiz[QS.i], ok = oi === q.a; QS.picked = oi;
    if (ok) QS.score++;
    st.answered++; if (ok) st.correct++; save();
    document.querySelectorAll(".opt").forEach(function (b) {
      var v = +b.getAttribute("data-v"); b.disabled = true;
      if (v === q.a) b.classList.add("ok"); else if (v === oi) b.classList.add("bad"); else b.classList.add("dim");
    });
    var last = QS.i === d.quiz.length - 1;
    if (navigator.vibrate) { try { navigator.vibrate(ok ? 18 : [30, 40, 30]); } catch (e) {} }
    gid("qexp").innerHTML = '<div class="exp"><div class="res ' + (ok ? "ok" : "bad") + '"><span class="ric">' + ic(ok ? "check" : "x") + "</span>" + esc(ok ? t("correct") : t("wrong")) + "</div><div>" + esc(L(q.e)) + '</div><div style="margin-top:8px" class="small">' +
      (q.src ? esc(t("source")) + ": " + srcLink(q.src) : '<span class="tag-review">' + esc(t("sourceNone")) + "</span>") + '</div></div><div style="margin-top:14px"><button class="btn ' + (last ? "gold" : "") + '" data-act="qnext">' + esc(last ? t("lessonDone") : t("next")) + " " + ic("arrow") + "</button></div>";
    var e = gid("qexp"); e.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  VIEWS.result = function (p) {
    var d = DAYS[p.day - 1], n = d.quiz.length, sc = p.score, sc0 = streakCount();
    var stars = ""; for (var i = 0; i < n; i++) stars += ic("star", i < sc ? "on fill" : "fill").replace("<svg", '<svg style="animation-delay:' + (0.15 * i + 0.2) + 's"');
    var nextD = p.day < TOTAL ? p.day + 1 : null, h = '<div class="resart"><img src="' + heroImg(p.day === TOTAL ? 7 : p.day) + '" alt=""></div><div class="center"><div class="emblem">' + ic(p.day === TOTAL ? "trophy" : "check") + "</div><h1>" + esc(p.day === TOTAL ? t("allDone") : t("lessonDone")) + '</h1><p class="muted" style="margin-top:6px">' + esc(t("dayN")(p.day) + " · " + L(d.title)) + '</p><div class="stars">' + stars + "</div><p><b>" + esc(t("scoreOf")(sc, n)) + '</b></p><p class="muted small" style="margin-top:6px">' + ic("moon").replace('class="i "', 'class="i " style="width:1em;height:1em;vertical-align:-.15em;color:var(--gold)"') + " " + esc(sc0 > 0 ? t("streakNow")(sc0) : t("streak0")) + "</p></div>";
    h += '<div class="stack" style="margin-top:22px">' + (nextD ? '<button class="btn gold" data-act="lesson" data-v="' + nextD + '">' + esc(t("nextDayBtn")) + " · " + esc(t("dayN")(nextD)) + " " + ic("arrow") + "</button>" : "") +
      '<button class="btn ' + (nextD ? "ghost" : "") + '" data-act="tab" data-v="home">' + esc(t("toHome")) + '</button><button class="btn ghost" data-act="quiz" data-v="' + p.day + '">' + ic("redo") + " " + esc(t("retry")) + "</button></div>";
    return h;
  };

  VIEWS.progress = function () {
    var sc = streakCount(), td = today(), cd = currentDay(), dc = doneCount();
    var C = 2 * Math.PI * 46, off = C * (1 - dc / TOTAL);
    var h = '<div class="phead"><div><h1>' + esc(t("record")) + '</h1><div class="sub">' + esc(sc > 0 ? t("streakNow")(sc) : t("streak0")) + "</div></div></div>";
    h += '<div class="ring-wrap"><div class="ring"><svg viewBox="0 0 112 112"><circle class="trk" cx="56" cy="56" r="46"/><circle class="val" cx="56" cy="56" r="46" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-to="' + off.toFixed(1) + '"/></svg><div class="lbl"><div><b>' + dc + "/" + TOTAL + "</b><span>" + esc(t("lessonsDone")) + '</span></div></div></div>' +
      '<div class="pstats"><div><span>' + esc(t("streak")) + '</span><b class="stat-streak">' + sc + '</b></div><div><span>' + esc(t("best")) + "</span><b>" + Math.max(st.bestStreak, sc) + '</b></div><div><span>' + esc(t("correctTotal")) + "</span><b>" + st.correct + "/" + st.answered + "</b></div></div></div>";
    /* keep test selector .stat b working: hidden stat mirror */
    h += '<div class="stat" hidden><b>' + sc + "</b><span>" + esc(t("streak")) + "</span></div>";
    h += '<div class="sect"><div class="sect-h"><h3>' + esc(t("xtJourney")) + '</h3><span class="pill">' + dc + "/" + TOTAL + '</span></div><div class="vjourney">' + DAYS.map(function (d, k) {
      var r = st.done[d.id], cls = r ? "done" : (d.id === cd ? "now" : "todo");
      return '<div class="vstep ' + (k % 2 ? "r " : "") + cls + '"><div class="vn"><img src="' + heroImg(d.id) + '" alt="" loading="lazy">' + (r ? '<span class="badge">' + ic("check") + "</span>" : "") + '</div><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + "</b><small>" + (r ? esc(t("scoreOf")(r.best, d.quiz.length)) : esc(d.id === currentDay() ? t("todayLesson") : t("notYet"))) + "</small></div></div>"; }).join("") + "</div></div>";
    h += '<div class="card sect"><h3>' + esc(t("recent")) + '</h3><div class="dots">';
    for (var i = 13; i >= 0; i--) { var ds = addDays(td, -i), on = st.active.indexOf(ds) >= 0; h += '<div class="dot ' + (on ? "on" : "") + (i === 0 ? " today" : "") + '" title="' + ds + '">' + (on ? ic("check").replace('class="i "', 'class="i " style="width:60%;height:60%;stroke-width:3"') : parse(ds).getDate()) + "</div>"; }
    h += '</div><p class="muted small" style="margin-top:10px">' + esc(t("restNote")) + "</p></div>";
    return h;
  };

  VIEWS.library = function () {
    var h = '<div class="phead"><h1>' + esc(t("library")) + "</h1></div>" + gamesBanner().replace("remind gban", "remind gban lib");
    h += '<div class="fgrid" style="margin-top:0">' +
      [["guide", "feat-guide", "xtGuide", "xtGuideS", "steps"], ["times", "feat-times", "xtTimes", "xtTimesS", "clock"], ["glossary", "feat-glossary", "xtGloss", "xtGlossS", "book"], ["faq", "feat-faq", "xtFaq", "xtFaqS", "chat"]].map(function (x) {
        return '<button class="ftile" data-act="nav" data-v="' + x[0] + '"><img src="art/' + x[1] + '.webp" alt="" loading="lazy"><span class="fic">' + ic(x[4]) + "</span><b>" + esc(t(x[2])) + "</b><span>" + esc(t(x[3])) + "</span></button>"; }).join("") + "</div>";
    h += homeTools8();
    h += '<div class="sect"><div class="sect-h"><h3>' + esc(t("finished")) + '</h3><span class="pill">' + doneCount() + "/" + TOTAL + '</span></div><div class="list">';
    var lastCh = null;
    DAYS.forEach(function (d) {
      var r = st.done[d.id];
      var ch = d.ch ? L(d.ch) : t("bkWeek1");
      if (ch !== lastCh) { h += '<div class="chh">' + esc(ch) + "</div>"; lastCh = ch; }
      if (r) h += '<div class="litem"><img class="thumb" src="' + heroImg(d.id) + '" alt="" loading="lazy"><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + '</b><span class="muted small">' + esc(t("scoreOf")(r.best, d.quiz.length)) + '</span></div><button class="btn sm ghost" data-act="lesson" data-v="' + d.id + '" data-review="1">' + esc(t("open")) + "</button></div>";
      else if (d.id === currentDay() || d.book) h += '<div class="litem"><img class="thumb" src="' + heroImg(d.id) + '" alt="" loading="lazy"><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + '</b><span class="muted small">' + esc(d.id === currentDay() ? t("todayLesson") : t("bkOpenAny")) + '</span></div><button class="btn sm ghost" data-act="lesson" data-v="' + d.id + '">' + esc(t("open")) + "</button></div>";
      else h += '<div class="litem lock"><img class="thumb" src="' + heroImg(d.id) + '" alt="" loading="lazy"><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + '</b><span class="muted small">' + esc(t("notYet")) + '</span></div><span class="chk" style="background:var(--surface-2);color:var(--muted)">' + ic("lock") + "</span></div>";
    });
    h += "</div></div>";
    var sur = [];
    DAYS.forEach(function (d) { if (st.done[d.id]) d.cards.forEach(function (c) { if (c.verses) sur.push({ d: d, c: c }); }); });
    if (sur.length) h += '<div class="sect"><h3>' + esc(t("surahCards")) + '</h3><p class="muted small" style="margin-bottom:6px">' + esc(t("surahCardsSub")) + "</p>" + sur.map(function (x) { return '<div class="card" style="margin-top:10px"><div class="row between"><b>' + esc(L(x.c.h)) + "</b>" + (x.c.review ? tag() : "") + "</div>" + x.c.verses.map(verseHTML).join("") + "</div>"; }).join("") + "</div>";
    h += '<div class="sect"><h3>' + esc(t("more")) + '</h3><a class="litem" style="text-decoration:none;color:inherit" href="https://jaehan9192.github.io/muslim-quiz-app/" target="_blank" rel="noopener"><div class="bubble">' + ic("ques") + '</div><div class="grow"><b>' + esc(t("quizApp")) + '</b><span class="muted small">' + esc(t("quizAppSub")) + "</span></div>" + ic("ext") + "</a></div>";
    return h;
  };

  function bibliographyHTML() {
    var B = window.BOOK_LESSONS && window.BOOK_LESSONS.book; if (!B) return "";
    return '<div class="sect card biblio"><h3>' + esc(t("bkBiblio")) + '</h3><p class="small" style="margin-top:6px"><b>' + esc(L(B.title)) + "</b>" + (B.titleOrig ? " · " + esc(B.titleOrig) : "") + '</p><p class="small muted" style="margin-top:4px">' + esc(L(B.details)) + '</p><p class="small muted" style="margin-top:4px">' + esc(t("bkBiblioNote")) + "</p>" + (B.url ? '<p class="small" style="margin-top:6px">' + srcLink({ label: B.url.replace(/^https?:\/\//, ""), url: B.url }) + "</p>" : "") + "</div>";
  }
  VIEWS.settings = function () {
    return "<h1>" + esc(t("settings")) + '</h1><div class="sect card"><h3 style="margin-bottom:8px">' + esc(t("language")) + '</h3><div class="seg langpick">' + ALL_LANGS.map(function (lg) { return '<button data-act="lang" data-v="' + lg + '" aria-pressed="' + (st.lang === lg) + '">' + LANG_NAMES[lg] + "</button>"; }).join("") + '</div>' +
      '<h3 style="margin:18px 0 8px">' + esc(t("appearance")) + '</h3><div class="seg">' + [["auto", "thAuto"], ["light", "thLight"], ["dark", "thDark"]].map(function (x) { return '<button data-act="theme" data-v="' + x[0] + '" aria-pressed="' + ((st.theme || "auto") === x[0]) + '">' + esc(t(x[1])) + "</button>"; }).join("") + "</div>" +
      '<h3 style="margin:18px 0 8px">' + esc(t("textSize")) + '</h3><div class="seg">' + [["s", "sizeS"], ["m", "sizeM"], ["l", "sizeL"]].map(function (x) { return '<button data-act="size" data-v="' + x[0] + '" aria-pressed="' + (st.size === x[0]) + '">' + esc(t(x[1])) + "</button>"; }).join("") + "</div></div>" +
      '<div class="sect card trust-card">' + trustHTML() + '<p class="small muted" style="margin-top:6px">' + esc(t("v8TrustMore")) + "</p></div>" +
      '<div class="sect card"><h3>' + esc(t("sourcesTitle")) + '</h3><p class="small muted" style="margin-top:6px">' + esc(t("sourcesBody")) + '</p><p class="small muted" style="margin-top:8px">' + esc(t("disclaimer")) + "</p></div>" +
      bibliographyHTML() + '<div class="sect stack"><button class="btn ghost" data-act="replay">' + esc(t("replayIntro")) + '</button><button class="btn ghost danger" data-act="resetask">' + esc(t("reset")) + "</button></div>" +
      betaLineHTML() + betaTransHTML() + feedbackLinkHTML("settings") + '<p class="center small muted" style="margin-top:22px"><b>' + esc(appName()) + "</b> · " + esc(t("prototype")) + " " + esc(CFG.version) + "<br>" + esc(t("working")) + "</p>";
  };


  /* ------------------------------------------------------------ v3 feature views */
  function subHead(title) {
    return '<div class="shead"><button class="iconbtn" data-act="back" aria-label="back">' + ic("back") + "</button><h1>" + esc(title) + "</h1></div>";
  }
  function fhero(img, title, sub) {
    return '<div class="fhero"><img src="' + img + '" alt=""><h1>' + esc(title) + "</h1>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div>";
  }
  var SUBS = ["guide", "times", "glossary", "faq"];

  /* glossary */
  var GL = { q: "", cat: "all" };
  function glossList() {
    var q = GL.q.trim().toLowerCase();
    var items = X.glossary.filter(function (g) {
      if (GL.cat !== "all" && g.cat !== GL.cat) return false;
      if (!q) return true;
      return (g.term.ko + " " + g.term.en + " " + g.def.ko + " " + g.def.en).toLowerCase().indexOf(q) >= 0;
    });
    if (!items.length) return '<div class="empty">' + esc(t("xtNoResult")) + "</div>";
    return '<div class="glist">' + items.map(function (g) {
      var other = st.lang === "ko" ? g.term.en : st.lang === "en" ? g.term.ko : (g.term[st.lang] ? g.term.en : g.term.ko);
      return '<details class="gitem"><summary><span class="glet">' + esc(L(g.term).charAt(0)) + '</span><span class="grow"><b>' + esc(L(g.term)) + "</b><small>" + esc(other) + '</small></span><span class="chev">' + ic("chev") + '</span></summary><div class="gbody"><p>' + esc(L(g.def)) + '</p><div class="src row" style="gap:8px;flex-wrap:wrap">' +
        (g.review ? tag() : "") + (g.src ? srcLink(g.src) : "") + "</div></div></details>";
    }).join("") + "</div>";
  }
  /* ------------------------------------------------------------ v6 mini-games hub
     Ticket rule (2026-12-17): a hub quiz question gives a ticket only the FIRST time it is answered correctly;
     finishing reading a lesson to the end gives a one-time bonus per lesson. Amounts are set in data/config.js (games).
     No payments, no random draws, no "game over". Games live in games/<name>/ and share fs-state-v1.games. */
  function gamesList() {
    return [
      { id: "jump", img: "art/game-jump.webp", t: "gmJump", s: "gmJumpS", need: 0, cost: 0 },
      { id: "words", img: "art/game-words.webp", t: "gmWords", s: "gmWordsS", need: 0, cost: 0 },
      { id: "ritual", img: "art/game-ritual.webp", t: "gmRitual", s: "gmRitualS", need: 0, cost: 0 },
    ];
  }
  function gstate() { var needSave = !st.games || st.games.tk == null; var g = st.games || {}; if (g.tk == null) g.tk = gcfg("starterTickets", 1); if (g.earned == null) g.earned = 0;
    /* qok: question ids already answered correctly in the hub quiz (rewarded once); lb: lesson ids that already gave the reading bonus.
       Older saves simply start with empty qok/lb and keep their current tickets. */
    if (!g.qok) g.qok = {};
    if (!g.lb) g.lb = {};
    st.games = g; if (needSave) save(); return g; }
  function gcfg(k, d) { var c = CFG.games || {}; return typeof c[k] === "number" ? c[k] : d; }
  function qRewarded(g, id) { return !!g.qok[id]; }
  /* unanswered (= not yet answered correctly) questions first; review mode only when every question is done */
  function pickHubQuiz() {
    var g = gstate(), P = gamePool();
    function shuf(arr) { for (var k = arr.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t0 = arr[k]; arr[k] = arr[j]; arr[j] = t0; } return arr; }
    var fresh = shuf(P.filter(function (q) { return !qRewarded(g, q.id); }));
    var done = shuf(P.filter(function (q) { return qRewarded(g, q.id); }));
    var allDone = P.length > 0 && fresh.length === 0;
    return { items: fresh.concat(done).slice(0, 3), review: allDone };
  }
  function lessonBonus(day) {
    var g = gstate(), key = "d" + day; if (g.lb[key]) return 0;
    var n = gcfg("lessonReadBonus", 2); g.lb[key] = 1; g.tk += n; save();
    setTimeout(function () { toast("🎟 " + tpl("gmLessonBonus", n)); }, 380);
    return n;
  }
  function tpl(k, n) { return String(t(k)).replace("{n}", st.lang === "bn" ? bnNum(n) : n); }
  function gamePool() {
    var items = [];
    DAYS.forEach(function (d) { (d.quiz || []).forEach(function (q, i) {
      if (q.review || q.a == null) return; var o = L(q.o); if (!o || !o.length) return;
      items.push({ id: d.id + "-" + i, q: L(q.q), o: o, a: q.a, e: L(q.e), src: q.src ? q.src.label : "" }); }); });
    return items;
  }
  function writePool() { try { localStorage.setItem("fs-gq-v1", JSON.stringify({ lang: st.lang, items: gamePool() })); } catch (e) {} }
  VIEWS.games = function () {
    var g = gstate(); writePool();
    var h = subHead(t("gmTitle"));
    h += '<div class="gtop card"><div class="row between"><div><div class="muted small">' + esc(t("gmTickets")) + '</div><div class="gtk"><span class="gtkic">🎟</span><b id="gtk">' + g.tk + '</b></div></div><div class="gearn small muted">' + esc(tpl("gmEarned", g.earned)) + "</div></div>" +
      '<p class="small muted" style="margin-top:6px">' + esc(t("gmHow")) + '</p><button class="btn gold" style="margin-top:12px" data-act="gquiz">' + ic("ques") + " " + esc(t("gmQuizBtn")) + '</button><p class="small muted" style="margin-top:8px;text-align:center">' + esc(tpl("gmQuizSub", gcfg("ticketPerNewCorrect", 1))) + "</p>" + (g.tk < 1 ? '<div class="notice gnotk" style="margin-top:10px"><b>' + esc(t("gmNoTkTitle")) + "</b><br>" + esc(t("gmNoTkSuggest")) + ' <button class="fb-link" data-act="nav" data-v="library">' + esc(t("gmReadLesson")) + "</button></div>" : "") + "</div>";
    h += '<div class="glist">' + gamesList().map(function (x) {
      var lock = x.need > 0 && g.earned < x.need;
      var extra = x.id === "jump" && g.dhikr ? " · " + tpl("gmDhikrDone", typeof g.dhikr === "number" ? g.dhikr : (g.dhikr.done || 0)) : (x.id === "words" && g.words && g.words.learned ? " · " + tpl("gmWordsDone", g.words.learned.length) : (x.id === "ritual" && g.ritual && g.ritual.cleared ? " · " + tpl("gmRitualDone", g.ritual.cleared.length) : ""));
      return '<button class="gcard' + (lock ? " lock" : "") + '" data-act="game" data-v="' + x.id + '"' + (lock ? ' aria-disabled="true"' : "") + '><img src="' + x.img + '" alt="" loading="lazy"><span class="gtx"><b>' + esc(t(x.t)) + "</b><span>" + esc(t(x.s)) + '</span><span class="gmeta">' +
        (lock ? ic("lock") + " " + esc(tpl("gmUnlock", x.need)) : esc(x.cost ? "🎟 " + t("gmCost1") : t("gmFree")) + esc(extra)) + '</span></span><span class="go">' + ic(lock ? "lock" : "arrow") + "</span></button>"; }).join("") + "</div>";
    h += '<p class="small muted" style="margin:16px 4px 0;text-align:center">' + esc(t("gmRule")) + "</p>";
    return h;
  };
  var GQ = null;
  VIEWS.gquiz = function () {
    var pk = pickHubQuiz(), pick = pk.items;
    GQ = { items: pick, i: 0, got: 0, tkGot: 0, picked: null, review: pk.review };
    if (!pick.length) return subHead(t("gmTitle")) + '<div class="card"><p class="muted">' + esc(t("gmNoQ")) + "</p></div>";
    return '<div class="lhead"><button class="iconbtn" data-act="gclose" aria-label="close">' + ic("x") + '</button><div class="bar"><i id="qbar" style="width:0%"></i></div><span class="pill" id="qcnt"></span></div><div id="qbox"></div>';
  };
  function drawGQ() {
    var q = GQ.items[GQ.i], n = GQ.items.length, box = gid("qbox"); if (!box) return;
    gid("qbar").style.width = (GQ.i / n * 100) + "%"; gid("qcnt").textContent = GQ.i + 1 + " / " + n;
    var ord = q.o.map(function (_, k) { return k; }); for (var k = ord.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), tmp = ord[k]; ord[k] = ord[j]; ord[j] = tmp; }
    box.innerHTML = '<div class="qwrap"><div class="qcard"><img src="art/game-jump.webp" alt=""><div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill glass">' + esc(t("gmTitle")) + " · 🎟 " + gstate().tk + '</span>' + (qRewarded(gstate(), q.id) ? '<span class="pill glass">' + esc(t("gmReviewTag")) + "</span>" : "") + '</div><div class="qtext">' + esc(q.q) + '</div></div><div class="opts">' +
      ord.map(function (oi, pos) { return '<button class="opt" data-act="gpick" data-v="' + oi + '"><span class="k">' + "ABCD"[pos] + "</span><span>" + esc(q.o[oi]) + "</span></button>"; }).join("") + '</div><div id="qexp"></div></div>';
    GQ.picked = null;
  }
  function gpick(oi) {
    if (!GQ || GQ.picked !== null) return; var q = GQ.items[GQ.i], ok = oi === q.a, g = gstate(); GQ.picked = oi;
    var first = ok && !qRewarded(g, q.id), add = first ? gcfg("ticketPerNewCorrect", 1) : 0;
    if (ok) { GQ.got++; if (first) GQ.tkGot = (GQ.tkGot || 0) + add; if (first) { g.qok[q.id] = 1; g.tk += add; g.earned++; } } st.answered++; if (ok) st.correct++; save();
    document.querySelectorAll(".opt").forEach(function (b) { var v = +b.getAttribute("data-v"); b.disabled = true; if (v === q.a) b.classList.add("ok"); else if (v === oi) b.classList.add("bad"); else b.classList.add("dim"); });
    if (navigator.vibrate) { try { navigator.vibrate(ok ? 18 : [30, 40, 30]); } catch (e) {} }
    var last = GQ.i === GQ.items.length - 1;
    gid("qexp").innerHTML = '<div class="exp"><div class="res ' + (ok ? "ok" : "bad") + '"><span class="ric">' + ic(ok ? "check" : "x") + "</span>" + esc(ok ? (first ? t("correct") + " · " + tpl("gmGot", add) : t("correct")) : t("wrong")) + "</div>" + (qRewarded(g, q.id) && !first ? '<div class="small muted grevnote" style="margin-bottom:4px">' + esc(t("gmReviewNote")) + "</div>" : "") + '<div>' + esc(q.e) + "</div>" + (q.src ? '<div style="margin-top:8px" class="small">' + esc(t("source")) + ": " + esc(q.src) + "</div>" : "") +
      '</div><div style="margin-top:14px"><button class="btn ' + (last ? "gold" : "") + '" data-act="gnextq">' + esc(last ? t("gmQuizDone") : t("next")) + " " + ic("arrow") + "</button></div>";
    var e = gid("qexp"); if (e && e.scrollIntoView) e.scrollIntoView({ behavior: "smooth", block: "end" });
  }
  VIEWS.gresult = function (p) {
    var g = gstate();
    return '<div class="center" style="padding-top:40px"><div class="emblem">' + ic("star") + "</div><h1>" + esc(t("gmQuizDone")) + '</h1><p class="muted" style="margin-top:6px">' + esc(t("scoreOf")(p.got, p.n)) + '</p><p style="margin-top:10px"><b>' + esc(tpl("gmGot", p.tk || 0)) + "</b> · 🎟 " + g.tk + "</p>" + (GQ && GQ.review ? '<p class="small muted grevnote" style="margin-top:6px">' + esc(t("gmReviewNote")) + "</p>" : "") +
      '<div class="stack" style="margin-top:22px"><button class="btn gold" data-act="nav" data-v="games">' + esc(t("gmToHub")) + " " + ic("arrow") + '</button><button class="btn ghost" data-act="gquiz">' + ic("redo") + " " + esc(t("gmAgain")) + "</button></div></div>";
  };

  VIEWS.glossary = function () {
    return subHead(t("xtGloss")) + fhero("art/feat-glossary.webp", t("xtGloss"), t("xtGlossS") + " · " + X.glossary.length + t("xtTerms")) +
      '<label class="search">' + ic("search") + '<input id="gq" type="search" placeholder="' + esc(t("xtSearch")) + '" value="' + esc(GL.q) + '" autocomplete="off"></label>' +
      '<div class="chips">' + [["all", "xtAll"], ["belief", "xtBelief"], ["worship", "xtWorship"], ["quran", "xtQuran"], ["life", "xtLife"]].map(function (c) {
        return '<button class="chip" data-act="gcat" data-v="' + c[0] + '" aria-pressed="' + (GL.cat === c[0]) + '">' + esc(t(c[1])) + "</button>"; }).join("") + "</div>" +
      '<div id="glist">' + glossList() + "</div>";
  };

  /* FAQ */
  VIEWS.faq = function () {
    return subHead(t("xtFaq")) + fhero("art/feat-faq.webp", t("xtFaq"), t("xtFaqS")) +
      X.faq.map(function (f, i) {
        return '<details class="faq"' + (i === 0 ? " open" : "") + '><summary><span class="qn">' + (i + 1) + "</span><span>" + esc(L(f.q)) + '</span><span class="chev">' + ic("chev") + '</span></summary><div class="fb"><p>' + esc(L(f.a)) + '</p><div class="meta2">' +
          (f.review ? tag() : "") + (f.src ? srcLink(f.src) : "") + (f.book ? bookCreditHTML(f.book) : "") +
          (f.go ? '<button class="btn sm ghost" data-act="' + f.go.act + '" data-v="' + f.go.v + '">' + esc(t("open")) + " " + ic("arrow") + "</button>" : "") + "</div></div></details>";
      }).join("");
  };


  /* ---- v7: Quran Reader (114 surahs: 15 offline + Ayatul Kursi + live Quran.com API v4) ---- */
  var QCACHE_KEY = "fs-quran-cache-v1";
  var QR = { filter: "all", q: "", surahId: null, liveCache: null, loading: false, err: false };
  function qstate() {
    var needSave = !st.quran;
    var q = st.quran || {};
    if (!q.bm) q.bm = {};
    if (!q.font) q.font = "m";
    if (q.pron == null) q.pron = true;
    st.quran = q;
    if (needSave) save();
    return q;
  }
  function qCore() { return window.QURAN_CORE || null; }
  function qReadCache() { try { return JSON.parse(localStorage.getItem(QCACHE_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function qWriteCache(obj) { try { localStorage.setItem(QCACHE_KEY, JSON.stringify(obj)); } catch (e) {} }
  function qSurahMeta(id) {
    var Q = qCore(); if (!Q) return null;
    return Q.index.filter(function (x) { return x.id === +id; })[0] || null;
  }
  function qSurahTitle(m) {
    if (!m) return "";
    return st.lang === "ko" ? m.name_ko : st.lang === "ar" ? m.name_arabic : m.name_simple;
  }
  function qSurahMeaning(m) {
    if (!m) return "";
    return st.lang === "ko" ? m.meaning_ko : m.meaning_en;
  }
  function qStripHtml(str) {
    return String(str || "").replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  }
  function renderQuranList() {
    var Q = qCore(); if (!Q) return "";
    var qs = qstate(), offSet = {};
    (Q.offline_surahs || []).forEach(function (n) { offSet[n] = 1; });
    var h = "";

    if (QR.filter === "bm") {
      var keys = Object.keys(qs.bm).filter(function (k) { return qs.bm[k]; });
      if (!keys.length) return '<div class="card"><p class="muted">' + esc(t("qrNoBm")) + "</p></div>";
      return '<div class="qlist">' + keys.map(function (k) {
        var isK = k === "2:255";
        var cid = +k.split(":")[0], m = qSurahMeta(cid);
        var label = isK ? t("qrKursi") : (m ? (m.id + ". " + qSurahTitle(m) + " · " + k) : k);
        return '<button class="qrow" data-act="qopen" data-v="' + (isK ? "kursi" : cid) + '"><span class="qnum">★</span><span class="qmid"><b>' + esc(label) + "</b><small>" + esc(m ? qSurahMeaning(m) : "") + '</small></span><span class="qright"><span class="qar-name" dir="rtl" lang="ar">' + esc(m ? m.name_arabic : "") + "</span></span></button>";
      }).join("") + "</div>";
    }

    if (qs.last && !QR.q) {
      var isLastK = qs.last.id === "kursi";
      var lm = isLastK ? null : qSurahMeta(qs.last.id);
      if (isLastK || lm) {
        h += '<button class="qcont" data-act="qopen" data-v="' + esc(qs.last.id) + '"><span class="qnum">' + (isLastK ? "2" : lm.id) + '</span><span class="qmid"><small style="color:var(--accent);font-weight:800">' + esc(t("qrContinue")) + "</small><b>" + esc(isLastK ? t("qrKursi") : qSurahTitle(lm) + " (" + qSurahMeaning(lm) + ")") + '</b></span><span class="go">' + ic("arrow") + "</span></button>";
      }
    }

    if (!QR.q || "2:255 kursi 쿠르시 아야툴 الكرسي".indexOf(QR.q.toLowerCase()) >= 0 || QR.q.toLowerCase().indexOf("kursi") >= 0 || QR.q.indexOf("쿠르시") >= 0) {
      h += '<button class="qkursi" data-act="qopen" data-v="kursi"><span class="qkursi-ic">2:255</span><span class="qmid"><b>' + esc(t("qrKursi")) + "</b><small>" + esc(t("qrKursiSub")) + '</small></span><span class="qright"><span class="qoff">' + esc(t("qrOffBadge")) + "</span></span></button>";
    }

    var needle = (QR.q || "").trim().toLowerCase();
    var items = Q.index.filter(function (m) {
      if (QR.filter === "off" && !offSet[m.id]) return false;
      if (!needle) return true;
      return String(m.id) === needle || String(m.id).indexOf(needle) === 0 ||
        (m.name_simple || "").toLowerCase().indexOf(needle) >= 0 ||
        (m.name_ko || "").toLowerCase().indexOf(needle) >= 0 ||
        (m.meaning_en || "").toLowerCase().indexOf(needle) >= 0 ||
        (m.meaning_ko || "").toLowerCase().indexOf(needle) >= 0 ||
        (m.name_arabic || "").indexOf(needle) >= 0;
    });
    if (!items.length) return h + '<div class="card"><p class="muted">' + esc(t("qrNoRes")) + "</p></div>";
    h += '<div class="qlist">' + items.map(function (m) {
      var rev = m.revelation_place === "makkah" ? t("qrMecca") : t("qrMedina");
      return '<button class="qrow" data-act="qopen" data-v="' + m.id + '"><span class="qnum">' + m.id + '</span><span class="qmid"><b>' + esc(qSurahTitle(m)) + "</b><small>" + esc(qSurahMeaning(m)) + " · " + m.verses_count + " " + esc(t("qrVerses")) + " · " + esc(rev) + '</small></span><span class="qright"><span class="qar-name" dir="rtl" lang="ar">' + esc(m.name_arabic) + "</span>" + (offSet[m.id] ? '<span class="qoff">' + esc(t("qrOffBadge")) + "</span>" : "") + "</span></button>";
    }).join("") + "</div>";
    return h;
  }

  VIEWS.quran = function () {
    var h = '<div class="phead qhead"><h1>' + esc(t("qrTitle")) + '</h1><p class="muted small">' + esc(t("qrSub")) + "</p></div>";
    h += '<input class="qsearch" id="qsearch" type="search" value="' + esc(QR.q) + '" placeholder="' + esc(t("qrSearch")) + '" aria-label="' + esc(t("qrSearch")) + '">';
    h += '<div class="qtabs">' +
      [["all", "qrAll"], ["off", "qrOffline"], ["bm", "qrBookmarks"]].map(function (x) {
        return '<button class="qtab' + (QR.filter === x[0] ? " on" : "") + '" data-act="qtab" data-v="' + x[0] + '">' + esc(t(x[1])) + "</button>";
      }).join("") + "</div>";
    h += '<div id="qdir">' + renderQuranList() + "</div>";
    h += '<p class="qr-attr">' + esc(qCore() ? qCore().source : "Source: Quran.com API v4 (Uthmani script)") + "</p>";
    return h;
  };

  function qAyahHTML(v, qs, showPron) {
    var bmOn = !!qs.bm[v.key];
    var trText = st.lang === "ar" ? "" : (v[st.lang] || v.en || v.ko || "");
    return '<div class="qayah fs-' + qs.font + '"><div class="qayah-top"><span class="key">' + esc(v.key) + '</span><button class="qbm' + (bmOn ? " on" : "") + '" data-act="qbm" data-v="' + esc(v.key) + '" aria-pressed="' + bmOn + '">' + (bmOn ? "★ " + esc(t("qrBookmarked")) : "☆ " + esc(t("qrBookmark"))) + "</button></div>" +
      '<div class="ar" dir="rtl" lang="ar">' + esc(v.ar) + "</div>" +
      (showPron && v.pron_ko ? '<div class="kpr">(' + esc(v.pron_ko) + ")</div>" : "") +
      (trText ? '<div class="mn">' + esc(trText) + "</div>" : "") + "</div>";
  }

  function fetchLiveSurah(id) {
    var Q = qCore(); if (!Q) return;
    var cacheKey = id + ":" + st.lang;
    var cache = qReadCache();
    if (cache[cacheKey] && cache[cacheKey].length) {
      QR.liveCache = cache[cacheKey]; QR.loading = false; QR.err = false; drawSurah(); return;
    }
    QR.loading = true; QR.err = false; QR.liveCache = null; drawSurah();
    var tid = Q.translations && Q.translations[st.lang];
    var url = "https://api.quran.com/api/v4/verses/by_chapter/" + id + "?words=false&fields=text_uthmani&per_page=300" + (tid ? "&translations=" + tid : "");
    fetch(url).then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); }).then(function (d) {
      var list = (d && d.verses || []).map(function (v) {
        var o = { key: v.verse_key, n: v.verse_number, ar: v.text_uthmani || "" };
        if (tid && v.translations && v.translations[0]) o[st.lang] = qStripHtml(v.translations[0].text);
        return o;
      });
      if (!list.length) throw new Error("empty");
      var c = qReadCache(); c[cacheKey] = list; qWriteCache(c);
      if (QR.surahId === id) { QR.liveCache = list; QR.loading = false; QR.err = false; drawSurah(); }
    }).catch(function () {
      if (QR.surahId === id) { QR.loading = false; QR.err = true; drawSurah(); }
    });
  }

  function drawSurah() {
    var box = document.querySelector('.screen[data-view="surah"] #qreader') || gid("qreader"); if (!box) return;
    var Q = qCore(), qs = qstate(), id = QR.surahId;
    if (!Q) { box.innerHTML = ""; return; }
    var isKursi = id === "kursi";
    var verses = null;
    if (isKursi) {
      verses = [Q.featured.ayatul_kursi];
    } else if (Q.surahs && Q.surahs[id]) {
      verses = Q.surahs[id].verses;
    } else if (QR.liveCache) {
      verses = QR.liveCache;
    }
    var hasPron = !!(verses && verses.some(function (v) { return !!v.pron_ko; }));
    var showPron = st.lang === "ko" && qs.pron && hasPron;
    var chNum = isKursi ? 2 : +id;
    var audioUrl = Q.audio && Q.audio.chapter_urls && Q.audio.chapter_urls[String(chNum)] || "";

    var h = '<div class="qr-bar"><div class="qr-fbtns">' +
      [["s", "qrFontSm"], ["m", "qrFontMd"], ["l", "qrFontLg"]].map(function (f) {
        return '<button class="qr-fbtn' + (qs.font === f[0] ? " on" : "") + '" data-act="qfont" data-v="' + f[0] + '">' + esc(t(f[1])) + "</button>";
      }).join("") + "</div>" +
      (st.lang === "ko" && hasPron ? '<button class="qr-fbtn' + (qs.pron ? " on" : "") + '" data-act="qpron" aria-pressed="' + qs.pron + '">' + esc(t("qrPronKo")) + (qs.pron ? " ON" : " OFF") + "</button>" : "") + "</div>";

    if (audioUrl) {
      h += '<div class="qr-audio"><div><b>' + esc(t("qrAudio")) + "</b><small>" + (isKursi ? "Surah 2 · Al-Baqarah" : esc(qSurahTitle(qSurahMeta(chNum)))) + '</small></div><button class="btn sm gold" id="qplayBtn" data-act="qplay">' + ic("play", "fill") + " <span>" + esc(t("qrAudioPlay")) + '</span></button><audio id="qaudio" preload="none" src="' + esc(audioUrl) + '"></audio></div>';
    }

    if (!isKursi && +id !== 1 && +id !== 9) {
      h += '<div class="qr-bism" dir="rtl" lang="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>';
    }

    if (verses) {
      h += verses.map(function (v) { return qAyahHTML(v, qs, showPron); }).join("");
    } else if (QR.loading) {
      h += '<div class="card center"><p class="muted">' + esc(t("qrLoading")) + "</p></div>";
    } else if (QR.err) {
      h += '<div class="card center"><p class="muted">' + esc(t("qrOffFail")) + '</p><button class="btn sm gold" style="margin-top:10px" data-act="qretry">' + esc(t("qrRetry")) + "</button></div>";
    }

    h += '<p class="qr-attr">' + esc(Q.source || "Source: Quran.com API v4 (Uthmani script)") + "</p>";
    box.innerHTML = h;
  }

  VIEWS.surah = function (p) {
    var id = p && p.id != null ? p.id : 1;
    QR.surahId = id; QR.liveCache = null; QR.loading = false; QR.err = false;
    var qs = qstate(); qs.last = { id: id }; save();
    var isKursi = id === "kursi";
    var m = isKursi ? null : qSurahMeta(id);
    var title = isKursi ? t("qrKursi") : (m ? (m.id + ". " + qSurahTitle(m)) : ("Surah " + id));
    var sub = isKursi ? t("qrKursiSub") : (m ? (qSurahMeaning(m) + " · " + m.name_arabic) : "");
    return '<div class="subhead"><button class="iconbtn" data-act="tab" data-v="quran" aria-label="back">' + ic("back") + '</button><div class="grow"><h2>' + esc(title) + '</h2>' + (sub ? '<div class="muted small">' + esc(sub) + "</div>" : "") + '</div></div><div id="qreader"></div>';
  };

  /* first prayer guide */
  var GS = { i: 0, dir: "fwd" };
  VIEWS.guide = function (p) {
    if (p && p.reset) { GS.i = 0; GS.dir = "fwd"; }
    return '<div class="lhead"><button class="iconbtn" data-act="back" aria-label="close">' + ic("x") + '</button><div class="gsteps" id="gsteps">' +
      X.guide.map(function (_, k) { return '<i class="' + (k <= GS.i ? "on" : "") + '"></i>'; }).join("") + '</div><button class="iconbtn fb-btn" data-act="feedback" data-v="guide" aria-label="' + esc(t("v5Feedback")) + '" title="' + esc(t("v5Feedback")) + '">' + ic("flag2") + '</button></div><div id="gbox"></div>' +
      '<div class="gfoot"><button class="btn ghost" id="gprev" data-act="gprev" aria-label="' + esc(t("prev")) + '">' + ic("back") + '</button><button class="btn gold" id="gnext" data-act="gnext"></button></div>';
  };
  function drawGuide() {
    var g = X.guide[GS.i], n = X.guide.length, box = gid("gbox"); if (!box) return;
    stopGuideAudio();
    var steps = document.querySelectorAll("#gsteps i"); steps.forEach(function (el, k) { el.classList.toggle("on", k <= GS.i); });
    var pose = /^art\/pose-/.test(g.img);
    var h = '<div class="gcard' + (GS.dir === "back" ? " back" : "") + '"><div class="gimg' + (pose ? " pose" : "") + '"><img src="' + g.img + '" alt=""><span class="pill glass stepno">' + (GS.i + 1) + " / " + n + '</span></div><div class="gtxt">' +
      '<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">' + (g.review ? tag() : "") + "</div><h2>" + esc(L(g.t)) + "</h2><p>" + esc(L(g.p)) + "</p>";
    if (g.verse && !(V8D.guideRec[g.k] && g.k === "recite")) { var v = findVerse(g.verse); if (v) h += verseHTML(v); }
    h += guideRecHTML(g.k);
    if (g.src) h += '<p class="small" style="margin-top:10px">' + esc(t("source")) + ": " + srcLink(g.src) + "</p>";
    if (g.k === "intro" || g.k === "done") h += '<div class="note">' + esc(t("xtGuideNote")) + "</div>";
    if (g.k === "ready") h += '<p style="margin-top:10px"><button class="btn sm ghost" data-act="nav" data-v="times">' + ic("compass") + " " + esc(t("xtQibla")) + "</button></p>";
    if (g.k === "done") h += '<p style="margin-top:12px"><button class="btn sm ghost" data-act="lesson" data-v="4">' + esc(t("xtGuideLesson")) + "</button></p>";
    h += "</div></div>";
    box.innerHTML = h;
    gid("gprev").style.visibility = GS.i === 0 ? "hidden" : "visible";
    var last = GS.i === n - 1, nb = gid("gnext");
    nb.innerHTML = esc(GS.i === 0 ? t("xtGuideStart") : last ? t("xtGuideDone") : t("next")) + " " + ic(last ? "check" : "arrow");
    var gf = document.querySelector(".gfoot");
    if (gf && !gid("gslot")) { var gs = document.createElement("div"); gs.id = "gslot"; gf.parentNode.insertBefore(gs, gf.nextSibling); }
    var gslot = gid("gslot"); if (gslot) gslot.innerHTML = betaLineHTML() + feedbackLinkHTML("guide");
    var sc = document.querySelector(".screen[data-view]"); if (sc) sc.scrollTop = 0;
  }

  /* ---- prayer times (approximate, in-app solar calculation) ---- */
  var METHODS = {
    MWL: { n: "Muslim World League", fajr: 18, isha: 17 },
    ISNA: { n: "ISNA (North America)", fajr: 15, isha: 15 },
    Egypt: { n: "Egyptian General Authority", fajr: 19.5, isha: 17.5 },
    Karachi: { n: "Univ. of Islamic Sciences, Karachi", fajr: 18, isha: 18 },
    Makkah: { n: "Umm al-Qura, Makkah", fajr: 18.5, ishaMin: 90 },
    Tehran: { n: "Tehran (Geophysics Inst.)", fajr: 17.7, isha: 14, maghrib: 4.5 },
    Singapore: { n: "Singapore / JAKIM / Kemenag (20° / 18°)", fajr: 20, isha: 18 },
    Dubai: { n: "Dubai (GAIAE)", fajr: 18.2, isha: 18.2 }
  };
  var CITIES = [
    { c: "kr", n: { ko: "서울", en: "Seoul" }, lat: 37.5665, lng: 126.978, tz: "Asia/Seoul", m: "MWL" },
    { c: "kr", n: { ko: "수원", en: "Suwon" }, lat: 37.2636, lng: 127.0286, tz: "Asia/Seoul", m: "MWL" },
    { c: "kr", n: { ko: "부산", en: "Busan" }, lat: 35.1796, lng: 129.0756, tz: "Asia/Seoul", m: "MWL" },
    { c: "kr", n: { ko: "인천", en: "Incheon" }, lat: 37.4563, lng: 126.7052, tz: "Asia/Seoul", m: "MWL" },
    { c: "th", n: { ko: "방콕", en: "Bangkok" }, lat: 13.7563, lng: 100.5018, tz: "Asia/Bangkok", m: "MWL" },
    { c: "id", n: { ko: "자카르타", en: "Jakarta" }, lat: -6.2088, lng: 106.8456, tz: "Asia/Jakarta", m: "Singapore" },
    { c: "id", n: { ko: "수라바야", en: "Surabaya" }, lat: -7.2575, lng: 112.7521, tz: "Asia/Jakarta", m: "Singapore" },
    { c: "id", n: { ko: "반둥", en: "Bandung" }, lat: -6.9175, lng: 107.6191, tz: "Asia/Jakarta", m: "Singapore" },
    { c: "id", n: { ko: "메단", en: "Medan" }, lat: 3.5952, lng: 98.6722, tz: "Asia/Jakarta", m: "Singapore" },
    { c: "pk", n: { ko: "카라치", en: "Karachi" }, lat: 24.8607, lng: 67.0011, tz: "Asia/Karachi", m: "Karachi" },
    { c: "pk", n: { ko: "라호르", en: "Lahore" }, lat: 31.5204, lng: 74.3587, tz: "Asia/Karachi", m: "Karachi" },
    { c: "pk", n: { ko: "이슬라마바드", en: "Islamabad" }, lat: 33.6844, lng: 73.0479, tz: "Asia/Karachi", m: "Karachi" },
    { c: "bd", n: { ko: "다카", en: "Dhaka" }, lat: 23.8103, lng: 90.4125, tz: "Asia/Dhaka", m: "Karachi" },
    { c: "bd", n: { ko: "치타공", en: "Chattogram" }, lat: 22.3569, lng: 91.7832, tz: "Asia/Dhaka", m: "Karachi" },
    { c: "bd", n: { ko: "실렛", en: "Sylhet" }, lat: 24.8949, lng: 91.8687, tz: "Asia/Dhaka", m: "Karachi" },
    { c: "in", n: { ko: "델리", en: "Delhi" }, lat: 28.6139, lng: 77.209, tz: "Asia/Kolkata", m: "Karachi" },
    { c: "in", n: { ko: "뭄바이", en: "Mumbai" }, lat: 19.076, lng: 72.8777, tz: "Asia/Kolkata", m: "Karachi" },
    { c: "in", n: { ko: "하이데라바드", en: "Hyderabad" }, lat: 17.385, lng: 78.4867, tz: "Asia/Kolkata", m: "Karachi" },
    { c: "in", n: { ko: "콜카타", en: "Kolkata" }, lat: 22.5726, lng: 88.3639, tz: "Asia/Kolkata", m: "Karachi" },
    { c: "my", n: { ko: "쿠알라룸푸르", en: "Kuala Lumpur" }, lat: 3.139, lng: 101.6869, tz: "Asia/Kuala_Lumpur", m: "Singapore" },
    { c: "co", n: { ko: "보고타", en: "Bogota" }, lat: 4.711, lng: -74.0721, tz: "America/Bogota", m: "ISNA" },
    { c: "co", n: { ko: "메데인", en: "Medellin" }, lat: 6.2442, lng: -75.5812, tz: "America/Bogota", m: "ISNA" },
    { c: "tr", n: { ko: "이스탄불", en: "Istanbul" }, lat: 41.0082, lng: 28.9784, tz: "Europe/Istanbul", m: "MWL" },
    { c: "ae", n: { ko: "두바이", en: "Dubai" }, lat: 25.2048, lng: 55.2708, tz: "Asia/Dubai", m: "Dubai" },
    { c: "sa", n: { ko: "리야드", en: "Riyadh" }, lat: 24.7136, lng: 46.6753, tz: "Asia/Riyadh", m: "Makkah" },
    { c: "sa", n: { ko: "마카", en: "Makkah" }, lat: 21.4225, lng: 39.8262, tz: "Asia/Riyadh", m: "Makkah" },
    { c: "sa", n: { ko: "마디나", en: "Madinah" }, lat: 24.5247, lng: 39.5692, tz: "Asia/Riyadh", m: "Makkah" },
    { c: "gb", n: { ko: "런던", en: "London" }, lat: 51.5074, lng: -0.1278, tz: "Europe/London", m: "MWL" },
    { c: "us", n: { ko: "뉴욕", en: "New York" }, lat: 40.7128, lng: -74.006, tz: "America/New_York", m: "ISNA" },
    { c: "us", n: { ko: "로스앤젤레스", en: "Los Angeles" }, lat: 34.0522, lng: -118.2437, tz: "America/Los_Angeles", m: "ISNA" },
    { c: "ru", n: { ko: "모스크바", en: "Moscow" }, lat: 55.7558, lng: 37.6173, tz: "Europe/Moscow", m: "MWL" },
    { c: "eg", n: { ko: "카이로", en: "Cairo" }, lat: 30.0444, lng: 31.2357, tz: "Africa/Cairo", m: "Egypt" },
  ];
  function D2R(d) { return d * Math.PI / 180; } function R2D(r) { return r * 180 / Math.PI; }
  function fixA(a) { a = a % 360; return a < 0 ? a + 360 : a; }
  function julian(y, m, d) { if (m <= 2) { y--; m += 12; } var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
  function sunPos(jd) {
    var Dd = jd - 2451545.0;
    var g = fixA(357.529 + 0.98560028 * Dd), q = fixA(280.459 + 0.98564736 * Dd);
    var Lm = fixA(q + 1.915 * Math.sin(D2R(g)) + 0.020 * Math.sin(D2R(2 * g)));
    var e = 23.439 - 0.00000036 * Dd;
    var RA = R2D(Math.atan2(Math.cos(D2R(e)) * Math.sin(D2R(Lm)), Math.cos(D2R(Lm)))) / 15;
    var eqt = q / 15 - ((RA % 24) + 24) % 24; if (eqt > 12) eqt -= 24; if (eqt < -12) eqt += 24;
    var decl = R2D(Math.asin(Math.sin(D2R(e)) * Math.sin(D2R(Lm))));
    return { decl: decl, eqt: eqt };
  }
  function prayerTimes(date, lat, lng, tz, method) {
    var M = METHODS[method] || METHODS.MWL;
    var jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    var sp = sunPos(jd + 0.5);
    var noon = 12 + tz - lng / 15 - sp.eqt;
    function hourAngle(alt) {
      var c = (Math.sin(D2R(alt)) - Math.sin(D2R(lat)) * Math.sin(D2R(sp.decl))) / (Math.cos(D2R(lat)) * Math.cos(D2R(sp.decl)));
      if (c > 1 || c < -1) return null; return R2D(Math.acos(c)) / 15;
    }
    var sr = hourAngle(-0.833), fa = hourAngle(-M.fajr), ia = M.isha ? hourAngle(-M.isha) : null;
    var asrAlt = R2D(Math.atan(1 / (1 + Math.tan(D2R(Math.abs(lat - sp.decl))))));
    var aa = hourAngle(asrAlt);
    var r = {
      fajr: fa == null ? null : noon - fa,
      sunrise: sr == null ? null : noon - sr,
      dhuhr: noon + 1 / 60,
      asr: aa == null ? null : noon + aa,
      maghrib: sr == null ? null : noon + sr,
      isha: null
    };
    if (M.maghrib && sr != null) { var ma = hourAngle(-M.maghrib); if (ma != null) r.maghrib = noon + ma; }
    r.isha = M.ishaMin ? (r.maghrib == null ? null : r.maghrib + M.ishaMin / 60) : (ia == null ? null : noon + ia);
    return r;
  }
  function qiblaBearing(lat, lng) {
    var kLat = 21.4225, kLng = 39.8262, dl = D2R(kLng - lng);
    var y = Math.sin(dl), x = Math.cos(D2R(lat)) * Math.tan(D2R(kLat)) - Math.sin(D2R(lat)) * Math.cos(dl);
    return fixA(R2D(Math.atan2(y, x)));
  }
  function fmtH(hh) { if (hh == null) return "—"; hh = ((hh % 24) + 24) % 24; var h = Math.floor(hh), m = Math.round((hh - h) * 60); if (m === 60) { m = 0; h = (h + 1) % 24; } return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
  function zoneOffset(zone, date) {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(date);
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var asUTC = Date.UTC(+o.year, +o.month - 1, +o.day, (+o.hour) % 24, +o.minute, +o.second);
      return Math.round((asUTC - date.getTime()) / 60000) / 60;
    } catch (e) { return -date.getTimezoneOffset() / 60; }
  }
  function curLoc() {
    /* v8: the city list was reordered/expanded; re-match a saved city index by its coordinates */
    if (st.loc && typeof st.loc.lat === "number" && st.loc.city != null) {
      var cc = CITIES[st.loc.city];
      if (!cc || Math.abs(cc.lat - st.loc.lat) > 0.01 || Math.abs(cc.lng - st.loc.lng) > 0.01) {
        var fx = null; CITIES.forEach(function (c, i) { if (fx == null && Math.abs(c.lat - st.loc.lat) < 0.01 && Math.abs(c.lng - st.loc.lng) < 0.01) fx = i; });
        st.loc.city = fx; save();
      }
    }
    if (st.loc && typeof st.loc.lat === "number") return st.loc;
    var dev = -new Date().getTimezoneOffset() / 60, best = 0;
    CITIES.forEach(function (c, i) { if (zoneOffset(c.tz, new Date()) === dev && Math.abs(c.lng - CITIES[best].lng) >= 0 && zoneOffset(CITIES[best].tz, new Date()) !== dev) best = i; });
    return { lat: CITIES[best].lat, lng: CITIES[best].lng, name: L(CITIES[best].n), city: best };
  }
  var PKEYS = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
  var PIC = { fajr: "sunrise", sunrise: "sun", dhuhr: "noon", asr: "afternoon", maghrib: "sunset", isha: "night" };
  var compassOn = false, heading = null;
  function timesBody() {
    var loc = curLoc(), now = new Date(), tz = -now.getTimezoneOffset() / 60;
    if (loc.city != null && CITIES[loc.city]) tz = zoneOffset(CITIES[loc.city].tz, now);
    var pt = prayerTimes(now, loc.lat, loc.lng, tz, st.method || "MWL");
    var devTz = -now.getTimezoneOffset() / 60;
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600 + (tz - devTz);
    var next = null;
    ["fajr", "dhuhr", "asr", "maghrib", "isha"].forEach(function (k) { if (next == null && pt[k] != null && pt[k] > nowH) next = k; });
    var nextT = next ? pt[next] : null, nextName = next ? t("xt" + next.charAt(0).toUpperCase() + next.slice(1)) : t("xtFajr");
    if (!next) { var tm = new Date(now.getTime() + 86400000); var p2 = prayerTimes(tm, loc.lat, loc.lng, tz, st.method || "MWL"); nextT = p2.fajr == null ? null : p2.fajr + 24; }
    var left = nextT == null ? "" : (function () { var d = Math.max(0, nextT - nowH), hh = Math.floor(d), mm = Math.floor((d - hh) * 60); return (st.lang === "ko" ? hh + "시간 " + mm + "분 " + t("xtIn") : isXL() ? hh + " " + t("xHour") + " " + mm + " " + t("xMin") + " " + t("xtIn") : hh + "h " + mm + "m " + t("xtIn")); })();
    var locName = loc.city != null && CITIES[loc.city] ? L(CITIES[loc.city].n) : (loc.name || "");
    var h = '<div class="now-card"><img src="art/feat-times.webp" alt=""><div class="nk">' + esc(t("xtNext")) + " · " + esc(locName) + '</div><div class="nn">' + esc(nextName) + " · " + fmtH(nextT) + '</div><div class="nc"><span id="tbodyCd">' + (nextT == null ? "" : hms(nextT - nowH)) + "</span> · " + esc(left) + "</div></div>";
    h += '<div class="plist">' + PKEYS.map(function (k) {
      return '<div class="prow' + (k === next ? " next" : "") + '"><span class="pi">' + ic(PIC[k]) + "</span><b>" + esc(t("xt" + k.charAt(0).toUpperCase() + k.slice(1))) + "</b><time>" + fmtH(pt[k]) + "</time></div>"; }).join("") + "</div>";
    h += '<div class="loc"><button class="btn sm ghost" data-act="geo">' + ic("pin") + " " + esc(t("xtUseLoc")) + '</button><select data-act="city" aria-label="' + esc(t("xtCityPick")) + '">' +
      '<option value=""' + (loc.city == null ? " selected" : "") + ">" + esc(loc.city == null ? (loc.name || "") : t("xtCityPick")) + "</option>" +
      cityOptions(loc) + "</select></div>";
    h += '<div class="loc"><span class="small muted">' + esc(t("xtMethod")) + '</span><select data-act="method" aria-label="' + esc(t("xtMethod")) + '">' + Object.keys(METHODS).map(function (k) { return '<option value="' + k + '"' + ((st.method || "MWL") === k ? " selected" : "") + ">" + esc(METHODS[k].n) + "</option>"; }).join("") + "</select></div>";
    h += '<div class="approx">' + ic("clock") + "<span>" + esc(t("xtApprox")) + " " + tag() + "</span></div>";
    if (loc.city != null && CITIES[loc.city] && CITIES[loc.city].m) h += '<p class="small muted center" style="margin-top:6px">' + esc(v8tpl("v8MethodAuto", { m: METHODS[CITIES[loc.city].m].n })) + "</p>";
    h += trustHTML();
    h += '<div class="tools8 two"><button class="tool8" data-act="nav" data-v="ramadan"><span class="t8i">' + ic("moon") + "</span><b>" + esc(t("v8Ramadan")) + "</b><span>" + esc(t("v8Timetable")) + '</span></button><button class="tool8" data-act="nav" data-v="tasbih"><span class="t8i beads8" aria-hidden="true"><i></i><i></i><i></i></span><b>' + esc(t("v8Tasbih")) + "</b><span>" + esc(t("v8TasbihS")) + "</span></button></div>";
    /* qibla */
    var qb = qiblaBearing(loc.lat, loc.lng);
    var ticks = ""; for (var k = 0; k < 72; k++) ticks += '<i class="tick" style="transform:rotate(' + (k * 5) + "deg)" + (k % 18 === 0 ? ";height:16px;width:3px;background:var(--accent)" : (k % 6 === 0 ? ";height:11px" : "")) + '"></i>';
    h += '<div class="sect"><div class="sect-h"><h3>' + esc(t("xtQibla")) + '</h3></div><div class="card"><div class="qib"><div class="dial" id="dial"><div class="rose" id="rose"><span class="inner-ring"></span>' + ticks +
      '<span class="card-n">N</span><span class="card-e">E</span><span class="card-s">S</span><span class="card-w">W</span></div><div class="needle" id="needle" data-q="' + qb.toFixed(1) + '" style="transform:rotate(' + qb.toFixed(1) + 'deg)"><svg class="nsvg" viewBox="0 0 250 250" aria-hidden="true"><path d="M125 30 L146 124 L125 114 Z" fill="#f0d28e"/><path d="M125 30 L104 124 L125 114 Z" fill="#b88c3e"/><path d="M125 136 L140 128 L125 214 L110 128 Z" fill="currentColor" opacity=".28"/><path d="M125 136 L125 214 L110 128 Z" fill="currentColor" opacity=".18"/><defs><linearGradient id="qg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c684"/><stop offset="1" stop-color="#b88c3e"/></linearGradient></defs></svg><span class="hub"></span></div></div></div>' +
      '<div class="qib-deg">' + Math.round(qb) + "°<small>" + esc(t("xtQiblaS")) + "</small></div>" +
      '<div class="center" style="margin-top:10px"><button class="btn sm ghost" data-act="compass">' + ic("compass") + " " + esc(compassOn ? t("xtCompassOff") : t("xtCompassOn")) + '</button></div>' +
      '<p class="small muted center" id="cnote" style="margin-top:8px">' + esc(t("xtCompassNote")) + "</p></div></div>";
    return h;
  }
  VIEWS.times = function () { return subHead(t("xtTimes")) + '<div id="tbody">' + timesBody() + "</div>"; };
  function refreshTimes() { var b = gid("tbody"); if (b) b.innerHTML = timesBody(); }
  function onOrient(e) {
    var hd = null;
    if (typeof e.webkitCompassHeading === "number") hd = e.webkitCompassHeading;
    else if (e.absolute && e.alpha != null) hd = 360 - e.alpha;
    else if (e.alpha != null) hd = 360 - e.alpha;
    if (hd == null) return; heading = hd;
    var rose = gid("rose"), nd = gid("needle");
    if (rose) rose.style.transform = "rotate(" + (-hd) + "deg)";
    if (nd) nd.style.transform = "rotate(" + (parseFloat(nd.getAttribute("data-q")) - hd) + "deg)";
  }
  function stopCompass() { compassOn = false; window.removeEventListener("deviceorientationabsolute", onOrient); window.removeEventListener("deviceorientation", onOrient); }


  /* ------------------------------------------------------------ v5: beta label, feedback, Daud explain slot */
  function betaBadge() { return CFG.beta === false ? "" : '<span class="beta-badge">' + esc(t("v5Beta")) + "</span>"; }
  function betaLineHTML() { return CFG.beta === false ? "" : '<p class="beta-line">' + betaBadge() + "<span>" + esc(t("v5BetaLine")) + "</span></p>"; }
  function feedbackLinkHTML(where) {
    return '<div class="fb-row"><button class="fb-link" data-act="feedback" data-v="' + where + '">' + ic("flag2") + "<span>" + esc(t("v5Feedback")) + "</span></button></div>";
  }
  function screenLabel(where) {
    if (where === "lesson" && LS) { var d = DAYS[LS.day - 1]; return (st.lang === "ko" ? LS.day + "일차 레슨" : isXL() ? t("xLessonLabel") + " " + LS.day : "Day " + LS.day + " lesson") + " · " + (st.lang === "ko" ? "카드 " : isXL() ? t("xCard") + " " : "card ") + (LS.i + 1) + "/" + d.cards.length + " · " + L(d.cards[LS.i].h); }
    if (where === "guide") { var g = X.guide[GS.i]; return (st.lang === "ko" ? "첫 예배 가이드 " : isXL() ? t("xGuideLabel") + " " : "First prayer guide ") + (GS.i + 1) + "/" + X.guide.length + " · " + L(g.t); }
    return route.name;
  }
  function openFeedback(where) {
    var F = CFG.feedback || {};
    var label = screenLabel(where);
    var subject = t("v5FbSubject") + " " + L(CFG.name) + " · " + label;
    var body = t("v5FbBody") + ": " + label + "\n" + (st.lang === "ko" ? "언어" : isXL() ? t("xLang") : "Language") + ": " + st.lang + " · " + (st.lang === "ko" ? "버전" : isXL() ? t("xVersion") : "Version") + ": " + (CFG.version || "") + "\n\n" + t("v5FbHint") + "\n\n";
    if (F.formUrl) {
      var u = F.formUrl.replace("{subject}", encodeURIComponent(subject)).replace("{body}", encodeURIComponent(body));
      window.open(u, "_blank", "noopener"); return;
    }
    if (F.email) { window.location.href = "mailto:" + F.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); return; }
    /* placeholder: nothing configured yet */
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(subject + "\n\n" + body).catch(function () {});
    toast(t("v5FbCopied"));
  }
  function explainFor(day) {
    var L5 = videosDoc && videosDoc.lessonExplain; if (!L5) return null;
    var e = L5[String(day)];
    return e && e.url ? e : (e ? { kind: e.kind || "video", url: "" } : null);
  }
  function explainSlotHTML(day) {
    var e = explainFor(day) || { kind: "video", url: "" };
    var voice = e.kind === "audio" || e.kind === "voice";
    if (e.url) {
      return '<a class="dslot" href="' + esc(e.url) + '" target="_blank" rel="noopener"><span class="dthumb"><img src="' + heroImg(day) + '" alt=""><span class="dplay">' + ic(voice ? "mic" : "play", voice ? "" : "fill") + '</span></span><span class="grow"><small>' + esc(t("v5VideoTitle")) + "</small><b>" + esc(e.title ? L(e.title) : (voice ? t("v5Listen") : t("v5Watch"))) + '</b></span>' + ic("ext") + "</a>";
    }
    return '<div class="dslot soon"><span class="dthumb"><img src="' + heroImg(day) + '" alt=""><span class="dplay">' + ic(voice ? "mic" : "play", voice ? "" : "fill") + '</span></span><span class="grow"><small>' + esc(t("v5VideoTitle")) + "</small><b>" + esc(voice ? t("v5VoiceSoon") : t("v5VideoSoon")) + "</b><span class=\"dsub\">" + esc(t("v5VideoSoonSub")) + "</span></span></div>";
  }


  /* ------------------------------------------------------------ v8: daily utilities (prayer card, tasbih, Ramadan 2027, guide audio) */
  var V8D = window.V8 || { tasbih: [], ramadan: { start: "2027-02-08", eid: "2027-03-09", days: 30 }, guideRec: {} };
  function v8num(n) { return st.lang === "bn" ? bnNum(n) : String(n); }
  function v8tpl(k, map) { var s = String(t(k)); Object.keys(map).forEach(function (m) { s = s.split("{" + m + "}").join(map[m]); }); return s; }
  function trustHTML() { return '<p class="trust8">' + ic("shield") + "<span>" + esc(t("v8Trust")) + "</span></p>"; }

  /* location helpers: prayer times are shown in the selected city's clock (GPS uses the device clock) */
  function locZone(loc) { return loc.city != null && CITIES[loc.city] ? CITIES[loc.city].tz : null; }
  function zoneClock(zone, now) {
    var devTz = -now.getTimezoneOffset() / 60, tz = devTz, y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    var hh = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    if (zone) {
      try {
        var parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(now);
        var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
        y = +o.year; m = +o.month; d = +o.day; hh = ((+o.hour) % 24) + (+o.minute) / 60 + (+o.second) / 3600;
        tz = zoneOffset(zone, now);
      } catch (e) {}
    }
    return { tz: tz, nowH: hh, ymd: y + "-" + pad(m) + "-" + pad(d), date: new Date(y, m - 1, d, 12) };
  }
  function locName(loc) { return loc.city != null && CITIES[loc.city] ? L(CITIES[loc.city].n) : (loc.name || ""); }
  function nextPrayer(loc, now) {
    var z = zoneClock(locZone(loc), now), M = st.method || "MWL";
    var pt = prayerTimes(z.date, loc.lat, loc.lng, z.tz, M);
    var keys = ["fajr", "dhuhr", "asr", "maghrib", "isha"], next = null;
    keys.forEach(function (k) { if (next == null && pt[k] != null && pt[k] > z.nowH) next = k; });
    var at = next ? pt[next] : null;
    if (!next) { next = "fajr"; var p2 = prayerTimes(new Date(z.date.getTime() + 86400000), loc.lat, loc.lng, z.tz, M); at = p2.fajr == null ? null : p2.fajr + 24; }
    return { key: next, at: at, left: at == null ? null : Math.max(0, at - z.nowH), pt: pt, z: z };
  }
  function hms(hours) { if (hours == null) return "—"; var s = Math.round(hours * 3600); return pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60); }
  function pName(k) { return t("xt" + k.charAt(0).toUpperCase() + k.slice(1)); }

  /* Hijri date on device: Intl islamic-umalqura, with a tabular fallback */
  var hijriOK = null;
  function hijriTabular(y, m, d) {
    var jd = Math.floor(julian(y, m, d) + 0.5), l = jd - 1948440 + 10632, n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354; var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    var mo = Math.floor((24 * l) / 709), dy = l - Math.floor((709 * mo) / 24), yr = 30 * n + j - 30;
    return { y: yr, m: mo, d: dy };
  }
  var HMON = {
    ko: ["무하람", "사파르", "라비 알아우왈", "라비 앗사니", "주마다 알아우왈", "주마다 앗사니", "라잡", "샤아반", "라마단", "샤우왈", "둘카으다", "둘힛자"],
    en: ["Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Awwal", "Jumada al-Thani", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"]
  };
  function hijriParts(date) {
    if (hijriOK === null) { try { hijriOK = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura").resolvedOptions().calendar === "islamic-umalqura"; } catch (e) { hijriOK = false; } }
    if (hijriOK) {
      try {
        var ps = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(date), o = {};
        ps.forEach(function (p) { o[p.type] = p.value; });
        var r = { y: parseInt(o.year, 10), m: parseInt(o.month, 10), d: parseInt(o.day, 10) };
        if (r.y && r.m >= 1 && r.m <= 12 && r.d) return r;
      } catch (e) {}
    }
    return hijriTabular(date.getFullYear(), date.getMonth() + 1, date.getDate());
  }
  function hijriText(date) {
    var h = hijriParts(date), lg = st.lang;
    if (isXL() && hijriOK) {
      try { return new Intl.DateTimeFormat(lg + "-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(date); } catch (e) {}
    }
    var mon = (HMON[lg] || HMON.en)[h.m - 1];
    if (lg === "ko") return h.y + "년 " + mon + " " + h.d + "일";
    if (lg === "bn") return bnNum(h.d) + " " + mon + ", " + bnNum(h.y);
    return h.d + " " + mon + " " + h.y + " AH";
  }
  /* Islamic day begins at Maghrib: after Maghrib show the next Hijri day */
  function hijriForLoc(loc, now) {
    var np = nextPrayer(loc, now), d = new Date(np.z.date.getTime());
    if (np.pt.maghrib != null && np.z.nowH >= np.pt.maghrib) d.setDate(d.getDate() + 1);
    return hijriText(d);
  }

  function homePrayerCard() {
    var loc = curLoc(), np = nextPrayer(loc, new Date());
    return '<button class="pcard8" data-act="nav" data-v="times" aria-label="' + esc(t("xtTimes")) + '">' +
      '<span class="pc8-top"><span class="pc8-city">' + ic("pin") + esc(locName(loc)) + '</span><span class="pc8-hij" id="pc8hij">' + esc(hijriForLoc(loc, new Date())) + "</span></span>" +
      '<span class="pc8-main"><span class="pc8-l"><small>' + esc(t("xtNext")) + "</small><b>" + esc(pName(np.key)) + ' <time id="pc8at">' + fmtH(np.at) + "</time></b></span>" +
      '<span class="pc8-r"><small>' + esc(t("v8Left")) + '</small><b id="pc8cd">' + hms(np.left) + "</b></span></span>" +
      '<span class="pc8-go">' + esc(t("xtTimes")) + " " + ic("arrow") + "</span></button>";
  }
  function daysBetween(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  function ramadanStatus(todayStr) {
    var R = V8D.ramadan, ds = daysBetween(todayStr, R.start), de = daysBetween(todayStr, R.eid);
    if (ds > 0) return { phase: "before", n: ds };
    if (de > 0) return { phase: "during", n: daysBetween(R.start, todayStr) + 1, left: de };
    if (de === 0) return { phase: "eid", n: 0 };
    return { phase: "after", n: 0 };
  }
  function ramadanLine(s) {
    if (s.phase === "before") return v8tpl("v8RamIn", { n: v8num(s.n) });
    if (s.phase === "during") return v8tpl("v8RamDay", { n: v8num(s.n) });
    if (s.phase === "eid") return t("v8EidToday");
    return t("v8RamOver");
  }
  function homeTools8() {
    var ts = tasbihState(), rs = ramadanStatus(today());
    return '<div class="tools8">' +
      '<button class="tool8" data-act="nav" data-v="tasbih"><span class="t8i beads8" aria-hidden="true"><i></i><i></i><i></i></span><b>' + esc(t("v8Tasbih")) + "</b><span>" + esc(t("v8Today")) + " · " + v8num(ts.today) + "</span></button>" +
      '<button class="tool8 ram" data-act="nav" data-v="ramadan"><span class="t8i">' + ic("moon") + "</span><b>" + esc(t("v8Ramadan")) + "</b><span>" + esc(ramadanLine(rs)) + "</span></button></div>";
  }

  /* ---------------- tasbih ---------------- */
  var TASBIH_KEY = "fs-tasbih-v1";
  function tasbihState() {
    var s; try { s = JSON.parse(localStorage.getItem(TASBIH_KEY) || "null"); } catch (e) { s = null; }
    s = s || {};
    if (typeof s.life !== "number") s.life = 0;
    if (typeof s.today !== "number") s.today = 0;
    if ([33, 99, 100].indexOf(s.target) < 0) s.target = 33;
    if (typeof s.phrase !== "number" || !V8D.tasbih[s.phrase]) s.phrase = 0;
    if (typeof s.vib !== "boolean") s.vib = true;
    var td = today(); if (s.date !== td) { s.date = td; s.today = 0; }
    return s;
  }
  function tasbihSave(s) { try { localStorage.setItem(TASBIH_KEY, JSON.stringify(s)); } catch (e) {} }
  function tasbihRing(s) {
    var inCycle = s.life % s.target, R = 104, C = 2 * Math.PI * R, beads = "", n = s.target === 33 ? 33 : 33;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (i / n) * 2 * Math.PI, x = 120 + 104 * Math.cos(a), y = 120 + 104 * Math.sin(a);
      var lit = s.target === 33 ? i < inCycle : i < Math.round(inCycle / s.target * 33);
      beads += '<circle class="bd' + (lit ? " on" : "") + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i % 11 === 10 ? 6.2 : 5) + '"/>';
    }
    return '<svg class="tring" viewBox="0 0 240 240" aria-hidden="true"><circle class="ttrack" cx="120" cy="120" r="104"/>' + beads + "</svg>";
  }
  function tasbihPhraseHTML(s) {
    var p = V8D.tasbih[s.phrase];
    return '<div class="tar" dir="rtl" lang="ar">' + p.ar + "</div>" + (st.lang === "ko" ? '<div class="tkpr">(' + esc(p.kpr) + ")</div>" : "") +
      (st.lang === "ar" ? "" : '<div class="tmn">' + esc(L(p.m)) + "</div>");
  }
  VIEWS.tasbih = function () {
    var s = tasbihState(); tasbihSave(s);
    var inCycle = s.life % s.target;
    var h = subHead(t("v8Tasbih"));
    h += '<div class="tphr" role="tablist">' + V8D.tasbih.map(function (p, i) { return '<button class="tchip' + (i === s.phrase ? " on" : "") + '" data-act="tphrase" data-v="' + i + '" role="tab" aria-selected="' + (i === s.phrase) + '"><span dir="rtl" lang="ar">' + p.ar + "</span></button>"; }).join("") + "</div>";
    h += '<div class="tphrase card" id="tphrase">' + tasbihPhraseHTML(s) + "</div>";
    h += '<div class="seg ttarget" role="group" aria-label="' + esc(t("v8Target")) + '">' + [33, 99, 100].map(function (n) { return '<button data-act="ttarget" data-v="' + n + '" aria-pressed="' + (s.target === n) + '">' + v8num(n) + "</button>"; }).join("") + "</div>";
    h += '<button class="tring-btn" id="tringBtn" data-act="ttap" aria-label="' + esc(t("v8Tap")) + '">' + tasbihRing(s) +
      '<span class="tcount"><b id="tcycle">' + v8num(inCycle) + '</b><small id="ttgt">/ ' + v8num(s.target) + "</small><em>" + esc(t("v8Tap")) + "</em></span></button>";
    h += '<div class="tstats"><div><small>' + esc(t("v8Today")) + '</small><b id="ttoday">' + v8num(s.today) + '</b></div><div><small>' + esc(t("v8Life")) + '</small><b id="tlife">' + v8num(s.life) + '</b></div><div><small>' + esc(t("v8Rounds")) + '</small><b id="trounds">' + v8num(Math.floor(s.life / s.target)) + "</b></div></div>";
    h += '<div class="tacts"><button class="btn sm ghost" data-act="tvib" aria-pressed="' + s.vib + '">' + esc(t("v8Vibe")) + " · " + esc(s.vib ? t("v8On") : t("v8Off")) + '</button><button class="btn sm ghost" data-act="treset">' + ic("redo") + " " + esc(t("v8ResetCycle")) + "</button></div>";
    h += '<button class="remind jump8" style="width:100%;text-align:left" data-act="game" data-v="jump"><img class="rimg" src="art/game-jump.webp" alt=""><span class="grow"><b>' + esc(t("v8JumpGo")) + "</b><p>" + esc(t("gmJumpS")) + '</p></span><span class="go">' + ic("arrow") + "</span></button>";
    h += '<p class="small muted center" style="margin-top:12px">' + esc(t("v8TasbihNote")) + "</p>";
    return h;
  };
  function tasbihRefresh(s, pop) {
    var btn = gid("tringBtn"); if (!btn) return;
    var svg = btn.querySelector(".tring"); if (svg) svg.outerHTML = tasbihRing(s);
    var c = gid("tcycle"); if (c) { c.textContent = v8num(s.life % s.target); if (pop) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); } }
    var g = gid("ttgt"); if (g) g.textContent = "/ " + v8num(s.target);
    var a = gid("ttoday"); if (a) a.textContent = v8num(s.today);
    var b = gid("tlife"); if (b) b.textContent = v8num(s.life);
    var r = gid("trounds"); if (r) r.textContent = v8num(Math.floor(s.life / s.target));
  }

  /* ---------------- Ramadan 2027 ---------------- */
  var RAM_KEY = "fs-ramadan-2027";
  function ramChecks() { try { return JSON.parse(localStorage.getItem(RAM_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function ramSave(o) { try { localStorage.setItem(RAM_KEY, JSON.stringify(o)); } catch (e) {} }
  function ramDate(i) { return addDays(V8D.ramadan.start, i); }
  function dateLabel(ymd) {
    var d = parse(ymd), lg = st.lang === "bn" ? "bn-BD" : st.lang === "id" ? "id-ID" : st.lang === "ur" ? "ur" : st.lang === "ar" ? "ar" : st.lang;
    try { return new Intl.DateTimeFormat(lg, { month: "short", day: "numeric", weekday: "short" }).format(d); } catch (e) { return ymd; }
  }
  VIEWS.ramadan = function () {
    var R = V8D.ramadan, loc = curLoc(), now = new Date(), zone = locZone(loc), z = zoneClock(zone, now), M = st.method || "MWL";
    var rs = ramadanStatus(today()), checks = ramChecks(), done = 0;
    var h = subHead(t("v8RamadanTitle"));
    h += '<div class="ram-hero"><div class="rh-k">' + ic("moon") + " " + esc(t("v8RamadanTitle")) + " · " + v8num(R.year) + " AH</div>" +
      '<div class="rh-n">' + esc(ramadanLine(rs)) + "</div>" +
      '<div class="rh-row"><span><small>' + esc(t("v8RamStart")) + "</small><b>" + esc(dateLabel(R.start)) + ", 2027</b></span><span><small>" + esc(t("v8Eid")) + "</small><b>" + esc(dateLabel(R.eid)) + ", 2027</b></span></div>" +
      '<div class="rh-city">' + ic("pin") + esc(locName(loc)) + " · " + esc(METHODS[M].n) + "</div></div>";
    h += '<p class="small muted ram-note">' + esc(t("v8MoonNote")) + (R.src ? " " + srcLink(R.src) : "") + "</p>";
    h += '<div class="sect"><div class="sect-h"><h3>' + esc(t("v8Timetable")) + '</h3><span class="pill" id="ramDone"></span></div><p class="small muted" style="margin-bottom:8px">' + esc(t("v8TableNote")) + "</p>";
    h += '<div class="rtable" role="table"><div class="rrow rh" role="row"><span>#</span><span>' + esc(t("v8Date")) + "</span><span>" + esc(t("v8Suhoor")) + "</span><span>" + esc(t("v8Iftar")) + "</span><span>" + esc(t("v8Fasted")) + "</span></div>";
    var td = today();
    for (var i = 0; i < R.days; i++) {
      var ymd = ramDate(i), dd = parse(ymd), pt = prayerTimes(dd, loc.lat, loc.lng, zone ? zoneOffset(zone, dd) : -dd.getTimezoneOffset() / 60, M);
      var on = !!checks[ymd]; if (on) done++;
      h += '<div class="rrow' + (ymd === td ? " now" : "") + (on ? " ok" : "") + '" role="row"><span>' + v8num(i + 1) + "</span><span>" + esc(dateLabel(ymd)) + "</span><time>" + fmtH(pt.fajr) + "</time><time>" + fmtH(pt.maghrib) + "</time>" +
        '<span><button class="rchk" data-act="ramchk" data-v="' + ymd + '" aria-pressed="' + on + '" aria-label="' + esc(t("v8Fasted")) + " " + (i + 1) + '">' + ic("check") + "</button></span></div>";
    }
    h += "</div></div>";
    h += '<div class="loc" style="margin-top:14px"><button class="btn sm ghost" data-act="nav" data-v="times">' + ic("pin") + " " + esc(t("v8ChangeCity")) + "</button></div>";
    h += trustHTML();
    setTimeout(function () { var e = gid("ramDone"); if (e) e.textContent = v8num(done) + " / " + R.days; }, 0);
    return h;
  };

  /* ---------------- guide recitations + verified Quran audio ---------------- */
  function guideRecHTML(k) {
    var list = V8D.guideRec[k]; if (!list || !list.length) return "";
    var h = '<div class="grec"><div class="grec-h">' + esc(k === "recite" ? t("v8ListenQuran") : t("v8Recite")) + "</div>";
    list.forEach(function (p, i) {
      if (p.surah) {
        var Q = qCore(), vs = Q && Q.surahs && Q.surahs[p.surah] ? Q.surahs[p.surah].verses : [];
        h += '<div class="gsurah"><b>' + esc(L(p.label)) + "</b>" + vs.map(function (v) {
          return '<div class="gav"><span class="gan">' + v8num(v.n) + '</span><div class="ar" dir="rtl" lang="ar">' + v.ar + "</div>" + (st.lang === "ko" && v.pron_ko ? '<div class="tr kpr">(' + esc(v.pron_ko) + ")</div>" : "") + "</div>";
        }).join("");
        if (p.audio) h += '<div class="gaud"><button class="btn sm gold" data-act="gaudio" data-v="' + k + i + '">' + ic("play", "fill") + ' <span>' + esc(t("v8Play")) + '</span></button><small>' + esc(t("v8AudioBy")) + '</small><audio id="gaud' + k + i + '" preload="none" src="' + esc(p.audio) + '"></audio></div>';
        h += "</div>";
      } else {
        h += '<div class="verse phrase">' + (p.parts || [p.ar]).map(function (a) { return '<div class="ar" dir="rtl" lang="ar">' + a + "</div>"; }).join("") +
          (st.lang === "ko" ? '<div class="tr kpr">(' + esc(p.kpr) + ")</div>" : "") + (st.lang === "ar" ? "" : '<div class="mn">' + esc(L(p.m)) + "</div>") + "</div>";
      }
    });
    if (k !== "recite") h += '<p class="small muted gnoaud">' + esc(t("v8NoAudio")) + "</p>";
    return h + "</div>";
  }
  function stopGuideAudio() { document.querySelectorAll("audio[id^='gaud']").forEach(function (a) { try { a.pause(); } catch (e) {} }); }

  /* live countdown tick (home card + times screen) */
  var tick8 = null;
  function tickStart() {
    if (tick8) clearInterval(tick8);
    tick8 = setInterval(function () {
      if (route.name !== "home" && route.name !== "times") { clearInterval(tick8); tick8 = null; return; }
      var cd = gid("pc8cd");
      if (cd) { var loc = curLoc(), np = nextPrayer(loc, new Date()); cd.textContent = hms(np.left); var at = gid("pc8at"); if (at) at.textContent = fmtH(np.at); var hj = gid("pc8hij"); if (hj) hj.textContent = hijriForLoc(loc, new Date()); }
      var tc = gid("tbodyCd"); if (tc) { var l2 = curLoc(), n2 = nextPrayer(l2, new Date()); tc.textContent = hms(n2.left); }
    }, 1000);
  }
  function cityOptions(loc) {
    var order = [], groups = {};
    CITIES.forEach(function (c, i) { if (!groups[c.c]) { groups[c.c] = []; order.push(c.c); } groups[c.c].push(i); });
    return order.map(function (cc) {
      return '<optgroup label="' + esc(t("v8c_" + cc)) + '">' + groups[cc].map(function (i) { return '<option value="' + i + '"' + (loc.city === i ? " selected" : "") + ">" + esc(L(CITIES[i].n)) + "</option>"; }).join("") + "</optgroup>";
    }).join("");
  }
  /* ------------------------------------------------------------ router */
  var route = { name: "home", params: {} };
  /* v5: look up elements inside the current screen only (an outgoing screen can linger ~330ms during transitions) */
  function gid(id) { var cur = $view.lastElementChild; var e = cur && cur.querySelector("#" + id); return e || (cur ? null : document.getElementById(id)); }
  function go(name, params, dir) {
    if (route.name === "times" && name !== "times") stopCompass();
    if (route.name === "guide" && name !== "guide") stopGuideAudio();
    route = { name: name, params: params || {} };
    var el = document.createElement("section"); el.className = "screen in-" + (dir || "fade"); el.setAttribute("data-view", name);
    el.innerHTML = VIEWS[name](route.params);
    /* v5: retire every earlier screen (rapid navigation can leave more than one behind) */
    Array.prototype.slice.call($view.children).forEach(function (old) {
      if (!old.hasAttribute("data-view") && / out-/.test(old.className)) return;
      old.className = "screen out-" + (dir || "fade"); old.removeAttribute("data-view"); setTimeout(function () { old.remove(); }, 330);
    });
    $view.appendChild(el);
    var showTabs = TABS.indexOf(name) >= 0;
    $tabs.hidden = !showTabs; document.body.classList.toggle("has-tabs", showTabs);
    renderTabs();
    if (name === "lesson") drawCard(null);
    if (name === "quiz") drawQ();
    if (name === "guide") drawGuide();
    if (name === "home" || name === "times") tickStart();
    if (name === "surah") { var Q0 = qCore(); if (QR.surahId !== "kursi" && !(Q0 && Q0.surahs && Q0.surahs[QR.surahId])) fetchLiveSurah(QR.surahId); else drawSurah(); }
    var ring = el.querySelector(".ring .val");
    if (ring) setTimeout(function () { ring.style.strokeDashoffset = ring.getAttribute("data-to"); }, 250);
    document.title = appName();
  }
  function renderTabs() {
    $tabs.innerHTML = [["home", "home", "today"], ["quran", "book", "qrTab"], ["library", "lib", "library"], ["progress", "chart", "record"], ["settings", "gear", "settings"]].map(function (x) {
      return '<button data-act="tab" data-v="' + x[0] + '" ' + (route.name === x[0] ? 'aria-current="page"' : "") + ">" + ic(x[1]) + "<span>" + esc(t(x[2])) + "</span></button>"; }).join("");
  }
  var darkMQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function applyTheme() {
    var dark = st.theme === "dark" || (st.theme !== "light" && darkMQ && darkMQ.matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", dark ? "#0d1715" : "#f5f1e9");
  }
  if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener("change", function () { applyTheme(); });
  var LANG_NAMES = { ko: "한국어", en: "English", bn: "বাংলা", id: "Bahasa Indonesia", ur: "اردو", ar: "العربية" };
  function phrasePron(f) {
    if (st.lang === "ko" || !isXL()) return f.kpr;
    if (st.lang === "ar") return "";
    var P2 = window.PRON && window.PRON[st.lang];
    return (P2 && P2[f.kpr]) || f.kpr;
  }
  function applyDir() {
    var r = document.documentElement;
    r.lang = st.lang; r.dir = RTL_LANGS[st.lang] ? "rtl" : "ltr";
    r.setAttribute("data-lang", st.lang);
  }
  function betaTransHTML() {
    if (!isXL()) return "";
    return '<p class="beta-tr"><button class="fb-link" data-act="feedback" data-v="settings">' + ic("flag2") + "<span>" + esc(t("xBetaTr")) + "</span></button></p>";
  }
  function applySize() { document.documentElement.setAttribute("data-size", st.size); applyDir(); applyTheme(); }
  function toast(msg) { var m = document.createElement("div"); m.className = "notice"; m.style.cssText = "position:absolute;left:18px;right:18px;bottom:84px;z-index:40;text-align:center;pointer-events:none;animation:inFade .25s both"; m.textContent = msg; document.querySelector(".phone").appendChild(m); setTimeout(function () { m.remove(); }, 2200); }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var a = b.getAttribute("data-act"), v = b.getAttribute("data-v");
    switch (a) {
      case "tab": go(v, {}, route.name === "result" || route.name === "lesson" || route.name === "quiz" ? "back" : "fade"); break;
      case "lang": if (ALL_LANGS.indexOf(v) < 0) break; st.lang = v; save(); applySize(); go(route.name, route.params, "fade"); break;
      case "size": st.size = v; save(); applySize(); go(route.name, route.params, "fade"); break;
      case "theme": st.theme = v; save(); applyTheme(); go(route.name, route.params, "fade"); break;
      case "ob": go("onboarding", { step: +v }, "fwd"); break;
      case "persona": st.persona = +v; save(); go("onboarding", { step: 2 }, "fwd"); break;
      case "obfinish": st.onboarded = true; save(); go("home", {}, "fade"); break;
      case "replay": go("onboarding", { step: 0 }, "fwd"); break;
      case "lesson": go("lesson", { day: +v, review: b.getAttribute("data-review") === "1" }, "fwd"); break;
      case "lclose": go("home", {}, "back"); break;
      case "lprev": if (LS.i > 0) { LS.i--; drawCard("back"); } break;
      case "lnext": if (LS.i < DAYS[LS.day - 1].cards.length - 1) { LS.i++; drawCard("fwd"); } else { lessonBonus(LS.day); go("quiz", { day: LS.day }, "fwd"); } break;
      case "quiz": go("quiz", { day: +v }, "fwd"); break;
      case "pick": pick(+v); break;
      case "qnext": {
        var d = DAYS[QS.day - 1];
        if (QS.i < d.quiz.length - 1) { QS.i++; QS.picked = null; drawQ(); }
        else { complete(QS.day, QS.score); go("result", { day: QS.day, score: QS.score }, "fwd"); }
        break; }
      case "qtab": QR.filter = v; document.querySelectorAll(".qtab").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-v") === v); }); var qd = document.querySelector('.screen[data-view="quran"] #qdir') || gid("qdir"); if (qd) qd.innerHTML = renderQuranList(); break;
      case "qopen": go("surah", { id: v === "kursi" ? "kursi" : +v }, "fwd"); break;
      case "qbm": { var qs2 = qstate(); qs2.bm[v] = qs2.bm[v] ? 0 : 1; if (!qs2.bm[v]) delete qs2.bm[v]; save(); drawSurah(); break; }
      case "qfont": { var qs3 = qstate(); qs3.font = v; save(); drawSurah(); break; }
      case "qpron": { var qs4 = qstate(); qs4.pron = !qs4.pron; save(); drawSurah(); break; }
      case "qplay": {
        var au = gid("qaudio"), pb = gid("qplayBtn");
        if (!au || !pb) break;
        if (au.paused) { au.play().catch(function () {}); pb.querySelector("span").textContent = t("qrAudioPause"); au.onended = function () { if (gid("qplayBtn")) gid("qplayBtn").querySelector("span").textContent = t("qrAudioPlay"); }; }
        else { au.pause(); pb.querySelector("span").textContent = t("qrAudioPlay"); }
        break;
      }
      case "qretry": if (QR.surahId && QR.surahId !== "kursi") fetchLiveSurah(QR.surahId); break;
      case "nav": go(v, { reset: v === "guide" }, "fwd"); break;
      case "gquiz": go("gquiz", {}, "fwd"); setTimeout(drawGQ, 0); break;
      case "gpick": gpick(+v); break;
      case "gnextq": if (GQ.i < GQ.items.length - 1) { GQ.i++; drawGQ(); } else go("gresult", { got: GQ.got, tk: GQ.tkGot || 0, n: GQ.items.length }, "fwd"); break;
      case "gclose": go("games", {}, "back"); break;
      case "game": { var gm = gamesList().filter(function (x) { return x.id === v; })[0], gs = gstate(); if (!gm || (gm.need > 0 && gs.earned < gm.need)) break;
        if (gm.cost && gs.tk < gm.cost) { toast(t("gmNeedTk")); break; } writePool(); save(); location.href = "games/" + v + "/index.html?lang=" + encodeURIComponent(st.lang); break; }
      case "back": go("home", {}, "back"); break;
      case "gcat": GL.cat = v; document.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-v") === v); }); gid("glist").innerHTML = glossList(); break;
      case "gnext": if (GS.i < X.guide.length - 1) { GS.i++; GS.dir = "fwd"; drawGuide(); } else { st.guideDone = true; save(); go("home", {}, "back"); } break;
      case "gprev": if (GS.i > 0) { GS.i--; GS.dir = "back"; drawGuide(); } break;
      case "geo": {
        if (!navigator.geolocation) { toast(t("xtLocFail")); break; }
        toast(t("xtLocating"));
        navigator.geolocation.getCurrentPosition(function (pos) {
          st.loc = { lat: pos.coords.latitude, lng: pos.coords.longitude, name: st.lang === "ko" ? "내 위치" : isXL() ? t("xMyLoc") : "My location", city: null }; save(); refreshTimes();
        }, function () { toast(t("xtLocFail")); }, { timeout: 10000, maximumAge: 600000 });
        break; }
      case "compass": {
        if (compassOn) { stopCompass(); refreshTimes(); break; }
        var startC = function () { compassOn = true; window.addEventListener("deviceorientationabsolute", onOrient); window.addEventListener("deviceorientation", onOrient); refreshTimes();
          setTimeout(function () { if (compassOn && heading == null) { var n = gid("cnote"); if (n) n.textContent = t("xtNoCompass"); } }, 1500); };
        if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") DeviceOrientationEvent.requestPermission().then(function (r) { if (r === "granted") startC(); }).catch(function () {});
        else startC();
        break; }
      case "feedback": openFeedback(v); break;
      case "ttap": {
        var ts = tasbihState(); ts.life++; ts.today++; tasbihSave(ts);
        var cyc = ts.life % ts.target === 0;
        if (ts.vib && navigator.vibrate) { try { navigator.vibrate(cyc ? [30, 40, 30] : 12); } catch (e) {} }
        tasbihRefresh(ts, true); if (cyc) toast(v8tpl("v8CycleDone", { n: v8num(ts.target) }));
        break; }
      case "tphrase": { var tp = tasbihState(); tp.phrase = +v; tasbihSave(tp); go("tasbih", {}, "fade"); break; }
      case "ttarget": { var tt = tasbihState(); tt.target = +v; tasbihSave(tt); go("tasbih", {}, "fade"); break; }
      case "tvib": { var tv = tasbihState(); tv.vib = !tv.vib; tasbihSave(tv); go("tasbih", {}, "fade"); break; }
      case "treset": { var tr = tasbihState(); tr.life -= tr.life % tr.target; tasbihSave(tr); tasbihRefresh(tr, false); break; }
      case "ramchk": { var rc = ramChecks(); if (rc[v]) delete rc[v]; else rc[v] = 1; ramSave(rc); var sy = document.querySelector(".screen[data-view]"); var top0 = sy ? sy.scrollTop : 0; go("ramadan", {}, "fade");
        var sy2 = document.querySelector(".screen[data-view]"); if (sy2) sy2.scrollTop = top0; break; }
      case "gaudio": {
        var ga = gid("gaud" + v); if (!ga) break;
        document.querySelectorAll("audio[id^='gaud']").forEach(function (o) { if (o !== ga) { o.pause(); } });
        document.querySelectorAll('[data-act="gaudio"] span').forEach(function (sp) { sp.textContent = t("v8Play"); });
        var spn = b.querySelector("span");
        if (ga.paused) {
          if (ga.ended) ga.currentTime = 0;
          ga.play().then(function () { if (spn) spn.textContent = t("v8Pause"); }).catch(function () { toast(t("v8AudioFail")); });
          ga.onended = function () { if (spn) spn.textContent = t("v8Play"); };
        } else { ga.pause(); if (spn) spn.textContent = t("v8Play"); }
        break; }
      case "resetask": { var m = document.createElement("div"); m.className = "modal"; m.id = "modal"; m.innerHTML = '<div class="card center"><h2>' + esc(t("resetAsk")) + '</h2><p class="muted" style="margin:8px 0 16px">' + esc(t("resetBody")) + '</p><div class="stack"><button class="btn ghost" data-act="modalno">' + esc(t("cancel")) + '</button><button class="btn danger" style="background:var(--wrong)" data-act="resetyes">' + esc(t("confirm")) + "</button></div></div>"; document.querySelector(".phone").appendChild(m); break; }
      case "modalno": document.getElementById("modal").remove(); break;
      case "resetyes": { var keep = { lang: st.lang, size: st.size, theme: st.theme }; st = defaults(); st.lang = keep.lang; st.size = keep.size; st.theme = keep.theme; st.onboarded = true; save(); document.getElementById("modal").remove(); go("settings", {}, "fade"); toast(t("resetDone")); break; }
    }
  });
  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "gq") { GL.q = e.target.value; var g = gid("glist"); if (g) g.innerHTML = glossList(); }
  });
  document.addEventListener("change", function (e) {
    var el = e.target, a = el && el.getAttribute && el.getAttribute("data-act");
    if (a === "city" && el.value !== "") { var c = CITIES[+el.value]; st.loc = { lat: c.lat, lng: c.lng, name: L(c.n), city: +el.value }; if (c.m && METHODS[c.m]) st.method = c.m; save(); refreshTimes(); }
    if (a === "method") { st.method = el.value; save(); refreshTimes(); }
  });
  /* swipe between lesson cards */
  var sx = null;
  document.addEventListener("touchstart", function (e) { sx = route.name === "lesson" ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (sx === null || route.name !== "lesson") return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) < 60) return; var fwd = RTL_LANGS[st.lang] ? dx > 0 : dx < 0; var tgt = document.querySelector(fwd ? "#lnext" : "#lprev"); if (tgt) tgt.click();
  }, { passive: true });

  /* ------------------------------------------------------------ boot */
  applySize();
  document.addEventListener("input", function (e) { if (e.target && e.target.id === "qsearch") { QR.q = e.target.value; var qd = document.querySelector('.screen[data-view="quran"] #qdir') || gid("qdir"); if (qd) qd.innerHTML = renderQuranList(); } });
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch(function () {});
  loadVideos().then(function () {
    if (route.name === "home" && $view.firstElementChild && $view.firstElementChild.getAttribute("data-view") === "home") go("home", {}, "fade");
  });
  var bootHash = location.hash; if (bootHash && history.replaceState) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
  if (st.onboarded && bootHash === "#games") go("games", {}, "fade");
  else if (st.onboarded && bootHash === "#games-quiz") { go("gquiz", {}, "fade"); setTimeout(drawGQ, 0); }
  else go(st.onboarded ? "home" : "onboarding", { step: 0 }, "fade");
  window.addEventListener("hashchange", function () { var hs = location.hash; if (!st.onboarded || (hs !== "#games" && hs !== "#games-quiz")) return; try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} if (hs === "#games") go("games", {}, "fade"); else { go("gquiz", {}, "fade"); setTimeout(drawGQ, 0); } });
  window.__fs = { state: function () { return st; }, go: go, gq: function () { return GQ; } };
})();

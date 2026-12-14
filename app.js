/* First Steps (working title) — phase-1 MVP prototype. Vanilla JS, no build step. */
(function () {
  "use strict";
  var CFG = window.APP_CONFIG, DAYS = window.CONTENT.days;
  var TOTAL = DAYS.length;
  var $view = document.getElementById("view"), $tabs = document.getElementById("tabs");

  /* ------------------------------------------------------------ icons */
  var P = {
    star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    pillars: '<path d="M3 9l9-5 9 5z"/><path d="M6 20V10M10 20V10M14 20V10M18 20V10M4 20h16"/>',
    heart: '<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
    steps: '<path d="M3 20h6v-4h4v-4h4V8h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    mat: '<path d="M6 3h12v18H6z"/><path d="M9 21V11a3 3 0 0 1 6 0v10"/>',
    quran: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    one: '<path d="M9 8l3-4v16M8 20h8"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    lib: '<path d="M5 4h4v16H5zM11 4h4v16h-4zM17 6l3 .8-3.6 13.2-3-.8z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/>',
    seed: '<path d="M12 20v-8M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
    ques: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
    redo: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'
  };
  function ic(name, cls) { return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.star) + "</svg>"; }
  var FIG = {
    stand: '<circle class="hd" cx="40" cy="14" r="7"/><path d="M40 23v28M40 29l-8 14M40 29l8 14M40 51l-5 22M40 51l5 22"/>',
    ruku: '<circle class="hd" cx="70" cy="40" r="7"/><path d="M28 40h35M28 40l-3 34M28 40l5 34M54 40l-8 20"/>',
    sujud: '<circle class="hd" cx="66" cy="62" r="7"/><path d="M26 66h22M48 66L32 50M32 50l24 10M56 62l6 4M8 74h66"/>',
    sit: '<circle class="hd" cx="38" cy="14" r="7"/><path d="M38 23v28M38 30l12 20M38 51l18 12M56 63l-26 6M8 74h66"/>'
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
      nextLesson: "다음 레슨 미리 하기", allDone: "한 주 완주!", allDoneSub: "첫 번째 주를 마쳤어요. 다음 주 레슨은 감수를 거쳐 준비하고 있어요. 그동안 보관함에서 복습해 보세요.",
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
      language: "언어", textSize: "글자 크기", sizeS: "작게", sizeM: "보통", sizeL: "크게",
      about: "앱 정보", reset: "진행 기록 지우기", resetAsk: "정말 지울까요?", resetBody: "끝낸 레슨, 퀴즈 기록, 연속 기록이 모두 사라져요. 되돌릴 수 없어요.",
      cancel: "취소", confirm: "지우기", replayIntro: "소개 다시 보기", version: "버전", working: "임시 이름이에요. 정식 이름은 아직 정해지지 않았어요.",
      sourcesTitle: "출처와 감수", sourcesBody: "쿠란 영어 번역은 quran.com의 The Clear Quran(Dr. Mustafa Khattab), 하디스는 sunnah.com 번역을 쓰고, 아랍어 본문은 quran.com에서 가져온 그대로예요. 한국어 뜻풀이와 로마자 발음은 비공식이며 감수 중이에요.",
      resetDone: "기록을 지웠어요.", prototype: "프로토타입", lessonDoneSmall: "완료", locked: "잠김", quizReview: "퀴즈 다시", open: "열기", verses: "구절"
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
      nextLesson: "Start the next lesson now", allDone: "Week 1 complete!", allDoneSub: "You finished the first week. Next week's lessons are being prepared and reviewed. Meanwhile, revisit anything in the Library.",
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
      language: "Language", textSize: "Text size", sizeS: "Small", sizeM: "Medium", sizeL: "Large",
      about: "About", reset: "Reset my progress", resetAsk: "Erase everything?", resetBody: "Finished lessons, quiz records and your streak will be removed. This cannot be undone.",
      cancel: "Cancel", confirm: "Erase", replayIntro: "Replay the intro", version: "Version", working: "This is a working title. The final name has not been chosen.",
      sourcesTitle: "Sources and review", sourcesBody: "English Qur'an translation: The Clear Quran (Dr. Mustafa Khattab) on quran.com; hadith from sunnah.com translations; Arabic text is taken as-is from quran.com. Korean glosses and transliterations are unofficial and under review.",
      resetDone: "Progress erased.", prototype: "Prototype", lessonDoneSmall: "Done", locked: "Locked", quizReview: "Retake quiz", open: "Open", verses: "verses"
    }
  };

  /* ------------------------------------------------------------ state */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmt(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return fmt(d); }
  var qs = new URLSearchParams(location.search);
  function today() { var o = qs.get("today"); return /^\d{4}-\d{2}-\d{2}$/.test(o || "") ? o : fmt(new Date()); }

  function defaults() {
    var nl = (navigator.language || "ko").toLowerCase();
    return { lang: nl.indexOf("ko") === 0 ? "ko" : "en", onboarded: false, persona: null, size: "m", done: {}, active: [], bestStreak: 0, answered: 0, correct: 0 };
  }
  function load() {
    try { var raw = localStorage.getItem(CFG.storageKey); if (raw) { var o = JSON.parse(raw); var d = defaults(); for (var k in d) if (!(k in o)) o[k] = d[k]; return o; } } catch (e) {}
    return defaults();
  }
  var st = load();
  function save() { try { localStorage.setItem(CFG.storageKey, JSON.stringify(st)); } catch (e) {} }
  function L(o) { return o == null ? "" : (typeof o === "object" && !Array.isArray(o) && ("ko" in o || "en" in o) ? (o[st.lang] != null ? o[st.lang] : o.ko) : o); }
  function t(k) { var v = T[st.lang][k]; return v === undefined ? T.ko[k] : v; }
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
  var videos = null, videoErr = false;
  function loadVideos() {
    return fetch(CFG.videosFile, { cache: "no-cache" }).then(function (r) { return r.json(); })
      .then(function (j) { videos = j.videos || []; }).catch(function () { videoErr = true; videos = []; });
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
    return '<div class="quote"><span class="lab">' + (st.lang === "ko" ? "영어 원문 (출처 번역)" : "English text (source translation)") + "</span><q>" + esc(q.en) + "</q>" + srcLink({ label: q.ref, url: q.url }) + "</div>";
  }
  function cardHTML(c, day, idx, total) {
    var h = '<div class="bubble">' + ic(c.ico) + "</div>";
    h += '<div class="row" style="margin-top:12px;flex-wrap:wrap;gap:8px"><span class="pill">' + esc(t("dayN")(day.id)) + " · " + (idx + 1) + "/" + total + "</span>" + (c.review ? tag() : "") + "</div>";
    h += "<h2>" + esc(L(c.h)) + "</h2>";
    if (c.p) L(c.p).forEach(function (p) { h += "<p>" + esc(p) + "</p>"; });
    if (c.list) { var tg = c.ordered ? "ol" : "ul"; h += "<" + tg + ">" + L(c.list).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + tg + ">"; }
    if (c.times) h += '<div class="times">' + c.times.map(function (x) {
      var col = { fajr: "#8fb4d9", dhuhr: "#f0d36b", asr: "#e8b04b", maghrib: "#e07b4f", isha: "#3d4f7c" }[x.k];
      return '<div><i style="background:' + col + '"></i><b>' + esc(L(x.n)) + '</b><span class="muted">' + esc(L(x.t)) + "</span></div>"; }).join("") + "</div>";
    if (c.figs) h += '<div class="figs">' + c.figs.map(function (f) { return '<div class="fig"><svg viewBox="0 0 80 80" role="img" aria-label="' + esc(L(f.n)) + '">' + FIG[f.k] + "</svg>" + esc(L(f.n)) + "</div>"; }).join("") + "</div>";
    if (c.verses) h += c.verses.map(verseHTML).join("");
    if (c.table) h += '<table class="tbl">' + c.table.map(function (r) { return '<tr><td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(L(r.n)) + "</a></td><td>" + r.c + " " + esc(t("verses")) + "</td></tr>"; }).join("") + "</table>";
    h += quoteBlock(c.quote) + quoteBlock(c.quote2);
    if (c.src) h += '<p class="small" style="margin-top:10px">' + esc(t("source")) + ": " + srcLink(c.src) + "</p>";
    if (c.note) h += '<div class="note">' + esc(L(c.note)) + "</div>";
    return h;
  }
  function verseHTML(v) {
    return '<div class="verse"><span class="key">' + esc(v.key) + '</span><div class="ar" dir="rtl" lang="ar">' + v.ar + '</div><div class="tr">' + esc(v.tr) + "</div>" +
      (st.lang === "ko" ? '<div class="mn">' + esc(v.ko) + '</div><div class="en">The Clear Quran: ' + esc(v.en) + "</div>" : '<div class="mn">' + esc(v.en) + '</div><div class="en">The Clear Quran · quran.com/' + esc(v.key.replace(":", "/")) + "</div>") + "</div>";
  }

  /* ------------------------------------------------------------ views */
  var VIEWS = {}, TABS = ["home", "library", "progress", "settings"];

  VIEWS.onboarding = function (p) {
    var step = p.step || 0, dots = '<div class="dotsnav">' + [0, 1, 2].map(function (i) { return '<i class="' + (i === step ? "on" : "") + '"></i>'; }).join("") + "</div>";
    if (step === 0) return '<div class="ob"><div class="center">' + '<img class="logo" src="icon-192.png" alt="">' +
      "<h1>" + esc(appName()) + '</h1><p class="muted" style="margin-top:6px">' + esc(L(CFG.tagline)) + "</p>" +
      '<div class="seg" style="margin:22px auto 0;max-width:260px"><button data-act="lang" data-v="ko" aria-pressed="' + (st.lang === "ko") + '">한국어</button><button data-act="lang" data-v="en" aria-pressed="' + (st.lang === "en") + '">English</button></div></div>' +
      '<div class="stack">' + dots + '<button class="btn gold" data-act="ob" data-v="1">' + esc(t("obStart")) + " " + ic("arrow") + '</button><p class="small muted center">' + esc(t("obWelcome")) + "</p></div></div>";
    if (step === 1) return '<div class="ob"><div class="stack"><h1 style="margin-top:20px">' + esc(t("obWho")) + '</h1><p class="muted">' + esc(t("obWhoSub")) + "</p>" +
      [1, 2, 3].map(function (n) { return '<button class="choice ' + (st.persona === n ? "sel" : "") + '" data-act="persona" data-v="' + n + '"><span class="bubble" style="width:44px;height:44px">' + ic(["", "seed", "ques", "redo"][n]) + "</span>" + esc(t("persona" + n)) + "</button>"; }).join("") +
      '</div><div class="stack">' + dots + '<button class="btn ghost" data-act="ob" data-v="2">' + esc(t("skip")) + "</button></div></div>";
    return '<div class="ob"><div class="stack"><h1 style="margin-top:20px">' + esc(t("obHow")) + "</h1>" +
      [["book", "how1"], ["check", "how2"], ["moon", "how3"]].map(function (x) { return '<div class="bul"><div class="bubble">' + ic(x[0]) + "</div><div><b>" + esc(t(x[1])) + '</b><p class="muted small">' + esc(t(x[1] + "s")) + "</p></div></div>"; }).join("") +
      '<div class="note">' + esc(t("disclaimer")) + '</div></div><div class="stack">' + dots + '<button class="btn gold" data-act="obfinish">' + esc(t("obGo")) + " " + ic("arrow") + "</button></div></div>";
  };

  VIEWS.home = function () {
    var cd = currentDay(), sc = streakCount(), h = "";
    var greet = st.persona ? t("greet" + st.persona) : esc(L(CFG.tagline));
    h += '<div class="top"><div class="brand"><img src="icon-192.png" alt=""><div><b>' + esc(appName()) + "</b><span>" + esc(greet) + '</span></div></div><div class="streak" title="' + esc(t("streak")) + '">' + ic("moon") + "<span>" + sc + "</span></div></div>";
    var la = lastActive(), gap = la && la < addDays(today(), -1) && cd <= TOTAL;
    if (gap) h += '<div class="notice" style="margin-bottom:12px"><b>' + esc(t("welcomeBack")) + "</b><br>" + esc(t("welcomeBackSub")(cd)) + "</div>";
    h += '<div class="card" style="margin-bottom:14px"><div class="row between" style="margin-bottom:8px"><h3>' + esc(t("weekProg")) + '</h3><span class="pill">' + doneCount() + "/" + TOTAL + '</span></div><div class="path">' +
      DAYS.map(function (d) { var s = st.done[d.id] ? "done" : (d.id === cd ? "now" : ""); return '<div class="node ' + s + '">' + (s === "done" ? ic("check") : d.id) + "</div>"; }).join("") + "</div></div>";
    if (cd > TOTAL) {
      h += '<div class="hero"><div class="kicker">' + esc(t("weekProg")) + "</div><h2>" + esc(t("allDone")) + "</h2><p>" + esc(t("allDoneSub")) + '</p><div class="ic">' + ic("trophy") + '</div><button class="btn gold" data-act="tab" data-v="library">' + esc(t("library")) + " " + ic("arrow") + "</button></div>";
    } else {
      var d = DAYS[cd - 1], doneT = doneToday();
      h += '<div class="hero"><div class="kicker">' + esc(doneT ? t("doneToday") : t("todayLesson")) + " · " + esc(t("dayN")(d.id)) + "</div><h2>" + esc(L(d.title)) + "</h2><p>" + esc(doneT ? t("doneTodaySub") : L(d.goal)) + '</p><div class="meta"><span>' + esc(t("min")) + " · " + d.cards.length + " " + esc(t("cards")) + " · " + esc(t("quizN")) + '</span></div><div class="ic">' + ic(d.icon === "mat" ? "mat" : d.icon) + '</div>' +
        '<button class="btn gold" data-act="lesson" data-v="' + d.id + '">' + esc(doneT ? t("nextLesson") : t("start")) + " " + ic("arrow") + "</button></div>";
    }
    var vd = Math.min(cd, TOTAL), v = videoFor(vd);
    h += '<div class="card" style="margin-top:14px"><div class="row between" style="margin-bottom:10px"><h3>' + esc(t("videoTitle")) + "</h3>" + (v && v.example ? '<span class="tag-ex">' + esc(t("example")) + "</span>" : "") + "</div>";
    if (v) h += '<a class="video" href="' + esc(v.url) + '" target="_blank" rel="noopener"><span class="play">' + ic("play", "fill") + '</span><span><b>' + esc(L(v.title)) + '</b><span class="muted small">' + esc(t("videoSub")) + " · " + esc(t("openVideo")) + "</span></span></a>";
    else h += '<p class="muted">' + esc(videoErr ? t("videoFail") : t("videoNone")) + "</p>";
    h += "</div>";
    return h;
  };

  var LS = null; /* lesson state {day, i} */
  VIEWS.lesson = function (p) {
    LS = { day: p.day, i: 0, review: !!p.review };
    var d = DAYS[p.day - 1];
    return '<div class="lhead"><button class="iconbtn" data-act="lclose" aria-label="close">' + ic("x") + '</button><div class="bar"><i id="lbar" style="width:0%"></i></div><span class="pill" id="lcnt"></span></div>' +
      '<div id="lbox" class="lcard"></div><div class="lfoot"><button class="btn ghost" id="lprev" data-act="lprev" aria-label="' + esc(t("prev")) + '">' + ic("back") + '</button><button class="btn" id="lnext" data-act="lnext"></button></div>';
  };
  function drawCard(dir) {
    var d = DAYS[LS.day - 1], n = d.cards.length, box = document.getElementById("lbox");
    box.className = "lcard " + (dir ? "swap-" + dir : "");
    box.innerHTML = cardHTML(d.cards[LS.i], d, LS.i, n);
    document.getElementById("lbar").style.width = ((LS.i + 1) / (n + 1) * 100) + "%";
    document.getElementById("lcnt").textContent = (LS.i + 1) + "/" + n;
    document.getElementById("lprev").style.visibility = LS.i === 0 ? "hidden" : "visible";
    var last = LS.i === n - 1, nb = document.getElementById("lnext");
    nb.innerHTML = esc(last ? t("startQuiz") : t("next")) + " " + ic("arrow");
    nb.className = "btn" + (last ? " gold" : "");
    document.querySelector(".screen").scrollTop = 0;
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
    var d = DAYS[QS.day - 1], q = d.quiz[QS.i], n = d.quiz.length, box = document.getElementById("qbox");
    document.getElementById("qbar").style.width = (QS.i / n * 100) + "%";
    document.getElementById("qcnt").textContent = QS.i + 1 + " / " + n;
    var opts = L(q.o), ord = QS.order[QS.i];
    box.innerHTML = '<div class="qwrap"><div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill gold">' + esc(t("quizHead")) + " · " + esc(t("dayN")(d.id)) + "</span>" + (q.review ? tag() : "") + '</div><div class="qtext">' + esc(L(q.q)) + '</div><div class="opts">' +
      ord.map(function (oi, pos) { return '<button class="opt" data-act="pick" data-v="' + oi + '"><span class="k">' + "ABCD"[pos] + "</span><span>" + esc(opts[oi]) + "</span></button>"; }).join("") + '</div><div id="qexp"></div></div>';
    document.querySelector(".screen").scrollTop = 0;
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
    document.getElementById("qexp").innerHTML = '<div class="exp"><div class="res ' + (ok ? "ok" : "bad") + '">' + esc(ok ? t("correct") : t("wrong")) + "</div><div>" + esc(L(q.e)) + '</div><div style="margin-top:8px" class="small">' +
      (q.src ? esc(t("source")) + ": " + srcLink(q.src) : '<span class="tag-review">' + esc(t("sourceNone")) + "</span>") + '</div></div><div style="margin-top:14px"><button class="btn ' + (last ? "gold" : "") + '" data-act="qnext">' + esc(last ? t("lessonDone") : t("next")) + " " + ic("arrow") + "</button></div>";
    var e = document.getElementById("qexp"); e.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  VIEWS.result = function (p) {
    var d = DAYS[p.day - 1], n = d.quiz.length, sc = p.score, sc0 = streakCount();
    var stars = ""; for (var i = 0; i < n; i++) stars += ic("star", i < sc ? "on fill" : "fill").replace("<svg", '<svg style="animation-delay:' + (0.15 * i + 0.2) + 's"');
    var nextD = p.day < TOTAL ? p.day + 1 : null, h = '<div class="center" style="padding-top:18px"><div class="emblem">' + ic(p.day === TOTAL ? "trophy" : "check") + "</div><h1>" + esc(p.day === TOTAL ? t("allDone") : t("lessonDone")) + '</h1><p class="muted" style="margin-top:6px">' + esc(t("dayN")(p.day) + " · " + L(d.title)) + '</p><div class="stars">' + stars + "</div><p><b>" + esc(t("scoreOf")(sc, n)) + '</b></p><p class="muted small" style="margin-top:6px">' + ic("moon").replace('class="i "', 'class="i " style="width:1em;height:1em;vertical-align:-.15em;color:var(--gold)"') + " " + esc(sc0 > 0 ? t("streakNow")(sc0) : t("streak0")) + "</p></div>";
    h += '<div class="stack" style="margin-top:22px">' + (nextD ? '<button class="btn gold" data-act="lesson" data-v="' + nextD + '">' + esc(t("nextDayBtn")) + " · " + esc(t("dayN")(nextD)) + " " + ic("arrow") + "</button>" : "") +
      '<button class="btn ' + (nextD ? "ghost" : "") + '" data-act="tab" data-v="home">' + esc(t("toHome")) + '</button><button class="btn ghost" data-act="quiz" data-v="' + p.day + '">' + ic("redo") + " " + esc(t("retry")) + "</button></div>";
    return h;
  };

  VIEWS.progress = function () {
    var sc = streakCount(), td = today(), h = "<h1>" + esc(t("record")) + "</h1>";
    h += '<div class="grid2" style="margin-top:14px"><div class="stat"><b>' + sc + "</b><span>" + esc(t("streak")) + '</span></div><div class="stat"><b>' + Math.max(st.bestStreak, sc) + "</b><span>" + esc(t("best")) + '</span></div><div class="stat"><b>' + doneCount() + "/" + TOTAL + "</b><span>" + esc(t("lessonsDone")) + '</span></div><div class="stat"><b>' + st.correct + "/" + st.answered + "</b><span>" + esc(t("correctTotal")) + "</span></div></div>";
    h += '<div class="card sect"><h3>' + esc(t("recent")) + '</h3><div class="dots">';
    for (var i = 13; i >= 0; i--) { var ds = addDays(td, -i), on = st.active.indexOf(ds) >= 0; h += '<div class="dot ' + (on ? "on" : "") + (i === 0 ? " today" : "") + '" title="' + ds + '">' + (on ? ic("check").replace('class="i "', 'class="i " style="width:60%;height:60%;stroke-width:3"') : parse(ds).getDate()) + "</div>"; }
    h += '</div><p class="muted small" style="margin-top:10px">' + esc(t("restNote")) + "</p></div>";
    h += '<div class="sect"><h3>' + esc(t("weekProg")) + '</h3><div class="list">' + DAYS.map(function (d) {
      var r = st.done[d.id]; return '<div class="litem ' + (r ? "" : "lock") + '"><div class="bubble">' + ic(r ? "check" : d.icon) + '</div><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + '</b><span class="muted small">' + (r ? esc(t("scoreOf")(r.best, d.quiz.length)) : esc(t("notYet"))) + "</span></div></div>"; }).join("") + "</div></div>";
    return h;
  };

  VIEWS.library = function () {
    var h = "<h1>" + esc(t("library")) + '</h1><div class="sect list" style="margin-top:12px"><h3>' + esc(t("finished")) + "</h3>";
    DAYS.forEach(function (d) {
      var r = st.done[d.id];
      if (r) h += '<div class="litem"><div class="bubble">' + ic(d.icon) + '</div><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + '</b><span class="muted small">' + esc(t("scoreOf")(r.best, d.quiz.length)) + '</span></div><button class="btn sm ghost" data-act="lesson" data-v="' + d.id + '" data-review="1">' + esc(t("open")) + "</button></div>";
      else h += '<div class="litem lock"><div class="bubble">' + ic("lock") + '</div><div class="grow"><b>' + esc(t("dayN")(d.id) + " · " + L(d.title)) + '</b><span class="muted small">' + esc(t("notYet")) + "</span></div></div>";
    });
    h += "</div>";
    var sur = [];
    DAYS.forEach(function (d) { if (st.done[d.id]) d.cards.forEach(function (c) { if (c.verses) sur.push({ d: d, c: c }); }); });
    if (sur.length) h += '<div class="sect"><h3>' + esc(t("surahCards")) + '</h3><p class="muted small" style="margin-bottom:6px">' + esc(t("surahCardsSub")) + "</p>" + sur.map(function (x) { return '<div class="card" style="margin-top:10px"><div class="row between"><b>' + esc(L(x.c.h)) + "</b>" + (x.c.review ? tag() : "") + "</div>" + x.c.verses.map(verseHTML).join("") + "</div>"; }).join("") + "</div>";
    h += '<div class="sect"><h3>' + esc(t("more")) + '</h3><a class="litem" style="text-decoration:none;color:inherit" href="https://jaehan9192.github.io/muslim-quiz-app/" target="_blank" rel="noopener"><div class="bubble">' + ic("ques") + '</div><div class="grow"><b>' + esc(t("quizApp")) + '</b><span class="muted small">' + esc(t("quizAppSub")) + "</span></div>" + ic("ext") + "</a></div>";
    return h;
  };

  VIEWS.settings = function () {
    return "<h1>" + esc(t("settings")) + '</h1><div class="sect card"><h3 style="margin-bottom:8px">' + esc(t("language")) + '</h3><div class="seg"><button data-act="lang" data-v="ko" aria-pressed="' + (st.lang === "ko") + '">한국어</button><button data-act="lang" data-v="en" aria-pressed="' + (st.lang === "en") + '">English</button></div>' +
      '<h3 style="margin:16px 0 8px">' + esc(t("textSize")) + '</h3><div class="seg">' + [["s", "sizeS"], ["m", "sizeM"], ["l", "sizeL"]].map(function (x) { return '<button data-act="size" data-v="' + x[0] + '" aria-pressed="' + (st.size === x[0]) + '">' + esc(t(x[1])) + "</button>"; }).join("") + "</div></div>" +
      '<div class="sect card"><h3>' + esc(t("sourcesTitle")) + '</h3><p class="small muted" style="margin-top:6px">' + esc(t("sourcesBody")) + '</p><p class="small muted" style="margin-top:8px">' + esc(t("disclaimer")) + "</p></div>" +
      '<div class="sect stack"><button class="btn ghost" data-act="replay">' + esc(t("replayIntro")) + '</button><button class="btn ghost danger" data-act="resetask">' + esc(t("reset")) + "</button></div>" +
      '<p class="center small muted" style="margin-top:22px"><b>' + esc(appName()) + "</b> · " + esc(t("prototype")) + " " + esc(CFG.version) + "<br>" + esc(t("working")) + "</p>";
  };

  /* ------------------------------------------------------------ router */
  var route = { name: "home", params: {} };
  function go(name, params, dir) {
    route = { name: name, params: params || {} };
    var el = document.createElement("section"); el.className = "screen in-" + (dir || "fade"); el.setAttribute("data-view", name);
    el.innerHTML = VIEWS[name](route.params);
    var old = $view.firstElementChild;
    if (old) { old.className = "screen out-" + (dir || "fade"); old.removeAttribute("data-view"); setTimeout(function () { old.remove(); }, 330); }
    $view.appendChild(el);
    var showTabs = TABS.indexOf(name) >= 0;
    $tabs.hidden = !showTabs; document.body.classList.toggle("has-tabs", showTabs);
    renderTabs();
    if (name === "lesson") drawCard(null);
    if (name === "quiz") drawQ();
    document.title = appName();
  }
  function renderTabs() {
    $tabs.innerHTML = [["home", "home", "today"], ["library", "lib", "library"], ["progress", "chart", "record"], ["settings", "gear", "settings"]].map(function (x) {
      return '<button data-act="tab" data-v="' + x[0] + '" ' + (route.name === x[0] ? 'aria-current="page"' : "") + ">" + ic(x[1]) + "<span>" + esc(t(x[2])) + "</span></button>"; }).join("");
  }
  function applySize() { document.documentElement.setAttribute("data-size", st.size); document.documentElement.lang = st.lang; }
  function toast(msg) { var m = document.createElement("div"); m.className = "notice"; m.style.cssText = "position:absolute;left:18px;right:18px;bottom:84px;z-index:40;text-align:center;animation:inFade .25s both"; m.textContent = msg; document.querySelector(".phone").appendChild(m); setTimeout(function () { m.remove(); }, 2200); }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var a = b.getAttribute("data-act"), v = b.getAttribute("data-v");
    switch (a) {
      case "tab": go(v, {}, route.name === "result" || route.name === "lesson" || route.name === "quiz" ? "back" : "fade"); break;
      case "lang": st.lang = v; save(); applySize(); go(route.name, route.params, "fade"); break;
      case "size": st.size = v; save(); applySize(); go(route.name, route.params, "fade"); break;
      case "ob": go("onboarding", { step: +v }, "fwd"); break;
      case "persona": st.persona = +v; save(); go("onboarding", { step: 2 }, "fwd"); break;
      case "obfinish": st.onboarded = true; save(); go("home", {}, "fade"); break;
      case "replay": go("onboarding", { step: 0 }, "fwd"); break;
      case "lesson": go("lesson", { day: +v, review: b.getAttribute("data-review") === "1" }, "fwd"); break;
      case "lclose": go("home", {}, "back"); break;
      case "lprev": if (LS.i > 0) { LS.i--; drawCard("back"); } break;
      case "lnext": if (LS.i < DAYS[LS.day - 1].cards.length - 1) { LS.i++; drawCard("fwd"); } else go("quiz", { day: LS.day }, "fwd"); break;
      case "quiz": go("quiz", { day: +v }, "fwd"); break;
      case "pick": pick(+v); break;
      case "qnext": {
        var d = DAYS[QS.day - 1];
        if (QS.i < d.quiz.length - 1) { QS.i++; QS.picked = null; drawQ(); }
        else { complete(QS.day, QS.score); go("result", { day: QS.day, score: QS.score }, "fwd"); }
        break; }
      case "resetask": { var m = document.createElement("div"); m.className = "modal"; m.id = "modal"; m.innerHTML = '<div class="card center"><h2>' + esc(t("resetAsk")) + '</h2><p class="muted" style="margin:8px 0 16px">' + esc(t("resetBody")) + '</p><div class="stack"><button class="btn ghost" data-act="modalno">' + esc(t("cancel")) + '</button><button class="btn danger" style="background:var(--wrong)" data-act="resetyes">' + esc(t("confirm")) + "</button></div></div>"; document.querySelector(".phone").appendChild(m); break; }
      case "modalno": document.getElementById("modal").remove(); break;
      case "resetyes": { var keep = { lang: st.lang, size: st.size }; st = defaults(); st.lang = keep.lang; st.size = keep.size; st.onboarded = true; save(); document.getElementById("modal").remove(); go("settings", {}, "fade"); toast(t("resetDone")); break; }
    }
  });
  /* swipe between lesson cards */
  var sx = null;
  document.addEventListener("touchstart", function (e) { sx = route.name === "lesson" ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (sx === null || route.name !== "lesson") return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) < 60) return; document.querySelector(dx < 0 ? "#lnext" : "#lprev").click();
  }, { passive: true });

  /* ------------------------------------------------------------ boot */
  applySize();
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch(function () {});
  loadVideos().then(function () {
    if (route.name === "home" && $view.firstElementChild && $view.firstElementChild.getAttribute("data-view") === "home") go("home", {}, "fade");
  });
  go(st.onboarded ? "home" : "onboarding", { step: 0 }, "fade");
  window.__fs = { state: function () { return st; }, go: go };
})();

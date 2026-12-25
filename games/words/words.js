/* First Steps Islam — Mini-Game #2: Arabic Word Match (6 languages, offline, halal) */
(function () {
  "use strict";

  var ALL_LANGS = ["ko", "en", "id", "bn", "ur", "ar"];
  var RTL = { ur: 1, ar: 1 };
  var qs = new URLSearchParams(location.search);
  var lang = (window.FSG && FSG.lang) || qs.get("lang") || "en";
  if (ALL_LANGS.indexOf(lang) < 0) lang = "en";

  document.documentElement.lang = lang;
  document.documentElement.dir = RTL[lang] ? "rtl" : "ltr";
  document.documentElement.setAttribute("data-lang", lang);

  var UI = {
    ko: {
      title: "오늘의 아랍어 짝맞추기",
      roundBadge: "라운드 {n} / {t}",
      stars: "별",
      streak: "연속",
      time: "시간",
      prompt: "아랍어 카드와 알맞은 뜻을 하나씩 눌러 짝을 맞춰요",
      noteInitHead: "한 걸음씩 익혀요",
      noteInitText: "짝을 맞히면 실생활에서 언제 쓰는지 짧은 안내가 나와요.",
      matchHead: "정답이에요! +{pts}★",
      missHead: "잠깐 쉬어가요",
      missText: "조금 달라요. 발음과 뜻을 천천히 보고 다시 골라볼까요?",
      roundClear: "라운드 {n} 완료!",
      allClear: "20개 단어 모두 완주했어요!",
      roundSub: "멋져요! 배운 단어장에 차곡차곡 저장됐어요.",
      allSub: "매일 쓰는 이슬람 핵심 아랍어 20개를 모두 익혔어요.",
      nextRound: "다음 라운드",
      playAgain: "처음부터 다시 풀기",
      wordbook: "배운 단어장",
      bookSub: "지금까지 모은 단어 {n} / 20",
      lockedNote: "라운드에서 짝을 맞추면 뜻과 쓰임새가 열려요.",
      toHub: "미니게임으로",
      rounds: ["1단계 · 인사와 감사", "2단계 · 일상의 표현", "3단계 · 자비와 배려", "4단계 · 예배와 빛", "5단계 · 신앙과 기둥"]
    },
    en: {
      title: "Arabic Word Match",
      roundBadge: "Round {n} / {t}",
      stars: "Stars",
      streak: "Combo",
      time: "Time",
      prompt: "Tap an Arabic word and its matching meaning",
      noteInitHead: "Learn one pair at a time",
      noteInitText: "Match a pair to see a warm one-line note on when it is used.",
      matchHead: "Nice match! +{pts}★",
      missHead: "Take a breath & try again",
      missText: "Not quite that pair—check the pronunciation and give it another tap.",
      roundClear: "Round {n} Complete!",
      allClear: "All 20 Words Mastered!",
      roundSub: "Great work! Every matched word is saved to your Wordbook.",
      allSub: "You matched all 20 essential daily Islamic Arabic words.",
      nextRound: "Next Round",
      playAgain: "Play Again",
      wordbook: "Words Learned",
      bookSub: "Collected {n} / 20 words",
      lockedNote: "Match this word in a round to unlock its usage note.",
      toHub: "Back to Mini-games",
      rounds: ["Round 1 · Greetings & Thanks", "Round 2 · Daily Expressions", "Round 3 · Mercy & Kindness", "Round 4 · Worship & Light", "Round 5 · Pillars & Faith"]
    },
    id: {
      title: "Cocokkan Kata Arab",
      roundBadge: "Ronde {n} / {t}",
      stars: "Bintang",
      streak: "Kombo",
      time: "Waktu",
      prompt: "Ketuk kartu kata Arab lalu ketuk arti yang sesuai",
      noteInitHead: "Belajar pelan-pelan",
      noteInitText: "Cocokkan pasangan kata untuk melihat catatan singkat penggunaannya.",
      matchHead: "Tepat sekali! +{pts}★",
      missHead: "Yuk coba lagi pelan-pelan",
      missText: "Belum pas—lihat cara bacanya sebentar lalu coba pilih lagi.",
      roundClear: "Ronde {n} Selesai!",
      allClear: "Semua 20 Kata Terkumpul!",
      roundSub: "Bagus sekali! Kata yang cocok langsung tersimpan di Buku Kata.",
      allSub: "Kamu sudah mengenal 20 kosakata Arab Islami sehari-hari.",
      nextRound: "Ronde Berikutnya",
      playAgain: "Main Lagi",
      wordbook: "Buku Kata",
      bookSub: "Terkumpul {n} / 20 kata",
      lockedNote: "Cocokkan kata ini di permainan untuk membuka catatannya.",
      toHub: "Kembali ke Gim Mini",
      rounds: ["Ronde 1 · Salam & Syukur", "Ronde 2 · Ungkapan Harian", "Ronde 3 · Rahmat & Adab", "Ronde 4 · Ibadah & Cahaya", "Ronde 5 · Iman & Rukun"]
    },
    bn: {
      title: "আরবি শব্দ মেলানো",
      roundBadge: "রাউন্ড {n} / {t}",
      stars: "তারা",
      streak: "ধারা",
      time: "সময়",
      prompt: "একটি আরবি শব্দ ও তার সঠিক অর্থ ট্যাপ করে মেলান",
      noteInitHead: "এক ধাপ করে শিখুন",
      noteInitText: "জোড়া মেলালেই শব্দটি কখন ব্যবহার করা হয় তার সংক্ষিপ্ত নোট দেখাবে।",
      matchHead: "চমৎকার হয়েছে! +{pts}★",
      missHead: "একটু থেমে আবার চেষ্টা করুন",
      missText: "এটি মেলেনি—উচ্চারণ দেখে ধীরে আরেকবার বাছাই করুন।",
      roundClear: "রাউন্ড {n} সম্পন্ন!",
      allClear: "সব ২০টি শব্দ শেখা শেষ!",
      roundSub: "দারুণ! শেখা প্রতিটি শব্দ আপনার শব্দকোষে জমা হয়েছে।",
      allSub: "আপনি দৈনন্দিন ইসলামিক ২০টি আরবি শব্দ সফলভাবে মিলিয়েছেন।",
      nextRound: "পরবর্তী রাউন্ড",
      playAgain: "আবার খেলুন",
      wordbook: "শেখা শব্দকোষ",
      bookSub: "সংগৃহীত {n} / ২০টি শব্দ",
      lockedNote: "রাউন্ডে শব্দটি মেলালে এর ব্যবহারবিধি খুলে যাবে।",
      toHub: "মিনি-গেমে ফিরুন",
      rounds: ["রাউন্ড ১ · সালাম ও কৃতজ্ঞতা", "রাউন্ড ২ · দৈনন্দিন বাক্য", "রাউন্ড ৩ · দয়া ও ধৈর্য", "রাউন্ড ৪ · ইবাদত ও আলো", "রাউন্ড ৫ · ঈমান ও স্তম্ভ"]
    },
    ur: {
      title: "عربی الفاظ ملائیں",
      roundBadge: "راؤنڈ {n} / {t}",
      stars: "ستارے",
      streak: "تسلسل",
      time: "وقت",
      prompt: "عربی لفظ اور اس کا درست معنی چن کر جوڑا بنائیں",
      noteInitHead: "قدم بہ قدم سیکھیں",
      noteInitText: "جوڑا ملانے پر اس لفظ کے روزمرہ استعمال کی مختصر وضاحت نظر آئے گی۔",
      matchHead: "شاباش! درست جوڑا +{pts}★",
      missHead: "کوئی بات نہیں، دوبارہ کوشش کریں",
      missText: "تھوڑا فرق ہے—تلفظ دیکھ کر اطمینان سے دوبارہ منتخب کریں۔",
      roundClear: "راؤنڈ {n} مکمل!",
      allClear: "تمام 20 الفاظ مکمل ہو گئے!",
      roundSub: "بہت خوب! تمام سیکھے گئے الفاظ آپ کی ڈائری میں محفوظ ہو گئے۔",
      allSub: "آپ نے روزمرہ کے 20 اہم اسلامی عربی الفاظ کامیابی سے سیکھ لیے۔",
      nextRound: "اگلا راؤنڈ",
      playAgain: "دوبارہ کھیلیں",
      wordbook: "سیکھے گئے الفاظ",
      bookSub: "محفوظ الفاظ {n} / 20",
      lockedNote: "راؤنڈ میں اس لفظ کو ملا کر اس کی تفصیل کھولیں۔",
      toHub: "منی گیمز پر واپس",
      rounds: ["راؤنڈ 1 · سلام اور شکر", "راؤنڈ 2 · روزمرہ کلمات", "راؤنڈ 3 · رحمت اور اخلاق", "راؤنڈ 4 · عبادت اور نور", "راؤنڈ 5 · ایمان اور ارکان"]
    },
    ar: {
      title: "مطابقة الكلمات العربية",
      roundBadge: "الجولة {n} / {t}",
      stars: "النجوم",
      streak: "التتابع",
      time: "الوقت",
      prompt: "اختر الكلمة ثم اختر معناها القريب لتكوين زوج متطابق",
      noteInitHead: "تعلّم خطوة بخطوة",
      noteInitText: "عند كل مطابقة صحيحة تظهر فائدة قصيرة حول استخدام الكلمة يوميًا.",
      matchHead: "أحسنت! +{pts}★",
      missHead: "لا بأس، جرّب بهدوء",
      missText: "ليست هذه البطاقة—تأمّل المعنى وحاول مرة أخرى.",
      roundClear: "اكتملت الجولة {n}!",
      allClear: "أتممت جميع الكلمات العشرين!",
      roundSub: "رائع! تم حفظ الكلمات التي أتممتها في دفتر الكلمات.",
      allSub: "أنهيت جميع الجولات الخمس وأتقنت عشرين كلمة إسلامية أساسية.",
      nextRound: "الجولة التالية",
      playAgain: "العب من جديد",
      wordbook: "دفتر الكلمات",
      bookSub: "الكلمات المحفوظة {n} / 20",
      lockedNote: "طابق هذه الكلمة في إحدى الجولات لفتح فائدتها.",
      toHub: "العودة للألعاب",
      rounds: ["الجولة ١ · السلام والشكر", "الجولة ٢ · عبارات يومية", "الجولة ٣ · الرحمة واللطف", "الجولة ٤ · العبادة والنور", "الجولة ٥ · الإيمان والأركان"]
    }
  };

  var WORDS = [
    // Round 1
    {
      id: "salam", ar: "سلام", tr: "Salām",
      m: { ko: "평화 · 안녕", en: "Peace", id: "Damai · Selamat", bn: "শান্তি", ur: "سلامتی اور امن", ar: "الأمان والطمأنينة" },
      n: {
        ko: "만날 때 '앗살라무 알라이쿰(평화가 함께하길)'으로 따뜻한 인사를 나눠요.",
        en: "Used in 'As-salamu alaykum' to greet others with peace.",
        id: "Digunakan saat menyapa 'Assalamu'alaikum' untuk mendoakan kedamaian.",
        bn: "দেখা হলে 'আস-সালামু আলাইকুম' বলে শান্তির দোয়া করা হয়।",
        ur: "ملاقات کے وقت 'السلام علیکم' کہہ کر سلامتی کی دعا دی جاتی ہے۔",
        ar: "تحية الإسلام التي تنشر المودة والطمأنينة بين الناس."
      }
    },
    {
      id: "bismillah", ar: "بسم الله", tr: "Bismillāh",
      m: { ko: "알라의 이름으로", en: "In the name of Allah", id: "Dengan nama Allah", bn: "আল্লাহর নামে", ur: "اللہ کے نام سے", ar: "البدء بذكر الله" },
      n: {
        ko: "식사나 공부처럼 좋은 일을 시작할 때 먼저 외워요.",
        en: "Said before starting any good action like eating or studying.",
        id: "Diucapkan sebelum memulai hal baik seperti makan atau belajar.",
        bn: "খাওয়া বা পড়াশোনার মতো যেকোনো ভালো কাজের শুরুতে বলা হয়।",
        ur: "کھانا کھانے یا کسی بھی اچھے کام کے آغاز میں پڑھا جاتا ہے۔",
        ar: "تُقال عند بدء كل عمل طيب كالأكل والقراءة والسفر."
      }
    },
    {
      id: "alhamdulillah", ar: "الحمد لله", tr: "Al-ḥamdu lillāh",
      m: { ko: "알라께 찬미를", en: "Praise be to Allah", id: "Segala puji bagi Allah", bn: "সকল প্রশংসা আল্লাহর", ur: "تمام تعریفیں اللہ کے لیے", ar: "الشكر والثناء لله" },
      n: {
        ko: "식사를 마쳤을 때나 감사한 일이 있을 때 마음 깊이 말해요.",
        en: "Said in gratitude after finishing a meal or receiving a blessing.",
        id: "Diucapkan sebagai rasa syukur setelah makan atau mendapat nikmat.",
        bn: "খাওয়া শেষে বা যেকোনো নিয়ামতের কৃতজ্ঞতায় বলা হয়।",
        ur: "کھانے کے بعد یا کسی بھی نعمت پر شکر ادا کرتے ہوئے کہا جاتا ہے۔",
        ar: "كلمة الشكر والامتنان لله في السراء والضراء."
      }
    },
    {
      id: "shukran", ar: "شكرًا", tr: "Shukran",
      m: { ko: "감사합니다", en: "Thank you", id: "Terima kasih", bn: "ধন্যবাদ", ur: "شکریہ", ar: "تعبير عن الامتنان" },
      n: {
        ko: "일상에서 누군가의 친절에 고마움을 전할 때 써요.",
        en: "A warm everyday way to thank someone for their kindness.",
        id: "Ungkapan ramah sehari-hari untuk berterima kasih kepada sesama.",
        bn: "দৈনন্দিন জীবনে কারো উপকারের জন্য কৃতজ্ঞতা জানাতে বলা হয়।",
        ur: "روزمرہ زندگی میں کسی کے احسان پر شکریہ ادا کرنے کے لیے۔",
        ar: "كلمة لطيفة لتقدير معروف الآخرين في الحياة اليومية."
      }
    },
    // Round 2
    {
      id: "inshallah", ar: "إن شاء الله", tr: "In shāʾ Allāh",
      m: { ko: "알라께서 뜻하시면", en: "God willing", id: "Jika Allah menghendaki", bn: "আল্লাহ চাইলে", ur: "اگر اللہ نے چاہا", ar: "بتوفيق الله ومشيئته" },
      n: {
        ko: "내일 약속이나 앞으로의 계획을 말할 때 겸손하게 덧붙여요.",
        en: "Said when speaking about future plans with humility and hope.",
        id: "Diucapkan saat merencanakan sesuatu di masa depan dengan rendah hati.",
        bn: "ভবিষ্যতের কোনো পরিকল্পনা বা প্রতিশ্রুতির সময় বিনয়ের সাথে বলা হয়।",
        ur: "مستقبل کے کسی منصوبے یا وعدے کے وقت عاجزی سے کہا جاتا ہے۔",
        ar: "تُقال عند الحديث عن خطط المستقبل توكلاً على الله."
      }
    },
    {
      id: "mashallah", ar: "ما شاء الله", tr: "Mā shāʾ Allāh",
      m: { ko: "알라께서 뜻하신 아름다움", en: "God has willed it", id: "Atas kehendak Allah", bn: "আল্লাহ যা চেয়েছেন", ur: "جو اللہ نے چاہا", ar: "إعجاب مقرون بالبركة" },
      n: {
        ko: "아름답거나 기쁜 소식을 볼 때 축복을 담아 감탄하며 말해요.",
        en: "Expressed with joy and blessing when admiring something wonderful.",
        id: "Diucapkan penuh syukur saat mengagumi sesuatu yang indah.",
        bn: "সুন্দর বা আনন্দদায়ক কিছু দেখলে প্রশংসা ও বরকতের জন্য বলা হয়।",
        ur: "کوئی خوبصورت یا خوشی کی بات دیکھ کر برکت کے لیے کہا جاتا ہے۔",
        ar: "تُقال عند رؤية ما يُعجبك تذكيرًا بنعمة الله وبركته."
      }
    },
    {
      id: "subhanallah", ar: "سبحان الله", tr: "Subḥān Allāh",
      m: { ko: "알라께 영광을", en: "Glory be to Allah", id: "Maha Suci Allah", bn: "আল্লাহ মহাপবিত্র", ur: "اللہ پاک ہے", ar: "تنزيه الله وتعظيمه" },
      n: {
        ko: "멋진 자연을 보거나 예배 후 지크르(33번)를 할 때 외워요.",
        en: "Said in awe of creation and repeated 33 times in dhikr after prayer.",
        id: "Diucapkan saat takjub melihat alam dan dalam dzikir 33 kali.",
        bn: "সৃষ্টির সৌন্দর্যে বিস্মিত হয়ে ও নামাজের পর ৩৩ বার জিকিরে বলা হয়।",
        ur: "قدرت کے حسن پر حیرت اور نماز کے بعد 33 مرتبہ تسبیح میں پڑھا جاتا ہے۔",
        ar: "تُقال عند التأمل في بديع خلق الله وفي التسبيح بعد الصلاة."
      }
    },
    {
      id: "allahuakbar", ar: "الله أكبر", tr: "Allāhu Akbar",
      m: { ko: "알라는 가장 위대하시다", en: "Allah is the Greatest", id: "Allah Maha Besar", bn: "আল্লাহ সর্বশ্রেষ্ঠ", ur: "اللہ سب سے بڑا ہے", ar: "تعظيم الله فوق كل شيء" },
      n: {
        ko: "예배(살라)를 시작할 때 세상의 걱정을 내려놓으며 외워요.",
        en: "Spoken to begin prayer, reminding the heart that Allah is greater than every worry.",
        id: "Mengawali shalat, mengingatkan bahwa Allah lebih besar dari segala urusan.",
        bn: "নামাজ শুরুর সময় বলা হয়—সব চিন্তার চেয়ে আল্লাহ মহান।",
        ur: "نماز کا آغاز اسی کلمے سے ہوتا ہے کہ اللہ ہر فکر سے بڑا ہے۔",
        ar: "تفتتح بها الصلاة لتذكّر القلب بأن الله أكبر من كل همّ."
      }
    },
    // Round 3
    {
      id: "astaghfirullah", ar: "أستغفر الله", tr: "Astaghfirullāh",
      m: { ko: "알라께 용서를 구해요", en: "I seek Allah's forgiveness", id: "Aku memohon ampun kepada Allah", bn: "আমি আল্লাহর ক্ষমা চাই", ur: "میں اللہ سے معافی مانگتا ہوں", ar: "طلب المغفرة والرجوع لله" },
      n: {
        ko: "실수했을 때 마음을 다잡고 새 출발을 다짐하며 조용히 외워요.",
        en: "A gentle way to turn back to Allah and refresh the heart after a mistake.",
        id: "Diucapkan untuk menenangkan hati dan memohon ampun saat khilaf.",
        bn: "কোনো ভুল হলে মন শান্ত করে আল্লাহর কাছে ক্ষমা চাইতে বলা হয়।",
        ur: "غلطی پر دل کو پاک کرنے اور اللہ کی طرف لوٹنے کے لیے کہا جاتا ہے۔",
        ar: "تجدد طمأنينة القلب وتفتح باب التوبة بعد أي خطأ."
      }
    },
    {
      id: "jazakallah", ar: "جزاك الله خيرًا", tr: "Jazākallāhu khayran",
      m: { ko: "알라께서 선으로 갚아주시길", en: "May Allah reward you with good", id: "Semoga Allah membalas kebaikanmu", bn: "আল্লাহ আপনাকে উত্তম প্রতিদান দিন", ur: "اللہ آپ کو بہترین جزا دے", ar: "دعاء بالخير لمن أحسن إليك" },
      n: {
        ko: "도움을 준 사람에게 가장 아름다운 축복으로 감사하는 표현이에요.",
        en: "The warmest Islamic way to thank someone by praying for their reward.",
        id: "Ucapan terima kasih terbaik dengan mendoakan kebaikan bagi penolong kita.",
        bn: "কেউ উপকার করলে তার জন্য উত্তম প্রতিদানের দোয়া করে ধন্যবাদ জানানো।",
        ur: "کسی کے احسان پر بہترین دعا کے ساتھ شکریہ ادا کرنے کا مسنون طریقہ۔",
        ar: "أجمل صيغة للشكر؛ لأنها دعاء صادق بالخير والبركة."
      }
    },
    {
      id: "sabr", ar: "صبر", tr: "Ṣabr",
      m: { ko: "인내 · 끈기", en: "Patience", id: "Sabar · Ketabahan", bn: "ধৈর্য", ur: "صبر اور استقامت", ar: "الثبات والتحمّل بجميل الرضا" },
      n: {
        ko: "어려운 순간에도 차분히 마음을 지키며 버텨내는 아름다운 힘이에요.",
        en: "Steadfastness and calm perseverance through life's tests.",
        id: "Ketenangan hati dan keteguhan saat menghadapi ujian hidup.",
        bn: "কঠিন সময়েও শান্ত থেকে দৃঢ়ভাবে এগিয়ে চলার শক্তি।",
        ur: "مشکل حالات میں پرسکون رہ کر ثابت قدم رہنے کا نام صبر ہے۔",
        ar: "قوة القلب وهدوؤه عند الشدائد مع حسن الظن بالله."
      }
    },
    {
      id: "rahmah", ar: "رحمة", tr: "Raḥmah",
      m: { ko: "자비 · 사랑", en: "Mercy", id: "Rahmat · Kasih sayang", bn: "দয়া · রহমত", ur: "رحمت اور مہربانی", ar: "الرأفة واللطف الواسع" },
      n: {
        ko: "알라의 끝없는 자비이자, 가족과 이웃을 따뜻하게 대하는 마음이에요.",
        en: "Allah's boundless mercy and the compassion we show to others.",
        id: "Kasih sayang Allah yang luas dan kelembutan kita pada sesama.",
        bn: "আল্লাহর অসীম করুণা এবং মানুষের প্রতি আমাদের মমতা।",
        ur: "اللہ کی بے پایاں مہربانی اور مخلوق کے ساتھ نرم دلی۔",
        ar: "لطف الله الواسع بخلقه، والرفق الذي نعامل به الناس."
      }
    },
    // Round 4
    {
      id: "nur", ar: "نور", tr: "Nūr",
      m: { ko: "빛", en: "Light", id: "Cahaya", bn: "আলো · নূর", ur: "نور اور روشنی", ar: "الضياء والهداية" },
      n: {
        ko: "마음과 길을 환하게 비추는 인도와 평온의 빛을 뜻해요.",
        en: "Guidance and inner brightness that illuminates the heart.",
        id: "Cahaya petunjuk yang menerangi hati dan langkah kita.",
        bn: "হৃদয় ও জীবনকে আলোকিত করা হেদায়াতের আলো।",
        ur: "ہدایت کی وہ روشنی جو دل اور راستے کو منور کر دے۔",
        ar: "نور الهداية الذي يشرح الصدر ويضيء الطريق."
      }
    },
    {
      id: "dua", ar: "دعاء", tr: "Duʿāʾ",
      m: { ko: "기도 · 간구", en: "Supplication", id: "Doa · Permohonan", bn: "দোয়া · প্রার্থনা", ur: "دعا اور مناجات", ar: "مناجاة الله وسؤاله" },
      n: {
        ko: "언제 어디서나 내 언어로 알라께 진심을 올려드리는 대화예요.",
        en: "A personal conversation with Allah—you can make du'a in any language.",
        id: "Curahan hati langsung kepada Allah, bisa dengan bahasa apa saja.",
        bn: "যেকোনো সময় নিজের ভাষায় আল্লাহর কাছে মনের কথা বলা।",
        ur: "کسی بھی وقت اپنی زبان میں اللہ سے دل کی بات کہنا۔",
        ar: "نداء صادق بين العبد وربه في كل وقت وحال."
      }
    },
    {
      id: "salah", ar: "صلاة", tr: "Ṣalāh",
      m: { ko: "예배 (하루 5번)", en: "Prayer", id: "Shalat", bn: "নামাজ · সালাত", ur: "نماز", ar: "الصلوات الخمس اليومية" },
      n: {
        ko: "새벽부터 밤까지 하루 5번, 마음을 정돈하고 알라와 연결되는 시간이에요.",
        en: "The five daily prayers that anchor the day in peace and mindfulness.",
        id: "Ibadah lima waktu sehari yang menenangkan hati dan menjaga rutinitas.",
        bn: "দিনে পাঁচ ওয়াক্ত নামাজ যা হৃদয়কে প্রশান্ত ও সংযুক্ত রাখে।",
        ur: "دن میں پانچ وقت کی نماز جو دل کو سکون اور ربط عطا کرتی ہے۔",
        ar: "عمود الدين والصلة اليومية التي تمنح القلب سكينةً في خمسة أوقات."
      }
    },
    {
      id: "wudu", ar: "وضوء", tr: "Wuḍūʾ",
      m: { ko: "우두 (예배 전 세정)", en: "Ablution", id: "Wudhu", bn: "অযু", ur: "وضو", ar: "الطهارة قبل الصلاة" },
      n: {
        ko: "예배 전 깨끗한 물로 손·얼굴·팔·발을 씻으며 마음도 맑게 준비해요.",
        en: "Refreshing washing with clean water to prepare body and heart for prayer.",
        id: "Bersuci dengan air bersih untuk menyiapkan raga dan hati sebelum shalat.",
        bn: "নামাজের আগে পরিষ্কার পানি দিয়ে শরীর ও মন পবিত্র করার প্রস্তুতি।",
        ur: "نماز سے پہلے صاف پانی سے جسم اور دل کو پاکیزہ کرنے کی تیاری۔",
        ar: "غسل الأعضاء بماء طهور استعدادًا للوقوف بين يدي الله."
      }
    },
    // Round 5
    {
      id: "quran", ar: "قرآن", tr: "Qurʾān",
      m: { ko: "쿠란 (성서)", en: "Quran", id: "Al-Qur'an", bn: "কুরআন", ur: "قرآنِ مجید", ar: "كلام الله المنزل للهداية" },
      n: {
        ko: "삶의 길잡이가 되는 이슬람의 성서로, 하루 한 구절씩 읽어도 좋아요.",
        en: "The holy book of Islam—even reading one short verse a day brings peace.",
        id: "Kitab suci umat Islam; membaca satu ayat sehari pun sangat bermakna.",
        bn: "ইসলামের পবিত্র গ্রন্থ—প্রতিদিন অল্প তিলাওয়াতও হৃদয়ে শান্তি আনে।",
        ur: "اسلام کی مقدس کتاب—روزانہ چند آیات پڑھنا بھی دل کو سکون دیتا ہے۔",
        ar: "كتاب الله الخالد الذي يهدي للتي هي أقوم ويشرح الصدور."
      }
    },
    {
      id: "ramadan", ar: "رمضان", tr: "Ramaḍān",
      m: { ko: "라마단 (단식의 달)", en: "Ramadan", id: "Ramadan", bn: "রমজান", ur: "رمضان المبارک", ar: "شهر الصيام والقرآن" },
      n: {
        ko: "동틀 녘부터 해 질 녘까지 단식하며 감사와 나눔을 배우는 축복의 달이에요.",
        en: "The blessed month of fasting, reflection, Quran, and sharing meals.",
        id: "Bulan penuh berkah untuk berpuasa, berbagi, dan memperbanyak kebaikan.",
        bn: "রোজা, কুরআন ও সহমর্মিতার বরকতময় মাস।",
        ur: "روزے، قرآن اور ہمدردی کا بابرکت مہینہ۔",
        ar: "الشهر المبارك للصيام والقيام وصلة الرحم والجود."
      }
    },
    {
      id: "zakah", ar: "زكاة", tr: "Zakāh",
      m: { ko: "자카트 (나눔 · 희사)", en: "Charity", id: "Zakat", bn: "যাকাত", ur: "زکوٰۃ", ar: "إخراج حق الفقراء والمحتاجين" },
      n: {
        ko: "가진 것을 어려운 이웃과 나누어 재산과 마음을 함께 정화해요.",
        en: "Giving a portion of wealth to support those in need and purify the heart.",
        id: "Berbagi sebagian harta kepada yang membutuhkan agar hati dan rezeki bersih.",
        bn: "অসহায়দের সাথে সম্পদ ভাগ করে নেওয়ার মাধ্যমে হৃদয় ও সম্পদ পবিত্র করা।",
        ur: "مستحق افراد کی مدد کے ذریعے مال اور دل کو پاکیزہ بنانا۔",
        ar: "ركن التكافل الذي يطهّر المال ويملأ المجتمع بالرحمة."
      }
    },
    {
      id: "iman", ar: "إيمان", tr: "Īmān",
      m: { ko: "이만 (믿음 · 신앙)", en: "Faith", id: "Iman", bn: "ঈমান · বিশ্বাস", ur: "ایمان اور یقین", ar: "التصديق القلبي واليقين" },
      n: {
        ko: "알라에 대한 굳건한 신뢰로, 작은 선행 하나마다 조금씩 자라나요.",
        en: "Deep trust in Allah that grows gently with every sincere good deed.",
        id: "Keyakinan tulus kepada Allah yang tumbuh lewat setiap amal baik.",
        bn: "আল্লাহর প্রতি গভীর বিশ্বাস, যা প্রতিটি ভালো কাজে আরও দৃঢ় হয়।",
        ur: "اللہ پر سچا یقین جو ہر نیکی کے ساتھ مزید مضبوط ہوتا ہے۔",
        ar: "نور اليقين في القلب الذي يزداد بالطاعة والأعمال الصالحة."
      }
    }
  ];

  var T = UI[lang] || UI.en;
  document.title = T.title;

  function $(id) { return document.getElementById(id); }
  function fmt(str, map) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return map[k] != null ? map[k] : ""; });
  }
  function shuf(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // Persistent state inside fs-state-v1.games.words
  function loadState() {
    var g = window.FSG ? FSG.games() : {};
    var w = g.words || {};
    if (!Array.isArray(w.learned)) w.learned = [];
    if (typeof w.stars !== "number") w.stars = 0;
    if (typeof w.bestCombo !== "number") w.bestCombo = 0;
    if (typeof w.roundsDone !== "number") w.roundsDone = 0;
    return w;
  }
  function saveState(patchFn) {
    if (window.FSG) {
      FSG.upd(function (g) {
        if (!g.words) g.words = { learned: [], stars: 0, bestCombo: 0, roundsDone: 0 };
        patchFn(g.words);
      });
    }
  }

  var saved = loadState();
  var roundIdx = 0; // 0..4
  var stars = 0;
  var streak = 0;
  var bestRunStreak = 0;
  var matchedIds = {};
  var selAr = null;
  var selMean = null;
  var lockInput = false;
  var elapsedSec = 0;
  var timerId = null;

  // Bind static UI labels
  $("uiTitle").textContent = T.title;
  $("uiLblStars").textContent = T.stars;
  $("uiLblStreak").textContent = T.streak;
  $("uiLblTime").textContent = T.time;
  $("uiPrompt").textContent = T.prompt;
  $("bTitle").textContent = T.wordbook;
  $("mBtnBook").textContent = T.wordbook;
  $("mBtnHub").textContent = T.toHub;
  $("btnBack").textContent = RTL[lang] ? "→" : "←";

  function updateSfxBtn() {
    var on = window.FSG ? FSG.sfxOn() : false;
    $("btnSfx").textContent = on ? "🔊" : "🔇";
  }
  updateSfxBtn();

  $("btnSfx").onclick = function () {
    if (!window.FSG) return;
    FSG.setSfx(!FSG.sfxOn());
    updateSfxBtn();
    if (FSG.sfxOn()) FSG.sfx("tap");
  };

  function goHub() {
    location.href = "../../index.html?lang=" + encodeURIComponent(lang) + "#games";
  }
  $("btnBack").onclick = goHub;
  $("mBtnHub").onclick = goHub;

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function startTimer() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      elapsedSec++;
      $("uiTime").textContent = formatTime(elapsedSec);
    }, 1000);
  }

  function updateHeader() {
    saved = loadState();
    $("uiRoundBadge").textContent = fmt(T.roundBadge, { n: roundIdx + 1, t: 5 });
    $("uiRoundName").textContent = T.rounds[roundIdx] || "";
    $("uiStars").textContent = "★ " + stars;
    $("uiStreak").textContent = "🔥 " + streak;
    $("uiLearnedCnt").textContent = saved.learned.length + "/20";
    var matchedCount = Object.keys(matchedIds).length;
    var pct = ((roundIdx * 4 + matchedCount) / 20) * 100;
    $("uiProg").style.width = Math.min(100, pct) + "%";
  }

  function setNote(mode, head, text, badge) {
    var el = $("uiNote");
    el.className = "wm-note" + (mode ? " " + mode : "");
    $("uiNoteBadge").textContent = badge || "✦";
    $("uiNoteHead").textContent = head;
    $("uiNoteText").textContent = text;
  }

  function renderRound() {
    matchedIds = {};
    selAr = null;
    selMean = null;
    lockInput = false;

    var slice = WORDS.slice(roundIdx * 4, roundIdx * 4 + 4);
    var arOrder = shuf(slice);
    var meanOrder = shuf(slice);

    var colA = $("colArabic");
    var colM = $("colMean");
    colA.innerHTML = "";
    colM.innerHTML = "";

    arOrder.forEach(function (w) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wm-tile ar-tile";
      btn.setAttribute("data-id", w.id);
      btn.innerHTML = '<span class="wm-ar-script">' + w.ar + '</span><span class="wm-ar-tr">' + w.tr + "</span>";
      btn.onclick = function () { onPick("ar", w.id, btn); };
      colA.appendChild(btn);
    });

    meanOrder.forEach(function (w) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wm-tile mean-tile";
      btn.setAttribute("data-id", w.id);
      btn.innerHTML = '<span class="wm-mean-txt">' + (w.m[lang] || w.m.en) + "</span>";
      btn.onclick = function () { onPick("mean", w.id, btn); };
      colM.appendChild(btn);
    });

    setNote("", T.noteInitHead, T.noteInitText, "✦");
    updateHeader();
  }

  function onPick(side, id, btn) {
    if (lockInput || matchedIds[id]) return;
    if (window.FSG) FSG.sfx("tap");

    if (side === "ar") {
      if (selAr && selAr.btn === btn) {
        btn.classList.remove("selected");
        selAr = null;
        return;
      }
      if (selAr) selAr.btn.classList.remove("selected");
      selAr = { id: id, btn: btn };
      btn.classList.add("selected");
    } else {
      if (selMean && selMean.btn === btn) {
        btn.classList.remove("selected");
        selMean = null;
        return;
      }
      if (selMean) selMean.btn.classList.remove("selected");
      selMean = { id: id, btn: btn };
      btn.classList.add("selected");
    }

    if (selAr && selMean) {
      checkPair();
    }
  }

  function checkPair() {
    var a = selAr;
    var m = selMean;
    selAr = null;
    selMean = null;

    if (a.id === m.id) {
      matchedIds[a.id] = true;
      a.btn.classList.remove("selected");
      m.btn.classList.remove("selected");
      a.btn.classList.add("matched");
      m.btn.classList.add("matched");
      a.btn.disabled = true;
      m.btn.disabled = true;

      streak++;
      if (streak > bestRunStreak) bestRunStreak = streak;
      var pts = 10 + Math.min(streak - 1, 5) * 2;
      stars += pts;

      var w = WORDS.filter(function (x) { return x.id === a.id; })[0];
      saveState(function (ws) {
        if (ws.learned.indexOf(a.id) < 0) ws.learned.push(a.id);
        ws.stars = (ws.stars || 0) + pts;
        if (streak > (ws.bestCombo || 0)) ws.bestCombo = streak;
      });

      if (window.FSG) FSG.sfx("good");
      setNote("ok", fmt(T.matchHead, { pts: pts }) + " · " + w.ar + " (" + w.tr + ")", w.n[lang] || w.n.en, "✓");
      updateHeader();

      if (Object.keys(matchedIds).length === 4) {
        lockInput = true;
        saveState(function (ws) { ws.roundsDone = (ws.roundsDone || 0) + 1; });
        setTimeout(showRoundComplete, 650);
      }
    } else {
      lockInput = true;
      streak = 0;
      a.btn.classList.remove("selected");
      m.btn.classList.remove("selected");
      a.btn.classList.add("gentle-shake");
      m.btn.classList.add("gentle-shake");
      if (window.FSG) FSG.sfx("soft");
      setNote("warn", T.missHead, T.missText, "♡");
      updateHeader();
      setTimeout(function () {
        a.btn.classList.remove("gentle-shake");
        m.btn.classList.remove("gentle-shake");
        lockInput = false;
      }, 420);
    }
  }

  function showRoundComplete() {
    if (window.FSG) FSG.sfx("clear");
    var isFinal = roundIdx >= 4;
    $("mIcon").textContent = isFinal ? "🌟" : "🌙";
    $("mTitle").textContent = isFinal ? T.allClear : fmt(T.roundClear, { n: roundIdx + 1 });
    $("mSub").textContent = isFinal ? T.allSub : T.roundSub;
    $("mStats").innerHTML =
      '<span class="fsg-pill">★ ' + stars + "</span>" +
      '<span class="fsg-pill">🔥 ' + bestRunStreak + "</span>" +
      '<span class="fsg-pill">📖 ' + loadState().learned.length + "/20</span>";
    $("mBtnNext").textContent = isFinal ? T.playAgain : T.nextRound;
    $("modalRound").hidden = false;
  }

  $("mBtnNext").onclick = function () {
    $("modalRound").hidden = true;
    if (roundIdx >= 4) {
      roundIdx = 0;
      stars = 0;
      streak = 0;
      bestRunStreak = 0;
      elapsedSec = 0;
      $("uiTime").textContent = "0:00";
    } else {
      roundIdx++;
    }
    renderRound();
  };

  function openWordbook() {
    var st = loadState();
    $("bSub").textContent = fmt(T.bookSub, { n: st.learned.length });
    var list = $("bList");
    list.innerHTML = "";
    WORDS.forEach(function (w) {
      var got = st.learned.indexOf(w.id) >= 0;
      var item = document.createElement("div");
      item.className = "wm-book-item" + (got ? "" : " locked");
      item.innerHTML =
        '<div class="wm-book-row">' +
          '<span class="wm-book-ar">' + w.ar + "</span>" +
          '<span class="wm-book-tr">' + w.tr + (got ? " ✓" : " · 🔒") + "</span>" +
        "</div>" +
        '<div class="wm-book-mean">' + (got ? (w.m[lang] || w.m.en) : "•••") + "</div>" +
        '<div class="wm-book-note">' + (got ? (w.n[lang] || w.n.en) : T.lockedNote) + "</div>";
      list.appendChild(item);
    });
    $("modalBook").hidden = false;
  }

  $("btnBook").onclick = openWordbook;
  $("mBtnBook").onclick = function () {
    $("modalRound").hidden = true;
    openWordbook();
  };
  $("bClose").onclick = function () { $("modalBook").hidden = true; };
  $("modalBook").onclick = function (e) { if (e.target === $("modalBook")) $("modalBook").hidden = true; };

  renderRound();
  startTimer();
})();

/* First Steps Islam — Mini-Game #3: Wudu & Sunnah Step Challenge (6 languages, offline, halal) */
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
      title: "우두·순나 순서 챌린지",
      sub: "올바른 순서대로 카드를 눌러 타임라인을 완성해요",
      poolLbl: "다음에 올 단계를 골라요",
      nextChip: "다음: {n}단계",
      slotTxt: "{n}번째 단계를 아래에서 골라요",
      doneChip: "모두 완성!",
      initCoach: "차근차근 첫 번째 단계부터 눌러볼까요?",
      okCoach: "정확해요! {name}",
      hintCoach: "잠깐 쉬어가요 · {n}단계 힌트: {hint}",
      clearTitle: "{mode} 완성!",
      clearSub: "순서를 아주 깔끔하게 익혔어요. 다른 모드도 바로 도전해볼까요?",
      nextMode: "다음 모드 도전",
      replay: "다시 도전해요",
      toHub: "미니게임으로",
      accuracy: "정확도 {n}%",
      streakLbl: "최고 연속 {n}",
      modes: {
        wudu: { tab: "우두 8단계", title: "우두(예배 전 세정) 순서", ic: "💧" },
        prayers: { tab: "5번 예배", title: "하루 5번 예배(살라) 순서", ic: "🕌" },
        ramadan: { tab: "라마단·이프타르", title: "라마단·이프타르 순나 순서", ic: "🌙" }
      }
    },
    en: {
      title: "Wudu & Sunnah Steps",
      sub: "Tap the shuffled cards in the right order",
      poolLbl: "Choose the next step",
      nextChip: "Next: #{n}",
      slotTxt: "Tap step #{n} from the cards below",
      doneChip: "All Done!",
      initCoach: "Take your time—start by tapping step #1 below.",
      okCoach: "Spot on! {name}",
      hintCoach: "Take a breath · Step #{n} hint: {hint}",
      clearTitle: "{mode} Complete!",
      clearSub: "Beautifully ordered! Ready to try the next mode?",
      nextMode: "Try Next Mode",
      replay: "Play Again",
      toHub: "Back to Mini-games",
      accuracy: "Accuracy {n}%",
      streakLbl: "Best streak {n}",
      modes: {
        wudu: { tab: "Wudu (8)", title: "Wudu Steps (Ablution)", ic: "💧" },
        prayers: { tab: "5 Prayers", title: "5 Daily Prayers Order", ic: "🕌" },
        ramadan: { tab: "Ramadan", title: "Ramadan & Iftar Sunnah", ic: "🌙" }
      }
    },
    id: {
      title: "Tantangan Urutan Wudhu & Sunnah",
      sub: "Ketuk kartu sesuai urutan yang benar",
      poolLbl: "Pilih langkah berikutnya",
      nextChip: "Langkah #{n}",
      slotTxt: "Pilih langkah #{n} dari kartu di bawah",
      doneChip: "Selesai!",
      initCoach: "Pelan-pelan saja—mulai dengan mengetuk langkah pertama.",
      okCoach: "Tepat sekali! {name}",
      hintCoach: "Yuk coba lagi · Petunjuk langkah #{n}: {hint}",
      clearTitle: "{mode} Selesai!",
      clearSub: "Hebat! Urutannya sudah rapi. Lanjut ke mode berikutnya?",
      nextMode: "Coba Mode Berikutnya",
      replay: "Ulangi Lagi",
      toHub: "Kembali ke Gim Mini",
      accuracy: "Akurasi {n}%",
      streakLbl: "Beruntun {n}",
      modes: {
        wudu: { tab: "Wudhu (8)", title: "Urutan Wudhu (8 Langkah)", ic: "💧" },
        prayers: { tab: "5 Shalat", title: "Urutan 5 Shalat Harian", ic: "🕌" },
        ramadan: { tab: "Ramadan", title: "Sunnah Ramadan & Iftar", ic: "🌙" }
      }
    },
    bn: {
      title: "অযু ও সুন্নাহ ধাপ চ্যালেঞ্জ",
      sub: "সঠিক ক্রমে কার্ডগুলো ট্যাপ করে সাজান",
      poolLbl: "পরবর্তী ধাপটি বেছে নিন",
      nextChip: "পরবর্তী: #{n}",
      slotTxt: "নিচের কার্ড থেকে #{n} নম্বর ধাপ বেছে নিন",
      doneChip: "সম্পন্ন!",
      initCoach: "ধীরে শুরু করুন—প্রথমে ১ নম্বর ধাপটি ট্যাপ করুন।",
      okCoach: "সঠিক হয়েছে! {name}",
      hintCoach: "একটু থেমে আবার দেখুন · #{n} ধাপের ইঙ্গিত: {hint}",
      clearTitle: "{mode} সম্পন্ন!",
      clearSub: "দারুণভাবে সাজিয়েছেন! পরবর্তী মোডটি চেষ্টা করবেন?",
      nextMode: "পরবর্তী মোড",
      replay: "আবার খেলুন",
      toHub: "মিনি-গেমে ফিরুন",
      accuracy: "সঠিকতা {n}%",
      streakLbl: "সর্বোচ্চ ধারা {n}",
      modes: {
        wudu: { tab: "অযু (৮)", title: "অযুর ৮টি ধাপ", ic: "💧" },
        prayers: { tab: "৫ ওয়াক্ত", title: "দৈনিক ৫ ওয়াক্ত নামাজ", ic: "🕌" },
        ramadan: { tab: "রমজান", title: "রমজান ও ইফতারের সুন্নাহ", ic: "🌙" }
      }
    },
    ur: {
      title: "وضو اور سنت ترتیب چیلنج",
      sub: "درست ترتیب کے مطابق کارڈز پر ٹیپ کریں",
      poolLbl: "اگلا مرحلہ منتخب کریں",
      nextChip: "اگلا: #{n}",
      slotTxt: "نیچے دیے گئے کارڈز سے مرحلہ #{n} چنیں",
      doneChip: "مکمل!",
      initCoach: "اطمینان سے پہلے مرحلے پر ٹیپ کر کے آغاز کریں۔",
      okCoach: "بالکل درست! {name}",
      hintCoach: "دوبارہ کوشش کریں · مرحلہ #{n} اشارہ: {hint}",
      clearTitle: "{mode} مکمل!",
      clearSub: "بہت خوب! آپ نے ترتیب درست بنا لی۔ اگلا موڈ آزمائیں؟",
      nextMode: "اگلا موڈ",
      replay: "دوبارہ کھیلیں",
      toHub: "منی گیمز پر واپس",
      accuracy: "درستگی {n}%",
      streakLbl: "بہترین تسلسل {n}",
      modes: {
        wudu: { tab: "وضو (8)", title: "وضو کے 8 مراحل", ic: "💧" },
        prayers: { tab: "5 نمازیں", title: "روزانہ 5 نمازوں کی ترتیب", ic: "🕌" },
        ramadan: { tab: "رمضان", title: "رمضان اور افطار کی سنتیں", ic: "🌙" }
      }
    },
    ar: {
      title: "تحدي ترتيب الوضوء والسنن",
      sub: "اختر البطاقات بالترتيب الصحيح لبناء الخط الزمني",
      poolLbl: "اختر الخطوة التالية",
      nextChip: "التالي: #{n}",
      slotTxt: "اختر الخطوة رقم {n} من البطاقات بالأسفل",
      doneChip: "تم الإنجاز!",
      initCoach: "ابدأ بهدوء باختيار الخطوة الأولى من الأسفل.",
      okCoach: "أحسنت! {name}",
      hintCoach: "لا بأس، جرّب مجددًا · تلميح الخطوة #{n}: {hint}",
      clearTitle: "اكتمل {mode}!",
      clearSub: "ترتيب رائع وممتاز! هل ننتقل للتحدي التالي؟",
      nextMode: "التحدي التالي",
      replay: "أعد المحاولة",
      toHub: "العودة للألعاب",
      accuracy: "الدقة {n}%",
      streakLbl: "أفضل تتابع {n}",
      modes: {
        wudu: { tab: "الوضوء (٨)", title: "خطوات الوضوء (٨ خطوات)", ic: "💧" },
        prayers: { tab: "الصلوات ٥", title: "ترتيب الصلوات الخمس", ic: "🕌" },
        ramadan: { tab: "رمضان", title: "سنن رمضان والإفطار", ic: "🌙" }
      }
    }
  };

  var DATA = {
    wudu: [
      {
        ic: "🤲", badge: "1",
        t: { ko: "마음먹기(니야) & 비스밀라", en: "Niyyah & Bismillah", id: "Niat & Bismillah", bn: "নিয়ত ও বিসমিল্লাহ", ur: "نیت اور بسم اللہ", ar: "النية والتسمية (بسم الله)" },
        h: { ko: "가장 먼저 마음으로 다짐하고 '비스밀라'로 시작해요", en: "Start with sincere intention and saying Bismillah", id: "Awali dengan niat tulus dan membaca Bismillah", bn: "প্রথমে নিয়ত করে বিসমিল্লাহ বলুন", ur: "سب سے پہلے نیت اور بسم اللہ سے آغاز کریں", ar: "نبدأ دائمًا بالنية في القلب وقول بسم الله" }
      },
      {
        ic: "👐", badge: "3×",
        t: { ko: "두 손 3번 씻기", en: "Wash hands 3×", id: "Basuh kedua tangan 3×", bn: "দুই হাত ৩ বার ধোয়া", ur: "دونوں ہاتھ 3 بار دھونا", ar: "غسل الكفين ثلاثًا" },
        h: { ko: "물 붓기 전, 먼저 두 손을 손목까지 깨끗이 씻어요", en: "Clean both hands up to the wrists first", id: "Bersihkan kedua telapak tangan hingga pergelangan", bn: "প্রথমে কব্জি পর্যন্ত দুই হাত ধুয়ে নিন", ur: "کلائیوں تک دونوں ہاتھ اچھی طرح دھوئیں", ar: "غسل الكفين إلى الرسغين ثلاث مرات" }
      },
      {
        ic: "💧", badge: "3×",
        t: { ko: "입 3번 헹구기", en: "Rinse mouth 3×", id: "Berkumur 3×", bn: "৩ বার কুলি করা", ur: "3 بار کلی کرنا", ar: "المضمضة ثلاثًا" },
        h: { ko: "손을 씻은 다음 입안을 물로 3번 헹궈요", en: "After hands, rinse the mouth three times", id: "Setelah tangan, berkumur tiga kali", bn: "হাত ধোয়ার পর তিনবার কুলি করুন", ur: "ہاتھ دھونے کے بعد تین بار کلی کریں", ar: "بعد الكفين نتمضمض ثلاث مرات" }
      },
      {
        ic: "🌬️", badge: "3×",
        t: { ko: "코 3번 씻기", en: "Clean nose 3×", id: "Bersihkan hidung 3×", bn: "নাকে পানি দেওয়া ৩ বার", ur: "ناک میں 3 بار پانی ڈالنا", ar: "الاستنشاق والاستنثار ثلاثًا" },
        h: { ko: "입 다음엔 코에 부드럽게 물을 넣어 3번 헹궈요", en: "Right after the mouth, gently rinse the nose", id: "Setelah berkumur, bersihkan lubang hidung", bn: "কুলির পর নাক পরিষ্কার করুন", ur: "کلی کے بعد ناک صاف کریں", ar: "بعد المضمضة نستنشق ونستنثر ثلاثًا" }
      },
      {
        ic: "✨", badge: "3×",
        t: { ko: "얼굴 3번 씻기", en: "Wash face 3×", id: "Basuh wajah 3×", bn: "মুখমণ্ডল ৩ বার ধোয়া", ur: "چہرہ 3 بار دھونا", ar: "غسل الوجه ثلاثًا" },
        h: { ko: "이마에서 턱, 귀에서 귀까지 얼굴 전체를 씻어요", en: "Wash the entire face from forehead to chin", id: "Basuh seluruh wajah dari dahi hingga dagu", bn: "কপাল থেকে চিবুক পর্যন্ত পুরো মুখ ধুয়ে নিন", ur: "پیشانی سے ٹھوڑی تک پورا چہرہ دھوئیں", ar: "غسل الوجه كاملاً من منبت الشعر إلى الذقن" }
      },
      {
        ic: "💪", badge: "3×",
        t: { ko: "팔꿈치까지 팔 3번 씻기", en: "Wash arms to elbows 3×", id: "Basuh lengan hingga siku 3×", bn: "কনুইসহ দুই হাত ৩ বার ধোয়া", ur: "کہنیوں سمیت بازو 3 بار دھونا", ar: "غسل اليدين إلى المرفقين ثلاثًا" },
        h: { ko: "오른팔 먼저, 왼팔 다음으로 팔꿈치까지 씻어요", en: "Right arm first, then left arm up to the elbows", id: "Lengan kanan lalu kiri sampai siku", bn: "ডান হাত তারপর বাম হাত কনুই পর্যন্ত ধোন", ur: "پہلے دایاں پھر بایاں بازو کہنی تک دھوئیں", ar: "غسل الذراع اليمنى ثم اليسرى مع المرفقين" }
      },
      {
        ic: "🌿", badge: "1×",
        t: { ko: "머리와 귀 닦기", en: "Wipe head & ears", id: "Usap kepala & telinga", bn: "মাথা ও কান মাসেহ করা", ur: "سر اور کانوں کا مسح کرنا", ar: "مسح الرأس والأذنين" },
        h: { ko: "젖은 손으로 머리를 쓰다듬고 양쪽 귀도 부드럽게 닦아요", en: "Gently wipe over the head and ears with wet hands", id: "Usap kepala dan kedua telinga dengan tangan basah", bn: "ভেজা হাতে মাথা ও কান মাসেহ করুন", ur: "گیلے ہاتھوں سے سر اور کانوں کا مسح کریں", ar: "مسح الرأس بماء جديد ثم مسح الأذنين" }
      },
      {
        ic: "🦶", badge: "3×",
        t: { ko: "복사뼈까지 발 3번 씻기", en: "Wash feet to ankles 3×", id: "Basuh kaki hingga mata kaki 3×", bn: "টাখনুসহ দুই পা ৩ বার ধোয়া", ur: "ٹخنوں سمیت پاؤں 3 بار دھونا", ar: "غسل الرجلين إلى الكعبين ثلاثًا" },
        h: { ko: "마지막으로 오른발, 왼발을 복사뼈까지 깨끗이 씻어요", en: "Finish by washing the right then left foot to the ankles", id: "Akhiri dengan membasuh kaki kanan lalu kiri sampai mata kaki", bn: "শেষে ডান ও বাম পা টাখনু পর্যন্ত ধুয়ে নিন", ur: "آخر میں دایاں اور بایاں پاؤں ٹخنوں تک دھوئیں", ar: "نختم بغسل القدم اليمنى ثم اليسرى إلى الكعبين" }
      }
    ],
    prayers: [
      {
        ic: "🌅", badge: "2 R",
        t: { ko: "파즈르 (새벽 예배)", en: "Fajr (Dawn)", id: "Subuh (Fajar)", bn: "ফজর (ভোর)", ur: "فجر (صبح صادق)", ar: "صلاة الفجر" },
        sub: { ko: "동트기 전 · 2라카아", en: "Before sunrise · 2 Rak'ahs", id: "Sebelum terbit fajar · 2 Rakaat", bn: "সূর্যোদয়ের আগে · ২ রাকাত", ur: "طلوعِ آفتاب سے پہلے · 2 رکعت", ar: "قبل شروق الشمس · ركعتان" },
        h: { ko: "하루의 첫 예배는 해가 뜨기 전 새벽이에요", en: "The day begins with the dawn prayer before sunrise", id: "Shalat pertama hari ini saat fajar sebelum matahari terbit", bn: "দিনের প্রথম নামাজ সূর্যোদয়ের আগে ভোরবেলা", ur: "دن کی پہلی نماز سورج نکلنے سے پہلے فجر ہے", ar: "أول صلوات اليوم وتكون عند الفجر قبل الشروق" }
      },
      {
        ic: "☀️", badge: "4 R",
        t: { ko: "두흐르 (정오 예배)", en: "Dhuhr (Midday)", id: "Dzuhur (Siang)", bn: "যোহর (দুপুর)", ur: "ظہر (دوپہر)", ar: "صلاة الظهر" },
        sub: { ko: "정오 직후 · 4라카아", en: "After midday · 4 Rak'ahs", id: "Setelah tengah hari · 4 Rakaat", bn: "দুপুরের পর · ৪ রাকাত", ur: "زوال کے بعد · 4 رکعت", ar: "بعد زوال الشمس · ٤ ركعات" },
        h: { ko: "두 번째 예배는 해가 한낮 정점을 지난 정오예요", en: "Second prayer is just after the sun passes midday", id: "Shalat kedua setelah matahari condong di siang hari", bn: "দ্বিতীয় নামাজ দুপুর গড়িয়ে যাওয়ার পর", ur: "دوسری نماز دوپہر کے وقت ظہر ہے", ar: "ثاني الصلوات وتكون بعد منتصف النهار" }
      },
      {
        ic: "🌤️", badge: "4 R",
        t: { ko: "아스르 (오후 예배)", en: "Asr (Afternoon)", id: "Ashar (Sore)", bn: "আসর (বিকেল)", ur: "عصر (سہ پہر)", ar: "صلاة العصر" },
        sub: { ko: "늦은 오후 · 4라카아", en: "Late afternoon · 4 Rak'ahs", id: "Sore hari · 4 Rakaat", bn: "বিকেলে · ৪ রাকাত", ur: "سہ پہر · 4 رکعت", ar: "في وقت العصر · ٤ ركعات" },
        h: { ko: "정오 다음엔 그림자가 길어지는 오후 예배예요", en: "After Dhuhr comes the late afternoon prayer", id: "Setelah Dzuhur, tiba waktu shalat sore", bn: "যোহরের পর বিকেলের নামাজ", ur: "ظہر کے بعد سہ پہر کی نماز عصر ہے", ar: "تأتي بعد الظهر في منتصف فترة ما بعد الظهيرة" }
      },
      {
        ic: "🌇", badge: "3 R",
        t: { ko: "마그립 (일몰 예배)", en: "Maghrib (Sunset)", id: "Maghrib (Senja)", bn: "মাগরিব (সন্ধ্যা)", ur: "مغرب (غروبِ آفتاب)", ar: "صلاة المغرب" },
        sub: { ko: "해 질 녘 · 3라카아", en: "Just after sunset · 3 Rak'ahs", id: "Tepat saat matahari terbenam · 3 Rakaat", bn: "সূর্যাস্তের পরপরই · ৩ রাকাত", ur: "غروب کے فوراً بعد · 3 رکعت", ar: "عقب غروب الشمس · ٣ ركعات" },
        h: { ko: "해가 지자마자 드리는 3라카아 예배예요", en: "Prayed right after sunset with 3 Rak'ahs", id: "Dikerjakan segera setelah matahari terbenam (3 rakaat)", bn: "সূর্য ডোবার সাথে সাথে ৩ রাকাত নামাজ", ur: "سورج غروب ہوتے ہی 3 رکعت نماز", ar: "تُصلّى فور غروب الشمس وهي ٣ ركعات" }
      },
      {
        ic: "🌌", badge: "4 R",
        t: { ko: "이샤 (밤 예배)", en: "Isha (Night)", id: "Isya (Malam)", bn: "এশা (রাত)", ur: "عشاء (رات)", ar: "صلاة العشاء" },
        sub: { ko: "밤 · 4라카아", en: "Nighttime · 4 Rak'ahs", id: "Malam hari · 4 Rakaat", bn: "রাতে · ৪ রাকাত", ur: "رات کے وقت · 4 رکعت", ar: "عند حلول الليل · ٤ ركعات" },
        h: { ko: "하루를 감사하며 마무리하는 마지막 밤 예배예요", en: "The fifth and final prayer of the day at night", id: "Shalat penutup hari di waktu malam", bn: "দিনের শেষ ও রাতের নামাজ", ur: "دن کی آخری اور رات کی نماز عشاء ہے", ar: "آخر صلوات اليوم وتكون بعد ذهاب الشفق" }
      }
    ],
    ramadan: [
      {
        ic: "🥣", badge: "1",
        t: { ko: "새벽 전 수후르 식사", en: "Suhoor before Fajr", id: "Sahur sebelum Subuh", bn: "ফজরের আগে সেহরি", ur: "فجر سے پہلے سحری", ar: "السحور قبل الفجر" },
        h: { ko: "단식 하루는 파즈르 전 축복된 새벽 식사로 시작해요", en: "Begin the fasting day with the blessed pre-dawn meal", id: "Awali hari puasa dengan makan sahur sebelum Subuh", bn: "ফজরের আগে বরকতময় সেহরি দিয়ে দিন শুরু হয়", ur: "فجر سے پہلے برکت والی سحری سے آغاز کریں", ar: "نبدأ يوم الصيام بوجبة السحور المباركة قبل الفجر" }
      },
      {
        ic: "💛", badge: "2",
        t: { ko: "단식 다짐 (니야)", en: "Niyyah to fast", id: "Niat berpuasa", bn: "রোজার নিয়ত করা", ur: "روزے کی نیت کرنا", ar: "نية الصيام" },
        h: { ko: "수후르와 함께 오늘 하루 알라를 위해 단식하겠다고 마음먹어요", en: "Set a sincere intention in the heart to fast for Allah", id: "Mantapkan niat tulus di hati untuk berpuasa karena Allah", bn: "আল্লাহর সন্তুষ্টির জন্য রোজার আন্তরিক নিয়ত করুন", ur: "دل میں اللہ کے لیے روزہ رکھنے کی سچی نیت کریں", ar: "عقد النية الصادقة في القلب لصيام اليوم لله" }
      },
      {
        ic: "🕊️", badge: "3",
        t: { ko: "고운 말과 선행 지키기", en: "Guarding speech & good deeds", id: "Menjaga lisan & berbuat baik", bn: "ভালো কথা ও সৎকাজ করা", ur: "زبان کی حفاظت اور نیک عمل", ar: "حفظ اللسان والإكثار من الخير" },
        h: { ko: "낮 동안 음식뿐 아니라 말과 행동도 따뜻하게 지켜요", en: "During the day, fast with kindness, patience, and good deeds", id: "Sepanjang hari jaga ucapan, kesabaran, dan amal baik", bn: "দিনের বেলায় ভালো কথা, ধৈর্য ও নেক আমল বজায় রাখুন", ur: "دن بھر اچھی بات، صبر اور نیکیوں کا اہتمام کریں", ar: "خلال النهار نصون اللسان ونُكثر من الذكر والإحسان" }
      },
      {
        ic: "🌴", badge: "4",
        t: { ko: "마그립에 대추야자와 물로 단식 해제", en: "Break fast with dates & water", id: "Berbuka dengan kurma & air", bn: "মাগরিবে খেজুর ও পানি দিয়ে ইফতার", ur: "مغرب پر کھجور اور پانی سے افطار", ar: "الإفطار على تمر وماء عند المغرب" },
        h: { ko: "해가 지면 순나를 따라 대추야자 몇 알과 물로 부드럽게 깨요", en: "At Maghrib, break the fast gently with dates and water", id: "Saat Maghrib tiba, segerakan berbuka dengan kurma dan air", bn: "সূর্যাস্তের সাথে সাথে খেজুর ও পানি দিয়ে রোজা ভাঙুন", ur: "مغرب ہوتے ہی کھجور اور پانی سے روزہ کھولیں", ar: "عند أذان المغرب نُعجّل بالفطر على تمر وماء اتباعًا للسنة" }
      },
      {
        ic: "🕌", badge: "5",
        t: { ko: "마그립 예배 드리기", en: "Maghrib prayer", id: "Shalat Maghrib", bn: "মাগরিবের নামাজ আদায়", ur: "نمازِ مغرب ادا کرنا", ar: "أداء صلاة المغرب" },
        h: { ko: "대추야자와 물로 속을 달랜 뒤 먼저 마그립 예배를 드려요", en: "Pray Maghrib right after breaking the fast lightly", id: "Tunaikan shalat Maghrib setelah berbuka ringan", bn: "হালকা ইফতারের পর মাগরিবের নামাজ পড়ে নিন", ur: "ہلکے افطار کے بعد پہلے نمازِ مغرب ادا کریں", ar: "نؤدي صلاة المغرب مباشرة بعد الإفطار الخفيف" }
      },
      {
        ic: "🍽️", badge: "6",
        t: { ko: "균형 잡힌 이프타르 식사와 두아", en: "Balanced Iftar meal & Dua", id: "Makan iftar seimbang & doa", bn: "পরিমিত ইফতার ও দোয়া", ur: "متوازن افطار اور دعا", ar: "وجبة إفطار متوازنة والدعاء" },
        h: { ko: "예배 후 가족·이웃과 감사하며 적당히 식사하고 두아로 마무리해요", en: "Enjoy a balanced meal with gratitude and heartfelt du'a", id: "Nikmati hidangan seimbang dengan syukur dan doa bersama", bn: "নামাজের পর কৃতজ্ঞতা ও দোয়ার সাথে পরিমিত খাবার গ্রহণ করুন", ur: "نماز کے بعد شکر اور دعا کے ساتھ متوازن کھانا کھائیں", ar: "نتناول وجبة متوازنة بشكر واعتدال مع الدعاء والامتنان" }
      }
    ]
  };

  var MODE_ORDER = ["wudu", "prayers", "ramadan"];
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

  function saveRitual(patchFn) {
    if (window.FSG) {
      FSG.upd(function (g) {
        if (!g.ritual) g.ritual = { cleared: [], bestStreak: 0, runs: 0 };
        patchFn(g.ritual);
      });
    }
  }

  var curMode = "wudu";
  var placedIdx = 0;
  var poolItems = [];
  var streak = 0;
  var bestStreak = 0;
  var attempts = 0;
  var correctClicks = 0;

  $("uiTitle").textContent = T.title;
  $("uiSub").textContent = T.sub;
  $("uiPoolLbl").textContent = T.poolLbl;
  $("mNext").textContent = T.nextMode;
  $("mReplay").textContent = T.replay;
  $("mHub").textContent = T.toHub;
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
  $("mHub").onclick = goHub;

  function setCoach(type, ic, text) {
    var el = $("uiCoach");
    el.className = "rt-coach" + (type ? " " + type : "");
    $("uiCoachIc").textContent = ic;
    $("uiCoachTxt").textContent = text;
  }

  function renderModes() {
    var wrap = $("uiModes");
    wrap.innerHTML = "";
    MODE_ORDER.forEach(function (mId) {
      var m = T.modes[mId];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rt-mode-btn" + (curMode === mId ? " active" : "");
      btn.innerHTML = '<span class="rt-mode-ic">' + m.ic + "</span><span>" + m.tab + "</span>";
      btn.onclick = function () {
        if (window.FSG) FSG.sfx("tap");
        startMode(mId);
      };
      wrap.appendChild(btn);
    });
  }

  function startMode(mId) {
    curMode = mId;
    var steps = DATA[curMode];
    placedIdx = 0;
    streak = 0;
    bestStreak = 0;
    attempts = 0;
    correctClicks = 0;
    poolItems = shuf(steps.map(function (st, idx) { return { idx: idx, data: st }; }));
    renderModes();
    $("uiModeTitle").textContent = T.modes[curMode].ic + " " + T.modes[curMode].title;
    setCoach("", "✦", T.initCoach);
    renderBoard();
  }

  function renderBoard() {
    var steps = DATA[curMode];
    var total = steps.length;
    $("uiStreak").textContent = "🔥 " + streak;
    $("uiProgCnt").textContent = placedIdx + " / " + total;
    $("uiProg").style.width = ((placedIdx / total) * 100) + "%";
    $("uiStepChip").textContent = placedIdx < total ? fmt(T.nextChip, { n: placedIdx + 1 }) : T.doneChip;

    // Render timeline (show recent completed + next slot so mobile height stays clean & scannable)
    var tl = $("uiTimeline");
    tl.innerHTML = "";
    var startShow = Math.max(0, placedIdx - 3);
    for (var i = startShow; i < placedIdx; i++) {
      var st = steps[i];
      var row = document.createElement("div");
      row.className = "rt-tl-item";
      row.innerHTML =
        '<div class="rt-tl-num">' + (i + 1) + "</div>" +
        '<div class="rt-tl-body">' +
          '<div class="rt-tl-title">' + st.ic + " " + (st.t[lang] || st.t.en) + "</div>" +
          (st.sub ? '<div class="rt-tl-meta">' + (st.sub[lang] || st.sub.en) + "</div>" : "") +
        "</div>";
      tl.appendChild(row);
    }

    if (placedIdx < total) {
      var slot = document.createElement("div");
      slot.className = "rt-tl-slot";
      slot.innerHTML =
        '<div class="rt-tl-num">' + (placedIdx + 1) + "</div>" +
        "<span>" + fmt(T.slotTxt, { n: placedIdx + 1 }) + "</span>";
      tl.appendChild(slot);
    }

    // Render remaining shuffled cards
    var pool = $("uiPool");
    pool.innerHTML = "";
    poolItems.forEach(function (item) {
      var st = item.data;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rt-step-btn";
      btn.innerHTML =
        '<div class="rt-step-top"><span class="rt-step-ic">' + st.ic + '</span><span class="rt-step-badge">' + st.badge + "</span></div>" +
        '<div class="rt-step-name">' + (st.t[lang] || st.t.en) + "</div>" +
        (st.sub ? '<div class="rt-step-sub">' + (st.sub[lang] || st.sub.en) + "</div>" : "");
      btn.onclick = function () { onPickStep(item, btn); };
      pool.appendChild(btn);
    });
  }

  function onPickStep(item, btn) {
    var steps = DATA[curMode];
    attempts++;
    if (item.idx === placedIdx) {
      correctClicks++;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      if (window.FSG) FSG.sfx("good");
      poolItems = poolItems.filter(function (x) { return x.idx !== item.idx; });
      placedIdx++;
      setCoach("ok", "✓", fmt(T.okCoach, { name: item.data.t[lang] || item.data.t.en }));
      renderBoard();

      if (placedIdx >= steps.length) {
        saveRitual(function (r) {
          if (r.cleared.indexOf(curMode) < 0) r.cleared.push(curMode);
          if (bestStreak > (r.bestStreak || 0)) r.bestStreak = bestStreak;
          r.runs = (r.runs || 0) + 1;
        });
        setTimeout(showClear, 520);
      }
    } else {
      streak = 0;
      if (window.FSG) FSG.sfx("soft");
      btn.classList.remove("shake");
      void btn.offsetWidth;
      btn.classList.add("shake");
      var expected = steps[placedIdx];
      setCoach("warn", "♡", fmt(T.hintCoach, { n: placedIdx + 1, hint: expected.h[lang] || expected.h.en }));
      $("uiStreak").textContent = "🔥 0";
    }
  }

  function showClear() {
    if (window.FSG) FSG.sfx("clear");
    var acc = attempts ? Math.round((correctClicks / attempts) * 100) : 100;
    var mInfo = T.modes[curMode];
    $("mIc").textContent = mInfo.ic;
    $("mTitle").textContent = fmt(T.clearTitle, { mode: mInfo.title });
    $("mSub").textContent = T.clearSub;
    $("mStats").innerHTML =
      '<span class="fsg-pill">✓ ' + fmt(T.accuracy, { n: acc }) + "</span>" +
      '<span class="fsg-pill">🔥 ' + fmt(T.streakLbl, { n: bestStreak }) + "</span>";
    $("modalClear").hidden = false;
  }

  $("mNext").onclick = function () {
    $("modalClear").hidden = true;
    var nextIdx = (MODE_ORDER.indexOf(curMode) + 1) % MODE_ORDER.length;
    startMode(MODE_ORDER[nextIdx]);
  };
  $("mReplay").onclick = function () {
    $("modalClear").hidden = true;
    startMode(curMode);
  };

  startMode("wudu");
})();

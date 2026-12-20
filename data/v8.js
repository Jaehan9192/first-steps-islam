/* v8 (2026-12-20): daily Islam utilities — tasbih phrases, Ramadan 2027 dates, guide recitations + verified audio.
   Loaded by index.html before app.js. */
(function () {
  "use strict";
  /* Tasbih presets. Arabic copied from the app's own verified lesson phrases (data/book_lessons.js) where present. */
  var TASBIH = [
    { id: "subhan", ar: "سُبْحَانَ اللَّهِ", kpr: "수브하날라",
      m: { ko: "알라를 찬미합니다.", en: "Glory be to Allah.", bn: "আল্লাহ পবিত্র ও মহিমান্বিত।", id: "Mahasuci Allah.", ur: "اللہ پاک ہے۔", ar: "تنزيهًا لله عن كل نقص." } },
    { id: "hamd", ar: "الْحَمْدُ لِلَّهِ", kpr: "알함두 릴라",
      m: { ko: "모든 찬미는 알라께 있습니다.", en: "All praise is for Allah.", bn: "সমস্ত প্রশংসা আল্লাহর জন্য।", id: "Segala puji bagi Allah.", ur: "تمام تعریفیں اللہ کے لیے ہیں۔", ar: "الحمد كله لله." } },
    { id: "akbar", ar: "اللَّهُ أَكْبَرُ", kpr: "알라후 아크바르",
      m: { ko: "알라는 가장 위대하시다.", en: "Allah is the Greatest.", bn: "আল্লাহ সবচেয়ে মহান।", id: "Allah Mahabesar.", ur: "اللہ سب سے بڑا ہے۔", ar: "الله أعظم من كل شيء." } },
    { id: "istighfar", ar: "أَسْتَغْفِرُ اللَّهَ", kpr: "아스타그피룰라",
      m: { ko: "알라께 용서를 구합니다.", en: "I seek Allah's forgiveness.", bn: "আমি আল্লাহর কাছে ক্ষমা চাই।", id: "Aku memohon ampun kepada Allah.", ur: "میں اللہ سے بخشش مانگتا ہوں۔", ar: "أطلب المغفرة من الله." } },
    { id: "tahlil", ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", kpr: "라 일라하 일랄라",
      m: { ko: "알라 외에는 경배받을 분이 없습니다.", en: "There is no god but Allah.", bn: "আল্লাহ ছাড়া কোনো উপাস্য নেই।", id: "Tiada tuhan selain Allah.", ur: "اللہ کے سوا کوئی معبود نہیں۔", ar: "لا معبود بحق إلا الله." } }
  ];

  /* Ramadan 2027: announced by the Fiqh Council of North America (FCNA): starts Mon 8 Feb 2027, Eid al-Fitr Tue 9 Mar 2027.
     Local moon sighting may differ by ±1 day. */
  var RAMADAN = { start: "2027-02-08", eid: "2027-03-09", days: 30, year: 1448,
    src: { label: "FCNA · Ramadan 2027", url: "https://fiqhcouncil.org/ramadan-2027-announcement/" } };

  /* First-prayer guide: recitations per step (Arabic + Korean pronunciation + meaning), copied from verified lesson phrases.
     audio: only Quran recitation from a verified reciter (Mishary Rashid Alafasy, everyayah.com = verses.quran.com files). */
  var GUIDE_REC = {
    wudu: [{ ar: "بِسْمِ اللَّهِ", kpr: "비스밀라", m: { ko: "알라의 이름으로.", en: "In the name of Allah.", bn: "আল্লাহর নামে।", id: "Dengan nama Allah.", ur: "اللہ کے نام سے۔", ar: "باسم الله." } }],
    stand: [{ ar: "اللَّهُ أَكْبَرُ", kpr: "알라후 아크바르", m: { ko: "알라는 가장 위대하시다.", en: "Allah is the Greatest.", bn: "আল্লাহ সবচেয়ে মহান।", id: "Allah Mahabesar.", ur: "اللہ سب سے بڑا ہے۔", ar: "الله أعظم من كل شيء." } }],
    recite: [
      { surah: 1, label: { ko: "수라 알-파티하", en: "Surah Al-Fatihah", bn: "সূরা আল-ফাতিহা", id: "Surah Al-Fatihah", ur: "سورۃ الفاتحہ", ar: "سورة الفاتحة" }, audio: "audio/fatiha-alafasy.mp3" },
      { surah: 112, label: { ko: "수라 알-이클라스", en: "Surah Al-Ikhlas", bn: "সূরা আল-ইখলাস", id: "Surah Al-Ikhlas", ur: "سورۃ الاخلاص", ar: "سورة الإخلاص" }, audio: "audio/ikhlas-alafasy.mp3" }
    ],
    ruku: [{ ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ", kpr: "수브하나 랍비얄 아짐", m: { ko: "위대하신 나의 주님을 찬미합니다.", en: "Glory be to my Lord, the Almighty.", bn: "মহান আমার প্রতিপালকের পবিত্রতা ঘোষণা করছি।", id: "Mahasuci Tuhanku Yang Mahaagung.", ur: "پاک ہے میرا رب عظمت والا۔", ar: "سبحان ربي العظيم." } }],
    up: [
      { ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ", kpr: "사미알라후 리만 하미다", m: { ko: "알라는 자신을 찬미하는 자의 말을 들으십니다.", en: "Allah hears the one who praises Him.", bn: "আল্লাহ তার কথা শোনেন যে তাঁর প্রশংসা করে।", id: "Allah mendengar orang yang memuji-Nya.", ur: "اللہ نے اس کی سن لی جس نے اس کی تعریف کی۔", ar: "سمع الله لمن حمده." } },
      { ar: "رَبَّنَا وَلَكَ الْحَمْدُ", kpr: "랍바나 와 라칼 함드", m: { ko: "우리 주님이시여, 모든 찬미는 당신께 있습니다.", en: "Our Lord, to You belongs all praise.", bn: "হে আমাদের প্রতিপালক, সমস্ত প্রশংসা আপনারই।", id: "Wahai Tuhan kami, bagi-Mu segala puji.", ur: "اے ہمارے رب! تمام تعریفیں تیرے ہی لیے ہیں۔", ar: "ربنا ولك الحمد." } }
    ],
    sujud: [{ ar: "سُبْحَانَ رَبِّيَ الأَعْلَى", kpr: "수브하나 랍비얄 아을라", m: { ko: "가장 높으신 나의 주님을 찬미합니다.", en: "Glory be to my Lord, the Most High.", bn: "সর্বোচ্চ আমার প্রতিপালকের পবিত্রতা ঘোষণা করছি।", id: "Mahasuci Tuhanku Yang Mahatinggi.", ur: "پاک ہے میرا رب جو سب سے بلند ہے۔", ar: "سبحان ربي الأعلى." } }],
    sit: [{ ar: "رَبِّ اغْفِرْ لِي", kpr: "랍비그피르 리", m: { ko: "나의 주님이시여, 저를 용서해 주세요.", en: "My Lord, forgive me.", bn: "হে আমার প্রতিপালক, আমাকে ক্ষমা করুন।", id: "Wahai Tuhanku, ampunilah aku.", ur: "اے میرے رب! مجھے بخش دے۔", ar: "رب اغفر لي." } }],
    end: [
      { parts: ["التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ", "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"],
        kpr: "앗타히야투 릴라히 왓살라와투 왓타이이바트 … 와 아슈하드 안나 무함마단 압두후 와 라술루후",
        m: { ko: "타샤후드: 모든 인사와 기도와 좋은 것은 알라께 있습니다. … 무함마드가 그분의 종이자 사도임을 증언합니다.", en: "Tashahhud: All greetings, prayers and good things are for Allah. … I bear witness that Muhammad is His servant and Messenger.", bn: "তাশাহহুদ: সমস্ত অভিবাদন, সালাত ও পবিত্র বিষয় আল্লাহর জন্য। … আমি সাক্ষ্য দিচ্ছি যে মুহাম্মাদ তাঁর বান্দা ও রাসূল।", id: "Tasyahud: Segala penghormatan, salat, dan kebaikan hanya bagi Allah. … Aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya.", ur: "تشہد: تمام قولی، بدنی اور مالی عبادتیں اللہ کے لیے ہیں۔ … میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔", ar: "التشهد: التحيات لله والصلوات والطيبات … وأشهد أن محمدًا عبده ورسوله." } },
      { ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", kpr: "앗살라무 알라이쿰 와 라흐마툴라", m: { ko: "살람: 여러분에게 평화와 알라의 자비가 있기를.", en: "Salam: Peace be upon you and the mercy of Allah.", bn: "সালাম: আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।", id: "Salam: Semoga keselamatan dan rahmat Allah tercurah kepada kalian.", ur: "سلام: تم پر سلامتی اور اللہ کی رحمت ہو۔", ar: "السلام: السلام عليكم ورحمة الله." } }
    ]
  };

  window.V8 = { tasbih: TASBIH, ramadan: RAMADAN, guideRec: GUIDE_REC };
})();

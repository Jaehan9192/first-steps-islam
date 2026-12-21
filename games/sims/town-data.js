/* 나의 무슬림 라이프: 무슬림 타운 — v11 World, NPCs, Authentic 5-Step Halal Nikah & World Travel Data
   6 Languages: ko, en, id, bn, ur, ar (RTL for ur/ar) */
(function () {
  "use strict";
  var D = window.SIMS_DATA;
  if (!D) return;

  var LOCATIONS = [
    {
      id: "home",
      icon: "🏠",
      name: { ko: "내 집", en: "My Home", id: "Rumahku", bn: "আমার বাড়ি", ur: "میرا گھر", ar: "منزلي" },
      desc: {
        ko: "예배·요리·휴식·집꾸미기와 가족의 안식처",
        en: "Prayer, cooking, rest, decor & warm family life",
        id: "Shalat, masak, istirahat, dekorasi & keluarga",
        bn: "নামাজ, রান্না, বিশ্রাম, ঘর সাজানো ও পরিবার",
        ur: "نماز، کھانا، آرام، سجاوٹ اور خاندانی سکون",
        ar: "الصلاة والطبخ والراحة والديكور وحياة الأسرة"
      },
      img: null, // uses HOUSES[houseTier]
      npcs: []
    },
    {
      id: "masjid",
      icon: "🕌",
      name: { ko: "동네 마스지드", en: "Community Masjid", id: "Masjid Lingkungan", bn: "মহল্লার মসজিদ", ur: "محلے کی مسجد", ar: "مسجد الحي" },
      desc: {
        ko: "우두 분수 · 합동 예배 · 이맘 강연 · 사다카 · 니카흐 예식",
        en: "Wudu fountain · Congregational prayer · Khutbah · Sadaqah · Nikah",
        id: "Wudhu · Shalat berjamaah · Kajian Imam · Sedekah · Nikah",
        bn: "অযু · জামাতে নামাজ · ইমামের বয়ান · সদকা · নিকাহ",
        ur: "وضو · باجماعت نماز · امام کا بیان · صدقہ · نکاح",
        ar: "الوضوء · صلاة الجماعة · درس الإمام · الصدقة · عقد النكاح"
      },
      img: "sprites/loc_masjid.webp",
      stations: {
        wudu:    { x: 0.59, y: 0.69, icon: "💧" },
        prayer:  { x: 0.38, y: 0.54, icon: "🕌" },
        imam:    { x: 0.45, y: 0.47, icon: "📖" },
        sadaqah: { x: 0.72, y: 0.60, icon: "🤲" },
        nikah:   { x: 0.54, y: 0.47, icon: "💍" },
        center:  { x: 0.56, y: 0.76 }
      },
      npcs: ["imam_yunus", "tariq", "maryam"]
    },
    {
      id: "bazaar",
      icon: "☕",
      name: { ko: "할랄 시장 & 카페", en: "Halal Market & Cafe", id: "Pasar & Kafe Halal", bn: "হালাল বাজার ও ক্যাফে", ur: "حلال بازار اور کیفے", ar: "السوق والمقهى الحلال" },
      desc: {
        ko: "신선한 할랄 장보기 · 카페 운영 · 이웃 차담 · 왈리 만남",
        en: "Fresh halal groceries · Cafe shift · Tea with neighbors · Wali meeting",
        id: "Belanja halal · Kelola kafe · Teh bersama tetangga · Pertemuan Wali",
        bn: "হালাল বাজার · ক্যাফে কাজ · প্রতিবেশীর সাথে চা · ওয়ালি সাক্ষাৎ",
        ur: "حلال خریداری · کیفے کا کام · پڑوسیوں کے ساتھ چائے · ولی ملاقات",
        ar: "تسوق حلال · عمل بالمقهى · شاي مع الجيران · لقاء الولي"
      },
      img: "sprites/loc_bazaar.webp",
      stations: {
        groceries: { x: 0.27, y: 0.43, icon: "🧺" },
        cafe:      { x: 0.54, y: 0.50, icon: "☕" },
        boutique:  { x: 0.73, y: 0.42, icon: "🧣" },
        wali:      { x: 0.47, y: 0.73, icon: "🫖" },
        center:    { x: 0.42, y: 0.60 }
      },
      npcs: ["hasan", "sarah"]
    },
    {
      id: "work",
      icon: "💼",
      name: { ko: "직장 & 스튜디오", en: "Workplace & Studio", id: "Kantor & Studio", bn: "কর্মস্থল ও স্টুডিও", ur: "دفتر اور اسٹوڈیو", ar: "العمل والاستوديو" },
      desc: {
        ko: "할랄 직업 출근 근무 · 스킬 연마 · 동료와 커피 브레이크",
        en: "Halal career shift · Skill study · Coffee break with colleagues",
        id: "Kerja halal · Asah keahlian · Istirahat kopi bersama rekan",
        bn: "হালাল চাকরি · দক্ষতা অর্জন · সহকর্মীদের সাথে কফি বিরতি",
        ur: "حلال ملازمت · مہارت سیکھنا · ساتھیوں کے ساتھ کافی وقفہ",
        ar: "عمل حلال · تطوير المهارات · استراحة قهوة مع الزملاء"
      },
      img: "sprites/loc_work.webp",
      stations: {
        studio: { x: 0.30, y: 0.39, icon: "🎬" },
        desk:   { x: 0.76, y: 0.62, icon: "💻" },
        coffee: { x: 0.67, y: 0.34, icon: "☕" },
        center: { x: 0.46, y: 0.66 }
      },
      npcs: ["zayd", "tariq"]
    },
    {
      id: "park",
      icon: "🌴",
      name: { ko: "오아시스 공원", en: "Oasis Park", id: "Taman Oasis", bn: "ওসিস পার্ক", ur: "نخلستان پارک", ar: "حديقة الواحة" },
      desc: {
        ko: "지크르 산책 · 이웃 피크닉 · 왈리마 잔치 · 세계 여행 출발",
        en: "Dhikr walk · Picnic · Walimah feast · World Travel Gate",
        id: "Jalan dzikir · Piknik · Walimah · Gerbang Wisata Dunia",
        bn: "জিকির হাঁটা · পিকনিক · ওয়ালিমা ভোজ · বিশ্ব ভ্রমণ গেট",
        ur: "ذکر کی سیر · پکنک · دعوت ولیمہ · عالمی سفر کا دروازہ",
        ar: "نزهة الذكر · نزهة عائلية · وليمة العرس · بوابة السفر العالمي"
      },
      img: "sprites/loc_park.webp",
      stations: {
        walk:    { x: 0.46, y: 0.49, icon: "🌿" },
        picnic:  { x: 0.74, y: 0.38, icon: "🧺" },
        walimah: { x: 0.24, y: 0.56, icon: "🎉" },
        travel:  { x: 0.39, y: 0.76, icon: "✈️" },
        center:  { x: 0.60, y: 0.70 }
      },
      npcs: ["maryam", "sarah", "zayd"]
    }
  ];

  // 6 Living 100% Faceless Town NPCs
  var NPCS = [
    {
      id: "imam_yunus",
      gender: "m", head: "turban", outfit: "thobe_w", skin: "olive", beard: "sunnah", glasses: "none", accent: "none",
      posByLoc: { masjid: { x: 0.44, y: 0.46 } },
      name: { ko: "이맘 유누스", en: "Imam Yunus", id: "Imam Yunus", bn: "ইমাম ইউনুস", ur: "امام یونس", ar: "الإمام يونس" },
      role: { ko: "동네 마스지드 이맘", en: "Masjid Imam", id: "Imam Masjid", bn: "মসজিদের ইমাম", ur: "مسجد کے امام", ar: "إمام المسجد" },
      quote: {
        ko: "앗살라무 알라이쿰! 마음의 평온은 알라를 기억하는 데서 시작됩니다.",
        en: "Assalamu Alaikum! Peace of heart begins with remembering Allah.",
        id: "Assalamu'alaikum! Ketenangan hati dimulai dengan mengingat Allah.",
        bn: "আসসালামু আলাইকুম! অন্তরের প্রশান্তি আল্লাহর স্মরণেই।",
        ur: "السلام علیکم! دل کا سکون اللہ کے ذکر میں ہے۔",
        ar: "السلام عليكم! طمأنينة القلب تبدأ بذكر الله."
      }
    },
    {
      id: "hasan",
      gender: "m", head: "kufi_e", outfit: "djellaba", skin: "tan", beard: "short", glasses: "none", accent: "none",
      posByLoc: { bazaar: { x: 0.31, y: 0.46 } },
      name: { ko: "하산 상인", en: "Merchant Hasan", id: "Pedagang Hasan", bn: "ব্যবসায়ী হাসান", ur: "تاجر حسن", ar: "التاجر حسن" },
      role: { ko: "할랄 시장 · 대추야자 상인", en: "Halal Market Merchant", id: "Pedagang Pasar Halal", bn: "হালাল বাজারের ব্যবসায়ী", ur: "حلال بازار کے تاجر", ar: "تاجر السوق الحلال" },
      quote: {
        ko: "정직한 저울과 따뜻한 미소가 장사의 바라카랍니다!",
        en: "Honest scales and a warm smile bring Barakah to trade!",
        id: "Timbangan jujur dan senyum hangat membawa berkah!",
        bn: "সৎ ওজন আর মিষ্টি হাসিই ব্যবসায় বরকত আনে!",
        ur: "ایماندارانہ ناپ تول اور مسکراہٹ کاروبار میں برکت لاتی ہے!",
        ar: "الميزان الصادق والابتسامة الدافئة يجلبان البركة في التجارة!"
      }
    },
    {
      id: "tariq",
      gender: "m", head: "taqiyah", outfit: "panjabi", skin: "brown", beard: "short", glasses: "round", accent: "none",
      posByLoc: { masjid: { x: 0.67, y: 0.63 }, work: { x: 0.36, y: 0.49 } },
      name: { ko: "타릭", en: "Tariq", id: "Tariq", bn: "তারিক", ur: "طارق", ar: "طارق" },
      role: { ko: "방글라데시 이웃 · 개발자", en: "Bangladeshi Neighbor · Dev", id: "Tetangga Bangladesh · Dev", bn: "বাংলাদেশি বন্ধু · ডেভেলপার", ur: "بنگلہ دیشی دوست · ڈیولپر", ar: "جار بنغلاديشي · مطور" },
      quote: {
        ko: "오늘 합동 예배 같이 드려서 정말 좋았어요! 다카 비리야니 꼭 드셔보세요.",
        en: "So glad to pray together today! You must try Dhaka Biryani sometime.",
        id: "Senang sekali shalat bersama hari ini! Cobain Biryani Dhaka ya.",
        bn: "আজ একসাথে নামাজ পড়ে খুব ভালো লাগল! ঢাকার বিরিয়ানি অবশ্যই খাবেন।",
        ur: "آج ساتھ نماز پڑھ کر بہت خوشی ہوئی! ڈھاکہ بریانی ضرور چکھیں۔",
        ar: "سعيد بالصلاة معاً اليوم! يجب أن تجرب برياني دكا يوماً ما."
      }
    },
    {
      id: "sarah",
      gender: "f", head: "rose", outfit: "gamis", skin: "tan", beard: "none", glasses: "none", accent: "pin",
      posByLoc: { bazaar: { x: 0.65, y: 0.56 }, park: { x: 0.67, y: 0.50 } },
      name: { ko: "사라", en: "Sarah", id: "Sarah", bn: "সারা", ur: "سارہ", ar: "سارة" },
      role: { ko: "인도네시아 이웃 · 할랄 바리스타", en: "Indonesian Neighbor · Barista", id: "Tetangga Indonesia · Barista", bn: "ইন্দোনেশিয়ান বন্ধু · বারিস্তা", ur: "انڈونیشیائی دوست · بارسٹا", ar: "جارة إندونيسية · باريستا" },
      quote: {
        ko: "향긋한 민트티 한 잔 어때요? 동네 이웃들과 나누면 더 맛있어요.",
        en: "Care for a fragrant mint tea? Everything tastes sweeter shared with neighbors.",
        id: "Mau teh mint hangat? Lebih nikmat diminum bersama tetangga.",
        bn: "এক কাপ পুদিনা চা খাবেন? প্রতিবেশীদের সাথে ভাগ করলে স্বাদ দ্বিগুণ হয়।",
        ur: "خوشبودار پودینے کی چائے پیئیں گے؟ پڑوسیوں کے ساتھ مل کر پینا زیادہ خوشگوار ہے۔",
        ar: "هل تود كوباً من شاي النعناع؟ كل شيء أطيب بمشاركة الجيران."
      }
    },
    {
      id: "zayd",
      gender: "m", head: "peci", outfit: "melayu", skin: "olive", beard: "none", glasses: "rect", accent: "none",
      posByLoc: { work: { x: 0.63, y: 0.48 }, park: { x: 0.72, y: 0.64 } },
      name: { ko: "자이드", en: "Zayd", id: "Zayd", bn: "যায়েদ", ur: "زید", ar: "زيد" },
      role: { ko: "말레이시아 이웃 · 크리에이터", en: "Malaysian Neighbor · Creator", id: "Tetangga Malaysia · Kreator", bn: "মালয়েশিয়ান বন্ধু · ক্রিয়েটর", ur: "ملائیشین دوست · تخلیق کار", ar: "جار ماليزي · صانع محتوى" },
      quote: {
        ko: "유익한 콘텐츠를 만드는 것도 아름다운 사다카 자리아가 될 수 있어요!",
        en: "Creating beneficial content can also be a beautiful Sadaqah Jariyah!",
        id: "Membuat konten bermanfaat juga bisa jadi sedekah jariyah yang indah!",
        bn: "উপকারী কনটেন্ট তৈরি করাও সুন্দর সদকায়ে জারিয়া হতে পারে!",
        ur: "مفید مواد بنانا بھی ایک خوبصورت صدقہ جاریہ بن سکتا ہے!",
        ar: "صناعة المحتوى النافع قد تكون صدقة جارية جميلة!"
      }
    },
    {
      id: "maryam",
      gender: "f", head: "emerald", outfit: "shalwar", skin: "brown", beard: "none", glasses: "none", accent: "brooch",
      posByLoc: { park: { x: 0.30, y: 0.59 }, masjid: { x: 0.33, y: 0.64 } },
      name: { ko: "마리암", en: "Maryam", id: "Maryam", bn: "মারিয়াম", ur: "مریم", ar: "مريم" },
      role: { ko: "파키스탄 이웃 · 교사", en: "Pakistani Neighbor · Teacher", id: "Tetangga Pakistan · Guru", bn: "পাকিস্তানি বন্ধু · শিক্ষিকা", ur: "پاکستانی دوست · استانی", ar: "جارة باكستانية · معلمة" },
      quote: {
        ko: "공원 연못을 보며 수브하날라를 외우면 하루 피로가 싹 풀려요.",
        en: "Saying SubhanAllah by the oasis pond washes away the day's fatigue.",
        id: "Mengucap SubhanAllah di tepi kolam taman menghilangkan lelah.",
        bn: "পার্কের পুকুরের পাশে সুবহানাল্লাহ বললে সারাদিনের ক্লান্তি দূর হয়।",
        ur: "پارک کے تالاب کے پاس سبحان اللہ کہنے سے دن بھر کی تھکان اتر جاتی ہے۔",
        ar: "قول سبحان الله عند بركة الحديقة يزيل تعب اليوم كله."
      }
    }
  ];

  // Authentic Halal Ta'aruf Prospects (3 female for male player, 3 male for female player)
  var PROSPECTS = {
    f: [
      {
        id: "p_fatima", gender: "f", head: "ivory", outfit: "gamis", skin: "tan", accent: "pin", glasses: "none", beard: "none",
        name: { ko: "파티마", en: "Fatima", id: "Fatimah", bn: "ফাতিমা", ur: "فاطمہ", ar: "فاطمة" },
        bio: {
          ko: "인도네시아 · 이슬람 아동 교육자 · 온화하고 꾸란 암송을 사랑해요",
          en: "Indonesia · Islamic Educator · Gentle heart who loves Quran recitation",
          id: "Indonesia · Pendidik Islam · Lembut & mencintai tilawah Al-Qur'an",
          bn: "ইন্দোনেশিয়া · ইসলামি শিক্ষিকা · বিনয়ী ও কুরআন তিলাওয়াতপ্রিয়",
          ur: "انڈونیشیا · اسلامی معلمہ · نرم مزاج اور تلاوتِ قرآن سے محبت",
          ar: "إندونيسيا · معلمة إسلامية · لطيفة وتحب تلاوة القرآن"
        }
      },
      {
        id: "p_zainab", gender: "f", head: "rose", outfit: "shalwar", skin: "brown", accent: "brooch", glasses: "round", beard: "none",
        name: { ko: "자이나브", en: "Zainab", id: "Zainab", bn: "জয়নব", ur: "زینب", ar: "زينب" },
        bio: {
          ko: "파키스탄 · 소아과 의사 · 가족과 이웃을 따뜻하게 돌보는 성품",
          en: "Pakistan · Pediatric Doctor · Caring soul devoted to family & community",
          id: "Pakistan · Dokter Anak · Penyayang keluarga dan tetangga",
          bn: "পাকিস্তান · শিশু চিকিৎসক · পরিবার ও সমাজের প্রতি যত্নশীল",
          ur: "پاکستان · بچوں کی ڈاکٹر · خاندان اور پڑوسیوں کی خدمت گزار",
          ar: "باكستان · طبيبة أطفال · محبة للأسرة وخدمة المجتمع"
        }
      },
      {
        id: "p_noor", gender: "f", head: "emerald", outfit: "kurung", skin: "olive", accent: "pearl", glasses: "none", beard: "none",
        name: { ko: "누르", en: "Noor", id: "Nur", bn: "নূর", ur: "نور", ar: "نور" },
        bio: {
          ko: "말레이시아 · 할랄 요리 연구가 · 손님 대접과 사다카를 즐겨요",
          en: "Malaysia · Halal Chef · Loves hospitality, baking & charity",
          id: "Malaysia · Koki Halal · Suka menjamu tamu dan bersedekah",
          bn: "মালয়েশিয়া · হালাল শেফ · অতিথিসেবা ও দানশীলতা পছন্দ করেন",
          ur: "ملائیشیا · حلال شیف · مہمان نوازی اور صدقہ کی شوقین",
          ar: "ماليزيا · طاهية حلال · تحب إكرام الضيف والصدقة"
        }
      }
    ],
    m: [
      {
        id: "p_yusuf", gender: "m", head: "kufi_e", outfit: "panjabi", skin: "brown", beard: "short", glasses: "round", accent: "none",
        name: { ko: "유수프", en: "Yusuf", id: "Yusuf", bn: "ইউসুফ", ur: "یوسف", ar: "يوسف" },
        bio: {
          ko: "방글라데시 · 소프트웨어 개발자 · 성실하고 다정한 예배 동반자",
          en: "Bangladesh · Software Engineer · Sincere, kind & steadfast in Salah",
          id: "Bangladesh · Insinyur Perangkat Lunak · Tulus & tekun beribadah",
          bn: "বাংলাদেশ · সফটওয়্যার ইঞ্জিনিয়ার · বিনয়ী, সৎ ও নামাজি",
          ur: "بنگلہ دیش · سافٹ ویئر انجینئر · مخلص، شفیق اور نماز کا پابند",
          ar: "بنغلاديش · مهندس برمجيات · صادق وخلوق ومحافظ على الصلاة"
        }
      },
      {
        id: "p_omar", gender: "m", head: "ghutra", outfit: "thobe_w", skin: "olive", beard: "sunnah", glasses: "none", accent: "none",
        name: { ko: "오마르", en: "Omar", id: "Umar", bn: "উমর", ur: "عمر", ar: "عمر" },
        bio: {
          ko: "아랍 · 할랄 카페 대표 · 넉넉한 인품과 가족 중심의 가치관",
          en: "Arab · Halal Cafe Founder · Generous spirit & family-first values",
          id: "Arab · Pendiri Kafe Halal · Dermawan & mengutamakan keluarga",
          bn: "আরব · হালাল ক্যাফে প্রতিষ্ঠাতা · উদার মন ও পরিবারকেন্দ্রিক",
          ur: "عرب · حلال کیفے بانی · سخی دل اور خاندانی اقدار کا حامل",
          ar: "عربي · مؤسس مقهى حلال · كريم الخلق ويقدر الحياة الأسرية"
        }
      },
      {
        id: "p_ibrahim", gender: "m", head: "peci", outfit: "koko", skin: "tan", beard: "short", glasses: "none", accent: "none",
        name: { ko: "이브라힘", en: "Ibrahim", id: "Ibrahim", bn: "ইব্রাহিম", ur: "ابراہیم", ar: "إبراهيم" },
        bio: {
          ko: "인도네시아 · 건축가 · 차분하고 유머러스하며 부모님께 효도해요",
          en: "Indonesia · Architect · Calm, warm humor & deeply respectful to elders",
          id: "Indonesia · Arsitek · Tenang, hangat & berbakti kepada orang tua",
          bn: "ইন্দোনেশিয়া · স্থপতি · শান্ত, হাসিখুশি ও মা-বাবার প্রতি শ্রদ্ধাশীল",
          ur: "انڈونیشیا · آرکیٹیکٹ · پُرسکون، خوش اخلاق اور والدین کا فرمانبردار",
          ar: "إندونيسيا · مهندس معماري · هادئ وبار بوالديه"
        }
      }
    ]
  };

  // 6 World Travel Destinations + Unlocked Recipes
  var TRAVELS = [
    {
      id: "dhaka", flag: "🇧🇩", cost: 80, recipeId: "dhaka_biryani",
      name: { ko: "방글라데시 다카", en: "Dhaka, Bangladesh", id: "Dhaka, Bangladesh", bn: "ঢাকা, বাংলাদেশ", ur: "ڈھاکہ، بنگلہ دیش", ar: "دكا، بنغلاديش" },
      souvenir: { ko: "잠다니 스카프", en: "Jamdani Scarf", id: "Syal Jamdani", bn: "জামদানি স্কার্ফ", ur: "جامدانی اسکارف", ar: "وشاح جامداني" },
      postcard: {
        ko: "다카의 따뜻한 무슬림 환대와 향긋한 카치 비리야니 레시피를 배웠어요!",
        en: "Experienced Dhaka's warm Muslim hospitality and learned authentic Biryani!",
        id: "Merasakan keramahan Muslim Dhaka & belajar resep Biryani asli!",
        bn: "ঢাকার আন্তরিক আতিথেয়তা আর আসল কাচ্চি বিরিয়ানির রেসিপি শিখে এলাম!",
        ur: "ڈھاکہ کی پُرخلوص مہمان نوازی دیکھی اور اصلی بریانی کی ترکیب سیکھی!",
        ar: "عشت كرم الضيافة في دكا وتعلمت وصفة البرياني الأصيلة!"
      }
    },
    {
      id: "jakarta", flag: "🇮🇩", cost: 90, recipeId: "beef_rendang",
      name: { ko: "인도네시아 자카르타", en: "Jakarta, Indonesia", id: "Jakarta, Indonesia", bn: "জাকার্তা, ইন্দোনেশিয়া", ur: "جکارتہ، انڈونیشیا", ar: "جاكرتا، إندونيسيا" },
      souvenir: { ko: "바틱 등불", en: "Batik Lantern", id: "Lentera Batik", bn: "বাটিক লণ্ঠন", ur: "باٹک لالٹین", ar: "فانوس باتيك" },
      postcard: {
        ko: "이스티클랄 대모스크의 평온함과 깊은 풍미의 비프 렌당을 맛봤어요!",
        en: "Felt Istiqlal Mosque's serenity and unlocked rich Beef Rendang!",
        id: "Merasakan kedamaian Masjid Istiqlal & membuka resep Rendang!",
        bn: "ইস্তিকলাল মসজিদের প্রশান্তি আর মজাদার বিফ রেনদাং শিখে এলাম!",
        ur: "مسجد استقلال کا سکون محسوس کیا اور بیف ریندانگ کی ترکیب سیکھی!",
        ar: "شعرت بسكينة مسجد الاستقلال وتعلمت وصفة الريندانغ الشهية!"
      }
    },
    {
      id: "kl", flag: "🇲🇾", cost: 90, recipeId: "nasi_lemak",
      name: { ko: "말레이시아 쿠알라룸푸르", en: "Kuala Lumpur, Malaysia", id: "Kuala Lumpur, Malaysia", bn: "কুয়ালালামপুর, মালয়েশিয়া", ur: "کوالالمپور، ملائیشیا", ar: "كوالالمبور، ماليزيا" },
      souvenir: { ko: "송켓 직물", en: "Songket Tapestry", id: "Kain Songket", bn: "সংকেট বস্ত্র", ur: "سونگکیٹ کپڑا", ar: "نسيج سونغكيت" },
      postcard: {
        ko: "할랄 천국 쿠알라룸푸르에서 코코넛 향 가득한 나시 르막을 배웠어요!",
        en: "Explored Halal paradise KL and unlocked fragrant Nasi Lemak!",
        id: "Menjelajahi surga halal KL & membuka resep Nasi Lemak!",
        bn: "হালাল খাবারের শহর কুয়ালালামপুরে নাসি লেমাক রান্না শিখলাম!",
        ur: "حلال کھانوں کے شہر کوالالمپور میں ناسی لیمک بنانا سیکھا!",
        ar: "استمتعت بالأجواء الحلال في كوالالمبور وتعلمت وصفة ناسي ليماك!"
      }
    },
    {
      id: "lahore", flag: "🇵🇰", cost: 100, recipeId: "chicken_karahi",
      name: { ko: "파키스탄 라호르", en: "Lahore, Pakistan", id: "Lahore, Pakistan", bn: "লাহোর, পাকিস্তান", ur: "لاہور، پاکستان", ar: "لاهور، باكستان" },
      souvenir: { ko: "물타니 도자기", en: "Multani Pottery", id: "Keramik Multani", bn: "মুলতানি মৃৎশিল্প", ur: "ملتانی مٹی کے برتن", ar: "فخار ملتاني" },
      postcard: {
        ko: "바드샤히 모스크의 노을 아래 정통 라호르 치킨 카라히 비법을 얻었어요!",
        en: "Watched sunset at Badshahi Mosque and unlocked Lahore Chicken Karahi!",
        id: "Menikmati senja Masjid Badshahi & membuka resep Chicken Karahi!",
        bn: "বাদশাহী মসজিদের সূর্যাস্ত দেখে লাহোরের চিকেন কারাহি শিখে এলাম!",
        ur: "بادشاہی مسجد میں غروب آفتاب دیکھا اور لاہوری چکن کڑاہی سیکھی!",
        ar: "شاهدت الغروب في مسجد بادشاهي وتعلمت وصفة دجاج كراهي!"
      }
    },
    {
      id: "marrakech", flag: "🇲🇦", cost: 120, recipeId: "moroccan_tagine",
      name: { ko: "모로코 마라케시", en: "Marrakech, Morocco", id: "Marrakesh, Maroko", bn: "মারাকেশ, মরক্কো", ur: "مراکش، مراکش", ar: "مراكش، المغرب" },
      souvenir: { ko: "황동 찻잔 세트", en: "Brass Tea Set", id: "Set Teh Kuningan", bn: "পিতলের চা সেট", ur: "پیتل کا چائے سیٹ", ar: "طقم شاي نحاسي" },
      postcard: {
        ko: "붉은 메디나의 향신료 골목에서 모로코 타진 레시피를 배웠어요!",
        en: "Strolled Marrakech's spice lanes and unlocked Moroccan Tagine!",
        id: "Menyusuri pasar rempah Marrakesh & membuka resep Tagine!",
        bn: "মারাকেশের মশলার গলি ঘুরে মরক্কান তাজিন রেসিপি শিখে এলাম!",
        ur: "مراکش کے مصالحہ بازار کی سیر کی اور مراکشی طاجن بنانا سیکھا!",
        ar: "تجولت في أسواق مراكش وتعلمت وصفة الطاجين المغربي!"
      }
    },
    {
      id: "seoul", flag: "🇰🇷", cost: 110, recipeId: "halal_bulgogi",
      name: { ko: "한국 서울 이태원", en: "Itaewon, Seoul", id: "Itaewon, Seoul", bn: "ইতায়েওন, সিউল", ur: "اتائیون، سیول", ar: "إيتايون، سيول" },
      souvenir: { ko: "청자 찻잔", en: "Celadon Tea Cup", id: "Cangkir Seladon", bn: "সেলাডন চায়ের কাপ", ur: "سیلاڈون چائے کا کپ", ar: "فنجان شاي سيلادون" },
      postcard: {
        ko: "서울 중앙성원에서 예배드리고 맛있는 할랄 불고기 레시피를 배웠어요!",
        en: "Prayed at Seoul Central Mosque and unlocked delicious Halal Bulgogi!",
        id: "Shalat di Masjid Pusat Seoul & membuka resep Bulgogi Halal!",
        bn: "সিউল সেন্ট্রাল মসজিদে নামাজ পড়ে হালাল বুলগোগি রান্না শিখলাম!",
        ur: "سیول سینٹرل مسجد میں نماز پڑھی اور مزیدار حلال بلگوگی سیکھی!",
        ar: "صليت في مسجد سيول المركزي وتعلمت وصفة البولغوغي الحلال!"
      }
    }
  ];

  // World Travel Bonus Halal Recipes (appended to D.RECIPES)
  var WORLD_RECIPES = [
    { id: "dhaka_biryani", icon: "🍛", cost: 28, reqLv: 1, travelReq: "dhaka", hunger: 44, joy: 22, xp: 24,
      name: { ko: "다카 비리야니", en: "Dhaka Biryani", id: "Biryani Dhaka", bn: "ঢাকার কাচ্চি বিরিয়ানি", ur: "ڈھاکہ بریانی", ar: "برياني دكا" } },
    { id: "beef_rendang", icon: "🥘", cost: 30, reqLv: 1, travelReq: "jakarta", hunger: 46, joy: 24, xp: 26,
      name: { ko: "비프 렌당", en: "Beef Rendang", id: "Rendang Daging", bn: "বিফ রেনদাং", ur: "بیف ریندانگ", ar: "ريندانغ اللحم" } },
    { id: "nasi_lemak", icon: "🍚", cost: 24, reqLv: 1, travelReq: "kl", hunger: 40, joy: 20, xp: 22,
      name: { ko: "나시 르막", en: "Nasi Lemak", id: "Nasi Lemak", bn: "নাসি লেমাক", ur: "ناسی لیمک", ar: "ناسي ليماك" } },
    { id: "chicken_karahi", icon: "🍲", cost: 28, reqLv: 1, travelReq: "lahore", hunger: 44, joy: 22, xp: 24,
      name: { ko: "치킨 카라히", en: "Chicken Karahi", id: "Chicken Karahi", bn: "চিকেন কারাহি", ur: "لاہوری چکن کڑاہی", ar: "دجاج كراهي" } },
    { id: "moroccan_tagine", icon: "🫕", cost: 32, reqLv: 1, travelReq: "marrakech", hunger: 48, joy: 26, xp: 28,
      name: { ko: "모로코 타진", en: "Moroccan Tagine", id: "Tagine Maroko", bn: "মরক্কান তাজিন", ur: "مراکشی طاجن", ar: "طاجين مغربي" } },
    { id: "halal_bulgogi", icon: "🥩", cost: 30, reqLv: 1, travelReq: "seoul", hunger: 46, joy: 26, xp: 26,
      name: { ko: "할랄 불고기", en: "Halal Bulgogi", id: "Bulgogi Halal", bn: "হালাল বুলগোগি", ur: "حلال بلگوگی", ar: "بولغوغي حلال" } }
  ];

  // Append world recipes to D.RECIPES
  if (Array.isArray(D.RECIPES)) {
    WORLD_RECIPES.forEach(function (wr) {
      if (!D.RECIPES.some(function (x) { return x.id === wr.id; })) D.RECIPES.push(wr);
    });
  }

  // 6-Language UI Strings for Muslim Town, NPCs, 5-Step Authentic Halal Nikah & World Travel
  var TOWN_UI = {
    ko: {
      tabTown: "타운", tabCookShop: "요리·상점", tabFamilyNikah: "가족·결혼", tabHomeRamadan: "집·라마단",
      townMapBtn: "타운 이동", townTitle: "무슬림 타운 지도", hereBadge: "현재 위치", goBtn: "이동하기",
      neighborsTitle: "동네 이웃들", travelTitle: "세계 여행", passportCount: "여권 스탬프",
      travelBtn: "여행 떠나기", visitedBtn: "다시 여행", travelLocked: "✈️ {place} 여행으로 해금",
      // Quick actions per location
      qaCongPray: "합동예배", qaKhutbah: "이맘강연", qaSadaqah: "사다카",
      qaGroceries: "장보기", qaCafeShift: "카페운영", qaTea: "이웃차담",
      qaWorkShift: "출근근무", qaSkill: "스킬연마", qaCoffee: "커피휴식", qaGoHome: "귀가",
      qaWalk: "지크르산책", qaPicnic: "피크닉", qaTravel: "세계여행",
      // Market & groceries
      groceriesTitle: "할랄 시장 장보기", groceriesDesc: "신선한 할랄 식재료를 사두면 요리할 때 포만감 +12 보너스가 붙어요!",
      groceriesStock: "보유 식재료", buyGroceries: "신선한 식재료 묶음 (+3회)",
      groceriesBought: "신선한 할랄 식재료 3회분을 장바구니에 담았어요! 🧺",
      // Actions feedback
      congPrayDone: "마스지드 합동 예배 완료! 바라카 2배 ✨",
      khutbahDone: "이맘 유누스의 따뜻한 강연을 들었어요! 이만 +14 📖",
      sadaqahDone: "사다카(기부)를 나눴어요! 나누면 더 큰 바라카가 돌아와요 🤲",
      cafeShiftDone: "할랄 카페 일일 운영 완료! +{g}🪙 ☕",
      teaDone: "이웃들과 향긋한 민트티를 나누며 웃음꽃을 피웠어요! 🫖",
      skillDone: "업무 스킬을 열심히 연마했어요! 승진 경험치 UP 📚",
      coffeeDone: "동료와 따뜻한 에스프레소 휴식! 체력·행복 충전 ☕",
      walkDone: "오아시스 공원을 거닐며 수브하날라 지크르 산책 완료 🌿",
      picnicDone: "가족·이웃과 함께하는 평화로운 공원 피크닉! 🧺",
      // NPC interaction
      npcTitle: "이웃과 인사하기", friendLv: "친밀도", greetBtn: "앗살라무 알라이쿰 인사",
      chatBtn: "따뜻한 대화 나누기", giftBtn: "대추야자 선물 (15🪙)",
      greetToast: "{name}님과 반갑게 인사했어요! (와 알라이쿠무스살람)",
      giftToast: "{name}님께 달콤한 대추야자를 선물했어요! 🌴",
      // Authentic 5-step Halal Nikah
      nikahJourneyTitle: "정통 무슬림 결혼 (5단계 니카흐)",
      nikahNoDating: "서양식 연애 없이 이맘·가족의 축복 속에 품격 있게 진행해요",
      step1Title: "① 타아루프 (이맘·가족 소개)",
      step1Desc: "이맘 유누스와 가족을 통해 신앙심이 깊은 배우자 후보 3분을 소개받아요.",
      chooseProspect: "이분과 타아루프 진행",
      step2Title: "② 이스티카라 기도 (인도하심 구하기)",
      step2Desc: "알라께 최선의 결정을 인도해 달라고 이스티카라 예배를 올려요.",
      doIstikhara: "이스티카라 기도드리기",
      istikharaDone: "이스티카라 기도를 마치고 마음에 깊은 평온이 찾아왔어요 🤲",
      step3Title: "③ 왈리(가족) 만남 & 키트바",
      step3Desc: "할랄 카페나 마스지드에서 가족(왈리)과 함께 정중히 만나 신앙·가치관과 마흐르(200🪙)를 합의해요.",
      doWali: "가족·왈리 만남 진행",
      waliDone: "양가 가족의 축복 속에 키트바와 마흐르(200🪙)가 원만히 합의됐어요! 🫖",
      step4Title: "④ 마스지드 니카흐 예식",
      step4Desc: "동네 마스지드에서 이맘 유누스의 주례와 이웃 증인 2명 앞에서 성스러운 니카흐를 올려요.",
      doNikah: "마스지드에서 니카흐 올리기 (마흐르 200🪙)",
      nikahDuaTr: "바라칼라후 라쿠마 와 바라카 알라이쿠마 와 자마아 바이나쿠마 피 카이르",
      nikahDone: "알함둘릴라! 마스지드에서 축복된 니카흐를 마쳤어요! 💍✨",
      step5Title: "⑤ 왈리마 잔치 (이웃 축하 연회)",
      step5Desc: "동네 이웃들을 오아시스 공원·카페에 초대해 기쁜 할랄 왈리마 잔치를 열어요!",
      doWalimah: "왈리마 잔치 열기 (120🪙)",
      walimahDone: "온 동네 이웃들이 축복해 준 행복한 왈리마 잔치였어요! 🎉",
      moveAptHint: "💡 배우자가 집에 함께 살며 아기를 맞이하려면 먼저 '집·라마단' 탭에서 아파트로 이사해 주세요!",
      stepDone: "완료 ✓",
      marriedBlessed: "축복된 무슬림 가정",
      careerQuickBtn: "💼 내 직장 · 직업 변경",
      ramadanSecTitle: "🌙 라마단 시즌"
    },
    en: {
      tabTown: "Town", tabCookShop: "Cook·Shop", tabFamilyNikah: "Nikah", tabHomeRamadan: "Home·Ram.",
      townMapBtn: "Town Map", townTitle: "Muslim Town Map", hereBadge: "Here", goBtn: "Visit",
      neighborsTitle: "Town Neighbors", travelTitle: "World Travel", passportCount: "Passport Stamps",
      travelBtn: "Fly Now", visitedBtn: "Visit Again", travelLocked: "✈️ Unlock via {place}",
      qaCongPray: "Jama'ah", qaKhutbah: "Khutbah", qaSadaqah: "Sadaqah",
      qaGroceries: "Groceries", qaCafeShift: "Cafe Work", qaTea: "Tea Chat",
      qaWorkShift: "Work Shift", qaSkill: "Study", qaCoffee: "Coffee", qaGoHome: "Go Home",
      qaWalk: "Dhikr Walk", qaPicnic: "Picnic", qaTravel: "Travel",
      groceriesTitle: "Halal Market Groceries", groceriesDesc: "Fresh halal ingredients add +12 Hunger bonus to your next cooked meals!",
      groceriesStock: "Ingredients", buyGroceries: "Fresh Halal Basket (+3 meals)",
      groceriesBought: "Bought 3 fresh Halal grocery bundles! 🧺",
      congPrayDone: "Congregational prayer at the Masjid! 2× Barakah ✨",
      khutbahDone: "Inspiring reminder from Imam Yunus! Iman +14 📖",
      sadaqahDone: "Gave Sadaqah! Charity never decreases wealth 🤲",
      cafeShiftDone: "Halal Cafe shift complete! +{g}🪙 ☕",
      teaDone: "Shared fragrant mint tea and warm laughs with neighbors! 🫖",
      skillDone: "Sharpened your career skills! Promotion XP up 📚",
      coffeeDone: "Warm espresso break with colleagues! Energy & Joy up ☕",
      walkDone: "Peaceful SubhanAllah walk across the Oasis Park bridge 🌿",
      picnicDone: "Joyful picnic under the Oasis palms! 🧺",
      npcTitle: "Town Neighbor", friendLv: "Friendship", greetBtn: "Assalamu Alaikum",
      chatBtn: "Kind Conversation", giftBtn: "Gift Dates (15🪙)",
      greetToast: "Greeted {name} warmly! (Wa Alaikum Assalam)",
      giftToast: "Gifted sweet dates to {name}! 🌴",
      nikahJourneyTitle: "Authentic Muslim Marriage (5-Step Nikah)",
      nikahNoDating: "Respectful Islamic path through Imam & family — zero Western dating",
      step1Title: "① Ta'aruf (Imam & Family Intro)",
      step1Desc: "Receive respectful introductions to 3 pious prospective spouses via Imam Yunus & family.",
      chooseProspect: "Begin Ta'aruf",
      step2Title: "② Salat al-Istikhara (Guidance Prayer)",
      step2Desc: "Pray Istikhara sincerely asking Allah for guidance and peace of heart.",
      doIstikhara: "Pray Istikhara",
      istikharaDone: "Deep tranquility filled your heart after Salat al-Istikhara 🤲",
      step3Title: "③ Wali & Family Meeting (Khitbah)",
      step3Desc: "Meet respectfully with the family/Wali present to align values and agree on fixed Mahr (200🪙).",
      doWali: "Hold Family & Wali Meeting",
      waliDone: "Both families blessed the Khitbah and agreed on Mahr (200🪙)! 🫖",
      step4Title: "④ Masjid Nikah Ceremony",
      step4Desc: "Imam Yunus officiates at the Community Masjid with 2 town friends as witnesses.",
      doNikah: "Hold Nikah at Masjid (Mahr 200🪙)",
      nikahDuaTr: "BarakAllahu lakuma wa baraka 'alaykuma wa jama'a baynakuma fi khayr",
      nikahDone: "Alhamdulillah! Blessed Nikah completed at the Masjid! 💍✨",
      step5Title: "⑤ Walimah Feast (Community Celebration)",
      step5Desc: "Host a joyful Halal Walimah feast at the Cafe or Oasis Park for your neighbors!",
      doWalimah: "Host Walimah Feast (120🪙)",
      walimahDone: "The whole town celebrated your blessed Walimah feast! 🎉",
      moveAptHint: "💡 Upgrade to Apartment in 'Home·Ram.' tab so your spouse moves in and unlocks the Baby Crib!",
      stepDone: "Done ✓",
      marriedBlessed: "Blessed Muslim Home",
      careerQuickBtn: "💼 Career & Switch Job",
      ramadanSecTitle: "🌙 Ramadan Season"
    },
    id: {
      tabTown: "Kota", tabCookShop: "Masak·Pasar", tabFamilyNikah: "Nikah", tabHomeRamadan: "Rumah·Ram.",
      townMapBtn: "Peta Kota", townTitle: "Peta Kota Muslim", hereBadge: "Di Sini", goBtn: "Kunjungi",
      neighborsTitle: "Tetangga Kota", travelTitle: "Wisata Dunia", passportCount: "Stempel Paspor",
      travelBtn: "Berangkat", visitedBtn: "Kunjungi Lagi", travelLocked: "✈️ Buka lewat {place}",
      qaCongPray: "Berjamaah", qaKhutbah: "Kajian", qaSadaqah: "Sedekah",
      qaGroceries: "Belanja", qaCafeShift: "Kerja Kafe", qaTea: "Teh Bareng",
      qaWorkShift: "Kerja", qaSkill: "Belajar", qaCoffee: "Kopi", qaGoHome: "Pulang",
      qaWalk: "Jalan Dzikir", qaPicnic: "Piknik", qaTravel: "Wisata",
      groceriesTitle: "Belanja Pasar Halal", groceriesDesc: "Bahan halal segar menambah +12 Kenyang saat memasak!",
      groceriesStock: "Stok Bahan", buyGroceries: "Keranjang Bahan Halal (+3)",
      groceriesBought: "Membeli 3 paket bahan halal segar! 🧺",
      congPrayDone: "Shalat berjamaah di Masjid! Barakah 2× ✨",
      khutbahDone: "Menyimak kajian Imam Yunus! Iman +14 📖",
      sadaqahDone: "Bersedekah! Harta tidak berkurang karena sedekah 🤲",
      cafeShiftDone: "Shift Kafe Halal selesai! +{g}🪙 ☕",
      teaDone: "Minum teh mint hangat bersama tetangga! 🫖",
      skillDone: "Mengasah keahlian kerja! XP promosi naik 📚",
      coffeeDone: "Istirahat kopi bersama rekan kerja! ☕",
      walkDone: "Jalan santai berdzikir di Taman Oasis 🌿",
      picnicDone: "Piknik hangat di bawah pohon kurma! 🧺",
      npcTitle: "Tetangga", friendLv: "Keakraban", greetBtn: "Assalamu'alaikum",
      chatBtn: "Obrolan Hangat", giftBtn: "Hadiah Kurma (15🪙)",
      greetToast: "Menyapa {name} dengan ramah! (Wa'alaikumussalam)",
      giftToast: "Memberi kurma manis kepada {name}! 🌴",
      nikahJourneyTitle: "Pernikahan Islami (5 Langkah Nikah)",
      nikahNoDating: "Ta'aruf terhormat lewat Imam & keluarga — tanpa pacaran",
      step1Title: "① Ta'aruf (Perkenalan Imam & Keluarga)",
      step1Desc: "Kenali 3 calon pasangan shalih/shalihah melalui Imam Yunus & keluarga.",
      chooseProspect: "Mulai Ta'aruf",
      step2Title: "② Shalat Istikharah",
      step2Desc: "Memohon petunjuk terbaik dan ketenangan hati kepada Allah.",
      doIstikhara: "Shalat Istikharah",
      istikharaDone: "Ketenangan mendalam hadir setelah Shalat Istikharah 🤲",
      step3Title: "③ Pertemuan Wali & Khitbah",
      step3Desc: "Bertemu sopan bersama Wali/keluarga & menyepakati Mahar (200🪙).",
      doWali: "Temui Keluarga & Wali",
      waliDone: "Khitbah & Mahar (200🪙) disepakati dengan restu keluarga! 🫖",
      step4Title: "④ Akad Nikah di Masjid",
      step4Desc: "Imam Yunus memimpin akad nikah di Masjid dengan 2 saksi tetangga.",
      doNikah: "Akad Nikah di Masjid (Mahar 200🪙)",
      nikahDuaTr: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair",
      nikahDone: "Alhamdulillah! Akad Nikah di Masjid sah dan penuh berkah! 💍✨",
      step5Title: "⑤ Walimatul Ursy (Syukuran Tetangga)",
      step5Desc: "Adakan jamuan Walimah halal di Kafe atau Taman Oasis!",
      doWalimah: "Adakan Walimah (120🪙)",
      walimahDone: "Seluruh tetangga mendoakan keberkahan di acara Walimah! 🎉",
      moveAptHint: "💡 Pindah ke Apartemen di tab 'Rumah·Ram.' agar pasangan tinggal bersama & buka Boks Bayi!",
      stepDone: "Selesai ✓",
      marriedBlessed: "Keluarga Sakinah",
      careerQuickBtn: "💼 Karier & Ganti Profesi",
      ramadanSecTitle: "🌙 Musim Ramadan"
    },
    bn: {
      tabTown: "শহর", tabCookShop: "রান্না·বাজার", tabFamilyNikah: "নিকাহ", tabHomeRamadan: "ঘর·রমজান",
      townMapBtn: "শহরের মানচিত্র", townTitle: "মুসলিম টাউন মানচিত্র", hereBadge: "এখানে", goBtn: "যান",
      neighborsTitle: "প্রতিবেশীরা", travelTitle: "বিশ্ব ভ্রমণ", passportCount: "পাসপোর্ট সিল",
      travelBtn: "ভ্রমণ করুন", visitedBtn: "আবার যান", travelLocked: "✈️ {place} ভ্রমণে খুলবে",
      qaCongPray: "জামাত", qaKhutbah: "বয়ান", qaSadaqah: "সদকা",
      qaGroceries: "বাজার", qaCafeShift: "ক্যাফে কাজ", qaTea: "চা আড্ডা",
      qaWorkShift: "কাজ", qaSkill: "দক্ষতা", qaCoffee: "কফি", qaGoHome: "বাড়ি ফিরুন",
      qaWalk: "জিকির হাঁটা", qaPicnic: "পিকনিক", qaTravel: "ভ্রমণ",
      groceriesTitle: "হালাল বাজার সদাই", groceriesDesc: "তাজা হালাল উপকরণ রান্নায় +১২ তৃপ্তি যোগ করে!",
      groceriesStock: "মজুদ উপকরণ", buyGroceries: "তাজা হালাল ঝুড়ি (+৩ বার)",
      groceriesBought: "৩ বারের তাজা হালাল বাজার কেনা হয়েছে! 🧺",
      congPrayDone: "মসজিদে জামাতে নামাজ! দ্বিগুণ বরকত ✨",
      khutbahDone: "ইমাম ইউনুসের সুন্দর বয়ান শুনলেন! ইমান +১৪ 📖",
      sadaqahDone: "সদকা দিয়েছেন! দান কখনো সম্পদ কমায় না 🤲",
      cafeShiftDone: "হালাল ক্যাফের কাজ শেষ! +{g}🪙 ☕",
      teaDone: "প্রতিবেশীদের সাথে পুদিনা চা উপভোগ করলেন! 🫖",
      skillDone: "কাজের দক্ষতা বাড়ালেন! পদোন্নতির অভিজ্ঞতা বেড়েছে 📚",
      coffeeDone: "সহকর্মীদের সাথে কফি বিরতি! ☕",
      walkDone: "ওসিস পার্কে সুবহানাল্লাহ জিকির হাঁটা 🌿",
      picnicDone: "খেজুর গাছের ছায়ায় আনন্দময় পিকনিক! 🧺",
      npcTitle: "প্রতিবেশী", friendLv: "বন্ধুত্ব", greetBtn: "আসসালামু আলাইকুম",
      chatBtn: "ভালো কথা বলুন", giftBtn: "খেজুর উপহার (15🪙)",
      greetToast: "{name}-কে সালাম দিয়েছেন! (ওয়ালাইকুমুস সালাম)",
      giftToast: "{name}-কে মিষ্টি খেজুর উপহার দিয়েছেন! 🌴",
      nikahJourneyTitle: "সুন্নাহসম্মত মুসলিম বিবাহ (৫ ধাপে নিকাহ)",
      nikahNoDating: "ইমাম ও পরিবারের মাধ্যমে শালীন ইসলামি পদ্ধতি — কোনো ডেটিং নয়",
      step1Title: "① তাআরুফ (ইমাম ও পরিবারের পরিচয়)",
      step1Desc: "ইমাম ইউনুস ও পরিবারের মাধ্যমে ৩ জন দ্বীনদার পাত্র/পাত্রীর পরিচয় জানুন।",
      chooseProspect: "তাআরুফ শুরু করুন",
      step2Title: "② সালাতুল ইস্তিখারা",
      step2Desc: "আল্লাহর কাছে উত্তম সিদ্ধান্তের হেদায়েত চেয়ে ইস্তিখারা পড়ুন।",
      doIstikhara: "ইস্তিখারা পড়ুন",
      istikharaDone: "ইস্তিখারার পর অন্তরে গভীর প্রশান্তি এসেছে 🤲",
      step3Title: "③ ওয়ালি ও পরিবার সাক্ষাৎ (খিতবাহ)",
      step3Desc: "পরিবার ও ওয়ালির উপস্থিতিতে মূল্যবোধ ও মোহর (200🪙) ঠিক করুন।",
      doWali: "পরিবার ও ওয়ালির সাথে বসুন",
      waliDone: "উভয় পরিবারের সম্মতিতে খিতবাহ ও মোহর (200🪙) ঠিক হয়েছে! 🫖",
      step4Title: "④ মসজিদে নিকাহ অনুষ্ঠান",
      step4Desc: "মসজিদে ইমাম ইউনুসের পরিচালনায় ২ জন সাক্ষীর সামনে বরকতময় নিকাহ।",
      doNikah: "মসজিদে নিকাহ সম্পন্ন করুন (মোহর 200🪙)",
      nikahDuaTr: "বারাকাল্লাহু লাকুমা ওয়া বারাকা আলাইকুমা ওয়া জামাআ বাইনাকুমা ফি খাইর",
      nikahDone: "আলহামদুলিল্লাহ! মসজিদে বরকতময় নিকাহ সম্পন্ন হয়েছে! 💍✨",
      step5Title: "⑤ ওয়ালিমা ভোজ",
      step5Desc: "প্রতিবেশীদের দাওয়াত দিয়ে হালাল ওয়ালিমা ভোজের আয়োজন করুন!",
      doWalimah: "ওয়ালিমা আয়োজন করুন (120🪙)",
      walimahDone: "পুরো মহল্লার দোয়ায় আনন্দময় ওয়ালিমা সম্পন্ন হয়েছে! 🎉",
      moveAptHint: "💡 জীবনসঙ্গীর সাথে থাকা ও শিশুর দোলনা খুলতে 'ঘর·রমজান' ট্যাবে অ্যাপার্টমেন্টে উঠুন!",
      stepDone: "সম্পন্ন ✓",
      marriedBlessed: "বরকতময় মুসলিম পরিবার",
      careerQuickBtn: "💼 পেশা ও চাকরি পরিবর্তন",
      ramadanSecTitle: "🌙 রমজান মাস"
    },
    ur: {
      tabTown: "شہر", tabCookShop: "کھانا·بازار", tabFamilyNikah: "نکاح", tabHomeRamadan: "گھر·رمضان",
      townMapBtn: "شہر کا نقشہ", townTitle: "مسلم ٹاؤن نقشہ", hereBadge: "یہاں", goBtn: "جائیں",
      neighborsTitle: "پڑوسی", travelTitle: "عالمی سفر", passportCount: "پاسپورٹ مہریں",
      travelBtn: "سفر کریں", visitedBtn: "دوبارہ جائیں", travelLocked: "✈️ {place} سفر سے کھلے گا",
      qaCongPray: "باجماعت", qaKhutbah: "بیان", qaSadaqah: "صدقہ",
      qaGroceries: "خریداری", qaCafeShift: "کیفے کام", qaTea: "چائے گفتگو",
      qaWorkShift: "ملازمت", qaSkill: "مہارت", qaCoffee: "کافی", qaGoHome: "گھر واپسی",
      qaWalk: "ذکر کی سیر", qaPicnic: "پکنک", qaTravel: "سفر",
      groceriesTitle: "حلال بازار خریداری", groceriesDesc: "تازہ حلال اشیاء سے پکوان میں +12 بھوک کا بونس ملتا ہے!",
      groceriesStock: "موجود اشیاء", buyGroceries: "تازہ حلال ٹوکری (+3)",
      groceriesBought: "تازہ حلال اشیاء کے 3 پیکٹ خرید لیے! 🧺",
      congPrayDone: "مسجد میں باجماعت نماز! دوگنی برکت ✨",
      khutbahDone: "امام یونس کا پُراثر بیان سنا! ایمان +14 📖",
      sadaqahDone: "صدقہ دیا! صدقے سے مال کم نہیں ہوتا 🤲",
      cafeShiftDone: "حلال کیفے کی شفٹ مکمل! +{g}🪙 ☕",
      teaDone: "پڑوسیوں کے ساتھ خوشبودار چائے کا لطف اٹھایا! 🫖",
      skillDone: "پیشہ ورانہ مہارت نکھاری! ترقی کا تجربہ بڑھا 📚",
      coffeeDone: "ساتھیوں کے ساتھ کافی وقفہ! ☕",
      walkDone: "نخلستان پارک میں سبحان اللہ کی سیر 🌿",
      picnicDone: "کھجوروں کے سائے میں خوشگوار پکنک! 🧺",
      npcTitle: "پڑوسی", friendLv: "دوستی", greetBtn: "السلام علیکم",
      chatBtn: "اچھی گفتگو", giftBtn: "کھجور کا تحفہ (15🪙)",
      greetToast: "{name} کو سلام کیا! (وعلیکم السلام)",
      giftToast: "{name} کو میٹھی کھجوریں تحفے میں دیں! 🌴",
      nikahJourneyTitle: "شرعی مسلم نکاح (5 مراحل)",
      nikahNoDating: "امام اور خاندان کے ذریعے باوقار اسلامی طریقہ — بغیر ڈیٹنگ",
      step1Title: "① تعارف (امام و خاندان کا تعارف)",
      step1Desc: "امام یونس اور خاندان کے ذریعے 3 نیک رشتوں کا تعارف حاصل کریں۔",
      chooseProspect: "تعارف شروع کریں",
      step2Title: "② صلاۃ الاستخارہ",
      step2Desc: "اللہ سے خیر اور دل کے سکون کی دعا کے لیے استخارہ پڑھیں۔",
      doIstikhara: "استخارہ پڑھیں",
      istikharaDone: "استخارے کے بعد دل کو گہرا سکون ملا 🤲",
      step3Title: "③ ولی و خاندان ملاقات (خطبہ)",
      step3Desc: "خاندان اور ولی کی موجودگی میں مہر (200🪙) اور اقدار طے کریں۔",
      doWali: "خاندان اور ولی سے ملیں",
      waliDone: "دونوں خاندانوں کی دعا سے خطبہ اور مہر (200🪙) طے پا گیا! 🫖",
      step4Title: "④ مسجد میں نکاح کی تقریب",
      step4Desc: "مسجد میں امام یونس دو گواہوں کی موجودگی میں نکاح پڑھائیں گے۔",
      doNikah: "مسجد میں نکاح کریں (مہر 200🪙)",
      nikahDuaTr: "بارک اللہ لکما وبارک علیکما وجمع بینکما فی خیر",
      nikahDone: "الحمدللہ! مسجد میں بابرکت نکاح مکمل ہوا! 💍✨",
      step5Title: "⑤ دعوتِ ولیمہ",
      step5Desc: "پڑوسیوں کو کیفے یا پارک میں حلال دعوتِ ولیمہ دیں!",
      doWalimah: "ولیمہ منعقد کریں (120🪙)",
      walimahDone: "پورے محلے کی دعاؤں کے ساتھ خوشگوار ولیمہ مکمل ہوا! 🎉",
      moveAptHint: "💡 شریکِ حیات کے ساتھ رہنے اور جھولے کے لیے 'گھر·رمضان' میں اپارٹمنٹ لیں!",
      stepDone: "مکمل ✓",
      marriedBlessed: "بابرکت مسلم گھرانہ",
      careerQuickBtn: "💼 پیشہ اور ملازمت بدلیں",
      ramadanSecTitle: "🌙 ماہِ رمضان"
    },
    ar: {
      tabTown: "الحي", tabCookShop: "طبخ·سوق", tabFamilyNikah: "الزواج", tabHomeRamadan: "المنزل·رمضان",
      townMapBtn: "خريطة الحي", townTitle: "خريطة الحي المسلم", hereBadge: "هنا", goBtn: "انتقل",
      neighborsTitle: "جيران الحي", travelTitle: "السفر العالمي", passportCount: "أختام الجواز",
      travelBtn: "سافر الآن", visitedBtn: "زر مجدداً", travelLocked: "✈️ يُفتح بالسفر إلى {place}",
      qaCongPray: "جماعة", qaKhutbah: "درس الإمام", qaSadaqah: "صدقة",
      qaGroceries: "تسوق", qaCafeShift: "عمل المقهى", qaTea: "شاي الجيران",
      qaWorkShift: "عمل", qaSkill: "تطوير", qaCoffee: "قهوة", qaGoHome: "للمنزل",
      qaWalk: "نزهة الذكر", qaPicnic: "نزهة", qaTravel: "سفر",
      groceriesTitle: "تسوق السوق الحلال", groceriesDesc: "المكونات الحلال الطازجة تضيف +12 شبع لوجباتك القادمة!",
      groceriesStock: "المخزون", buyGroceries: "سلة حلال طازجة (+3)",
      groceriesBought: "تم شراء 3 حصص من المكونات الحلال الطازجة! 🧺",
      congPrayDone: "صلاة الجماعة في المسجد! بركة مضاعفة ✨",
      khutbahDone: "استفدت من موعظة الإمام يونس! الإيمان +14 📖",
      sadaqahDone: "تصدقت! ما نقص مال من صدقة 🤲",
      cafeShiftDone: "انتهت مناوبة المقهى الحلال! +{g}🪙 ☕",
      teaDone: "شربت شاي النعناع الدافئ مع الجيران! 🫖",
      skillDone: "طورت مهاراتك المهنية! زادت خبرة الترقية 📚",
      coffeeDone: "استراحة قهوة لطيفة مع الزملاء! ☕",
      walkDone: "نزهة هادئة بذكر سبحان الله في حديقة الواحة 🌿",
      picnicDone: "نزهة مبهجة تحت ظلال النخيل! 🧺",
      npcTitle: "جار الحي", friendLv: "المودة", greetBtn: "السلام عليكم",
      chatBtn: "حديث طيب", giftBtn: "إهداء التمر (15🪙)",
      greetToast: "ألقيت السلام على {name}! (وعليكم السلام)",
      giftToast: "أهديت التمر اللذيذ إلى {name}! 🌴",
      nikahJourneyTitle: "الزواج الإسلامي الشرعي (5 خطوات)",
      nikahNoDating: "طريق إسلامي راقٍ عبر الإمام والأسرة — بلا مواعدة",
      step1Title: "① التعارف الشرعي (عبر الإمام والأسرة)",
      step1Desc: "تعرّف باحترام على 3 مرشحين صالحين عبر الإمام يونس والأسرة.",
      chooseProspect: "بدء التعارف",
      step2Title: "② صلاة الاستخارة",
      step2Desc: "صلِّ الاستخارة طالباً من الله الخيرة وطمأنينة القلب.",
      doIstikhara: "أداء الاستخارة",
      istikharaDone: "غمرت السكينة قلبك بعد صلاة الاستخارة 🤲",
      step3Title: "③ لقاء الولي والأسرة (الخطبة)",
      step3Desc: "لقاء محترم بحضور الولي والأسرة للاتفاق على القيم والمهر (200🪙).",
      doWali: "عقد لقاء الولي والأسرة",
      waliDone: "باركت الأسرتان الخطبة وتم الاتفاق على المهر (200🪙)! 🫖",
      step4Title: "④ عقد النكاح في المسجد",
      step4Desc: "يعقد الإمام يونس النكاح في مسجد الحي بحضور شاهدين من الجيران.",
      doNikah: "إتمام النكاح في المسجد (المهر 200🪙)",
      nikahDuaTr: "بارك الله لكما وبارك عليكما وجمع بينكما في خير",
      nikahDone: "الحمد لله! تم عقد النكاح المبارك في المسجد! 💍✨",
      step5Title: "⑤ وليمة العرس",
      step5Desc: "أقم وليمة حلال مبهجة لجيران الحي في المقهى أو الحديقة!",
      doWalimah: "إقامة الوليمة (120🪙)",
      walimahDone: "فرح جميع الجيران ودعوا لكما بالبركة في الوليمة! 🎉",
      moveAptHint: "💡 انتقل إلى الشقة من تبويب 'المنزل·رمضان' ليسكن الزوجان معاً ويُفتح مهد الطفل!",
      stepDone: "مكتمل ✓",
      marriedBlessed: "أسرة مسلمة مباركة",
      careerQuickBtn: "💼 المهنة وتغيير العمل",
      ramadanSecTitle: "🌙 موسم رمضان"
    }
  };

  D.LOCATIONS = LOCATIONS;
  D.NPCS = NPCS;
  D.PROSPECTS = PROSPECTS;
  D.TRAVELS = TRAVELS;
  D.WORLD_RECIPES = WORLD_RECIPES;
  D.TOWN_UI = TOWN_UI;
})();

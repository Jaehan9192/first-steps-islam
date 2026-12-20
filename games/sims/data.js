/* 나의 무슬림 라이프 (My Muslim Life) — Data & 6-Language Localization (ko, en, id, bn, ur, ar)
   100% Halal: faceless stylized characters, no music, no gambling/gacha, no "Game Over", verified Arabic dhikr in DOM only. */
(function () {
  "use strict";

  var LANGS = ["ko", "en", "id", "bn", "ur", "ar"];
  var RTL = { ur: 1, ar: 1 };

  var HIJABS = [
    { id: "ivory",   color: "#f5efe2", shade: "#d8cdb8", trim: "#d4af37", price: 0,   name: { ko: "아이보리 실크", en: "Ivory Silk", id: "Sutra Gading", bn: "আইভরি সিল্ক", ur: "آئیوری سلک", ar: "حرير عاجي" } },
    { id: "emerald", color: "#1d7a5f", shade: "#11503e", trim: "#e6c365", price: 0,   name: { ko: "에메랄드 쉬폰", en: "Emerald Chiffon", id: "Sifon Zamrud", bn: "পান্না শিফন", ur: "زمردی شفون", ar: "شيفون زمردي" } },
    { id: "rose",    color: "#d98ca3", shade: "#a86077", trim: "#f7e0e6", price: 0,   name: { ko: "로즈 핑크", en: "Rose Pink", id: "Merah Muda Mawar", bn: "রোজ পিঙ্ক", ur: "گلابی روز", ar: "وردي ناعم" } },
    { id: "sapphire",color: "#2b5f9e", shade: "#1a3c68", trim: "#d7e7fa", price: 60,  name: { ko: "사파이어 블루", en: "Sapphire Blue", id: "Biru Safir", bn: "নীলকান্তমণি নীল", ur: "نیلم نیلا", ar: "أزرق ياقوتي" } },
    { id: "sand",    color: "#cfa97e", shade: "#9e7a52", trim: "#f4e3c8", price: 60,  name: { ko: "웜 샌드", en: "Warm Sand", id: "Pasir Hangat", bn: "উষ্ণ বালি", ur: "گرم ریت", ar: "رملي دافئ" } },
    { id: "black",   color: "#2b3036", shade: "#171a1e", trim: "#d4af37", price: 80,  name: { ko: "클래식 블랙", en: "Classic Black", id: "Hitam Klasik", bn: "ক্লাসিক কালো", ur: "کلاسک سیاہ", ar: "أسود كلاسيكي" } }
  ];

  var FEMALE_OUTFITS = [
    { id: "abaya", color: "#23363b", accent: "#d4af37", style: "abaya", price: 0, name: { ko: "모던 아바야", en: "Modern Abaya", id: "Abaya Modern", bn: "আধুনিক আবায়া", ur: "جدید عبایا", ar: "عباءة عصرية" } },
    { id: "jamdani", color: "#1b6b52", accent: "#e8c25a", style: "jamdani", price: 0, name: { ko: "🇧🇩 방글라데시 잠다니 사리", en: "🇧🇩 Bangladeshi Jamdani Saree", id: "🇧🇩 Sari Jamdani Bangladesh", bn: "🇧🇩 বাংলাদেশি জামদানি শাড়ি", ur: "🇧🇩 بنگلہ دیشی جامدانی ساڑھی", ar: "🇧🇩 ساري جامداني بنغلاديشي" } },
    { id: "batik", color: "#7a4a2a", accent: "#d9a94e", style: "batik", price: 0, name: { ko: "🇮🇩 인도네시아 바틱 가미스", en: "🇮🇩 Indonesian Batik Gamis", id: "🇮🇩 Gamis Batik Indonesia", bn: "🇮🇩 ইন্দোনেশীয় বাটিক গামিস", ur: "🇮🇩 انڈونیشیائی باتک گامیس", ar: "🇮🇩 فستان باتيك إندونيسي" } },
    { id: "kurung", color: "#8fd3c4", accent: "#1f7f86", style: "kurung", price: 0, name: { ko: "🇲🇾 말레이시아 바주 쿠룽", en: "🇲🇾 Malaysian Baju Kurung", id: "🇲🇾 Baju Kurung Malaysia", bn: "🇲🇾 মালয়েশীয় বাজু কুরুং", ur: "🇲🇾 ملائیشین باجو کرونگ", ar: "🇲🇾 باجو كورونغ ماليزي" } },
    { id: "kameez_f", color: "#9e2b3e", accent: "#e9c46a", style: "kameez_f", price: 0, name: { ko: "🇵🇰🇮🇳 파키스탄·인도 샬와르 카미즈", en: "🇵🇰🇮🇳 Pakistani & Indian Shalwar Kameez", id: "🇵🇰🇮🇳 Shalwar Kameez Pakistan & India", bn: "🇵🇰🇮🇳 পাকিস্তানি ও ভারতীয় সালোয়ার কামিজ", ur: "🇵🇰🇮🇳 پاکستانی و ہندوستانی شلوار قمیض", ar: "🇵🇰🇮🇳 شلوار قميص باكستاني وهندي" } },
    { id: "hanbok_f", color: "#f3ead6", accent: "#8aa88a", style: "hanbok_f", price: 0, name: { ko: "🇰🇷 모던 한복", en: "🇰🇷 Modest Korean Hanbok", id: "🇰🇷 Hanbok Korea Sopan", bn: "🇰🇷 শালীন কোরিয়ান হানবক", ur: "🇰🇷 باوقار کوریائی ہانبوک", ar: "🇰🇷 هانبوك كوري محتشم" } },
    { id: "caftan", color: "#14614c", accent: "#e6c365", style: "caftan", price: 80, name: { ko: "🇲🇦 모로코 카프탄", en: "🇲🇦 Moroccan Caftan", id: "🇲🇦 Kaftan Maroko", bn: "🇲🇦 মরক্কান কাফতান", ur: "🇲🇦 مراکشی قفطان", ar: "🇲🇦 قفطان مغربي" } },
    { id: "cardigan", color: "#c99b7b", accent: "#f6efe2", style: "dress", price: 0, name: { ko: "롱 가디건 원피스", en: "Long Cardigan Dress", id: "Gaun Kardigan Panjang", bn: "লং কার্ডিগান ড্রেস", ur: "لانگ کارڈیگن ڈریس", ar: "فستان كارديجان طويل" } },
    { id: "blazer", color: "#364b68", accent: "#f2ece1", style: "blazer", price: 100, name: { ko: "오피스 블레이저 & 롱스커트", en: "Work Blazer & Long Skirt", id: "Blazer Kerja & Rok Panjang", bn: "অফিস ব্লেজার ও লং স্কার্ট", ur: "آفس بلیزر اور لانگ اسکرٹ", ar: "بليزر عمل وتنورة طويلة" } },
    { id: "eid_f", color: "#18624d", accent: "#f1c75b", style: "eid", price: 160, name: { ko: "이드 실크 드레스", en: "Eid Silk Dress", id: "Gaun Sutra Idul Fitri", bn: "ঈদ সিল্ক ড্রেস", ur: "عید سلک ڈریس", ar: "فستان عيد حريري" } },
    { id: "tunic", color: "#5f7d58", accent: "#e8dfc8", style: "tunic", price: 0, legacy: true, name: { ko: "올리브 튜닉", en: "Olive Tunic", id: "Tunik Zaitun", bn: "অলিভ টিউনিক", ur: "زیتونی ٹیونک", ar: "تونيك زيتوني" } },
    { id: "kaftan", color: "#ede2cc", accent: "#1f7a5c", style: "kaftan", price: 90, legacy: true, name: { ko: "크림 카프탄", en: "Cream Kaftan", id: "Kaftan Krim", bn: "크림 কাফতান", ur: "کریم قفطان", ar: "قفطان كريمي" } }
  ];

  var MALE_HEADS = [
    { id: "kufi_w",   color: "#f5f1e6", shade: "#d4cbb8", style: "kufi",   price: 0,   name: { ko: "화이트 쿠피", en: "White Kufi", id: "Peci Putih", bn: "সাদা টুপি", ur: "سفید ٹوپی", ar: "طاقية بيضاء" } },
    { id: "kufi_e",   color: "#1c6e56", shade: "#114636", style: "kufi",   price: 0,   name: { ko: "에메랄드 쿠피", en: "Emerald Kufi", id: "Peci Zamrud", bn: "পান্না টুপি", ur: "زمردی ٹوپی", ar: "طاقية زمردية" } },
    { id: "taqiyah",  color: "#d4b483", shade: "#a38354", style: "kufi",   price: 0,   name: { ko: "자수 타키야", en: "Embroidered Taqiyah", id: "Taqiyah Bordir", bn: "নকশাদার টুপি", ur: "کڑھائی والی ٹوپی", ar: "طاقية مطرزة" } },
    { id: "ghutra",   color: "#f7f5f0", shade: "#d7d2c6", style: "ghutra", price: 70,  name: { ko: "클래식 구트라", en: "Classic Ghutra", id: "Ghutra Klasik", bn: "ক্লাসিক গুতরা", ur: "کلاسک غترہ", ar: "غترة كلاسيكية" } },
    { id: "casual_h", color: "#332924", shade: "#1f1815", style: "hair",   price: 0,   name: { ko: "단정한 헤어", en: "Neat Hair", id: "Rambut Rapi", bn: "পরিপাটি চুল", ur: "نفیس بال", ar: "شعر مرتب" } },
    { id: "turban",   color: "#ece2c6", shade: "#bfa97a", style: "turban", price: 110, name: { ko: "이드 터번", en: "Eid Turban", id: "Sorban Idul Fitri", bn: "ঈদ পাগড়ি", ur: "عید عمامہ", ar: "عمامة العيد" } },
    { id: "peci", color: "#1b1d20", shade: "#0e0f11", style: "peci", price: 0, name: { ko: "🇮🇩🇲🇾 페치 · 송콕", en: "🇮🇩🇲🇾 Peci / Songkok", id: "🇮🇩🇲🇾 Peci / Songkok", bn: "🇮🇩🇲🇾 পেচি / সংকোক", ur: "🇮🇩🇲🇾 پیچی / سونگکوک", ar: "🇮🇩🇲🇾 بيتشي / سونغكوك" } },
    { id: "jinnah", color: "#3b3a3f", shade: "#26252a", style: "jinnah", price: 0, name: { ko: "🇵🇰 진나 캡 · 카라쿨", en: "🇵🇰 Jinnah Cap / Karakul", id: "🇵🇰 Topi Jinnah / Karakul", bn: "🇵🇰 জিন্নাহ ক্যাপ / কারাকুল", ur: "🇵🇰 جناح کیپ / قراقلی", ar: "🇵🇰 قبعة جناح / قره قل" } },
    { id: "shemagh", color: "#f4f0ea", shade: "#d8d2c8", style: "ghutra", pattern: "shemagh", price: 60, name: { ko: "레드 쉬마그 구트라", en: "Red Shemagh Ghutra", id: "Ghutra Shemagh Merah", bn: "লাল শেমাগ গুতরা", ur: "سرخ شماغ غترہ", ar: "غترة شماغ حمراء" } }
  ];

  var MALE_OUTFITS = [
    { id: "thobe", color: "#f4efe4", accent: "#c8a962", style: "thobe", price: 0, name: { ko: "🇸🇦 아랍 토브", en: "🇸🇦 Classic Arab Thobe", id: "🇸🇦 Thobe Arab Klasik", bn: "🇸🇦 আরব থোব", ur: "🇸🇦 عربی ثوب", ar: "🇸🇦 ثوب عربي كلاسيكي" } },
    { id: "panjabi", color: "#f1ead8", accent: "#1f7a72", style: "panjabi", price: 0, name: { ko: "🇧🇩 방글라데시 펀자비 쿠르타", en: "🇧🇩 Bangladeshi Panjabi Kurta", id: "🇧🇩 Panjabi Kurta Bangladesh", bn: "🇧🇩 বাংলাদেশি পাঞ্জাবি কুর্তা", ur: "🇧🇩 بنگلہ دیشی پنجابی کرتا", ar: "🇧🇩 بنجابي كرتا بنغلاديشي" } },
    { id: "koko", color: "#f6f3ea", accent: "#2f6f5e", style: "koko", price: 0, name: { ko: "🇮🇩 인도네시아 바주 코코", en: "🇮🇩 Indonesian Baju Koko", id: "🇮🇩 Baju Koko Indonesia", bn: "🇮🇩 ইন্দোনেশীয় বাজু কোকো", ur: "🇮🇩 انڈونیشیائی باجو کوکو", ar: "🇮🇩 باجو كوكو إندونيسي" } },
    { id: "melayu", color: "#2c6e8f", accent: "#f1d27a", style: "melayu", price: 0, name: { ko: "🇲🇾 말레이시아 바주 멜라유", en: "🇲🇾 Malaysian Baju Melayu", id: "🇲🇾 Baju Melayu Malaysia", bn: "🇲🇾 মালয়েশীয় বাজু মেলায়ু", ur: "🇲🇾 ملائیشین باجو ملایو", ar: "🇲🇾 باجو ملايو ماليزي" } },
    { id: "kameez_m", color: "#e9e1cf", accent: "#d4af37", style: "kameez_m", price: 0, name: { ko: "🇵🇰🇮🇳 파키스탄·인도 샬와르 카미즈 & 조끼", en: "🇵🇰🇮🇳 Shalwar Kameez & Waistcoat", id: "🇵🇰🇮🇳 Shalwar Kameez & Rompi", bn: "🇵🇰🇮🇳 সালোয়ার কামিজ ও ওয়েস্টকোট", ur: "🇵🇰🇮🇳 شلوار قمیض اور واسکٹ", ar: "🇵🇰🇮🇳 شلوار قميص وصدرية" } },
    { id: "hanbok_m", color: "#26365a", accent: "#f3ead6", style: "hanbok_m", price: 0, name: { ko: "🇰🇷 모던 한복 두루마기", en: "🇰🇷 Modest Korean Durumagi", id: "🇰🇷 Durumagi Hanbok Korea", bn: "🇰🇷 কোরিয়ান হানবক দুরুমাগি", ur: "🇰🇷 کوریائی ہانبوک دوروماگی", ar: "🇰🇷 دوروماغي هانبوك كوري" } },
    { id: "djellaba", color: "#cdb27e", accent: "#7a5230", style: "djellaba", price: 80, name: { ko: "🇲🇦 모로코 젤라바", en: "🇲🇦 Moroccan Djellaba", id: "🇲🇦 Jellaba Maroko", bn: "🇲🇦 মরক্কান জেল্লাবা", ur: "🇲🇦 مراکشی جلابیہ", ar: "🇲🇦 جلابة مغربية" } },
    { id: "casual", color: "#3b526b", accent: "#ebe4d5", style: "casual", price: 0, name: { ko: "스마트 캐주얼", en: "Smart Casual", id: "Kasual Rapi", bn: "স্মার্ট ক্যাজুয়াল", ur: "اسمارٹ کیژول", ar: "كاجوال أنيق" } },
    { id: "apron", color: "#7a5236", accent: "#f2e6d3", style: "apron", price: 70, name: { ko: "할랄 카페 앞치마", en: "Cafe Apron", id: "Celemek Kafe", bn: "ক্যাফে অ্যাপ্রোন", ur: "کیفے ایپرن", ar: "مريلة مقهى" } },
    { id: "bisht", color: "#2a2420", accent: "#e8be52", style: "bisht", price: 160, name: { ko: "이드 골드 비슈트", en: "Eid Gold Bisht", id: "Bisht Emas Idul Fitri", bn: "ঈদ গোল্ড বিশত", ur: "عید سنہری بشت", ar: "بشت العيد الذهبي" } },
    { id: "thobe_w", color: "#f4efe4", accent: "#c8a962", style: "thobe", price: 0, legacy: true, name: { ko: "화이트 토브", en: "White Thobe", id: "Gamis Putih", bn: "সাদা থোব", ur: "سفید ثوب", ar: "ثوب أبيض" } },
    { id: "thobe_e", color: "#1b5e4b", accent: "#e8c566", style: "thobe", price: 0, legacy: true, name: { ko: "에메랄드 토브", en: "Emerald Thobe", id: "Gamis Zamrud", bn: "পান্না থোব", ur: "زمردی ثوب", ar: "ثوب زمردي" } },
    { id: "smart", color: "#3b526b", accent: "#ebe4d5", style: "casual", price: 0, legacy: true, name: { ko: "스마트 캐주얼", en: "Smart Casual", id: "Kasual Rapi", bn: "স্মার্ট ক্যাজুয়াল", ur: "اسمارٹ کیژول", ar: "كاجوال أنيق" } },
    { id: "hoodie", color: "#435954", accent: "#dfe8e4", style: "hoodie", price: 90, legacy: true, name: { ko: "테크 후디", en: "Tech Hoodie", id: "Hoodie Santai", bn: "টেক হুডি", ur: "ٹیک ہڈی", ar: "هودي تقني" } }
  ];

  // v10 identity options (all free & fixed — no random draws)
  var SKINS = [
    { id: "fair", base: "#f6dcc6", light: "#fff0e2", shadow: "#e2bda2", deep: "#c99c80", cheek: "#ef9a8c", name: { ko: "아이보리", en: "Fair Ivory", id: "Gading Cerah", bn: "আইভরি", ur: "آئیوری", ar: "عاجي فاتح" } },
    { id: "light", base: "#efc7a4", light: "#fbe0c6", shadow: "#d6a27e", deep: "#b9845f", cheek: "#e58a78", name: { ko: "밝은 웜톤", en: "Light Warm", id: "Sawo Terang", bn: "হালকা উষ্ণ", ur: "ہلکا گرم", ar: "فاتح دافئ" } },
    { id: "olive", base: "#d9a878", light: "#ecc49a", shadow: "#bb865a", deep: "#996640", cheek: "#d27a62", name: { ko: "올리브", en: "Warm Olive", id: "Zaitun Hangat", bn: "উষ্ণ অলিভ", ur: "گرم زیتونی", ar: "زيتوني دافئ" } },
    { id: "tan", base: "#c08a58", light: "#d8a676", shadow: "#a06c3e", deep: "#7d5028", cheek: "#c46a52", name: { ko: "골든 탄", en: "Golden Tan", id: "Cokelat Keemasan", bn: "সোনালি ট্যান", ur: "سنہری سانولا", ar: "أسمر ذهبي" } },
    { id: "caramel", base: "#9c6640", light: "#b9825a", shadow: "#7d4c2c", deep: "#5e3620", cheek: "#b05a46", name: { ko: "카라멜", en: "Rich Caramel", id: "Karamel", bn: "ক্যারামেল", ur: "کیریمل", ar: "كراميل" } },
    { id: "deep", base: "#6a432c", light: "#87593c", shadow: "#4e2f1e", deep: "#382013", cheek: "#8e4a3a", name: { ko: "딥 체스트넛", en: "Deep Chestnut", id: "Cokelat Tua", bn: "গাঢ় চেস্টনাট", ur: "گہرا چیسٹنٹ", ar: "كستنائي داكن" } }
  ];
  var GLASSES = [
    { id: "none", name: { ko: "없음", en: "None", id: "Tidak Ada", bn: "নেই", ur: "کوئی نہیں", ar: "بدون" } },
    { id: "round", name: { ko: "동글이 금테", en: "Round Gold", id: "Bulat Emas", bn: "গোল সোনালি", ur: "گول سنہری", ar: "دائرية ذهبية" } },
    { id: "dark", name: { ko: "모던 뿔테", en: "Modern Dark Frame", id: "Bingkai Gelap Modern", bn: "আধুনিক কালো ফ্রেম", ur: "جدید سیاہ فریم", ar: "إطار داكن عصري" } }
  ];
  var BEARDS = [
    { id: "none", name: { ko: "깔끔", en: "Clean", id: "Bersih", bn: "ক্লিন", ur: "صاف", ar: "حليق" } },
    { id: "trim", name: { ko: "짧은 수염", en: "Short Trim", id: "Tipis Rapi", bn: "হালকা দাড়ি", ur: "ہلکی داڑھی", ar: "لحية خفيفة" } },
    { id: "sunnah", name: { ko: "단정한 수염", en: "Neat Sunnah Beard", id: "Jenggot Rapi", bn: "পরিপাটি দাড়ি", ur: "سنت داڑھی", ar: "لحية مهذبة" } },
    { id: "full", name: { ko: "풍성한 수염", en: "Full Beard", id: "Jenggot Lebat", bn: "ঘন দাড়ি", ur: "گھنی داڑھی", ar: "لحية كثيفة" } }
  ];
  var ACCENTS = [
    { id: "none", name: { ko: "심플", en: "Simple", id: "Sederhana", bn: "সাধারণ", ur: "سادہ", ar: "بسيط" } },
    { id: "pearl", name: { ko: "진주 핀", en: "Pearl Pin", id: "Peniti Mutiara", bn: "মুক্তার পিন", ur: "موتی پن", ar: "دبوس لؤلؤ" } },
    { id: "crescent", name: { ko: "골드 초승달 브로치", en: "Gold Crescent Brooch", id: "Bros Bulan Sabit Emas", bn: "সোনালি চাঁদ ব্রোচ", ur: "سنہری ہلال بروچ", ar: "بروش هلال ذهبي" } },
    { id: "blossom", name: { ko: "플라워 클립", en: "Blossom Clip", id: "Jepit Bunga", bn: "ফুলের ক্লিপ", ur: "پھول کلپ", ar: "مشبك زهرة" } }
  ];
  var SPOUSE_LOOK = {
    f: { skin: "tan", glasses: "none", accent: "pearl", beard: "none" },
    m: { skin: "olive", glasses: "none", beard: "sunnah", accent: "none" }
  };

  var RECIPES = [
    { id: "dates",    icon: "🌴", reqLv: 1, cost: 0,  hunger: 28, joy: 12, xp: 14, suhoor: true,
      name: { ko: "대추야자 수후르", en: "Dates & Milk Suhoor", id: "Sahur Kurma & Susu", bn: "খেজুর ও দুধের সেহরি", ur: "کھجور اور دودھ کی سحری", ar: "سحور التمر والحليب" } },
    { id: "lentil",   icon: "🥣", reqLv: 1, cost: 10, hunger: 38, joy: 16, xp: 18,
      name: { ko: "따뜻한 렌틸 수프", en: "Warm Lentil Soup", id: "Sup Lentil Hangat", bn: "গরম মসুর স্যুপ", ur: "گرم دال سوپ", ar: "شوربة عدس دافئة" } },
    { id: "minttea",  icon: "🍵", reqLv: 1, cost: 8,  hunger: 18, joy: 26, xp: 15,
      name: { ko: "모로코 민트티", en: "Moroccan Mint Tea", id: "Teh Mint Maroko", bn: "মরক্কান মিন্ট টি", ur: "مراکشی پودینہ چائے", ar: "شاي النعناع المغربي" } },
    { id: "bulgogi",  icon: "🥘", reqLv: 2, cost: 20, hunger: 52, joy: 24, xp: 24,
      name: { ko: "할랄 소고기 불고기", en: "Halal Beef Bulgogi", id: "Bulgogi Sapi Halal", bn: "হালাল বিফ বুলগোগি", ur: "حلال بیف بلگوگی", ar: "بولغوغي لحم حلال" } },
    { id: "shawarma", icon: "🌯", reqLv: 3, cost: 24, hunger: 58, joy: 28, xp: 28,
      name: { ko: "양고기 샤와르마", en: "Lamb Shawarma", id: "Shawarma Domba", bn: "ল্যাম্ব শাওয়ার্মা", ur: "لیمب شاورما", ar: "شاورما لحم ضأن" } },
    { id: "biryani",  icon: "🍛", reqLv: 4, cost: 32, hunger: 72, joy: 36, xp: 35, feast: true,
      name: { ko: "할랄 치킨 비리야니", en: "Halal Chicken Biryani", id: "Biryani Ayam Halal", bn: "হালাল চিকেন বিরিয়ানি", ur: "حلال چکن بریانی", ar: "برياني دجاج حلال" } }
  ];

  var CAREERS = [
    {
      id: "creator", icon: "🎬", basePay: 45,
      name: { ko: "무슬림 크리에이터", en: "Muslim Creator", id: "Kreator Muslim", bn: "মুসলিম ক্রিয়েটর", ur: "مسلم کریئیٹر", ar: "صانع محتوى مسلم" },
      ranks: {
        ko: ["새내기 브이로거", "할랄 스토리텔러", "인기 릴스 크리에이터", "글로벌 다와 크리에이터", "오아시스 스튜디오 대표"],
        en: ["New Vlogger", "Halal Storyteller", "Popular Reels Creator", "Global Dawah Creator", "Oasis Studio Founder"],
        id: ["Vlogger Pemula", "Pencerita Halal", "Kreator Reels Populer", "Kreator Dakwah Global", "Pendiri Studio Oasis"],
        bn: ["নতুন ভ্লগার", "হালাল স্টোরিটেলার", "জনপ্রিয় রিলস ক্রিয়েটর", "গ্লোবাল দাওয়াহ ক্রিয়েটর", "ওয়াসিস স্টুডিও প্রতিষ্ঠাতা"],
        ur: ["نیا ولاگر", "حلال کہانی نویس", "مقبول ریلز کریئیٹر", "عالمی دعوت کریئیٹر", "اوسس اسٹوڈیو بانی"],
        ar: ["مدون مبتدئ", "راوي قصص حلال", "صانع ريلز مشهور", "صانع دعوة عالمي", "مؤسس استوديو الواحة"]
      }
    },
    {
      id: "cafe", icon: "☕", basePay: 50,
      name: { ko: "할랄 카페 사장님", en: "Halal Cafe Owner", id: "Pemilik Kafe Halal", bn: "হালাল ক্যাফে মালিক", ur: "حلال کیفے مالک", ar: "صاحب مقهى حلال" },
      ranks: {
        ko: ["수습 바리스타", "시그니처 라떼 장인", "동네 할랄 카페 점장", "오아시스 베이커리 대표", "글로벌 할랄 카페 브랜드"],
        en: ["Trainee Barista", "Signature Latte Artisan", "Local Halal Cafe Manager", "Oasis Bakery Owner", "Global Halal Cafe Brand"],
        id: ["Barista Magang", "Peracik Latte Andal", "Manajer Kafe Halal", "Pemilik Toko Roti Oasis", "Merek Kafe Halal Global"],
        bn: ["শিক্ষানবিশ বারিস্তা", "লাত্তে কারিগর", "হালাল ক্যাফে ম্যানেজার", "ওয়াসিস বেকারি মালিক", "গ্লোবাল হালাল ক্যাফে ব্র্যান্ড"],
        ur: ["ٹرینی باریسٹا", "لاٹے ماہر", "حلال کیفے منیجر", "اوسس بیکری مالک", "عالمی حلال کیفے برانڈ"],
        ar: ["باريستا متدرب", "خبير لاتيه مميز", "مدير مقهى حلال", "صاحب مخبز الواحة", "علامة مقاهي حلال عالمية"]
      }
    },
    {
      id: "dev", icon: "💻", basePay: 55,
      name: { ko: "소프트웨어 개발자", en: "Software Developer", id: "Pengembang Perangkat Lunak", bn: "সফটওয়্যার ডেভেলপার", ur: "سافٹ ویئر ڈویلپر", ar: "مطور برمجيات" },
      ranks: {
        ko: ["주니어 코더", "프론트엔드 개발자", "풀스택 엔지니어", "테크 리드", "이슬람 앱 CTO"],
        en: ["Junior Coder", "Frontend Developer", "Full-Stack Engineer", "Tech Lead", "Islamic App CTO"],
        id: ["Koder Junior", "Developer Frontend", "Engineer Full-Stack", "Tech Lead", "CTO Aplikasi Islami"],
        bn: ["জুনিয়র কোডার", "ফ্রন্টএন্ড ডেভেলপার", "ফুল-স্ট্যাক ইঞ্জিনিয়ার", "টেক লিড", "ইসলামিক অ্যাপ সিটিও"],
        ur: ["جونیئر کوڈر", "فرنٹ اینڈ ڈویلپر", "فل اسٹیک انجینئر", "ٹیک لیڈ", "اسلامی ایپ سی ٹی او"],
        ar: ["مبرمج مبتدئ", "مطور واجهات", "مهندس برمجيات متكامل", "قائد تقني", "مدير تقني لتطبيق إسلامي"]
      }
    },
    {
      id: "edu", icon: "📚", basePay: 48,
      name: { ko: "이슬람 교육 디자이너", en: "Islamic Ed Designer", id: "Desainer Edukasi Islami", bn: "ইসলামিক শিক্ষা ডিজাইনার", ur: "اسلامی تعلیمی ڈیزائنر", ar: "مصمم تعليم إسلامي" },
      ranks: {
        ko: ["교육 콘텐츠 보조", "새내기 커리큘럼 작가", "비주얼 러닝 디자이너", "아카데미 디렉터", "오아시스 배움터 학장"],
        en: ["Learning Assistant", "New Muslim Curriculum Writer", "Visual Learning Designer", "Academy Director", "Oasis Academy Dean"],
        id: ["Asisten Konten", "Penulis Kurikulum Mualaf", "Desainer Belajar Visual", "Direktur Akademi", "Dekan Akademi Oasis"],
        bn: ["শিক্ষা সহকারী", "নও-মুসলিম কারিকুলাম লেখক", "ভিজ্যুয়াল লার্নিং ডিজাইনার", "একাডেমি ডিরেক্টর", "ওয়াসিস একাডেমি ডিন"],
        ur: ["تعلیمی معاون", "نومسلم نصاب مصنف", "ویژول لرننگ ڈیزائنر", "اکیڈمی ڈائریکٹر", "اوسس اکیڈمی ڈین"],
        ar: ["مساعد تعليمي", "كاتب مناهج للمسلمين الجدد", "مصمم تعلم بصري", "مدير الأكاديمية", "عميد أكاديمية الواحة"]
      }
    }
  ];

  var HOUSES = [
    {
      id: "studio", tier: 0, price: 0, img: "sprites/room_studio.webp", bonus: 0,
      name: { ko: "햇살 원룸 스튜디오", en: "Sunlit Studio", id: "Studio Hangat", bn: "রোদেলা স্টুডিও", ur: "دھوپ بھرا اسٹوڈیو", ar: "استوديو مشمس" },
      desc: { ko: "포근한 나만의 첫 무슬림 보금자리", en: "Cozy first starter Muslim home", id: "Rumah pertama yang hangat & tenang", bn: "প্রথম সুন্দর ছোট্ট মুসলিম বাসা", ur: "پہلا پرسکون اسٹوڈیو گھر", ar: "بيتك الأول الدافئ والمريح" },
      stations: {
        desk:    { x: 0.23, y: 0.60 },
        kitchen: { x: 0.39, y: 0.48 },
        bed:     { x: 0.56, y: 0.49 },
        prayer:  { x: 0.67, y: 0.63 },
        center:  { x: 0.48, y: 0.68 },
        crib:    { x: 0.36, y: 0.72 }
      }
    },
    {
      id: "apartment", tier: 1, price: 320, img: "sprites/room_apartment.webp", bonus: 15,
      name: { ko: "패밀리 오아시스 아파트", en: "Family Apartment", id: "Apartemen Keluarga", bn: "ফ্যামিলি অ্যাপার্টমেন্ট", ur: "فیملی اپارٹمنٹ", ar: "شقة عائلية" },
      desc: { ko: "기도 공간과 넓은 거실! 결혼(니카흐) 가능", en: "Prayer alcove & family living room! Unlocks Nikah", id: "Sudut salat & ruang keluarga! Buka fitur Nikah", bn: "নামাজের কর্নার ও বড় লিভিং রুম! নিকাহ আনলক", ur: "نماز کا گوشہ اور بڑا کمرہ! نکاح ان لاک", ar: "ركن صلاة وصالة عائلية! يفتح الزواج" },
      stations: {
        kitchen: { x: 0.27, y: 0.47 },
        desk:    { x: 0.41, y: 0.66 },
        prayer:  { x: 0.62, y: 0.56 },
        bed:     { x: 0.73, y: 0.71 },
        center:  { x: 0.50, y: 0.60 },
        crib:    { x: 0.57, y: 0.74 }
      }
    },
    {
      id: "villa", tier: 2, price: 780, img: "sprites/room_villa.webp", bonus: 35,
      name: { ko: "오아시스 중정 빌라", en: "Oasis Courtyard Villa", id: "Vila Taman Oasis", bn: "ওয়াসিস কোর্টইয়ার্ড ভিলা", ur: "اوسس صحن والا ولا", ar: "فيلا الواحة العائلية" },
      desc: { ko: "분수와 야자수가 어우러진 꿈의 가족 빌라", en: "Dream courtyard villa with fountain & palms", id: "Vila impian dengan air mancur & kurma", bn: "ফোয়ারা ও খেজুর গাছসহ স্বপ্নের ভিলা", ur: "فوارے اور کھجور کے درختوں والا خوابوں کا ولا", ar: "فيلا الأحلام بنافورة ونخيل" },
      stations: {
        prayer:  { x: 0.32, y: 0.40 },
        kitchen: { x: 0.65, y: 0.36 },
        desk:    { x: 0.74, y: 0.64 },
        bed:     { x: 0.34, y: 0.55 },
        center:  { x: 0.48, y: 0.69 },
        crib:    { x: 0.55, y: 0.56 }
      }
    }
  ];

  // 16 fixed-price home decor items rendered visually in the isometric room
  var DECOR = [
    { id: "silk_rug",    icon: "🕌", price: 65,  stat: "iman",   val: 4, pos: { studio: [0.69, 0.66], apartment: [0.63, 0.58], villa: [0.33, 0.43] }, name: { ko: "실크 기도 러그", en: "Silk Prayer Rug", id: "Sajadah Sutra", bn: "সিল্ক জায়নামাজ", ur: "ریشمی جائے نماز", ar: "سجادة صلاة حريرية" } },
    { id: "quran_stand", icon: "📖", price: 75,  stat: "iman",   val: 5, pos: { studio: [0.74, 0.59], apartment: [0.69, 0.50], villa: [0.27, 0.39] }, name: { ko: "원목 꾸란 독서대", en: "Wooden Quran Stand", id: "Rehal Kayu Al-Quran", bn: "কাঠের কুরআন রেহাল", ur: "لکڑی کا رحل", ar: "حامل مصحف خشبي" } },
    { id: "lantern",     icon: "🏮", price: 85,  stat: "joy",    val: 5, pos: { studio: [0.51, 0.34], apartment: [0.52, 0.33], villa: [0.49, 0.31] }, name: { ko: "모로코 황동 램프", en: "Moroccan Brass Lantern", id: "Lentera Kuningan Maroko", bn: "মরক্কান পিতলের লণ্ঠন", ur: "مراکشی پیتل کی لالٹین", ar: "فانوس مغربي نحاسي" } },
    { id: "palm_pot",    icon: "🌴", price: 60,  stat: "joy",    val: 4, pos: { studio: [0.80, 0.65], apartment: [0.55, 0.45], villa: [0.39, 0.67] }, name: { ko: "대추야자 화분", en: "Date Palm Pot", id: "Pot Palem Kurma", bn: "খেজুর গাছের টব", ur: "کھجور کا گملہ", ar: "أصيص نخيل" } },
    { id: "geo_frame",   icon: "💠", price: 70,  stat: "iman",   val: 3, pos: { studio: [0.63, 0.33], apartment: [0.76, 0.38], villa: [0.41, 0.25] }, name: { ko: "기하학 아라베스크 액자", en: "Geometric Wall Art", id: "Bingkai Geometris Islami", bn: "জ্যামিতিক ওয়াল আর্ট", ur: "جیومیٹرک وال آرٹ", ar: "لوحة هندسية إسلامية" } },
    { id: "tea_tray",    icon: "🫖", price: 80,  stat: "family", val: 5, pos: { studio: [0.46, 0.72], apartment: [0.39, 0.72], villa: [0.74, 0.67] }, name: { ko: "대추야자 다과 세트", en: "Dates & Tea Tray", id: "Nampan Kurma & Teh", bn: "খেজুর ও চায়ের ট্রে", ur: "کھجور اور چائے کی ٹرے", ar: "صينية تمر وشاي" } },
    { id: "spice_rack",  icon: "🧂", price: 90,  stat: "hunger", val: 4, pos: { studio: [0.36, 0.43], apartment: [0.22, 0.42], villa: [0.69, 0.31] }, name: { ko: "할랄 향신료 선반", en: "Halal Spice Rack", id: "Rak Rempah Halal", bn: "হালাল মসলার র‍্যাক", ur: "حلال مصالحہ ریک", ar: "رف بهارات حلال" } },
    { id: "espresso",    icon: "☕", price: 110, stat: "energy", val: 5, pos: { studio: [0.43, 0.46], apartment: [0.31, 0.43], villa: [0.62, 0.36] }, name: { ko: "홈 에스프레소 바", en: "Home Espresso Bar", id: "Bar Espresso Rumah", bn: "হোম এসপ্রেসো বার", ur: "ہوم ایسپریسو بار", ar: "ركن قهوة منزلي" } },
    { id: "bookshelf",   icon: "📚", price: 120, stat: "iman",   val: 6, pos: { studio: [0.31, 0.54], apartment: [0.47, 0.43], villa: [0.38, 0.31] }, name: { ko: "이슬람 지혜 서재", en: "Wisdom Bookshelf", id: "Rak Buku Hikmah", bn: "জ্ঞান ও হিকমাহ বুকশেলফ", ur: "علم و حکمت کا بک شیلف", ar: "مكتبة الحكمة" } },
    { id: "study_setup", icon: "🖥️", price: 135, stat: "gold",   val: 6, pos: { studio: [0.21, 0.58], apartment: [0.34, 0.59], villa: [0.80, 0.55] }, name: { ko: "크리에이터 데스크 셋업", en: "Creator Desk Setup", id: "Meja Kerja Kreator", bn: "ক্রিয়েটর ডেস্ক সেটআপ", ur: "کریئیٹر ڈیسک سیٹ اپ", ar: "مكتب صانع المحتوى" } },
    { id: "bakhoor",     icon: "✨", price: 95,  stat: "wudu",   val: 5, pos: { studio: [0.60, 0.57], apartment: [0.67, 0.63], villa: [0.57, 0.50] }, name: { ko: "오드 바쿠르 향로", en: "Oud Bakhoor Burner", id: "Pembakar Bukhur Oud", bn: "উদ বাখুর দানি", ur: "عود بخور دان", ar: "مبخرة عود" } },
    { id: "cozy_sofa",   icon: "🛋️", price: 150, stat: "energy", val: 6, pos: { studio: [0.43, 0.78], apartment: [0.33, 0.68], villa: [0.26, 0.56] }, name: { ko: "푹신한 마즐리스 쿠션", en: "Cozy Majlis Cushions", id: "Bantal Majlis Empuk", bn: "আরামদায়ক মজলিস কুশন", ur: "آرام دہ مجلس کشن", ar: "وسائد مجلس مريحة" } },
    { id: "dining_tbl",  icon: "🍽️", price: 170, stat: "family", val: 8, pos: { studio: [0.54, 0.76], apartment: [0.47, 0.73], villa: [0.76, 0.62] }, name: { ko: "가족 이프타르 식탁", en: "Family Iftar Table", id: "Meja Iftar Keluarga", bn: "ফ্যামিলি ইফতার টেবিল", ur: "فیملی افطار ٹیبل", ar: "مائدة إفطار عائلية" } },
    { id: "ramadan_arc", icon: "🌙", price: 130, stat: "iman",   val: 7, pos: { studio: [0.45, 0.25], apartment: [0.49, 0.23], villa: [0.48, 0.23] }, name: { ko: "초승달 라마단 가랜드", en: "Crescent Garland", id: "Lampu Hias Ramadan", bn: "রমজানের চাঁদ বাতি", ur: "رمضان ہلال لائٹس", ar: "زينة هلال رمضان" } },
    { id: "baby_crib",   icon: "🍼", price: 140, stat: "family", val: 9, pos: { studio: [0.35, 0.73], apartment: [0.58, 0.75], villa: [0.56, 0.57] }, name: { ko: "원목 아기 요람", en: "Wooden Baby Crib", id: "Boks Bayi Kayu", bn: "কাঠের শিশুর দোলনা", ur: "لکڑی کا پنگھوڑا", ar: "سرير طفل خشبي" } },
    { id: "fountain",    icon: "⛲", price: 240, stat: "joy",    val: 10,pos: { studio: [0.58, 0.80], apartment: [0.50, 0.65], villa: [0.48, 0.64] }, name: { ko: "오아시스 미니 분수", en: "Oasis Water Fountain", id: "Air Mancur Mini Oasis", bn: "ওয়াসিস মিনি ফোয়ারা", ur: "اوسس منی فوارہ", ar: "نافورة الواحة الصغيرة" } }
  ];

  var PRAYERS = [
    { id: "fajr",    start: 4.5,  end: 6.5,  icon: "🌅", ar: "الفَجْر",   name: { ko: "파즈르", en: "Fajr", id: "Subuh", bn: "ফজর", ur: "فجر", ar: "الفجر" } },
    { id: "dhuhr",   start: 12.0, end: 15.0, icon: "☀️", ar: "الظُّهْر",  name: { ko: "두흐르", en: "Dhuhr", id: "Zuhur", bn: "যোহর", ur: "ظہر", ar: "الظهر" } },
    { id: "asr",     start: 15.0, end: 18.0, icon: "🌤️", ar: "العَصْر",  name: { ko: "아스르", en: "Asr", id: "Asar", bn: "আসর", ur: "عصر", ar: "العصر" } },
    { id: "maghrib", start: 18.0, end: 19.75,icon: "🌇", ar: "المَغْرِب", name: { ko: "마그립", en: "Maghrib", id: "Magrib", bn: "মাগরিব", ur: "مغرب", ar: "المغرب" } },
    { id: "isha",    start: 19.75,end: 24.0, icon: "🌙", ar: "العِشَاء", name: { ko: "이샤", en: "Isha", id: "Isya", bn: "এশা", ur: "عشاء", ar: "العشاء" } }
  ];

  var DHIKR = [
    { ar: "سُبْحَانَ اللَّهِ", tr: "SubhanAllah", ko: "알라께 영광을" },
    { ar: "الْحَمْدُ لِلَّهِ", tr: "Alhamdulillah", ko: "모든 찬미는 알라께" },
    { ar: "اللَّهُ أَكْبَرُ", tr: "Allahu Akbar", ko: "알라는 가장 위대하시다" },
    { ar: "أَسْتَغْفِرُ اللَّهَ", tr: "Astaghfirullah", ko: "알라께 용서를 구합니다" },
    { ar: "بِسْمِ اللَّهِ", tr: "Bismillah", ko: "알라의 이름으로" }
  ];

  // 18 Verified Beginner Islam Quiz Questions localized in all 6 languages
  var QUIZ = [
    { id: "q1", a: 1,
      q: { ko: "무슬림이 하루에 드리는 의무 예배(살라트)는 몇 번인가요?", en: "How many obligatory daily prayers (Salah) are there in Islam?", id: "Berapa kali salat wajib yang dilakukan Muslim setiap hari?", bn: "ইসলামে প্রতিদিন কয় ওয়াক্ত ফরজ নামাজ আছে?", ur: "اسلام میں روزانہ کتنی فرض نمازیں ہیں؟", ar: "كم عدد الصلوات المفروضة في اليوم والليلة؟" },
      o: { ko: ["3번", "5번", "7번"], en: ["3 times", "5 times", "7 times"], id: ["3 kali", "5 kali", "7 kali"], bn: ["৩ ওয়াক্ত", "৫ ওয়াক্ত", "৭ ওয়াক্ত"], ur: ["3 بار", "5 بار", "7 بار"], ar: ["٣ صلوات", "٥ صلوات", "٧ صلوات"] } },
    { id: "q2", a: 0,
      q: { ko: "예배 전에 몸과 마음을 정결하게 씻는 의식을 무엇이라 하나요?", en: "What is the ritual washing before prayer called?", id: "Apa nama bersuci sebelum melaksanakan salat?", bn: "নামাজের আগে পবিত্রতা অর্জনের জন্য কী করতে হয়?", ur: "نماز سے پہلے پاکی حاصل کرنے کے عمل کو کیا کہتے ہیں؟", ar: "ما اسم الطهارة بالماء قبل الصلاة؟" },
      o: { ko: ["우두 (Wudu)", "자카트 (Zakat)", "수후르 (Suhoor)"], en: ["Wudu", "Zakat", "Suhoor"], id: ["Wudu", "Zakat", "Sahur"], bn: ["অযু (Wudu)", "যাকাত", "সেহরি"], ur: ["وضو", "زکوٰۃ", "سحری"], ar: ["الوضوء", "الزكاة", "السحور"] } },
    { id: "q3", a: 2,
      q: { ko: "새벽 해가 뜨기 전에 드리는 첫 번째 예배 이름은?", en: "Which prayer is offered before sunrise?", id: "Salat apa yang dikerjakan sebelum matahari terbit?", bn: "সূর্যোদয়ের আগে কোন নামাজ পড়া হয়?", ur: "طلوع آفتاب سے پہلے کون سی نماز پڑھی جاتی ہے؟", ar: "ما هي الصلاة التي تُؤدّى قبل طلوع الشمس؟" },
      o: { ko: ["마그립 (Maghrib)", "두흐르 (Dhuhr)", "파즈르 (Fajr)"], en: ["Maghrib", "Dhuhr", "Fajr"], id: ["Magrib", "Zuhur", "Subuh (Fajr)"], bn: ["মাগরিব", "যোহর", "ফজর"], ur: ["مغرب", "ظہر", "فجر"], ar: ["المغرب", "الظهر", "الفجر"] } },
    { id: "q4", a: 0,
      q: { ko: "라마단 기간에 해가 진 뒤 단식을 깨는 식사를 무엇이라 하나요?", en: "What is the meal to break the fast at sunset in Ramadan called?", id: "Apa nama makan berbuka puasa saat matahari terbenam?", bn: "রমজানে সূর্যাস্তের পর রোজা ভাঙার খাবারকে কী বলে?", ur: "رمضان میں غروب آفتاب پر روزہ کھولنے کے کھانے کو کیا کہتے ہیں؟", ar: "ما اسم وجبة كسر الصيام عند غروب الشمس في رمضان؟" },
      o: { ko: ["이프타르 (Iftar)", "수후르 (Suhoor)", "니카흐 (Nikah)"], en: ["Iftar", "Suhoor", "Nikah"], id: ["Iftar (Berbuka)", "Sahur", "Nikah"], bn: ["ইফতার", "সেহরি", "নিকাহ"], ur: ["افطار", "سحری", "نکاح"], ar: ["الإفطار", "السحور", "النكاح"] } },
    { id: "q5", a: 1,
      q: { ko: "라마단 새벽 단식 시작 전에 먹는 식사는 무엇인가요?", en: "What is the pre-dawn meal before starting a fast?", id: "Apa nama makan sebelum fajar untuk memulai puasa?", bn: "রমজানে ফজরের আগে রোজার জন্য খাওয়া খাবারকে কী বলে?", ur: "روزہ شروع کرنے سے پہلے فجر سے قبل کے کھانے کو کیا کہتے ہیں؟", ar: "ما اسم الوجبة التي تُؤكل قبل الفجر للصيام؟" },
      o: { ko: ["이프타르", "수후르 (Suhoor)", "자카트"], en: ["Iftar", "Suhoor", "Zakat"], id: ["Iftar", "Sahur", "Zakat"], bn: ["ইফতার", "সেহরি", "যাকাত"], ur: ["افطار", "سحری", "زکوٰۃ"], ar: ["الإفطار", "السحور", "الزكاة"] } },
    { id: "q6", a: 0,
      q: { ko: "무슬림이 식사나 좋은 일을 시작할 때 말하는 표현은?", en: "What phrase do Muslims say before eating or starting a good task?", id: "Ucapan apa yang dibaca Muslim sebelum makan atau memulai kebaikan?", bn: "খাওয়া বা যেকোনো ভালো কাজ শুরু করার আগে কী বলতে হয়?", ur: "کھانا کھانے یا نیک کام شروع کرنے سے پہلے مسلمان کیا کہتے ہیں؟", ar: "ماذا يقول المسلم قبل الأكل أو بدء عمل خير؟" },
      o: { ko: ["비스밀라 (Bismillah)", "마샤알라", "인샤알라"], en: ["Bismillah", "MashaAllah", "InshaAllah"], id: ["Bismillah", "MasyaAllah", "InsyaAllah"], bn: ["বিসমিল্লাহ", "মাশাআল্লাহ", "ইনশাআল্লাহ"], ur: ["بسم اللہ", "ماشاء اللہ", "ان شاء اللہ"], ar: ["بسم الله", "ما شاء الله", "إن شاء الله"] } },
    { id: "q7", a: 2,
      q: { ko: "'모든 찬미와 감사는 알라께'라는 뜻의 감사 표현은?", en: "Which phrase means 'All praise and thanks belong to Allah'?", id: "Kalimat mana yang berarti 'Segala puji bagi Allah'?", bn: "'সমস্ত প্রশংসা আল্লাহর জন্য' — এর আরবি কী?", ur: "'تمام تعریفیں اللہ کے لیے ہیں' کس جملے کا مطلب ہے؟", ar: "أي عبارة تعني الشكر والثناء لله؟" },
      o: { ko: ["아스타그피룰라", "수브하날라", "알함둘릴라 (Alhamdulillah)"], en: ["Astaghfirullah", "SubhanAllah", "Alhamdulillah"], id: ["Astaghfirullah", "SubhanAllah", "Alhamdulillah"], bn: ["আস্তাগফিরুল্লাহ", "সুবহানাল্লাহ", "আলহামদুলিল্লাহ"], ur: ["استغفر اللہ", "سبحان اللہ", "الحمد للہ"], ar: ["أستغفر الله", "سبحان الله", "الحمد لله"] } },
    { id: "q8", a: 1,
      q: { ko: "이슬람의 다섯 기둥(아르칸 알이슬람) 중 자선 나눔은 무엇인가요?", en: "Which of the Five Pillars of Islam is obligatory charity?", id: "Rukun Islam manakah yang berupa kewajiban berbagi harta?", bn: "ইসলামের পাঁচ স্তম্ভের মধ্যে বাধ্যতামূলক দান কোনটি?", ur: "اسلام کے پانچ ارکان میں فرض صدقہ کون سا ہے؟", ar: "ما هو الركن الخاص بالصدقة المفروضة في أركان الإسلام؟" },
      o: { ko: ["하즈 (Hajj)", "자카트 (Zakat)", "샤하다 (Shahada)"], en: ["Hajj", "Zakat", "Shahada"], id: ["Haji", "Zakat", "Syahadat"], bn: ["হজ", "যাকাত", "শাহাদাহ"], ur: ["حج", "زکوٰۃ", "شہادت"], ar: ["الحج", "الزكاة", "الشهادة"] } },
    { id: "q9", a: 0,
      q: { ko: "이슬람에서 허용되고 정결한 음식과 생활 방식을 뜻하는 말은?", en: "What does 'Halal' mean in Islam?", id: "Apa arti kata 'Halal' dalam Islam?", bn: "ইসলামে 'হালাল' শব্দের অর্থ কী?", ur: "اسلام میں 'حلال' کا کیا مطلب ہے؟", ar: "ما معنى كلمة (حلال) في الإسلام؟" },
      o: { ko: ["허용된 것 (Permissible)", "금지된 것", "축제"], en: ["Permissible & wholesome", "Forbidden", "Festival"], id: ["Diperbolehkan & baik", "Dilarang", "Festival"], bn: ["বৈধ ও পবিত্র", "নিষিদ্ধ", "উৎসব"], ur: ["جائز اور پاکیزہ", "ممنوع", "تہوار"], ar: ["مباح وطيب", "محرم", "مهرجان"] } },
    { id: "q10", a: 2,
      q: { ko: "라마단 한 달의 단식을 마치고 축하하는 큰 명절은?", en: "What festival celebrates the end of Ramadan?", id: "Hari raya apa yang dirayakan setelah selesai bulan Ramadan?", bn: "রমজান মাস শেষে কোন উৎসব উদযাপিত হয়?", ur: "رمضان کے اختتام پر کون سا تہوار منایا جاتا ہے؟", ar: "ما هو العيد الذي يأتي بعد انتهاء شهر رمضان؟" },
      o: { ko: ["주무아", "수후르", "이드 알피트르 (Eid al-Fitr)"], en: ["Jumu'ah", "Suhoor", "Eid al-Fitr"], id: ["Jumat", "Sahur", "Idul Fitri"], bn: ["জুমআ", "সেহরি", "ঈদুল ফিতর"], ur: ["جمعہ", "سحری", "عید الفطر"], ar: ["الجمعة", "السحور", "عيد الفطر"] } },
    { id: "q11", a: 1,
      q: { ko: "이슬람에서 매주 금요일에 모스크에서 드리는 합동 예배는?", en: "What is the weekly Friday congregational prayer called?", id: "Apa nama salat berjamaah setiap hari Jumat?", bn: "প্রতি শুক্রবারের জামাতবদ্ধ নামাজকে কী বলে?", ur: "ہر جمعہ کو مسجد میں ہونے والی باجماعت نماز کو کیا کہتے ہیں؟", ar: "ما اسم صلاة الجماعة الأسبوعية يوم الجمعة؟" },
      o: { ko: ["타라위흐", "주무아 (Jumu'ah)", "이드"], en: ["Taraweeh", "Jumu'ah", "Eid"], id: ["Tarawih", "Salat Jumat", "Id"], bn: ["তারাবিহ", "জুমআ", "ঈদ"], ur: ["تراویح", "جمعہ", "عید"], ar: ["التراويح", "صلاة الجمعة", "العيد"] } },
    { id: "q12", a: 0,
      q: { ko: "이슬람의 신성한 결혼 계약을 무엇이라고 부르나요?", en: "What is the sacred Islamic marriage contract called?", id: "Apa nama ikatan pernikahan suci dalam Islam?", bn: "ইসলামী বিবাহ বন্ধনকে কী বলা হয়?", ur: "اسلامی شادی کے مقدس معاہدے کو کیا کہتے ہیں؟", ar: "ما اسم عقد الزواج المبارك في الإسلام؟" },
      o: { ko: ["니카흐 (Nikah)", "사다까", "우두"], en: ["Nikah", "Sadaqah", "Wudu"], id: ["Nikah", "Sedekah", "Wudu"], bn: ["নিকাহ", "সদকা", "অযু"], ur: ["نکاح", "صدقہ", "وضو"], ar: ["النكاح", "الصدقة", "الوضوء"] } },
    { id: "q13", a: 1,
      q: { ko: "무슬림들이 서로 만날 때 나누는 평화의 인사는?", en: "What is the greeting of peace Muslims share?", id: "Salam perdamaian apa yang diucapkan sesama Muslim?", bn: "মুসলমানরা দেখা হলে শান্তির কোন সালাম দেন?", ur: "مسلمان ملاقات پر سلامتی کی کون سی دعا دیتے ہیں؟", ar: "ما هي تحية السلام بين المسلمين؟" },
      o: { ko: ["알함둘릴라", "앗살라무 알라이쿰", "비스밀라"], en: ["Alhamdulillah", "Assalamu Alaikum", "Bismillah"], id: ["Alhamdulillah", "Assalamu'alaikum", "Bismillah"], bn: ["আলহামদুলিল্লাহ", "আসসালামু আলাইকুম", "বিসমিল্লাহ"], ur: ["الحمد للہ", "السلام علیکم", "بسم اللہ"], ar: ["الحمد لله", "السلام عليكم", "بسم الله"] } },
    { id: "q14", a: 2,
      q: { ko: "라마단 밤에 이샤 예배 후 드리는 특별한 자발적 예배는?", en: "What special night prayer is offered in Ramadan after Isha?", id: "Salat sunah malam khusus apa yang dikerjakan di bulan Ramadan?", bn: "রমজানে এশার পর রাতের বিশেষ নফল নামাজ কোনটি?", ur: "رمضان میں عشاء کے بعد کون سی خاص رات کی نماز پڑھی جاتی ہے؟", ar: "ما هي صلاة القيام الخاصة في ليالي رمضان بعد العشاء؟" },
      o: { ko: ["파즈르", "아스르", "타라위흐 (Taraweeh)"], en: ["Fajr", "Asr", "Taraweeh"], id: ["Subuh", "Asar", "Tarawih"], bn: ["ফজর", "আসর", "তারাবিহ"], ur: ["فجر", "عصر", "تراویح"], ar: ["الفجر", "العصر", "التراويح"] } },
    { id: "q15", a: 0,
      q: { ko: "이웃이나 어려운 사람을 기꺼이 돕는 자발적 기부를 무엇이라 하나요?", en: "What is voluntary charity and kindness called in Islam?", id: "Apa nama amal kebaikan dan berbagi secara sukarela?", bn: "স্বেচ্ছায় দান ও কল্যাণমূলক কাজকে কী বলে?", ur: "نفلی خیرات اور بھلائی کو کیا کہتے ہیں؟", ar: "ما اسم العطاء التطوعي وفعل الخير في الإسلام؟" },
      o: { ko: ["사다까 (Sadaqah)", "키블라", "수후르"], en: ["Sadaqah", "Qiblah", "Suhoor"], id: ["Sedekah", "Kiblat", "Sahur"], bn: ["সদকা", "কিবলা", "সেহরি"], ur: ["صدقہ", "قبلہ", "سحری"], ar: ["الصدقة", "القبلة", "السحور"] } },
    { id: "q16", a: 1,
      q: { ko: "꾸란의 첫 번째 장(수라)의 이름은 무엇인가요?", en: "What is the name of the opening chapter (Surah) of the Quran?", id: "Apa nama surah pembuka dalam Al-Quran?", bn: "কুরআনের প্রথম সূরার নাম কী?", ur: "قرآن مجید کی پہلی سورت کا نام کیا ہے؟", ar: "ما اسم السورة الأولى في القرآن الكريم؟" },
      o: { ko: ["수라 알이클라스", "수라 알파티하", "수라 알나스"], en: ["Surah Al-Ikhlas", "Surah Al-Fatihah", "Surah An-Nas"], id: ["Surah Al-Ikhlas", "Surah Al-Fatihah", "Surah An-Nas"], bn: ["সূরা আল-ইখলাস", "সূরা আল-ফাতিহা", "সূরা আন-নাস"], ur: ["سورۃ الاخلاص", "سورۃ الفاتحہ", "سورۃ الناس"], ar: ["سورة الإخلاص", "سورة الفاتحة", "سورة الناس"] } },
    { id: "q17", a: 2,
      q: { ko: "알라께 용서를 구할 때 하는 지크르(기억)는?", en: "Which remembrance (Dhikr) asks Allah for forgiveness?", id: "Zikir mana yang memohon ampunan kepada Allah?", bn: "আল্লাহর কাছে ক্ষমা চাওয়ার জিকির কোনটি?", ur: "اللہ سے معافی مانگنے کا ذکر کون سا ہے؟", ar: "أي ذكر نطلب به المغفرة من الله؟" },
      o: { ko: ["비스밀라", "알함둘릴라", "아스타그피룰라 (Astaghfirullah)"], en: ["Bismillah", "Alhamdulillah", "Astaghfirullah"], id: ["Bismillah", "Alhamdulillah", "Astaghfirullah"], bn: ["বিসমিল্লাহ", "আলহামদুলিল্লাহ", "আস্তাগফিরুল্লাহ"], ur: ["بسم اللہ", "الحمد للہ", "استغفر اللہ"], ar: ["بسم الله", "الحمد لله", "أستغفر الله"] } },
    { id: "q18", a: 0,
      q: { ko: "예배할 때 무슬림이 향하는 방향을 무엇이라 하나요?", en: "What is the direction Muslims face during prayer called?", id: "Apa nama arah yang dihadapi Muslim saat salat?", bn: "নামাজের সময় মুসলমানরা যে দিকে মুখ করে দাঁড়ান তাকে কী বলে?", ur: "نماز کے دوران مسلمان جس سمت رخ کرتے ہیں اسے کیا کہتے ہیں؟", ar: "ما اسم الاتجاه الذي يستقبله المسلم في الصلاة؟" },
      o: { ko: ["키블라 (Qiblah)", "민바르", "아잔"], en: ["Qiblah", "Minbar", "Adhan"], id: ["Kiblat", "Mimbar", "Azan"], bn: ["কিবলা", "মিম্বার", "আযান"], ur: ["قبلہ", "منبر", "اذان"], ar: ["القبلة", "المنبر", "الأذان"] } }
  ];

  // Full 6-language UI dictionary (ZERO "Game Over" anywhere!)
  var UI = {
    ko: {
      title: "나의 무슬림 라이프", back: "나가기", day: "일차", gold: "골드", barakah: "바라카",
      pause: "일시정지", sfxOn: "효과음 켜짐", sfxOff: "효과음 꺼짐",
      needs: { iman: "이만", energy: "체력", hunger: "포만감", wudu: "우두", joy: "행복", family: "가족" },
      tabs: { home: "일상", cook: "요리", work: "직장", decor: "집꾸미기", family: "가족·라마단", quiz: "퀴즈골드" },
      wardrobe: "옷장", createTitle: "내 무슬림 캐릭터 만들기", createSub: "얼굴 없는 포근한 스타일 · 언제든 갈아입을 수 있어요",
      female: "여성 (자매)", male: "남성 (형제)", namePh: "캐릭터 이름 (예: 아미나 / 유수프)",
      pickHijab: "히잡 스타일", pickHead: "쿠피 · 모자", pickOutfit: "세계 무슬림 의상", pickSkin: "피부 톤", pickGlasses: "안경", pickBeard: "수염", pickAccent: "히잡 포인트",
      startLife: "나의 무슬림 라이프 시작!", saveLook: "이 스타일로 입기", owned: "보유중", equipped: "착용중", buyEquip: "구매·착용",
      actWudu: "우두 (청결)", actPray: "예배 (살라트)", actQuran: "꾸란 · 지크르", actSleep: "꿀잠 자기",
      wuduReady: "우두 완료! 예배 바라카 +50%", wuduNeed: "먼저 우두를 하면 바라카 보너스!",
      prayDone: "예배를 정성껏 드렸어요!", prayAllDone: "오늘 5번 예배 모두 완료! 마샤알라!",
      noPrayerNow: "지금은 자발적 나플 예배를 드려요",
      cookTitle: "할랄 키친", cookLv: "요리 레벨", cookBtn: "요리하기", lockedLv: "요리 Lv.{n} 해금",
      fastingWarn: "낮에는 단식 중이에요! 마그립에 이프타르를 먹어요",
      suhoorOk: "새벽 수후르를 든든히 먹었어요!", iftarOk: "마그립 이프타르! 가족과 함께 감사해요!",
      workTitle: "할랄 커리어", workShift: "출근·근무하기", switchJob: "직업 선택", rank: "직급", pay: "급여", promoted: "승진 축하해요! {r}",
      decorTitle: "집 꾸미기 & 이사", housesSec: "내 집 업그레이드 (고정 가격)", furnitureSec: "가구 · 인테리어 (16종)",
      moveIn: "이사하기", currentHome: "현재 거주중", placeItem: "구매 & 배치", placed: "배치됨",
      familyTitle: "라마단 · 가족 · 니카흐", ramadanSec: "라마단 & 이드 시즌", startRamadan: "🌙 라마단 시즌 시작",
      ramadanActive: "🌙 라마단 {d}일차 진행중", taraweehBtn: "타라위흐 예배", sadaqahBtn: "사다까 기부 (25🪙)",
      eidBtn: "🎉 이드 알피트르 축하!", eidDone: "이드 무바라크! 가족과 행복을 나눴어요!",
      communitySec: "이웃 · 가족 · 니카흐", jumuahBtn: "금요 주무아 모스크", salamBtn: "이웃에게 살람 인사",
      nikahBtn: "💍 니카흐 결혼식 올리기", nikahNeed: "패밀리 아파트 이사 & 가족 친밀도 60 필요",
      nikahDone: "알함둘릴라! 배우자 {s}와(과) 가정을 이뤘어요!",
      spouseLabel: "배우자", chatSpouse: "배우자와 대화·차 한잔", prayTogether: "함께 예배드리기",
      babyBtn: "👶 아기 맞이하기 (요람 필요)", babyNeed: "집꾸미기에서 '원목 아기 요람'을 먼저 놓아주세요",
      babyDone: "마샤알라! 사랑스러운 아기가 태어났어요!", rockBaby: "아기 요람 흔들기", storyBaby: "이슬람 잠자리 동화",
      quizTitle: "이슬람 퀴즈 골드", quizSub: "정답을 맞히면 확정 할랄 골드 +35🪙 & 바라카 +10!",
      appQuizSync: "메인 앱 퀴즈 보너스 수령 (+{g}🪙)", appQuizClaimed: "메인 앱 퀴즈 보너스를 모두 받았어요",
      quizCorrect: "정답이에요! 마샤알라! +35🪙", quizWrong: "괜찮아요! 배우면서 성장해요. 정답: {a}", nextQ: "다음 퀴즈 풀기",
      restCoach: "잠깐 쉬어가요 · {n}을(를) 챙겨 주세요!",
      notEnoughGold: "골드가 부족해요! 근무나 퀴즈로 모아보세요",
      stations: { kitchen: "주방 · 우두", prayer: "기도 공간", bed: "침대", desk: "작업 책상", crib: "아기 요람" },
      months: ["무하람", "사파르", "라비 알아왈", "라마단"],
      defaultNameF: "아미나", defaultNameM: "유수프", spouseF: "유수프", spouseM: "아미나"
    },
    en: {
      title: "My Muslim Life", back: "Exit", day: "Day", gold: "Gold", barakah: "Barakah",
      pause: "Pause", sfxOn: "SFX On", sfxOff: "SFX Off",
      needs: { iman: "Iman", energy: "Energy", hunger: "Hunger", wudu: "Wudu", joy: "Joy", family: "Family" },
      tabs: { home: "Daily", cook: "Cook", work: "Career", decor: "Home", family: "Family", quiz: "Quiz Gold" },
      wardrobe: "Wardrobe", createTitle: "Create Your Muslim Character", createSub: "Cozy faceless style · Change outfits anytime",
      female: "Sister (Female)", male: "Brother (Male)", namePh: "Character name (e.g. Amina / Yusuf)",
      pickHijab: "Hijab Style", pickHead: "Kufi & Headwear", pickOutfit: "Global Muslim Outfits", pickSkin: "Skin Tone", pickGlasses: "Glasses", pickBeard: "Beard", pickAccent: "Hijab Accent",
      startLife: "Start My Muslim Life!", saveLook: "Wear This Look", owned: "Owned", equipped: "Equipped", buyEquip: "Buy & Wear",
      actWudu: "Make Wudu", actPray: "Pray Salah", actQuran: "Quran & Dhikr", actSleep: "Rest & Sleep",
      wuduReady: "Wudu ready! +50% Barakah on Salah", wuduNeed: "Make Wudu first for a Barakah boost!",
      prayDone: "Peaceful Salah completed!", prayAllDone: "All 5 daily prayers complete! MashaAllah!",
      noPrayerNow: "Offering a peaceful voluntary Nafl prayer",
      cookTitle: "Halal Kitchen", cookLv: "Cooking Lv.", cookBtn: "Cook Dish", lockedLv: "Unlocks at Lv.{n}",
      fastingWarn: "Fasting during daylight! Enjoy Iftar at Maghrib",
      suhoorOk: "Blessed Suhoor meal enjoyed before Fajr!", iftarOk: "Maghrib Iftar! Alhamdulillah for this meal!",
      workTitle: "Halal Careers", workShift: "Work Shift", switchJob: "Choose Career", rank: "Rank", pay: "Pay", promoted: "Promoted to {r}!",
      decorTitle: "Home Decor & Moving", housesSec: "Upgrade Home (Fixed Price)", furnitureSec: "Furniture & Decor (16 Items)",
      moveIn: "Move In", currentHome: "Current Home", placeItem: "Buy & Place", placed: "Placed",
      familyTitle: "Ramadan, Family & Nikah", ramadanSec: "Ramadan & Eid Season", startRamadan: "🌙 Start Ramadan Season",
      ramadanActive: "🌙 Ramadan Day {d} Active", taraweehBtn: "Pray Taraweeh", sadaqahBtn: "Give Sadaqah (25🪙)",
      eidBtn: "🎉 Celebrate Eid al-Fitr!", eidDone: "Eid Mubarak! Joy shared with family!",
      communitySec: "Community, Nikah & Family", jumuahBtn: "Jumu'ah at Mosque", salamBtn: "Share Salam",
      nikahBtn: "💍 Hold Nikah Ceremony", nikahNeed: "Needs Family Apartment & Family Bond 60+",
      nikahDone: "Alhamdulillah! Married to {s}!",
      spouseLabel: "Spouse", chatSpouse: "Tea & Chat with Spouse", prayTogether: "Pray Together",
      babyBtn: "👶 Welcome Baby (Needs Crib)", babyNeed: "Place the 'Wooden Baby Crib' in Home Decor first",
      babyDone: "MashaAllah! A blessed baby joined your family!", rockBaby: "Rock Baby Crib", storyBaby: "Islamic Bedtime Story",
      quizTitle: "Islam Quiz Gold", quizSub: "Fixed Halal Gold +35🪙 & +10 Barakah per correct answer!",
      appQuizSync: "Claim App Quiz Bonus (+{g}🪙)", appQuizClaimed: "All main-app quiz bonuses claimed",
      quizCorrect: "Correct! MashaAllah! +35🪙", quizWrong: "Keep learning! Answer: {a}", nextQ: "Next Question",
      restCoach: "Take a gentle breather · Care for {n}!",
      notEnoughGold: "Need more Gold! Work a shift or answer a Quiz",
      stations: { kitchen: "Kitchen · Wudu", prayer: "Prayer Corner", bed: "Bed", desk: "Work Desk", crib: "Baby Crib" },
      months: ["Muharram", "Safar", "Rabi' I", "Ramadan"],
      defaultNameF: "Amina", defaultNameM: "Yusuf", spouseF: "Yusuf", spouseM: "Amina"
    },
    id: {
      title: "Hidup Muslimku", back: "Keluar", day: "Hari", gold: "Emas", barakah: "Berkah",
      pause: "Jeda", sfxOn: "Suara Nyala", sfxOff: "Suara Mati",
      needs: { iman: "Iman", energy: "Energi", hunger: "Kenyang", wudu: "Wudu", joy: "Bahagia", family: "Keluarga" },
      tabs: { home: "Harian", cook: "Masak", work: "Karier", decor: "Rumah", family: "Keluarga", quiz: "Kuis Emas" },
      wardrobe: "Lemari", createTitle: "Buat Karakter Muslim", createSub: "Gaya hangat tanpa wajah · Bebas ganti kapan saja",
      female: "Muslimah", male: "Muslim", namePh: "Nama karakter (mis. Amina / Yusuf)",
      pickHijab: "Gaya Hijab", pickHead: "Peci & Penutup Kepala", pickOutfit: "Busana Muslim Dunia", pickSkin: "Warna Kulit", pickGlasses: "Kacamata", pickBeard: "Jenggot", pickAccent: "Aksen Hijab",
      startLife: "Mulai Hidup Muslimku!", saveLook: "Pakai Gaya Ini", owned: "Dimiliki", equipped: "Dipakai", buyEquip: "Beli & Pakai",
      actWudu: "Berwudu", actPray: "Salat", actQuran: "Quran & Zikir", actSleep: "Tidur Nyenyak",
      wuduReady: "Sudah wudu! Bonus Berkah +50%", wuduNeed: "Berwudu dulu untuk bonus Berkah!",
      prayDone: "Salat selesai dengan khusyuk!", prayAllDone: "5 waktu salat lengkap hari ini! MasyaAllah!",
      noPrayerNow: "Melaksanakan salat sunah dengan tenang",
      cookTitle: "Dapur Halal", cookLv: "Level Masak", cookBtn: "Masak", lockedLv: "Terbuka di Lv.{n}",
      fastingWarn: "Sedang berpuasa! Tunggu Magrib untuk Iftar",
      suhoorOk: "Sahur berkah sebelum Subuh!", iftarOk: "Iftar Magrib! Alhamdulillah!",
      workTitle: "Karier Halal", workShift: "Bekerja", switchJob: "Pilih Karier", rank: "Jabatan", pay: "Gaji", promoted: "Naik jabatan: {r}!",
      decorTitle: "Dekorasi & Pindah Rumah", housesSec: "Upgrade Rumah (Harga Pasti)", furnitureSec: "Perabot & Dekorasi (16)",
      moveIn: "Pindah", currentHome: "Rumah Saat Ini", placeItem: "Beli & Pasang", placed: "Terpasang",
      familyTitle: "Ramadan, Keluarga & Nikah", ramadanSec: "Musim Ramadan & Idul Fitri", startRamadan: "🌙 Mulai Musim Ramadan",
      ramadanActive: "🌙 Ramadan Hari ke-{d}", taraweehBtn: "Salat Tarawih", sadaqahBtn: "Sedekah (25🪙)",
      eidBtn: "🎉 Rayakan Idul Fitri!", eidDone: "Selamat Idul Fitri! Berkah bersama keluarga!",
      communitySec: "Tetangga, Nikah & Keluarga", jumuahBtn: "Salat Jumat di Masjid", salamBtn: "Sapa Salam Tetangga",
      nikahBtn: "💍 Akad Nikah", nikahNeed: "Perlu Apartemen Keluarga & Ikatan 60+",
      nikahDone: "Alhamdulillah! Menikah dengan {s}!",
      spouseLabel: "Pasangan", chatSpouse: "Minum Teh & Ngobrol", prayTogether: "Salat Berjamaah",
      babyBtn: "👶 Sambut Bayi (Perlu Boks)", babyNeed: "Pasang 'Boks Bayi Kayu' di menu Rumah dulu",
      babyDone: "MasyaAllah! Bayi mungil hadir di rumah!", rockBaby: "Ayun Boks Bayi", storyBaby: "Kisah Islami Pengantar Tidur",
      quizTitle: "Kuis Islam Emas", quizSub: "Jawaban benar dapat +35🪙 & +10 Berkah!",
      appQuizSync: "Klaim Bonus Kuis Aplikasi (+{g}🪙)", appQuizClaimed: "Bonus kuis aplikasi sudah diklaim",
      quizCorrect: "Benar! MasyaAllah! +35🪙", quizWrong: "Terus belajar! Jawaban: {a}", nextQ: "Soal Berikutnya",
      restCoach: "Istirahat sejenak · Rawat {n} ya!",
      notEnoughGold: "Emas belum cukup! Kerja atau jawab Kuis",
      stations: { kitchen: "Dapur · Wudu", prayer: "Sudut Salat", bed: "Kasur", desk: "Meja Kerja", crib: "Boks Bayi" },
      months: ["Muharram", "Safar", "Rabiul Awal", "Ramadan"],
      defaultNameF: "Amina", defaultNameM: "Yusuf", spouseF: "Yusuf", spouseM: "Amina"
    },
    bn: {
      title: "আমার মুসলিম লাইফ", back: "বের হন", day: "দিন", gold: "গোল্ড", barakah: "বারাকাহ",
      pause: "বিরতি", sfxOn: "শব্দ চালু", sfxOff: "শব্দ বন্ধ",
      needs: { iman: "ঈমান", energy: "শক্তি", hunger: "ক্ষুধা", wudu: "অযু", joy: "আনন্দ", family: "পরিবার" },
      tabs: { home: "দৈনিক", cook: "রান্না", work: "ক্যারিয়ার", decor: "ঘর সাজানো", family: "পরিবার", quiz: "কুইজ গোল্ড" },
      wardrobe: "পোশাক", createTitle: "আপনার চরিত্র তৈরি করুন", createSub: "মুখবিহীন সুন্দর স্টাইল · যেকোনো সময় বদলান",
      female: "বোন (নারী)", male: "ভাই (পুরুষ)", namePh: "নাম লিখুন (যেমন: আমিনা / ইউসুফ)",
      pickHijab: "হিজাব স্টাইল", pickHead: "টুপি ও মাথার পোশাক", pickOutfit: "বিশ্বের মুসলিম পোশাক", pickSkin: "ত্বকের রং", pickGlasses: "চশমা", pickBeard: "দাড়ি", pickAccent: "হিজাব অ্যাকসেন্ট",
      startLife: "মুসলিম লাইফ শুরু করুন!", saveLook: "এই পোশাক পরুন", owned: "কেনা আছে", equipped: "পরা আছে", buyEquip: "কিনুন ও পরুন",
      actWudu: "অযু করুন", actPray: "নামাজ পড়ুন", actQuran: "কুরআন ও জিকির", actSleep: "ঘুমান",
      wuduReady: "অযু সম্পন্ন! নামাজে +৫০% বারাকাহ", wuduNeed: "আগে অযু করলে বারাকাহ বোনাস!",
      prayDone: "সুন্দরভাবে নামাজ আদায় হয়েছে!", prayAllDone: "আজকের ৫ ওয়াক্ত নামাজ পূর্ণ! মাশাআল্লাহ!",
      noPrayerNow: "শান্তিতে নফল নামাজ আদায় করছেন",
      cookTitle: "হালাল রান্নাঘর", cookLv: "রান্না লেভেল", cookBtn: "রান্না করুন", lockedLv: "লেভেল {n}-এ আনলক",
      fastingWarn: "দিনে রোজা চলছে! মাগরিবে ইফতার করুন",
      suhoorOk: "ফজরের আগে বরকতময় সেহরি সম্পন্ন!", iftarOk: "মাগরিবের ইফতার! আলহামদুলিল্লাহ!",
      workTitle: "হালাল ক্যারিয়ার", workShift: "কাজ করুন", switchJob: "পেশা বাছাই", rank: "পদবি", pay: "আয়", promoted: "পদোন্নতি: {r}!",
      decorTitle: "ঘর সাজানো ও নতুন বাসা", housesSec: "বাসা আপগ্রেড (নির্দিষ্ট মূল্য)", furnitureSec: "আসবাব ও সাজসজ্জা (১৬টি)",
      moveIn: "উঠে যান", currentHome: "বর্তমান বাসা", placeItem: "কিনুন ও সাজান", placed: "সাজানো",
      familyTitle: "রমজান, পরিবার ও নিকাহ", ramadanSec: "রমজান ও ঈদ মৌসুম", startRamadan: "🌙 রমজান শুরু করুন",
      ramadanActive: "🌙 রমজান দিন {d}", taraweehBtn: "তারাবিহ নামাজ", sadaqahBtn: "সদকা দিন (25🪙)",
      eidBtn: "🎉 ঈদুল ফিতর উদযাপন!", eidDone: "ঈদ মোবারক! পরিবারের সাথে আনন্দ!",
      communitySec: "প্রতিবেশী, নিকাহ ও পরিবার", jumuahBtn: "মসজিদে জুমআ", salamBtn: "সালাম বিনিময়",
      nikahBtn: "💍 নিকাহ অনুষ্ঠান", nikahNeed: "ফ্যামিলি অ্যাপার্টমেন্ট ও পারিবারিক বন্ধন ৬০+ লাগবে",
      nikahDone: "আলহামদুলিল্লাহ! {s}-এর সাথে নিকাহ সম্পন্ন!",
      spouseLabel: "জীবনসঙ্গী", chatSpouse: "একসাথে চা ও গল্প", prayTogether: "একসাথে নামাজ",
      babyBtn: "👶 শিশুকে স্বাগতম (দোলনা লাগবে)", babyNeed: "প্রথমে ঘর সাজানো থেকে 'কাঠের শিশুর দোলনা' রাখুন",
      babyDone: "মাশাআল্লাহ! ঘরে নতুন অতিথির আগমন!", rockBaby: "দোলনা দোলানো", storyBaby: "ইসলামিক গল্প শোনানো",
      quizTitle: "ইসলাম কুইজ গোল্ড", quizSub: "সঠিক উত্তরে নির্দিষ্ট +35🪙 ও +10 বারাকাহ!",
      appQuizSync: "মূল অ্যাপ কুইজ বোনাস (+{g}🪙)", appQuizClaimed: "মূল অ্যাপের কুইজ বোনাস নেওয়া হয়েছে",
      quizCorrect: "সঠিক উত্তর! মাশাআল্লাহ! +35🪙", quizWrong: "শিখতে থাকুন! সঠিক উত্তর: {a}", nextQ: "পরবর্তী প্রশ্ন",
      restCoach: "একটু বিশ্রাম নিন · {n} খেয়াল রাখুন!",
      notEnoughGold: "গোল্ড কম আছে! কাজ বা কুইজ থেকে সংগ্রহ করুন",
      stations: { kitchen: "রান্নাঘর · অযু", prayer: "নামাজের স্থান", bed: "বিছানা", desk: "কাজের ডেস্ক", crib: "শিশুর দোলনা" },
      months: ["মুহররম", "সফর", "রবিউল আউয়াল", "রমজান"],
      defaultNameF: "আমিনা", defaultNameM: "ইউসুফ", spouseF: "ইউসুফ", spouseM: "আমিনা"
    },
    ur: {
      title: "میری مسلم زندگی", back: "واپس", day: "دن", gold: "سونا", barakah: "برکت",
      pause: "وقفہ", sfxOn: "آواز آن", sfxOff: "آواز آف",
      needs: { iman: "ایمان", energy: "توانائی", hunger: "بھوک", wudu: "وضو", joy: "خوشی", family: "خاندان" },
      tabs: { home: "روزمرہ", cook: "پکوان", work: "ملازمت", decor: "گھر سجاوٹ", family: "خاندان", quiz: "کوئز گولڈ" },
      wardrobe: "ملبوسات", createTitle: "اپنا مسلم کردار بنائیں", createSub: "بغیر چہرے کا خوبصورت انداز · کبھی بھی بدلیں",
      female: "بہن (خاتون)", male: "بھائی (مرد)", namePh: "نام لکھیں (مثلاً آمنہ / یوسف)",
      pickHijab: "حجاب اسٹائل", pickHead: "ٹوپی اور سر کا لباس", pickOutfit: "دنیا بھر کے مسلم ملبوسات", pickSkin: "جلد کا رنگ", pickGlasses: "عینک", pickBeard: "داڑھی", pickAccent: "حجاب کی سجاوٹ",
      startLife: "مسلم زندگی شروع کریں!", saveLook: "یہ لباس پہنیں", owned: "موجود", equipped: "پہنا ہوا", buyEquip: "خریدیں اور پہنیں",
      actWudu: "وضو کریں", actPray: "نماز پڑھیں", actQuran: "قرآن و ذکر", actSleep: "آرام اور نیند",
      wuduReady: "وضو مکمل! نماز پر +50% برکت", wuduNeed: "پہلے وضو کریں برکت بونس کے لیے!",
      prayDone: "خشوع سے نماز ادا کی!", prayAllDone: "آج کی پانچوں نمازیں مکمل! ماشاء اللہ!",
      noPrayerNow: "سکون سے نفل نماز ادا کر رہے ہیں",
      cookTitle: "حلال کچن", cookLv: "پکوان لیول", cookBtn: "پکائیں", lockedLv: "لیول {n} پر کھلے گا",
      fastingWarn: "دن میں روزہ ہے! مغرب پر افطار کریں",
      suhoorOk: "فجر سے پہلے بابرکت سحری!", iftarOk: "مغرب کا افطار! الحمد للہ!",
      workTitle: "حلال کیریئر", workShift: "کام کریں", switchJob: "پیشہ چنیں", rank: "عہدہ", pay: "تنخواہ", promoted: "ترقی مبارک: {r}!",
      decorTitle: "گھر کی سجاوٹ اور منتقلی", housesSec: "گھر اپ گریڈ (مقررہ قیمت)", furnitureSec: "فرنیچر اور سجاوٹ (16)",
      moveIn: "منتقل ہوں", currentHome: "موجودہ گھر", placeItem: "خریدیں اور رکھیں", placed: "رکھا گیا",
      familyTitle: "رمضان، خاندان اور نکاح", ramadanSec: "رمضان اور عید کا موسم", startRamadan: "🌙 رمضان شروع کریں",
      ramadanActive: "🌙 رمضان دن {d}", taraweehBtn: "نماز تراویح", sadaqahBtn: "صدقہ دیں (25🪙)",
      eidBtn: "🎉 عید الفطر منائیں!", eidDone: "عید مبارک! خاندان کے ساتھ خوشیاں!",
      communitySec: "پڑوسی، نکاح اور خاندان", jumuahBtn: "مسجد میں جمعہ", salamBtn: "سلام کریں",
      nikahBtn: "💍 نکاح کی تقریب", nikahNeed: "فیملی اپارٹمنٹ اور خاندانی تعلق 60+ ضروری ہے",
      nikahDone: "الحمد للہ! {s} سے نکاح مکمل ہوا!",
      spouseLabel: "شریک حیات", chatSpouse: "چائے اور گفتگو", prayTogether: "باجماعت نماز",
      babyBtn: "👶 ننھے مہمان کا استقبال", babyNeed: "پہلے گھر سجاوٹ سے 'لکڑی کا پنگھوڑا' رکھیں",
      babyDone: "ماشاء اللہ! گھر میں پیارے بچے کی آمد!", rockBaby: "پنگھوڑا جھلائیں", storyBaby: "اسلامی کہانی سنائیں",
      quizTitle: "اسلام کوئز گولڈ", quizSub: "صحیح جواب پر مقررہ +35🪙 اور +10 برکت!",
      appQuizSync: "مین ایپ کوئز بونس (+{g}🪙)", appQuizClaimed: "مین ایپ کوئز بونس حاصل کر لیا گیا",
      quizCorrect: "درست جواب! ماشاء اللہ! +35🪙", quizWrong: "سیکھتے رہیں! صحیح جواب: {a}", nextQ: "اگلا سوال",
      restCoach: "تھوڑا آرام کریں · {n} کا خیال رکھیں!",
      notEnoughGold: "سونا کم ہے! کام یا کوئز سے کمائیں",
      stations: { kitchen: "کچن · وضو", prayer: "نماز کی جگہ", bed: "بستر", desk: "کام کی میز", crib: "پنگھوڑا" },
      months: ["محرم", "صفر", "ربیع الاول", "رمضان"],
      defaultNameF: "آمنہ", defaultNameM: "یوسف", spouseF: "یوسف", spouseM: "آمنہ"
    },
    ar: {
      title: "حياتي المسلمة", back: "خروج", day: "اليوم", gold: "ذهب", barakah: "بركة",
      pause: "إيقاف", sfxOn: "الصوت مفعل", sfxOff: "الصوت صامت",
      needs: { iman: "الإيمان", energy: "النشاط", hunger: "الشبع", wudu: "الوضوء", joy: "السعادة", family: "العائلة" },
      tabs: { home: "اليومية", cook: "الطبخ", work: "العمل", decor: "المنزل", family: "العائلة", quiz: "مسابقة" },
      wardrobe: "الخزانة", createTitle: "صمم شخصيتك المسلمة", createSub: "أسلوب لطيف بلا ملامح وجه · يمكنك التغيير دائماً",
      female: "أخت (أنثى)", male: "أخ (ذكر)", namePh: "اسم الشخصية (مثل: أمينة / يوسف)",
      pickHijab: "أنماط الحجاب", pickHead: "الطاقية وغطاء الرأس", pickOutfit: "أزياء مسلمة من العالم", pickSkin: "لون البشرة", pickGlasses: "النظارات", pickBeard: "اللحية", pickAccent: "زينة الحجاب",
      startLife: "ابدأ حياتي المسلمة!", saveLook: "ارتداء هذا الطقم", owned: "مملوك", equipped: "مرتدى", buyEquip: "شراء وارتداء",
      actWudu: "الوضوء", actPray: "الصلاة", actQuran: "قرآن وذكر", actSleep: "نوم مريح",
      wuduReady: "تم الوضوء! بركة +٥٠٪ للصلاة", wuduNeed: "توضأ أولاً لمضاعفة البركة!",
      prayDone: "تقبل الله صلاتك!", prayAllDone: "أتممت الصلوات الخمس اليوم! ما شاء الله!",
      noPrayerNow: "أداء صلاة نافلة بطمأنينة",
      cookTitle: "المطبخ الحلال", cookLv: "مستوى الطبخ", cookBtn: "اطبخ", lockedLv: "يفتح عند مستوى {n}",
      fastingWarn: "نحن صائمون نهاراً! الإفطار عند المغرب",
      suhoorOk: "سحور مبارك قبل الفجر!", iftarOk: "إفطار المغرب! الحمد لله على نعمه!",
      workTitle: "المهن الحلال", workShift: "بدء العمل", switchJob: "اختر مهنة", rank: "الرتبة", pay: "الأجر", promoted: "تهانينا بالترقية: {r}!",
      decorTitle: "تأثيث المنزل والانتقال", housesSec: "ترقية المنزل (سعر ثابت)", furnitureSec: "الأثاث والديكور (١٦ قطعة)",
      moveIn: "انتقال", currentHome: "منزلك الحالي", placeItem: "شراء ووضع", placed: "موضوع",
      familyTitle: "رمضان والعائلة والزواج", ramadanSec: "موسم رمضان والعيد", startRamadan: "🌙 ابدأ موسم رمضان",
      ramadanActive: "🌙 رمضان اليوم {d}", taraweehBtn: "صلاة التراويح", sadaqahBtn: "تصدّق (25🪙)",
      eidBtn: "🎉 احتفل بعيد الفطر!", eidDone: "عيد مبارك! فرحة مع العائلة!",
      communitySec: "الجيران والزواج والعائلة", jumuahBtn: "صلاة الجمعة", salamBtn: "إلقاء السلام",
      nikahBtn: "💍 إقامة عقد النكاح", nikahNeed: "يتطلب الشقة العائلية ورابطة عائلة ٦٠+",
      nikahDone: "الحمد لله! تم الزواج من {s}!",
      spouseLabel: "شريك الحياة", chatSpouse: "شاي وحديث عائلي", prayTogether: "صلاة جماعة",
      babyBtn: "👶 استقبال مولود (يتطلب سريراً)", babyNeed: "ضع 'سرير طفل خشبي' من قائمة المنزل أولاً",
      babyDone: "ما شاء الله! رُزقتم بمولود جميل!", rockBaby: "هز سرير الطفل", storyBaby: "قصة إسلامية قبل النوم",
      quizTitle: "مسابقة الإسلام للذهب", quizSub: "إجابة صحيحة تمنحك +35🪙 و+10 بركة!",
      appQuizSync: "استلام مكافأة مسابقة التطبيق (+{g}🪙)", appQuizClaimed: "تم استلام جميع مكافآت التطبيق",
      quizCorrect: "إجابة صحيحة! ما شاء الله! +35🪙", quizWrong: "واصل التعلم! الإجابة: {a}", nextQ: "السؤال التالي",
      restCoach: "استرح قليلاً · اعتنِ بـ {n}!",
      notEnoughGold: "الذهب غير كافٍ! اعمل أو أجب عن مسابقة",
      stations: { kitchen: "المطبخ · الوضوء", prayer: "ركن الصلاة", bed: "السرير", desk: "مكتب العمل", crib: "سرير الطفل" },
      months: ["محرم", "صفر", "ربيع الأول", "رمضان"],
      defaultNameF: "أمينة", defaultNameM: "يوسف", spouseF: "يوسف", spouseM: "أمينة"
    }
  };

  window.SIMS_DATA = {
    LANGS: LANGS,
    RTL: RTL,
    HIJABS: HIJABS,
    FEMALE_OUTFITS: FEMALE_OUTFITS,
    MALE_HEADS: MALE_HEADS,
    MALE_OUTFITS: MALE_OUTFITS,
    RECIPES: RECIPES,
    CAREERS: CAREERS,
    HOUSES: HOUSES,
    DECOR: DECOR,
    PRAYERS: PRAYERS,
    DHIKR: DHIKR,
    QUIZ: QUIZ,
    UI: UI,
    SKINS: SKINS,
    GLASSES: GLASSES,
    BEARDS: BEARDS,
    ACCENTS: ACCENTS,
    SPOUSE_LOOK: SPOUSE_LOOK
  };
})();

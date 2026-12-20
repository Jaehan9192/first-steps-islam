/* ==========================================================================
   v3 EXTRA FEATURES CONTENT (glossary, FAQ, first-prayer guide) — KO + EN
   - 새로 쓴 종교 설명은 모두 review: true (화면에서 "감수 중 · under review" 표시).
   - 출처는 기존 레슨에서 이미 확인한 quran.com / sunnah.com 링크만 재사용.
   - 아랍어는 넣지 않음 (기존 레슨의 quran.com 원문만 사용).
   ---- SCHOLAR REVIEW (신규) ----
   glossary 전체 / FAQ 전체 / 첫 예배 가이드의 동작 설명과 순서 / 기도 시간 계산 방식 안내
   ========================================================================== */
(function () {
  var Q = "https://quran.com/", S = "https://sunnah.com/";
  var G = [
    { term: { ko: "알라", en: "Allah" }, cat: "belief", review: true,
      def: { ko: "이슬람에서 믿는 한 분이신 하나님을 부르는 이름이에요.", en: "The name used in Islam for the One God." },
      src: { label: "Qur'an 112:1", url: Q + "112" } },
    { term: { ko: "이슬람", en: "Islam" }, cat: "belief", review: true,
      def: { ko: "알라께 순종하고 따르는 삶을 뜻해요. 다섯 기둥 위에 세워졌다고 해요.", en: "A way of life of submitting to and following Allah. It is described as built on five pillars." },
      src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" } },
    { term: { ko: "무슬림", en: "Muslim" }, cat: "belief", review: true,
      def: { ko: "이슬람을 믿고 따르는 사람을 말해요.", en: "A person who believes in and follows Islam." } },
    { term: { ko: "샤하다", en: "Shahadah" }, cat: "belief", review: true,
      def: { ko: "알라 외에 예배받을 분이 없고, 무함마드는 알라의 사도라고 증언하는 신앙 고백이에요. 다섯 기둥의 첫째예요.", en: "The declaration of faith: testifying that none has the right to be worshipped but Allah and that Muhammad is Allah's Messenger. It is the first of the five pillars." },
      src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" } },
    { term: { ko: "이만", en: "Iman (faith)" }, cat: "belief", review: true,
      def: { ko: "믿음을 뜻해요. 알라, 천사들, 책들, 사도들, 심판의 날, 정하신 뜻을 믿는 것으로 설명돼요.", en: "Faith. It is described as believing in Allah, His angels, His Books, His Messengers, the Day of Judgment and the Divine Decree." },
      src: { label: "Sahih Muslim 8", url: S + "muslim:8" } },
    { term: { ko: "이흐산", en: "Ihsan" }, cat: "belief", review: true,
      def: { ko: "알라를 보는 것처럼 예배하는 마음이에요. 우리가 그분을 보지 못해도 그분은 우리를 보고 계세요.", en: "Worshipping Allah as if you see Him, for even though you do not see Him, He sees you." },
      src: { label: "Sahih Muslim 8", url: S + "muslim:8" } },
    { term: { ko: "살라", en: "Salah" }, cat: "worship", review: true,
      def: { ko: "정해진 시간에 드리는 예배예요. 쿠란은 믿는 이들에게 정해진 시간의 의무라고 말해요.", en: "The prayer offered at appointed times. The Qur'an describes it as a duty on believers at appointed times." },
      src: { label: "Qur'an 4:103", url: Q + "4/103" } },
    { term: { ko: "우두", en: "Wudu" }, cat: "worship", review: true,
      def: { ko: "예배 전에 하는 씻는 예식이에요. 쿠란 5:6은 얼굴, 팔꿈치까지 팔, 머리, 발목까지 발을 말해요.", en: "The washing done before prayer. Qur'an 5:6 mentions the face, the arms to the elbows, the head and the feet to the ankles." },
      src: { label: "Qur'an 5:6", url: Q + "5/6" } },
    { term: { ko: "키블라", en: "Qiblah" }, cat: "worship", review: true,
      def: { ko: "예배할 때 향하는 방향이에요.", en: "The direction faced during prayer." } },
    { term: { ko: "라카트", en: "Rak'ah" }, cat: "worship", review: true,
      def: { ko: "예배의 한 단위예요. 서기, 허리 굽히기, 엎드리기 등이 들어가요. 예배마다 횟수는 배움이 필요해요.", en: "One unit of the prayer, including standing, bowing and prostrating. The number for each prayer is something to learn with a teacher." } },
    { term: { ko: "루쿠", en: "Ruku" }, cat: "worship", review: true,
      def: { ko: "예배 중에 허리를 굽히는 동작이에요.", en: "The bowing movement during prayer." } },
    { term: { ko: "수주드", en: "Sujud" }, cat: "worship", review: true,
      def: { ko: "예배 중에 이마를 바닥에 대고 엎드리는 동작이에요.", en: "The prostration during prayer, with the forehead on the ground." } },
    { term: { ko: "자카트", en: "Zakat" }, cat: "worship", review: true,
      def: { ko: "의무 구제(나눔)예요. 다섯 기둥 중 하나예요.", en: "Obligatory charity. One of the five pillars." },
      src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" } },
    { term: { ko: "하지", en: "Hajj" }, cat: "worship", review: true,
      def: { ko: "마카로 가는 순례예요. 다섯 기둥 중 하나예요.", en: "The pilgrimage to Mecca. One of the five pillars." },
      src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" } },
    { term: { ko: "라마단", en: "Ramadan" }, cat: "worship", review: true,
      def: { ko: "단식하는 달이에요. 쿠란은 라마단이 쿠란이 내려진 달이라고 말해요.", en: "The month of fasting. The Qur'an says Ramadan is the month in which the Qur'an was revealed." },
      src: { label: "Qur'an 2:185", url: Q + "2/185" } },
    { term: { ko: "두아", en: "Du'a" }, cat: "worship", review: true,
      def: { ko: "알라께 드리는 간구, 즉 기도의 말이에요.", en: "A supplication, calling upon Allah." },
      src: { label: "Qur'an 40:60", url: Q + "40/60" } },
    { term: { ko: "수라", en: "Surah" }, cat: "quran", review: true,
      def: { ko: "쿠란의 '장'이에요. 쿠란은 114개의 수라로 되어 있어요.", en: "A chapter of the Qur'an. The Qur'an has 114 surahs." },
      src: { label: "quran.com/114", url: Q + "114" } },
    { term: { ko: "아야", en: "Ayah" }, cat: "quran", review: true,
      def: { ko: "쿠란의 '절(구절)'이에요.", en: "A verse of the Qur'an." } },
    { term: { ko: "하디스", en: "Hadith" }, cat: "quran", review: true,
      def: { ko: "예언자 무함마드 ﷺ의 말씀이나 행동을 전한 기록이에요.", en: "A report of the sayings or actions of the Prophet Muhammad ﷺ." } },
    { term: { ko: "니야", en: "Niyyah (intention)" }, cat: "life", review: true,
      def: { ko: "마음속에 품은 뜻이에요. 행위의 보상은 의도에 달려 있다고 해요.", en: "The intention in your heart. The reward of deeds depends upon the intentions." },
      src: { label: "Sahih al-Bukhari 1", url: S + "bukhari:1" } },
    { term: { ko: "할랄 · 하람", en: "Halal · Haram" }, cat: "life", review: true,
      def: { ko: "할랄은 허용된 것, 하람은 금지된 것을 뜻해요.", en: "Halal means permitted; haram means forbidden." } },
    { term: { ko: "마스지드", en: "Masjid (mosque)" }, cat: "life", review: true,
      def: { ko: "무슬림이 예배하는 곳, 모스크예요.", en: "A mosque, the place where Muslims pray." } },
    { term: { ko: "움마", en: "Ummah" }, cat: "life", review: true,
      def: { ko: "전 세계 무슬림 공동체를 가리키는 말이에요.", en: "The worldwide community of Muslims." } },
    { term: { ko: "앗살라무 알라이쿰", en: "Assalamu alaikum" }, cat: "life", review: true,
      def: { ko: "무슬림들이 주고받는 인사말로, '당신에게 평화가 있기를'이라는 뜻이에요.", en: "The greeting Muslims exchange, meaning \"peace be upon you\"." } }
  ];

  var F = [
    { q: { ko: "이슬람을 처음 배우는데 뭐부터 하면 되나요?", en: "I'm new to Islam. Where do I start?" }, review: true,
      a: { ko: "다섯 기둥과 믿음의 기초부터 천천히 알아 가면 돼요. 이 앱의 1일차 레슨이 바로 그 시작이에요. 하루에 한 걸음씩이면 충분해요.", en: "Start slowly with the five pillars and the basics of faith. Day 1 of this app begins right there. One small step a day is enough." },
      src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" }, go: { act: "lesson", v: 1 } },
    { q: { ko: "예배 전에 왜 씻나요?", en: "Why wash before prayer?" }, review: true,
      a: { ko: "우두는 예배를 위한 준비예요. 하디스는 우두가 필요한 상태가 되면 우두를 하기 전에는 예배가 받아들여지지 않는다고 전해요.", en: "Wudu prepares you for prayer. A hadith says that the prayer of someone who needs wudu is not accepted until they perform it." },
      src: { label: "Sahih al-Bukhari 135", url: S + "bukhari:135" }, go: { act: "lesson", v: 3 } },
    { q: { ko: "아직 아랍어를 못 읽어요. 그래도 괜찮을까요?", en: "I can't read Arabic yet. Is that okay?" }, review: true,
      a: { ko: "괜찮아요. 처음부터 잘하는 사람은 없어요. 뜻을 먼저 이해하고, 짧은 구절을 천천히 듣고 따라 하는 것부터 시작해요. 쿠란은 또박또박 읽으라고 말해요.", en: "Yes. Nobody starts out perfect. Begin by understanding the meaning, then listen to and repeat short verses slowly. The Qur'an tells us to recite in a measured way." },
      src: { label: "Qur'an 73:4", url: Q + "73/4" } },
    { q: { ko: "기도를 놓치거나 중간에 쉬면 어떻게 하나요?", en: "What if I miss a prayer or take a break?" }, review: true,
      a: { ko: "스스로를 너무 몰아붙이지 마세요. 다시 시작하면 돼요. 이 앱도 며칠 쉬었다 오면 마지막으로 끝낸 레슨 다음부터 이어져요.", en: "Don't be too hard on yourself — simply begin again. In this app, if you come back after a break you continue right after your last finished lesson." } },
    { q: { ko: "궁금한 게 생기면 누구에게 물어보나요?", en: "Who can I ask when I have questions?" }, review: true,
      a: { ko: "가까운 마스지드나 믿을 만한 선생님께 직접 물어보는 게 가장 좋아요. 앱은 학습을 돕는 자료이고, 종교 판결(파트와)을 대신하지 않아요.", en: "The best place is a local mosque or a trusted teacher. This app is a learning aid and does not replace a religious ruling (fatwa)." } },
    { q: { ko: "예배는 어느 방향을 보고 드리나요?", en: "Which direction do I face for prayer?" }, review: true,
      a: { ko: "예배할 때 향하는 방향을 키블라라고 해요. '기도 시간' 화면의 키블라 화살표로 대략의 방향을 볼 수 있어요.", en: "The direction faced in prayer is called the qiblah. The qiblah arrow on the Prayer times screen shows an approximate direction." },
      go: { act: "nav", v: "times" } }
  ];

  /* First prayer guided mode. Movement order follows the commonly taught sequence; details differ by school. */
  var GUIDE = [
    { k: "intro", img: "art/feat-guide.webp", review: true,
      t: { ko: "첫 예배, 함께 해 봐요", en: "Your first prayer, step by step" },
      p: { ko: "천천히 한 단계씩 따라가요. 그림 속 인물은 뒷모습이라 얼굴이 보이지 않아요.", en: "Go slowly, one step at a time. The figure is shown from behind, so no face is visible." } },
    { k: "wudu", img: "art/hero-3.webp", review: true,
      t: { ko: "1. 우두로 준비해요", en: "1. Prepare with wudu" },
      p: { ko: "예배 전에는 우두를 해요. 얼굴, 팔꿈치까지 팔, 머리 쓰다듬기, 발목까지 발 순서로 씻어요.", en: "Before prayer, make wudu: wash the face, the arms to the elbows, wipe the head, and wash the feet to the ankles." },
      src: { label: "Qur'an 5:6", url: Q + "5/6" } },
    { k: "ready", img: "art/hero-4.webp", review: true,
      t: { ko: "2. 조용한 곳과 깨끗한 옷", en: "2. A quiet place and clean clothes" },
      p: { ko: "조용한 곳에 기도 매트나 깨끗한 자리를 마련하고, 키블라 방향을 확인해요.", en: "Find a quiet spot with a prayer mat or clean place, and check the qiblah direction." } },
    { k: "stand", img: "art/pose-stand.webp", review: true,
      t: { ko: "3. 서서 시작해요", en: "3. Begin standing" },
      p: { ko: "키블라를 향해 서서 마음속으로 예배하겠다는 의도(니야)를 해요. 모든 행위는 의도에서 시작해요.", en: "Stand facing the qiblah and make the intention (niyyah) to pray. Every deed begins with intention." },
      src: { label: "Sahih al-Bukhari 1", url: S + "bukhari:1" } },
    { k: "recite", img: "art/hero-5.webp", review: true,
      t: { ko: "4. 서서 쿠란을 읽어요", en: "4. Recite while standing" },
      p: { ko: "선 채로 수라 알-파티하를 읽어요. 아직 외우지 못했다면 뜻을 떠올리며 천천히 읽어도 괜찮아요.", en: "While standing, recite Surah Al-Fatihah. If you have not memorised it yet, it is fine to read slowly while thinking of its meaning." },
      src: { label: "quran.com/1", url: Q + "1" }, verse: "1:1" },
    { k: "ruku", img: "art/pose-ruku.webp", review: true,
      t: { ko: "5. 루쿠: 허리를 굽혀요", en: "5. Ruku: bow" },
      p: { ko: "허리를 굽혀 등을 평평하게 하고 두 손을 무릎에 얹어요.", en: "Bow at the waist with a straight back and rest your hands on your knees." } },
    { k: "up", img: "art/pose-stand.webp", review: true,
      t: { ko: "6. 다시 일어서요", en: "6. Stand up again" },
      p: { ko: "루쿠에서 천천히 몸을 일으켜 다시 똑바로 서요.", en: "Rise slowly from the bow and stand upright again." } },
    { k: "sujud", img: "art/pose-sujud.webp", review: true,
      t: { ko: "7. 수주드: 엎드려요", en: "7. Sujud: prostrate" },
      p: { ko: "이마와 코, 두 손, 무릎, 발끝이 바닥에 닿도록 엎드려요.", en: "Prostrate so that the forehead and nose, both hands, knees and toes touch the ground." } },
    { k: "sit", img: "art/pose-sit.webp", review: true,
      t: { ko: "8. 앉아서 쉬어요", en: "8. Sit briefly" },
      p: { ko: "수주드에서 일어나 잠시 앉았다가, 한 번 더 수주드해요.", en: "Rise from sujud, sit briefly, then prostrate once more." } },
    { k: "end", img: "art/pose-sit.webp", review: true,
      t: { ko: "9. 앉아서 마무리해요", en: "9. Finish seated" },
      p: { ko: "마지막에는 앉은 자세로 예배를 마무리해요. 이것으로 한 단위(라카트)의 큰 흐름을 봤어요.", en: "At the end, finish the prayer seated. You have now seen the main flow of one unit (rak'ah)." } },
    { k: "done", img: "art/hero-7.webp", review: true,
      t: { ko: "잘했어요!", en: "Well done!" },
      p: { ko: "처음엔 서툴러도 괜찮아요. 동작별 낭송 문구와 세부 방법은 선생님이나 마스지드에서 직접 배워 보세요. 살라 레슨도 다시 볼 수 있어요.", en: "It's okay to be unsure at first. Learn the recitations and details from a teacher or mosque. You can also revisit the salah lesson." } }
  ];

  /* v7 audit additions: 8 beginner FAQs with book page credits */
  [{"q":{"ko":"구슬(온몸 씻기)은 언제 해야 하나요?","en":"When do I need ghusl?","bn":"গোসল (ফরজ গোসল) কখন করতে হয়?","id":"Kapan saya wajib mandi besar (ghusl)?","ur":"غسل (فرض غسل) کب ضروری ہوتا ہے؟","ar":"متى يجب الغُسل؟"},"a":{"ko":"큰 부정 상태가 되었을 때 해요. 부부관계 후, 정액이 나왔을 때, 여성은 생리나 출산 후 출혈이 끝났을 때예요. 방법은 19일차 레슨에서 볼 수 있어요.","en":"When you are in a state of major impurity: after marital relations, after seminal discharge, and for women when menstruation or post-natal bleeding ends. See lesson 19 for how.","bn":"বড় নাপাকি হলে গোসল করতে হয়—স্বামী-স্ত্রীর সম্পর্কের পর, বীর্যপাত হলে এবং নারীদের ঋতুস্রাব বা প্রসবোত্তর রক্তপাত শেষ হলে। নিয়ম ১৯তম দিনের পাঠে দেখুন।","id":"Saat berada dalam keadaan hadas besar: setelah hubungan suami-istri, keluar mani, dan bagi wanita setelah haid atau nifas selesai. Lihat caranya di pelajaran hari ke-19.","ur":"جب جنابت یا بڑی ناپاکی لاحق ہو: میاں بیوی کے تعلق کے بعد، انزال کے بعد، اور خواتین کے لیے حیض یا نفاس ختم ہونے کے بعد۔ طریقہ 19ویں دن کے سبق میں دیکھیں۔","ar":"يجب الغسل عند الحدث الأكبر: بعد الجماع أو خروج المني، وللمرأة بعد انقطاع الحيض أو النفاس. راجع درس اليوم 19 للطريقة."},"book":"p.98–99","review":true},{"q":{"ko":"물이 없으면 어떻게 씻나요?","en":"What if there is no water?","bn":"পানি না থাকলে কীভাবে পবিত্র হবো?","id":"Bagaimana jika tidak ada air untuk bersuci?","ur":"پانی نہ ہو تو پاکی کیسے حاصل کریں؟","ar":"ماذا أفعل إن لم أجد ماءً للوضوء؟"},"a":{"ko":"물이 없거나 아파서 물을 쓸 수 없을 때는 깨끗한 흙으로 하는 타얌뭄으로 대신해요. 물을 쓸 수 있게 되면 타얌뭄은 효력을 잃어요. 20일차 레슨을 보세요.","en":"If there is no water, or illness prevents using it, tayammum with clean earth replaces it. It ends once water can be used. See lesson 20.","bn":"পানি না থাকলে বা অসুস্থতার কারণে পানি ব্যবহার করা না গেলে পবিত্র মাটি দিয়ে তায়াম্মুম করা যায়। পানি ব্যবহারের সামর্থ্য ফিরে এলে তায়াম্মুম শেষ হয়। ২০তম দিনের পাঠ দেখুন।","id":"Jika tidak ada air atau sakit sehingga tidak bisa memakai air, tayamum dengan tanah suci menggantikannya. Tayamum berakhir saat air bisa digunakan. Lihat pelajaran hari ke-20.","ur":"پانی نہ ہو یا بیماری کی وجہ سے پانی استعمال نہ کر سکیں تو پاک مٹی سے تیمم کر سکتے ہیں۔ پانی میسر آنے پر تیمم ختم ہو جاتا ہے۔ 20ویں دن کا سبق دیکھیں۔","ar":"إن لم يتوفر الماء أو منع المرض من استعماله، يُستعاض عنه بالتيمم بالصعيد الطاهر، وينتهي التيمم عند القدرة على استعمال الماء. راجع درس اليوم 20."},"book":"p.99","review":true},{"q":{"ko":"라마단 단식은 언제 시작하고 언제 끝내나요?","en":"When does the Ramadan fast begin and end?","bn":"রমজানের রোজা কখন শুরু ও শেষ হয়?","id":"Kapan puasa Ramadan dimulai dan berakhir?","ur":"رمضان کا روزہ کب شروع اور کب ختم ہوتا ہے؟","ar":"متى يبدأ صيام رمضان ومتى ينتهي؟"},"a":{"ko":"새벽(파즈르)부터 해 질 녘(마그립)까지 먹고 마시는 것과 부부관계 등 단식을 깨는 것을 멀리해요. 잊고 먹거나 마셨다면 단식은 계속 유효해요. 자세한 내용은 35~36일차 레슨에 있어요.","en":"From dawn (Fajr) until sunset (Maghrib) you keep away from eating, drinking, marital relations and other things that break the fast. If you eat or drink by mistake, your fast is still valid. See lessons 35–36.","bn":"ফজর (ভোর) থেকে মাগরিব (সূর্যাস্ত) পর্যন্ত পানাহার, দাম্পত্য সম্পর্কসহ রোজা ভঙ্গকারী কাজ থেকে বিরত থাকতে হয়। ভুলে খেয়ে ফেললে রোজা নষ্ট হয় না। বিস্তারিত ৩৫–৩৬তম দিনের পাঠে।","id":"Dari fajar (Subuh) hingga matahari terbenam (Magrib), menahan diri dari makan, minum, hubungan suami-istri, dan pembatal puasa lainnya. Jika makan karena lupa, puasa tetap sah. Lihat pelajaran 35–36.","ur":"فجر (طلوعِ فجر) سے مغرب (غروبِ آفتاب) تک کھانے پینے، ازدواجی تعلق اور روزہ توڑنے والی چیزوں سے رکے رہنا ہوتا ہے۔ بھول کر کھا پی لیں تو روزہ قائم رہتا ہے۔ تفصیل سبق 35–36 میں دیکھیں۔","ar":"من طلوع الفجر حتى غروب الشمس، يُمسك الصائم عن الطعام والشراب والجماع وسائر المفطرات. ومن أكل أو شرب ناسيًا فصيامه صحيح. راجع درسي 35–36."},"book":"p.140–145","review":true},{"q":{"ko":"한국에서 할랄 음식은 어떻게 고르나요?","en":"How do I choose halal food in Korea?","bn":"কোরিয়ায় হালাল খাবার কীভাবে বাছাই করবো?","id":"Bagaimana cara memilih makanan halal di Korea?","ur":"کوریا میں حلال کھانا کیسے منتخب کریں؟","ar":"كيف أختار الطعام الحلال في كوريا؟"},"a":{"ko":"술과 돼지, 그 부산물은 피해요. 고기는 할랄 인증을 확인하는 것이 가장 안전해요. 판단이 어려운 제품은 이맘이나 믿을 만한 선생님께 물어보세요. 43일차 레슨도 참고하세요.","en":"Avoid alcohol, pork and its by-products. For meat, checking halal certification is the safest. For products that are hard to judge, ask an imam or a trusted teacher. See also lesson 43.","bn":"মদ, শূকর ও এর উপজাত এড়িয়ে চলুন। মাংসের ক্ষেত্রে হালাল সার্টিফিকেশন দেখা সবচেয়ে নিরাপদ। কোনো পণ্য নিয়ে সন্দেহ হলে ইমাম বা বিশ্বস্ত শিক্ষকের কাছে জিজ্ঞেস করুন। ৪৩তম দিনের পাঠও দেখুন।","id":"Hindari alkohol, babi, dan turunannya. Untuk daging, memeriksa sertifikasi halal paling aman. Untuk produk yang meragukan, tanyakan kepada imam atau guru tepercaya. Lihat juga pelajaran hari ke-43.","ur":"شراب، خنزیر اور اس کے اجزاء سے بچیں۔ گوشت کے لیے حلال سرٹیفکیشن دیکھنا سب سے محفوظ ہے۔ شک والے مصنوعات کے بارے میں امام یا مستند عالم سے پوچھ لیں۔ سبق 43 بھی دیکھیں۔","ar":"تجنّب الكحول والخنزير ومشتقاته، وبالنسبة للحوم فإن التحقق من شهادة الحلال هو الأكثر أمانًا. وإذا أشكل عليك منتج فاسأل إمامًا أو معلمًا موثوقًا. راجع درس 43."},"book":"p.183–190","review":true},{"q":{"ko":"살라 중에 실수하면 어떻게 하나요?","en":"What if I make a mistake during salah?","bn":"নামাজের মধ্যে ভুল হলে কী করবো?","id":"Bagaimana jika saya melakukan kesalahan saat salat?","ur":"نماز کے دوران بھول چوک ہو جائے تو کیا کریں؟","ar":"ماذا أفعل إذا أخطأتُ أثناء الصلاة؟"},"a":{"ko":"잊거나 실수해서 생긴 부족함은 두 번의 엎드림(수주드 사흐우)으로 채워요. 언제 하는지는 28일차 레슨에 정리돼 있어요. 처음에는 서툴러도 괜찮아요.","en":"A shortfall caused by forgetting or a mistake is made up with two prostrations (sujud as-sahw). Lesson 28 explains when. It is fine to be unsure at first.","bn":"ভুল বা বিস্মৃতির ঘাটতি দুটি সিজদা (সিজদা সাহু) দিয়ে পূরণ করা হয়। কখন কীভাবে করবেন তা ২৮তম দিনের পাঠে আছে। শুরুতে একটু ভুল হলে ঘাবড়াবেন না।","id":"Kekurangan karena lupa atau keliru ditutupi dengan dua sujud (sujud sahwi). Kapan melakukannya dirangkum di pelajaran hari ke-28. Tidak apa-apa jika di awal masih canggung.","ur":"بھول یا غلطی کی کمی دو سجدوں (سجدہ سہو) سے پوری کی جاتی ہے۔ کب کرنا ہے اس کی تفصیل 28ویں دن کے سبق میں ہے۔ شروع میں بے تکلفی سے سیکھیں، گھبرائیں نہیں۔","ar":"يُجبر النقص الناتج عن السهو بسجدتين (سجود السهو)، وقد لُخّصت أحكامه في درس اليوم 28. ولا بأس إن كنت لا تزال تتدرّب في البداية."},"book":"p.122–124","review":true},{"q":{"ko":"가족이 제 입교를 반대하면 어떻게 하나요?","en":"What if my family opposes my becoming Muslim?","bn":"পরিবার আমার ইসলাম গ্রহণের বিরোধিতা করলে কী করবো?","id":"Bagaimana jika keluarga menentang saya masuk Islam?","ur":"اگر گھر والے میرے قبولِ اسلام کی مخالفت کریں تو کیا کروں؟","ar":"ماذا أفعل إذا عارضت عائلتي إسلامي؟"},"a":{"ko":"가족도 시간이 필요해요. 관계를 끊기보다 더 좋은 모습으로 대하고, 말보다 달라진 모습으로 안심시켜 주세요. 한국의 제사·명절·음식 문제는 이맘이나 경험이 있는 무슬림과 함께 이야기해 보세요. 51일차 레슨을 보세요.","en":"Family may need time. Rather than cutting ties, treat them even better and let your changed behaviour reassure them. For Korean issues like ancestral rites, holidays and food, talk with an imam or an experienced Muslim. See lesson 51.","bn":"ইসলামে বিরোধিতা থাকলেও বাবা-মায়ের সাথে সদাচরণ ও সম্মান বজায় রাখার শিক্ষা দেওয়া হয়। ধৈর্য ও শান্ত আচরণে নিজের বিশ্বাস দেখান এবং প্রয়োজনে ইমাম বা অভিজ্ঞ মুসলিমদের সাহায্য নিন। ৫১তম দিনের পাঠ দেখুন।","id":"Islam mengajarkan untuk tetap menghormati dan berbuat baik kepada orang tua meski berbeda keyakinan. Tunjukkan iman lewat kesabaran dan sikap lembut, serta minta nasihat imam atau Muslim berpengalaman. Lihat pelajaran 51.","ur":"اسلام سکھاتا ہے کہ اختلاف کے باوجود والدین کے ساتھ حسنِ سلوک اور احترام قائم رکھا جائے۔ صبر اور نرمی سے اپنا عمل دکھائیں اور ضرورت ہو تو امام یا تجربہ کار مسلمانوں سے مشورہ لیں۔ سبق 51 دیکھیں۔","ar":"يأمر الإسلام ببرّ الوالدين والإحسان إليهما حتى مع الاختلاف. أظهر إيمانك بالصبر والرفق، واستعن بإمام أو مسلمين ذوي خبرة عند الحاجة. راجع درس 51."},"book":"p.242–244","review":true},{"q":{"ko":"자카는 누가, 얼마나 내나요?","en":"Who pays zakat, and how much?","bn":"জাকাত কারা এবং কতটুকু দেন?","id":"Siapa yang wajib zakat dan berapa jumlahnya?","ur":"زکوٰۃ کس پر اور کتنی فرض ہے؟","ar":"على من تجب الزكاة وكم مقدارها؟"},"a":{"ko":"일정 기준(니삽) 이상의 재산을 1년 동안 가진 사람이 내요. 현금과 저축은 보통 2.5%예요. 실제로 낼 때는 마스지드나 선생님께 확인하세요. 39일차 레슨을 보세요.","en":"A person who has held wealth above a set threshold (nisab) for a year pays it. For cash and savings it is usually 2.5%. Check with a mosque or teacher before paying. See lesson 39.","bn":"যাদের কাছে নিসাব (স্বর্ণ ৮৫ গ্রাম বা রৌপ্য ৫৯৫ গ্রাম সমমূল্য) পরিমাণ সম্পদ এক চন্দ্রবছর জমা থাকে, তারা তার ২.৫% দান করেন। নির্দিষ্ট হিসাবের জন্য মসজিদ বা আলেমের পরামর্শ নিন। ৩৯তম দিনের পাঠ দেখুন।","id":"Bagi yang memiliki harta mencapai nisab (setara 85g emas atau 595g perak) selama satu tahun hijriah, wajib mengeluarkan 2,5%. Untuk perhitungan rinci, tanyakan ke masjid atau ustaz. Lihat pelajaran 39.","ur":"جن کے پاس نصاب (85 گرام سونا یا 595 گرام چاندی کے برابر) مال ایک قمری سال تک رہے، ان پر 2.5% زکوٰۃ فرض ہے۔ درست حساب کے لیے مسجد یا عالم سے رجوع کریں۔ سبق 39 دیکھیں۔","ar":"تجب على من ملك نصابًا (ما يعادل 85غ ذهبًا أو 595غ فضة) وحال عليه حول قمري كامل بنسبة 2.5%. وللحساب الدقيق راجع المسجد أو أهل العلم. راجع درس 39."},"book":"p.152–155","review":true},{"q":{"ko":"금요일 합동 살라(주마)는 무엇인가요?","en":"What is the Friday prayer (Jumu'ah)?","bn":"শুক্রবারের জুমার নামাজ কী?","id":"Apa itu salat Jumat (Jumuah)?","ur":"جمعہ کی نماز کیا ہے؟","ar":"ما هي صلاة الجمعة؟"},"a":{"ko":"금요일 점심 무렵에 함께 드리는 합동 살라예요. 가는 방법과 예절은 33일차 레슨에서 볼 수 있어요.","en":"It is the congregational prayer held around midday on Friday. Lesson 33 covers how to attend and its etiquette.","bn":"প্রতি শুক্রবার দুপুরে মসজিদে একসাথে আদায় করা জামাতের নামাজ। খুতবা (বক্তব্য) শোনার পর ২ রাকাত নামাজ পড়া হয়। বিস্তারিত ৩২তম দিনের পাঠে দেখুন।","id":"Salat berjamaah setiap Jumat siang di masjid. Setelah mendengarkan khotbah, dilakukan salat 2 rakaat. Lihat rinciannya di pelajaran hari ke-32.","ur":"ہر جمعہ کو ظہر کے وقت مسجد میں باجماعت ادا کی جانے والی نماز ہے۔ خطبہ سننے کے بعد 2 رکعت نماز پڑھی جاتی ہے۔ تفصیل 32ویں دن کے سبق میں دیکھیں۔","ar":"صلاة جماعة تُؤدّى ظهر كل جمعة في المسجد، تتكوّن من خطبة ثم ركعتين. راجع تفاصيلها في درس اليوم 32."},"book":"p.133–136","review":true}].forEach(function (x) { F.push(x); });
  window.EXTRAS = { glossary: G, faq: F, guide: GUIDE };
})();

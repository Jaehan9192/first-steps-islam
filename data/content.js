/* ==========================================================================
   LESSON CONTENT — 7 days, KO + EN   (프로토타입 / prototype)
   출처: Qur'an → quran.com (The Clear Quran, Dr. Mustafa Khattab) ·
         Hadith → sunnah.com. 2026-12-14 에 직접 열어 확인한 구절만 인용.
   아랍어 본문: quran.com API(text_uthmani)에서 가져온 그대로. 그 외 아랍어는 넣지 않음.
   로마자 발음(tr)과 한국어 뜻풀이(ko)는 이 프로젝트에서 쓴 비공식 풀이 → 감수 대상.

   ---- SCHOLAR REVIEW 목록 (화면에는 "감수 중 / under review" 태그로 표시) ----
   Day 1  card "d1-shahada"  : 샤하다 문구와 한국어·영어 표기
   Day 2  card "d2-six"      : 까다르(정하신 뜻) 설명 범위, "책들"의 예시
   Day 3  card "d3-steps"    : 우두 순서·횟수·입/코 헹굼 의무 여부·우두를 깨는 것 (학파 차이)
   Day 4  card "d4-five"     : 다섯 기도의 이름·시간대 설명 (출처 확인 필요)
   Day 4  card "d4-moves"    : 살라 동작·라카트·손 위치 등 세부 (학파 차이), 하루 다섯 번 의무의 근거 하디스
   Day 4  quiz q2, q3        : 기도 이름 문항 (출처 확인 필요)
   Day 5  card "d5-verses1/2": 로마자 발음, 한국어 뜻풀이, 알-파티하의 예배 내 위치, 비스밀라 구절 수
   Day 6  card "d6-ikhlas"   : 로마자 발음, 한국어 뜻풀이 (알-이클라스의 보상 이야기는 일부러 뺌)
   Day 7  card "d7-next"     : 2주차 살라 동작별 낭송 문구 예고
   기타   : 한국어 쿠란 번역 선택·사용 허락 (현재는 비공식 한국어 뜻풀이 사용)
   ========================================================================== */
(function () {
  var Q = "https://quran.com/";
  var S = "https://sunnah.com/";
  var DAYS = [

  /* ---------------------------------------------------------------- DAY 1 */
  { id: 1, icon: "pillars",
    title: { ko: "이슬람이란? 다섯 기둥", en: "What is Islam? The five pillars" },
    goal:  { ko: "이슬람의 다섯 기둥을 말할 수 있고, 모든 행위는 의도에서 시작한다는 것을 알아요.",
             en: "Name the five pillars of Islam and understand that every deed begins with intention." },
    cards: [
      { ico: "star", h: { ko: "이슬람은 무엇일까요?", en: "What is Islam?" },
        p: { ko: ["이슬람은 한 분이신 하나님, 아랍어로 '알라'께 마음을 맡기고 따른다는 뜻으로 설명돼요.",
                  "하루아침에 다 알 필요는 없어요. 오늘은 가장 큰 뼈대인 '다섯 기둥'부터 가볍게 만나 봐요."],
             en: ["Islam is commonly explained as turning to the One God, Allah, in trust and obedience.",
                  "You do not have to learn everything at once. Today we meet the main frame: the five pillars."] } },
      { id: "d1-shahada", ico: "pillars", review: true, h: { ko: "다섯 기둥", en: "The five pillars" },
        p: { ko: ["사히흐 알-부카리 8번 하디스는 이슬람이 다섯 가지 위에 세워졌다고 알려 줘요. (전승마다 순서가 조금씩 다르게 나오기도 해요.)"],
             en: ["A hadith in Sahih al-Bukhari (no. 8) says Islam is built on five things. (Some narrations list them in a slightly different order.)"] },
        list: { ko: ["샤하다: 알라 외에 예배받을 분이 없고, 무함마드는 알라의 사도라고 증언하기",
                     "살라: 하루 다섯 번의 예배",
                     "자카트: 의무 구제(나눔)",
                     "하지: 마카 순례",
                     "라마단 단식"],
                en: ["Shahadah: testifying that none has the right to be worshipped but Allah, and Muhammad is Allah's Messenger",
                     "Salah: the five daily prayers",
                     "Zakat: obligatory charity",
                     "Hajj: the pilgrimage to Mecca",
                     "Fasting in the month of Ramadan"] },
        quote: { en: "Islam is based on (the following) five (principles): 1. To testify that none has the right to be worshipped but Allah and Muhammad is Allah's Messenger (ﷺ). 2. To offer the (compulsory congregational) prayers dutifully and perfectly. 3. To pay Zakat (i.e. obligatory charity). 4. To perform Hajj. (i.e. Pilgrimage to Mecca) 5. To observe fast during the month of Ramadan.",
                 ref: "Sahih al-Bukhari 8", url: S + "bukhari:8" },
        note: { ko: "샤하다를 말하는 정확한 문구와 한국어 표기는 감수를 받고 있어요.", en: "The exact wording of the shahadah and its Korean/English rendering are being reviewed." } },
      { ico: "heart", h: { ko: "행위는 의도로 시작해요", en: "Deeds begin with intention" },
        p: { ko: ["사히흐 알-부카리의 첫 번째 하디스예요. 같은 행동이라도 마음에 품은 뜻(니야)에 따라 보상이 달라진다고 해요.",
                  "그래서 무엇을 배우든 '알라를 위해 배운다'는 마음을 먼저 떠올리면 좋아요."],
             en: ["This is the very first hadith in Sahih al-Bukhari. The same action can carry a different reward depending on the intention (niyyah) behind it.",
                  "So whatever you learn, begin by remembering why you are learning it."] },
        quote: { en: "The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended.",
                 ref: "Sahih al-Bukhari 1", url: S + "bukhari:1" } }
    ],
    quiz: [
      { q: { ko: "이슬람은 몇 가지 기둥 위에 세워졌다고 하나요?", en: "How many pillars is Islam built on?" },
        o: { ko: ["3", "4", "5", "7"], en: ["3", "4", "5", "7"] }, a: 2,
        e: { ko: "사히흐 알-부카리 8번 하디스에서 이슬람은 다섯 가지 위에 세워졌다고 해요.", en: "Sahih al-Bukhari 8 says Islam is built on five." },
        src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" } },
      { q: { ko: "다섯 기둥에 들어가지 않는 것은?", en: "Which of these is NOT one of the five pillars?" },
        o: { ko: ["살라 (예배)", "자카트 (의무 구제)", "라마단 단식", "다른 사람 험담하지 않기"], en: ["Salah (prayer)", "Zakat (obligatory charity)", "Fasting in Ramadan", "Not speaking ill of others"] }, a: 3,
        e: { ko: "험담하지 않기는 좋은 품성이지만, 하디스의 다섯 기둥 목록에는 없어요.", en: "Avoiding backbiting is good character, but it is not in the hadith's list of five pillars." },
        src: { label: "Sahih al-Bukhari 8", url: S + "bukhari:8" } },
      { q: { ko: "사히흐 알-부카리의 첫 하디스에서, 행위의 보상은 무엇에 달려 있다고 했나요?", en: "In the first hadith of Sahih al-Bukhari, what does the reward of deeds depend on?" },
        o: { ko: ["보는 사람의 수", "의도", "걸린 시간", "쓴 돈"], en: ["How many people see it", "The intentions", "How long it takes", "How much money is spent"] }, a: 1,
        e: { ko: "'행위의 보상은 의도에 달려 있다'는 말씀이에요.", en: "\"The reward of deeds depends upon the intentions.\"" },
        src: { label: "Sahih al-Bukhari 1", url: S + "bukhari:1" } }
    ] },

  /* ---------------------------------------------------------------- DAY 2 */
  { id: 2, icon: "book",
    title: { ko: "믿음의 여섯 가지", en: "The six articles of faith" },
    goal:  { ko: "이슬람·이만·이흐산의 차이를 들어 보고, 믿음의 여섯 가지를 말할 수 있어요.",
             en: "Hear the difference between islam, iman and ihsan, and name the six articles of faith." },
    cards: [
      { ico: "chat", h: { ko: "유명한 '지브릴 하디스'", en: "The famous hadith of Jibril" },
        p: { ko: ["흰옷을 입은 낯선 사람이 예언자 ﷺ께 와서 이슬람, 이만(믿음), 이흐산에 대해 차례로 물어요. 사히흐 무슬림 8번에 실린 긴 하디스예요.",
                  "대답을 들으면 세 가지가 보여요. 이슬람은 '행동의 기둥', 이만은 '마음의 믿음', 이흐산은 '마음가짐의 깊이'예요."],
             en: ["A man in white clothes comes to the Prophet ﷺ and asks about islam, iman (faith) and ihsan, one by one. It is a long hadith in Sahih Muslim (no. 8).",
                  "Its answers show three layers: islam is the pillars you act on, iman is what you believe, and ihsan is the depth of your attitude."] },
        quote: { en: "Al-Islam implies that you testify that there is no god but Allah and that Muhammad is the messenger of Allah, and you establish prayer, pay Zakat, observe the fast of Ramadan, and perform pilgrimage to the (House) if you are solvent enough (to bear the expense of) the journey.",
                 ref: "Sahih Muslim 8", url: S + "muslim:8" } },
      { id: "d2-six", ico: "book", review: true, h: { ko: "믿음(이만)의 여섯 가지", en: "The six articles of iman" },
        p: { ko: ["같은 하디스에서 믿음은 아래 여섯 가지를 믿는 것이라고 설명해요."],
             en: ["In the same hadith, faith is described as believing in these six."] },
        list: { ko: ["알라", "천사들", "알라의 책들", "알라의 사도들", "심판의 날", "좋고 나쁜 일에 대한 알라의 정하신 뜻(까다르)"],
                en: ["Allah", "His angels", "His Books", "His Messengers", "The Day of Judgment", "The Divine Decree (qadar) about good and evil"] },
        quote: { en: "That you affirm your faith in Allah, in His angels, in His Books, in His Apostles, in the Day of Judgment, and you affirm your faith in the Divine Decree about good and evil.",
                 ref: "Sahih Muslim 8", url: S + "muslim:8" },
        note: { ko: "'정하신 뜻(까다르)'을 쉬운 말로 어디까지 설명할지, '책들'에 어떤 책을 예로 들지는 감수를 받고 있어요.", en: "How far to explain the Divine Decree in plain words, and which books to give as examples, are being reviewed." } },
      { ico: "eye", h: { ko: "이흐산: 알라께서 보신다는 마음", en: "Ihsan: knowing that Allah sees you" },
        p: { ko: ["같은 하디스에서 이흐산은 알라를 보고 있는 것처럼 예배하는 것이라고 해요. 우리가 그분을 보지 못해도 그분은 우리를 보고 계시기 때문이에요.",
                  "이 마음이 있으면 혼자 있을 때도 행동이 달라져요."],
             en: ["In the same hadith, ihsan is to worship Allah as if you see Him, for even though you do not see Him, He sees you.",
                  "With this awareness, you act differently even when you are alone."] },
        quote: { en: "That you worship Allah as if you are seeing Him, for though you don't see Him, He, verily, sees you.",
                 ref: "Sahih Muslim 8", url: S + "muslim:8" } }
    ],
    quiz: [
      { q: { ko: "지브릴 하디스에 따르면, 믿음(이만)은 몇 가지를 믿는 것인가요?", en: "According to the hadith of Jibril, iman is believing in how many things?" },
        o: { ko: ["3", "5", "6", "7"], en: ["3", "5", "6", "7"] }, a: 2,
        e: { ko: "알라, 천사들, 책들, 사도들, 심판의 날, 정하신 뜻. 모두 여섯 가지예요.", en: "Allah, angels, Books, Messengers, the Last Day, and the Decree: six in all." },
        src: { label: "Sahih Muslim 8", url: S + "muslim:8" } },
      { q: { ko: "믿음의 여섯 가지에 들어가지 않는 것은?", en: "Which of these is NOT one of the six articles of faith?" },
        o: { ko: ["천사들", "심판의 날", "정하신 뜻(까다르)", "좋은 꿈"], en: ["Angels", "The Day of Judgment", "The Divine Decree (qadar)", "Good dreams"] }, a: 3,
        e: { ko: "좋은 꿈은 목록에 없어요. 여섯 가지는 하디스에 나온 그대로예요.", en: "Good dreams are not on the list. The six are as stated in the hadith." },
        src: { label: "Sahih Muslim 8", url: S + "muslim:8" } },
      { q: { ko: "같은 하디스에서 이흐산은 무엇이라고 설명되나요?", en: "How is ihsan described in the same hadith?" },
        o: { ko: ["많이 기부하는 것", "알라를 보는 것처럼 예배하는 것", "쿠란을 매일 다 읽는 것", "여행을 많이 하는 것"], en: ["Giving a lot of money", "Worshipping Allah as if you see Him", "Reading the whole Quran every day", "Travelling a lot"] }, a: 1,
        e: { ko: "보지 못해도 그분이 나를 보고 계신다는 마음으로 예배하는 거예요.", en: "Even if you do not see Him, you know He sees you." },
        src: { label: "Sahih Muslim 8", url: S + "muslim:8" } }
    ] },

  /* ---------------------------------------------------------------- DAY 3 */
  { id: 3, icon: "drop",
    title: { ko: "깨끗함과 우두", en: "Cleanliness and wudu" },
    goal:  { ko: "깨끗함이 예배의 준비라는 것을 알고, 쿠란 5:6에 나온 우두의 네 부분을 말할 수 있어요.",
             en: "Know that cleanliness prepares us for prayer and name the four parts of wudu in Qur'an 5:6." },
    cards: [
      { ico: "drop", h: { ko: "깨끗함은 믿음의 절반", en: "Cleanliness is half of faith" },
        p: { ko: ["예언자 ﷺ께서 깨끗함을 믿음의 절반이라고 하셨어요. 몸과 마음을 맑게 하는 일이 신앙의 큰 부분이라는 뜻이에요."],
             en: ["The Prophet ﷺ called cleanliness half of faith: purifying body and heart is a big part of living your faith."] },
        quote: { en: "Cleanliness is half of faith and al-Hamdu Lillah (all praise and gratitude is for Allah alone) fills the scale…",
                 ref: "Sahih Muslim 223", url: S + "muslim:223" } },
      { ico: "shield", h: { ko: "예배 전에 우두를 해요", en: "Wudu comes before prayer" },
        p: { ko: ["우두(씻는 예식)는 예배 전에 몸을 깨끗이 하는 준비예요. 우두가 필요한 상태가 되었다면, 다시 우두를 해야 예배를 드릴 수 있다고 하디스가 알려 줘요."],
             en: ["Wudu (ablution) is the washing you do before prayer. When you are in a state that needs wudu, you perform it again before praying."] },
        quote: { en: "The prayer of a person who does Hadath (passes urine, stool or wind) is not accepted till he performs the ablution.",
                 ref: "Sahih al-Bukhari 135", url: S + "bukhari:135" } },
      { ico: "drop", h: { ko: "쿠란에 나온 우두의 네 부분", en: "The four parts named in the Qur'an" },
        p: { ko: ["쿠란 5:6은 예배를 하려고 일어설 때 무엇을 씻고 닦는지 직접 말해 줘요. 얼굴, 팔꿈치까지 두 손(팔), 머리 쓰다듬기, 발목까지 두 발이에요.",
                  "눈여겨볼 점: 머리는 '씻는' 게 아니라 '쓰다듬는(닦는)' 거예요."],
             en: ["Qur'an 5:6 names what to wash and wipe when you rise for prayer: the face, the hands and arms up to the elbows, wiping the head, and the feet up to the ankles.",
                  "Notice that the head is wiped, not washed."] },
        list: { ko: ["얼굴 씻기", "팔꿈치까지 팔 씻기", "머리 쓰다듬기", "발목까지 발 씻기"],
                en: ["Wash the face", "Wash the hands and arms to the elbows", "Wipe the head", "Wash the feet to the ankles"] },
        quote: { en: "O believers! When you rise up for prayer, wash your faces and your hands up to the elbows, wipe your heads, and wash your feet to the ankles.",
                 ref: "Qur'an 5:6", url: Q + "5/6" } },
      { id: "d3-steps", ico: "steps", review: true, h: { ko: "우두 순서 (처음 배우는 사람용)", en: "A simple wudu order (for beginners)" },
        p: { ko: ["처음에는 아래 흐름으로 익혀 보세요. 앞의 네 부분은 쿠란에 있는 것이고, 나머지는 널리 가르치는 순서예요."],
             en: ["Beginners often learn it in this flow. The four parts above come from the Qur'an; the rest is a commonly taught order."] },
        ordered: true,
        list: { ko: ["마음속으로 우두를 하겠다고 의도하기", "두 손 씻기", "입과 코 헹구기", "얼굴 씻기", "두 팔을 팔꿈치까지 씻기", "머리 쓰다듬기", "두 발을 발목까지 씻기"],
                en: ["Intend in your heart to make wudu", "Wash both hands", "Rinse the mouth and nose", "Wash the face", "Wash both arms up to the elbows", "Wipe the head", "Wash both feet up to the ankles"] },
        note: { ko: "순서·횟수, 입·코 헹굼이 의무인지, 무엇이 우두를 깨는지는 학파마다 달라요. 가까운 마스지드나 선생님께 직접 배워 보세요. (감수 중)", en: "The order, the number of washes, whether rinsing mouth and nose is required, and what breaks wudu differ among schools. Please also learn from a local mosque or teacher. (Under review)" } }
    ],
    quiz: [
      { q: { ko: "예언자 ﷺ께서는 '깨끗함은 믿음의 ___'이라고 하셨나요?", en: "The Prophet ﷺ said cleanliness is ___ of faith." },
        o: { ko: ["시작", "절반", "전부", "끝"], en: ["the beginning", "half", "all", "the end"] }, a: 1,
        e: { ko: "'깨끗함은 믿음의 절반'이에요.", en: "\"Cleanliness is half of faith.\"" },
        src: { label: "Sahih Muslim 223", url: S + "muslim:223" } },
      { q: { ko: "쿠란 5:6에 따르면, 예배를 위해 손(팔)은 어디까지 씻나요?", en: "According to Qur'an 5:6, up to where do you wash the hands and arms?" },
        o: { ko: ["손목까지", "팔꿈치까지", "어깨까지", "손가락만"], en: ["The wrists", "The elbows", "The shoulders", "Fingers only"] }, a: 1,
        e: { ko: "'팔꿈치까지(to the elbows)'라고 나와요.", en: "The verse says \"up to the elbows\"." },
        src: { label: "Qur'an 5:6", url: Q + "5/6" } },
      { q: { ko: "쿠란 5:6에서 '씻기'가 아니라 '쓰다듬기(닦기)'라고 한 부분은?", en: "In Qur'an 5:6, which part is wiped rather than washed?" },
        o: { ko: ["얼굴", "손", "머리", "발"], en: ["Face", "Hands", "Head", "Feet"] }, a: 2,
        e: { ko: "'머리를 쓰다듬어라(wipe your heads)'라고 나와요.", en: "\"…wipe your heads\"." },
        src: { label: "Qur'an 5:6", url: Q + "5/6" } }
    ] },

  /* ---------------------------------------------------------------- DAY 4 */
  { id: 4, icon: "mat",
    title: { ko: "살라(예배) 소개", en: "Meet the salah (prayer)" },
    goal:  { ko: "살라가 정해진 시간에 드리는 예배임을 알고, 다섯 번의 이름과 큰 동작 네 가지를 익혀요.",
             en: "Know that salah is prayer at appointed times, and meet the five prayers and the four main movements." },
    cards: [
      { ico: "clock", h: { ko: "정해진 시간에 드리는 예배", en: "Prayer at appointed times" },
        p: { ko: ["살라는 알라를 기억하는 예배예요. 쿠란은 믿는 이들에게 예배가 '정해진 시간'의 의무라고 말해요.",
                  "알라께서는 '나를 기억하기 위해 예배를 하라'고 하세요."],
             en: ["Salah is prayer for remembering Allah. The Qur'an says prayer is a duty for believers at appointed times.",
                  "Allah says: establish prayer for My remembrance."] },
        quote: { en: "Indeed, performing prayers is a duty on the believers at the appointed times.", ref: "Qur'an 4:103", url: Q + "4/103" },
        quote2: { en: "So worship Me ˹alone˺, and establish prayer for My remembrance.", ref: "Qur'an 20:14", url: Q + "20/14" } },
      { id: "d4-five", ico: "sun", review: true, h: { ko: "하루 다섯 번의 예배", en: "The five daily prayers" },
        p: { ko: ["다섯 번의 이름과 대략의 때예요. 정확한 시각은 사는 곳의 기도 시간표를 따라요."],
             en: ["The names and rough times of the five. Exact times follow your local prayer timetable."] },
        times: [
          { n: { ko: "파즈르", en: "Fajr" }, t: { ko: "새벽", en: "Dawn" }, k: "fajr" },
          { n: { ko: "주흐르", en: "Dhuhr" }, t: { ko: "한낮(정오 무렵)", en: "Midday" }, k: "dhuhr" },
          { n: { ko: "아스르", en: "Asr" }, t: { ko: "오후", en: "Afternoon" }, k: "asr" },
          { n: { ko: "마그립", en: "Maghrib" }, t: { ko: "해가 진 직후", en: "Just after sunset" }, k: "maghrib" },
          { n: { ko: "이샤", en: "Isha" }, t: { ko: "밤", en: "Night" }, k: "isha" }
        ],
        note: { ko: "기도 이름과 시간대 설명은 출처를 더 확인하고 있어요. (감수 중)", en: "The prayer names and time descriptions are being checked against sources. (Under review)" } },
      { id: "d4-moves", ico: "mat", review: true, h: { ko: "큰 동작 네 가지", en: "Four main movements" },
        p: { ko: ["예배에는 서기, 허리 굽히기(루쿠), 엎드리기(수주드), 앉기가 들어가요. 그림은 얼굴 없는 단순한 모양이에요."],
             en: ["Prayer includes standing, bowing (ruku), prostrating (sujud) and sitting. The figures are simple and faceless."] },
        figs: [
          { k: "stand", n: { ko: "서기", en: "Standing" } },
          { k: "ruku", n: { ko: "루쿠 (굽히기)", en: "Ruku (bowing)" } },
          { k: "sujud", n: { ko: "수주드 (엎드리기)", en: "Sujud (prostrating)" } },
          { k: "sit", n: { ko: "앉기", en: "Sitting" } }
        ],
        note: { ko: "라카트 수, 손 위치, 기도 시간 계산법 등 세부는 학파·지역마다 달라서 이번 주에는 다루지 않아요. 하루 다섯 번 의무라는 근거 하디스도 확인 중이에요. (감수 중)", en: "Details such as the number of rak'ahs, hand positions and how prayer times are calculated vary among schools and regions, so we leave them for later. The hadith evidence for five daily prayers is also being checked. (Under review)" } }
    ],
    quiz: [
      { q: { ko: "쿠란 4:103은 예배가 믿는 이들에게 어떤 의무라고 하나요?", en: "Qur'an 4:103 says prayer is a duty on the believers…" },
        o: { ko: ["원할 때 하는", "정해진 시간에 하는", "일 년에 한 번 하는", "여행할 때만 하는"], en: ["whenever they like", "at appointed times", "once a year", "only when travelling"] }, a: 1,
        e: { ko: "'정해진 시간(appointed times)에 하는 의무'라고 나와요.", en: "\"…a duty on the believers at the appointed times.\"" },
        src: { label: "Qur'an 4:103", url: Q + "4/103" } },
      { q: { ko: "새벽에 드리는 예배의 이름은?", en: "What is the dawn prayer called?" },
        o: { ko: ["파즈르", "주흐르", "마그립", "이샤"], en: ["Fajr", "Dhuhr", "Maghrib", "Isha"] }, a: 0,
        e: { ko: "파즈르가 새벽 예배예요.", en: "Fajr is the dawn prayer." },
        review: true, src: null },
      { q: { ko: "해가 진 직후에 드리는 예배는?", en: "Which prayer is offered just after sunset?" },
        o: { ko: ["아스르", "마그립", "파즈르", "주흐르"], en: ["Asr", "Maghrib", "Fajr", "Dhuhr"] }, a: 1,
        e: { ko: "마그립이 해 진 직후의 예배예요.", en: "Maghrib is the prayer just after sunset." },
        review: true, src: null }
    ] },

  /* ---------------------------------------------------------------- DAY 5 */
  { id: 5, icon: "quran",
    title: { ko: "수라 알-파티하", en: "Surah Al-Fatihah" },
    goal:  { ko: "알-파티하가 쿠란의 첫 장이라는 것을 알고, 뜻을 이해하며 한 구절씩 따라 읽어요.",
             en: "Know that Al-Fatihah is the first chapter of the Qur'an, understand its meaning and read it verse by verse." },
    cards: [
      { ico: "quran", h: { ko: "쿠란의 첫 장 '여는 장'", en: "The first chapter, \"The Opener\"" },
        p: { ko: ["알-파티하는 쿠란의 1번째 장이고 모두 7구절이에요. 이름은 '여는 장'이라는 뜻이에요.",
                  "다음 두 장은 구절을 하나씩 읽어 보며 뜻을 같이 살펴봐요. 아랍어 본문은 quran.com에서 가져온 그대로예요."],
             en: ["Al-Fatihah is chapter 1 of the Qur'an and has 7 verses. Its name means \"The Opener\".",
                  "On the next two cards we read it verse by verse with its meaning. The Arabic is taken as-is from quran.com."] },
        src: { label: "quran.com/1", url: Q + "1" } },
      { id: "d5-verses1", ico: "quran", review: true, h: { ko: "1~4절", en: "Verses 1–4" },
        verses: [
          { key: "1:1", ar: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", tr: "Bismillāhir-raḥmānir-raḥīm",
            en: "In the Name of Allah—the Most Compassionate, Most Merciful.", ko: "가장 자비로우시고 은혜로우신 알라의 이름으로." },
          { key: "1:2", ar: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ", tr: "Al-ḥamdu lillāhi rabbil-ʿālamīn",
            en: "All praise is for Allah—Lord of all worlds,", ko: "모든 찬미는 온 세상의 주 알라께 있습니다." },
          { key: "1:3", ar: "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", tr: "Ar-raḥmānir-raḥīm",
            en: "the Most Compassionate, Most Merciful,", ko: "가장 자비로우시고 은혜로우신 분," },
          { key: "1:4", ar: "مَـٰلِكِ يَوْمِ ٱلدِّينِ", tr: "Māliki yawmid-dīn",
            en: "Master of the Day of Judgment.", ko: "심판의 날의 주인이십니다." }
        ],
        note: { ko: "로마자 발음과 한국어 뜻풀이는 비공식 풀이이고 감수를 받고 있어요. 비스밀라를 구절 수에 넣는 방식도 확인 중이에요. 쿠란 영어 번역: The Clear Quran (quran.com).", en: "The transliteration and the Korean gloss are unofficial and under review. How the basmalah is counted as a verse is also being checked. English: The Clear Quran (quran.com)." } },
      { id: "d5-verses2", ico: "quran", review: true, h: { ko: "5~7절", en: "Verses 5–7" },
        verses: [
          { key: "1:5", ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", tr: "Iyyāka naʿbudu wa iyyāka nastaʿīn",
            en: "You ˹alone˺ we worship and You ˹alone˺ we ask for help.", ko: "우리는 오직 당신만을 예배하고, 오직 당신께만 도움을 청합니다." },
          { key: "1:6", ar: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", tr: "Ihdinaṣ-ṣirāṭal-mustaqīm",
            en: "Guide us along the Straight Path,", ko: "저희를 곧은 길로 이끌어 주소서." },
          { key: "1:7", ar: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", tr: "Ṣirāṭal-ladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim wa lad-ḍāllīn",
            en: "the Path of those You have blessed—not those You are displeased with, or those who are astray.", ko: "당신께서 은혜를 베푸신 이들의 길입니다. 노여움을 받은 이들이나 길을 잃은 이들의 길이 아닙니다." }
        ],
        note: { ko: "알-파티하가 예배 안에서 어떤 위치인지(하디스 근거)는 이번에 출처를 확인하지 못해서 설명하지 않아요. (감수 중)", en: "We do not explain Al-Fatihah's place within the prayer yet, because we have not verified a hadith source for it. (Under review)" } },
      { ico: "heart", h: { ko: "마음에 남길 한 구절", en: "One verse to keep" },
        p: { ko: ["5절은 우리가 누구를 예배하고 누구께 도움을 구하는지 한 문장으로 말해 줘요.",
                  "오늘은 이 한 구절의 뜻만 기억해도 충분해요."],
             en: ["Verse 5 says in one sentence who we worship and whom we ask for help.",
                  "Today it is enough to remember just the meaning of this one verse."] },
        quote: { en: "You ˹alone˺ we worship and You ˹alone˺ we ask for help.", ref: "Qur'an 1:5", url: Q + "1" } }
    ],
    quiz: [
      { q: { ko: "수라 알-파티하는 쿠란의 몇 번째 장인가요?", en: "Which chapter of the Qur'an is Al-Fatihah?" },
        o: { ko: ["1번째", "2번째", "112번째", "114번째"], en: ["1st", "2nd", "112th", "114th"] }, a: 0,
        e: { ko: "알-파티하는 1번째 장이에요.", en: "Al-Fatihah is chapter 1." },
        src: { label: "quran.com/1", url: Q + "1" } },
      { q: { ko: "수라 알-파티하는 모두 몇 구절인가요?", en: "How many verses does Al-Fatihah have?" },
        o: { ko: ["3", "4", "7", "10"], en: ["3", "4", "7", "10"] }, a: 2,
        e: { ko: "quran.com에는 7구절로 나와요.", en: "quran.com lists 7 verses." },
        src: { label: "quran.com/1", url: Q + "1" } },
      { q: { ko: "알-파티하 1:5의 뜻은?", en: "What does Al-Fatihah 1:5 mean?" },
        o: { ko: ["우리에게 먹을 것을 주세요", "당신만을 예배하고 당신께만 도움을 청합니다", "저를 용서해 주세요", "평화를 주세요"], en: ["Give us food", "You alone we worship and You alone we ask for help", "Forgive me", "Grant us peace"] }, a: 1,
        e: { ko: "예배도 도움 요청도 오직 알라께만 향한다는 말씀이에요.", en: "Both worship and asking for help are directed to Allah alone." },
        src: { label: "Qur'an 1:5", url: Q + "1" } }
    ] },

  /* ---------------------------------------------------------------- DAY 6 */
  { id: 6, icon: "one",
    title: { ko: "수라 알-이클라스와 짧은 수라들", en: "Surah Al-Ikhlas and short surahs" },
    goal:  { ko: "알-이클라스가 알라께서 한 분이심을 말한다는 것을 알고, 짧은 수라 몇 개의 이름을 익혀요.",
             en: "Know that Al-Ikhlas speaks of Allah's oneness and learn the names of a few short surahs." },
    cards: [
      { id: "d6-ikhlas", ico: "one", review: true, h: { ko: "수라 알-이클라스 (112장)", en: "Surah Al-Ikhlas (chapter 112)" },
        p: { ko: ["112장은 4구절이에요. 알라는 한 분이시라는 핵심을 아주 짧게 말해 줘요."],
             en: ["Chapter 112 has 4 verses. It states in very few words that Allah is One."] },
        verses: [
          { key: "112:1", ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", tr: "Qul huwa Allāhu aḥad",
            en: "Say, ˹O Prophet,˺ “He is Allah—One ˹and Indivisible˺;", ko: "말하십시오. 그분은 알라, 한 분이십니다." },
          { key: "112:2", ar: "ٱللَّهُ ٱلصَّمَدُ", tr: "Allāhuṣ-ṣamad",
            en: "Allah—the Sustainer ˹needed by all˺.", ko: "알라는 모두가 의지하는 분이십니다." },
          { key: "112:3", ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ", tr: "Lam yalid wa lam yūlad",
            en: "He has never had offspring, nor was He born.", ko: "낳지도 않으셨고 태어나지도 않으셨습니다." },
          { key: "112:4", ar: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", tr: "Wa lam yakun lahū kufuwan aḥad",
            en: "And there is none comparable to Him.”", ko: "그분과 견줄 만한 이는 아무도 없습니다." }
        ],
        note: { ko: "로마자 발음과 한국어 뜻풀이는 비공식 풀이이고 감수를 받고 있어요. 이 수라의 보상에 관한 이야기는 출처를 확인하지 못해서 일부러 넣지 않았어요.", en: "The transliteration and Korean gloss are unofficial and under review. We left out stories about this surah's reward because we have not verified a source." },
        src: { label: "quran.com/112", url: Q + "112" } },
      { ico: "list", h: { ko: "짧은 수라 이름 익히기", en: "Meet some short surahs" },
        p: { ko: ["마지막 부분의 짧은 수라들은 이름과 구절 수부터 익혀 보세요. (구절 수는 quran.com 기준)"],
             en: ["Start with the names and verse counts of these short surahs near the end of the Qur'an. (Counts are from quran.com.)"] },
        table: [
          { n: { ko: "103 알-아스르 (시간)", en: "103 Al-'Asr (Time)" }, c: 3, url: Q + "103" },
          { n: { ko: "108 알-카우사르 (풍요)", en: "108 Al-Kawthar (Abundance)" }, c: 3, url: Q + "108" },
          { n: { ko: "112 알-이클라스 (진실함)", en: "112 Al-Ikhlas (Sincerity)" }, c: 4, url: Q + "112" },
          { n: { ko: "113 알-팔라크 (새벽)", en: "113 Al-Falaq (Daybreak)" }, c: 5, url: Q + "113" },
          { n: { ko: "114 안-나스 (사람들)", en: "114 An-Nas (Mankind)" }, c: 6, url: Q + "114" }
        ] },
      { ico: "clock", h: { ko: "천천히, 또박또박", en: "Slowly and clearly" },
        p: { ko: ["쿠란은 서두르지 않고 또박또박 읽으라고 쿠란 스스로 말해요. 한 번에 많이 하기보다 천천히 정확하게 읽는 연습을 해 봐요."],
             en: ["The Qur'an itself tells us to recite in a measured way. Practise reading slowly and clearly rather than rushing through a lot."] },
        quote: { en: "…and recite the Quran ˹properly˺ in a measured way.", ref: "Qur'an 73:4", url: Q + "73/4" } }
    ],
    quiz: [
      { q: { ko: "수라 알-이클라스(112:1)에서 알라께서는 자신을 어떻게 말씀하시나요?", en: "In Surah Al-Ikhlas (112:1), how does Allah describe Himself?" },
        o: { ko: ["셋", "한 분 (아하드)", "아들이 필요한 분", "피조물과 같은 분"], en: ["Three", "One (Ahad)", "In need of a son", "Like His creation"] }, a: 1,
        e: { ko: "'그분은 알라, 한 분이십니다'라고 나와요.", en: "\"He is Allah—One and Indivisible.\"" },
        src: { label: "Qur'an 112:1", url: Q + "112" } },
      { q: { ko: "수라 알-이클라스는 모두 몇 구절인가요?", en: "How many verses does Surah Al-Ikhlas have?" },
        o: { ko: ["3", "4", "5", "7"], en: ["3", "4", "5", "7"] }, a: 1,
        e: { ko: "quran.com에는 4구절로 나와요.", en: "quran.com lists 4 verses." },
        src: { label: "quran.com/112", url: Q + "112" } },
      { q: { ko: "쿠란의 마지막 장(114장)의 이름은?", en: "What is the name of the last chapter (114) of the Qur'an?" },
        o: { ko: ["알-팔라크", "안-나스", "알-카우사르", "알-아스르"], en: ["Al-Falaq", "An-Nas", "Al-Kawthar", "Al-'Asr"] }, a: 1,
        e: { ko: "114장은 '안-나스(사람들)'예요.", en: "Chapter 114 is An-Nas (Mankind)." },
        src: { label: "quran.com/114", url: Q + "114" } }
    ] },

  /* ---------------------------------------------------------------- DAY 7 */
  { id: 7, icon: "flag",
    title: { ko: "한 주 복습과 정리", en: "Week 1 review" },
    goal:  { ko: "1~6일차를 되짚어 보고, 다음 주 배움을 기대해요.",
             en: "Look back on days 1–6 and look forward to next week." },
    cards: [
      { ico: "pillars", h: { ko: "1~3일차 되짚기", en: "Days 1–3 recap" },
        list: { ko: ["다섯 기둥: 샤하다, 살라, 자카트, 하지, 라마단 단식", "믿음의 여섯 가지: 알라, 천사들, 책들, 사도들, 심판의 날, 정하신 뜻", "우두: 얼굴, 팔꿈치까지 팔, 머리 쓰다듬기, 발목까지 발 (쿠란 5:6)"],
                en: ["Five pillars: shahadah, salah, zakat, hajj, fasting in Ramadan", "Six articles of faith: Allah, angels, Books, Messengers, the Last Day, the Decree", "Wudu: face, arms to the elbows, wiping the head, feet to the ankles (Qur'an 5:6)"] } },
      { ico: "quran", h: { ko: "4~6일차 되짚기", en: "Days 4–6 recap" },
        list: { ko: ["살라는 정해진 시간의 예배 (쿠란 4:103)", "다섯 번의 이름: 파즈르, 주흐르, 아스르, 마그립, 이샤", "알-파티하는 1번째 장, 7구절", "알-이클라스는 112장, 4구절, 알라는 한 분이시라는 말씀"],
                en: ["Salah is prayer at appointed times (Qur'an 4:103)", "The five names: Fajr, Dhuhr, Asr, Maghrib, Isha", "Al-Fatihah: chapter 1, 7 verses", "Al-Ikhlas: chapter 112, 4 verses, on Allah being One"] } },
      { id: "d7-next", ico: "flag", review: true, h: { ko: "다음 주 예고", en: "Coming next week" },
        p: { ko: ["다음 주에는 살라 동작을 하나씩 천천히 배워 볼 예정이에요. 일주일 동안 잘 왔어요. 오늘도 한 걸음!"],
             en: ["Next week we plan to learn the movements of the prayer one at a time. You made it through a whole week. Well done!"] },
        note: { ko: "살라 동작별 낭송 문구는 감수 후에 확정해요. (감수 중)", en: "The recitations for each movement will be fixed after review. (Under review)" } }
    ],
    quiz: [
      { q: { ko: "믿음(이만)의 여섯 가지 중 하나는?", en: "Which of these is one of the six articles of faith?" },
        o: { ko: ["천사들을 믿는 것", "매일 운동하기", "여행 많이 하기", "돈 모으기"], en: ["Believing in the angels", "Exercising daily", "Travelling a lot", "Saving money"] }, a: 0,
        e: { ko: "알라, 천사들, 책들, 사도들, 심판의 날, 정하신 뜻 중 하나예요.", en: "It is one of: Allah, angels, Books, Messengers, the Last Day, the Decree." },
        src: { label: "Sahih Muslim 8", url: S + "muslim:8" } },
      { q: { ko: "쿠란 5:6에서 발은 어디까지 씻나요?", en: "In Qur'an 5:6, up to where are the feet washed?" },
        o: { ko: ["발가락만", "발목까지", "무릎까지", "씻지 않는다"], en: ["Toes only", "To the ankles", "To the knees", "They are not washed"] }, a: 1,
        e: { ko: "'발목까지 씻어라(wash your feet to the ankles)'라고 나와요.", en: "\"…wash your feet to the ankles.\"" },
        src: { label: "Qur'an 5:6", url: Q + "5/6" } },
      { q: { ko: "알-파티하 1:2 '모든 찬미는 ___께 있습니다'의 빈칸은?", en: "Al-Fatihah 1:2: \"All praise is for ___\". Fill in the blank." },
        o: { ko: ["천사", "알라, 온 세상의 주님", "왕", "사람"], en: ["An angel", "Allah, Lord of all worlds", "A king", "A person"] }, a: 1,
        e: { ko: "'모든 찬미는 알라, 온 세상의 주님께 있습니다'예요.", en: "\"All praise is for Allah—Lord of all worlds.\"" },
        src: { label: "Qur'an 1:2", url: Q + "1" } }
    ] }
  ];

  window.CONTENT = { days: DAYS };
})();

/* ==========================================================================
   v5 LESSON DISPLAY LAYER — lighter text (KO + EN), 2026-12-15
   - data/content.js 원본은 그대로 두고, 화면에는 여기서 줄인 문장을 보여 줘요.
     (아래 키가 없는 부분은 원본 문장을 그대로 보여 줘요.)
   - 종교적 의미는 바꾸지 않고, 한 화면에 한 가지 생각 / 짧은 문장으로만 줄였어요.
   - 인용문(quote), 쿠란 구절(verses), 출처는 원본 그대로예요. 아랍어는 추가하지 않았어요.
   - 원본 파일로 합치려면: node tools/merge_v5.js  (선택)
   ========================================================================== */
(function () {
  window.CONTENT_V5 = {
    days: {
      1: {
        goal: { ko: "다섯 기둥을 알고, 모든 행위는 의도에서 시작한다는 것을 알아요.", en: "Know the five pillars, and that every deed begins with intention." }
      },
      3: {
        goal: { ko: "우두가 무엇인지, 쿠란 5:6이 말하는 네 부분을 알아요.", en: "Learn what wudu is and the four parts named in Qur'an 5:6." }
      }
    },
    cards: {
      /* DAY 1 */
      "1.0": {
        p: { ko: ["이슬람은 한 분이신 하나님, 알라께 마음을 맡기고 따르는 삶으로 설명돼요.", "오늘은 가장 큰 뼈대, '다섯 기둥'부터 만나 봐요."],
             en: ["Islam is often explained as trusting and following the One God, Allah.", "Today we start with the main frame: the five pillars."] }
      },
      "1.1": {
        p: { ko: ["하디스는 이슬람이 다섯 가지 위에 세워졌다고 해요."],
             en: ["A hadith says Islam is built on five things."] },
        note: { ko: "전승마다 순서가 조금 다를 수 있어요. 샤하다 문구와 표기는 감수 중이에요.", en: "The order can differ slightly between narrations. The shahadah wording is under review." }
      },
      "1.2": {
        p: { ko: ["부카리의 첫 번째 하디스예요.", "같은 행동도 마음에 품은 뜻(니야)에 따라 보상이 달라져요.", "무엇을 배우든 '알라를 위해'라는 마음부터 떠올려 봐요."],
             en: ["This is the first hadith in Sahih al-Bukhari.", "The same action can carry a different reward, depending on the intention (niyyah).", "Whatever you learn, begin by remembering it is for Allah."] }
      },
      /* DAY 2 */
      "2.0": {
        p: { ko: ["흰옷을 입은 낯선 사람이 예언자 ﷺ께 이슬람, 이만(믿음), 이흐산을 차례로 물어요.", "사히흐 무슬림 8번에 실린 하디스예요.", "이슬람은 행동의 기둥, 이만은 마음의 믿음, 이흐산은 마음가짐의 깊이예요."],
             en: ["A man in white clothes asks the Prophet ﷺ about islam, iman (faith) and ihsan, one by one.", "It is recorded in Sahih Muslim 8.", "Islam is the pillars you act on. Iman is what you believe. Ihsan is the depth of your attitude."] }
      },
      "2.1": {
        p: { ko: ["같은 하디스에서 믿음은 이 여섯 가지를 믿는 것이라고 해요."],
             en: ["In the same hadith, faith means believing in these six."] }
      },
      "2.2": {
        p: { ko: ["이흐산은 알라를 보고 있는 것처럼 예배하는 거예요.", "우리는 그분을 보지 못해도, 그분은 우리를 보고 계세요.", "이 마음이 있으면 혼자 있을 때도 행동이 달라져요."],
             en: ["Ihsan is to worship Allah as if you see Him.", "You do not see Him, but He sees you.", "With this awareness, you act differently even when alone."] }
      },
      /* DAY 3 */
      "3.0": {
        p: { ko: ["예언자 ﷺ께서는 깨끗함을 믿음의 절반이라고 하셨어요.", "몸과 마음을 맑게 하는 일이 신앙의 큰 부분이라는 뜻이에요."],
             en: ["The Prophet ﷺ called cleanliness half of faith.", "Purifying body and heart is a big part of faith."] }
      },
      "3.1": {
        p: { ko: ["우두는 예배 전에 하는 씻는 예식이에요.", "우두가 필요한 상태가 되면, 다시 우두를 하고 예배해요."],
             en: ["Wudu is the washing done before prayer.", "If you are in a state that needs wudu, make wudu again before praying."] }
      },
      "3.2": {
        p: { ko: ["쿠란 5:6은 예배 전에 씻고 닦을 곳을 말해 줘요.", "머리는 씻지 않고 쓰다듬어요."],
             en: ["Qur'an 5:6 names what to wash and wipe before prayer.", "The head is wiped, not washed."] }
      },
      "3.3": {
        p: { ko: ["처음에는 이 흐름으로 익혀 보세요.", "가운데 네 부분은 쿠란에 나와요. 나머지는 널리 가르치는 순서예요."],
             en: ["Start by learning this flow.", "The four middle parts come from the Qur'an. The rest is a commonly taught order."] }
      },
      /* DAY 4 */
      "4.0": {
        p: { ko: ["살라는 알라를 기억하는 예배예요.", "쿠란은 예배가 '정해진 시간'의 의무라고 말해요."],
             en: ["Salah is prayer for remembering Allah.", "The Qur'an calls it a duty at appointed times."] }
      },
      "4.1": {
        p: { ko: ["다섯 번의 이름과 대략의 때예요.", "정확한 시각은 사는 곳의 기도 시간표를 따라요."],
             en: ["The five names and their rough times.", "Exact times follow your local prayer timetable."] }
      },
      "4.2": {
        p: { ko: ["예배에는 네 가지 큰 동작이 있어요.", "서기, 루쿠(허리 굽히기), 수주드(엎드리기), 앉기예요."],
             en: ["Prayer has four main movements.", "Standing, ruku (bowing), sujud (prostrating) and sitting."] }
      },
      /* DAY 5 */
      "5.0": {
        p: { ko: ["알-파티하는 쿠란의 첫 번째 장이에요. 7구절이에요.", "이름은 '여는 장'이라는 뜻이에요.", "다음 화면에서 구절을 하나씩 읽어 봐요."],
             en: ["Al-Fatihah is the first chapter of the Qur'an. It has 7 verses.", "Its name means \"The Opener\".", "Next, we read it verse by verse."] }
      },
      "5.3": {
        p: { ko: ["5절은 우리가 누구를 예배하고 누구께 도움을 구하는지 말해 줘요.", "오늘은 이 한 구절의 뜻만 기억해도 충분해요."],
             en: ["Verse 5 says who we worship and whom we ask for help.", "Today, remembering this one verse is enough."] }
      },
      /* DAY 6 */
      "6.0": {
        p: { ko: ["112장은 4구절이에요.", "알라는 한 분이시라는 것을 아주 짧게 말해 줘요."],
             en: ["Chapter 112 has 4 verses.", "In very few words, it says Allah is One."] }
      },
      "6.1": {
        p: { ko: ["짧은 수라들은 이름과 구절 수부터 익혀 보세요."],
             en: ["Start with the names and verse counts of these short surahs."] }
      },
      "6.2": {
        p: { ko: ["쿠란은 서두르지 말고 또박또박 읽으라고 해요.", "천천히, 정확하게 읽는 연습을 해 봐요."],
             en: ["The Qur'an tells us to recite in a measured way.", "Practise reading slowly and clearly."] }
      },
      /* DAY 7 */
      "7.2": {
        p: { ko: ["다음 주에는 살라 동작을 하나씩 천천히 배워 볼 예정이에요.", "일주일 동안 잘 왔어요. 오늘도 한 걸음!"],
             en: ["Next week we plan to learn the prayer movements one at a time.", "You made it through a whole week. Well done!"] }
      }
    }
  };
})();

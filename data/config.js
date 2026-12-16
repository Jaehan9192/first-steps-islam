/* ==========================================================
   앱 이름 · 설정 (임시 이름 / WORKING TITLE)
   이름을 바꾸려면 아래 name 값을 고치세요. manifest.webmanifest 와 <title> 도
   같이 바꾸려면:  python3 tools/rename.py "새 이름" "New Name"
   ========================================================== */
window.APP_CONFIG = {
  name: { ko: "첫걸음 이슬람", en: "First Steps" },        // ← 임시 이름 (WORKING TITLE)
  tagline: { ko: "하루 5분, 이슬람 첫걸음", en: "Islam, one small step a day" },
  version: "0.1.0-prototype",
  storageKey: "fs-state-v1",
  daudLink: "https://linktr.ee/daudkim",   // 링크트리 (기획안에 기록된 링크)
  videosFile: "./data/videos.json"
};

/* ==========================================================================
   v5 설정 (베타)
   beta: 홈·레슨·가이드에 "Beta" 표시와 커뮤니티 검토 안내 문구를 보여 줄지.
   feedback: "오류 신고 · 의견 보내기" 버튼이 여는 곳.
     - email 에 받을 주소를 넣으면 제목·화면 정보가 미리 채워진 메일 앱이 열려요.
     - formUrl 에 구글 폼 등 링크를 넣으면 그 링크를 새 창으로 열어요 (email 보다 우선).
       링크 안의 {subject}, {body} 는 화면 정보로 바뀌어요 (폼 미리 채우기용, 선택).
     - 둘 다 비어 있으면 버튼은 의견 내용을 클립보드에 복사하고 안내만 보여 줘요.
   ========================================================================== */
window.APP_CONFIG.beta = true;
window.APP_CONFIG.version = "0.5.0-beta";
window.APP_CONFIG.feedback = {
  email: "",     // 예: "name@example.com"  ← 받을 주소를 정해 주세요 (PLACEHOLDER)
  formUrl: "https://forms.gle/ZKBobTBnLZLXvxMt6"   // 베타 피드백 구글 폼 (2026-12-16)
};

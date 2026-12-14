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

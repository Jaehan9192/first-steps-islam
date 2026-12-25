/* Offline cache for the companion app prototype. Bump VERSION on every release. */
const VERSION = "fs-v12";
const ASSETS = [
  "./",
  "./app.css",
  "./app.js",
  "./apple-touch-icon.png",
  "./favicon-32.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./art/feat-faq.webp",
  "./art/feat-glossary.webp",
  "./art/feat-guide.webp",
  "./art/feat-times.webp",
  "./art/game-defend.webp",
  "./art/game-jump.webp",
  "./art/game-ritual.webp",
  "./art/game-words.webp",
  "./art/hero-1.webp",
  "./art/hero-2.webp",
  "./art/hero-3.webp",
  "./art/hero-4.webp",
  "./art/hero-5.webp",
  "./art/hero-6.webp",
  "./art/hero-7.webp",
  "./art/onboard.webp",
  "./art/pose-ruku.webp",
  "./art/pose-sit.webp",
  "./art/pose-stand.webp",
  "./art/pose-sujud.webp",
  "./audio/fatiha-alafasy.mp3",
  "./audio/ikhlas-alafasy.mp3",
  "./data/book_lessons.js",
  "./data/config.js",
  "./data/content.js",
  "./data/content_v5.js",
  "./data/extras.js",
  "./data/i18n.js",
  "./data/quran_core.js",
  "./data/v8.js",
  "./data/videos.json",
  "./fonts/Noto-Naskh-Arabic-arabic-400.woff2",
  "./fonts/Noto-Naskh-Arabic-arabic-600.woff2",
  "./fonts/Noto-Naskh-Arabic-arabic-700.woff2",
  "./fonts/Noto-Naskh-Arabic-latin-400.woff2",
  "./fonts/Noto-Naskh-Arabic-latin-600.woff2",
  "./fonts/Noto-Naskh-Arabic-latin-700.woff2",
  "./fonts/Noto-Nastaliq-Urdu-arabic-400.woff2",
  "./fonts/Noto-Nastaliq-Urdu-arabic-600.woff2",
  "./fonts/Noto-Nastaliq-Urdu-arabic-700.woff2",
  "./fonts/Noto-Nastaliq-Urdu-latin-400.woff2",
  "./fonts/Noto-Nastaliq-Urdu-latin-600.woff2",
  "./fonts/Noto-Nastaliq-Urdu-latin-700.woff2",
  "./fonts/Noto-Sans-Bengali-bengali-400.woff2",
  "./fonts/Noto-Sans-Bengali-bengali-600.woff2",
  "./fonts/Noto-Sans-Bengali-bengali-700.woff2",
  "./fonts/Noto-Sans-Bengali-latin-400.woff2",
  "./fonts/Noto-Sans-Bengali-latin-600.woff2",
  "./fonts/Noto-Sans-Bengali-latin-700.woff2",
  "./fonts/fonts-i18n.css",
  "./games/defend/defend.js",
  "./games/defend/index.html",
  "./games/jump/index.html",
  "./games/jump/jump.js",
  "./games/jump/bg/ice.webp",
  "./games/jump/bg/inferno.webp",
  "./games/jump/bg/paradise.webp",
  "./games/jump/bg/rope.webp",
  "./games/ritual/index.html",
  "./games/ritual/ritual.css",
  "./games/ritual/ritual.js",
  "./games/shared/fsg.css",
  "./games/shared/fsg.js",
  "./games/shared/strings.js",
  "./games/words/index.html",
  "./games/words/words.css",
  "./games/words/words.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // external source links go to the network
  // pages and editable data: network first (so edits show up), cache fallback
  if (req.mode === "navigate" || /\/(videos\.json|content\.js|content_v5\.js|book_lessons\.js|i18n\.js|extras\.js|config\.js|v8\.js|app\.js|app\.css)$/.test(url.pathname)) {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })));
});

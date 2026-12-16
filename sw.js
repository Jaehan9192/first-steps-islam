/* Offline cache for the companion app prototype. Bump VERSION on every release. */
const VERSION = "fs-v5";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./app.css", "./app.js", "./data/config.js", "./data/content.js", "./data/extras.js", "./data/content_v5.js", "./data/book_lessons.js", "./data/videos.json", "./data/i18n.js", "./fonts/fonts-i18n.css", "./fonts/Noto-Naskh-Arabic-arabic-400.woff2", "./fonts/Noto-Naskh-Arabic-arabic-600.woff2", "./fonts/Noto-Naskh-Arabic-arabic-700.woff2", "./fonts/Noto-Naskh-Arabic-latin-400.woff2", "./fonts/Noto-Naskh-Arabic-latin-600.woff2", "./fonts/Noto-Naskh-Arabic-latin-700.woff2", "./fonts/Noto-Nastaliq-Urdu-arabic-400.woff2", "./fonts/Noto-Nastaliq-Urdu-arabic-600.woff2", "./fonts/Noto-Nastaliq-Urdu-arabic-700.woff2", "./fonts/Noto-Nastaliq-Urdu-latin-400.woff2", "./fonts/Noto-Nastaliq-Urdu-latin-600.woff2", "./fonts/Noto-Nastaliq-Urdu-latin-700.woff2", "./fonts/Noto-Sans-Bengali-bengali-400.woff2", "./fonts/Noto-Sans-Bengali-bengali-600.woff2", "./fonts/Noto-Sans-Bengali-bengali-700.woff2", "./fonts/Noto-Sans-Bengali-latin-400.woff2", "./fonts/Noto-Sans-Bengali-latin-600.woff2", "./fonts/Noto-Sans-Bengali-latin-700.woff2",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon-32.png",
  "./art/feat-faq.webp", "./art/feat-glossary.webp", "./art/feat-guide.webp", "./art/feat-times.webp", "./art/hero-1.webp", "./art/hero-2.webp", "./art/hero-3.webp", "./art/hero-4.webp", "./art/hero-5.webp", "./art/hero-6.webp", "./art/hero-7.webp", "./art/onboard.webp", "./art/pose-ruku.webp", "./art/pose-sit.webp", "./art/pose-stand.webp", "./art/pose-sujud.webp"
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
  if (req.mode === "navigate" || /\/(videos\.json|content\.js|content_v5\.js|book_lessons\.js|i18n\.js|extras\.js|config\.js|app\.js|app\.css)$/.test(url.pathname)) {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })));
});

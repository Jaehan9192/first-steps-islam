/* Offline cache for the companion app prototype. Bump VERSION on every release. */
const VERSION = "fs-v11";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./app.css", "./app.js", "./data/config.js", "./data/content.js", "./data/extras.js", "./data/content_v5.js", "./data/book_lessons.js", "./data/quran_core.js", "./data/videos.json", "./data/v8.js", "./data/i18n.js", "./audio/fatiha-alafasy.mp3", "./audio/ikhlas-alafasy.mp3", "./fonts/fonts-i18n.css", "./fonts/Noto-Naskh-Arabic-arabic-400.woff2", "./fonts/Noto-Naskh-Arabic-arabic-600.woff2", "./fonts/Noto-Naskh-Arabic-arabic-700.woff2", "./fonts/Noto-Naskh-Arabic-latin-400.woff2", "./fonts/Noto-Naskh-Arabic-latin-600.woff2", "./fonts/Noto-Naskh-Arabic-latin-700.woff2", "./fonts/Noto-Nastaliq-Urdu-arabic-400.woff2", "./fonts/Noto-Nastaliq-Urdu-arabic-600.woff2", "./fonts/Noto-Nastaliq-Urdu-arabic-700.woff2", "./fonts/Noto-Nastaliq-Urdu-latin-400.woff2", "./fonts/Noto-Nastaliq-Urdu-latin-600.woff2", "./fonts/Noto-Nastaliq-Urdu-latin-700.woff2", "./fonts/Noto-Sans-Bengali-bengali-400.woff2", "./fonts/Noto-Sans-Bengali-bengali-600.woff2", "./fonts/Noto-Sans-Bengali-bengali-700.woff2", "./fonts/Noto-Sans-Bengali-latin-400.woff2", "./fonts/Noto-Sans-Bengali-latin-600.woff2", "./fonts/Noto-Sans-Bengali-latin-700.woff2",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon-32.png",
  "./art/feat-faq.webp", "./art/feat-glossary.webp", "./art/feat-guide.webp", "./art/feat-times.webp", "./art/hero-1.webp", "./art/hero-2.webp", "./art/hero-3.webp", "./art/hero-4.webp", "./art/hero-5.webp", "./art/hero-6.webp", "./art/hero-7.webp", "./art/onboard.webp", "./art/pose-ruku.webp", "./art/pose-sit.webp", "./art/pose-stand.webp", "./art/pose-sujud.webp",
  /* v6 mini-games (fully offline) */
  "./art/game-jump.webp", "./art/game-masjid.webp", "./art/game-sims.webp", /* v10 Muslim Sims */ "./games/sims/index.html", "./games/sims/style.css", "./games/sims/data.js",
  "./games/sims/town-data.js", "./games/sims/art.js", "./games/sims/game.js", "./games/sims/sprites/room_studio.webp", "./games/sims/sprites/room_apartment.webp", "./games/sims/sprites/room_villa.webp",
  "./games/sims/sprites/loc_masjid.webp",
  "./games/sims/sprites/loc_bazaar.webp",
  "./games/sims/sprites/loc_work.webp",
  "./games/sims/sprites/loc_park.webp", "./art/game-defend.webp", "./games/shared/strings.js", "./games/shared/fsg.js", "./games/shared/fsg.css", "./games/jump/index.html", "./games/jump/jump.js", /* v9 illustrated assets */ "./games/jump/bg/inferno.webp", "./games/jump/bg/ice.webp", "./games/jump/bg/rope.webp", "./games/jump/bg/paradise.webp", "./games/masjid/sprites/masjid_lv1.webp", "./games/masjid/sprites/masjid_lv4.webp", "./games/masjid/sprites/house.webp", "./games/masjid/sprites/bazaar.webp", "./games/masjid/sprites/farm.webp", "./games/masjid/sprites/fountain.webp", "./games/masjid/sprites/tower.webp", "./games/masjid/sprites/wall.webp", "./games/masjid/sprites/barracks.webp", "./games/masjid/sprites/garden.webp", "./games/masjid/sprites/tent.webp", "./games/masjid/sprites/camel.webp", "./games/masjid/sprites/backdrop.webp", "./games/masjid/sprites/unit_shield.webp", "./games/masjid/sprites/unit_archer.webp", "./games/masjid/sprites/unit_healer.webp", "./games/masjid/sprites/unit_tide.webp", "./games/masjid/sprites/enemy_vortex.webp", "./games/masjid/sprites/enemy_locust.webp", "./games/masjid/sprites/enemy_golem.webp", "./games/masjid/sprites/enemy_boss.webp", "./games/defend/index.html", "./games/defend/defend.js", "./games/masjid/index.html", "./games/masjid/art.js", "./games/masjid/data.js", "./games/masjid/game.js", "./games/masjid/assets/bg.png", "./games/masjid/assets/decor_bench.png", "./games/masjid/assets/decor_flowers.png", "./games/masjid/assets/decor_garden.png", "./games/masjid/assets/decor_house.png", "./games/masjid/assets/decor_lantern.png", "./games/masjid/assets/decor_olive.png", "./games/masjid/assets/decor_palm_a.png", "./games/masjid/assets/decor_palm_b.png", "./games/masjid/assets/decor_stall.png", "./games/masjid/assets/decor_well.png", "./games/masjid/assets/def_gate.png", "./games/masjid/assets/def_goldpalm.png", "./games/masjid/assets/def_locust.png", "./games/masjid/assets/def_repair.png", "./games/masjid/assets/def_sandstorm.png", "./games/masjid/assets/def_sign.png", "./games/masjid/assets/def_wall.png", "./games/masjid/assets/def_windbreak.png", "./games/masjid/assets/icon_brick.png", "./games/masjid/assets/icon_check.png", "./games/masjid/assets/icon_coin.png", "./games/masjid/assets/icon_dates.png", "./games/masjid/assets/icon_flame.png", "./games/masjid/assets/icon_lock.png", "./games/masjid/assets/icon_star.png", "./games/masjid/assets/icon_water.png", "./games/masjid/assets/masjid_1.png", "./games/masjid/assets/masjid_2.png", "./games/masjid/assets/masjid_3.png", "./games/masjid/assets/masjid_4.png", "./games/masjid/assets/masjid_5.png", "./games/masjid/assets/masjid_6.png", "./games/masjid/assets/masjid_7.png", "./games/masjid/assets/vill_0.png", "./games/masjid/assets/vill_1.png", "./games/masjid/assets/vill_2.png", "./games/masjid/assets/vill_3.png"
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

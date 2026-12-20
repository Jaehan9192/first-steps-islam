/* First Steps mini-games: shared helpers (state, language, tickets, quiz, sound).
   Rules: rewards only from correct answers (fixed amounts), no random draws, no payments,
   no "game over", sound effects only and OFF by default, no music. */
(function () {
  "use strict";
  var KEY = "fs-state-v1", PKEY = "fs-gq-v1", ALL = ["ko", "en", "bn", "id", "ur", "ar"], RTL = { ur: 1, ar: 1 };
  function rd() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function wr(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var qs = new URLSearchParams(location.search);
  var st0 = rd();
  var lang = qs.get("lang") || st0.lang || "en"; if (ALL.indexOf(lang) < 0) lang = "en";
  var S = window.FSG_STRINGS || { en: {} };
  function t(k) { var v = (S[lang] || {})[k]; if (v === undefined) v = S.en[k]; if (v === undefined) v = (S.ko || {})[k]; return v === undefined ? k : v; }
  var de = document.documentElement;
  de.lang = lang; de.dir = RTL[lang] ? "rtl" : "ltr"; de.setAttribute("data-lang", lang);
  function G(o) { o = o || rd(); var g = o.games || {}; var d = { tk: 1, earned: 0, answered: 0, sfx: false, recent: [], dhikr: { done: 0, bestSec: null, theme: "ice", phrase: 0 }, defend: { best: 0, wins: 0, bestCombo: 0 } };
    for (var k in d) if (!(k in g)) g[k] = d[k]; o.games = g; return o; }
  function upd(fn) { var o = G(rd()); fn(o.games, o); wr(o); return o.games; }
  function games() { return G(rd()).games; }
  function tickets() { return games().tk; }
  function spend() { var ok = false; upd(function (g) { if (g.tk > 0) { g.tk--; ok = true; } }); return ok; }
  /* ---- quiz pool (written by the app hub in the current language; checked lesson questions only) ---- */
  function pool() { try { var p = JSON.parse(localStorage.getItem(PKEY) || "null"); if (p && p.items && p.items.length) return p.items; } catch (e) {} return []; }
  function nextQ() {
    var P = pool(); if (!P.length) return null;
    var g = games(), rec = g.recent || [], cand = P.filter(function (q) { return rec.indexOf(q.id) < 0; });
    if (!cand.length) cand = P;
    var q = cand[Math.floor(Math.random() * cand.length)];
    upd(function (gg) { gg.recent = (gg.recent || []).concat([q.id]).slice(-Math.min(40, Math.max(1, P.length - 3))); });
    return q;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* quiz modal: cb(correct) after the player taps Continue */
  function ask(opts, cb) {
    opts = opts || {};
    var q = nextQ(), ov = document.createElement("div"); ov.className = "fsg-ov fsg-quiz"; ov.setAttribute("role", "dialog");
    if (!q) { ov.innerHTML = '<div class="fsg-card"><p>' + esc(t("noQ")) + '</p><button class="fsg-btn" data-x="1">' + esc(t("cont")) + "</button></div>"; document.body.appendChild(ov);
      ov.querySelector("[data-x]").onclick = function () { ov.remove(); cb(false); }; return; }
    var ord = q.o.map(function (_, i) { return i; });
    for (var k = ord.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), tmp = ord[k]; ord[k] = ord[j]; ord[j] = tmp; }
    ov.innerHTML = '<div class="fsg-card">' + (opts.title ? '<div class="fsg-kick">' + esc(opts.title) + "</div>" : '<div class="fsg-kick">' + esc(t("quiz")) + "</div>") +
      '<div class="fsg-q">' + esc(q.q) + '</div><div class="fsg-opts">' + ord.map(function (oi) { return '<button class="fsg-opt" data-o="' + oi + '">' + esc(q.o[oi]) + "</button>"; }).join("") +
      '</div><div class="fsg-exp" hidden></div><button class="fsg-btn gold" data-x="1" hidden>' + esc(t("cont")) + '</button><div class="fsg-foot">' + esc(t("fromLessons")) + "</div></div>";
    document.body.appendChild(ov);
    var done = false, ok = false;
    ov.querySelectorAll(".fsg-opt").forEach(function (b) {
      b.onclick = function () {
        if (done) return; done = true; var oi = +b.getAttribute("data-o"); ok = oi === q.a;
        ov.querySelectorAll(".fsg-opt").forEach(function (x) { var v = +x.getAttribute("data-o"); x.disabled = true; x.classList.add(v === q.a ? "ok" : v === oi ? "bad" : "dim"); });
        upd(function (g) { g.answered++; });
        sfx(ok ? "good" : "soft");
        var e = ov.querySelector(".fsg-exp"); e.hidden = false;
        e.innerHTML = '<b class="' + (ok ? "ok" : "bad") + '">' + esc(ok ? t("correct") : t("wrong")) + "</b>" + (ok ? "" : " · " + esc(t("answerIs")) + ": " + esc(q.o[q.a])) + (q.e ? "<p>" + esc(q.e) + "</p>" : "") + (q.src ? '<p class="fsg-src">' + esc(t("source")) + ": " + esc(q.src) + "</p>" : "") + (ok && opts.bonus ? '<p class="fsg-bonus">' + esc(opts.bonus) + "</p>" : "");
        ov.querySelector("[data-x]").hidden = false;
      };
    });
    ov.querySelector("[data-x]").onclick = function () { ov.remove(); cb(ok); };
  }
  /* ---- sound effects (WebAudio tones; OFF by default; no music) ---- */
  var AC = null;
  function sfxOn() { return !!games().sfx; }
  function setSfx(v) { upd(function (g) { g.sfx = !!v; }); }
  function tone(f1, f2, dur, vol, type, delay) {
    try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); var t0 = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain();
      o.type = type || "square"; o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t0 + dur);
      g.gain.setValueAtTime(vol || 0.05, t0); g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur); o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + dur + 0.02); } catch (e) {}
  }
  var FX = { jump: [[330, 620, 0.12, 0.04, "square"]], coin: [[880, 1320, 0.07, 0.035, "square"], [1320, 1760, 0.08, 0.03, "square", 0.06]], good: [[523, 523, 0.09, 0.04, "triangle"], [659, 659, 0.09, 0.04, "triangle", 0.09], [784, 784, 0.16, 0.04, "triangle", 0.18]],
    soft: [[392, 330, 0.18, 0.035, "triangle"]], bump: [[180, 120, 0.08, 0.05, "square"]], hurt: [[300, 150, 0.2, 0.04, "sawtooth"]], bounce: [[260, 520, 0.1, 0.04, "square"]], light: [[600, 900, 0.25, 0.03, "sine"]], tap: [[700, 400, 0.06, 0.03, "triangle"]], water: [[520, 920, 0.09, 0.035, "sine"], [920, 680, 0.07, 0.025, "triangle", 0.06]], shield: [[330, 660, 0.14, 0.04, "triangle"], [660, 990, 0.22, 0.035, "sine", 0.08]], step: [[420, 680, 0.08, 0.03, "sine"]], clear: [[523, 523, 0.1, 0.04, "triangle"], [659, 659, 0.1, 0.04, "triangle", 0.1], [784, 784, 0.1, 0.04, "triangle", 0.2], [1046, 1046, 0.3, 0.04, "triangle", 0.3]] };
  function sfx(n) { if (!sfxOn() || !FX[n]) return; FX[n].forEach(function (a) { tone(a[0], a[1], a[2], a[3], a[4], a[5]); }); }
  function exit(hash) { location.href = "../../index.html#" + (hash || "games"); }
  window.FSG = { lang: lang, rtl: !!RTL[lang], t: t, esc: esc, games: games, upd: upd, tickets: tickets, spend: spend, pool: pool, nextQ: nextQ, ask: ask, sfx: sfx, sfxOn: sfxOn, setSfx: setSfx, exit: exit };
})();

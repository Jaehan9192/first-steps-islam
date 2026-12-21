/* 나의 무슬림 라이프 — Cozy Isometric Canvas 2D Renderer
   100% FACELESS stylized 3D-shaded characters (ZERO eyes, ZERO mouths, ZERO facial features).
   Fixed centered isometric room camera, 24h lighting, 16 placed decor items, Sims emerald crescent plumbob. */
(function () {
  "use strict";
  var D = window.SIMS_DATA;
  var roomImgs = {};

  function loadImages(onReady) {
    var list = D.HOUSES.map(function (h) { return { id: h.id, img: h.img }; });
    (D.LOCATIONS || []).forEach(function (loc) {
      if (loc.img) list.push({ id: loc.id, img: loc.img });
    });
    var left = list.length;
    if (!left) { if (onReady) onReady(); return; }
    list.forEach(function (h) {
      var img = new Image();
      img.onload = img.onerror = function () {
        roomImgs[h.id] = img;
        if (--left === 0 && onReady) onReady();
      };
      img.src = h.img;
    });
  }

  function getRoomRect(cw, ch) {
    var aspect = 1152 / 768; // 1.5
    var padX = 8, padY = 6;
    var availW = cw - padX * 2;
    var availH = ch - padY * 2;
    var rw, rh;
    if (availW / availH > aspect) {
      rh = availH;
      rw = rh * aspect;
    } else {
      rw = availW;
      rh = rw / aspect;
    }
    // Slight upscale on narrow mobile so the cozy room fills the viewport richly while staying centered & fixed
    if (cw < 520 && rw < cw * 1.12) {
      var scale = Math.min(1.16, (availH * aspect) / rw);
      rw *= scale;
      rh *= scale;
    }
    return {
      x: (cw - rw) * 0.5,
      y: (ch - rh) * 0.52,
      w: rw,
      h: rh
    };
  }

  function drawSkyBackdrop(ctx, cw, ch, hour, isRamadan, t) {
    var g = ctx.createRadialGradient(cw * 0.5, ch * 0.45, cw * 0.1, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.8);
    if (hour >= 19.5 || hour < 4.5) {
      g.addColorStop(0, "#122b36");
      g.addColorStop(1, "#07131a");
    } else if (hour >= 16.5 && hour < 19.5) {
      g.addColorStop(0, "#293433");
      g.addColorStop(1, "#0c1d22");
    } else if (hour >= 4.5 && hour < 6.8) {
      g.addColorStop(0, "#24363a");
      g.addColorStop(1, "#0b1c20");
    } else {
      g.addColorStop(0, "#14373a");
      g.addColorStop(1, "#081c20");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle twinkling stars at night or during Ramadan
    if (hour >= 19.0 || hour < 5.5 || isRamadan) {
      ctx.save();
      for (var i = 0; i < 24; i++) {
        var sx = ((i * 97 + 31) % 100) / 100 * cw;
        var sy = ((i * 53 + 17) % 100) / 100 * ch * 0.35;
        var a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1 + i * 1.7));
        ctx.fillStyle = isRamadan ? "rgba(255,226,145," + a.toFixed(2) + ")" : "rgba(230,244,255," + (a * 0.7).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3 === 0 ? 1.8 : 1.1), 0, Math.PI * 2);
        ctx.fill();
      }
      if (isRamadan) {
        // Soft golden Ramadan crescent in upper right sky
        var mx = cw - 34, my = 28;
        ctx.fillStyle = "rgba(248, 212, 108, 0.85)";
        ctx.beginPath(); ctx.arc(mx, my, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = (hour >= 19.5 || hour < 4.5) ? "#0b1c25" : "#0e292e";
        ctx.beginPath(); ctx.arc(mx - 4.5, my - 2.5, 9.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawTimeLighting(ctx, rect, hour, hasLantern, t) {
    ctx.save();
    if (hour >= 4.5 && hour < 6.8) {
      // Fajr Dawn rose-gold wash
      ctx.fillStyle = "rgba(255, 168, 130, 0.12)";
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    } else if (hour >= 16.5 && hour < 19.5) {
      // Maghrib Sunset warm amber
      ctx.fillStyle = "rgba(238, 128, 60, 0.16)";
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    } else if (hour >= 19.5 || hour < 4.5) {
      // Night calm indigo tint
      ctx.fillStyle = "rgba(10, 22, 54, 0.34)";
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      // Warm cozy lantern pools at night
      var pulse = 0.92 + 0.08 * Math.sin(t * 2.5);
      var gx = rect.x + rect.w * 0.50, gy = rect.y + rect.h * 0.52;
      var rad = rect.w * (hasLantern ? 0.38 : 0.25) * pulse;
      var lg = ctx.createRadialGradient(gx, gy, 8, gx, gy, rad);
      lg.addColorStop(0, "rgba(255, 208, 118, 0.26)");
      lg.addColorStop(1, "rgba(255, 208, 118, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(gx, gy, rad, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Render placed furniture/decor items in cozy isometric vector style (ZERO text!)
  function drawDecorItem(ctx, id, x, y, scale, t, hasBaby) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Soft contact shadow
    ctx.fillStyle = "rgba(20, 14, 8, 0.22)";
    ctx.beginPath();
    ctx.ellipse(0, 8, 15, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (id === "silk_rug") {
      ctx.save();
      ctx.transform(1, 0.26, -0.78, 0.56, 0, 0);
      ctx.fillStyle = "#166950";
      ctx.fillRect(-16, -10, 32, 20);
      ctx.strokeStyle = "#ecc45e";
      ctx.lineWidth = 2;
      ctx.strokeRect(-13, -7, 26, 14);
      ctx.restore();
    } else if (id === "quran_stand") {
      ctx.strokeStyle = "#7c4b27";
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-9, 7); ctx.lineTo(8, -8); ctx.moveTo(9, 7); ctx.lineTo(-8, -8); ctx.stroke();
      ctx.fillStyle = "#f9f1df";
      ctx.beginPath(); ctx.moveTo(-9, -9); ctx.lineTo(0, -5); ctx.lineTo(9, -9); ctx.lineTo(7, -14); ctx.lineTo(0, -10); ctx.lineTo(-7, -14); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#d4af37"; ctx.lineWidth = 1.2; ctx.stroke();
    } else if (id === "lantern") {
      var glow = 0.25 + 0.1 * Math.sin(t * 3.2);
      var lg = ctx.createRadialGradient(0, -10, 2, 0, -10, 26);
      lg.addColorStop(0, "rgba(255,216,120," + (glow + 0.35) + ")");
      lg.addColorStop(1, "rgba(255,216,120,0)");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, -10, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#c9942c"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, -18); ctx.stroke();
      ctx.fillStyle = "#ffd97d";
      ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(7, -11); ctx.lineTo(5, -2); ctx.lineTo(-5, -2); ctx.lineTo(-7, -11); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#9c6b1c"; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (id === "palm_pot") {
      ctx.fillStyle = "#b86b43";
      ctx.beginPath(); ctx.moveTo(-7, 6); ctx.lineTo(-9, -5); ctx.lineTo(9, -5); ctx.lineTo(7, 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#2d7d4f"; ctx.lineWidth = 2.6;
      for (var p = -2; p <= 2; p++) {
        ctx.beginPath(); ctx.moveTo(0, -5); ctx.quadraticCurveTo(p * 6, -18, p * 11, -13 + Math.abs(p) * 2); ctx.stroke();
      }
    } else if (id === "geo_frame") {
      ctx.fillStyle = "#7a4e26";
      ctx.fillRect(-11, -18, 22, 22);
      ctx.fillStyle = "#196953";
      ctx.fillRect(-8, -15, 16, 16);
      // 8-point geometric star (no text)
      ctx.strokeStyle = "#f2cf70"; ctx.lineWidth = 1.3;
      ctx.strokeRect(-4.5, -11.5, 9, 9);
      ctx.save(); ctx.translate(0, -7); ctx.rotate(Math.PI / 4); ctx.strokeRect(-4.5, -4.5, 9, 9); ctx.restore();
    } else if (id === "tea_tray") {
      ctx.fillStyle = "#d9b057";
      ctx.beginPath(); ctx.ellipse(0, 3, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#218064";
      ctx.beginPath(); ctx.arc(-3, -2, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6c391b"; // dates
      ctx.beginPath(); ctx.arc(5, 2, 2.2, 0, Math.PI * 2); ctx.arc(8, 3, 2, 0, Math.PI * 2); ctx.fill();
    } else if (id === "spice_rack") {
      ctx.fillStyle = "#8a562d"; ctx.fillRect(-12, -10, 24, 5);
      var cols = ["#d9534f", "#e6b84c", "#5cb85c", "#c97a3d"];
      for (var s = 0; s < 4; s++) {
        ctx.fillStyle = cols[s];
        ctx.fillRect(-10 + s * 5.5, -17, 4, 7);
      }
    } else if (id === "espresso") {
      ctx.fillStyle = "#3a3f45"; ctx.fillRect(-9, -12, 18, 17);
      ctx.fillStyle = "#d4af37"; ctx.fillRect(-7, -10, 14, 4);
      ctx.fillStyle = "#f5efe2"; ctx.fillRect(-3, -2, 6, 6);
    } else if (id === "bookshelf") {
      ctx.fillStyle = "#7c4b27"; ctx.fillRect(-12, -24, 24, 30);
      var bcols = ["#1d7a5f", "#d4af37", "#2b5f9e", "#b85c5c", "#5f7d58"];
      for (var r = 0; r < 2; r++) {
        for (var b = 0; b < 5; b++) {
          ctx.fillStyle = bcols[(b + r * 2) % bcols.length];
          ctx.fillRect(-10 + b * 4, -21 + r * 12, 3.2, 9);
        }
      }
    } else if (id === "study_setup") {
      ctx.fillStyle = "#2b323b"; ctx.fillRect(-10, -14, 20, 13);
      ctx.fillStyle = "#39b59a"; ctx.fillRect(-8, -12, 16, 9);
      ctx.fillStyle = "#9aa5b1"; ctx.fillRect(-4, -1, 8, 3);
    } else if (id === "bakhoor") {
      ctx.fillStyle = "#d4af37";
      ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(-4, -4); ctx.lineTo(4, -4); ctx.lineTo(6, 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,248,225,0.65)"; ctx.lineWidth = 1.6;
      var sway = Math.sin(t * 2.5) * 3;
      ctx.beginPath(); ctx.moveTo(0, -5); ctx.quadraticCurveTo(sway, -13, -sway * 0.7, -21); ctx.stroke();
    } else if (id === "cozy_sofa") {
      ctx.fillStyle = "#e8dcc4";
      ctx.beginPath(); ctx.roundRect(-16, -8, 32, 14, 5); ctx.fill();
      ctx.fillStyle = "#1d7a5f";
      ctx.beginPath(); ctx.roundRect(-12, -13, 10, 8, 3); ctx.roundRect(2, -13, 10, 8, 3); ctx.fill();
    } else if (id === "dining_tbl") {
      ctx.fillStyle = "#8a562d";
      ctx.beginPath(); ctx.ellipse(0, -2, 18, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f7f1e3";
      ctx.beginPath(); ctx.arc(-6, -3, 3, 0, Math.PI * 2); ctx.arc(6, -3, 3, 0, Math.PI * 2); ctx.arc(0, -1, 3.5, 0, Math.PI * 2); ctx.fill();
    } else if (id === "ramadan_arc") {
      ctx.strokeStyle = "#f1c75b"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-36, -6); ctx.quadraticCurveTo(0, 10, 36, -6); ctx.stroke();
      for (var k = -2; k <= 2; k++) {
        var gx = k * 14, gy = 2 - Math.abs(k) * 2.5;
        ctx.fillStyle = (k % 2 === 0) ? "#ffe28a" : "#34c79a";
        ctx.beginPath(); ctx.arc(gx, gy + 4, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (id === "baby_crib") {
      // Cozy wooden crib
      ctx.fillStyle = "#b57c47";
      ctx.beginPath(); ctx.roundRect(-15, -10, 30, 16, 4); ctx.fill();
      ctx.fillStyle = "#fbf6ea";
      ctx.beginPath(); ctx.roundRect(-12, -8, 24, 11, 3); ctx.fill();
      // Crib rails
      ctx.strokeStyle = "#8c592b"; ctx.lineWidth = 1.6;
      for (var bx = -10; bx <= 10; bx += 5) {
        ctx.beginPath(); ctx.moveTo(bx, -10); ctx.lineTo(bx, 5); ctx.stroke();
      }
      // If baby is welcomed, draw cozy 100% FACELESS swaddled baby sleeping peacefully
      if (hasBaby) {
        var bBob = Math.sin(t * 2.4) * 0.9;
        // Swaddle blanket
        ctx.fillStyle = "#9ad8c6";
        ctx.beginPath(); ctx.ellipse(2, -2 + bBob, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
        // Smooth faceless baby head (ZERO eyes/mouth!)
        ctx.fillStyle = "#f2cfb1";
        ctx.beginPath(); ctx.arc(-6, -3 + bBob, 4.5, 0, Math.PI * 2); ctx.fill();
        // Tiny baby cap
        ctx.fillStyle = "#f9f1df";
        ctx.beginPath(); ctx.arc(-7, -4 + bBob, 4.2, Math.PI * 0.85, Math.PI * 1.9); ctx.fill();
      }
    } else if (id === "fountain") {
      ctx.fillStyle = "#e8dcc4";
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2bb8a8";
      ctx.beginPath(); ctx.ellipse(0, 1, 12, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      var r1 = 3 + ((t * 8) % 8);
      ctx.strokeStyle = "rgba(255,255,255," + (1 - r1 / 11).toFixed(2) + ")";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 1, r1, r1 * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.restore();
  }

  // 100% FACELESS Cozy Stylized 3D-Shaded Character Renderer (v10 global identity upgrade)
  // STRICTLY ZERO eyes, ZERO eyebrows, ZERO nose, ZERO mouth on every character!
  function findById(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function rgba(hex, a) {
    if (!hex || hex[0] !== "#" || hex.length !== 7) return "rgba(0,0,0," + a + ")";
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }
  function skinOf(id) { return findById(D.SKINS || [], id) || (D.SKINS && D.SKINS[1]) || { base: "#efc7a4", light: "#fbe0c6", shadow: "#d6a27e", deep: "#b9845f", cheek: "#e58a78" }; }

  // Soft tapered jawline & chin curve (natural portrait contour, still fully blank)
  function facePath(ctx, hy, fw) {
    ctx.beginPath();
    ctx.moveTo(0, hy - 11.4);
    ctx.bezierCurveTo(fw * 0.64, hy - 11.6, fw, hy - 9.2, fw, hy - 3.4);
    ctx.bezierCurveTo(fw, hy + 2.4, fw * 0.86, hy + 6.6, fw * 0.52, hy + 9.7);
    ctx.quadraticCurveTo(fw * 0.24, hy + 11.9, 0, hy + 12.1);
    ctx.quadraticCurveTo(-fw * 0.24, hy + 11.9, -fw * 0.52, hy + 9.7);
    ctx.bezierCurveTo(-fw * 0.86, hy + 6.6, -fw, hy + 2.4, -fw, hy - 3.4);
    ctx.bezierCurveTo(-fw, hy - 9.2, -fw * 0.64, hy - 11.6, 0, hy - 11.4);
    ctx.closePath();
  }

  function drawFace(ctx, hy, fw, sk, coverTop) {
    // directional 3D shading: light from upper-left
    var g = ctx.createRadialGradient(-fw * 0.34, hy - 5.2, 1.2, 0, hy + 0.6, fw * 1.55);
    g.addColorStop(0, sk.light);
    g.addColorStop(0.48, sk.base);
    g.addColorStop(0.84, sk.shadow);
    g.addColorStop(1, sk.deep);
    facePath(ctx, hy, fw);
    ctx.fillStyle = g;
    ctx.fill();

    ctx.save();
    facePath(ctx, hy, fw);
    ctx.clip();
    // forehead / cheek soft highlight
    var hl = ctx.createRadialGradient(-fw * 0.3, hy - 6, 0.5, -fw * 0.3, hy - 6, fw * 0.95);
    hl.addColorStop(0, rgba(sk.light, 0.75));
    hl.addColorStop(1, rgba(sk.light, 0));
    ctx.fillStyle = hl;
    ctx.fillRect(-fw - 1, hy - 13, fw * 2 + 2, 27);
    // gentle shadow along the jaw & chin underside
    var jw = ctx.createLinearGradient(0, hy + 5, 0, hy + 12.4);
    jw.addColorStop(0, rgba(sk.deep, 0));
    jw.addColorStop(1, rgba(sk.deep, 0.42));
    ctx.fillStyle = jw;
    ctx.fillRect(-fw - 1, hy + 4.5, fw * 2 + 2, 9);
    // shadow cast by the hijab / headwear rim
    var rimY = coverTop != null ? coverTop : hy - 6.2;
    var rm = ctx.createLinearGradient(0, rimY - 0.5, 0, rimY + 4.2);
    rm.addColorStop(0, rgba(sk.deep, 0.46));
    rm.addColorStop(1, rgba(sk.deep, 0));
    ctx.fillStyle = rm;
    ctx.fillRect(-fw - 1, rimY - 0.5, fw * 2 + 2, 5);
    // super soft cheek warmth
    [-1, 1].forEach(function (s) {
      var cx = s * fw * 0.56, cy = hy + 3.4;
      var ck = ctx.createRadialGradient(cx, cy, 0.3, cx, cy, fw * 0.36);
      ck.addColorStop(0, rgba(sk.cheek, 0.30));
      ck.addColorStop(1, rgba(sk.cheek, 0));
      ctx.fillStyle = ck;
      ctx.beginPath(); ctx.arc(cx, cy, fw * 0.36, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  // Male beard follows the jawline cleanly — no mouth drawn anywhere
  function drawBeard(ctx, hy, fw, style) {
    if (!style || style === "none") return;
    var dark = "#2e221b", mid = "#3d2d23";
    ctx.save();
    facePath(ctx, hy, fw);
    ctx.clip();
    if (style === "trim") {
      ctx.strokeStyle = rgba(mid, 0.62);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-fw * 0.92, hy + 2.4);
      ctx.bezierCurveTo(-fw * 0.86, hy + 8.2, -fw * 0.42, hy + 11.8, 0, hy + 12.0);
      ctx.bezierCurveTo(fw * 0.42, hy + 11.8, fw * 0.86, hy + 8.2, fw * 0.92, hy + 2.4);
      ctx.stroke();
      // soft chin patch (below where a mouth would be — left blank)
      ctx.fillStyle = rgba(mid, 0.5);
      ctx.beginPath(); ctx.ellipse(0, hy + 10.4, 2.6, 1.5, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      var top = style === "full" ? hy + 3.6 : hy + 5.2;
      var bg = ctx.createLinearGradient(0, top, 0, hy + 12.4);
      bg.addColorStop(0, mid);
      bg.addColorStop(1, dark);
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(-fw - 1, top + 1.2);
      ctx.quadraticCurveTo(-fw * 0.7, top - 1.4, -fw * 0.36, top + 0.4);
      ctx.quadraticCurveTo(0, top + 1.8, fw * 0.36, top + 0.4);
      ctx.quadraticCurveTo(fw * 0.7, top - 1.4, fw + 1, top + 1.2);
      ctx.lineTo(fw + 1, hy + 13.5);
      ctx.lineTo(-fw - 1, hy + 13.5);
      ctx.closePath();
      ctx.fill();
      if (style === "full") {
        // fuller beard extends below the chin
        ctx.fillStyle = dark;
        ctx.beginPath();
        ctx.moveTo(-fw * 0.72, hy + 9.5);
        ctx.quadraticCurveTo(-fw * 0.5, hy + 16.5, 0, hy + 17.2);
        ctx.quadraticCurveTo(fw * 0.5, hy + 16.5, fw * 0.72, hy + 9.5);
        ctx.closePath();
        ctx.fill();
      }
      // fine beard texture lines
      ctx.strokeStyle = "rgba(255,230,200,0.10)";
      ctx.lineWidth = 0.6;
      for (var i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(i * 2.4, top + 2); ctx.lineTo(i * 2.1, hy + 12 + (style === "full" ? 3 : 0)); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Glasses sit across the upper face contour — frames only, no eyes
  function drawGlasses(ctx, hy, fw, style) {
    if (!style || style === "none") return;
    var gy = hy - 1.2;
    ctx.save();
    if (style === "round") {
      ctx.strokeStyle = "#e2b84f";
      ctx.lineWidth = 1.15;
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      [-1, 1].forEach(function (s) {
        ctx.beginPath(); ctx.arc(s * fw * 0.46, gy, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.beginPath(); ctx.moveTo(-fw * 0.46 + 3.5, gy - 0.6); ctx.quadraticCurveTo(0, gy - 2.2, fw * 0.46 - 3.5, gy - 0.6); ctx.stroke();
      ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-fw * 0.46 - 3.5, gy - 0.4); ctx.lineTo(-fw - 0.6, gy - 1.6); ctx.moveTo(fw * 0.46 + 3.5, gy - 0.4); ctx.lineTo(fw + 0.6, gy - 1.6); ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(28, 30, 34, 0.22)";
      ctx.strokeStyle = "#1d1f23";
      ctx.lineWidth = 1.5;
      [-1, 1].forEach(function (s) {
        ctx.beginPath(); ctx.roundRect(s * fw * 0.46 - 3.9, gy - 3, 7.8, 6, 1.8); ctx.fill(); ctx.stroke();
      });
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-fw * 0.46 + 3.9, gy - 1.4); ctx.lineTo(fw * 0.46 - 3.9, gy - 1.4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-fw * 0.46 - 3.9, gy - 1.2); ctx.lineTo(-fw - 0.6, gy - 2.2); ctx.moveTo(fw * 0.46 + 3.9, gy - 1.2); ctx.lineTo(fw + 0.6, gy - 2.2); ctx.stroke();
    }
    ctx.restore();
  }

  // Female hijab accent pinned delicately on the drape
  function drawAccent(ctx, hy, style) {
    if (!style || style === "none") return;
    ctx.save();
    if (style === "pearl") {
      [[8.6, hy + 11.2], [10.4, hy + 13.4], [8.2, hy + 15.4]].forEach(function (p, i) {
        var pg = ctx.createRadialGradient(p[0] - 0.5, p[1] - 0.6, 0.2, p[0], p[1], 1.7);
        pg.addColorStop(0, "#ffffff"); pg.addColorStop(1, "#d9d2c4");
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.arc(p[0], p[1], i === 1 ? 1.7 : 1.45, 0, Math.PI * 2); ctx.fill();
      });
    } else if (style === "crescent") {
      var cx = 9.6, cy = hy + 13.2;
      ctx.fillStyle = "#f1c75b";
      ctx.beginPath(); ctx.arc(cx, cy, 3.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1d7a5f";
      ctx.beginPath(); ctx.arc(cx - 1.1, cy - 0.6, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#b8862c"; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.arc(cx, cy, 3.1, 0, Math.PI * 2); ctx.stroke();
    } else if (style === "blossom") {
      var bx = 9.8, by = hy + 12.8;
      ctx.fillStyle = "#f4a9bf";
      for (var k = 0; k < 5; k++) {
        var a = k * Math.PI * 2 / 5 - Math.PI / 2;
        ctx.beginPath(); ctx.ellipse(bx + Math.cos(a) * 1.9, by + Math.sin(a) * 1.9, 1.5, 1.1, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f6d36b";
      ctx.beginPath(); ctx.arc(bx, by, 1.05, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function bodyPath(ctx, gender) {
    ctx.beginPath();
    if (gender === "f") {
      ctx.moveTo(-9, -31);
      ctx.quadraticCurveTo(-15, -14, -14, 0);
      ctx.quadraticCurveTo(0, 3, 14, 0);
      ctx.quadraticCurveTo(15, -14, 9, -31);
    } else {
      ctx.moveTo(-10, -31);
      ctx.quadraticCurveTo(-13, -15, -11, 0);
      ctx.quadraticCurveTo(0, 2, 11, 0);
      ctx.quadraticCurveTo(13, -15, 10, -31);
    }
    ctx.closePath();
  }

  function dots(ctx, pts, r, col) { ctx.fillStyle = col; pts.forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, Math.PI * 2); ctx.fill(); }); }

  // Outfit details — each global modest outfit gets its own authentic silhouette / pattern
  function drawOutfit(ctx, gender, style, bodyCol, accCol, sk) {
    ctx.save();
    if (style === "jamdani") {
      // saree skirt pleats + diagonal anchal (pallu) drape with woven gold motifs
      ctx.strokeStyle = rgba("#0d3f31", 0.55); ctx.lineWidth = 0.8;
      for (var p = -3; p <= 3; p++) { ctx.beginPath(); ctx.moveTo(p * 2.2, -14); ctx.lineTo(p * 3.6, 1.5); ctx.stroke(); }
      ctx.fillStyle = accCol; ctx.fillRect(-14.2, -2.4, 28.4, 2.2);
      ctx.save(); bodyPath(ctx, "f"); ctx.clip();
      var dg = ctx.createLinearGradient(10, -31, -12, 2);
      dg.addColorStop(0, "#23936f"); dg.addColorStop(1, "#15604a");
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(9.5, -31.5); ctx.lineTo(12.5, -29); ctx.lineTo(-4, 2.5); ctx.lineTo(-12, 2.5); ctx.lineTo(-14.5, -3); ctx.lineTo(4.5, -30.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(9.5, -31.5); ctx.lineTo(-12, 2.5); ctx.stroke();
      dots(ctx, [[3.5, -22], [-0.5, -16], [-4.5, -10], [-8.2, -4]], 0.9, accCol);
      ctx.restore();
    } else if (style === "batik") {
      ctx.save(); bodyPath(ctx, "f"); ctx.clip();
      ctx.strokeStyle = rgba(accCol, 0.85); ctx.lineWidth = 0.9;
      for (var r = 0; r < 4; r++) for (var c = -2; c <= 2; c++) {
        var bx = c * 5.2 + (r % 2) * 2.6, by = -25 + r * 6.2;
        ctx.beginPath(); ctx.moveTo(bx, by - 2.2); ctx.lineTo(bx + 2, by); ctx.lineTo(bx, by + 2.2); ctx.lineTo(bx - 2, by); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = rgba("#f3d58a", 0.55); ctx.beginPath(); ctx.arc(bx, by, 0.55, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-12.5, -2.2); ctx.quadraticCurveTo(0, 0, 12.5, -2.2); ctx.stroke();
    } else if (style === "kurung") {
      // long modest blouse over skirt, scalloped hem
      ctx.fillStyle = shadeHex(bodyCol, -18);
      ctx.beginPath(); ctx.moveTo(-12.6, -12); ctx.quadraticCurveTo(0, -9.5, 12.6, -12); ctx.lineTo(14, 0); ctx.quadraticCurveTo(0, 3, -14, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = accCol;
      ctx.beginPath();
      for (var s = -6; s <= 6; s++) { var sx = s * 2.05; ctx.arc(sx, -11 + Math.abs(s) * -0.18 + 0.2, 1.15, 0, Math.PI); }
      ctx.fill();
      ctx.strokeStyle = accCol; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -24); ctx.stroke();
      dots(ctx, [[0, -28.5], [0, -26]], 0.7, "#fff4d6");
    } else if (style === "kameez_f") {
      // embroidered tunic + loose shalwar hint + flowing dupatta
      ctx.fillStyle = "#f3ead6";
      ctx.beginPath(); ctx.moveTo(-7.5, -3); ctx.lineTo(-6.5, 1.2); ctx.lineTo(-2, 0.6); ctx.lineTo(0, -2); ctx.lineTo(2, 0.6); ctx.lineTo(6.5, 1.2); ctx.lineTo(7.5, -3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = shadeHex(bodyCol, -10);
      ctx.beginPath(); ctx.moveTo(-9, -31); ctx.quadraticCurveTo(-13, -18, -12.2, -6); ctx.lineTo(12.2, -6); ctx.quadraticCurveTo(13, -18, 9, -31); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-3.2, -30.5); ctx.lineTo(-3.2, -24); ctx.quadraticCurveTo(0, -22, 3.2, -24); ctx.lineTo(3.2, -30.5); ctx.stroke();
      dots(ctx, [[-6, -20], [-2, -18], [2, -18], [6, -20], [-4, -13], [0, -12], [4, -13], [-7, -8.5], [0, -8], [7, -8.5]], 0.75, accCol);
      ctx.fillStyle = rgba("#f6d98a", 0.9);
      ctx.beginPath(); ctx.moveTo(-10.5, -30.5); ctx.quadraticCurveTo(-15.5, -20, -14.2, -4); ctx.lineTo(-10.6, -4.5); ctx.quadraticCurveTo(-11.6, -19, -7.4, -29.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = bodyCol; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(-14.2, -6.5); ctx.lineTo(-10.8, -6.8); ctx.stroke();
    } else if (style === "hanbok_f") {
      // cream jeogori jacket + full sage/rose chima skirt + goreum ribbon
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.moveTo(-8.5, -21); ctx.quadraticCurveTo(-15.5, -10, -16, 1); ctx.quadraticCurveTo(0, 4, 16, 1); ctx.quadraticCurveTo(15.5, -10, 8.5, -21); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba("#ffffff", 0.28); ctx.lineWidth = 0.8;
      for (var f = -2; f <= 2; f++) { ctx.beginPath(); ctx.moveTo(f * 3, -19); ctx.quadraticCurveTo(f * 5, -8, f * 6, 2); ctx.stroke(); }
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.moveTo(-9, -31); ctx.quadraticCurveTo(-12.5, -26, -11.5, -19.5); ctx.quadraticCurveTo(0, -18, 11.5, -19.5); ctx.quadraticCurveTo(12.5, -26, 9, -31); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#d98ca3"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-5, -30.5); ctx.lineTo(0, -24); ctx.lineTo(5.5, -30.8); ctx.stroke();
      ctx.fillStyle = "#c94f6d";
      ctx.beginPath(); ctx.moveTo(-0.6, -23.5); ctx.lineTo(-3.4, -17.5); ctx.lineTo(-1.2, -18.2); ctx.lineTo(-0.4, -23.2); ctx.moveTo(0.6, -23.5); ctx.lineTo(1.6, -16.5); ctx.lineTo(3, -17.4); ctx.lineTo(1.2, -23.4); ctx.fill();
    } else if (style === "caftan") {
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 1); ctx.stroke();
      ctx.lineWidth = 1.1;
      for (var q = -26; q <= -6; q += 5) { ctx.beginPath(); ctx.moveTo(-2.4, q); ctx.lineTo(0, q + 2); ctx.lineTo(2.4, q); ctx.stroke(); }
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-9.5, -18.5); ctx.lineTo(9.5, -18.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-12.5, -2.2); ctx.quadraticCurveTo(0, 0, 12.5, -2.2); ctx.stroke();
    } else if (style === "eid" || style === "bisht" || style === "kaftan" || style === "abaya") {
      ctx.strokeStyle = accCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-12, -2); ctx.quadraticCurveTo(0, 0, 12, -2); ctx.stroke();
      if (style === "eid") dots(ctx, [[-5, -24], [5, -24], [-6, -14], [6, -14], [-6, -7], [6, -7]], 0.8, accCol);
      if (style === "bisht") { ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-8.5, -30.5); ctx.lineTo(-7.5, 0); ctx.moveTo(8.5, -30.5); ctx.lineTo(7.5, 0); ctx.stroke(); }
    } else if (style === "panjabi") {
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(0, -29.8, 4.2, 1.8, 0, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, -20); ctx.stroke();
      dots(ctx, [[-1.8, -26.5], [1.8, -26.5], [-1.8, -23.5], [1.8, -23.5]], 0.6, accCol);
      ctx.strokeStyle = rgba(accCol, 0.7); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-10.8, -2.2); ctx.lineTo(10.8, -2.2); ctx.stroke();
      ctx.fillStyle = shadeHex(bodyCol, -14); ctx.fillRect(-6, -1.5, 4.4, 2.2); ctx.fillRect(1.6, -1.5, 4.4, 2.2);
    } else if (style === "koko") {
      ctx.fillStyle = shadeHex(bodyCol, -10);
      ctx.beginPath(); ctx.roundRect(-4.6, -31.6, 9.2, 3.2, 1.2); ctx.fill();
      ctx.strokeStyle = accCol; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.strokeStyle = shadeHex(bodyCol, -30); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(0, -28.4); ctx.lineTo(0, -17); ctx.stroke();
      dots(ctx, [[0, -26.5], [0, -23.5], [0, -20.5]], 0.7, accCol);
      ctx.fillStyle = rgba(accCol, 0.55);
      ctx.fillRect(-8.5, -15.5, 5.2, 4.6);
      ctx.strokeStyle = accCol; ctx.lineWidth = 0.7; ctx.strokeRect(-8.5, -15.5, 5.2, 4.6);
    } else if (style === "melayu") {
      // Baju Melayu tunic + woven gold sampin sash at the waist
      ctx.strokeStyle = accCol; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(0, -30.5); ctx.lineTo(0, -24); ctx.stroke();
      dots(ctx, [[0, -28.8], [0, -26.4]], 0.65, accCol);
      ctx.fillStyle = shadeHex(bodyCol, -12);
      ctx.beginPath(); ctx.moveTo(-11.8, -13); ctx.quadraticCurveTo(-13, -2, -11, 0); ctx.lineTo(11, 0); ctx.quadraticCurveTo(13, -2, 11.8, -13); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#d8ad4e";
      ctx.fillRect(-12.4, -18.5, 24.8, 7.2);
      ctx.strokeStyle = "#8f6a1f"; ctx.lineWidth = 0.6;
      for (var m = -11; m <= 11; m += 2.6) { ctx.beginPath(); ctx.moveTo(m, -18.5); ctx.lineTo(m + 1.6, -11.3); ctx.stroke(); }
      ctx.strokeStyle = "#f4dc92"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-12.4, -17.4); ctx.lineTo(12.4, -17.4); ctx.moveTo(-12.4, -12.4); ctx.lineTo(12.4, -12.4); ctx.stroke();
    } else if (style === "kameez_m") {
      ctx.fillStyle = "#2f3b4f";
      ctx.beginPath(); ctx.moveTo(-9.6, -30.8); ctx.lineTo(-8.4, -8); ctx.lineTo(-3.2, -8); ctx.lineTo(-2.4, -25); ctx.lineTo(0, -21.5); ctx.lineTo(2.4, -25); ctx.lineTo(3.2, -8); ctx.lineTo(8.4, -8); ctx.lineTo(9.6, -30.8); ctx.quadraticCurveTo(0, -28.5, -9.6, -30.8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accCol; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-2.6, -25.5); ctx.lineTo(0, -22); ctx.lineTo(2.6, -25.5); ctx.stroke();
      dots(ctx, [[-5.6, -20], [5.6, -20], [-5.6, -15], [5.6, -15]], 0.6, accCol);
      ctx.fillStyle = shadeHex(bodyCol, -12); ctx.fillRect(-6.5, -2, 5, 2.6); ctx.fillRect(1.5, -2, 5, 2.6);
    } else if (style === "hanbok_m") {
      // modern durumagi overcoat with ivory collar & ribbon tie
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.moveTo(-10, -31); ctx.lineTo(-12.4, 0); ctx.lineTo(12.4, 0); ctx.lineTo(10, -31); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba("#000000", 0.22); ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(0, 0); ctx.stroke();
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.moveTo(-5.2, -31.2); ctx.lineTo(0, -24.5); ctx.lineTo(5.2, -31.2); ctx.lineTo(3.4, -31.6); ctx.lineTo(0, -27.4); ctx.lineTo(-3.4, -31.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3a4a6b";
      ctx.beginPath(); ctx.moveTo(-1, -24.5); ctx.lineTo(-4.2, -20.5); ctx.lineTo(-2.6, -20); ctx.lineTo(0.4, -24); ctx.moveTo(1, -24.5); ctx.lineTo(3.6, -19.5); ctx.lineTo(4.8, -20.4); ctx.lineTo(1.6, -24.4); ctx.fill();
    } else if (style === "djellaba") {
      // hood resting behind the shoulders
      ctx.fillStyle = shadeHex(bodyCol, -16);
      ctx.beginPath(); ctx.moveTo(-8.5, -31.5); ctx.quadraticCurveTo(0, -24.5, 8.5, -31.5); ctx.quadraticCurveTo(11, -28, 9.5, -25.5); ctx.quadraticCurveTo(0, -21.5, -9.5, -25.5); ctx.quadraticCurveTo(-11, -28, -8.5, -31.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(0, -27); ctx.lineTo(0, -14); ctx.stroke();
      for (var d = -25; d <= -16; d += 3) { ctx.beginPath(); ctx.moveTo(-1.8, d); ctx.lineTo(1.8, d); ctx.stroke(); }
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-11.5, -2); ctx.quadraticCurveTo(0, -0.2, 11.5, -2); ctx.stroke();
    } else if (style === "blazer" || style === "casual") {
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.moveTo(-4, -31); ctx.lineTo(0, -21); ctx.lineTo(4, -31); ctx.closePath(); ctx.fill();
      if (style === "blazer") { ctx.strokeStyle = shadeHex(bodyCol, -30); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-4.5, -30); ctx.lineTo(-2, -18); ctx.lineTo(-3.5, 0); ctx.moveTo(4.5, -30); ctx.lineTo(2, -18); ctx.lineTo(3.5, 0); ctx.stroke(); }
    } else if (style === "apron") {
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.roundRect(-7, -24, 14, 21, 3); ctx.fill();
    } else if (style === "dress" || style === "tunic") {
      ctx.fillStyle = accCol;
      ctx.fillRect(-11, -17, 22, 3);
    } else if (style === "hoodie") {
      ctx.strokeStyle = accCol; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-2, -28); ctx.lineTo(-2.4, -22); ctx.moveTo(2, -28); ctx.lineTo(2.4, -22); ctx.stroke();
    }
    ctx.restore();
  }

  function drawCharacter(ctx, opts) {
    var x = opts.x, y = opts.y, scale = opts.scale || 1;
    var gender = opts.gender || "f";
    var headItem = opts.headItem;
    var outfitItem = opts.outfitItem;
    var walking = !!opts.walking;
    var action = opts.action || "idle";
    var t = opts.t || 0;
    var isPlayer = !!opts.isPlayer;
    var progress = opts.progress || 0;
    var bubble = opts.bubble || "";
    var sk = skinOf(opts.skin);
    var glasses = opts.glasses || "none";
    var beard = gender === "m" ? (opts.beard || "none") : "none";
    var accent = gender === "f" ? (opts.accent || "none") : "none";

    var bob = walking ? Math.abs(Math.sin(t * 10)) * 3.8 : Math.sin(t * 2.4) * 1.2;
    var stepL = walking ? Math.sin(t * 10) * 3.5 : 0;
    var stepR = -stepL;
    var prayDip = (action === "pray") ? (0.5 + 0.5 * Math.sin(t * 2.2)) * 7 : 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = "rgba(18, 12, 6, 0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 15, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (action === "pray") {
      var ag = ctx.createRadialGradient(0, -18, 4, 0, -18, 34);
      ag.addColorStop(0, "rgba(52, 211, 153, 0.34)");
      ag.addColorStop(0.6, "rgba(246, 204, 88, 0.16)");
      ag.addColorStop(1, "rgba(246, 204, 88, 0)");
      ctx.fillStyle = ag;
      ctx.beginPath(); ctx.arc(0, -18, 34, 0, Math.PI * 2); ctx.fill();
    }

    ctx.translate(0, -bob + prayDip * 0.4);

    ctx.fillStyle = "#4d382a";
    ctx.beginPath();
    ctx.ellipse(-5, 1 + stepL * 0.3, 4.2, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(5, 1 + stepR * 0.3, 4.2, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    var bodyCol = outfitItem ? outfitItem.color : (gender === "f" ? "#23363b" : "#f4efe4");
    var accCol = outfitItem ? outfitItem.accent : "#d4af37";
    var style = outfitItem ? outfitItem.style : (gender === "f" ? "abaya" : "thobe");

    var bg = ctx.createLinearGradient(-14, -34, 14, 2);
    bg.addColorStop(0, shadeHex(bodyCol, 10));
    bg.addColorStop(0.55, bodyCol);
    bg.addColorStop(1, shadeHex(bodyCol, -26));
    ctx.fillStyle = bg;
    bodyPath(ctx, gender);
    ctx.fill();

    drawOutfit(ctx, gender, style, bodyCol, accCol, sk);

    var armSwing = walking ? Math.sin(t * 10) * 2.5 : (action === "cook" ? Math.sin(t * 8) * 3 : 0);
    var sleeveCol = style === "hanbok_f" ? bodyCol : style === "kameez_m" ? bodyCol : bodyCol;
    ctx.fillStyle = sleeveCol;
    ctx.beginPath();
    ctx.ellipse(-12, -21 + armSwing * 0.4, 3.8, 7.5, 0.22, 0, Math.PI * 2);
    ctx.ellipse(12, -21 - armSwing * 0.4, 3.8, 7.5, -0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = sk.base;
    ctx.beginPath();
    ctx.arc(-13, -14 + armSwing * 0.4, 2.7, 0, Math.PI * 2);
    ctx.arc(13, -14 - armSwing * 0.4, 2.7, 0, Math.PI * 2);
    ctx.fill();

    // === HEAD (100% FACELESS — ZERO EYES, ZERO NOSE, ZERO MOUTH, ZERO FACIAL FEATURES) ===
    var headY = -43 + prayDip * 0.25;
    var hc = headItem ? headItem.color : (gender === "f" ? "#f5efe2" : "#f5f1e6");
    var hs = headItem ? headItem.shade : "#d4cbb8";
    var ht = headItem ? (headItem.trim || "#d4af37") : "#d4af37";
    var fw = gender === "f" ? 9.6 : 10.2;

    // Visible subtle neck with collar shadow
    var ng = ctx.createLinearGradient(-4, 0, 4, 0);
    ng.addColorStop(0, sk.shadow); ng.addColorStop(0.5, sk.base); ng.addColorStop(1, sk.shadow);
    ctx.fillStyle = ng;
    ctx.beginPath(); ctx.roundRect(-3.8, headY + 8, 7.6, 9, 2); ctx.fill();
    var cs = ctx.createLinearGradient(0, headY + 9.5, 0, headY + 14);
    cs.addColorStop(0, rgba(sk.deep, 0.55)); cs.addColorStop(1, rgba(sk.deep, 0));
    ctx.fillStyle = cs;
    ctx.fillRect(-3.8, headY + 9.5, 7.6, 4.5);

    if (gender === "f") {
      var hg = ctx.createLinearGradient(-15, headY - 14, 15, headY + 20);
      hg.addColorStop(0, shadeHex(hc, 8));
      hg.addColorStop(0.6, hc);
      hg.addColorStop(1, hs);
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(0, headY, 14.8, Math.PI * 0.9, Math.PI * 2.1);
      ctx.quadraticCurveTo(16.4, headY + 12, 12.4, headY + 20.5);
      ctx.quadraticCurveTo(0, headY + 24.5, -12.4, headY + 20.5);
      ctx.quadraticCurveTo(-16.4, headY + 12, -14.8, headY);
      ctx.closePath();
      ctx.fill();
      // soft fold shading on the drape
      ctx.strokeStyle = rgba(hs, 0.55); ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-12.5, headY + 12); ctx.quadraticCurveTo(-11, headY + 18, -7, headY + 21.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12.5, headY + 12); ctx.quadraticCurveTo(11, headY + 18, 7, headY + 21.5); ctx.stroke();

      drawFace(ctx, headY, fw, sk, headY - 7.6);

      // Front hijab wrap framing the face + subtle trim
      ctx.strokeStyle = hc;
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(0, headY - 0.4, 11.2, Math.PI * 0.86, Math.PI * 2.14);
      ctx.stroke();
      ctx.strokeStyle = rgba(hs, 0.7); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(0, headY - 0.4, 9.6, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();

      var cg = ctx.createLinearGradient(0, headY + 7, 0, headY + 20);
      cg.addColorStop(0, hc); cg.addColorStop(1, hs);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(-10.6, headY + 7.4);
      ctx.quadraticCurveTo(-5.5, headY + 12.6, 0, headY + 13.2);
      ctx.quadraticCurveTo(5.5, headY + 12.6, 10.6, headY + 7.4);
      ctx.quadraticCurveTo(11.2, headY + 18, 0, headY + 20.4);
      ctx.quadraticCurveTo(-11.2, headY + 18, -10.6, headY + 7.4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = ht;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-9, headY + 16.4); ctx.quadraticCurveTo(0, headY + 20.2, 9, headY + 16.4);
      ctx.stroke();

      drawGlasses(ctx, headY, fw, glasses);
      drawAccent(ctx, headY, accent);
    } else {
      // subtle ears for a natural head contour (no facial features)
      ctx.fillStyle = sk.shadow;
      ctx.beginPath(); ctx.ellipse(-fw - 0.4, headY + 1.2, 1.7, 2.6, 0, 0, Math.PI * 2); ctx.ellipse(fw + 0.4, headY + 1.2, 1.7, 2.6, 0, 0, Math.PI * 2); ctx.fill();

      var hStyle = headItem ? headItem.style : "kufi";
      drawFace(ctx, headY, fw, sk, hStyle === "hair" ? headY - 6.4 : headY - 6.8);
      drawBeard(ctx, headY, fw, beard);
      // full beard hangs below chin: draw lower part outside clip
      if (beard === "full") {
        ctx.fillStyle = "#2e221b";
        ctx.beginPath();
        ctx.moveTo(-fw * 0.66, headY + 10.2);
        ctx.quadraticCurveTo(-fw * 0.46, headY + 16.4, 0, headY + 17.0);
        ctx.quadraticCurveTo(fw * 0.46, headY + 16.4, fw * 0.66, headY + 10.2);
        ctx.closePath(); ctx.fill();
      }

      if (hStyle === "kufi") {
        var kg = ctx.createLinearGradient(-11, headY - 14, 11, headY - 3);
        kg.addColorStop(0, shadeHex(hc, 6)); kg.addColorStop(1, hs);
        ctx.fillStyle = kg;
        ctx.beginPath();
        ctx.arc(0, headY - 2, 11.2, Math.PI * 1.04, Math.PI * 1.96);
        ctx.lineTo(10.8, headY - 6);
        ctx.quadraticCurveTo(0, headY - 9, -10.8, headY - 6);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = hs; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(-10.5, headY - 4); ctx.quadraticCurveTo(0, headY - 1, 10.5, headY - 4); ctx.stroke();
        if (headItem && headItem.id === "taqiyah") {
          dots(ctx, [[-5, headY - 9.5], [0, headY - 10.6], [5, headY - 9.5]], 0.7, "#f6e7c1");
        }
      } else if (hStyle === "peci") {
        // Indonesian / Malaysian black velvet peci / songkok
        var pg2 = ctx.createLinearGradient(-11, 0, 11, 0);
        pg2.addColorStop(0, "#34383d"); pg2.addColorStop(0.35, "#1b1d20"); pg2.addColorStop(1, "#0e0f11");
        ctx.fillStyle = pg2;
        ctx.beginPath();
        ctx.moveTo(-10.6, headY - 5.6);
        ctx.lineTo(-10.2, headY - 15.2);
        ctx.quadraticCurveTo(0, headY - 17.2, 10.2, headY - 15.2);
        ctx.lineTo(10.6, headY - 5.6);
        ctx.quadraticCurveTo(0, headY - 3.6, -10.6, headY - 5.6);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(-10.3, headY - 14.6); ctx.quadraticCurveTo(0, headY - 16.4, 10.3, headY - 14.6); ctx.stroke();
      } else if (hStyle === "jinnah") {
        // Pakistani Jinnah cap / Karakul — soft astrakhan texture with a gentle dip
        ctx.fillStyle = hc;
        ctx.beginPath();
        ctx.moveTo(-11, headY - 5.2);
        ctx.quadraticCurveTo(-11.6, headY - 14.5, -4, headY - 15.2);
        ctx.quadraticCurveTo(0, headY - 13.6, 4, headY - 15.2);
        ctx.quadraticCurveTo(11.6, headY - 14.5, 11, headY - 5.2);
        ctx.quadraticCurveTo(0, headY - 2.8, -11, headY - 5.2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = rgba(hs, 0.8);
        for (var jx = -8; jx <= 8; jx += 2.7) for (var jy = 0; jy < 2; jy++) {
          ctx.beginPath(); ctx.arc(jx + jy * 1.3, headY - 8 - jy * 3.2, 0.65, 0, Math.PI * 2); ctx.fill();
        }
      } else if (hStyle === "ghutra") {
        ctx.fillStyle = hc;
        ctx.beginPath();
        ctx.arc(0, headY - 1, 13, Math.PI * 0.95, Math.PI * 2.05);
        ctx.lineTo(13, headY + 14);
        ctx.lineTo(8, headY + 14);
        ctx.lineTo(9, headY);
        ctx.lineTo(-9, headY);
        ctx.lineTo(-8, headY + 14);
        ctx.lineTo(-13, headY + 14);
        ctx.closePath();
        ctx.fill();
        if (headItem && headItem.pattern === "shemagh") {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, headY - 1, 13, Math.PI * 0.95, Math.PI * 2.05);
          ctx.lineTo(13, headY + 14); ctx.lineTo(-13, headY + 14); ctx.closePath();
          ctx.clip();
          ctx.strokeStyle = rgba("#b3262e", 0.75); ctx.lineWidth = 0.9;
          for (var gx = -14; gx <= 14; gx += 3.2) { ctx.beginPath(); ctx.moveTo(gx, headY - 16); ctx.lineTo(gx + 6, headY + 15); ctx.stroke(); ctx.beginPath(); ctx.moveTo(gx, headY + 15); ctx.lineTo(gx + 6, headY - 16); ctx.stroke(); }
          ctx.restore();
        }
        ctx.strokeStyle = "#1c1e21"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.ellipse(0, headY - 8, 10.5, 3, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (hStyle === "turban") {
        ctx.fillStyle = hc;
        ctx.beginPath();
        ctx.ellipse(0, headY - 7, 13, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hs; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-10, headY - 9); ctx.quadraticCurveTo(0, headY - 13.5, 10, headY - 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-12, headY - 5.5); ctx.quadraticCurveTo(0, headY - 9.5, 12, headY - 8); ctx.stroke();
      } else {
        ctx.fillStyle = hc;
        ctx.beginPath();
        ctx.arc(0, headY - 2, 11.4, Math.PI * 0.98, Math.PI * 2.02);
        ctx.quadraticCurveTo(6, headY - 7.5, 2, headY - 5.6);
        ctx.quadraticCurveTo(-4, headY - 7.8, -11.4, headY - 2);
        ctx.fill();
      }
      drawGlasses(ctx, headY, fw, glasses);
    }

    if (action === "wudu") {
      for (var w = 0; w < 4; w++) {
        var wy = -20 - ((t * 28 + w * 9) % 24);
        var wx = Math.sin(t * 5 + w * 2) * 14;
        ctx.fillStyle = "rgba(96, 220, 240, 0.85)";
        ctx.beginPath(); ctx.arc(wx, wy, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    } else if (action === "cook") {
      for (var c = 0; c < 3; c++) {
        var cy = -24 - ((t * 20 + c * 10) % 22);
        var cx = 10 + Math.sin(t * 3 + c) * 5;
        ctx.fillStyle = "rgba(255, 245, 220, 0.65)";
        ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Glowing Emerald Sims Crescent Plumbob above the active player!
    if (isPlayer) {
      var py = headY - 26 + Math.sin(t * 3.4) * 3.2;
      var pg = ctx.createRadialGradient(0, py, 2, 0, py, 16);
      pg.addColorStop(0, "rgba(46, 232, 165, 0.55)");
      pg.addColorStop(1, "rgba(46, 232, 165, 0)");
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(0, py, 16, 0, Math.PI * 2); ctx.fill();

      // Faceted emerald plumbob diamond
      ctx.fillStyle = "#18c98e";
      ctx.beginPath(); ctx.moveTo(0, py - 11); ctx.lineTo(7, py); ctx.lineTo(0, py + 11); ctx.lineTo(-7, py); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#6ff5c3";
      ctx.beginPath(); ctx.moveTo(0, py - 11); ctx.lineTo(-7, py); ctx.lineTo(0, py + 1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#f5d778"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, py - 11); ctx.lineTo(7, py); ctx.lineTo(0, py + 11); ctx.lineTo(-7, py); ctx.closePath(); ctx.stroke();

      // Action progress ring around plumbob when busy
      if (progress > 0 && progress < 1) {
        ctx.strokeStyle = "rgba(255,255,255,0.28)";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, py, 15, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#f6cc58";
        ctx.beginPath(); ctx.arc(0, py, 15, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress); ctx.stroke();
      }
    }

    // Thought / Action Icon Bubble
    if (bubble) {
      var bx = 20, by = headY - 12 + Math.sin(t * 3) * 2;
      ctx.fillStyle = "rgba(255, 250, 238, 0.94)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = "13px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(bubble, bx, by + 1);
    }

    ctx.restore();
  }

  function shadeHex(hex, amt) {
    if (!hex || hex[0] !== "#" || hex.length !== 7) return "#222";
    var num = parseInt(hex.slice(1), 16);
    var r = Math.max(0, Math.min(255, (num >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amt));
    var b = Math.max(0, Math.min(255, (num & 0xff) + amt));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function drawHotspots(ctx, rect, house, hasBaby, t) {
    var keys = ["kitchen", "prayer", "bed", "desk"];
    if (hasBaby) keys.push("crib");
    var icons = { kitchen: "🍲", prayer: "🕌", bed: "🛏️", desk: "💼", crib: "👶" };
    var pulse = 0.5 + 0.5 * Math.sin(t * 2.8);

    keys.forEach(function (k) {
      var st = house.stations[k];
      if (!st) return;
      var sx = rect.x + st.x * rect.w;
      var sy = rect.y + st.y * rect.h;
      ctx.save();
      ctx.fillStyle = "rgba(246, 204, 88, " + (0.14 + pulse * 0.14).toFixed(2) + ")";
      ctx.strokeStyle = "rgba(255, 232, 160, " + (0.45 + pulse * 0.3).toFixed(2) + ")";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 6, 15, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny subtle station icon pill
      ctx.fillStyle = "rgba(12, 33, 36, 0.78)";
      ctx.beginPath();
      ctx.arc(sx, sy - 10, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "10.5px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(icons[k], sx, sy - 9.5);
      ctx.restore();
    });
  }

  function drawTownHotspots(ctx, rect, loc, t) {
    if (!loc || !loc.stations) return;
    var pulse = 0.5 + 0.5 * Math.sin(t * 2.8);
    Object.keys(loc.stations).forEach(function (k) {
      if (k === "center") return;
      var st = loc.stations[k];
      if (!st || !st.icon) return;
      var sx = rect.x + st.x * rect.w;
      var sy = rect.y + st.y * rect.h;
      ctx.save();
      ctx.fillStyle = "rgba(246, 204, 88, " + (0.16 + pulse * 0.14).toFixed(2) + ")";
      ctx.strokeStyle = "rgba(255, 232, 160, " + (0.50 + pulse * 0.30).toFixed(2) + ")";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 6, 15, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(12, 33, 36, 0.84)";
      ctx.beginPath();
      ctx.arc(sx, sy - 10, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(st.icon, sx, sy - 9.5);
      ctx.restore();
    });
  }

  function drawNpcTag(ctx, x, y, name) {
    if (!name) return;
    ctx.save();
    ctx.font = "700 9.5px 'Apple SD Gothic Neo','Noto Sans KR',sans-serif";
    var tw = ctx.measureText(name).width;
    var pw = tw + 10, ph = 15;
    ctx.fillStyle = "rgba(8, 26, 30, 0.82)";
    ctx.strokeStyle = "rgba(246, 204, 88, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - pw * 0.5, y + 4, pw, ph, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff4d6";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name, x, y + 4 + ph * 0.5 + 0.5);
    ctx.restore();
  }

  function findProspect(id) {
    if (!id || !D.PROSPECTS) return null;
    var all = (D.PROSPECTS.f || []).concat(D.PROSPECTS.m || []);
    return all.find(function (p) { return p.id === id; }) || null;
  }

  function renderRoom(ctx, cw, ch, state, t, lang) {
    var locId = state.location || "home";
    var isHome = locId === "home";
    var house = D.HOUSES[state.houseTier] || D.HOUSES[0];
    var loc = !isHome && D.LOCATIONS ? D.LOCATIONS.find(function (l) { return l.id === locId; }) : null;
    drawSkyBackdrop(ctx, cw, ch, state.hour, state.ramadan.active, t);

    var rect = getRoomRect(cw, ch);
    var img = roomImgs[isHome ? house.id : locId];
    if (img && img.complete && img.naturalWidth) {
      ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h);
    }

    var dScale = Math.max(0.72, Math.min(1.15, rect.w / 460));

    if (isHome) {
      // Placed decor items
      state.decorOwned.forEach(function (did) {
        var item = D.DECOR.find(function (x) { return x.id === did; });
        if (!item || !item.pos[house.id]) return;
        var p = item.pos[house.id];
        drawDecorItem(ctx, did, rect.x + p[0] * rect.w, rect.y + p[1] * rect.h, dScale, t, state.family.hasBaby);
      });
      drawHotspots(ctx, rect, house, state.family.hasBaby, t);
    } else if (loc) {
      drawTownHotspots(ctx, rect, loc, t);
    }

    // Depth-sort characters (Player + Spouse at home, or Player + Town NPCs outside)
    var chars = [];
    var pHead = (state.char.gender === "f" ? D.HIJABS : D.MALE_HEADS).find(function (x) { return x.id === state.char.head; });
    var pOut  = (state.char.gender === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS).find(function (x) { return x.id === state.char.outfit; });
    chars.push({
      x: rect.x + state.pos.x * rect.w,
      y: rect.y + state.pos.y * rect.h,
      scale: dScale * 1.06,
      gender: state.char.gender,
      headItem: pHead,
      outfitItem: pOut,
      skin: state.char.skin, glasses: state.char.glasses, beard: state.char.beard, accent: state.char.accent,
      walking: state.moving,
      action: state.action ? state.action.type : "idle",
      isPlayer: true,
      progress: state.action ? state.action.progress : 0,
      bubble: state.bubble || "",
      t: t
    });

    if (isHome && state.family.married && state.houseTier >= 1) {
      var spGender = state.char.gender === "f" ? "m" : "f";
      var pros = findProspect(state.nikah && state.nikah.prospectId);
      var spHeadId = pros ? pros.head : (spGender === "f" ? "rose" : "peci");
      var spOutId  = pros ? pros.outfit : (spGender === "f" ? "kurung" : "panjabi");
      var spHead = findById(spGender === "f" ? D.HIJABS : D.MALE_HEADS, spHeadId) || (spGender === "f" ? D.HIJABS[1] : D.MALE_HEADS[0]);
      var spOut  = findById(spGender === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS, spOutId) || (spGender === "f" ? D.FEMALE_OUTFITS[0] : D.MALE_OUTFITS[0]);
      var spLook = pros || (D.SPOUSE_LOOK && D.SPOUSE_LOOK[spGender]) || {};
      chars.push({
        x: rect.x + state.spousePos.x * rect.w,
        y: rect.y + state.spousePos.y * rect.h,
        scale: dScale * 1.02,
        gender: spGender,
        headItem: spHead,
        outfitItem: spOut,
        skin: spLook.skin, glasses: spLook.glasses, beard: spLook.beard, accent: spLook.accent,
        walking: state.spouseMoving,
        action: state.spouseAction || "idle",
        isPlayer: false,
        progress: 0,
        bubble: state.spouseBubble || "",
        tagName: state.family.spouseName || "",
        t: t + 1.3
      });
    } else if (!isHome && loc && loc.npcs && D.NPCS) {
      loc.npcs.forEach(function (nid, idx) {
        var npc = D.NPCS.find(function (x) { return x.id === nid; });
        if (!npc) return;
        var baseP = (npc.posByLoc && npc.posByLoc[locId]) || { x: 0.5, y: 0.55 };
        // Gentle living idle sway so neighbors feel alive
        var swayX = Math.sin(t * 0.55 + idx * 2.1) * 0.012;
        var swayY = Math.cos(t * 0.45 + idx * 1.7) * 0.008;
        var nHead = findById(npc.gender === "f" ? D.HIJABS : D.MALE_HEADS, npc.head) || (npc.gender === "f" ? D.HIJABS[0] : D.MALE_HEADS[0]);
        var nOut  = findById(npc.gender === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS, npc.outfit) || (npc.gender === "f" ? D.FEMALE_OUTFITS[0] : D.MALE_OUTFITS[0]);
        var nName = (npc.name && (npc.name[lang] || npc.name.ko || npc.name.en)) || "";
        chars.push({
          x: rect.x + (baseP.x + swayX) * rect.w,
          y: rect.y + (baseP.y + swayY) * rect.h,
          scale: dScale * 0.98,
          gender: npc.gender,
          headItem: nHead,
          outfitItem: nOut,
          skin: npc.skin, glasses: npc.glasses, beard: npc.beard, accent: npc.accent,
          walking: false,
          action: "idle",
          isPlayer: false,
          progress: 0,
          bubble: (state.npcBubbles && state.npcBubbles[nid]) || "",
          tagName: nName,
          t: t + idx * 1.1
        });
      });
    }

    chars.sort(function (a, b) { return a.y - b.y; });
    chars.forEach(function (c) {
      drawCharacter(ctx, c);
      if (c.tagName) drawNpcTag(ctx, c.x, c.y, c.tagName);
    });

    // Time-of-day atmospheric lighting
    drawTimeLighting(ctx, rect, state.hour, isHome ? (state.decorOwned.indexOf("lantern") >= 0) : true, t);

    // Floating toast particles (coins / barakah / hearts)
    if (state.floats && state.floats.length) {
      ctx.save();
      ctx.font = "bold 13px 'Apple SD Gothic Neo','Noto Sans KR',sans-serif";
      ctx.textAlign = "center";
      state.floats.forEach(function (f) {
        var fx = rect.x + f.x * rect.w;
        var fy = rect.y + f.y * rect.h - (1 - f.life) * 34;
        ctx.globalAlpha = Math.max(0, Math.min(1, f.life * 1.4));
        ctx.fillStyle = "#10252b";
        ctx.fillText(f.text, fx + 1, fy + 1);
        ctx.fillStyle = f.color || "#f6cc58";
        ctx.fillText(f.text, fx, fy);
      });
      ctx.restore();
    }

    return rect;
  }

  // Large crisp Character Creator / Wardrobe Live Preview
  function renderCreatorPreview(canvas, gender, headId, outfitId, t, look) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = canvas.clientWidth || 160, h = canvas.clientHeight || 160;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Warm sunlit arch backdrop
    var bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 10, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, "#fdf4dc");
    bg.addColorStop(0.7, "#e5d3ae");
    bg.addColorStop(1, "#c8b186");
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(4, 4, w - 8, h - 8, 18); ctx.fill();

    // Subtle decorative emerald arch
    ctx.strokeStyle = "rgba(29, 122, 95, 0.28)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.48, w * 0.36, Math.PI, 0);
    ctx.lineTo(w * 0.86, h - 10);
    ctx.lineTo(w * 0.14, h - 10);
    ctx.closePath();
    ctx.stroke();

    var headItem = (gender === "f" ? D.HIJABS : D.MALE_HEADS).find(function (x) { return x.id === headId; }) || (gender === "f" ? D.HIJABS[0] : D.MALE_HEADS[0]);
    var outfitItem = (gender === "f" ? D.FEMALE_OUTFITS : D.MALE_OUTFITS).find(function (x) { return x.id === outfitId; }) || (gender === "f" ? D.FEMALE_OUTFITS[0] : D.MALE_OUTFITS[0]);

    drawCharacter(ctx, {
      x: w * 0.5,
      y: h * 0.93,
      scale: Math.min(w, h) / 80,
      gender: gender,
      headItem: headItem,
      outfitItem: outfitItem,
      skin: look && look.skin, glasses: look && look.glasses, beard: look && look.beard, accent: look && look.accent,
      walking: false,
      action: "idle",
      isPlayer: true,
      progress: 0,
      bubble: "",
      t: t || 0
    });
  }

  window.SIMS_ART = {
    loadImages: loadImages,
    getRoomRect: getRoomRect,
    renderRoom: renderRoom,
    renderCreatorPreview: renderCreatorPreview
  };
})();

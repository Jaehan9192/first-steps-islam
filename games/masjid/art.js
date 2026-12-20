/* 오아시스 성채 마을 — Ultra-Detailed Isometric 2.5D Canvas Renderer
   Covers: Background (dunes/oasis/day-dusk-night), Buildings (Lv1-Lv4 layered architecture + night halos),
   Faceless Villagers & 4 Soldier Classes, Natural Hazards & Boss Colossus, Projectiles & VFX. */
(function () {
  "use strict";

  var GRID = 10;
  var TW = 48, TH = 25; // base isometric tile width & height

  function isoToScreen(gx, gy, cam) {
    var sx = (gx - gy) * (TW * 0.5) * cam.z + cam.x;
    var sy = (gx + gy) * (TH * 0.5) * cam.z + cam.y;
    return { x: sx, y: sy };
  }
  function screenToIso(sx, sy, cam) {
    var dx = (sx - cam.x) / (TW * 0.5 * cam.z);
    var dy = (sy - cam.y) / (TH * 0.5 * cam.z);
    var gx = Math.floor((dx + dy) * 0.5);
    var gy = Math.floor((dy - dx) * 0.5);
    return { gx: gx, gy: gy };
  }

  function isoDiamond(ctx, x, y, rw, rh, fill, stroke, lw) {
    ctx.beginPath();
    ctx.moveTo(x, y - rh);
    ctx.lineTo(x + rw, y);
    ctx.lineTo(x, y + rh);
    ctx.lineTo(x - rw, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }

  function isoBox(ctx, x, y, rw, rh, h, cTop, cLeft, cRight, stroke) {
    // Left face
    ctx.beginPath();
    ctx.moveTo(x - rw, y);
    ctx.lineTo(x, y + rh);
    ctx.lineTo(x, y + rh - h);
    ctx.lineTo(x - rw, y - h);
    ctx.closePath();
    ctx.fillStyle = cLeft; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.7; ctx.stroke(); }
    // Right face
    ctx.beginPath();
    ctx.moveTo(x + rw, y);
    ctx.lineTo(x, y + rh);
    ctx.lineTo(x, y + rh - h);
    ctx.lineTo(x + rw, y - h);
    ctx.closePath();
    ctx.fillStyle = cRight; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.7; ctx.stroke(); }
    // Top face
    isoDiamond(ctx, x, y - h, rw, rh, cTop, stroke, 0.7);
  }

  function drawSkyAndOasis(ctx, W, H, cam, tod, now) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    if (tod === "night") {
      g.addColorStop(0, "#070f24"); g.addColorStop(0.45, "#112244"); g.addColorStop(1, "#0d2938");
    } else if (tod === "dusk") {
      g.addColorStop(0, "#2c1f4a"); g.addColorStop(0.35, "#a64d56"); g.addColorStop(0.68, "#e69454"); g.addColorStop(1, "#4e6d68");
    } else {
      g.addColorStop(0, "#2c82c9"); g.addColorStop(0.38, "#72c4e8"); g.addColorStop(0.68, "#f0dfba"); g.addColorStop(1, "#2a9d8f");
    }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Stars at night / dusk
    if (tod !== "day") {
      var sa = tod === "night" ? 0.9 : 0.35;
      ctx.fillStyle = "#fff8dc";
      for (var i = 0; i < 42; i++) {
        var sx = ((i * 89) % 100) / 100 * W;
        var sy = ((i * 47) % 100) / 100 * (H * 0.38);
        var tw = 0.4 + 0.6 * Math.abs(Math.sin(now * 0.002 + i));
        ctx.globalAlpha = sa * tw;
        ctx.beginPath(); ctx.arc(sx, sy, i % 5 === 0 ? 1.7 : 1.0, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Sun or Full Moon
    var orbX = W * 0.78, orbY = H * 0.13;
    var orbR = tod === "night" ? 18 : 24;
    var og = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, orbR * 3.2);
    if (tod === "night") {
      og.addColorStop(0, "rgba(235,245,255,0.95)"); og.addColorStop(0.35, "rgba(170,210,255,0.35)"); og.addColorStop(1, "rgba(170,210,255,0)");
    } else if (tod === "dusk") {
      og.addColorStop(0, "rgba(255,235,170,0.95)"); og.addColorStop(0.4, "rgba(255,145,70,0.45)"); og.addColorStop(1, "rgba(255,120,50,0)");
    } else {
      og.addColorStop(0, "rgba(255,252,225,0.95)"); og.addColorStop(0.4, "rgba(255,235,160,0.38)"); og.addColorStop(1, "rgba(255,235,160,0)");
    }
    ctx.fillStyle = og; ctx.beginPath(); ctx.arc(orbX, orbY, orbR * 3.2, 0, 6.29); ctx.fill();
    ctx.fillStyle = tod === "night" ? "#eef6ff" : "#fff7d1";
    ctx.beginPath(); ctx.arc(orbX, orbY, orbR * 0.65, 0, 6.29); ctx.fill();

    // Distant layered sandstone desert dunes
    var dune1 = tod === "night" ? "#1e273e" : tod === "dusk" ? "#8c4b45" : "#d9b47a";
    var dune2 = tod === "night" ? "#161f33" : tod === "dusk" ? "#6e3d42" : "#c79e63";
    ctx.fillStyle = dune1;
    ctx.beginPath(); ctx.moveTo(0, H * 0.34);
    ctx.quadraticCurveTo(W * 0.22, H * 0.22, W * 0.48, H * 0.30);
    ctx.quadraticCurveTo(W * 0.76, H * 0.20, W, H * 0.31);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    ctx.fillStyle = dune2;
    ctx.beginPath(); ctx.moveTo(0, H * 0.39);
    ctx.quadraticCurveTo(W * 0.30, H * 0.29, W * 0.62, H * 0.37);
    ctx.quadraticCurveTo(W * 0.86, H * 0.31, W, H * 0.38);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    // Oasis turquoise water surrounding the village island
    var center = isoToScreen(GRID * 0.5, GRID * 0.5, cam);
    var waterCol = tod === "night" ? "#0d384c" : tod === "dusk" ? "#1d606e" : "#1ea39c";
    var waterRim = tod === "night" ? "#19566e" : tod === "dusk" ? "#3b888c" : "#5be0cf";
    var wrw = (GRID * TW * 0.66) * cam.z, wrh = (GRID * TH * 0.66) * cam.z;
    ctx.save();
    ctx.fillStyle = waterCol;
    ctx.beginPath(); ctx.ellipse(center.x, center.y + 12 * cam.z, wrw, wrh, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle = waterRim; ctx.lineWidth = 3 * cam.z;
    ctx.beginPath(); ctx.ellipse(center.x, center.y + 12 * cam.z, wrw * 0.94, wrh * 0.94, 0, 0, 6.29); ctx.stroke();

    // Animated shimmering water ripples
    ctx.strokeStyle = tod === "night" ? "rgba(130,220,255,0.22)" : "rgba(255,255,255,0.34)";
    ctx.lineWidth = 1.6 * cam.z;
    for (var r = 0; r < 10; r++) {
      var ang = r * 0.628 + now * 0.00025;
      var rx = center.x + Math.cos(ang) * wrw * 0.82;
      var ry = center.y + 12 * cam.z + Math.sin(ang) * wrh * 0.82;
      var rw = (12 + Math.sin(now * 0.003 + r) * 5) * cam.z;
      ctx.beginPath(); ctx.moveTo(rx - rw, ry); ctx.lineTo(rx + rw, ry); ctx.stroke();
    }
    // Perimeter oasis date palms & sandstone rocks framing the lagoon
    var perim = [[-0.95, 0.25, 26], [0.95, 0.22, 28], [-0.88, 0.72, 32], [0.88, 0.70, 30], [-0.55, 0.96, 26], [0.58, 0.94, 28]];
    perim.forEach(function (pr, idx) {
      var px = center.x + pr[0] * wrw * 0.92;
      var py = center.y + 12 * cam.z + pr[1] * wrh * 0.92;
      ctx.fillStyle = tod === "night" ? "#3b3025" : tod === "dusk" ? "#8c5f3c" : "#c79e65";
      ctx.beginPath(); ctx.ellipse(px, py + 2 * cam.z, 10 * cam.z, 5 * cam.z, 0, 0, 6.29); ctx.fill();
      drawMiniPalm(ctx, px, py, pr[2] * cam.z, Math.sin(now * 0.0018 + idx) * 0.28, idx % 2 === 0);
    });
    ctx.restore();
  }

  function drawIslandGrid(ctx, cam, tod, selTile, mode, canPlaceFn) {
    var topP = isoToScreen(0, 0, cam);
    var rightP = isoToScreen(GRID, 0, cam);
    var botP = isoToScreen(GRID, GRID, cam);
    var leftP = isoToScreen(0, GRID, cam);
    var cliffH = 16 * cam.z;

    // Sandy beach lip under the island
    ctx.fillStyle = tod === "night" ? "#453a2a" : tod === "dusk" ? "#b38154" : "#e8cf96";
    ctx.beginPath();
    ctx.moveTo(leftP.x - 8 * cam.z, leftP.y + 4 * cam.z);
    ctx.lineTo(topP.x, topP.y - 6 * cam.z);
    ctx.lineTo(rightP.x + 8 * cam.z, rightP.y + 4 * cam.z);
    ctx.lineTo(botP.x, botP.y + cliffH + 6 * cam.z);
    ctx.closePath(); ctx.fill();

    // Island sandstone cliff depth (left & right beveled walls)
    ctx.fillStyle = tod === "night" ? "#2e241b" : tod === "dusk" ? "#7a4f32" : "#b0844c";
    ctx.beginPath();
    ctx.moveTo(leftP.x, leftP.y); ctx.lineTo(botP.x, botP.y);
    ctx.lineTo(botP.x, botP.y + cliffH); ctx.lineTo(leftP.x, leftP.y + cliffH);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = tod === "night" ? "#231b14" : tod === "dusk" ? "#5e3b26" : "#8f6738";
    ctx.beginPath();
    ctx.moveTo(rightP.x, rightP.y); ctx.lineTo(botP.x, botP.y);
    ctx.lineTo(botP.x, botP.y + cliffH); ctx.lineTo(rightP.x, rightP.y + cliffH);
    ctx.closePath(); ctx.fill();

    // 10x10 isometric grass / oasis tiles
    var rw = TW * 0.5 * cam.z, rh = TH * 0.5 * cam.z;
    for (var gy = 0; gy < GRID; gy++) {
      for (var gx = 0; gx < GRID; gx++) {
        var p = isoToScreen(gx + 0.5, gy + 0.5, cam);
        var alt = (gx + gy) % 2 === 0;
        var isEdge = gx === 0 || gy === 0 || gx === GRID - 1 || gy === GRID - 1;
        var fill;
        if (tod === "night") {
          fill = isEdge ? (alt ? "#254032" : "#20382c") : (alt ? "#2b523b" : "#264a35");
        } else if (tod === "dusk") {
          fill = isEdge ? (alt ? "#9e8554" : "#91784a") : (alt ? "#598c50" : "#4f8048");
        } else {
          fill = isEdge ? (alt ? "#d9c48c" : "#cfb87e") : (alt ? "#68b058" : "#5ea34f");
        }
        var lineCol = mode === "place" || mode === "move" ? "rgba(255,245,190,0.28)" : "rgba(255,255,255,0.08)";
        isoDiamond(ctx, p.x, p.y, rw, rh, fill, lineCol, 1);

        // Placement guide highlight
        if ((mode === "place" || mode === "move") && canPlaceFn && canPlaceFn(gx, gy)) {
          isoDiamond(ctx, p.x, p.y, rw * 0.92, rh * 0.92, "rgba(130, 255, 190, 0.14)", "rgba(130, 255, 190, 0.45)", 1);
        }
        if (selTile && selTile.gx === gx && selTile.gy === gy) {
          isoDiamond(ctx, p.x, p.y, rw * 0.96, rh * 0.96, "rgba(255, 230, 120, 0.25)", "#ffe680", 2.2);
        }
      }
    }
  }

  /* ---------- Detailed Layered Isometric Buildings (Lv1 -> Lv4) ---------- */
  function drawBuilding(ctx, b, cam, tod, now, selected, battleHpMap) {
    var p = isoToScreen(b.gx + 0.5, b.gy + 0.5, cam);
    var z = cam.z, lv = b.lv || 1;
    var x = p.x, y = p.y;
    var rw = TW * 0.44 * z, rh = TH * 0.44 * z;
    var warm = tod === "night" ? 0.62 : tod === "dusk" ? 0.85 : 1.0;

    // Color palette adjusted by time of day
    var sandTop = tod === "night" ? "#6e655c" : tod === "dusk" ? "#e5b887" : "#f7e5c0";
    var sandL   = tod === "night" ? "#544c47" : tod === "dusk" ? "#c28e63" : "#dfbe8c";
    var sandR   = tod === "night" ? "#3f3836" : tod === "dusk" ? "#996a48" : "#bd9968";
    var turq    = tod === "night" ? "#1e7a78" : tod === "dusk" ? "#269e94" : "#22b8a6";
    var gold    = tod === "night" ? "#d9ae43" : "#f5c84c";
    var winGlow = tod === "day" ? "#3d2a1d" : "#ffd670";

    ctx.save();
    if (selected) {
      isoDiamond(ctx, x, y, TW * 0.49 * z, TH * 0.49 * z, "rgba(255,230,120,0.22)", "#ffe680", 2);
    }

    // Ground soft shadow
    if (b.type !== "path") {
      ctx.fillStyle = "rgba(10,14,18,0.22)";
      ctx.beginPath(); ctx.ellipse(x + 3 * z, y + 3 * z, rw * 0.88, rh * 0.78, 0, 0, 6.29); ctx.fill();
    }

    if (b.type === "path") {
      var pCol = lv === 1 ? (tod === "night" ? "#5a534a" : "#d8c398") :
                 lv === 2 ? (tod === "night" ? "#676054" : "#e8d5ad") :
                 lv === 3 ? (tod === "night" ? "#356b68" : "#7fd4c5") : (tod === "night" ? "#3d7a72" : "#56c9b8");
      isoDiamond(ctx, x, y, TW * 0.46 * z, TH * 0.46 * z, pCol, lv >= 3 ? gold : "rgba(0,0,0,0.12)", lv >= 3 ? 1.3 : 0.8);
      if (lv >= 2) isoDiamond(ctx, x, y, TW * 0.24 * z, TH * 0.24 * z, lv >= 4 ? gold : "rgba(255,255,255,0.28)", null);
    }
    else if (b.type === "mosque") {
      // Grand Central Mosque: Lv1 prayer pavilion -> Lv2 sandstone hall + turquoise dome -> Lv3 minaret + gold dome -> Lv4 twin minarets + grand courtyard!
      var bh = (18 + lv * 5) * z;
      var mw = rw * (0.95 + lv * 0.06), mh = rh * (0.95 + lv * 0.06);
      // Courtyard plinth
      isoBox(ctx, x, y + 2 * z, mw * 1.08, mh * 1.08, 4 * z, "#efe0be", sandL, sandR);
      // Main sanctuary hall
      isoBox(ctx, x, y - 2 * z, mw * 0.88, mh * 0.88, bh, sandTop, sandL, sandR, "rgba(0,0,0,0.16)");
      // Turquoise geometric frieze band
      isoBox(ctx, x, y - 2 * z - bh + 3.5 * z, mw * 0.90, mh * 0.90, 3.5 * z, turq, "#167a6e", "#115e56");
      // Pointed arch doorway on right-front face
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.moveTo(x + mw * 0.26, y + mh * 0.36);
      ctx.lineTo(x + mw * 0.26, y + mh * 0.36 - 10 * z);
      ctx.quadraticCurveTo(x + mw * 0.44, y + mh * 0.24 - 14 * z, x + mw * 0.60, y + mh * 0.16 - 9 * z);
      ctx.lineTo(x + mw * 0.60, y + mh * 0.16);
      ctx.closePath(); ctx.fill();
      // Glowing arched side windows
      ctx.fillStyle = winGlow;
      [-0.45, -0.22].forEach(function (ox) {
        ctx.beginPath();
        ctx.arc(x + mw * ox, y + mh * (0.35 + ox * 0.3) - 8 * z, 2.3 * z, Math.PI, 0);
        ctx.lineTo(x + mw * ox + 2.3 * z, y + mh * (0.35 + ox * 0.3) - 3 * z);
        ctx.lineTo(x + mw * ox - 2.3 * z, y + mh * (0.35 + ox * 0.3) - 3 * z);
        ctx.closePath(); ctx.fill();
      });
      // Central Dome (turquoise at Lv1-2, radiant gilded gold at Lv3-4)
      var domeY = y - 2 * z - bh;
      var domeR = (10 + lv * 2.2) * z;
      var dg = ctx.createRadialGradient(x - domeR * 0.3, domeY - domeR * 0.55, 1, x, domeY - domeR * 0.2, domeR * 1.1);
      if (lv >= 3) { dg.addColorStop(0, "#fff5b8"); dg.addColorStop(0.55, gold); dg.addColorStop(1, "#a67518"); }
      else { dg.addColorStop(0, "#7ff2e0"); dg.addColorStop(0.55, turq); dg.addColorStop(1, "#0f5e56"); }
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.arc(x, domeY, domeR, Math.PI, 0); ctx.closePath(); ctx.fill();
      // Finial spire
      ctx.strokeStyle = gold; ctx.lineWidth = 1.8 * z;
      ctx.beginPath(); ctx.moveTo(x, domeY - domeR); ctx.lineTo(x, domeY - domeR - 7 * z); ctx.stroke();
      ctx.fillStyle = "#fff5b8"; ctx.beginPath(); ctx.arc(x, domeY - domeR - 7 * z, 2 * z, 0, 6.29); ctx.fill();

      // Minarets: 1 slender minaret at Lv2-3, twin grand minarets at Lv4!
      var minPositions = lv === 1 ? [] : lv === 2 ? [[-0.82, -0.35]] : lv === 3 ? [[-0.85, -0.38]] : [[-0.88, -0.38], [0.88, -0.38]];
      minPositions.forEach(function (mp) {
        var mx = x + mw * mp[0], my = y + mh * mp[1];
        var mih = (28 + lv * 5) * z;
        isoBox(ctx, mx, my, 3.6 * z, 2 * z, mih, sandTop, sandL, sandR);
        // Balcony ring
        isoBox(ctx, mx, my - mih * 0.72, 4.8 * z, 2.6 * z, 2.5 * z, gold, "#c49428", "#9c731a");
        // Minaret cap dome
        ctx.fillStyle = lv >= 3 ? gold : turq;
        ctx.beginPath(); ctx.arc(mx, my - mih, 3.8 * z, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = gold; ctx.lineWidth = 1.2 * z;
        ctx.beginPath(); ctx.moveTo(mx, my - mih - 3.8 * z); ctx.lineTo(mx, my - mih - 8 * z); ctx.stroke();
      });
      // Fluttering courtyard pennant at Lv3+
      if (lv >= 3) {
        var fl = Math.sin(now * 0.006 + b.uid) * 2.5 * z;
        ctx.strokeStyle = gold; ctx.lineWidth = 1.3 * z;
        ctx.beginPath(); ctx.moveTo(x + mw * 0.7, y + mh * 0.35); ctx.lineTo(x + mw * 0.7, y + mh * 0.35 - 14 * z); ctx.stroke();
        ctx.fillStyle = turq;
        ctx.beginPath(); ctx.moveTo(x + mw * 0.7, y + mh * 0.35 - 14 * z);
        ctx.lineTo(x + mw * 0.7 + 9 * z, y + mh * 0.35 - 11.5 * z + fl);
        ctx.lineTo(x + mw * 0.7, y + mh * 0.35 - 8.5 * z); ctx.closePath(); ctx.fill();
      }
    }
    else if (b.type === "house") {
      var hh = (12 + lv * 3.5) * z;
      isoBox(ctx, x, y, rw * 0.78, rh * 0.78, hh, sandTop, sandL, sandR, "rgba(0,0,0,0.14)");
      // Rooftop parapet trim
      isoBox(ctx, x, y - hh, rw * 0.80, rh * 0.80, 2.2 * z, lv >= 3 ? turq : "#d1a872", sandL, sandR);
      if (lv >= 3) {
        // Upper terrace room
        isoBox(ctx, x - 3 * z, y - hh - 2 * z, rw * 0.44, rh * 0.44, 7 * z, sandTop, sandL, sandR);
      }
      // Woven striped awning & glowing window
      ctx.fillStyle = lv >= 2 ? "#c95b3c" : "#9c6b3b";
      ctx.beginPath();
      ctx.moveTo(x + 2 * z, y - 5 * z); ctx.lineTo(x + rw * 0.56, y + rh * 0.35 - 5 * z);
      ctx.lineTo(x + rw * 0.56, y + rh * 0.35 - 9 * z); ctx.lineTo(x + 2 * z, y - 9 * z); ctx.closePath(); ctx.fill();
      ctx.fillStyle = winGlow;
      ctx.fillRect(x - rw * 0.46, y - hh * 0.52, 4.5 * z, 5 * z);
      ctx.fillRect(x + rw * 0.22, y - hh * 0.42, 4.5 * z, 5 * z);
    }
    else if (b.type === "farm") {
      isoBox(ctx, x, y, rw * 0.9, rh * 0.9, 3 * z, "#4a8f43", "#7d5c38", "#5e4327");
      // Irrigation water channel
      isoDiamond(ctx, x, y - 3.1 * z, rw * 0.55, rh * 0.22, "#35c9c4", null);
      // Mini date palms (more palms at higher levels)
      var nP = Math.min(3, lv);
      for (var fp = 0; fp < nP; fp++) {
        var px = x + (fp - (nP - 1) * 0.5) * 9 * z, py = y - 4 * z + (fp % 2) * 3 * z;
        drawMiniPalm(ctx, px, py, (13 + lv * 1.5) * z, Math.sin(now * 0.0025 + fp + b.uid) * 0.25, true);
      }
    }
    else if (b.type === "bazaar") {
      isoBox(ctx, x, y, rw * 0.85, rh * 0.85, 3 * z, sandTop, sandL, sandR);
      // Wooden posts & striped colorful canopy
      var ch = (11 + lv * 2.2) * z;
      ctx.strokeStyle = "#5c3b1e"; ctx.lineWidth = 1.6 * z;
      [[-0.6, 0], [0.6, 0], [0, 0.55], [0, -0.55]].forEach(function (pt) {
        ctx.beginPath(); ctx.moveTo(x + rw * pt[0], y + rh * pt[1] - 2 * z); ctx.lineTo(x + rw * pt[0], y + rh * pt[1] - ch); ctx.stroke();
      });
      var canCol = lv >= 4 ? "#d93b50" : lv >= 3 ? "#1f8f82" : "#d97828";
      isoDiamond(ctx, x, y - ch, rw * 0.82, rh * 0.82, canCol, gold, 1.3);
      isoDiamond(ctx, x, y - ch, rw * 0.48, rh * 0.48, "#fff2cc", null);
      // Spice baskets
      ctx.fillStyle = "#f0a830"; ctx.beginPath(); ctx.arc(x - 5 * z, y - 4 * z, 2.8 * z, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#c93b2b"; ctx.beginPath(); ctx.arc(x + 4 * z, y - 3 * z, 2.8 * z, 0, 6.29); ctx.fill();
    }
    else if (b.type === "fountain") {
      // Octagonal marble basin + animated shimmering water arcs!
      isoBox(ctx, x, y, rw * 0.78, rh * 0.78, 5 * z, "#f7f2e4", "#d9d0bd", "#b8ae9b");
      isoDiamond(ctx, x, y - 5.2 * z, rw * 0.62, rh * 0.62, "#2dd4cf", "#a6fff8", 1);
      // Center pedestal
      isoBox(ctx, x, y - 5 * z, 3.5 * z, 2 * z, (7 + lv * 2) * z, gold, "#c7982e", "#9c741d");
      // Animated water arcs
      var arcTop = y - (12 + lv * 2) * z;
      ctx.strokeStyle = "rgba(180, 252, 255, 0.88)"; ctx.lineWidth = 1.6 * z;
      for (var wa = -1; wa <= 1; wa += 2) {
        var spr = (8 + Math.sin(now * 0.008 + wa) * 1.6) * z;
        ctx.beginPath(); ctx.moveTo(x, arcTop);
        ctx.quadraticCurveTo(x + wa * spr * 0.7, arcTop - 7 * z, x + wa * spr, y - 5 * z);
        ctx.stroke();
      }
      // Sparkle crest
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(x, arcTop - 2 * z, (2.2 + Math.sin(now * 0.01) * 0.8) * z, 0, 6.29); ctx.fill();
    }
    else if (b.type === "palm") {
      drawMiniPalm(ctx, x, y, (18 + lv * 3) * z, Math.sin(now * 0.002 + b.uid) * 0.3, lv >= 2);
    }
    else if (b.type === "garden") {
      isoDiamond(ctx, x, y, rw * 0.82, rh * 0.82, "#2f8a4b", "#f0d48a", 1.2);
      isoDiamond(ctx, x, y, rw * 0.45, rh * 0.45, "#46b562", null);
      var fCols = ["#ff7ea8", "#ffe46b", "#ffffff", "#ff9d5c"];
      for (var fl = 0; fl < 4 + lv * 2; fl++) {
        var fa = fl * 1.15;
        var fx = x + Math.cos(fa) * rw * 0.42, fy = y + Math.sin(fa) * rh * 0.42;
        ctx.fillStyle = fCols[fl % 4];
        ctx.beginPath(); ctx.arc(fx, fy, 2.2 * z, 0, 6.29); ctx.fill();
      }
      // Tiny fluttering butterfly
      var bx = x + Math.cos(now * 0.003 + b.uid) * 9 * z;
      var by = y - 10 * z + Math.sin(now * 0.005 + b.uid) * 4 * z;
      ctx.fillStyle = "#ffe680"; ctx.beginPath(); ctx.arc(bx, by, 1.8 * z, 0, 6.29); ctx.fill();
    }
    else if (b.type === "lantern") {
      isoBox(ctx, x, y, 4.5 * z, 2.5 * z, 4 * z, sandTop, sandL, sandR);
      ctx.strokeStyle = "#8a6220"; ctx.lineWidth = 2.2 * z;
      ctx.beginPath(); ctx.moveTo(x, y - 4 * z); ctx.lineTo(x, y - (17 + lv * 2) * z); ctx.stroke();
      var ly = y - (18 + lv * 2) * z;
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(x, ly, 3.6 * z, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#fff9d1"; ctx.beginPath(); ctx.arc(x, ly, 2.1 * z, 0, 6.29); ctx.fill();
    }
    else if (b.type === "gate") {
      var gh = (16 + lv * 3) * z;
      isoBox(ctx, x - 9 * z, y + 3 * z, 5 * z, 3 * z, gh, sandTop, sandL, sandR);
      isoBox(ctx, x + 9 * z, y - 3 * z, 5 * z, 3 * z, gh, sandTop, sandL, sandR);
      isoBox(ctx, x, y - gh + 4 * z, rw * 0.78, rh * 0.42, 5 * z, lv >= 3 ? gold : turq, sandL, sandR);
    }
    else if (b.type === "wall") {
      // Lv1 timber palisade -> Lv2 sandstone rampart -> Lv3 crenellated battlement -> Lv4 golden citadel wall!
      var wh = (10 + lv * 3) * z;
      var wTop = lv === 1 ? "#9c6d3b" : lv === 4 ? gold : sandTop;
      var wL   = lv === 1 ? "#7a5026" : sandL;
      var wR   = lv === 1 ? "#5c3b1a" : sandR;
      isoBox(ctx, x, y, rw * 0.85, rh * 0.85, wh, wTop, wL, wR, "rgba(0,0,0,0.18)");
      if (lv >= 3) {
        // Crenellations / battlements
        [-0.45, 0, 0.45].forEach(function (ox) {
          isoBox(ctx, x + rw * ox, y - wh + Math.abs(ox) * 2 * z, 4 * z, 2.2 * z, 3.5 * z, lv === 4 ? "#fff0a8" : sandTop, sandL, sandR);
        });
      }
      if (lv >= 2) {
        // Turquoise shield emblem trim
        ctx.fillStyle = lv === 4 ? gold : turq;
        ctx.fillRect(x - 3 * z, y - wh * 0.5, 6 * z, 2.4 * z);
      }
    }
    else if (b.type === "tower") {
      var th = (20 + lv * 4) * z;
      isoBox(ctx, x, y, rw * 0.62, rh * 0.62, th, sandTop, sandL, sandR, "rgba(0,0,0,0.18)");
      // Lookout crown
      isoBox(ctx, x, y - th, rw * 0.72, rh * 0.72, 4.5 * z, lv >= 3 ? gold : turq, sandL, sandR);
      // Glowing brazier / crystal orb on top
      var by = y - th - 7 * z;
      var brCol = lv >= 3 ? "#ffe680" : "#ff9b42";
      ctx.fillStyle = brCol;
      ctx.beginPath(); ctx.arc(x, by, (3.8 + Math.sin(now * 0.009 + b.uid) * 0.7) * z, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, by, 1.8 * z, 0, 6.29); ctx.fill();
    }
    else if (b.type === "barracks") {
      var brh = (13 + lv * 3) * z;
      isoBox(ctx, x, y, rw * 0.86, rh * 0.86, brh, sandTop, sandL, sandR, "rgba(0,0,0,0.16)");
      isoBox(ctx, x, y - brh, rw * 0.86, rh * 0.86, 3 * z, "#1d7a5c", "#145c45", "#0e4231");
      // Fluttering emerald-gold banner
      var fl2 = Math.sin(now * 0.007 + b.uid) * 2.5 * z;
      ctx.strokeStyle = gold; ctx.lineWidth = 1.6 * z;
      ctx.beginPath(); ctx.moveTo(x, y - brh - 3 * z); ctx.lineTo(x, y - brh - 17 * z); ctx.stroke();
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.moveTo(x, y - brh - 17 * z); ctx.lineTo(x + 10 * z, y - brh - 14 * z + fl2); ctx.lineTo(x, y - brh - 10 * z); ctx.closePath(); ctx.fill();
    }
    else if (b.type === "spring") {
      isoBox(ctx, x, y, rw * 0.82, rh * 0.82, 4 * z, "#eaf5e8", sandL, sandR);
      isoDiamond(ctx, x, y - 4.2 * z, rw * 0.65, rh * 0.65, "#34e0b8", "#b5ffea", 1.3);
      // Rising emerald healing motes
      for (var sm = 0; sm < 3; sm++) {
        var mt = ((now * 0.0012 + sm * 0.33 + b.uid) % 1);
        ctx.fillStyle = "rgba(180, 255, 225, " + (1 - mt) + ")";
        ctx.beginPath(); ctx.arc(x + Math.sin(sm * 2 + mt * 4) * 7 * z, y - 6 * z - mt * 16 * z, 2.2 * z, 0, 6.29); ctx.fill();
      }
    }

    // Build / upgrade sparkle animation
    if (b.fxT && b.fxT > 0) {
      var ft = b.fxT;
      ctx.strokeStyle = "rgba(255, 232, 130, " + ft + ")"; ctx.lineWidth = 2 * z;
      ctx.beginPath(); ctx.arc(x, y - 14 * z, (1 - ft) * 28 * z, 0, 6.29); ctx.stroke();
      for (var sp = 0; sp < 6; sp++) {
        var sa = sp * 1.05 + ft * 3;
        ctx.fillStyle = "#fff4b0";
        ctx.beginPath(); ctx.arc(x + Math.cos(sa) * (1 - ft) * 24 * z, y - 12 * z - (1 - ft) * 22 * z, 2.4 * z * ft, 0, 6.29); ctx.fill();
      }
    }

    // Level stars badge (subtle, only when selected or lv >= 2)
    if (lv >= 2 && b.type !== "path") {
      ctx.fillStyle = "rgba(15,20,28,0.68)";
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - 13 * z, y + 6 * z, 26 * z, 9 * z, 4 * z) : ctx.rect(x - 13 * z, y + 6 * z, 26 * z, 9 * z); ctx.fill();
      ctx.fillStyle = "#ffe680"; ctx.font = "800 " + Math.max(7, Math.round(7.5 * z)) + "px system-ui,sans-serif"; ctx.textAlign = "center";
      ctx.fillText("Lv" + lv, x, y + 13 * z);
    }

    // Battle HP bar if damaged
    if (battleHpMap && battleHpMap[b.uid]) {
      var bhObj = battleHpMap[b.uid];
      if (bhObj.hp < bhObj.max && bhObj.hp > 0) {
        drawHpBar(ctx, x, y - 34 * z, 26 * z, bhObj.hp / bhObj.max, "#5be896");
      }
    }
    ctx.restore();
  }

  function drawMiniPalm(ctx, x, y, h, sway, dates) {
    ctx.save();
    ctx.strokeStyle = "#6e4726"; ctx.lineWidth = Math.max(2, h * 0.14); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.25, y - h * 0.55, x + sway * h * 0.35, y - h); ctx.stroke();
    var tx = x + sway * h * 0.35, ty = y - h;
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI + (i / 4) * Math.PI * 1.4 - 0.18 + sway * 0.15;
      var l = h * 0.56;
      ctx.strokeStyle = i % 2 ? "#3cc468" : "#228c4b"; ctx.lineWidth = Math.max(1.8, h * 0.1);
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * l * 0.6, ty + Math.sin(a) * l * 0.35 - h * 0.12, tx + Math.cos(a) * l, ty + Math.sin(a) * l + h * 0.18);
      ctx.stroke();
    }
    if (dates) {
      ctx.fillStyle = "#e8a832";
      ctx.beginPath(); ctx.arc(tx - 2, ty + 3, 2, 0, 6.29); ctx.arc(tx + 2.5, ty + 3.5, 2, 0, 6.29); ctx.fill();
    }
    ctx.restore();
  }

  function drawNightLights(ctx, buildings, cam, tod, now) {
    if (tod === "day") return;
    var intensity = tod === "night" ? 0.55 : 0.32;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    buildings.forEach(function (b) {
      if (b.type !== "lantern" && b.type !== "mosque" && b.type !== "tower" && b.type !== "house" && b.type !== "bazaar") return;
      var p = isoToScreen(b.gx + 0.5, b.gy + 0.5, cam);
      var rad = (b.type === "mosque" ? 68 : b.type === "lantern" ? 54 : b.type === "tower" ? 48 : 34) * cam.z;
      var pulse = 0.92 + Math.sin(now * 0.004 + b.uid) * 0.08;
      var ly = p.y - (b.type === "tower" ? 26 : b.type === "lantern" ? 18 : 10) * cam.z;
      var g = ctx.createRadialGradient(p.x, ly, 2, p.x, ly, rad * pulse);
      g.addColorStop(0, "rgba(255, 214, 110, " + intensity + ")");
      g.addColorStop(0.5, "rgba(255, 168, 60, " + (intensity * 0.35) + ")");
      g.addColorStop(1, "rgba(255, 150, 40, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, ly, rad * pulse, 0, 6.29); ctx.fill();
    });
    ctx.restore();
  }

  /* ---------- Faceless Villagers & 4 Distinct Soldier Classes ---------- */
  function drawVillager(ctx, v, cam, now) {
    var p = isoToScreen(v.gx, v.gy, cam);
    var z = cam.z;
    var bob = Math.abs(Math.sin(now * 0.008 + v.ph)) * 2 * z;
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 4.5 * z, 2.2 * z, 0, 0, 6.29); ctx.fill();
    // Robe (faceless clean silhouette)
    ctx.fillStyle = v.robe;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 11 * z - bob);
    ctx.lineTo(p.x - 4 * z, p.y - 1 * z - bob);
    ctx.lineTo(p.x + 4 * z, p.y - 1 * z - bob);
    ctx.closePath(); ctx.fill();
    // Faceless head + headscarf/turban
    ctx.fillStyle = "#f2dec4";
    ctx.beginPath(); ctx.arc(p.x, p.y - 12.5 * z - bob, 2.6 * z, 0, 6.29); ctx.fill();
    ctx.fillStyle = v.scarf;
    ctx.beginPath(); ctx.arc(p.x, p.y - 13.2 * z - bob, 2.8 * z, Math.PI, 0); ctx.fill();
    ctx.restore();
  }

  function drawSoldier(ctx, u, cam, now) {
    var p = isoToScreen(u.gx, u.gy, cam);
    var z = cam.z;
    var bob = Math.abs(Math.sin(now * 0.01 + u.uid)) * 2.5 * z;
    var lunge = u.atkFx > 0 ? Math.sin(u.atkFx * Math.PI) * 5 * z : 0;
    var x = p.x + lunge * (u.dirX || 0), y = p.y - bob;

    ctx.save();
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 1 * z, 6.5 * z, 3.2 * z, 0, 0, 6.29); ctx.fill();
    // Cloak body (faceless)
    ctx.fillStyle = u.hitFx > 0 ? "#ffffff" : u.color;
    ctx.beginPath();
    ctx.moveTo(x, y - 16 * z); ctx.lineTo(x - 6.5 * z, y - 1 * z); ctx.lineTo(x + 6.5 * z, y - 1 * z); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = u.accent; ctx.lineWidth = 1.4 * z;
    ctx.beginPath(); ctx.moveTo(x - 5.5 * z, y - 2 * z); ctx.lineTo(x + 5.5 * z, y - 2 * z); ctx.stroke();
    // Faceless hooded/helmeted head
    ctx.fillStyle = "#f8eedc";
    ctx.beginPath(); ctx.arc(x, y - 17.5 * z, 3.6 * z, 0, 6.29); ctx.fill();
    ctx.fillStyle = u.accent;
    ctx.beginPath(); ctx.arc(x, y - 18.5 * z, 3.8 * z, Math.PI, 0); ctx.fill();

    // Class-distinct iconic gear!
    if (u.type === "shield") {
      // Brass round shield
      ctx.fillStyle = "#f0be42"; ctx.strokeStyle = "#fff4bd"; ctx.lineWidth = 1.2 * z;
      ctx.beginPath(); ctx.arc(x + 5.5 * z, y - 9 * z, 5 * z, 0, 6.29); ctx.fill(); ctx.stroke();
    } else if (u.type === "archer") {
      // Curved bow
      ctx.strokeStyle = "#f5d790"; ctx.lineWidth = 1.8 * z;
      ctx.beginPath(); ctx.arc(x + 5 * z, y - 10 * z, 5.5 * z, -1.1, 1.1); ctx.stroke();
    } else if (u.type === "healer") {
      // Glowing lantern staff
      ctx.strokeStyle = "#a87628"; ctx.lineWidth = 1.5 * z;
      ctx.beginPath(); ctx.moveTo(x + 6 * z, y - 2 * z); ctx.lineTo(x + 6 * z, y - 18 * z); ctx.stroke();
      ctx.fillStyle = "#fff2a0"; ctx.beginPath(); ctx.arc(x + 6 * z, y - 19 * z, 3.2 * z, 0, 6.29); ctx.fill();
    } else if (u.type === "tide") {
      // Turquoise wave staff
      ctx.strokeStyle = "#5ee7ff"; ctx.lineWidth = 1.8 * z;
      ctx.beginPath(); ctx.moveTo(x + 6 * z, y - 2 * z); ctx.lineTo(x + 6 * z, y - 19 * z); ctx.stroke();
      ctx.fillStyle = "#7cf7ff"; ctx.beginPath(); ctx.arc(x + 6 * z, y - 20 * z, 3.6 * z, 0, 6.29); ctx.fill();
    }

    drawHpBar(ctx, x, y - 25 * z, 18 * z, u.hp / u.maxHp, "#5be896");
    ctx.restore();
  }

  /* ---------- Natural/Abstract Enemies & Boss Colossus (Zero religious symbols, zero gore) ---------- */
  function drawEnemy(ctx, e, cam, now) {
    var p = isoToScreen(e.gx, e.gy, cam);
    var z = cam.z;
    var x = p.x, y = p.y;
    var sc = e.type === "boss" ? 1.85 : 1.0;

    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.32)";
    ctx.beginPath(); ctx.ellipse(x, y + 2 * z, 8 * z * sc, 4 * z * sc, 0, 0, 6.29); ctx.fill();

    if (e.type === "storm") {
      // Spinning layered sandstorm vortex
      for (var r = 0; r < 4; r++) {
        var rw = (4 + r * 3.2) * z;
        var ry = y - (3 + r * 4.5) * z;
        var ox = Math.sin(now * 0.012 + r + e.uid) * 2.5 * z;
        ctx.fillStyle = e.hitFx > 0 ? "#ffffff" : (r % 2 ? "#c29258" : "#8f6236");
        ctx.beginPath(); ctx.ellipse(x + ox, ry, rw, rw * 0.36, 0, 0, 6.29); ctx.fill();
      }
    } else if (e.type === "locust") {
      // Darting shadow locust swarm cluster
      for (var k = 0; k < 5; k++) {
        var ang = now * 0.012 + k * 1.25 + e.uid;
        var lx = x + Math.cos(ang) * 7 * z;
        var ly = y - 10 * z + Math.sin(ang * 1.5) * 4 * z;
        ctx.fillStyle = e.hitFx > 0 ? "#ffffff" : "#3a281e";
        ctx.beginPath(); ctx.ellipse(lx, ly, 3.2 * z, 1.8 * z, ang, 0, 6.29); ctx.fill();
        ctx.fillStyle = "rgba(255,210,130,0.6)";
        ctx.beginPath(); ctx.ellipse(lx, ly - 1.5 * z, 2.5 * z, 1.1 * z, -0.4, 0, 6.29); ctx.fill();
      }
    } else if (e.type === "ember") {
      // Cracked obsidian-ember stone elemental
      var ey = y - 11 * z + Math.sin(now * 0.008 + e.uid) * 2 * z;
      ctx.fillStyle = e.hitFx > 0 ? "#ffffff" : "#2b1b22";
      ctx.beginPath(); ctx.arc(x, ey, 8.5 * z, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#ff7324"; ctx.lineWidth = 2 * z;
      ctx.beginPath(); ctx.moveTo(x - 5 * z, ey - 3 * z); ctx.lineTo(x, ey + 2 * z); ctx.lineTo(x + 5 * z, ey - 2 * z); ctx.stroke();
      ctx.fillStyle = "#ffd059"; ctx.beginPath(); ctx.arc(x, ey, 2.6 * z, 0, 6.29); ctx.fill();
    } else if (e.type === "boss") {
      // Towering Giant Sand Colossus (natural stone-and-sand construct)
      var by = y - 20 * z + Math.sin(now * 0.005) * 2.5 * z;
      // Telegraph shockwave ring
      if (e.slamT && e.slamT > 0) {
        ctx.strokeStyle = "rgba(255, 130, 50, " + e.slamT + ")"; ctx.lineWidth = 3 * z;
        ctx.beginPath(); ctx.ellipse(x, y, (1.2 - e.slamT) * 44 * z, (1.2 - e.slamT) * 22 * z, 0, 0, 6.29); ctx.stroke();
      }
      // Massive rocky torso & shoulders
      ctx.fillStyle = e.hitFx > 0 ? "#ffffff" : "#5c3d28";
      ctx.beginPath();
      ctx.moveTo(x - 16 * z, y - 4 * z); ctx.lineTo(x - 20 * z, by - 6 * z);
      ctx.lineTo(x, by - 16 * z); ctx.lineTo(x + 20 * z, by - 6 * z);
      ctx.lineTo(x + 16 * z, y - 4 * z); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#d99e52"; ctx.lineWidth = 2 * z; ctx.stroke();
      // Glowing desert-amber core
      ctx.fillStyle = "#ff9d3b"; ctx.beginPath(); ctx.arc(x, by + 1 * z, 5.5 * z, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#fff2a8"; ctx.beginPath(); ctx.arc(x, by + 1 * z, 2.6 * z, 0, 6.29); ctx.fill();
    }

    drawHpBar(ctx, x, y - (e.type === "boss" ? 46 : 24) * z, (e.type === "boss" ? 40 : 18) * z, e.hp / e.maxHp, e.type === "boss" ? "#ff9b38" : "#ff6b6b");
    ctx.restore();
  }

  function drawHpBar(ctx, cx, y, w, ratio, col) {
    ratio = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = "rgba(8,12,18,0.72)";
    ctx.fillRect(cx - w * 0.5, y, w, 4);
    ctx.fillStyle = col;
    ctx.fillRect(cx - w * 0.5 + 0.5, y + 0.5, (w - 1) * ratio, 3);
  }

  function drawProjectilesAndFx(ctx, projs, fx, cam) {
    var z = cam.z;
    projs.forEach(function (pr) {
      var p = isoToScreen(pr.gx, pr.gy, cam);
      var py = p.y - 12 * z;
      ctx.save();
      ctx.fillStyle = pr.col;
      ctx.shadowColor = pr.col; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(p.x, py, (pr.r || 3.2) * z, 0, 6.29); ctx.fill();
      ctx.restore();
    });

    fx.forEach(function (f) {
      var p = isoToScreen(f.gx, f.gy, cam);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, f.life / f.max));
      if (f.kind === "ring") {
        var rr = (1 - f.life / f.max) * (f.rad || 46) * z;
        ctx.strokeStyle = f.col; ctx.lineWidth = 3 * z;
        ctx.beginPath(); ctx.ellipse(p.x, p.y - 4 * z, rr, rr * 0.52, 0, 0, 6.29); ctx.stroke();
      } else if (f.kind === "txt") {
        var dy = (1 - f.life / f.max) * 22 * z;
        ctx.font = "900 " + Math.round(11 * z) + "px system-ui,sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillText(f.txt, p.x + 1, p.y - 22 * z - dy + 1);
        ctx.fillStyle = f.col; ctx.fillText(f.txt, p.x, p.y - 22 * z - dy);
      }
      ctx.restore();
    });
  }

  window.OV_ART = {
    GRID: GRID,
    isoToScreen: isoToScreen,
    screenToIso: screenToIso,
    drawSkyAndOasis: drawSkyAndOasis,
    drawIslandGrid: drawIslandGrid,
    drawBuilding: drawBuilding,
    drawNightLights: drawNightLights,
    drawVillager: drawVillager,
    drawSoldier: drawSoldier,
    drawEnemy: drawEnemy,
    drawProjectilesAndFx: drawProjectilesAndFx
  };
})();

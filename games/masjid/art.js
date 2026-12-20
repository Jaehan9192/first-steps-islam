/* 오아시스 성채 마을 v9.5 — 16x16 Desert Plateau Isometric Sprite + Road Lane VFX Renderer
   Pure Arabian desert plateau backdrop (ZERO sea/ocean), natural desert-to-oasis terrain, 3 wide open roads,
   Desert Raid Gates, animated crimson marching arrows, uncluttered buildings (no permanent Lv tags),
   and 100% faceless defenders & Ancient Dark-Iron Siege Legion sprites! */
(function () {
  "use strict";

  var GRID = 16;
  var TW = 54, TH = 28; // Crisp 16x16 isometric tile dimensions

  var SPRITE_FILES = {
    masjid_lv1:   "sprites/masjid_lv1.webp",
    masjid_lv4:   "sprites/masjid_lv4.webp",
    house:        "sprites/house.webp",
    bazaar:       "sprites/bazaar.webp",
    farm:         "sprites/farm.webp",
    fountain:     "sprites/fountain.webp",
    tower:        "sprites/tower.webp",
    wall:         "sprites/wall.webp",
    barracks:     "sprites/barracks.webp",
    garden:       "sprites/garden.webp",
    tent:         "sprites/tent.webp",
    camel:        "sprites/camel.webp",
    backdrop:     "sprites/backdrop.webp",
    unit_shield:  "sprites/unit_shield.webp",
    unit_archer:  "sprites/unit_archer.webp",
    unit_healer:  "sprites/unit_healer.webp",
    unit_tide:    "sprites/unit_tide.webp",
    enemy_vortex: "sprites/enemy_vortex.webp",
    enemy_locust: "sprites/enemy_locust.webp",
    enemy_golem:  "sprites/enemy_golem.webp",
    enemy_boss:   "sprites/enemy_boss.webp"
  };

  var SPRITES = {};
  Object.keys(SPRITE_FILES).forEach(function (k) {
    var img = new Image();
    img.src = SPRITE_FILES[k];
    SPRITES[k] = img;
  });

  function spriteReady(k) {
    var im = SPRITES[k];
    return im && im.complete && im.naturalWidth > 0 ? im : null;
  }

  var SPRITE_CFG = {
    mosque:   { w: 1.78, yOff: 15 },
    house:    { w: 1.32, yOff: 11 },
    bazaar:   { w: 1.34, yOff: 11 },
    farm:     { w: 1.30, yOff: 10 },
    fountain: { w: 1.24, yOff: 9  },
    tower:    { w: 1.15, yOff: 13 },
    wall:     { w: 1.14, yOff: 10 },
    barracks: { w: 1.34, yOff: 11 },
    garden:   { w: 1.22, yOff: 9  },
    tent:     { w: 1.38, yOff: 12 }
  };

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
    ctx.moveTo(x, y - rh); ctx.lineTo(x + rw, y);
    ctx.lineTo(x, y + rh); ctx.lineTo(x - rw, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }

  function isoBox(ctx, x, y, rw, rh, h, cTop, cLeft, cRight, stroke) {
    ctx.beginPath();
    ctx.moveTo(x - rw, y); ctx.lineTo(x, y + rh); ctx.lineTo(x, y + rh - h); ctx.lineTo(x - rw, y - h);
    ctx.closePath();
    ctx.fillStyle = cLeft; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.stroke(); }

    ctx.beginPath();
    ctx.moveTo(x + rw, y); ctx.lineTo(x, y + rh); ctx.lineTo(x, y + rh - h); ctx.lineTo(x + rw, y - h);
    ctx.closePath();
    ctx.fillStyle = cRight; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.stroke(); }

    isoDiamond(ctx, x, y - h, rw, rh, cTop, stroke, 0.8);
  }

  /* ---------- 1. Dry Arabian Desert Plateau Backdrop (ZERO Ocean/Water) ---------- */
  function drawSkyAndOasis(ctx, W, H, cam, tod, now) {
    var bd = spriteReady("backdrop");
    if (bd) {
      var sc = Math.max(W / bd.naturalWidth, H / bd.naturalHeight);
      var dw = bd.naturalWidth * sc, dh = bd.naturalHeight * sc;
      ctx.drawImage(bd, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
      if (tod === "dusk") {
        var dg = ctx.createLinearGradient(0, 0, 0, H);
        dg.addColorStop(0, "rgba(74,26,72,0.58)");
        dg.addColorStop(0.45, "rgba(218,98,64,0.40)");
        dg.addColorStop(1, "rgba(42,26,18,0.52)");
        ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H);
      } else if (tod === "night") {
        var ng = ctx.createLinearGradient(0, 0, 0, H);
        ng.addColorStop(0, "rgba(6,14,38,0.82)");
        ng.addColorStop(0.5, "rgba(12,24,48,0.74)");
        ng.addColorStop(1, "rgba(16,18,32,0.76)");
        ctx.fillStyle = ng; ctx.fillRect(0, 0, W, H);
      }
    } else {
      var g = ctx.createLinearGradient(0, 0, 0, H);
      if (tod === "night") { g.addColorStop(0, "#070f24"); g.addColorStop(1, "#1e1a18"); }
      else if (tod === "dusk") { g.addColorStop(0, "#38204c"); g.addColorStop(0.5, "#d87a4e"); g.addColorStop(1, "#6b4328"); }
      else { g.addColorStop(0, "#4ca4e0"); g.addColorStop(0.45, "#f0d49a"); g.addColorStop(1, "#c89650"); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    if (tod !== "day") {
      var sa = tod === "night" ? 0.90 : 0.35;
      ctx.fillStyle = "#fff8dc";
      for (var i = 0; i < 46; i++) {
        var sx = ((i * 89 + 13) % 100) / 100 * W;
        var sy = ((i * 47 + 7) % 100) / 100 * (H * 0.32);
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(now * 0.0022 + i));
        ctx.globalAlpha = sa * tw;
        ctx.beginPath(); ctx.arc(sx, sy, i % 5 === 0 ? 1.8 : 1.0, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (tod === "night") {
        var mx = W * 0.82, my = H * 0.13;
        var mg = ctx.createRadialGradient(mx, my, 2, mx, my, 60);
        mg.addColorStop(0, "rgba(235,248,255,0.92)");
        mg.addColorStop(0.35, "rgba(160,210,255,0.28)");
        mg.addColorStop(1, "rgba(160,210,255,0)");
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 60, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#f2f8ff"; ctx.beginPath(); ctx.arc(mx, my, 12, 0, 6.29); ctx.fill();
      }
    }

    // Subtle drifting warm golden desert wind-dust streaks (NO water!)
    ctx.strokeStyle = tod === "night" ? "rgba(220,195,140,0.06)" : "rgba(255,242,205,0.16)";
    ctx.lineWidth = 1.4;
    for (var r = 0; r < 10; r++) {
      var rx = ((r * 119 + now * 0.018) % (W + 90)) - 45;
      var ry = H * 0.38 + (r * 49) % (H * 0.56);
      var rw = 24 + (r % 3) * 14;
      ctx.beginPath();
      ctx.moveTo(rx - rw * 0.5, ry);
      ctx.quadraticCurveTo(rx, ry - 2, rx + rw * 0.5, ry);
      ctx.stroke();
    }
  }

  /* ---------- 2. 16x16 Desert-to-Oasis Plateau + 3 Wide Open Roads + Raid Gates + Marching Arrows ---------- */
  function drawIslandGrid(ctx, cam, tod, now, opts) {
    opts = opts || {};
    var D = window.OV_DATA;
    var pTop = isoToScreen(0, 0, cam);
    var pRight = isoToScreen(GRID, 0, cam);
    var pBot = isoToScreen(GRID, GRID, cam);
    var pLeft = isoToScreen(0, GRID, cam);
    var z = cam.z;
    var cliff = 26 * z;

    // Grounded sandstone shadow beneath the desert plateau (NO sea/water foam!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pLeft.x - 10 * z, pLeft.y + cliff + 8 * z);
    ctx.lineTo(pBot.x, pBot.y + cliff + 16 * z);
    ctx.lineTo(pRight.x + 10 * z, pRight.y + cliff + 8 * z);
    ctx.lineTo(pBot.x, pBot.y + 4 * z);
    ctx.closePath();
    ctx.fillStyle = "rgba(42,24,10,0.34)";
    ctx.fill();
    ctx.restore();

    // Sculpted sandstone plateau cliff faces
    ctx.beginPath();
    ctx.moveTo(pLeft.x, pLeft.y); ctx.lineTo(pBot.x, pBot.y);
    ctx.lineTo(pBot.x, pBot.y + cliff); ctx.lineTo(pLeft.x, pLeft.y + cliff);
    ctx.closePath();
    ctx.fillStyle = tod === "night" ? "#3c3024" : tod === "dusk" ? "#8c563a" : "#c08d52";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(pRight.x, pRight.y); ctx.lineTo(pBot.x, pBot.y);
    ctx.lineTo(pBot.x, pBot.y + cliff); ctx.lineTo(pRight.x, pRight.y + cliff);
    ctx.closePath();
    ctx.fillStyle = tod === "night" ? "#2a2119" : tod === "dusk" ? "#6a3d2a" : "#9c6d3b";
    ctx.fill();

    // Natural Desert-to-Oasis Terrain palette
    var grass1 = tod === "night" ? "#2a4a3f" : tod === "dusk" ? "#7a864e" : "#7dc46c";
    var grass2 = tod === "night" ? "#244137" : tod === "dusk" ? "#6f7b46" : "#71b861";
    var trans1 = tod === "night" ? "#3f4634" : tod === "dusk" ? "#9e854e" : "#b8be73";
    var trans2 = tod === "night" ? "#383e2f" : tod === "dusk" ? "#917a47" : "#adb36a";
    var sand1  = tod === "night" ? "#4e4334" : tod === "dusk" ? "#b88756" : "#e5c78a";
    var sand2  = tod === "night" ? "#463c2e" : tod === "dusk" ? "#aa7c4e" : "#dcba7c";
    var road1  = tod === "night" ? "#5d5242" : tod === "dusk" ? "#cca576" : "#f2e3c2";
    var road2  = tod === "night" ? "#554b3c" : tod === "dusk" ? "#c0996c" : "#e8d6af";
    var lineC  = tod === "night" ? "rgba(255,240,190,0.06)" : "rgba(160,120,65,0.16)";

    for (var gy = 0; gy < GRID; gy++) {
      for (var gx = 0; gx < GRID; gx++) {
        var c = isoToScreen(gx + 0.5, gy + 0.5, cam);
        var isRoad = D.isRoadTile(gx, gy);
        var isPond = D.isPondTile && D.isPondTile(gx, gy);
        var dist = Math.hypot(gx - 7, gy - 7);
        var even = (gx + gy) % 2 === 0;
        var fill;
        if (isPond) fill = tod === "night" ? "#16696e" : tod === "dusk" ? "#268582" : (even ? "#22bfb3" : "#1db2a6");
        else if (isRoad) fill = even ? road1 : road2;
        else if (dist <= 4.3) fill = even ? grass1 : grass2;
        else if (dist <= 5.5) fill = even ? trans1 : trans2;
        else fill = even ? sand1 : sand2;

        isoDiamond(ctx, c.x, c.y, TW * 0.5 * z, TH * 0.5 * z, fill, isRoad ? "rgba(170,132,78,0.42)" : lineC, isRoad ? 1.1 : 0.7);

        // Subtle stone paver center accent on open roads
        if (isRoad) {
          isoDiamond(ctx, c.x, c.y, TW * 0.28 * z, TH * 0.28 * z, "rgba(255,248,228,0.22)", null);
        }
        // Shimmering emerald oasis water ripples & sunlight sparkles inside pond tiles!
        if (isPond) {
          isoDiamond(ctx, c.x, c.y, TW * 0.48 * z, TH * 0.48 * z, null, tod === "night" ? "rgba(120,230,225,0.25)" : "rgba(235,212,155,0.75)", 1.6);
          var wp = (now * 0.0024 + gx * 0.37 + gy * 0.53) % 1;
          ctx.strokeStyle = "rgba(215,255,252," + ((1 - wp) * 0.55).toFixed(2) + ")";
          ctx.lineWidth = Math.max(1, 1.5 * z);
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, (4 + wp * 14) * z, (2 + wp * 7) * z, 0, 0, 6.29);
          ctx.stroke();
        }

        // Battle deployment highlight (inner oasis + open roads)
        if (opts.battleMode && opts.deployActive && (dist <= 6.2 || isRoad)) {
          var pulse = 0.14 + 0.10 * Math.sin(now * 0.008 + (gx + gy) * 0.35);
          isoDiamond(ctx, c.x, c.y, TW * 0.47 * z, TH * 0.47 * z,
            "rgba(80,255,165," + pulse.toFixed(2) + ")",
            "rgba(145,255,200,0.45)", 1.0);
        }

        // Empty tile quick-build highlight
        if (opts.quickTile && opts.quickTile.gx === gx && opts.quickTile.gy === gy) {
          var qp = 0.35 + 0.20 * Math.sin(now * 0.009);
          isoDiamond(ctx, c.x, c.y, TW * 0.49 * z, TH * 0.49 * z,
            opts.quickBlocked ? "rgba(255,120,100," + qp.toFixed(2) + ")" : "rgba(255,214,82," + qp.toFixed(2) + ")",
            opts.quickBlocked ? "#ffb0a0" : "#fff2a6", 2.4);
        } else if (opts.highlight && opts.highlight.gx === gx && opts.highlight.gy === gy) {
          isoDiamond(ctx, c.x, c.y, TW * 0.48 * z, TH * 0.48 * z,
            opts.highlight.ok ? "rgba(95,245,195,0.34)" : "rgba(255,100,100,0.38)",
            opts.highlight.ok ? "#7cf5d2" : "#ff8585", 2.0);
        }
      }
    }

    // Swaying date palm grove framing the on-map emerald oasis pond at (9..10, 3..4)!
    var pSw = Math.sin(now * 0.0022) * 3.5 * z;
    [
      { gx: 9.05, gy: 3.05, h: 30 },
      { gx: 10.95, gy: 3.15, h: 34 },
      { gx: 10.9, gy: 4.9, h: 28 }
    ].forEach(function (pm, idx) {
      var pc = isoToScreen(pm.gx, pm.gy, cam);
      drawMiniPalm(ctx, pc.x, pc.y, pm.h * z, pSw * (idx % 2 === 0 ? 1 : -0.8), true);
    });

    // Outer plateau sandstone rim
    ctx.beginPath();
    ctx.moveTo(pTop.x, pTop.y); ctx.lineTo(pRight.x, pRight.y);
    ctx.lineTo(pBot.x, pBot.y); ctx.lineTo(pLeft.x, pLeft.y);
    ctx.closePath();
    ctx.strokeStyle = tod === "night" ? "rgba(255,220,130,0.22)" : "rgba(255,245,205,0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3 Desert Raid Gate Markers at the outer ends of the 3 open roads!
    var activeLanes = opts.activeLanes || [0, 1, 2];
    D.ROADS.forEach(function (rd) {
      var isAct = opts.battleMode && activeLanes.indexOf(rd.id) >= 0;
      var sc = isoToScreen(rd.gate.gx, rd.gate.gy, cam);

      // Dark-iron desert raid banner posts flanking the road entrance
      ctx.save();
      if (isAct) {
        var gp = 0.55 + 0.45 * Math.sin(now * 0.008 + rd.id * 1.3);
        var pg = ctx.createRadialGradient(sc.x, sc.y, 2 * z, sc.x, sc.y, 32 * z);
        pg.addColorStop(0, "rgba(255,95,45," + (0.68 * gp).toFixed(2) + ")");
        pg.addColorStop(0.6, "rgba(200,32,26," + (0.38 * gp).toFixed(2) + ")");
        pg.addColorStop(1, "rgba(180,20,20,0)");
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.ellipse(sc.x, sc.y, 32 * z, 18 * z, 0, 0, 6.29); ctx.fill();
      }
      // Twin dark-iron camp standards
      [-14, 14].forEach(function (ox) {
        var px = sc.x + ox * z, py = sc.y;
        ctx.strokeStyle = "#3a2d28"; ctx.lineWidth = Math.max(2, 3 * z);
        ctx.beginPath(); ctx.moveTo(px, py + 4 * z); ctx.lineTo(px, py - 24 * z); ctx.stroke();
        // Dark crimson war pennant (no religious symbols)
        ctx.fillStyle = isAct ? "#d9342b" : "#782824";
        ctx.beginPath();
        ctx.moveTo(px, py - 23 * z); ctx.lineTo(px + 12 * z, py - 18 * z); ctx.lineTo(px, py - 12 * z);
        ctx.closePath(); ctx.fill();
      });
      ctx.restore();

      // Animated Glowing Crimson/Amber Marching Chevron Arrows along active battle road lanes!
      if (isAct) {
        var steps = 5;
        for (var k = 0; k < steps; k++) {
          var frac = ((now * 0.00055 + k / steps) % 1);
          // From gate (0.06) to near citadel (0.86)
          var u = 0.06 + frac * 0.80;
          var ax = rd.gate.gx + (rd.target.gx - rd.gate.gx) * u;
          var ay = rd.gate.gy + (rd.target.gy - rd.gate.gy) * u;
          var p0 = isoToScreen(ax, ay, cam);
          var p1 = isoToScreen(ax + rd.dx * 0.6, ay + rd.dy * 0.6, cam);
          var ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);

          ctx.save();
          ctx.translate(p0.x, p0.y);
          ctx.rotate(ang);
          ctx.globalAlpha = Math.sin(frac * Math.PI) * 0.92;
          ctx.fillStyle = "#ff5b36";
          ctx.strokeStyle = "#ffe28a";
          ctx.lineWidth = Math.max(1.2, 1.8 * z);
          ctx.beginPath();
          ctx.moveTo(11 * z, 0);
          ctx.lineTo(-5 * z, -7 * z);
          ctx.lineTo(-1 * z, 0);
          ctx.lineTo(-5 * z, 7 * z);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
    });
  }

  /* ---------- 3. Uncluttered Illustrated Building Renderer (NO Permanent Lv Badges!) ---------- */
  function drawBuilding(ctx, b, cam, tod, now, selected, battleHpRatio, harvestReadyAmt) {
    var c = isoToScreen(b.gx + 0.5, b.gy + 0.5, cam);
    var x = c.x, y = c.y, z = cam.z, lv = b.lv || 1;

    if (selected) {
      var sp = 0.55 + 0.35 * Math.sin(now * 0.009);
      isoDiamond(ctx, x, y, TW * 0.52 * z, TH * 0.52 * z, "rgba(255,216,84,0.30)", "rgba(255,244,160," + sp.toFixed(2) + ")", 2.8);
    }

    var popScale = (b._pop && b._pop > 0) ? (1 + Math.sin(b._pop * Math.PI) * 0.16) : 1;
    var sprKey = b.type === "mosque" ? (lv >= 4 ? "masjid_lv4" : "masjid_lv1") : (SPRITE_CFG[b.type] ? b.type : null);
    var spr = sprKey ? spriteReady(sprKey) : null;

    if (spr) {
      var cfg = SPRITE_CFG[b.type];
      var dw = TW * cfg.w * z * popScale;
      if (b.type !== "mosque" && lv > 1) dw *= (1 + (lv - 1) * 0.035);
      var dh = dw * (spr.naturalHeight / spr.naturalWidth);
      var drawX = x - dw * 0.5;
      var drawY = y + cfg.yOff * z - dh;

      ctx.save();
      ctx.fillStyle = tod === "night" ? "rgba(0,0,0,0.44)" : "rgba(38,24,10,0.28)";
      ctx.beginPath();
      ctx.ellipse(x, y + 4 * z, dw * 0.38, TH * 0.42 * z, 0, 0, 6.29);
      ctx.fill();

      ctx.drawImage(spr, drawX, drawY, dw, dh);

      if (tod === "night") {
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = "rgba(18,38,78,0.22)";
        ctx.fillRect(drawX, drawY, dw, dh);
      } else if (tod === "dusk") {
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = "rgba(255,130,65,0.10)";
        ctx.fillRect(drawX, drawY, dw, dh);
      }
      ctx.restore();

      // Animated water sparkles on Fountain inside the oasis
      if (b.type === "fountain") {
        ctx.fillStyle = "rgba(210,255,255,0.88)";
        for (var spk = 0; spk < 5; spk++) {
          var t = (now * 0.004 + spk * 0.21) % 1;
          var sx = x + Math.cos(spk * 1.3 + now * 0.002) * 9 * z * t;
          var sy = y - 14 * z - Math.sin(t * Math.PI) * 12 * z;
          ctx.beginPath(); ctx.arc(sx, sy, (2.0 - t) * z, 0, 6.29); ctx.fill();
        }
      }

      // Pulsing golden crystal beacon on Watchtower
      if (b.type === "tower") {
        var tp = 0.65 + 0.35 * Math.sin(now * 0.007 + b.uid);
        var tg = ctx.createRadialGradient(x, drawY + dh * 0.14, 1, x, drawY + dh * 0.14, 20 * z);
        tg.addColorStop(0, "rgba(255,244,160," + (0.85 * tp).toFixed(2) + ")");
        tg.addColorStop(1, "rgba(255,180,50,0)");
        ctx.fillStyle = tg;
        ctx.beginPath(); ctx.arc(x, drawY + dh * 0.14, 20 * z, 0, 6.29); ctx.fill();
      }

      // Floating Coin Harvest Bubble in Village Mode ONLY (clean & minimal)
      if (harvestReadyAmt && harvestReadyAmt > 0 && battleHpRatio === null) {
        var bob = Math.sin(now * 0.006 + b.uid) * 4 * z;
        var by = drawY - 8 * z + bob;
        var br = Math.max(15, 19 * z);
        b._coinHit = { x: x, y: by, r: br * 1.45 };

        ctx.save();
        var pw = Math.max(46, 54 * z), ph = Math.max(20, 23 * z);
        ctx.fillStyle = "rgba(24,40,44,0.92)";
        ctx.strokeStyle = "#ffd95c";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x - pw * 0.5, by - ph * 0.5, pw, ph, ph * 0.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffe680";
        ctx.font = "900 " + Math.max(10, Math.round(11 * z)) + "px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("🪙 +" + harvestReadyAmt, x, by + 0.5);
        ctx.restore();
      } else {
        b._coinHit = null;
      }

      // In Battle Mode: ONLY show HP bar if the building has actually taken damage!
      if (battleHpRatio !== null && battleHpRatio !== undefined && battleHpRatio < 0.999) {
        drawHpBar(ctx, x, drawY - 5 * z, Math.max(24, 34 * z), battleHpRatio, battleHpRatio > 0.45 ? "#57e39d" : "#ff6b6b");
      }
      return;
    }

    // Procedural ground-flush decor items (path, palm, lantern, gate, spring)
    b._coinHit = null;
    var sTop = tod === "night" ? "#a68d68" : "#f4e0b8";
    var sLeft = tod === "night" ? "#78644a" : "#dfc18d";
    var sRight = tod === "night" ? "#5c4c38" : "#c5a16a";
    var turq = tod === "night" ? "#1d857c" : "#22b8a6";
    var gold = "#f7cc54";

    if (b.type === "path") {
      isoDiamond(ctx, x, y, TW * 0.44 * z, TH * 0.44 * z, lv >= 3 ? "#d8c398" : "#e3d1ab", "#b89b6a", 1);
      isoDiamond(ctx, x, y, TW * 0.24 * z, TH * 0.24 * z, lv >= 2 ? turq : "#d4b782", lv >= 4 ? gold : null, 1.3);
    } else if (b.type === "palm") {
      drawMiniPalm(ctx, x - 5 * z, y + 3 * z, (22 + lv * 3) * z, Math.sin(now * 0.002 + b.gx) * 3 * z, true);
      if (lv >= 2) drawMiniPalm(ctx, x + 8 * z, y - 2 * z, (16 + lv * 2) * z, Math.cos(now * 0.0022 + b.gy) * 2.5 * z, lv >= 3);
    } else if (b.type === "lantern") {
      isoBox(ctx, x, y + 2 * z, 5 * z, 3 * z, 4 * z, sTop, sLeft, sRight);
      ctx.strokeStyle = "#3c3123"; ctx.lineWidth = Math.max(1.5, 2.6 * z);
      ctx.beginPath(); ctx.moveTo(x, y - 2 * z); ctx.lineTo(x, y - (22 + lv * 2) * z); ctx.stroke();
      ctx.fillStyle = tod === "day" ? "#ffdc78" : "#fff5b8";
      ctx.beginPath(); ctx.arc(x, y - (24 + lv * 2) * z, (4.2 + lv * 0.3) * z, 0, 6.29); ctx.fill();
    } else if (b.type === "gate") {
      var gh = (24 + lv * 3) * z;
      isoBox(ctx, x - 12 * z, y + 2 * z, 6 * z, 4 * z, gh, sTop, sLeft, sRight, "#9e7c4c");
      isoBox(ctx, x + 12 * z, y + 2 * z, 6 * z, 4 * z, gh, sTop, sLeft, sRight, "#9e7c4c");
      isoBox(ctx, x, y - gh + 7 * z, 18 * z, 6 * z, 6 * z, turq, sLeft, sRight, gold);
    } else if (b.type === "spring") {
      isoDiamond(ctx, x, y + 2 * z, 20 * z, 11 * z, "#cbb386", "#9a7d50", 1.1);
      isoDiamond(ctx, x, y + 1 * z, 16 * z, 8.5 * z, "#42e3d4", "#aefcf4", 1.1);
      var spP = (now * 0.004) % 1;
      ctx.strokeStyle = "rgba(220,255,252," + (1 - spP).toFixed(2) + ")";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(x, y, (4 + spP * 13) * z, (2 + spP * 7) * z, 0, 0, 6.29); ctx.stroke();
    } else {
      isoBox(ctx, x, y + 4 * z, 18 * z, 10 * z, 18 * z, sTop, sLeft, sRight, "#9a7a4a");
    }

    if (battleHpRatio !== null && battleHpRatio !== undefined && battleHpRatio < 0.999) {
      drawHpBar(ctx, x, y - 30 * z, Math.max(22, 30 * z), battleHpRatio, battleHpRatio > 0.45 ? "#57e39d" : "#ff6b6b");
    }
  }

  function drawMiniPalm(ctx, x, y, h, sway, dates) {
    ctx.strokeStyle = "#8a5a32"; ctx.lineWidth = Math.max(2, h * 0.13); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * 0.4, y - h * 0.55, x + sway, y - h); ctx.stroke();
    var tx = x + sway, ty = y - h;
    if (dates) {
      ctx.fillStyle = "#c97a2b";
      ctx.beginPath(); ctx.arc(tx - 2, ty + 3, 2.2, 0, 6.29); ctx.arc(tx + 2, ty + 3.5, 2.2, 0, 6.29); ctx.fill();
    }
    ctx.strokeStyle = "#2d8a4e"; ctx.lineWidth = Math.max(1.8, h * 0.11);
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2 + 0.3;
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * h * 0.38, ty - h * 0.14 + Math.sin(a) * h * 0.12, tx + Math.cos(a) * h * 0.62, ty + Math.sin(a) * h * 0.28 + 3);
      ctx.stroke();
    }
  }

  /* ---------- 4. Warm Night/Dusk Lantern Halos ---------- */
  function drawNightLights(ctx, buildings, cam, tod, now) {
    if (tod === "day") return;
    var alpha = tod === "night" ? 0.34 : 0.20;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    buildings.forEach(function (b) {
      if (b.type === "lantern" || b.type === "mosque" || b.type === "tower" || b.type === "house" || b.type === "bazaar" || b.type === "garden") {
        var c = isoToScreen(b.gx + 0.5, b.gy + 0.5, cam);
        var rad = (b.type === "mosque" ? 78 : b.type === "lantern" || b.type === "tower" ? 56 : 42) * cam.z;
        var flick = 0.90 + 0.10 * Math.sin(now * 0.006 + b.uid);
        var g = ctx.createRadialGradient(c.x, c.y - 14 * cam.z, 2, c.x, c.y - 14 * cam.z, rad * flick);
        g.addColorStop(0, "rgba(255,220,120," + alpha + ")");
        g.addColorStop(0.55, "rgba(255,165,65," + (alpha * 0.36) + ")");
        g.addColorStop(1, "rgba(255,150,40,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(c.x, c.y - 14 * cam.z, rad * flick, 0, 6.29); ctx.fill();
      }
    });
    ctx.restore();
  }

  /* ---------- 5. Faceless Villagers (ZERO eyes/mouths) ---------- */
  function drawVillager(ctx, v, cam, now) {
    var c = isoToScreen(v.gx, v.gy, cam);
    var z = cam.z, bob = Math.abs(Math.sin(now * 0.008 + v.ph)) * 2.2 * z;
    var x = c.x, y = c.y - bob;
    ctx.fillStyle = "rgba(0,0,0,0.26)";
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 1.5 * z, 5 * z, 2.5 * z, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = v.robe;
    ctx.beginPath();
    ctx.moveTo(x - 4.2 * z, y); ctx.lineTo(x + 4.2 * z, y);
    ctx.lineTo(x + 2.8 * z, y - 11 * z); ctx.lineTo(x - 2.8 * z, y - 11 * z);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#d9b48f";
    ctx.beginPath(); ctx.arc(x, y - 13.5 * z, 3.2 * z, 0, 6.29); ctx.fill();
    ctx.fillStyle = v.scarf;
    ctx.beginPath(); ctx.arc(x, y - 14.6 * z, 3.5 * z, Math.PI, 0); ctx.fill();
  }

  /* ---------- 5b. Ambient Arabian Caravan Camels (Village Mode Only) ---------- */
  function drawCamel(ctx, cm, cam, now) {
    var c = isoToScreen(cm.gx, cm.gy, cam);
    var z = cam.z;
    var bob = cm.moving ? Math.abs(Math.sin(now * 0.007 + cm.ph)) * 2.5 * z : Math.sin(now * 0.003 + cm.ph) * 0.9 * z;
    var dir = cm.dir < 0 ? -1 : 1;
    var x = c.x, y = c.y - bob;

    ctx.save();
    ctx.fillStyle = "rgba(38,24,10,0.30)";
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 3 * z, 15 * z, 7.5 * z, 0, 0, 6.29); ctx.fill();
    var spr = spriteReady("camel");
    if (spr) {
      var th = 44 * z;
      var tw = th * (spr.naturalWidth / spr.naturalHeight);
      ctx.translate(x, y + 6 * z);
      ctx.scale(dir, 1);
      ctx.drawImage(spr, -tw * 0.5, -th, tw, th);
    }
    ctx.restore();
  }

  /* ---------- 6. Illustrated Faceless Defenders ---------- */
  function drawSoldier(ctx, u, cam, now) {
    var c = isoToScreen(u.gx, u.gy, cam);
    var z = cam.z;
    var walkHop = Math.abs(Math.sin(now * 0.011 + u.id * 1.7)) * 3.5 * z;
    var tilt = Math.sin(now * 0.011 + u.id * 1.7) * 0.055;
    var lunge = u._swing ? Math.sin(u._swing * Math.PI) * 7 * z : 0;
    var dir = u._dir < 0 ? -1 : 1;
    var x = c.x + lunge * dir;
    var y = c.y - walkHop;

    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.36)";
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 3 * z, 14 * z, 7 * z, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle = "rgba(95,245,205,0.88)";
    ctx.lineWidth = Math.max(1.4, 2.0 * z);
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 2 * z, 15.5 * z, 7.8 * z, 0, 0, 6.29); ctx.stroke();
    ctx.restore();

    var spr = spriteReady("unit_" + u.type);
    var flash = u._flash && u._flash > 0;
    if (spr) {
      var targetH = (u.type === "archer" ? 48 : 52) * z;
      var targetW = targetH * (spr.naturalWidth / spr.naturalHeight);
      ctx.save();
      ctx.translate(x, y + 6 * z);
      ctx.rotate(tilt);
      ctx.scale(dir, 1);
      if (flash) ctx.filter = "brightness(2.6) contrast(1.1)";
      ctx.drawImage(spr, -targetW * 0.5, -targetH, targetW, targetH);
      ctx.restore();
      drawHpBar(ctx, x, y - targetH - 4 * z, Math.max(20, 28 * z), u.hp / u.maxHp, "#57eb9a");
      return;
    }

    var sz = z * 1.15;
    ctx.fillStyle = flash ? "#ffffff" : u.color;
    ctx.beginPath(); ctx.arc(x, y - 14 * sz, 8 * sz, 0, 6.29); ctx.fill();
    drawHpBar(ctx, x, y - 28 * sz, 22 * sz, u.hp / u.maxHp, "#57eb9a");
  }

  /* ---------- 7. Ancient Dark-Iron Siege Legion & Armored War Elephant Boss ---------- */
  var ENEMY_SPRITE = { storm: "enemy_vortex", locust: "enemy_locust", ember: "enemy_golem", boss: "enemy_boss" };
  function drawEnemy(ctx, e, cam, now) {
    var c = isoToScreen(e.gx, e.gy, cam);
    var z = cam.z;
    var isBoss = e.type === "boss";
    var hopFreq = e.type === "locust" ? 0.014 : e.type === "ember" ? 0.009 : isBoss ? 0.006 : 0.011;
    var hopAmp = e.type === "locust" ? 5.0 : isBoss ? 3.5 : e.type === "ember" ? 1.8 : 3.2;
    var hop = Math.abs(Math.sin(now * hopFreq + e.id)) * hopAmp * z;
    var tilt = Math.sin(now * hopFreq + e.id) * (isBoss ? 0.03 : 0.05);
    var lunge = e._swing ? Math.sin(e._swing * Math.PI) * (isBoss ? 11 : 7) * z : 0;
    var dir = e._dir < 0 ? -1 : 1;
    var x = c.x + lunge * dir;
    var y = c.y - hop;

    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.40)";
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 3 * z, (isBoss ? 32 : 16) * z, (isBoss ? 16 : 8) * z, 0, 0, 6.29); ctx.fill();
    var rp = 0.65 + 0.35 * Math.sin(now * 0.008 + e.id);
    ctx.strokeStyle = isBoss ? "rgba(255,155,48," + rp.toFixed(2) + ")" : "rgba(255,82,82," + (0.80 * rp).toFixed(2) + ")";
    ctx.lineWidth = isBoss ? Math.max(2.2, 3.2 * z) : Math.max(1.4, 2.0 * z);
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 2 * z, (isBoss ? 34 : 17.5) * z, (isBoss ? 17 : 8.8) * z, 0, 0, 6.29); ctx.stroke();
    ctx.restore();

    var spr = spriteReady(ENEMY_SPRITE[e.type] || "enemy_vortex");
    var flash = e._flash && e._flash > 0;
    if (spr) {
      var targetH = (isBoss ? 104 : e.type === "ember" ? 60 : e.type === "locust" ? 58 : 50) * z;
      var targetW = targetH * (spr.naturalWidth / spr.naturalHeight);
      ctx.save();
      ctx.translate(x, y + (isBoss ? 10 : 6) * z);
      ctx.rotate(tilt);
      ctx.scale(dir, 1);
      if (flash) ctx.filter = "brightness(2.8) contrast(1.15)";
      ctx.drawImage(spr, -targetW * 0.5, -targetH, targetW, targetH);
      ctx.restore();
      drawHpBar(ctx, x, y - targetH - (isBoss ? 8 : 4) * z, Math.max(isBoss ? 48 : 20, (isBoss ? 68 : 28) * z), e.hp / e.maxHp, isBoss ? "#ff9b38" : "#ff6161");
      return;
    }

    ctx.fillStyle = flash ? "#ffffff" : "#4a241c";
    ctx.beginPath(); ctx.arc(x, y - 16 * z, (isBoss ? 22 : 11) * z, 0, 6.29); ctx.fill();
    drawHpBar(ctx, x, y - (isBoss ? 48 : 30) * z, (isBoss ? 52 : 24) * z, e.hp / e.maxHp, isBoss ? "#ff9b38" : "#ff6161");
  }

  function drawHpBar(ctx, cx, y, w, ratio, col) {
    ratio = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = "rgba(8,14,18,0.82)";
    ctx.fillRect(cx - w * 0.5 - 1, y - 1, w + 2, 6);
    ctx.fillStyle = col;
    ctx.fillRect(cx - w * 0.5, y, w * ratio, 4);
  }

  /* ---------- 8. Projectiles, Combat VFX & Flying Harvest Coins ---------- */
  function drawProjectilesAndFx(ctx, projs, fx, coins, cam) {
    var z = cam.z;
    projs.forEach(function (p) {
      var c = isoToScreen(p.gx, p.gy, cam);
      var tc = p.target ? isoToScreen(p.target.gx, p.target.gy, cam) : { x: c.x + 10, y: c.y };
      var ang = Math.atan2(tc.y - c.y, tc.x - c.x);
      ctx.save();
      ctx.translate(c.x, c.y - 18 * z);
      ctx.rotate(ang);
      if (p.kind === "water") {
        ctx.shadowColor = "#5cf2ff"; ctx.shadowBlur = 10;
        ctx.strokeStyle = "#8ef9ff"; ctx.lineWidth = Math.max(2, 3.5 * z);
        ctx.beginPath(); ctx.arc(0, 0, 9 * z, -0.95, 0.95); ctx.stroke();
        ctx.fillStyle = "rgba(70,225,255,0.82)";
        ctx.beginPath(); ctx.arc(2 * z, 0, 5.2 * z, 0, 6.29); ctx.fill();
      } else {
        ctx.shadowColor = "#ffe57a"; ctx.shadowBlur = 10;
        var g = ctx.createLinearGradient(-18 * z, 0, 8 * z, 0);
        g.addColorStop(0, "rgba(255,220,90,0)"); g.addColorStop(1, "#fff6b8");
        ctx.strokeStyle = g; ctx.lineWidth = Math.max(2, 3.2 * z); ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-18 * z, 0); ctx.lineTo(7 * z, 0); ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.moveTo(10 * z, 0); ctx.lineTo(3 * z, -3.5 * z); ctx.lineTo(3 * z, 3.5 * z); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    });

    fx.forEach(function (f) {
      var c = isoToScreen(f.gx, f.gy, cam);
      var a = Math.max(0, f.t / f.maxT);
      ctx.save();
      ctx.globalAlpha = a;
      if (f.kind === "ring" || f.kind === "shield") {
        ctx.strokeStyle = f.col || "#ffe57a"; ctx.lineWidth = Math.max(1.8, (f.kind === "shield" ? 3.8 : 3.0) * z);
        var rr = (1 - a) * (f.rad || 36) * z;
        ctx.beginPath(); ctx.ellipse(c.x, c.y - 6 * z, rr, rr * 0.52, 0, 0, 6.29); ctx.stroke();
      } else if (f.kind === "bossSlam") {
        var r1 = (1 - a) * 92 * z, r2 = (1 - a) * 62 * z;
        ctx.strokeStyle = "#ff8533"; ctx.lineWidth = Math.max(2.5, 4.5 * z);
        ctx.beginPath(); ctx.ellipse(c.x, c.y, r1, r1 * 0.52, 0, 0, 6.29); ctx.stroke();
        ctx.strokeStyle = "#ffe078"; ctx.lineWidth = Math.max(1.6, 2.8 * z);
        ctx.beginPath(); ctx.ellipse(c.x, c.y, r2, r2 * 0.52, 0, 0, 6.29); ctx.stroke();
      } else if (f.kind === "spark") {
        ctx.strokeStyle = f.col || "#fff099"; ctx.lineWidth = Math.max(1.5, 2.2 * z); ctx.lineCap = "round";
        for (var s = 0; s < 6; s++) {
          var sa = (s / 6) * Math.PI * 2 + 0.4;
          var d1 = (1 - a) * 10 * z, d2 = (1 - a) * 26 * z;
          ctx.beginPath();
          ctx.moveTo(c.x + Math.cos(sa) * d1, c.y - 16 * z + Math.sin(sa) * d1 * 0.65);
          ctx.lineTo(c.x + Math.cos(sa) * d2, c.y - 16 * z + Math.sin(sa) * d2 * 0.65);
          ctx.stroke();
        }
      } else if (f.kind === "heal") {
        var hr = (1 - a) * 44 * z;
        ctx.strokeStyle = "#ffe885"; ctx.lineWidth = Math.max(1.5, 2.5 * z);
        ctx.beginPath(); ctx.ellipse(c.x, c.y - 4 * z, hr, hr * 0.52, 0, 0, 6.29); ctx.stroke();
        ctx.fillStyle = "#5effa8";
        ctx.font = "900 " + Math.max(11, Math.round(13 * z)) + "px sans-serif";
        ctx.textAlign = "center";
        for (var h = -1; h <= 1; h++) ctx.fillText("+", c.x + h * 11 * z, c.y - (18 + (1 - a) * 28 + Math.abs(h) * 5) * z);
      } else if (f.kind === "dust") {
        ctx.fillStyle = f.col || "#ffe6a3";
        for (var i = 0; i < 6; i++) {
          var ang = (i / 6) * Math.PI * 2, dist = (1 - a) * 26 * z;
          ctx.beginPath(); ctx.arc(c.x + Math.cos(ang) * dist, c.y - 6 * z + Math.sin(ang) * dist * 0.55, Math.max(2, (4.5 * a) * z), 0, 6.29); ctx.fill();
        }
      } else if (f.kind === "text") {
        ctx.font = "900 " + Math.max(12, Math.round((f.big ? 17 : 13.5) * z)) + "px sans-serif";
        ctx.textAlign = "center";
        ctx.strokeStyle = "rgba(10,16,20,0.88)"; ctx.lineWidth = 3.5;
        ctx.strokeText(f.txt, c.x, c.y - (24 + (1 - a) * 30) * z);
        ctx.fillStyle = f.col; ctx.fillText(f.txt, c.x, c.y - (24 + (1 - a) * 30) * z);
      }
      ctx.restore();
    });

    if (coins && coins.length) {
      coins.forEach(function (fc) {
        var t = fc.t, inv = 1 - t;
        var x = inv * inv * fc.sx + 2 * inv * t * fc.cx + t * t * fc.tx;
        var y = inv * inv * fc.sy + 2 * inv * t * fc.cy + t * t * fc.ty;
        ctx.save();
        ctx.fillStyle = "#ffd84d"; ctx.strokeStyle = "#9c680c"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 6.29); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fff7c2"; ctx.beginPath(); ctx.arc(x - 2, y - 2, 2.5, 0, 6.29); ctx.fill();
        ctx.restore();
      });
    }
  }

  window.OV_ART = {
    GRID: GRID, TW: TW, TH: TH,
    isoToScreen: isoToScreen, screenToIso: screenToIso,
    drawSkyAndOasis: drawSkyAndOasis,
    drawIslandGrid: drawIslandGrid,
    drawBuilding: drawBuilding,
    drawNightLights: drawNightLights,
    drawVillager: drawVillager,
    drawCamel: drawCamel,
    drawSoldier: drawSoldier,
    drawEnemy: drawEnemy,
    drawProjectilesAndFx: drawProjectilesAndFx
  };
})();

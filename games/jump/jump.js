/* Oasis Trail — side-scrolling platformer for the First Steps mini-games.
   Original art (drawn in code), original levels. Faceless traveller, no prophets/companions,
   no Kaaba, no Arabic text in images, no music (SFX off by default), no "game over":
   running out of hearts shows "let's take a short rest" and you continue from the last lantern. */
(function () {
  "use strict";
  var F = window.FSG, t = F.t, $ = function (id) { return document.getElementById(id); };
  var TS = 16, VW = 256, VH = 240, ROWS = 15;
  var PH = { acc: 0.1, airAcc: 0.075, dec: 0.16, max: 1.8, jumpV: -5.35, gUp: 0.235, gDown: 0.52, maxFall: 4.8, coyote: 7, buffer: 8, bounceV: -4.4, bounceHold: -5.6, springV: -7.8 };
  var cv = $("cv"), ctx = cv.getContext("2d"); ctx.imageSmoothingEnabled = false;

  /* ------------------------------------------------------------ levels (built in code) */
  function Lv(w, pal) {
    var g = []; for (var y = 0; y < ROWS; y++) { var r = []; for (var x = 0; x < w; x++) r.push("."); g.push(r); }
    var L = { w: w, g: g, ents: [], start: { x: 2, y: 11 }, pal: pal };
    L.set = function (x, y, c) { if (x >= 0 && x < w && y >= 0 && y < ROWS) g[y][x] = c; };
    L.G = function (x0, x1, top) { for (var x = x0; x <= x1; x++) for (var y = top; y < ROWS; y++) L.set(x, y, "#"); };
    L.R = function (x, y, s) { for (var i = 0; i < s.length; i++) if (s[i] !== " ") L.set(x + i, y, s[i]); };
    L.E = function (type, x, y, o) { var e = Object.assign({ type: type, tx: x, ty: y }, o || {}); L.ents.push(e); return e; };
    return L;
  }
  var STAGES = [
    function () { /* 1 Morning Dunes — learn to run, jump, bump, bounce */
      var L = Lv(182, 0);
      L.G(0, 28, 12); L.R(5, 11, "d.d.d"); L.R(10, 9, "BQBQB"); L.R(10, 7, "d.d.d"); L.E("tw", 22, 11);
      L.G(32, 58, 12); L.G(38, 39, 11); L.G(40, 41, 10); L.R(44, 8, "d.d.d"); L.R(47, 9, "===="); L.R(49, 6, "*"); L.R(55, 11, "^");
      L.E("cp", 61, 11); L.G(59, 85, 12); L.R(64, 9, "QBQ"); L.R(64, 7, "d d d"); L.E("tw", 72, 11); L.E("tw", 80, 11);
      L.G(89, 110, 12); L.E("sp", 96, 11); L.R(94, 5, "d.d.d"); L.R(96, 3, "*"); L.R(101, 11, "LdL"); L.R(106, 11, "^");
      L.E("mp", 112, 10, { w: 3, dx: 5, dy: 0, spd: 0.55 });
      L.G(121, 182, 12); L.E("cp", 124, 11); L.R(130, 9, "BQQB"); L.E("tw", 134, 11); L.E("tw", 141, 11); L.R(146, 9, "==="); L.R(150, 6, "==="); L.R(151, 4, "*"); L.R(155, 11, "d.d.d.d");
      L.E("gate", 172, 11);
      return L;
    },
    function () { /* 2 Palm Grove — moving platforms, springs */
      var L = Lv(206, 1);
      L.G(0, 24, 12); L.R(6, 11, "ddd"); L.R(12, 9, "QBQ"); L.E("tw", 20, 11);
      L.E("mp", 26, 10, { w: 3, dx: 4, dy: 0, spd: 0.6 }); L.G(34, 52, 12); L.R(36, 9, "==="); L.R(40, 7, "==="); L.R(41, 5, "*"); L.R(46, 11, "^"); L.E("tw", 50, 11);
      L.G(55, 57, 12); L.E("mp", 59, 11, { w: 3, dx: 0, dy: 5, spd: 0.5 }); L.G(63, 90, 9); L.E("cp", 66, 8); L.R(70, 8, "d.d.d.d"); L.R(76, 6, "QBQ"); L.E("tw", 84, 8);
      L.G(91, 98, 12); L.E("sp", 94, 11); L.R(93, 4, "L.L"); L.G(101, 112, 7); L.R(103, 6, "dddd"); L.R(110, 3, "*"); L.R(108, 5, "=="); L.G(113, 120, 12); L.E("tw", 118, 11);
      L.E("mp", 122, 10, { w: 3, dx: 6, dy: 0, spd: 0.7 }); L.G(132, 206, 12); L.E("cp", 135, 11); L.R(140, 9, "BQBQB"); L.E("tw", 146, 11); L.E("tw", 152, 11); L.R(156, 11, "^"); L.R(160, 11, "^");
      L.R(164, 9, "==="); L.R(168, 7, "==="); L.R(172, 5, "==="); L.R(173, 3, "*"); L.R(176, 11, "d.d.d.d.d");
      L.E("gate", 194, 11);
      return L;
    },
    function () { /* 3 Sunset Rooftops — height changes, dust devils */
      var L = Lv(214, 2);
      L.G(0, 16, 12); L.R(5, 11, "dd"); L.G(19, 27, 10); L.R(21, 9, "d.d.d"); L.G(30, 38, 11); L.E("dd", 34, 10, { range: 3 }); L.G(41, 50, 9); L.R(44, 5, "QBQ"); L.R(44, 3, "*"); L.R(43, 7, "==");
      L.G(53, 60, 11); L.E("cp", 56, 10); L.G(62, 64, 12); L.E("mp", 66, 10, { w: 3, dx: 0, dy: 4, spd: 0.5 }); L.G(70, 84, 8); L.R(72, 7, "d.d.d.d"); L.E("tw", 80, 7);
      L.G(87, 92, 10); L.G(95, 100, 12); L.E("sp", 97, 11); L.R(96, 4, "L*L"); L.G(103, 118, 10); L.E("dd", 110, 9, { range: 4 }); L.R(106, 6, "BQB");
      L.E("mp", 121, 9, { w: 3, dx: 5, dy: 0, spd: 0.65 }); L.G(131, 150, 11); L.E("cp", 134, 10); L.R(138, 10, "^"); L.R(142, 8, "==="); L.R(146, 6, "==="); L.R(147, 4, "*"); L.E("tw", 148, 10);
      L.G(153, 160, 10); L.G(163, 170, 12); L.E("dd", 166, 11, { range: 2 }); L.G(173, 214, 11); L.R(176, 10, "d.d.d"); L.R(184, 7, "QQ"); L.E("tw", 190, 10);
      L.E("gate", 202, 10);
      return L;
    },
    function () { /* 4 Lantern Night Road — everything together, calm night */
      var L = Lv(226, 3);
      L.G(0, 20, 12); L.R(4, 11, "L.L.L"); L.R(12, 9, "QBQBQ"); L.E("tw", 18, 11); L.G(23, 30, 11); L.E("dd", 27, 10, { range: 2 }); L.G(33, 40, 10); L.R(35, 7, "==="); L.R(36, 4, "*");
      L.E("mp", 42, 10, { w: 3, dx: 5, dy: 0, spd: 0.7 }); L.G(51, 75, 12); L.E("cp", 54, 11); L.R(58, 11, "^"); L.E("sp", 62, 11); L.R(61, 4, "d.d.d"); L.R(66, 9, "BQB"); L.E("tw", 72, 11);
      L.G(78, 80, 12); L.E("mp", 82, 11, { w: 3, dx: 0, dy: 5, spd: 0.55 }); L.G(86, 104, 8); L.R(88, 7, "L.d.d.d.L"); L.E("dd", 98, 7, { range: 3 }); L.R(102, 4, "*");  L.R(100, 5, "==");
      L.G(107, 112, 11); L.G(115, 120, 12); L.E("mp", 122, 10, { w: 3, dx: 5, dy: 0, spd: 0.75 }); L.G(131, 160, 12); L.E("cp", 134, 11); L.E("tw", 142, 11); L.E("tw", 150, 11); L.R(146, 9, "QBQ"); L.R(156, 11, "^");
      L.G(163, 168, 10); L.G(171, 176, 8); L.R(173, 4, "*"); L.R(172, 6, "=="); L.G(179, 226, 12); L.E("dd", 186, 11, { range: 3 }); L.R(192, 11, "L.L.L.L");
      L.E("gate", 212, 11);
      return L;
    }
  ];
  var PAL = [
    { sky: ["#8fd3f4", "#fde9c4"], far: "#ecd09a", mid: "#ddb57c", near: "#b98c53", sun: "#fff3c4", night: 0, gTop: "#f6dca4", gBody: "#dcab69", gShade: "#b9874c", gLine: "#9b6a39" },
    { sky: ["#74c6ee", "#f4ecc0"], far: "#a9cf9b", mid: "#7fae74", near: "#4f8550", sun: "#fff8d6", night: 0, gTop: "#c8dc8a", gBody: "#d7a767", gShade: "#b4844a", gLine: "#946437" },
    { sky: ["#6a4f93", "#f7a45a"], far: "#c4756a", mid: "#94545e", near: "#5f3a49", sun: "#ffd27a", night: 0.12, gTop: "#efc58d", gBody: "#cf9459", gShade: "#a96f3e", gLine: "#8a5530" },
    { sky: ["#0d1736", "#2d3a6e"], far: "#24305a", mid: "#1b2548", near: "#141c38", sun: "#f3edd2", night: 0.42, gTop: "#c9b28a", gBody: "#a98a5f", gShade: "#866943", gLine: "#6b5134" }
  ];

  /* ------------------------------------------------------------ pixel sprites */
  var SPR = {};
  var PCOL = { k: "#2b1d14", h: "#efe3c4", H: "#c9b68c", s: "#c98d5e", S: "#a8714a", w: "#f6f3ec", W: "#cdd5d0", c: "#1f7a63", C: "#145c45", b: "#d6a645", f: "#6b4226", g: "#e4c878", o: "#f39a3a", y: "#ffe08a", r: "#d9534f", R: "#a33a37", d: "#6a3b1f", D: "#4a2814", l: "#9a5a2c", n: "#3f8f4e", N: "#2b6b39", t: "#a9773f", T: "#7a5228", x: "#ffffff" };
  function mk(rows) { var h = rows.length, w = rows[0].length, c = document.createElement("canvas"); c.width = w; c.height = h; var x = c.getContext("2d");
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) { var ch = rows[j][i]; if (ch !== "." && PCOL[ch]) { x.fillStyle = PCOL[ch]; x.fillRect(i, j, 1, 1); } } return c; }
  var TOP = ["....kkkkk...", "...khhhhhk..", "..khhhhhhhk.", "kkkHhhhhhHk.", "khkksssssk..", ".k.ksssSSk..", "...kkwwwkk..", "..kwcwwwcwk.", ".kswcwwwcwsk", ".kSkcbbbckSk", "..kwcwwwcwk."];
  var LEGS = {
    idle: [".kwwwWwWwwk.", ".kwwWwwWwwk.", "..kwwk.kwk..", "..kfk..kfk..", "..kk...kk..."],
    run1: [".kwwwWwwwk..", "kwwwk.kwwk..", "kwk....kwk..", "kfk.....kfk.", "kk......kk.."],
    run2: [".kwwWwwwk...", "..kwwwwk....", "..kwwk......", "..kffk......", "...kk......."],
    run3: [".kwwwwWwwk..", "..kwwkkwwk..", "..kwk..kfk..", ".kfk....kk..", ".kk........."],
    jump: [".kwwwwwwwk..", ".kwwk.kwwk..", "kfk...kwk...", "kk....kfk...", "......kk...."],
    fall: [".kwwwWwwwk..", "kwwk...kwwk.", "kfk.....kfk.", "kk.......kk.", "............"] };
  for (var lk in LEGS) SPR["p_" + lk] = mk(TOP.concat(LEGS[lk]));
  SPR.date = mk(["..kk..", ".kdlk.", "kdddlk", "kdddlk", "kDddlk", "kDdddk", ".kDdk.", "..kk.."]);
  SPR.lant = mk(["...kk...", "..kggk..", ".kkkkkk.", ".kgyygk.", ".kyooyk.", ".kyooyk.", ".kgyygk.", ".kkkkkk.", "..kggk..", "...kk..."]);
  SPR.star = mk([".....k.....", "....kyk....", "....kyk....", "kkkkkyykkkk", "kyyyyyyyyyk", ".kyyyyyyyk.", "..kyyyyyk..", "..kyykyyk..", ".kyyk.kyyk.", ".kyk...kyk.", ".kk.....kk."]);
  SPR.heart = mk([".kk.kk.", "krrkrrk", "krxrrRk", "krrrrRk", ".krrRk.", "..kRk..", "...k..."]);
  SPR.heart0 = mk([".kk.kk.", "kWWkWWk", "kWWWWWk", "kWWWWWk", ".kWWWk.", "..kWk..", "...k..."]);
  /* super power icons (original pixel art: wings of wind, lantern, magnet, camel silhouette) */
  SPR.pw_wind = mk(["............", ".ww......ww.", "wwww....wwww", ".wwww..wwww.", "..wwwwwwww..", "...wwwwww...", "....wwww....", ".....ww.....", "....w..w....", "...w....w...", "............", "............"]);
  SPR.pw_light = mk(["....kk......", "...kggk.....", "..kkkkkk....", "..kgyygk....", "..kyooyk....", "..kyooyk....", "..kgyygk....", "..kkkkkk....", "...kggk.....", "....kk......", "............", "............"]);
  SPR.pw_magnet = mk(["..kk..kk....", ".krrk.krrk..", ".krRk.kRrk..", ".krRk.kRrk..", ".krRkkkRrk..", ".krrrrrrk...", "..krrrrk....", "...kkkk.....", "....dd......", "...dd.......", "............", "............"]);
  SPR.pw_camel = mk(["........kk..", ".......kttk.", ".......ktk..", ".......ktk..", "..kk..ktk...", ".kttkktttk..", "kttttttttk..", ".ktttttttk..", "..ktk.ktk...", "..ktk.ktk...", "..kkk.kkk...", "............"]);
  function tumble(rot) { var c = document.createElement("canvas"); c.width = 12; c.height = 12; var x = c.getContext("2d");
    x.translate(6, 6); x.rotate(rot); x.strokeStyle = "#8a6034"; x.lineWidth = 1; for (var i = 0; i < 5; i++) { x.beginPath(); x.ellipse(0, 0, 5.3, 2.2 + i * 0.6, i * 0.7, 0, 6.29); x.stroke(); }
    x.strokeStyle = "#c79a5c"; x.beginPath(); x.arc(0, 0, 5, 0, 6.29); x.stroke(); return c; }
  SPR.tw = [tumble(0), tumble(0.8), tumble(1.6), tumble(2.4)];

  /* tiles drawn per stage palette */
  var TILE = {};
  function makeTiles(p) {
    function c16(fn) { var c = document.createElement("canvas"); c.width = 16; c.height = 16; fn(c.getContext("2d")); return c; }
    function r(x, col, a, b, w, h) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    TILE.body = c16(function (x) { r(x, p.gBody, 0, 0, 16, 16); r(x, p.gShade, 0, 7, 16, 1); r(x, p.gShade, 0, 15, 16, 1); r(x, p.gShade, 7, 0, 1, 7); r(x, p.gShade, 12, 8, 1, 7); r(x, p.gLine, 3, 3, 1, 1); r(x, p.gLine, 10, 11, 1, 1); });
    TILE.top = c16(function (x) { x.drawImage(TILE.body, 0, 0); r(x, p.gTop, 0, 0, 16, 4); r(x, p.gShade, 0, 4, 16, 1); r(x, "rgba(255,255,255,.35)", 0, 0, 16, 1); r(x, p.gTop, 2, 4, 3, 1); r(x, p.gTop, 9, 4, 4, 1); });
    TILE.brick = c16(function (x) { r(x, "#c4683f", 0, 0, 16, 16); r(x, "#8e4529", 0, 0, 16, 1); r(x, "#8e4529", 0, 5, 16, 1); r(x, "#8e4529", 0, 10, 16, 1); r(x, "#8e4529", 0, 15, 16, 1);
      r(x, "#8e4529", 5, 0, 1, 5); r(x, "#8e4529", 12, 0, 1, 5); r(x, "#8e4529", 2, 5, 1, 5); r(x, "#8e4529", 9, 5, 1, 5); r(x, "#8e4529", 6, 10, 1, 5); r(x, "#8e4529", 13, 10, 1, 5); r(x, "#e08c5e", 1, 1, 3, 1); r(x, "#e08c5e", 7, 6, 3, 1); });
    TILE.q = c16(function (x) { r(x, "#145c45", 0, 0, 16, 16); r(x, "#0b3d30", 0, 15, 16, 1); r(x, "#0b3d30", 15, 0, 1, 16); r(x, "#2a8a6c", 0, 0, 16, 1); r(x, "#2a8a6c", 0, 0, 1, 16);
      /* geometric tile pattern: nested diamonds + corner dots (no text, no figures, no cross shapes) */
      for (var dy = -5; dy <= 5; dy++) { var hw = 5 - Math.abs(dy); r(x, "#e4c878", 8 + hw - 1, 8 + dy - 1, 1, 1); r(x, "#e4c878", 8 - hw - 1, 8 + dy - 1, 1, 1); }
      for (var dy2 = -2; dy2 <= 2; dy2++) { var hw2 = 2 - Math.abs(dy2); r(x, "#f6e7b0", 8 - hw2 - 1, 8 + dy2 - 1, hw2 * 2 + 1, 1); }
      r(x, "#c6a04a", 2, 2, 1, 1); r(x, "#c6a04a", 13, 2, 1, 1); r(x, "#c6a04a", 2, 13, 1, 1); r(x, "#c6a04a", 13, 13, 1, 1); });
    TILE.used = c16(function (x) { r(x, "#7a5a3a", 0, 0, 16, 16); r(x, "#5a4028", 0, 15, 16, 1); r(x, "#5a4028", 15, 0, 1, 16); r(x, "#957252", 0, 0, 16, 1); r(x, "#957252", 0, 0, 1, 16); r(x, "#5a4028", 5, 5, 6, 6); r(x, "#7a5a3a", 6, 6, 4, 4); });
    TILE.plank = c16(function (x) { r(x, "#9a6334", 0, 0, 16, 5); r(x, "#c78a4e", 0, 0, 16, 1); r(x, "#6e4322", 0, 4, 16, 1); r(x, "#6e4322", 7, 1, 1, 3); r(x, "#6e4322", 2, 5, 2, 3); r(x, "#6e4322", 12, 5, 2, 3); });
    TILE.cactus = c16(function (x) { r(x, "#2f7a45", 6, 4, 4, 12); r(x, "#2f7a45", 2, 8, 2, 4); r(x, "#2f7a45", 2, 11, 4, 2); r(x, "#2f7a45", 12, 6, 2, 5); r(x, "#2f7a45", 10, 10, 4, 2);
      r(x, "#4fa865", 7, 5, 1, 10); r(x, "#1f5a32", 9, 5, 1, 11); r(x, "#f5f0d0", 5, 7, 1, 1); r(x, "#f5f0d0", 10, 9, 1, 1); r(x, "#f5f0d0", 5, 12, 1, 1); r(x, "#f5f0d0", 10, 5, 1, 1); r(x, "#f08ab0", 7, 3, 2, 1); });
  }

  /* parallax layers (seamless 512px strips) */
  var LAY = [];
  function makeLayers(p, idx) {
    LAY = [];
    function strip(fn) { var c = document.createElement("canvas"); c.width = 512; c.height = VH; fn(c.getContext("2d")); return c; }
    var TAU = Math.PI * 2;
    LAY.push({ f: 0.12, c: strip(function (x) { x.fillStyle = p.far; for (var i = 0; i < 512; i += 2) { var h = 70 + Math.sin(i / 512 * TAU * 2) * 18 + Math.sin(i / 512 * TAU * 5 + 1) * 7; x.fillRect(i, VH - h - 40, 2, h + 40); } }) });
    LAY.push({ f: 0.3, c: strip(function (x) { x.fillStyle = p.mid;
      for (var i = 0; i < 512; i += 2) { var h = 46 + Math.sin(i / 512 * TAU * 3 + 2) * 10; x.fillRect(i, VH - h - 30, 2, h + 30); }
      var bx = [30, 110, 150, 260, 330, 420];
      bx.forEach(function (b, k) { var bw = 26 + (k % 3) * 8, bh = 26 + (k % 2) * 14, base = VH - 70;
        x.fillRect(b, base - bh, bw, bh + 40);
        if (k % 2 === 0) { /* generic dome + slim tower silhouette (no symbols) */
          for (var a = 0; a <= 10; a++) { var ww = Math.round(Math.sqrt(100 - a * a) * 1.1); x.fillRect(b + bw / 2 - ww, base - bh - a, ww * 2, 1); }
          x.fillRect(b + bw + 2, base - bh - 26, 5, bh + 26); x.fillRect(b + bw + 1, base - bh - 18, 7, 2); x.fillRect(b + bw + 3, base - bh - 30, 3, 4); }
        else { x.fillRect(b - 3, base - bh - 3, bw + 6, 3); }
      }); }) });
    LAY.push({ f: 0.6, c: strip(function (x) { x.fillStyle = p.near;
      for (var i = 0; i < 512; i += 2) { var h = 24 + Math.sin(i / 512 * TAU * 4) * 6; x.fillRect(i, VH - h - 8, 2, h + 8); }
      [40, 180, 300, 430].forEach(function (b, k) { var top = VH - 96 - (k % 2) * 16; x.fillRect(b, top, 4, VH - top);
        for (var l = 0; l < 6; l++) { var ang = -2.6 + l * 0.95; for (var s = 0; s < 22; s++) { x.fillRect(b + 2 + Math.cos(ang) * s, top + Math.sin(ang) * s * 0.55 + s * s * 0.025, 3, 2); } } }); }) });
    var sc = document.createElement("canvas"); sc.width = VW; sc.height = VH; var x = sc.getContext("2d");
    var gr = x.createLinearGradient(0, 0, 0, VH); gr.addColorStop(0, p.sky[0]); gr.addColorStop(1, p.sky[1]); x.fillStyle = gr; x.fillRect(0, 0, VW, VH);
    if (idx === 3) { x.fillStyle = "#e9e4c9"; for (var s = 0; s < 70; s++) x.fillRect((s * 97) % VW, (s * 53) % 140, 1, 1);
      x.fillStyle = "rgba(243,237,210,.18)"; x.beginPath(); x.arc(VW - 56, 40, 20, 0, 6.29); x.fill(); x.fillStyle = p.sun; x.beginPath(); x.arc(VW - 56, 40, 11, 0, 6.29); x.fill(); x.fillStyle = "rgba(200,190,160,.5)"; x.fillRect(VW - 60, 36, 3, 3); x.fillRect(VW - 52, 43, 2, 2); }
    else { x.fillStyle = p.sun; x.globalAlpha = 0.35; x.beginPath(); x.arc(VW - 60, idx === 2 ? 150 : 46, 26, 0, 6.29); x.fill(); x.globalAlpha = 1; x.beginPath(); x.arc(VW - 60, idx === 2 ? 150 : 46, 16, 0, 6.29); x.fill();
      x.fillStyle = "rgba(255,255,255,.75)"; [[30, 40], [120, 64], [230, 90]].forEach(function (c) { x.fillRect(c[0], c[1], 30, 5); x.fillRect(c[0] + 6, c[1] - 4, 16, 4); }); }
    LAY.sky = sc;
  }

  /* Super powers (2026-12-17): a correct answer at a checkpoint/gate gives a short, FIXED power (no randomness),
     in addition to +5 dates. Wrong answer: no power, nothing lost. Durations in seconds. */
  var POWERS = { wind: { sec: 15, name: "pwWind" }, light: { sec: 10, name: "pwLight" }, magnet: { sec: 15, name: "pwMagnet" }, camel: { sec: 10, name: "pwCamel" } };
  var STAGE_POWERS = [["wind", "light", "magnet"], ["magnet", "camel", "wind"], ["light", "wind", "camel"], ["camel", "magnet", "light"]];
  var PW = { kind: null, t: 0, max: 0, dj: false };
  function grantPower(kind) { if (!kind) return; PW.kind = kind; PW.t = PW.max = POWERS[kind].sec * 60; PW.dj = false; F.sfx("good"); pop(P.x + 5, P.y - 6, t(POWERS[kind].name)); spark(P.x + 5, P.y + 6, 14, kind === "light" ? "#ffd27a" : "#bfe8ff"); }
  function pwOn(k) { return PW.kind === k && PW.t > 0; }
  /* ------------------------------------------------------------ state */
  var LV = null, P = null, ENT = [], PARTS = [], cam = 0, shake = 0, frame = 0, running = false, stageIdx = 0;
  var RUN = { dates: 0, stars: 0, hearts: 3, cp: null, lit: {} };
  var IN = { l: false, r: false, j: false, jPressed: 0 };
  function tileAt(tx, ty) { if (tx < 0 || tx >= LV.w) return "#"; if (ty < 0) return "."; if (ty >= ROWS) return "."; return LV.g[ty][tx]; }
  function solid(c) { return c === "#" || c === "B" || c === "Q" || c === "E"; }

  function loadStage(i, keepRun) {
    stageIdx = i; LV = STAGES[i](); var p = PAL[LV.pal]; makeTiles(p); makeLayers(p, i);
    var qn = 0;
    ENT = LV.ents.map(function (e) { var o = Object.assign({}, e);
      if (o.type === "cp" || o.type === "gate") { o.power = STAGE_POWERS[i][Math.min(qn, 2)]; qn++; }
      if (o.type === "tw") { o.x = o.tx * TS + 2; o.y = o.ty * TS + 4; o.w = 12; o.h = 12; o.vx = -0.45; o.vy = 0; o.alive = true; o.rot = 0; }
      if (o.type === "dd") { o.x0 = (o.tx - o.range) * TS; o.x1 = (o.tx + o.range) * TS; o.x = o.tx * TS; o.y = o.ty * TS - 8; o.w = 12; o.h = 24; o.vx = 0.5; }
      if (o.type === "mp") { o.ox = o.tx * TS; o.oy = o.ty * TS; o.x = o.ox; o.y = o.oy; o.pw = o.w * TS; o.ph = 6; o.t = 0; o.dxp = 0; o.dyp = 0; }
      if (o.type === "sp") { o.x = o.tx * TS; o.y = o.ty * TS; o.sq = 0; }
      if (o.type === "cp") { o.x = o.tx * TS; o.y = o.ty * TS; o.lit = false; }
      if (o.type === "gate") { o.x = o.tx * TS - 16; o.y = o.ty * TS + 16 - 64; o.done = false; }
      return o; });
    RUN = { dates: 0, stars: 0, hearts: 3, cp: { x: LV.start.x * TS, y: LV.start.y * TS }, lit: {}, starsGot: {} };
    PW.kind = null; PW.t = 0; spawn(); PARTS = []; cam = 0;
    $("ttl").textContent = t("jStage") + " " + (i + 1) + " · " + t("jStages")[i];
  }
  function spawn() { P = { x: RUN.cp.x + 3, y: RUN.cp.y + 2, w: 10, h: 14, vx: 0, vy: 0, face: 1, ground: false, coyote: 0, buf: 0, inv: 0, plat: null, anim: 0, sx: 1, sy: 1, jumping: false, dead: 0 }; cam = Math.max(0, P.x - VW * 0.4); }

  /* ------------------------------------------------------------ physics */
  function collideX() {
    var top = Math.floor(P.y / TS), bot = Math.floor((P.y + P.h - 1) / TS);
    if (P.vx > 0) { var tx = Math.floor((P.x + P.w - 1) / TS); for (var ty = top; ty <= bot; ty++) if (solid(tileAt(tx, ty))) { P.x = tx * TS - P.w; P.vx = 0; break; } }
    else if (P.vx < 0) { var tx2 = Math.floor(P.x / TS); for (var ty2 = top; ty2 <= bot; ty2++) if (solid(tileAt(tx2, ty2))) { P.x = (tx2 + 1) * TS; P.vx = 0; break; } }
    if (P.x < 0) { P.x = 0; P.vx = 0; }
  }
  function collideY(prevBottom) {
    var l = Math.floor(P.x / TS), r = Math.floor((P.x + P.w - 1) / TS); P.ground = false;
    if (P.vy > 0) {
      var ty = Math.floor((P.y + P.h) / TS);
      for (var tx = l; tx <= r; tx++) { var c = tileAt(tx, ty);
        if (solid(c) || (c === "=" && prevBottom <= ty * TS + 0.01)) { P.y = ty * TS - P.h; P.vy = 0; P.ground = true; break; } }
    } else if (P.vy < 0) {
      var ty2 = Math.floor(P.y / TS), hit = null;
      for (var tx2 = l; tx2 <= r; tx2++) if (solid(tileAt(tx2, ty2))) { var cx = P.x + P.w / 2, d = Math.abs((tx2 + 0.5) * TS - cx); if (!hit || d < hit.d) hit = { tx: tx2, d: d }; }
      if (hit) { P.y = (ty2 + 1) * TS; P.vy = 0.5; bump(hit.tx, ty2); }
    }
  }
  function bump(tx, ty) {
    var c = tileAt(tx, ty); F.sfx("bump"); shake = 3;
    if (c === "Q") { LV.g[ty][tx] = "E"; RUN.dates += 5; PARTS.push({ k: "spr", s: SPR.lant, x: tx * TS + 4, y: ty * TS - 10, vy: -2.2, g: 0.12, life: 40 }); pop(tx * TS + 8, ty * TS - 6, "+5"); F.sfx("coin"); }
    ENT.forEach(function (e) { if (e.type === "tw" && e.alive && Math.abs(e.x + 6 - (tx * TS + 8)) < 14 && Math.abs(e.y + e.h - ty * TS) < 4) { e.vy = -3; e.vx = -e.vx; } });
  }
  function onPlat(e) { return P.x + P.w > e.x + 1 && P.x < e.x + e.pw - 1; }
  function stepPlayer() {
    var dir = (IN.r ? 1 : 0) - (IN.l ? 1 : 0);
    var a = P.ground ? PH.acc : PH.airAcc;
    if (dir) { P.vx += dir * a; if (dir !== Math.sign(P.vx) && P.ground) P.vx += dir * PH.dec * 0.5; P.face = dir; }
    else if (P.ground) { if (Math.abs(P.vx) <= PH.dec) P.vx = 0; else P.vx -= Math.sign(P.vx) * PH.dec; }
    else P.vx *= 0.985;
    var maxV = PH.max * (pwOn("camel") ? 1.45 : 1);
    P.vx = Math.max(-maxV, Math.min(maxV, P.vx));
    if (P.ground || P.plat) P.coyote = PH.coyote; else if (P.coyote > 0) P.coyote--;
    if (IN.jPressed) { P.buf = PH.buffer; IN.jPressed = 0; } else if (P.buf > 0) P.buf--;
    if (P.buf > 0 && P.coyote > 0) { P.vy = PH.jumpV * (pwOn("camel") ? 1.12 : 1) - Math.abs(P.vx) * 0.12; P.coyote = 0; P.buf = 0; P.ground = false; P.plat = null; P.jumping = true; PW.dj = true; P.sx = 0.75; P.sy = 1.3; F.sfx("jump"); dust(P.x + P.w / 2, P.y + P.h, 4); }
    if (pwOn("wind")) { if (P.ground || P.plat) PW.dj = true; else if (P.buf > 0 && PW.dj && P.coyote <= 0) { PW.dj = false; P.buf = 0; P.vy = PH.jumpV - Math.abs(P.vx) * 0.12; P.jumping = true; P.sx = 0.75; P.sy = 1.3; F.sfx("jump");
        for (var wi = 0; wi < 6; wi++) PARTS.push({ k: "px", x: P.x + P.w / 2 + (wi - 3) * 3, y: P.y + P.h, vx: (wi - 3) * 0.3, vy: 0.6, g: 0, life: 16, c: "rgba(220,240,255,.9)" }); } }
    var g = (P.vy < 0 && ((IN.j && P.jumping) || P.spr)) ? PH.gUp : PH.gDown;
    if (P.vy >= 0) { P.jumping = false; P.spr = false; }
    P.vy = Math.min(PH.maxFall, P.vy + g);
    /* ride moving platform */
    if (P.plat) { P.x += P.plat.dxp; P.y = P.plat.y - P.h; }
    P.x += P.vx; collideX();
    var prevBottom = P.y + P.h; var wasGround = P.ground || !!P.plat;
    if (P.plat && P.vy >= 0) { if (onPlat(P.plat)) { P.vy = 0; P.ground = true; } else { P.plat = null; } }
    if (!P.plat || P.vy < 0) { P.plat = null; P.y += P.vy; collideY(prevBottom);
      if (P.vy >= 0 && !P.ground) ENT.forEach(function (e) { if (e.type === "mp" && onPlat(e) && prevBottom <= e.y - e.dyp + 1.5 && P.y + P.h >= e.y) { P.plat = e; P.y = e.y - P.h; P.vy = 0; P.ground = true; } }); }
    if (P.ground && !wasGround) { P.sx = 1.25; P.sy = 0.8; dust(P.x + P.w / 2, P.y + P.h, 3); }
    P.sx += (1 - P.sx) * 0.2; P.sy += (1 - P.sy) * 0.2;
    if (P.ground && Math.abs(P.vx) > 0.4) { P.anim += Math.abs(P.vx) * 0.11; if (frame % 9 === 0) dust(P.x + P.w / 2 - P.face * 4, P.y + P.h, 1); } else P.anim = 0;
    if (P.inv > 0) P.inv--;
    if (pwOn("magnet")) magnetPull();
    /* tiles: collectibles + hazards */
    var l = Math.floor(P.x / TS), r = Math.floor((P.x + P.w - 1) / TS), tp = Math.floor(P.y / TS), bt = Math.floor((P.y + P.h - 1) / TS);
    for (var ty = tp; ty <= bt; ty++) for (var tx = l; tx <= r; tx++) { var c = tileAt(tx, ty);
      if (c === "d") { LV.g[ty][tx] = "."; RUN.dates++; F.sfx("coin"); spark(tx * TS + 8, ty * TS + 8, 4, "#ffe08a"); }
      else if (c === "L") { LV.g[ty][tx] = "."; RUN.dates += 5; F.sfx("coin"); pop(tx * TS + 8, ty * TS, "+5"); spark(tx * TS + 8, ty * TS + 8, 8, "#ffb347"); }
      else if (c === "*") { LV.g[ty][tx] = "."; RUN.stars++; F.sfx("good"); pop(tx * TS + 8, ty * TS, "★"); spark(tx * TS + 8, ty * TS + 8, 16, "#fff3a0"); shake = 2; }
      else if (c === "^" && P.y + P.h > ty * TS + 5 && P.x + P.w > tx * TS + 3 && P.x < tx * TS + 13) hurt(tx * TS + 8); }
    if (P.y > VH + 24) { fallOut(); }
  }
  function collectTile(tx, ty, c) {
    if (c === "d") { LV.g[ty][tx] = "."; RUN.dates++; F.sfx("coin"); spark(tx * TS + 8, ty * TS + 8, 4, "#ffe08a"); }
    else if (c === "L") { LV.g[ty][tx] = "."; RUN.dates += 5; F.sfx("coin"); pop(tx * TS + 8, ty * TS, "+5"); spark(tx * TS + 8, ty * TS + 8, 8, "#ffb347"); }
  }
  function magnetPull() {
    var px = P.x + P.w / 2, py = P.y + P.h / 2, R = 64;
    var x0 = Math.max(0, Math.floor((px - R) / TS)), x1 = Math.min(LV.w - 1, Math.floor((px + R) / TS));
    for (var ty = 0; ty < ROWS; ty++) for (var tx = x0; tx <= x1; tx++) { var c = LV.g[ty][tx]; if (c !== "d" && c !== "L") continue;
      var cx = tx * TS + 8, cy = ty * TS + 8, dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy);
      if (d > R) continue;
      if (d < 11) { collectTile(tx, ty, c); continue; }
      var flying = PARTS.filter(function (q) { return q.k === "mag" && q.tx === tx && q.ty === ty; })[0];
      if (!flying) { LV.g[ty][tx] = "."; PARTS.push({ k: "mag", tx: tx, ty: ty, c0: c, x: cx, y: cy, life: 240 }); }
    }
  }
  function stepMagnet() {
    var px = P.x + P.w / 2, py = P.y + P.h / 2;
    PARTS.forEach(function (q) { if (q.k !== "mag") return; var dx = px - q.x, dy = py - q.y, d = Math.hypot(dx, dy) || 1; q.x += dx / d * 3.2; q.y += dy / d * 3.2;
      if (d < 9) { q.life = 0; if (q.c0 === "d") RUN.dates++; else RUN.dates += 5; F.sfx("coin"); spark(q.x, q.y, 3, "#ffe08a"); } });
  }
  function drawMagnet() { PARTS.forEach(function (q) { if (q.k === "mag") ctx.drawImage(q.c0 === "d" ? SPR.date : SPR.lant, Math.round(q.x - (q.c0 === "d" ? 3 : 4)), Math.round(q.y - (q.c0 === "d" ? 4 : 5))); }); }
  var SIM = null;
  function hurt(fromX) {
    if (SIM) { SIM.hurt = true; return; }
    if (P.inv > 0) return;
    if (pwOn("light")) { P.inv = 40; F.sfx("bounce"); spark(P.x + 5, P.y + 7, 8, "#ffe9a8"); return; } RUN.hearts--; P.inv = 100; P.vy = -3.2; P.vx = (P.x + P.w / 2 < fromX ? -1.6 : 1.6); P.ground = false; P.plat = null; F.sfx("hurt"); shake = 4;
    if (RUN.hearts <= 0) rest();
  }
  function fallOut() { if (SIM) { SIM.fell = true; return; } if (pwOn("light")) { F.sfx("soft"); spawn(); P.inv = 60; return; } RUN.hearts--; F.sfx("hurt"); if (RUN.hearts <= 0) { rest(); return; } spawn(); P.inv = 60; }
  function rest() { running = false; $("rT").textContent = t("rest"); $("rB").textContent = t("jRestBody") + " " + t("nothingLost"); $("rGo").textContent = t("retry"); $("ovRest").hidden = false; }
  function stepEnts() {
    ENT.forEach(function (e) {
      if (e.type === "mp") { e.t += e.spd / 60; var ph = (1 - Math.cos(e.t * 2)) / 2; var nx = e.ox + e.dx * TS * ph, ny = e.oy - e.dy * TS * ph; e.dxp = nx - e.x; e.dyp = ny - e.y; e.x = nx; e.y = ny; }
      else if (e.type === "tw" && e.alive) {
        if (Math.abs(e.x - P.x) > VW * 1.2) return;
        e.vy = Math.min(4, e.vy + 0.3); e.x += e.vx; e.rot += e.vx * 0.15;
        var fx = Math.floor((e.vx > 0 ? e.x + e.w : e.x) / TS), fy = Math.floor((e.y + 6) / TS); if (solid(tileAt(fx, fy)) || tileAt(fx, Math.floor((e.y + 6) / TS)) === "^") { e.vx = -e.vx; e.x += e.vx * 2; }
        e.y += e.vy; var by = Math.floor((e.y + e.h) / TS), cx = Math.floor((e.x + 6) / TS); var bc = tileAt(cx, by);
        if (e.vy > 0 && (solid(bc) || bc === "=")) { e.y = by * TS - e.h; e.vy = e.vy > 2 ? -1.2 : 0; }
        if (e.y > VH + 30) e.alive = false;
        if (overlap(P, e)) {
          if (P.vy > 0.3 && P.y + P.h - e.y < 9) { /* bounce off: the tumbleweed bursts into leaves and drifts away */
            e.alive = false; P.vy = IN.j ? PH.bounceHold : PH.bounceV; P.jumping = IN.j; P.ground = false; F.sfx("bounce"); RUN.dates += 1; pop(e.x + 6, e.y, "+1");
            for (var i = 0; i < 10; i++) PARTS.push({ k: "px", x: e.x + 6, y: e.y + 6, vx: (Math.random() - 0.5) * 2.4, vy: -Math.random() * 2, g: 0.08, life: 30, c: i % 2 ? "#c79a5c" : "#8a6034" });
          } else hurt(e.x + 6);
        }
      } else if (e.type === "dd") {
        e.x += e.vx; if (e.x < e.x0 || e.x > e.x1) e.vx = -e.vx;
        if (overlap(P, { x: e.x + 1, y: e.y + 4, w: e.w - 2, h: e.h - 4 })) hurt(e.x + 6);
      } else if (e.type === "sp") { if (e.sq > 0) e.sq--; springCheck(e);
      } else if (e.type === "cp") {
        if (!e.lit && P.x + P.w > e.x + 2 && P.x < e.x + 14) { e.lit = true; RUN.cp = { x: e.x, y: e.y - 2 }; P.vx = 0; quizAt(t("jCheck"), function (ok) { spark(e.x + 8, e.y - 20, 18, "#ffd27a"); F.sfx("light"); if (ok) grantPower(e.power); }); }
      } else if (e.type === "gate") {
        if (!e.done && P.x + P.w / 2 > e.x + 24) { e.done = true; P.vx = 0; quizAt(t("jGate"), function (ok) { if (ok) { RUN.gatePower = e.power; } clearStage(); }); }
      }
    });
  }
  function springCheck(e) {
    if (P.vy >= 0 && P.x + P.w > e.x + 2 && P.x < e.x + 14 && P.y + P.h >= e.y + 6 && P.y + P.h <= e.y + 16) { P.vy = PH.springV; P.y = e.y + 6 - P.h; P.ground = false; P.plat = null; P.jumping = false; P.spr = true; e.sq = 10; F.sfx("bounce"); P.sy = 1.4; P.sx = 0.7; spark(e.x + 8, e.y + 8, 6, "#9fe08a"); }
  }
  function overlap(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function quizAt(title, after) { running = false; IN.l = IN.r = IN.j = false; syncKeys();
    F.ask({ title: title, bonus: t("jBonus") + " · " + t("pwGot") }, function (ok) { if (ok) { RUN.dates += 5; } after(ok); if (!$("ovClear").hidden) return; running = true; last = performance.now(); }); }

  /* ------------------------------------------------------------ particles */
  function dust(x, y, n) { for (var i = 0; i < n; i++) PARTS.push({ k: "px", x: x + (Math.random() - 0.5) * 6, y: y - 1, vx: (Math.random() - 0.5) * 1.2, vy: -Math.random() * 0.8, g: 0.02, life: 18 + Math.random() * 10, c: "rgba(240,220,170,.9)" }); }
  function spark(x, y, n, c) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, s = 0.6 + Math.random() * 1.6; PARTS.push({ k: "px", x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 0.5, g: 0.03, life: 26 + Math.random() * 14, c: c }); } }
  function pop(x, y, s) { PARTS.push({ k: "txt", x: x, y: y, vy: -0.7, g: 0, life: 45, s: s }); }
  function stepParts() { stepMagnet(); PARTS = PARTS.filter(function (p) { p.life--; p.x += p.vx || 0; p.y += p.vy || 0; p.vy = (p.vy || 0) + (p.g || 0); return p.life > 0; }); }

  /* ------------------------------------------------------------ render */
  function drawLayer(L, off) { var w = 512, o = ((-Math.round(cam * L.f)) % w + w) % w; ctx.drawImage(L.c, o - w, off); ctx.drawImage(L.c, o, off); }
  function render() {
    var p = PAL[LV.pal], sx = shake > 0 ? Math.round((Math.random() - 0.5) * shake) : 0, sy = shake > 0 ? Math.round((Math.random() - 0.5) * shake) : 0;
    ctx.drawImage(LAY.sky, 0, 0); LAY.forEach(function (L, i) { drawLayer(L, i === 0 ? 0 : 0); });
    ctx.save(); ctx.translate(-Math.round(cam) + sx, sy);
    var x0 = Math.max(0, Math.floor(cam / TS) - 1), x1 = Math.min(LV.w - 1, Math.ceil((cam + VW) / TS) + 1);
    for (var ty = 0; ty < ROWS; ty++) for (var tx = x0; tx <= x1; tx++) {
      var c = LV.g[ty][tx], X = tx * TS, Y = ty * TS;
      if (c === "#") { var up = solid(tileAt(tx, ty - 1)); ctx.drawImage(up ? TILE.body : TILE.top, X, Y); if (up && solid(tileAt(tx, ty - 2))) { ctx.fillStyle = solid(tileAt(tx, ty - 3)) ? "rgba(40,20,0,.16)" : "rgba(40,20,0,.08)"; ctx.fillRect(X, Y, TS, TS); } }
      else if (c === "B") ctx.drawImage(TILE.brick, X, Y);
      else if (c === "Q") ctx.drawImage(TILE.q, X, Y - (frame % 60 < 6 ? 1 : 0));
      else if (c === "E") ctx.drawImage(TILE.used, X, Y);
      else if (c === "=") ctx.drawImage(TILE.plank, X, Y);
      else if (c === "^") ctx.drawImage(TILE.cactus, X, Y);
      else if (c === "d") ctx.drawImage(SPR.date, X + 5, Y + 4 + Math.round(Math.sin((frame + tx * 7) / 12)));
      else if (c === "L") { glow(X + 8, Y + 8, 12, "rgba(255,190,90,.35)"); ctx.drawImage(SPR.lant, X + 4, Y + 3 + Math.round(Math.sin((frame + tx * 5) / 14))); }
      else if (c === "*") { glow(X + 8, Y + 8, 14, "rgba(255,240,150,.45)"); ctx.drawImage(SPR.star, X + 2, Y + 2 + Math.round(Math.sin(frame / 10) * 1.5)); }
    }
    ENT.forEach(function (e) {
      if (e.type === "mp") { for (var i = 0; i < e.w; i++) ctx.drawImage(TILE.plank, Math.round(e.x) + i * TS, Math.round(e.y)); ctx.fillStyle = "#e4c878"; ctx.fillRect(Math.round(e.x) + 2, Math.round(e.y) + 1, 2, 2); ctx.fillRect(Math.round(e.x) + e.pw - 4, Math.round(e.y) + 1, 2, 2); }
      else if (e.type === "tw" && e.alive) ctx.drawImage(SPR.tw[Math.abs(Math.floor(e.rot)) % 4], Math.round(e.x), Math.round(e.y));
      else if (e.type === "dd") drawDevil(e);
      else if (e.type === "sp") drawSpring(e);
      else if (e.type === "cp") drawPost(e);
      else if (e.type === "gate") drawGate(e);
    });
    drawPlayer();
    drawMagnet();
    PARTS.forEach(function (q) {
      if (q.k === "px") { ctx.fillStyle = q.c; ctx.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
      else if (q.k === "spr") { ctx.globalAlpha = Math.min(1, q.life / 15); ctx.drawImage(q.s, Math.round(q.x), Math.round(q.y)); ctx.globalAlpha = 1; }
      else if (q.k === "txt") { txt(q.s, Math.round(q.x), Math.round(q.y), "#fff6cf", 8, "center"); }
    });
    ctx.restore();
    if (p.night) { ctx.fillStyle = "rgba(8,12,40," + p.night + ")"; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.translate(-Math.round(cam), 0); ctx.globalCompositeOperation = "lighter";
      for (var ty2 = 0; ty2 < ROWS; ty2++) for (var tx2 = x0; tx2 <= x1; tx2++) if (LV.g[ty2][tx2] === "L") glow(tx2 * TS + 8, ty2 * TS + 8, 22, "rgba(255,170,70,.22)");
      ENT.forEach(function (e) { if (e.type === "cp" && e.lit) glow(e.x + 8, e.y - 22, 34, "rgba(255,180,80,.28)"); if (e.type === "gate") glow(e.x + 32, e.y + 30, 40, "rgba(255,200,120,.16)"); });
      glow(P.x + 5, P.y + 6, 26, "rgba(255,220,160,.12)"); ctx.restore(); }
    drawHUD();
  }
  function glow(x, y, r, c) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  function drawPlayer() {
    if (P.inv > 0 && Math.floor(P.inv / 4) % 2 === 0) return;
    var k = "idle"; if (!P.ground) k = P.vy < 0 ? "jump" : "fall"; else if (Math.abs(P.vx) > 0.4) k = ["run1", "run2", "run3", "run2"][Math.floor(P.anim) % 4];
    var s = SPR["p_" + k], w = 12 * P.sx, h = 16 * P.sy, cx = P.x + P.w / 2, by = P.y + P.h;
    ctx.fillStyle = "rgba(0,0,0,.18)"; if (P.ground) ctx.fillRect(Math.round(cx - 5), Math.round(by), 10, 2);
    if (pwOn("light")) { var pr = 13 + Math.sin(frame / 8); glow(cx, by - 8, pr + 6, "rgba(255,210,110,.35)"); ctx.strokeStyle = "rgba(255,226,150,.85)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, by - 8, 10, pr, 0, 0, 6.29); ctx.stroke(); }
    if (pwOn("magnet")) { ctx.strokeStyle = "rgba(255,140,140," + (0.35 + 0.2 * Math.sin(frame / 6)) + ")"; ctx.beginPath(); ctx.arc(cx, by - 8, 18 + (frame % 20) * 0.6, 0, 6.29); ctx.stroke(); }
    ctx.save(); ctx.translate(Math.round(cx), Math.round(by)); if (P.face < 0) ctx.scale(-1, 1);
    if (pwOn("wind")) { var fl = Math.floor(frame / 6) % 2; ctx.drawImage(SPR.pw_wind, -16, -14 - fl, 12, 12); }
    ctx.drawImage(s, Math.round(-w / 2), Math.round(-h), Math.round(w), Math.round(h)); ctx.restore();
    if (pwOn("camel") && P.ground && frame % 4 === 0) dust(cx - P.face * 6, by, 1);
  }
  function drawDevil(e) { /* swirling dust column (weather, not a creature) */
    for (var i = 0; i < 8; i++) { var yy = e.y + e.h - i * 3, ww = 3 + i * 1.3, ph = frame / 5 + i; ctx.fillStyle = i % 2 ? "rgba(214,182,128,.85)" : "rgba(240,215,165,.85)";
      ctx.fillRect(Math.round(e.x + 6 + Math.sin(ph) * 2 - ww / 2), Math.round(yy), Math.round(ww), 2); }
    ctx.fillStyle = "rgba(240,220,170,.7)"; for (var j = 0; j < 3; j++) ctx.fillRect(Math.round(e.x + 6 + Math.cos(frame / 6 + j * 2) * 8), Math.round(e.y + e.h - 2 - j * 6), 2, 2);
  }
  function drawSpring(e) { var X = e.x, Y = e.y + (e.sq > 0 ? 3 : 0);
    ctx.fillStyle = "#7a5228"; ctx.fillRect(X + 6, e.y + 10, 4, 6); ctx.fillStyle = "#3f8f4e";
    ctx.fillRect(X + 1, Y + 8, 14, 3); ctx.fillRect(X, Y + 10, 4, 2); ctx.fillRect(X + 12, Y + 10, 4, 2); ctx.fillStyle = "#6cc07a"; ctx.fillRect(X + 2, Y + 8, 12, 1); ctx.fillStyle = "#2b6b39"; ctx.fillRect(X + 4, Y + 11, 8, 1); }
  function drawPost(e) { var X = e.x, Y = e.y + 16;
    ctx.fillStyle = "#5a4028"; ctx.fillRect(X + 7, Y - 30, 2, 30); ctx.fillRect(X + 4, Y - 2, 8, 2); ctx.fillRect(X + 7, Y - 32, 6, 2);
    ctx.fillStyle = "#2b1d14"; ctx.fillRect(X + 9, Y - 30, 5, 10); ctx.fillStyle = e.lit ? (frame % 20 < 10 ? "#ffd27a" : "#ffbf55") : "#8a9aa0"; ctx.fillRect(X + 10, Y - 29, 3, 8);
    if (e.lit) glow(X + 11, Y - 25, 14, "rgba(255,200,100,.5)"); }
  function drawGate(e) { var X = e.x, Y = e.y, c1 = "#e2c08a", c2 = "#b88a52", c3 = "#8d6537";
    ctx.fillStyle = c1; ctx.fillRect(X, Y + 8, 64, 56); ctx.fillStyle = c2; ctx.fillRect(X, Y + 8, 64, 3); ctx.fillRect(X - 2, Y + 4, 68, 5);
    for (var i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? c2 : c1; ctx.fillRect(X - 2 + i * 8.5, Y, 6, 5); }
    /* pointed arch opening */
    ctx.fillStyle = "#3a2616"; for (var yy = 0; yy < 44; yy++) { var hw = yy < 14 ? Math.round(Math.sqrt(yy * 14) * 1.05) : 14; ctx.fillRect(X + 32 - hw, Y + 20 + yy, hw * 2, 1); }
    ctx.fillStyle = c3; for (var yy2 = 0; yy2 < 44; yy2 += 6) ctx.fillRect(X + 32 - 15, Y + 20 + yy2, 1, 3);
    ctx.fillStyle = "#145c45"; ctx.fillRect(X + 4, Y + 14, 6, 6); ctx.fillRect(X + 54, Y + 14, 6, 6); ctx.fillStyle = "#e4c878"; ctx.fillRect(X + 6, Y + 16, 2, 2); ctx.fillRect(X + 56, Y + 16, 2, 2);
    if (e.done) glow(X + 32, Y + 44, 26, "rgba(255,230,150,.35)"); }
  function txt(s, x, y, c, size, al) { ctx.font = "bold " + (size || 8) + "px system-ui, sans-serif"; ctx.textAlign = al || "left"; ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillText(s, x + 1, y + 1); ctx.fillStyle = c; ctx.fillText(s, x, y); }
  function drawHUD() {
    ctx.fillStyle = "rgba(6,30,24,.55)"; ctx.fillRect(0, 0, VW, 15);
    for (var i = 0; i < 3; i++) ctx.drawImage(i < RUN.hearts ? SPR.heart : SPR.heart0, 5 + i * 10, 4);
    var mx = Math.round(VW / 2) - 16; ctx.drawImage(SPR.date, mx, 3); txt("× " + RUN.dates, mx + 9, 11, "#fff6cf", 9);
    ctx.drawImage(SPR.star, VW - 44, 2); txt(RUN.stars + "/3", VW - 29, 11, "#ffe08a", 9);
    if (PW.kind && PW.t > 0) { var nm = t(POWERS[PW.kind].name), secs = Math.ceil(PW.t / 60);
      ctx.font = "bold 8px system-ui, sans-serif"; var tw = Math.ceil(ctx.measureText(nm).width), bw = 30, W2 = 12 + 4 + tw + 6 + bw + 4 + 14;
      var x0 = Math.round((VW - W2) / 2); ctx.fillStyle = "rgba(6,30,24,.62)"; ctx.fillRect(x0, 17, W2, 13);
      ctx.drawImage(SPR["pw_" + PW.kind], x0 + 2, 17); txt(nm, x0 + 16, 27, "#fff6cf", 8);
      var bx = x0 + 16 + tw + 6; ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fillRect(bx, 21, bw, 5);
      ctx.fillStyle = PW.t < 120 && frame % 20 < 10 ? "#ff9f6b" : "#e4c878"; ctx.fillRect(bx, 21, Math.round(bw * PW.t / PW.max), 5);
      txt(secs + "s", bx + bw + 3, 27, "#fff6cf", 8); }
  }

  /* ------------------------------------------------------------ loop */
  var last = performance.now(), acc = 0;
  function tick(now) {
    var dt = Math.min(100, now - last); last = now;
    if (running && !document.hidden) { acc += dt; var n = 0; while (acc >= 1000 / 60 && n < 5) { step(); acc -= 1000 / 60; n++; } } else acc = 0;
    if (LV) render(); requestAnimationFrame(tick);
  }
  function step() {
    frame++; stepEnts(); if (!running) return; if (PW.t > 0) { PW.t--; if (PW.t <= 0) { PW.kind = null; } } stepPlayer(); stepParts(); if (shake > 0) shake -= 0.25;
    var target = P.x + P.w / 2 - VW * 0.42 + P.face * 22; cam += (target - cam) * 0.1; cam = Math.max(0, Math.min(LV.w * TS - VW, cam));
  }
  requestAnimationFrame(tick);

  /* ------------------------------------------------------------ input (touch, mouse, keys) */
  var dp = $("dpad"), jb = $("jbtn"), dpId = null;
  function syncKeys() { $("kl").classList.toggle("on", IN.l); $("kr").classList.toggle("on", IN.r); jb.classList.toggle("on", IN.j); }
  function dpAt(e) { var r = dp.getBoundingClientRect(), x = e.clientX - r.left; IN.l = x < r.width / 2; IN.r = !IN.l; syncKeys(); }
  dp.addEventListener("pointerdown", function (e) { e.preventDefault(); dpId = e.pointerId; try { dp.setPointerCapture(e.pointerId); } catch (er) {} dpAt(e); });
  dp.addEventListener("pointermove", function (e) { if (e.pointerId === dpId) dpAt(e); });
  function dpUp(e) { if (e.pointerId === dpId) { dpId = null; IN.l = IN.r = false; syncKeys(); } }
  dp.addEventListener("pointerup", dpUp); dp.addEventListener("pointercancel", dpUp); dp.addEventListener("lostpointercapture", dpUp);
  jb.addEventListener("pointerdown", function (e) { e.preventDefault(); try { jb.setPointerCapture(e.pointerId); } catch (er) {} if (!IN.j) IN.jPressed = 1; IN.j = true; syncKeys(); if (navigator.vibrate && F.sfxOn()) try { navigator.vibrate(8); } catch (er) {} });
  function jUp() { IN.j = false; syncKeys(); }
  jb.addEventListener("pointerup", jUp); jb.addEventListener("pointercancel", jUp);
  var KEYS = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", Space: "j", KeyZ: "j", ArrowUp: "j", KeyW: "j" };
  addEventListener("keydown", function (e) { var k = KEYS[e.code]; if (!k) { if (e.code === "Escape" || e.code === "KeyP") pause(); return; } e.preventDefault(); if (k === "j" && !IN.j) IN.jPressed = 1; IN[k] = true; syncKeys(); });
  addEventListener("keyup", function (e) { var k = KEYS[e.code]; if (k) { IN[k] = false; syncKeys(); } });
  ["contextmenu", "gesturestart"].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }); });

  /* ------------------------------------------------------------ layout */
  function fit() { var pad = 170, bar = $("bar").offsetHeight || 50, W = Math.min(innerWidth, 900), availH = Math.max(200, innerHeight - bar - pad);
    var s = Math.min(availH / VH, W / 192); s = Math.max(1, s);
    VW = Math.max(192, Math.min(360, Math.floor(W / s))); cv.width = VW; cv.height = VH; ctx.imageSmoothingEnabled = false;
    cv.style.width = Math.floor(VW * s) + "px"; cv.style.height = Math.floor(VH * s) + "px";
    if (LV) makeLayers(PAL[LV.pal], stageIdx); }
  addEventListener("resize", fit); fit();

  /* ------------------------------------------------------------ menus, tickets, progress */
  var sel = 0;
  function prog() { return F.games().jump; }
  function starsStr(n) { var s = ""; for (var i = 0; i < 3; i++) s += i < n ? "★" : "☆"; return s; }
  function renderStart() {
    var pj = prog(), tk = F.tickets();
    $("sKick").textContent = t("hub"); $("sTitle").textContent = t("jTitle"); $("sIntro").textContent = t("jIntro"); $("sHow").textContent = t("jHow"); if (!$("sPw")) $("sHow").insertAdjacentHTML("afterend", '<p class="fsg-p" id="sPw">' + F.esc(t("pwHint")) + "</p>");
    $("sTk").textContent = "🎟 " + t("tickets") + " " + tk;
    $("sList").innerHTML = t("jStages").map(function (nm, i) { var open = i < (pj.open || 1), st = (pj.stars || {})[i] || 0;
      return '<button type="button" data-s="' + i + '" aria-pressed="' + (i === sel) + '"' + (open ? "" : " disabled") + "><span>" + (i + 1) + ". " + F.esc(nm) + "</span><span class=\"stars\">" + (open ? starsStr(st) : "🔒 " + F.esc(t("jLocked"))) + "</span></button>"; }).join("");
    $("sList").querySelectorAll("button").forEach(function (b) { b.onclick = function () { sel = +b.getAttribute("data-s"); renderStart(); }; });
    $("sGo").textContent = t("jStart") + " · " + t("ticketUse"); $("sGo").hidden = tk < 1;
    $("sNoTk").textContent = t("noTicket"); $("sNoTk").hidden = tk >= 1; $("sQuiz").textContent = t("toQuiz"); $("sQuiz").hidden = tk >= 1;
  }
  function begin(i) { if (!F.spend()) { renderStart(); $("ovStart").hidden = false; return; } loadStage(i); $("ovStart").hidden = true; $("ovClear").hidden = true; running = true; last = performance.now(); }
  $("sGo").onclick = function () { begin(sel); };
  $("sQuiz").onclick = function () { F.exit("games-quiz"); };
  function clearStage() {
    running = false; F.sfx("clear");
    F.upd(function (g) { var j = g.jump; j.stars = j.stars || {}; j.best = j.best || {}; j.cleared = j.cleared || {};
      j.stars[stageIdx] = Math.max(j.stars[stageIdx] || 0, RUN.stars); j.best[stageIdx] = Math.max(j.best[stageIdx] || 0, RUN.dates); j.cleared[stageIdx] = 1; j.open = Math.max(j.open || 1, Math.min(STAGES.length, stageIdx + 2)); });
    var pj = prog(), lastSt = stageIdx === STAGES.length - 1;
    $("cKick").textContent = t("jStage") + " " + (stageIdx + 1) + " · " + t("jStages")[stageIdx]; $("cT").textContent = lastSt ? t("jAll") : t("jClear");
    $("cStats").innerHTML = '<span class="fsg-pill">' + F.esc(t("jDates")) + " " + RUN.dates + '</span><span class="fsg-pill"><span class="stars">' + starsStr(RUN.stars) + '</span></span><span class="fsg-pill">' + F.esc(t("jBest")) + " " + (pj.best[stageIdx] || 0) + "</span>";
    if (RUN.gatePower) $("cStats").innerHTML += '<span class="fsg-pill">' + F.esc(t("pwGot")) + " " + F.esc(t(POWERS[RUN.gatePower].name)) + "</span>";
    var tk = F.tickets(); $("cNote").textContent = "🎟 " + t("tickets") + " " + tk + (tk < 1 ? " · " + t("noTicket") : "");
    $("cNext").textContent = lastSt ? t("jSelect") : t("jNext") + " · " + t("ticketUse"); $("cNext").hidden = !lastSt && tk < 1;
    $("cSel").textContent = tk < 1 ? t("toQuiz") : t("jSelect"); $("cExit").textContent = t("back");
    $("ovClear").hidden = false;
  }
  $("cNext").onclick = function () { if (stageIdx === STAGES.length - 1) { $("ovClear").hidden = true; renderStart(); $("ovStart").hidden = false; } else begin(stageIdx + 1); };
  $("cSel").onclick = function () { if (F.tickets() < 1) { F.exit("games-quiz"); return; } $("ovClear").hidden = true; sel = Math.min(stageIdx + 1, (prog().open || 1) - 1); renderStart(); $("ovStart").hidden = false; };
  $("cExit").onclick = function () { F.exit(); };
  $("rGo").onclick = function () { $("ovRest").hidden = true; RUN.hearts = 3; spawn(); P.inv = 60; running = true; last = performance.now(); };
  function pause() { if (!running) return; running = false; $("pT").textContent = t("paused"); $("pGo").textContent = t("resume"); $("pExit").textContent = t("back"); $("ovPause").hidden = false; }
  $("bPause").onclick = pause; $("pGo").onclick = function () { $("ovPause").hidden = true; running = true; last = performance.now(); }; $("pExit").onclick = function () { F.exit(); };
  document.addEventListener("visibilitychange", function () { if (document.hidden) pause(); });
  $("bExit").textContent = "‹ " + t("exit"); $("bExit").onclick = function () { F.exit(); };
  function sfxBtn() { $("bSfx").textContent = (F.sfxOn() ? "🔊 " : "🔇 ") + t("sfx"); $("bSfx").setAttribute("aria-pressed", String(F.sfxOn())); }
  $("bSfx").onclick = function () { F.setSfx(!F.sfxOn()); sfxBtn(); F.sfx("coin"); }; sfxBtn();
  $("jbtn").textContent = t("jJump"); $("ttl").textContent = t("jTitle");
  loadStage(0); sel = Math.max(0, Math.min((prog().open || 1) - 1, 3)); renderStart();

  /* test/debug hooks (used by the automated checks only) */
  window.__JG = { state: function () { return { stage: stageIdx, x: P.x, y: P.y, vx: P.vx, vy: P.vy, ground: P.ground, hearts: RUN.hearts, dates: RUN.dates, stars: RUN.stars, running: running, w: LV.w }; },
    input: IN, teleport: function (tx, ty) { P.x = tx * TS; P.y = ty * TS; P.vx = P.vy = 0; cam = Math.max(0, P.x - VW * 0.4); }, ents: function () { return ENT; }, level: function () { return LV; },
    STAGES: STAGES, PH: PH, PW: PW, grantPower: grantPower, pwOn: pwOn, STAGE_POWERS: STAGE_POWERS, POWERS: POWERS, run: function () { return RUN; }, TS: TS, solid: solid, bfs: bfs };
  /* reachability check: replays the real player physics from standing spots (moving platforms frozen at 5 phases) */
  function bfs(si) {
    loadStage(si); running = false;
    var real = ENT, frozen = [];
    real.forEach(function (e) { if (e.type === "mp") [0, 0.25, 0.5, 0.75, 1].forEach(function (ph) { frozen.push({ type: "mp", x: e.ox + e.dx * TS * ph, y: e.oy - e.dy * TS * ph, pw: e.pw, dxp: 0, dyp: 0 }); });
      else if (e.type === "sp") frozen.push(e); });
    var gate = real.filter(function (e) { return e.type === "gate"; })[0];
    var g0 = LV.g.map(function (r) { return r.slice(); }), starsAll = []; g0.forEach(function (r, y) { r.forEach(function (c, x) { if (c === "*") starsAll.push(x + "," + y); }); });
    ENT = frozen;
    var seen = {}, Q = [{ x: LV.start.x * TS + 3, y: LV.start.y * TS + 2 }], got = {}, reach = false, n = 0, maxX = 0;
    function key(s) { return Math.round(s.x / 4) + ":" + Math.round(s.y); }
    while (Q.length && n < 6000) {
      var s0 = Q.shift(), k = key(s0); if (seen[k]) continue; seen[k] = 1; n++;
      [-1, 0, 1].forEach(function (dir) { [0, 3, 8, 14, 40].forEach(function (hold) { [0, 1].forEach(function (run) {
        if (hold === 0 && dir === 0) return; if (run && !dir) return;
        LV.g = g0.map(function (r) { return r.slice(); }); RUN.stars = 0;
        P = { x: s0.x, y: s0.y, w: 10, h: 14, vx: run ? dir * PH.max : 0, vy: 0, face: dir || 1, ground: true, coyote: PH.coyote, buf: 0, inv: 0, plat: null, anim: 0, sx: 1, sy: 1, jumping: false };
        SIM = { hurt: false, fell: false }; var left = false, res = null;
        for (var f = 0; f < 150; f++) {
          IN.l = dir < 0; IN.r = dir > 0; IN.j = f < hold; IN.jPressed = (f === 0 && hold > 0) ? 1 : 0;
          stepPlayer(); frozen.forEach(function (e) { if (e.type === "sp") springCheck(e); });
          if (SIM.hurt || SIM.fell) break;
          if (gate && P.x + P.w / 2 > gate.x + 24) reach = true;
          if (!P.ground) left = true;
          if (P.ground && (left || (hold === 0 && f >= 20))) { res = { x: P.x, y: P.y }; break; }
        }
        LV.g.forEach(function (r, y) { r.forEach(function (c, x) { if (g0[y][x] === "*" && c !== "*") got[x + "," + y] = 1; }); });
        if (res && !SIM.hurt && !SIM.fell) { maxX = Math.max(maxX, res.x); if (!seen[key(res)]) Q.push(res); }
      }); }); });
    }
    SIM = null; LV.g = g0; ENT = real; IN.l = IN.r = IN.j = false; IN.jPressed = 0; loadStage(si);
    return { stage: si, reach: reach, stars: Object.keys(got).length, starsTotal: starsAll.length, missing: starsAll.filter(function (k) { return !got[k]; }), nodes: n, maxTile: Math.round(maxX / TS), w: LV.w };
  }
})();

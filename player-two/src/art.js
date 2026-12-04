/* Player Two: small pixel scenes on a 192 x 72 canvas.
   Two palettes: the house (dusty, warm, tired) and Lantern Hollow (a handheld's four greens and one lamp). */
(function () {
'use strict';
var W = 192, H = 72;

var HS = {
  night: '#1d1a24', wall: '#37313e', line: '#453947', floor: '#61505a', floorD: '#4d3f48',
  wood: '#806973', woodD: '#5e4b55', dark: '#2a2430', cream: '#e4d3ab', paper: '#ece2c8', light: '#ddbf94',
  win: '#575b79', winD: '#3e4262', metal: '#9a93a0', metalD: '#6f6877', rust: '#8a5a3c', red: '#a8423a',
  amber: '#e0a95a', box: '#9c7c5c', boxD: '#7a5e45', green: '#4f6b4a', tv: '#8fb3a8', skin: '#d8b49a',
  hair: '#3b2a2a', shirt: '#7d86a8', dawn: '#e9c99a'
};
var LH = { deep: '#0f2328', dark: '#1f3f40', mid: '#3f6b5b', moss: '#7f9f6a', pale: '#d6dca4', lamp: '#f2b04a', fox: '#e2865a', ink: '#0a1719' };

var g;
function r(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function px(x, y, c) { r(x, y, 1, 1, c); }

/* people, very small */
function girl(x, y, P, lamp, lit) { // a detective, 4 wide, 10 tall, feet at y
  r(x + 1, y - 10, 3, 3, P.pale); r(x, y - 7, 5, 5, P.mid); r(x + 1, y - 2, 1, 2, P.ink); r(x + 3, y - 2, 1, 2, P.ink);
  if (lamp) { r(x + 5, y - 6, 2, 3, lit ? P.lamp : P.dark); if (lit) { px(x + 7, y - 6, P.lamp); px(x + 4, y - 7, P.lamp); } }
}
function wren(x, y) { // Wren in the house at night: sweatshirt, sleeves over hands
  r(x + 1, y - 22, 6, 2, HS.hair); r(x, y - 20, 8, 6, HS.hair); r(x + 2, y - 20, 4, 5, HS.skin);
  r(x, y - 14, 8, 9, HS.shirt); r(x - 1, y - 12, 2, 6, HS.shirt); r(x + 7, y - 12, 2, 6, HS.shirt);
  r(x + 1, y - 5, 2, 5, HS.dark); r(x + 5, y - 5, 2, 5, HS.dark); r(x + 1, y, 2, 1, HS.skin); r(x + 5, y, 2, 1, HS.skin);
}
function stars(P, n) { for (var i = 0; i < n; i++) px((i * 37 + 11) % W, (i * 17 + 3) % 26, i % 3 ? P.moss : P.pale); }
function note(x, y, w) { r(x, y, w || 8, 5, HS.paper); r(x + 1, y + 1, (w || 8) - 2, 1, HS.dark); r(x + 1, y + 3, (w || 8) - 3, 1, HS.dark); }
function walls(base) {
  r(0, 0, W, 52, base || HS.wall);
  for (var x = 3; x < W; x += 7) r(x, 0, 1, 52, HS.line);
  r(0, 52, W, 20, HS.floor); r(0, 52, W, 1, HS.floorD);
}
function boxStack(x, y, w, h, n) {
  for (var i = 0; i < n; i++) { var yy = y - (i + 1) * h; r(x, yy, w, h - 1, i % 2 ? HS.box : HS.boxD); r(x + 2, yy + 2, w - 4, 1, HS.paper); }
}

var SC = {};

SC.title = function () {
  var P = LH; r(0, 0, W, H, P.deep); stars(P, 30);
  r(0, 44, W, 28, P.dark); for (var i = 0; i < 14; i++) r((i * 29) % W, 48 + (i % 5) * 4, 9, 1, P.mid);
  r(150, 14, 9, 30, P.pale); r(150, 20, 9, 2, P.mid); r(150, 30, 9, 2, P.mid); r(149, 10, 11, 4, P.mid); r(152, 11, 5, 2, P.lamp);
  r(120, 11, 30, 1, P.moss); r(159, 11, 30, 1, P.moss);
  r(10, 42, 70, 3, P.mid); for (var x = 14; x < 80; x += 12) r(x, 45, 2, 12, P.mid);
  girl(72, 42, P, true, true); r(76, 33, 6, 6, 'rgba(242,176,74,0.25)');
};

SC.handhelds = function (v) {
  r(0, 0, W, H, '#3a3240'); for (var i = 0; i < 40; i++) px((i * 41) % W, (i * 23) % H, '#443a4a');
  function unit(x, lit) {
    r(x, 10, 34, 54, '#b9b4bf'); r(x + 1, 11, 32, 1, '#d8d3dc'); r(x + 4, 14, 26, 20, '#2b2b33');
    r(x + 6, 16, 22, 16, lit ? LH.dark : '#1b1b20');
    if (lit) { r(x + 8, 18, 18, 2, LH.moss); r(x + 8, 22, 12, 2, LH.mid); r(x + 8, 26, 15, 2, LH.mid); r(x + 22, 27, 2, 3, LH.lamp); }
    r(x + 6, 42, 9, 3, '#55505c'); r(x + 9, 39, 3, 9, '#55505c'); r(x + 22, 40, 4, 4, '#a8423a'); r(x + 27, 43, 4, 4, '#a8423a');
    r(x + 23, 41, 2, 1, '#e8c0b0');
  }
  unit(36, true); unit(122, true);
  g.strokeStyle = '#26222c'; g.lineWidth = 1; g.beginPath(); g.moveTo(53, 10); g.bezierCurveTo(70, -6, 120, -6, 139, 10); g.stroke();
  r(94, 6, 3, 2, '#7ce08a');
};

SC.hedge = function (v) {
  var P = LH, f = v.fox || {}, out = v.phase !== 'hedge';
  r(0, 0, W, H, P.deep); stars(P, 24); r(160, 6, 7, 7, P.pale);
  r(0, 40, W, 32, P.dark); r(0, 50, W, 6, P.mid);
  for (var x = 0; x < W; x += 16) r(x, 36, 2, 14, P.moss);
  r(0, 38, W, 1, P.moss);
  for (var i = 0; i < 22; i++) r(i * 3, 26 + (i * 7) % 6, 9, 24, i % 2 ? P.dark : P.ink);
  if (f.lantern) { r(70, 46, 30, 10, 'rgba(242,176,74,0.22)'); r(84, 48, 2, 3, P.lamp); }
  var fx = out ? 82 : 56;
  if (out || f.calm >= 1) { r(fx, 52, 9, 4, P.fox); r(fx + 7, 49, 4, 4, P.fox); r(fx + 9, 48, 2, 2, P.fox); px(fx - 1, 53, P.pale); }
  else r(58, 48, 2, 3, P.fox);
  girl(f.sat ? 98 : 92, f.sat ? 58 : 56, P, !f.lantern, true);
  girl(140, f.sat ? 58 : 56, P, false, false);
};

SC.black = function () { r(0, 0, W, H, '#050507'); r(95, 35, 2, 1, '#202028'); };

SC.laundry = function (v) {
  walls(); var o = v.objs || {}, held = v.held || {};
  r(14, 26, 28, 26, '#d9d4cc'); r(14, 26, 28, 3, '#bdb7ae'); r(22, 33, 12, 12, '#8e8a96'); r(24, 35, 8, 8, '#5e5a66');
  r(46, 26, 28, 26, '#d9d4cc'); r(46, 26, 28, 3, '#bdb7ae'); r(54, 33, 12, 12, HS.dark); r(66, 32, 12, 13, '#cfc9c0'); r(56, 35, 8, 8, '#e7b88a');
  r(98, 10, 16, 42, HS.metal); r(98, 10, 16, 2, HS.metalD); r(102, 2, 3, 8, HS.metalD); r(95, 4, 26, 2, HS.rust);
  if (!held.laundry) { px(108, 7, HS.rust); r(106, 8, 4, 3, '#b08a5a'); }
  r(146, 6, 30, 46, HS.woodD); r(149, 9, 24, 26, HS.winD);
  for (var y = 10; y < 34; y += 2) r(149, y, 24, 1, '#8b8194');
  for (var x = 149; x < 173; x += 3) r(x, 30 + (x % 4), 2, 4 - (x % 4), HS.winD);
  r(168, 36, 3, 2, HS.amber);
  if (o.leash === 'room') { r(169, 38, 1, 10, HS.red); r(167, 47, 4, 2, HS.red); }
  if (o.pins === 'room') { r(80, 30, 9, 9, '#b7a17c'); r(82, 34, 5, 3, '#9b8462'); }
  note(152, 38, 12);
  r(10, 55, 40, 10, HS.floorD);
};

SC.front = function (v) {
  walls(); var o = v.objs || {}, held = v.held || {};
  r(8, 8, 34, 30, HS.winD); r(6, 6, 10, 36, '#6b3438'); r(34, 6, 10, 36, '#6b3438');
  r(8, 38, 34, 3, HS.wood);
  if (o.candles === 'room') { r(22, 32, 7, 6, '#9a8f86'); r(23, 30, 1, 2, HS.cream); r(25, 30, 1, 2, HS.cream); r(27, 30, 1, 2, HS.cream); }
  r(70, 6, 36, 46, HS.woodD); r(74, 10, 28, 22, '#7d8ab0');
  g.strokeStyle = HS.cream; g.lineWidth = 1; g.beginPath(); g.moveTo(80, 12); g.lineTo(88, 22); g.lineTo(84, 30); g.moveTo(96, 11); g.lineTo(90, 20); g.stroke();
  var lift = held.front ? 2 : 0;
  r(66, 14, 44, 5, HS.wood); r(66, 26, 44, 5, HS.wood); r(66, 38 - lift, 44, 5, HS.wood);
  if (lift) r(68, 43 - lift, 40, 2, '#c7c08a');
  [16, 28, 40].forEach(function (y) { px(68, y, HS.dark); px(107, y, HS.dark); });
  r(80, 27, 14, 2, HS.dark);
  for (var i = 0; i < 8; i++) r(130 + i * 7, 46 - i * 6, 62 - i * 7, 6, i % 2 ? HS.wood : HS.woodD);
  r(126, 22, 3, 30, HS.woodD); r(125, 20, 5, 3, HS.wood);
  g.strokeStyle = HS.wood; g.beginPath(); g.moveTo(128, 22); g.lineTo(186, -20); g.stroke();
  if (o.floss === 'room') { r(124, 44, 7, 1, '#c9c3ba'); r(124, 46, 7, 1, '#c9c3ba'); r(130, 52, 14, 1, '#b5aea5'); }
};

SC.kitchen = function (v, night) {
  walls(night ? '#2d2833' : null); var o = v.objs || {}, f = v.flags || {};
  r(70, 8, 40, 26, night ? '#1b1d33' : HS.win); r(89, 8, 2, 26, HS.dark); r(70, 20, 40, 2, HS.dark);
  r(0, 38, W, 4, HS.cream); r(0, 42, W, 14, HS.woodD); for (var x = 10; x < W; x += 30) r(x, 44, 26, 10, HS.wood);
  r(78, 38, 26, 3, HS.metalD); r(88, 30, 2, 8, HS.metal); r(88, 30, 6, 2, HS.metal);
  if (o.strainer === 'room' && !night) { r(118, 20, 1, 4, HS.dark); r(114, 24, 10, 5, '#eeeae0'); r(114, 24, 10, 1, '#4a64a8'); px(117, 27, HS.dark); }
  r(150, 30, 14, 8, HS.dark); r(152, 26, 10, 5, '#3d3a44'); r(156, 24, 2, 2, '#3d3a44');
  if (o.menus === 'room') { r(24, 42, 20, 4, HS.wood); r(26, 39, 16, 4, '#efe6cf'); r(28, 38, 12, 1, '#c7533f'); }
  note(152, 12, 12);
  if (f.twoCups || night) { r(60, 34, 5, 4, '#eeeae0'); r(66, 34, 5, 4, '#e6c9a8'); }
  if (night) {
    r(70, 8, 40, 26, 'rgba(0,0,0,0)');
    r(0, 0, W, H, 'rgba(255,190,120,0.06)');
    r(124, 6, 8, 3, HS.amber); r(122, 9, 12, 1, 'rgba(224,169,90,0.6)');
    px(62, 30, '#c9c3cc'); px(63, 28, '#c9c3cc'); px(68, 31, '#c9c3cc'); px(67, 29, '#c9c3cc');
    wren(40, 52);
    r(48, 36, 12, 6, '#eeeae0'); r(48, 36, 12, 1, '#4a64a8');
    if (v.hol && v.hol.seen && v.hol.seen.fox) r(74, 37, 8, 1, '#e6c14a');
  }
};

SC.den = function (v) {
  r(0, 0, W, 52, '#4a3a33'); for (var x = 0; x < W; x += 12) r(x, 0, 1, 52, '#3a2c27');
  r(0, 52, W, 20, '#5a4640');
  var on = v.easy && v.easy.den && !(v.held || {}).den;
  r(30, 44, 30, 10, HS.metalD); r(32, 54, 2, 6, HS.dark); r(56, 54, 2, 6, HS.dark);
  r(28, 18, 34, 26, '#2e2a2c'); r(31, 21, 24, 19, on ? HS.tv : '#3c4044'); r(57, 24, 3, 2, HS.amber);
  if (on) { r(34, 26, 8, 6, '#d9e8d8'); r(44, 28, 8, 6, '#c7dccf'); }
  g.strokeStyle = HS.metal; g.beginPath(); g.moveTo(44, 18); g.lineTo(34, 4); g.moveTo(46, 18); g.lineTo(58, 5); g.stroke();
  r(34, 16, 22, 2, HS.paper);
  r(96, 34, 80, 20, '#6b4a36'); r(96, 28, 80, 8, '#5b3e2d'); r(92, 30, 6, 24, '#5b3e2d'); r(174, 30, 6, 24, '#5b3e2d');
  r(100, 38, 34, 6, '#7a5640'); r(136, 38, 34, 6, '#7a5640');
  var o = v.objs || {};
  if (o.blanket === 'room') { for (var i = 0; i < 4; i++) r(166 + (i % 2) * 4, 26 + i * 4, 4, 4, ['#c8743c', '#7a4f32', '#c9b35a', '#c8743c'][i]); }
  if (o.guide === 'room') { r(118, 34, 12, 5, HS.paper); r(120, 35, 3, 2, HS.red); }
};

SC.dining = function (v) {
  walls('#3a3240');
  boxStack(0, 56, 22, 9, 6); boxStack(22, 56, 20, 8, 7); boxStack(42, 56, 24, 10, 5); boxStack(66, 56, 16, 9, 6);
  boxStack(110, 56, 18, 9, 6); boxStack(128, 56, 22, 8, 7); boxStack(150, 56, 20, 10, 5); boxStack(170, 56, 22, 9, 6);
  r(84, 20, 24, 36, '#2a2430'); r(86, 44, 2, 12, HS.woodD); r(104, 44, 2, 12, HS.woodD); r(84, 42, 24, 3, HS.wood);
  r(82, 30, 3, 9, HS.green); r(83, 28, 1, 2, HS.green);
  note(44, 14, 12);
  if ((v.objs || {}).folder === 'room') r(108, 38, 2, 12, '#4a64a8');
};

SC.storage = function (v) {
  walls('#332d39');
  r(60, 6, 50, 30, '#161624'); for (var y = 8; y < 36; y += 3) r(60, y, 50, 1, 'rgba(230,200,140,0.35)');
  r(76, 0, 18, 4, HS.woodD); r(77, 1, 16, 2, HS.dark);
  r(66, 38, 38, 14, HS.wood); r(66, 38, 38, 2, HS.light); r(84, 42, 3, 3, HS.metal);
  if (v.phase === 'storage' || v.phase === 'storageWait') note(78, 39, 14);
  else { r(72, 34, 10, 6, '#b9b4bf'); r(88, 34, 10, 6, '#b9b4bf'); r(74, 35, 6, 3, LH.moss); r(90, 35, 6, 3, LH.moss); }
  r(10, 56, 50, 8, '#c9c0b8'); r(10, 56, 50, 2, '#ddd6cf'); r(12, 53, 12, 4, '#ddd6cf');
  boxStack(120, 56, 20, 9, 4); boxStack(142, 56, 16, 8, 5); r(162, 30, 22, 26, '#4a4450');
  for (var i = 0; i < 4; i++) r(6 + i * 12, 30, 10, 22, ['#5b5470', '#6a5a4a', '#4f5f5a', '#6b4a52'][i]);
};

SC.boot = function () {
  r(0, 0, W, H, '#151219');
  function unit(x) { r(x, 12, 40, 50, '#8d8994'); r(x + 4, 16, 32, 22, '#222228'); r(x + 6, 18, 28, 18, LH.dark); r(x + 9, 22, 22, 2, LH.pale); r(x + 9, 27, 14, 2, LH.moss); r(x + 9, 31, 18, 2, LH.moss); }
  unit(40); unit(112); r(80, 40, 32, 1, '#2b2b33'); r(94, 8, 3, 2, '#7ce08a');
};

SC.bridge = function (v) {
  var P = LH, seen = (v.hol && v.hol.seen) || {}, crossed = v.phase === 'case';
  r(0, 0, W, H, P.deep); stars(P, 26);
  for (var i = 0; i < 10; i++) { var x = i * 21 - 4, h = 8 + (i * 7) % 12; r(x, 30 - h, 16, h, P.ink); r(x + 4, 33 - h, 3, 3, i % 3 ? P.dark : P.lamp); }
  r(0, 30, W, 12, P.dark); r(0, 42, W, 30, '#0b1c22'); for (i = 0; i < 12; i++) r((i * 31) % W, 48 + (i % 4) * 5, 12, 1, P.mid);
  r(20, 36, 152, 4, P.mid); r(20, 33, 152, 1, P.moss);
  for (var px2 = 24; px2 < 172; px2 += 12) r(px2, 33, 1, 4, P.moss);
  g.strokeStyle = P.mid; g.lineWidth = 2; g.beginPath(); g.moveTo(20, 40); g.quadraticCurveTo(96, 62, 172, 40); g.stroke(); g.lineWidth = 1;
  for (i = 0; i < 4; i++) { var x0 = 40 + i * 32; r(x0, 25, 9, 8, seen.poster && i === 0 ? '#e9e2bf' : P.pale); r(x0 + 2, 27, 5, 4, '#a7ad86'); px(x0 + 3, 28, P.dark); }
  if (seen.fox) { r(92, 50, 8, 3, P.fox); r(98, 48, 3, 3, P.fox); }
  if (crossed) { girl(160, 36, P, true, true); girl(168, 36, P, true, false); }
  else { girl(14, 36, P, true, true); girl(176, 36, P, false, false); }
};

SC.kitchenNight = function (v) { SC.kitchen(v, true); };

SC.morning = function (v) {
  r(0, 0, W, 52, '#5c5266'); for (var x = 3; x < W; x += 7) r(x, 0, 1, 52, '#665b70');
  r(0, 52, W, 20, '#7a6670');
  r(10, 6, 22, 30, HS.dawn); r(20, 6, 2, 30, '#5c5266'); r(10, 20, 22, 2, '#5c5266');
  g.fillStyle = 'rgba(233,201,154,0.25)'; g.beginPath(); g.moveTo(10, 36); g.lineTo(32, 36); g.lineTo(90, 72); g.lineTo(30, 72); g.fill();
  r(82, 6, 34, 46, HS.woodD); r(84, 8, 30, 44, HS.wood); r(108, 30, 3, 3, HS.amber);
  r(90, 18, 18, 12, HS.paper); for (var i = 0; i < 3; i++) r(92, 20 + i * 3, 13 - i * 2, 1, HS.dark);
  r(84, 50, 30, 2, '#2a2430');
};


/* ---------- Saturday ---------- */

function wrenDay(x, y) { wren(x, y); }

SC.computer = function (v) {
  walls('#3c3542'); var o = v.objs || {}, held = v.held || {};
  r(40, 30, 70, 4, HS.wood); r(44, 34, 3, 18, HS.woodD); r(104, 34, 3, 18, HS.woodD);
  r(56, 10, 34, 20, '#cfc9c0'); r(59, 13, 28, 14, (v.easy || {}).computer ? '#4f7f9a' : '#2a2e36');
  if ((v.easy || {}).computer) { r(62, 16, 8, 6, '#e8d9a0'); r(72, 18, 10, 4, '#9fc79a'); }
  r(68, 30, 10, 3, '#bdb7ae'); r(50, 52, 10, 14, '#bdb7ae');
  note(80, 12, 8);
  r(140, 14, 14, 38, '#1c1a20'); r(142, 18, 10, 6, '#a8423a');
  if (held.computer) { r(128, 34, 10, 14, '#c8743c'); r(132, 22, 2, 14, HS.woodD); r(120, 40, 18, 2, '#e0a95a'); }
  if (o.disc === 'room') r(84, 27, 8, 3, '#7aa0c8');
  if (o.picks === 'room') r(96, 27, 5, 3, '#b9b4bf');
  if (v.wrenRoom === 'computer') wrenDay(160, 56);
};

SC.brother = function (v) {
  walls('#3a3f4a'); var o = v.objs || {}, easy = v.easy || {};
  r(16, 16, 60, 2, HS.wood);
  if (!easy.brother) for (var i = 0; i < 6; i++) { r(20 + i * 9, 8, 5, 8, '#d6b04a'); r(19 + i * 9, 15, 7, 1, '#e8e2d0'); }
  r(96, 34, 70, 14, '#5b6a8a'); r(96, 30, 70, 5, '#e8e2d0'); r(100, 48, 4, 6, HS.woodD); r(160, 48, 4, 6, HS.woodD);
  r(108, 52, 10, 3, '#55505c'); r(138, 52, 10, 3, '#55505c');
  if (o.controller === 'room') { r(60, 58, 12, 5, '#3d3a44'); r(62, 59, 2, 2, '#8e8a96'); r(68, 59, 2, 2, '#8e8a96'); }
  r(176, 6, 14, 46, HS.woodD);
  if (o.jersey === 'room') { r(178, 12, 10, 14, '#a8423a'); r(181, 15, 4, 6, '#e8e2d0'); }
  note(150, 8, 10);
  if (v.wrenRoom === 'brother') wrenDay(30, 58);
};

SC.sister = function (v) {
  walls('#4a3f52'); var o = v.objs || {};
  for (var x = 3; x < W; x += 7) r(x, 0, 1, 52, '#544760');
  r(12, 10, 26, 40, '#e9e3da'); for (var i = 0; i < 4; i++) r(14, 14 + i * 9, 22, 1, '#cfc5b8');
  if (o.books === 'room') for (i = 0; i < 9; i++) r(15 + (i % 7) * 3, 15 + Math.floor(i / 7) * 9, 2, 7, ['#c87a8a', '#7a9ac8', '#c8b05a', '#8ac89a'][i % 4]);
  r(56, 32, 44, 4, '#e9e3da'); r(58, 36, 3, 16, '#d6cfc3'); r(95, 36, 3, 16, '#d6cfc3');
  if (o.pony === 'room') r(66, 29, 7, 3, '#d88ab0');
  r(80, 26, 4, 6, '#9fc7d8');
  r(120, 8, 30, 30, '#d6cfc3'); r(123, 11, 24, 24, '#a9b8c8');
  for (i = 0; i < 4; i++) r(124 + i * 6, 11, 4, 5, '#e9e3da');
  r(118, 38, 34, 4, '#e9e3da');
  r(164, 6, 24, 46, '#e9e3da'); r(165, 7, 3, 44, '#2a2430');
  note(168, 10, 10);
  if (v.wrenRoom === 'sister') { wrenDay(100, 60); r(108, 54, 16, 8, HS.box); r(110, 56, 12, 1, HS.paper); }
};

SC.mother = function (v) {
  walls('#3d3238'); var o = v.objs || {}, held = v.held || {};
  for (var i = 0; i < 10; i++) r(i * 19, 40 - (i % 3) * 6, 17, 14 + (i % 3) * 6, i % 2 ? '#6b5a62' : '#5a4a52');
  r(70, 34, 70, 14, '#a59aa8'); r(70, 30, 70, 5, '#d9d0d8'); r(72, 34, 30, 6, '#c9bcc8');
  r(146, 30, 14, 14, HS.woodD);
  if (o.clock === 'room') { r(148, 26, 10, 5, '#2a2430'); r(149, 27, 8, 3, '#d0453a'); }
  if (o.book === 'room') r(150, 31, 8, 2, '#e8c0b0');
  r(14, 12, 30, 22, '#2e2a2c'); r(17, 15, 22, 15, '#3c4044'); r(14, 34, 30, 6, '#55505c');
  if (o.tapes === 'room') for (i = 0; i < 5; i++) r(46 + i * 4, 30, 3, 10, '#1c1a20');
  r(60, 22, 5, 5, held.mother ? '#5a4a52' : '#0f0d12');
  r(168, 6, 22, 46, '#2a2430'); r(172, 12, 14, 18, '#a9b8c8');
  if (v.wrenNear) { r(176, 16, 6, 4, HS.hair); r(177, 20, 4, 6, HS.shirt); }
  note(96, 8, 12);
};

SC.kitchenDay = function (v) { SC.kitchen(v); wrenDay(40, 52); r(60, 34, 5, 4, '#eeeae0'); };
SC.laundryDay = function (v) { SC.laundry(v); wrenDay(90, 58); r(52, 22, 10, 4, '#3d3a44'); };

SC.denEvening = function (v) {
  SC.den(v); r(0, 0, W, H, 'rgba(10,10,30,0.35)');
  wren(120, 50); r(124, 34, 6, 4, '#b9b4bf'); r(125, 35, 4, 2, LH.moss);
};

SC.step = function () {
  r(0, 0, W, 40, '#2b2f4a'); for (var i = 0; i < 20; i++) px((i * 37) % W, (i * 13) % 30, '#8c90b0');
  r(0, 40, W, 32, '#2f3d2f'); r(120, 52, 30, 6, '#1d2a35');
  for (var x = 10; x < 80; x += 10) r(x, 30, 1, 20, '#55505c'); r(10, 30, 70, 1, '#55505c');
  r(150, 10, 40, 42, HS.wall); r(160, 18, 16, 30, HS.woodD); r(150, 50, 40, 4, HS.metalD);
  wren(160, 54); r(164, 40, 6, 4, '#b9b4bf'); r(165, 41, 4, 2, LH.moss);
};

SC.lighthouse = function (v) {
  var P = LH, k = (v.sat && v.sat.keeper) || {}, done = v.phase === 'keeperDone';
  r(0, 0, W, H, P.deep); stars(P, 22);
  r(0, 46, W, 26, '#0b1c22'); for (var i = 0; i < 10; i++) r((i * 37) % W, 52 + (i % 3) * 6, 12, 1, P.mid);
  r(0, 40, 120, 8, P.dark);
  r(140, 8, 12, 40, P.pale); r(140, 16, 12, 3, P.mid); r(140, 28, 12, 3, P.mid); r(138, 4, 16, 5, P.mid);
  r(142, 5, 8, 3, k.knock >= 2 && !done ? P.dark : P.lamp);
  r(152, 20, 6, 1, P.moss); r(156, 21, 2, 3, '#cfc5a8');
  r(112, 28, 28, 18, P.mid); r(110, 26, 32, 3, P.dark); r(122, 34, 7, 12, done ? P.lamp : P.ink);
  for (i = 0; i < 4; i++) r(102 + i * 4, 44 - i * 2, 6, 2, P.moss);
  if (k.lantern) r(118, 36, 2, 3, P.lamp);
  if (!k.turtle) { r(40, 40, 8, 4, '#6f8f5a'); girl(50, 46, P, false, false); r(10, 38, 14, 8, P.dark); r(26, 38, 12, 8, P.dark); }
  else r(100, 50, 6, 3, '#6f8f5a');
  girl(k.lantern ? 96 : 70, 46, P, !k.lantern, true);
};

/* ---------- Sunday ---------- */

SC.attic = function (v) {
  var o = v.objs || {}, held = v.held || {};
  r(0, 0, W, H, '#2c2630');
  g.fillStyle = '#463b45'; g.beginPath(); g.moveTo(0, 52); g.lineTo(96, 4); g.lineTo(192, 52); g.fill();
  for (var i = 0; i < 9; i++) { r(8 + i * 22, 50 - Math.abs(4 - i) * 0, 2, 20, '#5e4b55'); }
  r(0, 52, W, 20, '#5a4a40'); for (i = 0; i < W; i += 24) r(i, 52, 22, 2, '#6b5a4e');
  r(88, 14, 16, 10, '#d9c28e'); r(95, 14, 2, 10, '#463b45'); r(88, 18, 16, 2, '#463b45');
  g.fillStyle = 'rgba(217,194,142,0.18)'; g.beginPath(); g.moveTo(88, 24); g.lineTo(104, 24); g.lineTo(130, 72); g.lineTo(70, 72); g.fill();
  boxStack(18, 66, 22, 8, 3); boxStack(44, 66, 18, 8, 2); boxStack(150, 66, 24, 8, 3);
  if (!held.attic) { r(46, 46, 14, 3, HS.paper); }
  r(112, 54, 26, 12, '#8a5a3c'); r(112, 52, 26, 3, '#a06a48');
  if (o.mask === 'room') { r(120, 49, 8, 6, '#ece2c8'); r(122, 52, 4, 1, '#a8423a'); }
  r(66, 8, 1, 14, HS.metalD);
  if (o.coats === 'room') { r(62, 20, 10, 20, '#2f3a5a'); r(64, 22, 6, 14, '#3a4870'); }
  if (o.diary === 'room') r(158, 40, 7, 5, '#8a5a3c');
  r(176, 58, 10, 14, '#7a6670'); for (i = 0; i < 4; i++) r(176, 60 + i * 3, 10, 1, '#9a8790');
};

SC.vanity = function (v) {
  walls('#4a3f52');
  r(60, 6, 72, 40, '#d6cfc3'); r(64, 10, 64, 32, '#a9b8c8');
  g.fillStyle = 'rgba(233,227,218,0.35)'; g.fillRect(64, 10, 64, 32);
  for (var i = 0; i < 6; i++) r(66 + i * 10, 10, 7, 6, '#e9e3da');
  r(84, 22, 22, 18, 'rgba(120,110,140,0.35)');
  r(54, 46, 84, 5, '#e9e3da'); r(58, 51, 4, 14, '#d6cfc3'); r(130, 51, 4, 14, '#d6cfc3');
  r(90, 44, 3, 3, '#d6b04a'); r(90, 42, 3, 2, '#7a3a4a');
  r(84, 58, 24, 6, '#b8a8c0');
  wren(160, 64); boxStack(14, 66, 20, 8, 2);
};

SC.schoolyard = function (v) {
  var P = LH, k = (v.sun && v.sun.coats) || {}, done = v.phase === 'coatsDone';
  r(0, 0, W, H, P.deep); stars(P, 16);
  r(0, 44, W, 28, P.dark); r(0, 44, W, 1, P.mid);
  r(20, 14, 60, 30, P.mid); r(24, 18, 10, 8, P.lamp); r(40, 18, 10, 8, P.dark); r(56, 18, 10, 8, P.lamp); r(44, 32, 12, 12, P.ink);
  r(18, 10, 64, 4, P.moss);
  r(110, 30, 2, 18, P.pale); r(150, 30, 2, 18, P.pale); r(110, 30, 42, 2, P.pale);
  r(176, 6, 4, 14, P.pale); r(175, 4, 6, 3, P.lamp);
  r(118, 47, 5, 8, '#c8504a'); r(119, 43, 3, 3, P.pale);
  r(136, 47, 5, 8, P.moss); r(137, 43, 3, 3, P.pale);
  r(96, 41, 5, 12, P.ink); r(97, 37, 3, 3, P.pale);
  girl(k.kneel ? 128 : 84, k.kneel ? 54 : 54, P, !k.kneel, true);
  if (k.kneel) r(124, 52, 2, 3, P.lamp);
  if (k.fox) { r(150, 52, 6, 3, P.fox); r(155, 50, 3, 3, P.fox); }
  if (done) { r(117, 46, 7, 1, P.lamp); r(135, 46, 7, 1, P.lamp); }
};

SC.dream = function (v) {
  r(0, 0, W, H, '#1e1d2a');
  for (var x = 0; x < W; x += 7) r(x, 0, 1, 52, '#26243a');
  r(0, 52, W, 20, '#2c2a3e');
  g.fillStyle = '#34324a'; g.beginPath(); g.moveTo(0, 72); g.lineTo(80, 52); g.lineTo(112, 52); g.lineTo(192, 72); g.fill();
  r(8, 14, 16, 38, '#3e3a50'); r(168, 14, 16, 38, '#3e3a50');
  r(62, 12, 26, 40, '#8f8c98'); r(104, 12, 26, 40, '#8f8c98');
  r(64, 14, 22, 38, '#a3a0ab'); r(106, 14, 22, 38, '#a3a0ab');
  r(71, 20, 8, 10, '#d8d4dc'); r(113, 20, 8, 10, '#d8d4dc');
  r(74, 21, 2, 2, '#2c2a3e'); r(73, 23, 4, 4, '#2c2a3e'); r(73, 27, 1, 2, '#2c2a3e'); r(76, 27, 1, 2, '#2c2a3e');
  r(116, 21, 2, 2, '#2c2a3e'); r(115, 23, 4, 2, '#2c2a3e'); r(114, 25, 6, 2, '#2c2a3e'); r(115, 27, 1, 2, '#2c2a3e'); r(118, 27, 1, 2, '#2c2a3e');
  r(82, 34, 2, 2, '#d8d4dc'); r(108, 34, 2, 2, '#d8d4dc');
  var d = v.sun && v.sun.door;
  if (d === 'hall') wren(100, 64);
  if (d === 'skirt') r(106, 14, 22, 38, '#e9e0c8');
};

SC.dawn = function (v) {
  r(0, 0, W, 52, '#2a2838'); for (var x = 3; x < W; x += 7) r(x, 0, 1, 52, '#33304a');
  r(0, 52, W, 20, '#3e3646');
  r(10, 6, 22, 30, '#4a4a6e'); r(10, 30, 22, 6, '#7a6a8a'); r(20, 6, 2, 30, '#2a2838'); r(10, 20, 22, 2, '#2a2838');
  r(82, 6, 34, 46, HS.woodD); r(84, 8, 30, 44, HS.wood); r(108, 30, 3, 3, HS.amber);
  r(90, 18, 18, 12, HS.paper); for (var i = 0; i < 3; i++) r(92, 20 + i * 3, 13 - i * 2, 1, HS.dark);
  r(84, 50, 30, 2, '#2a2430');
  r(150, 60, 8, 3, '#8d8994'); r(160, 60, 8, 3, '#8d8994'); r(158, 61, 2, 1, '#7fd18a');
};

/* ---------- Monday ---------- */

function ladder(x, top, bottom) { r(x, top, 1, bottom - top, HS.metal); r(x + 9, top, 1, bottom - top, HS.metal); for (var y = top + 3; y < bottom; y += 5) r(x, y, 10, 1, HS.metalD); }
function garageBody(night) {
  r(0, 0, W, 50, night ? '#26222c' : '#3a3540'); r(0, 50, W, 22, '#4a4650'); r(0, 50, W, 1, '#2e2a34');
  for (var x = 0; x < W; x += 24) r(x, 50, 1, 22, '#403c46');
  r(140, 12, 24, 14, night ? '#2f3550' : '#55607e'); r(151, 12, 2, 14, '#26222c'); r(140, 18, 24, 2, '#26222c');
  if (night) r(150, 4, 6, 3, HS.amber);
  boxStack(8, 62, 18, 7, 4); boxStack(28, 62, 14, 6, 3);
  r(48, 44, 8, 18, '#6f6877'); r(49, 40, 6, 4, '#8a8392'); r(58, 48, 7, 14, '#a8423a'); r(59, 46, 5, 2, '#c0645a');
  r(168, 46, 16, 3, HS.metalD); r(170, 49, 3, 13, '#2a2430'); r(180, 49, 3, 13, '#2a2430'); r(166, 54, 20, 2, HS.metal);
  g.strokeStyle = HS.metalD; g.beginPath(); g.arc(178, 58, 4, 0, 6.3); g.stroke(); g.beginPath(); g.arc(166, 58, 4, 0, 6.3); g.stroke();
  r(96, 0, 22, 4, '#1a1620');
}
SC.garageNight = function () { garageBody(true); ladder(102, 4, 62); r(86, 60, 10, 2, HS.paper); };
SC.garage = function () { garageBody(false); ladder(102, 4, 62); };

SC.loft = function (v) {
  var U = (v.mon) || {};
  r(0, 0, W, H, '#1c1820');
  g.fillStyle = '#2c2630'; g.beginPath(); g.moveTo(0, 72); g.lineTo(96, 6); g.lineTo(192, 72); g.fill();
  for (var i = 0; i < 9; i++) { g.strokeStyle = '#3a3240'; g.beginPath(); g.moveTo(96, 6); g.lineTo(i * 24, 72); g.stroke(); }
  r(95, 6, 2, 16, '#8a8392'); r(92, 22, 8, 5, U.piece ? '#f0d48a' : HS.amber); r(80, 27, 32, 18, 'rgba(240,212,138,0.10)');
  r(60, 44, 72, 3, HS.woodD); r(60, 47, 2, 8, HS.woodD); r(130, 47, 2, 8, HS.woodD);
  if (!U.pieces || !U.pieces.dust) { r(84, 42, 9, 2, '#4a4450'); r(97, 42, 9, 2, '#4a4450'); }
  else { r(84, 42, 9, 2, '#6a6370'); r(97, 42, 9, 2, '#6a6370'); }
  if (!U.pieces || !U.pieces.shoebox) r(112, 38, 12, 6, HS.box); else { r(112, 41, 12, 3, HS.box); r(114, 38, 5, 3, HS.paper); }
  r(66, 40, 10, 4, '#3e3a44');
  r(168, 54, 14, 10, U.pieces && U.pieces.window ? '#4f5876' : '#2f3550'); r(174, 54, 1, 10, '#1c1820');
  if (U.wrenUp) wren(30, 66);
};

SC.garden = function (v) {
  var P = LH, k = (v.mon && v.mon.garden) || {}, done = v.phase === 'gardenDone';
  r(0, 0, W, H, P.deep); stars(P, 12);
  r(176, 6, 4, 16, P.pale); r(175, 4, 6, 3, P.lamp); r(170, 20, 16, 1, P.moss);
  if (v.mon && v.mon.garden && done) r(181, 18, 2, 2, P.pale);
  r(0, 54, W, 18, P.dark);
  r(0, 22, W, 32, P.mid); for (var y = 24; y < 54; y += 4) for (var x = (y % 8 ? 0 : 6); x < W; x += 12) r(x, y, 10, 1, P.dark);
  for (var i = 0; i < 12; i++) { r(10 + i * 15, 17, 6, 6, P.moss); px(12 + i * 15, 18, '#c8504a'); }
  r(80, 26, 30, 28, P.ink); for (var b = 82; b < 110; b += 4) r(b, 26, 1, 28, P.moss); r(80, 26, 30, 1, P.moss);
  r(88, 36, 14, 5, P.pale);
  if (!done) { r(96, 44, 5, 6, '#d6b04a'); r(95, 42, 7, 2, '#d6b04a'); r(94, 50, 3, 3, '#3f6b5b'); } else r(94, 56, 4, 2, P.lamp);
  r(140, 46, 6, 8, P.ink);
  var gx = k.sit ? 64 : 70; girl(gx, k.sit ? 60 : 62, P, !k.sit, true); if (k.sit) r(gx + 6, 56, 2, 3, P.lamp);
  girl(40, 62, P, false, false);
  if (k.fox) { r(116, 58, 6, 3, P.fox); r(121, 56, 3, 3, P.fox); }
};

SC.yard = function (v) {
  r(0, 0, W, 40, '#1b1e2c'); for (var i = 0; i < 12; i++) px((i * 53) % W, (i * 11) % 30, '#4a4f6a');
  r(0, 40, W, 32, '#24302a'); r(0, 40, W, 1, '#33423a');
  r(0, 14, 34, 34, '#2a2430'); r(4, 18, 26, 28, '#3e4262'); r(16, 18, 2, 28, '#2a2430');
  r(44, 46, 40, 14, '#1c1f2a'); for (var f = 44; f < 86; f += 6) r(f, 40, 1, 20, '#5a5048');
  r(96, 56, 50, 9, '#0f1620'); r(100, 57, 20, 1, '#2a3a40'); r(132, 59, 8, 3, '#5a6a5a');
  r(160, 30, 26, 22, '#3a3026'); r(158, 28, 30, 3, '#2a2420'); r(170, 38, 7, 14, '#2a2420');
  var held = v.held && v.held.yard;
  if (held) { r(124, 50, 2, 8, '#8d8994'); r(120, 46, 10, 4, '#8d8994'); r(118, 44, 3, 2, '#8d8994'); r(30, 50, 3, 4, HS.amber); r(20, 44, 24, 14, 'rgba(224,169,90,0.12)'); }
  else { r(124, 49, 2, 9, '#2c3440'); r(121, 45, 8, 4, '#2c3440'); }
};

SC.balcony = function (v) {
  var d = v.sun && v.sun.door, b = v.mon && v.mon.balcony;
  r(0, 0, W, 44, '#c9b49a'); r(0, 30, W, 14, '#e9c99a'); r(0, 0, W, 10, '#9a90a8');
  for (var x = 10; x < W; x += 30) r(x, 36, 18, 8, '#7a6a72');
  r(0, 44, W, 28, HS.wall); r(0, 60, W, 12, HS.floorD);
  r(0, 46, W, 2, HS.metal); for (var p = 4; p < W; p += 8) r(p, 46, 1, 14, HS.metal);
  r(6, 14, 22, 46, HS.woodD); r(8, 16, 18, 44, b === 'brother' ? HS.wood : '#5a4852');
  r(164, 14, 22, 46, HS.woodD); r(166, 16, 18, 44, b === 'sister' ? HS.wood : '#5a4852');
  if (d === 'trousers' || d === 'hall') r(26, 16, 2, 44, HS.dawn);
  if (d === 'skirt' || d === 'hall') r(164, 16, 2, 44, HS.dawn);
  if (d === 'hall' && !b) wren(120, 66);
};

SC.shed = function (v) {
  var U = (v.mon && v.mon.shed) || {}, lit = U.light;
  r(0, 0, W, H, lit ? '#3a2c22' : '#221c1a');
  for (var x = 0; x < W; x += 9) r(x, 0, 1, 56, lit ? '#4a3a2c' : '#2c2420');
  r(0, 56, W, 16, lit ? '#4a3c30' : '#2a2220');
  var cols = ['#e4d3ab', '#d8c49a', '#ece2c8'];
  for (var i = 0; i < 9; i++) { var dx = 20 + i * 17, dy = 8 + (i % 3) * 14; r(dx, dy, 12, 11, cols[i % 3]); girl(dx + 3, dy + 11, { pale: '#7a5a4a', mid: '#a8423a', ink: '#3a2a2a', lamp: '#e0a95a', dark: '#6a5a4a' }, true, true); }
  r(0, 10, 14, 46, '#4a3a2c'); r(2, 26, 8, 4, U.tape ? HS.paper : '#a07a4a');
  r(90, 58, 14, 8, '#6a6a7a'); r(96, 52, 5, 6, lit ? '#f2b04a' : '#8a8392');
  if (lit) r(70, 30, 54, 30, 'rgba(242,176,74,0.10)');
  if (v.phase === 'board' || v.phase === 'name2' || v.phase === 'final') { r(108, 52, 12, 9, '#8d8994'); r(110, 54, 8, 5, LH.dark); }
  if (U.wren) wren(150, 66); else if (v.phase === 'shed') wren(4, 66);
};

SC.endfound = function () {
  var P = LH; r(0, 0, W, H, P.deep); stars(P, 20);
  r(150, 14, 9, 36, P.pale); r(150, 22, 9, 2, P.mid); r(149, 10, 11, 4, P.mid); r(152, 11, 5, 2, P.lamp); r(120, 30, 70, 1, P.moss);
  r(130, 26, 3, 4, P.moss); r(128, 22, 3, 3, P.pale); r(132, 21, 3, 3, P.pale);
  r(0, 50, W, 22, P.dark); girl(84, 58, P, true, true); r(88, 44, 14, 12, 'rgba(242,176,74,0.25)');
  r(98, 44, 2, 1, P.pale); r(97, 43, 1, 1, P.pale); r(100, 43, 1, 1, P.pale);
};
SC.endalmost = function () {
  r(0, 0, W, H, '#2a2c3a'); for (var x = 0; x < W; x += 16) r(x, 50, 10, 1, '#3a3c4a');
  r(20, 20, W - 40, 30, '#3a3a4c'); for (var i = 0; i < 6; i++) r(26 + i * 26, 24, 20, 14, '#6a7090');
  r(84, 52, 26, 14, '#5a4a3a'); r(96, 56, 3, 2, '#7fd18a');
};
SC.endwren = function () {
  r(0, 0, W, 46, '#e9d4b0'); r(0, 30, W, 16, '#f2e2c4');
  r(0, 46, W, 26, '#7a7470'); r(0, 46, W, 1, '#5a5450');
  for (var x = 0; x < 60; x += 14) r(x, 26, 12, 20, '#a89a88');
  r(140, 26, 52, 20, '#a89a88');
  r(10, 20, 40, 26, HS.woodD); r(18, 24, 24, 22, '#2a2430');
  wren(150, 66);
};
SC.endunsolved = function () {
  r(0, 0, W, H, '#14121a'); r(0, 50, W, 22, '#1c1a22');
  r(60, 30, 80, 3, '#3a3440'); r(66, 18, 6, 12, '#2c2834'); r(74, 20, 6, 10, '#34303c'); r(120, 18, 6, 12, '#2c2834');
  r(90, 20, 20, 10, '#8d8994'); r(92, 22, 16, 6, LH.dark); r(94, 24, 6, 1, LH.pale); r(96, 26, 1, 1, LH.lamp);
  r(80, 10, 40, 30, 'rgba(63,107,91,0.10)');
};

function draw(canvas, v) {
  g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, W, H);
  (SC[v.scene] || SC.black)(v);
  if (v.scene === 'storage' && v.day === 'sunday') { r(84, 0, 26, 6, '#1a1620'); for (var i = 0; i < 7; i++) r(88, 2 + i * 7, 18, 1, HS.metal); r(88, 0, 1, 48, HS.metal); r(105, 0, 1, 48, HS.metal); }
  if (v.phase === 'house' && v.day !== 'friday' && v.wrenRoom === v.loc && ['sister', 'computer', 'brother', 'storage', 'mother', 'attic'].indexOf(v.scene) < 0) wren(170, 62);
}

window.P2Art = { draw: draw, W: W, H: H };
})();

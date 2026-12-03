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

function draw(canvas, v) {
  g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, W, H);
  (SC[v.scene] || SC.black)(v);
}

window.P2Art = { draw: draw, W: W, H: H };
})();

/* Player Two: the 3D prototype (dist/3d.html). The ground floor as a lamplit dollhouse, front walls cut away.
   Same engine and page as the 2D build: ui.js calls P2Art.draw(canvas, view), and this file answers it.
   The house rooms are drawn in 3D; everything else (the handheld, the stairs, upstairs) keeps the 2D pixel art.
   Look: Common Dream's Lamplight (amber lamps against deep teal night). Pressure dims and cools a room's lamp. */
(function () {
'use strict';
var Art2D = window.P2Art, T = window.THREE;
if (!T) return; // no WebGL library: the 2D art stays

var ROOMS = { // centre x, z; size 7 x 7
  laundry: [-7, -3.5], kitchen: [0, -3.5], dining: [7, -3.5], den: [0, 3.5], front: [7, 3.5]
};
var DOORS = { // the gap a walk passes through, keyed by both rooms in order
  'laundry|kitchen': [-3.5, -3.5], 'kitchen|dining': [3.5, -3.5], 'kitchen|den': [0, 0], 'dining|front': [7, 0], 'den|front': [3.5, 3.5]
};
var C = {
  night: 0x0f2328, teal: 0x1f3f40, tealLit: 0x3f6b5b, lamp: 0xf2b04a, amber: 0xffc287, cold: 0xb9c7d6,
  wall: 0xa8977e, wallDark: 0x5e5560, floor: 0x7a5a44, tile: 0x9a9384, rug: 0x7d3f3a, wood: 0x6b4a36, woodDark: 0x4a3226,
  paper: 0xece2c8, cloth: 0x8f6f8c, white: 0xe6e1d6, metal: 0x9b98a3, card: 0xb58c5e, coat: 0x5d5470, skin: 0xd9a888, hair: 0x3a2a26
};

var renderer, scene, camera, canvas3, holder, built = false, ray = new T.Raycaster(), mouse = new T.Vector2();
var lights = {}, lockDoors = {}, roomFloors = {}, picks = [], walls = [], windows = [], tvScreen;
var her, herPath = [], herRoom = null, camGoal = new T.Vector3(7, 0, 3.5), camAt = new T.Vector3(7, 0, 3.5);
var view = null, hover = null, tip, clock = new T.Clock(), active = false;

/* ---------- materials: toon shading with a three-step ramp reads as painted ---------- */
var ramp = (function () {
  var d = new Uint8Array([38, 38, 38, 255, 120, 120, 120, 255, 255, 255, 255, 255]);
  var t = new T.DataTexture(d, 3, 1, T.RGBAFormat); t.minFilter = t.magFilter = T.NearestFilter; t.needsUpdate = true; return t;
})();
function paint(color, extra) {
  var m = new T.MeshToonMaterial(Object.assign({ color: color, gradientMap: ramp }, extra || {}));
  return m;
}
function streaks(base, line, w, h, n, vertical) { // painted planks or wallpaper
  var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  var s = 7; function r() { s = s * 16807 % 2147483647; return s / 2147483647; }
  for (var i = 0; i < n; i++) {
    g.fillStyle = line; g.globalAlpha = 0.18 + r() * 0.2;
    if (vertical) g.fillRect(i * w / n, 0, 2, h); else g.fillRect(0, i * h / n + r() * 2, w, 2 + r() * 2);
  }
  for (i = 0; i < 260; i++) { g.globalAlpha = 0.05 + r() * 0.07; g.fillStyle = r() < 0.5 ? '#000' : '#fff'; g.fillRect(r() * w, r() * h, 3 + r() * 9, 2 + r() * 5); }
  var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; return t;
}
function noteTexture(text) {
  var c = document.createElement('canvas'); c.width = 512; c.height = 160; var g = c.getContext('2d');
  g.fillStyle = '#ece2c8'; g.fillRect(0, 0, 512, 160);
  g.fillStyle = '#2a2430'; g.textAlign = 'center'; g.textBaseline = 'middle';
  var size = 44; g.font = '600 ' + size + 'px system-ui, sans-serif';
  while (g.measureText(text).width > 470 && size > 18) { size -= 2; g.font = '600 ' + size + 'px system-ui, sans-serif'; }
  g.fillText(text, 256, 80);
  var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
}

function box(w, h, d, color, x, y, z, parent, extra) {
  var m = new T.Mesh(new T.BoxGeometry(w, h, d), typeof color === 'object' ? color : paint(color, extra));
  m.position.set(x, y + h / 2, z); m.castShadow = true; m.receiveShadow = true; (parent || scene).add(m); return m;
}
function cyl(r, h, color, x, y, z, parent, seg) {
  var m = new T.Mesh(new T.CylinderGeometry(r, r, h, seg || 18), paint(color)); m.position.set(x, y + h / 2, z);
  m.castShadow = true; m.receiveShadow = true; (parent || scene).add(m); return m;
}
/* A thing she can act on. cid is a choice id; room limits it to when she is in that room. */
function pick(mesh, cid, room) { mesh.userData.cid = cid; mesh.userData.room = room; picks.push(mesh); return mesh; }

/* ---------- walls: segments with door gaps ---------- */
function wall(x1, z1, x2, z2, opts) {
  opts = opts || {};
  var len = Math.hypot(x2 - x1, z2 - z1), h = opts.low ? 0.45 : 3.1, gaps = opts.gaps || [];
  var dx = (x2 - x1) / len, dz = (z2 - z1) / len, pts = [0];
  gaps.forEach(function (g) { pts.push(g - 0.85, g + 0.85); }); pts.push(len);
  var mat = paint(opts.ext ? C.wallDark : C.wall, { map: opts.paper ? streaks('#a8977e', '#6e5444', 256, 256, 14, true) : null, transparent: true });
  for (var i = 0; i < pts.length; i += 2) {
    var a = pts[i], b = pts[i + 1]; if (b - a < 0.05) continue;
    var mid = (a + b) / 2, seg = new T.Mesh(new T.BoxGeometry(b - a, h, 0.18), mat);
    seg.position.set(x1 + dx * mid, h / 2, z1 + dz * mid); seg.rotation.y = -Math.atan2(dz, dx);
    seg.castShadow = seg.receiveShadow = true; scene.add(seg);
    seg.userData.south = opts.south; seg.userData.z = z1 + dz * mid; walls.push(seg);
    if (!opts.low) { // door lintel over each gap
      gaps.forEach(function (gp) { if (Math.abs(gp - b - 0.85) < 0.01) { var l = new T.Mesh(new T.BoxGeometry(1.7, 0.5, 0.18), mat); l.position.set(x1 + dx * gp, 2.85, z1 + dz * gp); l.rotation.y = seg.rotation.y; scene.add(l); walls.push(l); l.userData.z = seg.userData.z; l.userData.south = opts.south; } });
    }
  }
}
function windowPane(x, y, z, rotY, w, h) {
  var frame = new T.Mesh(new T.BoxGeometry(w + 0.2, h + 0.2, 0.22), paint(C.white)); frame.position.set(x, y, z); frame.rotation.y = rotY; scene.add(frame);
  var glass = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: 0x29405a }));
  glass.position.set(x, y, z); glass.rotation.y = rotY; glass.translateZ(0.12); scene.add(glass); windows.push(glass); return glass;
}

function build(target) {
  renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  canvas3 = renderer.domElement; canvas3.className = 'world'; canvas3.setAttribute('aria-hidden', 'true');
  holder = document.createElement('div'); holder.className = 'worldwrap'; holder.appendChild(canvas3);
  tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; holder.appendChild(tip);
  target.parentNode.insertBefore(holder, target);

  scene = new T.Scene(); scene.background = new T.Color(C.night); scene.fog = new T.Fog(C.night, 26, 48);
  camera = new T.PerspectiveCamera(34, 16 / 9, 0.1, 120);
  scene.add(new T.HemisphereLight(0x385955, 0x0c1114, 0.32));
  var moon = new T.DirectionalLight(0x6f97ad, 0.22); moon.position.set(-14, 22, -10); scene.add(moon);

  // ground outside and floors
  var ground = new T.Mesh(new T.PlaneGeometry(80, 80), paint(0x0f1f24)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true; scene.add(ground);
  var wood = streaks('#6b4a36', '#2e1d14', 256, 256, 12), tile = streaks('#8f897c', '#5e584e', 256, 256, 8, true);
  wood.repeat.set(2, 2); tile.repeat.set(3, 3);
  Object.keys(ROOMS).forEach(function (k) {
    var c = ROOMS[k], f = new T.Mesh(new T.PlaneGeometry(7, 7), paint(0xffffff, { map: (k === 'kitchen' || k === 'laundry') ? tile : wood }));
    f.rotation.x = -Math.PI / 2; f.position.set(c[0], 0, c[1]); f.receiveShadow = true; f.userData.floor = k; scene.add(f); roomFloors[k] = f;
    var L = new T.PointLight(C.amber, 2.2, 10, 1.4); L.position.set(c[0], 2.55, c[1]); L.castShadow = true; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.004;
    scene.add(L); lights[k] = L;
    var shade = new T.Mesh(new T.SphereGeometry(0.13, 12, 8), new T.MeshBasicMaterial({ color: 0xffe1a6 }));
    shade.position.set(c[0], 2.7, c[1]);
    var cord = new T.Mesh(new T.CylinderGeometry(0.01, 0.01, 0.4, 4), new T.MeshBasicMaterial({ color: 0x1a1620 })); cord.position.set(c[0], 2.98, c[1]); scene.add(cord); scene.add(shade); L.userData.shade = shade;
  });

  // walls (north is the back of the house; south walls are cut low so the camera sees in)
  wall(-10.5, -7, 10.5, -7, { ext: true });
  wall(-10.5, -7, -10.5, 0, { ext: true, gaps: [5] });            // laundry back door at z = -2
  wall(-10.5, 0, -3.5, 0, { ext: true, low: true, south: true });
  wall(-3.5, -7, -3.5, 0, { paper: true, gaps: [3.5] });          // laundry | kitchen
  wall(-3.5, 0, -3.5, 7, { ext: true, gaps: [3.5] });             // den glass door
  wall(3.5, -7, 3.5, 0, { paper: true, gaps: [3.5] });            // kitchen | dining
  wall(-3.5, 0, 3.5, 0, { paper: true, gaps: [3.5], south: true }); // kitchen | den
  wall(3.5, 0, 10.5, 0, { paper: true, gaps: [3.5], south: true }); // dining | front
  wall(3.5, 0, 3.5, 7, { paper: true, gaps: [3.5] });             // den | front
  wall(10.5, -7, 10.5, 7, { ext: true });
  wall(-3.5, 7, 10.5, 7, { ext: true, low: true, south: true });
  windowPane(-7, 1.7, -6.9, 0, 1.6, 1.1); windowPane(1.5, 1.8, -6.9, 0, 1.8, 1.0); windowPane(7, 1.7, -6.9, 0, 2.2, 1.2);

  // laundry
  var L = ROOMS.laundry;
  box(1.2, 1.15, 1.1, C.white, -9.6, 0, -6.2); box(1.2, 1.15, 1.1, C.white, -8.3, 0, -6.2);
  cyl(0.32, 0.05, 0x40404a, -9.6, 0.6, -5.64).rotation.x = Math.PI / 2; cyl(0.32, 0.05, 0x40404a, -8.3, 0.6, -5.64).rotation.x = Math.PI / 2;
  pick(cyl(0.48, 2.4, C.metal, -4.4, 0, -6.2), 'easy', 'laundry'); // the boiler: stand in the warm air
  pick(box(0.18, 0.22, 0.05, C.lamp, -4.4, 2.25, -5.68, null, { emissive: 0x3a2400 }), 'hard', 'laundry'); // keys over it
  box(0.12, 2.3, 1.2, C.woodDark, -10.42, 0, -2);
  pick(cyl(0.05, 0.9, 0xb0302c, -10.3, 0.5, -1.6), 'pick:leash', 'laundry');
  var line = new T.Mesh(new T.CylinderGeometry(0.01, 0.01, 6, 4), paint(C.white)); line.rotation.z = Math.PI / 2; line.position.set(-7, 2.3, -3.6); scene.add(line);
  pick(box(0.4, 0.45, 0.3, C.cloth, -6.2, 1.8, -3.6), 'pick:pins', 'laundry');
  box(1.6, 0.04, 0.9, C.rug, L[0], 0, L[1] + 1.5);

  // kitchen
  box(5.5, 0.95, 1, C.wood, -0.4, 0, -6.45); box(5.5, 0.08, 1.05, C.tile, -0.4, 0.95, -6.45);
  box(1.1, 0.06, 0.7, 0x5a5e66, 0.6, 0.97, -6.45);
  box(1.1, 2.2, 1, C.white, 2.8, 0, -6.4);
  pick(cyl(0.11, 0.24, 0x6a7f8a, -0.8, 1.03, -6.3, null, 12), 'easy', 'kitchen'); // the kettle: tea for one
  pick(cyl(0.09, 0.14, C.white, 0.6, 1.03, -6.3, null, 12), 'hard', 'kitchen');   // the cup by the sink
  var str = cyl(0.2, 0.08, C.metal, -2.2, 1.9, -6.75); str.rotation.x = Math.PI / 2; pick(str, 'pick:strainer', 'kitchen');
  pick(box(0.4, 0.1, 0.3, 0xd2603a, -2.6, 1.0, -6.3), 'pick:menus', 'kitchen');
  box(1.4, 0.75, 1, C.wood, -1.2, 0, -2.6); box(0.5, 0.45, 0.5, C.woodDark, -1.2, 0, -1.6);

  // dining
  box(3, 0.08, 1.7, C.wood, 7, 0.75, -3.6); [[5.8, -4.2], [8.2, -4.2], [5.8, -3], [8.2, -3]].forEach(function (p) { box(0.1, 0.75, 0.1, C.woodDark, p[0], 0, p[1]); });
  [[6.2, -4.9], [7.8, -4.9], [6.2, -2.3], [7.8, -2.3]].forEach(function (p) { box(0.55, 0.45, 0.55, C.woodDark, p[0], 0, p[1]); box(0.55, 0.6, 0.08, C.woodDark, p[0], 0.45, p[1] + (p[1] < -3.6 ? -0.25 : 0.25)); });
  pick(box(1.1, 0.7, 0.8, C.card, 9.5, 0, -6.1), 'easy', 'dining'); pick(box(1, 0.6, 0.75, C.card, 9.5, 0.7, -6.1), 'hard', 'dining'); box(0.9, 0.5, 0.7, 0xa47c50, 9.45, 1.3, -6.05);
  pick(box(0.5, 0.05, 0.36, 0x3d5a7a, 6.4, 0.83, -3.4), 'pick:folder', 'dining');
  pick(box(0.45, 0.12, 0.34, 0x5b2d2b, 7.6, 0.83, -3.8), 'pick:ledger', 'dining');

  // den: the TV against the kitchen wall, the couch facing it, the dark glass door
  box(1.6, 0.6, 0.6, C.woodDark, 0, 0, 0.55);
  var tv = box(1.3, 0.9, 0.55, 0x2b2b30, 0, 0.6, 0.6); pick(tv, 'easy', 'den');
  tvScreen = new T.Mesh(new T.PlaneGeometry(1.05, 0.7), new T.MeshBasicMaterial({ color: 0x8ac6d8 })); tvScreen.position.set(0, 1.05, 0.89); scene.add(tvScreen);
  box(3, 0.45, 1, C.coat, 0, 0, 4.9); box(3, 0.7, 0.3, C.coat, 0, 0.45, 5.3); box(0.3, 0.65, 1, C.coat, -1.5, 0, 4.9); box(0.3, 0.65, 1, C.coat, 1.5, 0, 4.9);
  pick(box(1, 0.12, 0.8, 0xc58f5b, -0.6, 0.45, 4.8), 'pick:blanket', 'den');
  box(0.6, 0.6, 0.6, C.wood, 2.3, 0, 4.9); pick(box(0.35, 0.04, 0.45, 0xe8d26a, 2.3, 0.6, 4.9), 'pick:guide', 'den');
  pick(box(0.7, 0.05, 0.6, C.rug, 0, 0, 3.1), 'hard', 'den'); // the quiet: sit on the rug
  var glass = new T.Mesh(new T.PlaneGeometry(1.6, 2.4), new T.MeshBasicMaterial({ color: 0x0a1719 })); glass.position.set(-3.4, 1.2, 3.5); glass.rotation.y = Math.PI / 2; scene.add(glass);

  // front room: planks over the east window, the stairs, the storm candles
  windowPane(10.38, 1.7, 3.5, -Math.PI / 2, 2, 1.3);
  [1.2, 1.55, 1.9, 2.25].forEach(function (y, i) { var p = box(0.08, 0.22, 2.4, C.wood, 10.26, y, 3.5); p.rotation.x = (i % 2 ? 0.04 : -0.05); if (i === 1) pick(p, 'hard', 'front'); });
  pick(box(0.4, 0.25, 0.08, C.woodDark, 10.2, 0.8, 2.2), 'easy', 'front');
  for (var s = 0; s < 8; s++) box(1.3, 0.3, 0.5, C.wood, 6.1, s * 0.3, 6.6 - s * 0.5);
  pick(cyl(0.025, 2.6, 0xe6e1d6, 5.35, 0, 5.2, null, 6), 'pick:floss', 'front');
  box(0.8, 0.7, 0.6, C.wood, 9.3, 0, 6.2); pick(cyl(0.07, 0.35, 0xefe6cf, 9.2, 0.7, 6.2, null, 10), 'pick:candles', 'front'); cyl(0.07, 0.28, 0xefe6cf, 9.4, 0.7, 6.1, null, 10);
  box(1.6, 0.04, 1.1, C.rug, 8, 0, 3);

  // locked doors: a slab in the room's every doorway, with its note
  Object.keys(ROOMS).forEach(function (k) {
    var g = new T.Group(); g.visible = false; scene.add(g); lockDoors[k] = g;
    Object.keys(DOORS).forEach(function (key) {
      if (key.split('|').indexOf(k) < 0) return; var d = DOORS[key], vert = Math.abs(d[0] % 7) === 3.5 && key !== 'kitchen|den' && key !== 'dining|front';
      var slab = box(vert ? 0.1 : 1.6, 2.5, vert ? 1.6 : 0.1, C.woodDark, d[0], 0, d[1], g);
      var note = new T.Mesh(new T.PlaneGeometry(1.1, 0.34), new T.MeshBasicMaterial({ map: noteTexture(' '), side: T.DoubleSide }));
      note.position.set(d[0], 1.6, d[1]); if (vert) note.rotation.y = Math.PI / 2; note.translateZ(0.07); g.add(note); g.userData.notes = (g.userData.notes || []).concat(note);
    });
  });

  // her: a coat, a scarf, dark hair
  her = new T.Group(); scene.add(her);
  var body = new T.Mesh(new T.CapsuleGeometry(0.27, 0.75, 6, 12), paint(C.coat)); body.position.y = 0.66; body.castShadow = true; her.add(body);
  var scarf = new T.Mesh(new T.TorusGeometry(0.2, 0.07, 8, 16), paint(0xb7744a)); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.16; her.add(scarf);
  var head = new T.Mesh(new T.SphereGeometry(0.21, 16, 12), paint(C.skin)); head.position.y = 1.42; head.castShadow = true; her.add(head);
  var hair = new T.Mesh(new T.SphereGeometry(0.23, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), paint(C.hair)); hair.position.y = 1.45; hair.rotation.x = -0.25; her.add(hair);
  her.userData.body = body;

  canvas3.addEventListener('pointermove', onMove);
  canvas3.addEventListener('pointerleave', function () { setHover(null); });
  canvas3.addEventListener('click', onClick);
  window.addEventListener('resize', size);
  built = true; size(); loop();
}

function size() {
  if (!built) return;
  var w = holder.clientWidth || 700, h = Math.round(Math.min(w * 9 / 16, window.innerHeight * 0.62));
  renderer.setSize(w, h, false); canvas3.style.width = w + 'px'; canvas3.style.height = h + 'px';
  camera.aspect = w / h; camera.fov = w < 520 ? 44 : 34; camera.updateProjectionMatrix();
}

/* ---------- state from the engine's view ---------- */
function live() { try { return window.P2UI ? window.P2UI.choices().filter(function (c) { return !c.disabled; }) : []; } catch (e) { return []; } }
function choiceFor(m) {
  if (!view || !m) return null;
  var ch = live(), d = m.userData;
  if (d.floor && d.floor !== view.loc) return ch.filter(function (c) { return c.id === 'walk:' + d.floor; })[0] || null;
  if (d.room && d.room !== view.loc) return null;
  return ch.filter(function (c) { return c.id === d.cid; })[0] || null;
}

function sync(v) {
  view = v;
  var day = v.day === 'friday', hrsMax = v.hoursMax || 6, hrs = v.hours === null ? 0 : v.hours, dusk = Math.max(0, Math.min(1, 1 - hrs / hrsMax));
  // the windows go from a late blue to night
  var win = new T.Color(0x41608a).lerp(new T.Color(0x0b161c), day ? dusk : 0.8);
  windows.forEach(function (w) { w.material.color.copy(win); });
  var locked = v.locks || [];
  Object.keys(ROOMS).forEach(function (k) {
    var p = (v.debug && v.debug.p && v.debug.p[k]) || 0, isLocked = locked.indexOf(k) >= 0, L = lights[k];
    L.userData.p = p; L.userData.locked = isLocked;
    L.userData.base = isLocked ? 0 : 2.6 * (1 - Math.min(p, 10) / 12);
    L.color.set(C.amber).lerp(new T.Color(C.cold), Math.min(p, 10) / 12);
    L.userData.shade.material.color.set(isLocked ? 0x1a1620 : 0xffe1a6).lerp(new T.Color(C.cold), isLocked ? 0 : Math.min(p, 10) / 14);
    lockDoors[k].visible = isLocked;
    var text = v.lock === k ? 'LEAVE THIS ONE FOR ME' : ' '; // later notes are in her hand; the page shows their words
    if (isLocked && lockDoors[k].userData.text !== text) {
      lockDoors[k].userData.text = text;
      lockDoors[k].userData.notes.forEach(function (n) { n.material.map = noteTexture(text); n.material.needsUpdate = true; });
    }
  });
  tvScreen.material.color.set(v.easy && v.easy.den ? 0x8ac6d8 : (v.held && v.held.den ? 0x101418 : 0x5f8e9c));
  // where she is: walk the path through the shared door
  if (v.loc && v.loc !== herRoom) {
    var to = ROOMS[v.loc], spot = new T.Vector3(to[0] + 0.6, 0, to[1] + 1.2);
    if (herRoom && ROOMS[herRoom]) {
      var key = [herRoom, v.loc].sort(function (a, b) { return Object.keys(ROOMS).indexOf(a) - Object.keys(ROOMS).indexOf(b); }).join('|');
      var dr = DOORS[key] || DOORS[v.loc + '|' + herRoom];
      herPath = (dr ? [new T.Vector3(dr[0], 0, dr[1])] : []).concat([spot]);
    } else { her.position.copy(spot); herPath = []; }
    herRoom = v.loc; camGoal.set(to[0], 0, to[1]);
  }
}

function setHover(m) {
  if (hover && hover !== m) { hover.material.emissive && hover.material.emissive.setHex(hover.userData.em || 0); }
  hover = m;
  var c = choiceFor(m);
  if (m && c) {
    if (m.userData.em === undefined) m.userData.em = m.material.emissive ? m.material.emissive.getHex() : 0;
    if (m.material.emissive) m.material.emissive.setHex(m.userData.floor ? 0x1a1206 : 0x5a3a08);
    tip.textContent = c.label + (c.cost ? ' · ' + (c.cost === 1 ? '1 hour' : c.cost + ' hours') : ''); tip.hidden = false; canvas3.style.cursor = 'pointer';
  } else { tip.hidden = true; canvas3.style.cursor = 'default'; }
}
function hit(e) {
  var r = canvas3.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width * 2 - 1; mouse.y = -(e.clientY - r.top) / r.height * 2 + 1;
  ray.setFromCamera(mouse, camera);
  var targets = picks.concat(Object.keys(roomFloors).map(function (k) { return roomFloors[k]; }));
  var hits = ray.intersectObjects(targets, false);
  for (var i = 0; i < hits.length; i++) if (choiceFor(hits[i].object)) return { m: hits[i].object, x: e.clientX - r.left, y: e.clientY - r.top };
  return null;
}
function onMove(e) { var h = hit(e); setHover(h ? h.m : null); if (h) { tip.style.left = Math.min(h.x + 14, canvas3.clientWidth - 200) + 'px'; tip.style.top = (h.y + 14) + 'px'; } }
function onClick(e) { var h = hit(e), c = h && choiceFor(h.m); if (c && window.P2UI) { setHover(null); window.P2UI.run(c.id); } }

function loop() {
  requestAnimationFrame(loop);
  if (!active) return;
  var dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  if (herPath.length) {
    var goal = herPath[0], d = goal.clone().sub(her.position); d.y = 0;
    var step = 3.2 * dt;
    if (d.length() <= step) { her.position.copy(goal); herPath.shift(); }
    else { her.position.add(d.normalize().multiplyScalar(step)); her.rotation.y = Math.atan2(d.x, d.z); }
    her.userData.body.position.y = 0.66 + Math.abs(Math.sin(t * 11)) * 0.05;
  } else her.userData.body.position.y = 0.66 + Math.sin(t * 1.6) * 0.008;
  Object.keys(lights).forEach(function (k) { // a loud room's lamp gutters
    var L = lights[k], p = L.userData.p || 0, b = L.userData.base || 0;
    L.intensity = p >= 7 && !L.userData.locked ? b * (0.75 + 0.25 * Math.abs(Math.sin(t * 7.3 + k.length) * Math.sin(t * 3.1))) : b;
  });
  camAt.lerp(camGoal, 1 - Math.pow(0.02, dt));
  camera.position.set(camAt.x + 3.2, 12.5, camAt.z + 11.5); camera.lookAt(camAt.x, 0.6, camAt.z - 0.3);
  // walls between the camera and her room fade
  walls.forEach(function (w) { var fade = w.userData.south && w.userData.z > camAt.z + 1; w.material.opacity = fade ? 0.18 : 1; w.material.depthWrite = !fade; });
  renderer.render(scene, camera);
}

var HOUSE = { house: 1, dusk: 1 };
window.P2Art = {
  draw: function (canvas, v) {
    var three = HOUSE[v.phase] && ROOMS[v.loc];
    if (three && !built) { try { build(canvas); } catch (e) { built = false; } }
    if (!built) { Art2D.draw(canvas, v); return; }
    active = !!three; holder.hidden = !three; canvas.hidden = !!three;
    var hint = document.getElementById('hint3d'); if (hint) hint.hidden = !three;
    if (three) { sync(v); size(); } else { setHover(null); Art2D.draw(canvas, v); }
  }
};
})();

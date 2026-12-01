/* The Back of the House: page code. */
(function () {
'use strict';
var G = new window.HouseGame();
var $ = function (id) { return document.getElementById(id); };
var NS = 'http://www.w3.org/2000/svg';
var KEY = 'back-of-the-house-v0.3';
var showWork = false;
var hist = [];

/* plan geometry: x, y, w, h */
var BOX = {
  mother:    [10, 10, 215, 100],
  library:   [225, 10, 105, 100],
  dining:    [10, 110, 320, 100],
  kitchen:   [10, 210, 107, 100],
  corridor:  [117, 210, 106, 100],
  alma:      [223, 210, 107, 100],
  front:     [10, 310, 107, 100],
  vestibule: [117, 310, 106, 100],
  bruno:     [223, 310, 107, 100]
};
var LABEL = {
  mother: ["MOTHER'S ROOM"], library: ['LIBRARY'], dining: ['DINING ROOM'], kitchen: ['KITCHEN'],
  corridor: ['CORRIDOR'], alma: ["ALMA'S", 'ROOM'], front: ['FRONT', 'ROOM'], vestibule: ['VESTIBULE'], bruno: ["BRUNO'S", 'ROOM']
};
var DOORS = [
  [95, 110, 125, 110], [262, 110, 292, 110],
  [117, 245, 117, 275], [223, 245, 223, 275],
  [155, 310, 185, 310], [48, 310, 78, 310],
  [117, 345, 117, 375], [223, 345, 223, 375]
];

function el(name, attrs, text) {
  var e = document.createElementNS(NS, name);
  for (var k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}

function drawPlan(v) {
  var svg = $('plan');
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  var defs = el('defs', {});
  var pat = el('pattern', { id: 'scrape', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(38)' });
  pat.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 7, class: 'scrapeline' }));
  defs.appendChild(pat);
  var blur = el('filter', { id: 'smudge', x: '-30%', y: '-30%', width: '160%', height: '160%' });
  blur.appendChild(el('feGaussianBlur', { stdDeviation: 7 }));
  defs.appendChild(blur);
  svg.appendChild(defs);

  var moves = {};
  G.moves().forEach(function (m) { moves[m.id] = m; });
  var lying = {};
  v.items.forEach(function (it) { if (BOX[it.loc]) (lying[it.loc] = lying[it.loc] || []).push(it.name); });

  v.rooms.forEach(function (r) {
    var b = BOX[r.id], cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
    var can = moves[r.id] && moves[r.id].ok;
    var cls = 'room stage' + r.stage + (r.taken ? ' taken' : '') + (r.here ? ' here' : '') + (can ? ' movable' : '');
    var g = el('g', { class: cls, 'data-id': r.id });
    var state = r.taken ? 'scraped off the plan' : (r.stage === 2 ? 'the pencil shakes badly here' : (r.stage === 1 ? 'the pencil is unsteady here' : 'drawn steady'));
    var things = lying[r.id] ? ', keepsakes here: ' + lying[r.id].join(', ') : '';
    g.setAttribute('aria-label', r.name + ', ' + state + (r.here ? ', you are here' : '') + (r.bruno ? ', Bruno is here' : '') + things + (can ? '. Walk here.' : ''));
    if (can) { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); }
    else g.setAttribute('role', 'img');
    g.appendChild(el('rect', { x: b[0], y: b[1], width: b[2], height: b[3], class: 'floor' }));
    if (r.taken) g.appendChild(el('rect', { x: b[0] + 3, y: b[1] + 3, width: b[2] - 6, height: b[3] - 6, class: 'scrape', fill: 'url(#scrape)' }));
    if (!r.taken && r.stage >= 1) {
      g.appendChild(el('ellipse', { cx: cx, cy: cy + 4, rx: b[2] * (r.stage === 2 ? 0.36 : 0.26), ry: b[3] * (r.stage === 2 ? 0.34 : 0.22), class: 'smudge', filter: 'url(#smudge)' }));
    }
    g.appendChild(el('rect', { x: b[0], y: b[1], width: b[2], height: b[3], class: 'wall' }));
    var lines = LABEL[r.id];
    lines.forEach(function (ln, i) {
      g.appendChild(el('text', { x: cx, y: b[1] + 24 + i * 15, class: 'rlabel', 'text-anchor': 'middle' }, ln));
    });
    if (r.taken) g.appendChild(el('line', { x1: cx - 44, y1: b[1] + 20, x2: cx + 44, y2: b[1] + 20 + (lines.length - 1) * 15, class: 'strike' }));
    if (r.id === 'bruno' && v.latch && !r.taken) g.appendChild(el('text', { x: cx, y: b[1] + 58, class: 'tiny', 'text-anchor': 'middle' }, 'latched'));
    (lying[r.id] || []).forEach(function (n, i) {
      var kx = b[0] + b[2] - 12 - i * 13, ky = b[1] + 12;
      g.appendChild(el('rect', { x: kx - 4, y: ky - 4, width: 8, height: 8, class: 'keep', transform: 'rotate(45 ' + kx + ' ' + ky + ')' }));
    });
    var mx = cx - (r.here && r.bruno ? 16 : 0), my = b[1] + b[3] - 28;
    if (r.here) {
      g.appendChild(el('circle', { cx: mx, cy: my, r: 11, class: 'mark alma' }));
      g.appendChild(el('text', { x: mx, y: my + 5, class: 'marktext almatext', 'text-anchor': 'middle' }, 'A'));
      mx += 32;
    }
    if (r.bruno && !r.taken) {
      g.appendChild(el('circle', { cx: mx, cy: my, r: 11, class: 'mark bruno' }));
      g.appendChild(el('text', { x: mx, y: my + 5, class: 'marktext', 'text-anchor': 'middle' }, 'B'));
    }
    svg.appendChild(g);
  });

  DOORS.forEach(function (d) { svg.appendChild(el('line', { x1: d[0], y1: d[1], x2: d[2], y2: d[3], class: 'gap' })); });
  var oak = el('g', { class: 'oak ' + v.oak });
  if (v.oak === 'open') {
    oak.appendChild(el('line', { x1: 155, y1: 210, x2: 185, y2: 210, class: 'gap' }));
    oak.appendChild(el('path', { d: 'M155 210 L155 182 A28 28 0 0 1 183 210', class: 'swing' }));
  } else {
    oak.appendChild(el('line', { x1: 153, y1: 210, x2: 187, y2: 210, class: 'oakbar' }));
    if (v.oak === 'bolted') oak.appendChild(el('rect', { x: 165, y: 205, width: 10, height: 10, class: 'boltmark' }));
  }
  oak.appendChild(el('text', { x: 192, y: 205, class: 'tiny' }, v.oak === 'bolted' ? 'oak door, bolted' : (v.oak === 'open' ? 'oak door, open' : 'oak door')));
  svg.appendChild(oak);
  svg.appendChild(el('line', { x1: 155, y1: 410, x2: 185, y2: 410, class: 'gap' }));
  svg.appendChild(el('path', { d: 'M155 410 L155 432 A22 22 0 0 0 177 410', class: 'swing' }));
  svg.appendChild(el('text', { x: 170, y: 452, class: 'street', 'text-anchor': 'middle' }, 'S T R E E T'));
  svg.appendChild(el('text', { x: 12, y: 452, class: 'tiny' }, 'BACK ↑'));
}

function entry(e) {
  var d;
  if (e.type === 'room') { d = document.createElement('h2'); d.className = 'e-room'; }
  else if (e.type === 'time') { d = document.createElement('div'); d.className = 'e-time'; d.setAttribute('role', 'separator'); }
  else { d = document.createElement('p'); d.className = 'e-' + e.type; }
  d.textContent = e.text;
  d.setAttribute('data-type', e.type);
  return d;
}

function append(entries, quiet) {
  var log = $('log'), first = null;
  Array.prototype.forEach.call(log.querySelectorAll('.fresh'), function (n) { n.classList.remove('fresh'); });
  entries.forEach(function (e) {
    var d = entry(e); if (!quiet) d.classList.add('fresh'); log.appendChild(d); if (!first) first = d;
  });
  if (first && !quiet) log.scrollTop = Math.max(0, first.offsetTop - 12);
}

function button(label, cls, fn, disabled) {
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'act ' + cls; b.textContent = label;
  if (disabled) b.disabled = true; else b.addEventListener('click', fn);
  return b;
}

function group(title, cls) {
  var w = document.createElement('div'); w.className = 'grp ' + cls;
  var h = document.createElement('h3'); h.textContent = title; w.appendChild(h);
  var box = document.createElement('div'); box.className = 'btns'; w.appendChild(box);
  return { wrap: w, box: box };
}

function render() {
  var v = G.view();
  document.body.classList.toggle('dreaming', v.phase === 'dream' && !v.ending);
  $('dayTitle').textContent = v.dayTitle.replace('. ', ' · ');
  $('timeLabel').textContent = v.ending ? 'Ended' : (v.phase === 'dream' ? 'Night, asleep' : v.time + ', hour ' + v.turn + ' of 8');
  var pips = $('pips'); pips.innerHTML = '';
  for (var i = 1; i <= 8; i++) {
    var s = document.createElement('span');
    s.className = 'pip' + (i < v.turn || v.ending || v.phase === 'dream' ? ' used' : (i === v.turn ? ' now' : ''));
    pips.appendChild(s);
  }
  drawPlan(v);
  var carry = v.hands.length ? v.hands.join(' and ') : 'nothing';
  $('hands').textContent = 'In your hands: ' + carry + '.' + (v.letter === 'pocket' ? ' In your pocket: Clara’s letter.' : '');

  var c = $('controls'); c.innerHTML = '';
  c.parentNode.classList.toggle('ended', !!v.ending);
  if (v.ending) {
    var card = document.createElement('div'); card.className = 'ending';
    var h = document.createElement('h2'); h.textContent = v.ending.title; card.appendChild(h);
    v.ending.text.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; card.appendChild(p); });
    var h3 = document.createElement('h3'); h3.textContent = 'What the house knew'; card.appendChild(h3);
    var ul = document.createElement('ul');
    v.ending.summary.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    card.appendChild(ul);
    var row = document.createElement('div'); row.className = 'btns';
    row.appendChild(button('Start again from day one', 'primary', restart));
    row.appendChild(button('Copy the transcript', 'do', copyTranscript));
    card.appendChild(row);
    c.appendChild(card);
    c.scrollTop = 0;
  } else {
    var acts = G.actions();
    var by = function (k) { return acts.filter(function (a) { return a.kind === k; }); };
    if (by('dream').length) {
      var dg = group('In the dream', 'dreamg');
      by('dream').forEach(function (a) { dg.box.appendChild(button(a.label, 'dream', function () { doAct(a.id); })); });
      c.appendChild(dg.wrap);
    }
    if (by('thought').length) {
      var tg = group('A thought. Doing anything else pushes it down.', 'thoughtg');
      by('thought').forEach(function (a) { tg.box.appendChild(button(a.label, 'thought', function () { doAct(a.id); })); });
      c.appendChild(tg.wrap);
    }
    var mv = G.moves();
    if (mv.length) {
      var go = group('Walk to', 'go');
      mv.forEach(function (m) {
        var label = m.name + (m.ok ? '' : ' (' + m.why + ')');
        go.box.appendChild(button(label, 'go', function () { doMove(m.id); }, !m.ok));
      });
      c.appendChild(go.wrap);
    }
    if (by('do').length) {
      var d = group('Do, one hour each', 'do');
      by('do').forEach(function (a) { d.box.appendChild(button(a.label, 'do', function () { doAct(a.id); }, a.disabled)); });
      c.appendChild(d.wrap);
    }
    if (by('carry').length) {
      var cg = group('Carry, no time', 'carry');
      by('carry').forEach(function (a) { cg.box.appendChild(button(a.label, 'carry', function () { doAct(a.id); })); });
      c.appendChild(cg.wrap);
    }
    if (by('say').length) {
      var sg = group('Say to Bruno, one hour each', 'say');
      by('say').forEach(function (a) { sg.box.appendChild(button(a.label, 'say', function () { doAct(a.id); })); });
      c.appendChild(sg.wrap);
    }
  }
  drawWorkings(v);
}

function drawWorkings(v) {
  var w = $('workings'); w.hidden = !showWork;
  $('toggleWork').textContent = showWork ? 'Hide the workings' : 'Show the workings';
  $('toggleWork').setAttribute('aria-expanded', showWork ? 'true' : 'false');
  if (!showWork) return;
  var h = '<table><caption>Room pressure, 0 to 10. A room can fall at 7, or only at 10 once you have done its hard thing.</caption><tbody>';
  v.rooms.forEach(function (r) {
    h += '<tr><th scope="row">' + r.name + '</th><td>' + (r.taken ? 'taken' : r.p) + '</td><td>' + (r.taken ? '' : ['calm', 'stirring', 'loud'][r.stage]) + (r.held ? ', held tonight' : '') + '</td></tr>';
  });
  h += '</tbody></table><table><caption>Bruno, 0 to 10</caption><tbody>';
  [['Denial', v.bruno.denial], ['Need', v.bruno.need], ['Resentment', v.bruno.resent], ['Grief', v.bruno.grief]].forEach(function (x) {
    h += '<tr><th scope="row">' + x[0] + '</th><td>' + x[1] + '</td><td></td></tr>';
  });
  h += '</tbody></table><p class="wk">Thoughts kept ' + v.thoughts.kept + ', pushed down ' + v.thoughts.pushed + '. Letter: ' + v.letter + '. Knitting: ' + v.knit + ' rows.' + (v.latch ? ' His door is latched.' : '') + '</p>';
  h += '<p class="wk">Keepsakes: ' + v.items.map(function (it) { return it.name + ' (' + it.loc + ')'; }).join('; ') + '.</p>';
  h += '<p class="wk">Ledger: ' + (v.flags.length ? v.flags.join(', ') : 'empty') + '.</p>';
  w.innerHTML = h;
}

function save() { try { localStorage.setItem(KEY, JSON.stringify(hist)); } catch (e) { /* storage unavailable */ } }
function doMove(id) { hist.push(['m', id]); append(G.move(id)); render(); save(); }
function doAct(id) { hist.push(['a', id]); append(G.act(id)); render(); save(); }

function restart() {
  hist = []; save();
  G.reset(); $('log').innerHTML = ''; append(G.start()); render(); $('log').scrollTop = 0;
}

function resume() {
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
  if (!saved || !saved.length) return false;
  try {
    G.reset(); var out = G.start();
    saved.forEach(function (c) { out = out.concat(c[0] === 'm' ? G.move(c[1]) : G.act(c[1])); });
    hist = saved;
    append(out, true);
    append([{ type: 'sys', text: 'You are back where you left off. Start again from the plan panel if you want a fresh house.' }]);
    render();
    return true;
  } catch (e) { hist = []; save(); return false; }
}

function transcriptText() {
  var v = G.view();
  var lines = ['THE BACK OF THE HOUSE, v0.3 playtest transcript',
    'State: ' + v.dayTitle + ', ' + (v.ending ? 'ended (' + v.ending.title + ')' : v.time + ' hour ' + v.turn) +
    '. Bruno denial ' + v.bruno.denial + ', need ' + v.bruno.need + ', resentment ' + v.bruno.resent + ', grief ' + v.bruno.grief + '.', ''];
  Array.prototype.forEach.call($('log').children, function (n) {
    var t = n.getAttribute('data-type');
    if (t === 'room') lines.push('', '## ' + n.textContent);
    else if (t === 'time') lines.push('', '--- ' + n.textContent + ' ---');
    else lines.push((t === 'p' ? '' : '[' + t + '] ') + n.textContent);
  });
  if (v.ending) { lines.push('', '=== ' + v.ending.title + ' ==='); v.ending.text.forEach(function (t) { lines.push(t); }); v.ending.summary.forEach(function (t) { lines.push('- ' + t); }); }
  return lines.join('\n');
}

function copyTranscript(ev) {
  var btn = ev && ev.currentTarget, text = transcriptText();
  var done = function () { if (btn) { var old = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = old; }, 1600); } };
  var fallback = function () {
    var box = $('copybox'); box.hidden = false;
    var ta = $('copytext'); ta.value = text; ta.focus(); ta.select();
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  } catch (e) { fallback(); }
}

$('plan').addEventListener('click', function (ev) {
  var g = ev.target.closest ? ev.target.closest('g.room.movable') : null;
  if (g) doMove(g.getAttribute('data-id'));
});
$('plan').addEventListener('keydown', function (ev) {
  if (ev.key !== 'Enter' && ev.key !== ' ') return;
  var g = ev.target.closest ? ev.target.closest('g.room.movable') : null;
  if (g) { ev.preventDefault(); doMove(g.getAttribute('data-id')); }
});
$('toggleWork').addEventListener('click', function () { showWork = !showWork; render(); });
$('restart').addEventListener('click', restart);
$('copy').addEventListener('click', copyTranscript);
$('copyclose').addEventListener('click', function () { $('copybox').hidden = true; });

if (!resume()) { append(G.start()); render(); }
})();

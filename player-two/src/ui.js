/* Player Two: page code. The engine knows nothing about the page; this file draws what the engine says. */
(function () {
'use strict';
var Game = window.P2.Game;
var KEY = 'player-two-friday-v1'; // the same save carries on into Saturday
var DEBUG = /debug/.test(location.search);
var $ = function (id) { return document.getElementById(id); };
var G, lastOut = [];

var SHOW = { p: 1, hh: 1, wren: 1, speech: 1, sys: 1, thought: 1, frag: 1, card: 1, echo: 1, say: 1, other: 1, mine: 1, pin: 1 };
var ORDER = ['thought', 'sort', 'say', 'here', 'act', 'walk', 'go'];
var GLABEL = { here: 'Here', walk: 'Walk', thought: 'A thought comes back', sort: 'What to do with it' };
var DAYLABEL = { friday: 'EVENING', saturday: 'DAYLIGHT', sunday: 'DAYLIGHT', monday: 'BEFORE DAWN' };

function store(cmds) { try { localStorage.setItem(KEY, JSON.stringify(cmds)); } catch (e) { /* storage may be unavailable */ } }
function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }

function fresh() { G = new Game(); lastOut = G.start(); }

function restore() {
  var cmds = load();
  fresh();
  if (!cmds || !cmds.length) return;
  try {
    var out = lastOut;
    cmds.forEach(function (c) {
      var o = Array.isArray(c) ? G.do(c[0], c[1]) : G.do(c);
      if (o === null) throw new Error('bad save');
      out = o;
    });
    lastOut = out;
  } catch (e) { fresh(); store([]); }
}

function run(id, val) {
  var o = G.do(id, val);
  if (o === null) return false;
  lastOut = o;
  store(G.cmds);
  render(true);
  return true;
}

function para(e) {
  var d = document.createElement('p');
  d.className = 'e-' + e.type;
  d.textContent = e.text;
  return d;
}

function render(focus) {
  var v = G.view();
  $('stamp').textContent = v.stamp;
  $('heading').textContent = v.heading;
  window.P2Art.draw($('scene'), v);

  var st = $('status'); st.replaceChildren();
  if (v.hours !== null || v.cards.length || v.boxes.used) {
    st.hidden = false;
    if (v.hours !== null) {
      var h = document.createElement('span'); h.textContent = DAYLABEL[v.day] || 'DAYLIGHT';
      var pips = document.createElement('span'); pips.className = 'pips';
      pips.setAttribute('role', 'img'); pips.setAttribute('aria-label', v.hours + ' of ' + v.hoursMax + ' hours left');
      for (var i = 0; i < v.hoursMax; i++) { var p = document.createElement('span'); p.className = 'pip' + (i < v.hours ? ' on' : ''); pips.appendChild(p); }
      h.appendChild(pips); st.appendChild(h);
    }
    var b = document.createElement('span'); b.textContent = 'BOXES ' + v.boxes.used + ' / ' + v.boxes.max; st.appendChild(b);
    if (v.cards.length) { var c = document.createElement('span'); c.textContent = 'CARDS ' + v.cards.length; st.appendChild(c); }
    if (v.phase === 'house' && v.wrenRoom) { var wr = document.createElement('span'); wr.textContent = v.wrenRoom === v.loc ? 'WREN · WITH YOU' : 'WREN · IN HER ROOM'; st.appendChild(wr); }
  } else st.hidden = true;

  var n = $('note');
  if (v.note) { n.hidden = false; n.textContent = v.note; } else n.hidden = true;

  var story = $('story'); story.replaceChildren();
  var shown = lastOut.filter(function (e) { return SHOW[e.type]; });
  shown.forEach(function (e) { story.appendChild(para(e)); });
  if (!shown.length && v.phase === 'house' && !v.holding) {
    var m = document.createElement('p'); m.className = 'muted'; m.textContent = 'The room is as you left it.'; story.appendChild(m);
  }
  $('holding').textContent = v.holding ? 'IN YOUR HANDS · ' + v.holding.toUpperCase() : '';

  var form = $('nameform'); form.hidden = !v.awaitName;
  $('namelabel').textContent = v.phase === 'name2' ? 'PLAYER 1 · ENTER NAME' : 'PLAYER 1 · DETECTIVE NAME';
  $('namego').textContent = v.phase === 'name2' ? 'Write it in the box' : 'Start the cartridge';

  var box = $('choices'); box.replaceChildren();
  var groups = {};
  G.choices().forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
  ORDER.forEach(function (gname) {
    if (!groups[gname]) return;
    var pins = v.phase === 'board' && gname === 'say';
    var wrap = document.createElement('div'); wrap.className = 'group' + (pins ? ' pins' : '');
    if (pins) { var pl = document.createElement('div'); pl.className = 'glabel'; pl.textContent = 'Your cards'; wrap.appendChild(pl); }
    else if (GLABEL[gname]) { var l = document.createElement('div'); l.className = 'glabel'; l.textContent = GLABEL[gname]; wrap.appendChild(l); }
    groups[gname].forEach(function (c) {
      var btn = document.createElement('button'); btn.type = 'button';
      btn.className = gname === 'walk' ? 'walk' : (pins && c.id !== 'pinnone' ? 'pin' : (gname === 'say' && v.scene !== 'kitchenNight' ? 'say' : ''));
      btn.textContent = c.label;
      if (c.cost) { var s = document.createElement('span'); s.className = 'cost'; s.textContent = c.cost === 1 ? '1 HOUR' : c.cost + ' HOURS'; btn.appendChild(s); }
      if (c.note) { var s2 = document.createElement('span'); s2.className = 'cost'; s2.textContent = c.note.toUpperCase(); btn.appendChild(s2); }
      if (c.disabled) btn.disabled = true;
      btn.onclick = function () { run(c.id); };
      wrap.appendChild(btn);
    });
    box.appendChild(wrap);
  });
  if (v.ended) {
    var endw = document.createElement('div'); endw.className = 'group';
    var b1 = document.createElement('button'); b1.type = 'button'; b1.textContent = 'Look at the case board';
    b1.onclick = function () { var d = $('board'); d.open = true; d.querySelector('summary').focus(); };
    var b2 = document.createElement('button'); b2.type = 'button'; b2.textContent = 'CONTINUE? · Play the weekend again';
    b2.onclick = startOver;
    endw.appendChild(b1); endw.appendChild(b2); box.appendChild(endw);
  }

  var board = $('board');
  if (v.cards.length) {
    board.hidden = false;
    var ul = $('cards'); ul.replaceChildren();
    v.cards.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    var qs = $('questions'); qs.replaceChildren();
    var PINQ = { 'When did the missing girl disappear?': 'when', 'Who locked the doors?': 'locked', 'Who is Wren?': 'wren' };
    v.questions.forEach(function (q) {
      var d = document.createElement('p'); d.className = 'q';
      var pinned = v.mon && PINQ[q] && v.mon.pins[PINQ[q]];
      d.textContent = (pinned ? 'PINNED · ' + q + ' · ' + pinned : 'OPEN QUESTION · ' + q);
      qs.appendChild(d);
    });
  } else board.hidden = true;

  $('debug').textContent = DEBUG ? 'pressure ' + JSON.stringify(v.debug.p) + ' · wren ' + JSON.stringify(v.debug.w) + ' · cmds ' + G.cmds.length : '';

  if (focus) { if (v.awaitName) $('name').focus(); else $('heading').focus(); }
}

function startOver() { store([]); fresh(); render(true); window.scrollTo(0, 0); }

$('nameform').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!run('name', $('name').value)) $('name').focus();
});
/* Browser dialogs are blocked inside the artifact frame, so the button asks twice instead. */
var armed = null;
$('restart').onclick = function () {
  var b = $('restart');
  if (armed) { clearTimeout(armed); armed = null; b.textContent = 'Start over'; startOver(); return; }
  b.textContent = 'Tap again to erase this run';
  armed = setTimeout(function () { armed = null; b.textContent = 'Start over'; }, 4000);
};
$('copy').onclick = function () {
  var text = 'PLAYER TWO · WEEKEND v0.6 · transcript\nCommands: ' + JSON.stringify(G.cmds) + '\n\n' + G.transcript();
  function fallback() { var t = $('copybox'); t.hidden = false; t.value = text; t.focus(); t.select(); $('copied').textContent = 'Select all and copy from the box below.'; }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { $('copied').textContent = 'Transcript copied.'; }, fallback);
    else fallback();
  } catch (e) { fallback(); }
};

restore();
render(false);
})();

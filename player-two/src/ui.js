/* Player Two: page code. The engine knows nothing about the page; this file draws what the engine says. */
(function () {
'use strict';
var Game = window.P2.Game;
var TYPING = !!window.P2_TYPING; // the typing experiment build (dist/typing.html)
var KEY = TYPING ? 'player-two-typing-v1' : 'player-two-friday-v1'; // the same save carries on into Saturday; the experiment keeps its own
var DEBUG = /debug/.test(location.search);
var $ = function (id) { return document.getElementById(id); };
var G, lastOut = [];
var typed = null, typedLog = [], misses = 0, showing = false; // typing experiment state

var SHOW = { p: 1, hh: 1, wren: 1, speech: 1, sys: 1, thought: 1, frag: 1, card: 1, echo: 1, say: 1, other: 1, mine: 1, pin: 1 };
var ORDER = ['thought', 'sort', 'say', 'here', 'act', 'walk', 'go'];
var GLABEL = { here: 'Here', walk: 'Walk', thought: 'A thought comes back', sort: 'What to do with it' };
var DAYLABEL = { friday: 'EVENING', saturday: 'DAYLIGHT', sunday: 'DAYLIGHT', monday: 'BEFORE DAWN' };

function store(cmds) {
  try { localStorage.setItem(KEY, JSON.stringify(cmds)); if (TYPING) localStorage.setItem(KEY + '-log', JSON.stringify(typedLog.slice(-400))); } catch (e) { /* storage may be unavailable */ }
}
function loadExtra() {
  try { typedLog = JSON.parse(localStorage.getItem(KEY + '-log') || '[]') || []; showing = localStorage.getItem(KEY + '-show') === '1'; } catch (e) { typedLog = []; showing = false; }
}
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

function run(id, val, said) {
  var o = G.do(id, val);
  if (o === null) return false;
  lastOut = o;
  typed = said || null;
  if (TYPING) $('cmdreply').textContent = '';
  store(G.cmds);
  render(true);
  return true;
}

window.P2UI = { run: function (id) { return run(id); }, choices: function () { return G.choices(); } }; // for the 3D view's clicks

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
  if (TYPING && typed) {
    var te = document.createElement('p'); te.className = 'e-typed'; te.appendChild(document.createTextNode('> '));
    var tt = document.createElement(typed.erased ? 's' : 'span'); tt.textContent = typed.text; te.appendChild(tt);
    if (typed.note) { var tn = document.createElement('span'); tn.className = 'tnote'; tn.textContent = typed.note; te.appendChild(tn); }
    story.appendChild(te);
  }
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
  if (TYPING) {
    $('cmdform').hidden = !!(v.awaitName || v.ended);
    var gs = G.choices().filter(function (c) { return !c.disabled; }).map(function (c) { return c.group; });
    $('cmdform').querySelector('label').textContent =
      gs.length && gs.every(function (g) { return g === 'thought'; }) ? 'WHAT DO YOU DO WITH THE THOUGHT?' :
      (v.holding && gs.indexOf('sort') >= 0 ? 'WHAT DO YOU DO WITH ' + v.holding.toUpperCase() + '?' :
      (gs.length && gs.every(function (g) { return g === 'say'; }) ? (v.phase === 'board' ? 'WHICH CARD?' : 'WHAT DO YOU SAY?') : 'WHAT DO YOU DO?'));
    box.hidden = !(showing || v.ended);
    $('hintbtn').textContent = showing ? 'Hide choices' : 'Show choices';
    $('hintbtn').setAttribute('aria-pressed', showing ? 'true' : 'false');
  }
  var numbered = 0;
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
      if (TYPING && !c.disabled) { var nm = document.createElement('span'); nm.className = 'num'; nm.textContent = ++numbered; btn.appendChild(nm); }
      btn.appendChild(document.createTextNode(c.label));
      if (c.cost) { var s = document.createElement('span'); s.className = 'cost'; s.textContent = c.cost === 1 ? '1 HOUR' : c.cost + ' HOURS'; btn.appendChild(s); }
      if (c.note) { var s2 = document.createElement('span'); s2.className = 'cost'; s2.textContent = c.note.toUpperCase(); btn.appendChild(s2); }
      if (c.disabled) btn.disabled = true;
      btn.onclick = function () { if (TYPING) typedLog.push({ t: '[button] ' + c.label, r: c.id }); run(c.id, undefined, TYPING ? { text: lower(c.label) } : null); };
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

  if (focus) { if (v.awaitName) $('name').focus(); else if (TYPING && !v.ended) $('cmd').focus(); else $('heading').focus(); }
}

function startOver() { typed = null; misses = 0; if (TYPING) { typedLog.push({ t: '[start over]', r: '' }); $('cmdreply').textContent = ''; } store([]); fresh(); render(true); window.scrollTo(0, 0); }

/* ---------- the typing experiment ---------- */
var GROUPNAME = { here: 'Here', walk: 'Ways to go', thought: 'The thought', sort: 'In your hands', say: 'You could say', act: 'You could', go: 'Or' };
function lower(t) { return t === t.toUpperCase() ? t.toLowerCase() : t.charAt(0).toLowerCase() + t.slice(1); }
function reply(text, cls) { var r = $('cmdreply'); r.className = cls || ''; r.textContent = text; }
function lookAround() {
  var r = $('cmdreply'); r.className = 'list'; r.replaceChildren();
  var groups = {}, order = [];
  G.choices().forEach(function (c) { if (c.disabled) return; if (!groups[c.group]) { groups[c.group] = []; order.push(c.group); } groups[c.group].push(c.label); });
  ORDER.concat(order).filter(function (g, i, a) { return groups[g] && a.indexOf(g) === i; }).forEach(function (g) {
    var line = document.createElement('div');
    line.appendChild(document.createTextNode((GROUPNAME[g] || 'You could') + ': '));
    groups[g].forEach(function (l, i) {
      if (i) line.appendChild(document.createTextNode(' · '));
      var o = document.createElement('span'); o.className = 'opt'; o.textContent = lower(l.replace(/^Walk to /, '')); line.appendChild(o);
    });
    r.appendChild(line);
  });
}
function toggleChoices() {
  showing = !showing;
  try { localStorage.setItem(KEY + '-show', showing ? '1' : '0'); } catch (e) { /* fine */ }
  render(false);
  $('cmd').focus();
}
function submitTyped(text) {
  var v = G.view(); v.showing = showing;
  var res = window.P2.Parser.match(text, G.choices(), v, misses);
  var entry = { t: text };
  if (res.id) {
    entry.r = res.id;
    var c = G.choices().filter(function (x) { return x.id === res.id && x.label === res.label; })[0];
    var tag = c && c.cost ? ' · ' + (c.cost === 1 ? '1 HOUR' : c.cost + ' HOURS') : '';
    typedLog.push(entry);
    if (res.erase) entry.t = '[typed an answer, then held DELETE]';
    var P = window.P2.Parser, differs = P.words(text).join(' ') !== P.words(res.label.replace(/^(Say|Type|Write|Ask her):\s*/, '')).join(' ');
    var echo = res.erase ? { text: text, erased: true } : { text: text, note: (differs ? '  \u00b7 ' + lower(res.label) : '') + tag };
    if (!run(res.id, undefined, echo)) { reply('Not right now.'); }
    $('cmd').value = '';
    return;
  }
  if (res.meta) {
    entry.r = 'meta:' + res.meta;
    if (res.meta === 'look') lookAround();
    else if (res.meta === 'help') reply('Type what she does, in your own words: take the keys, go to the kitchen, keep it, say nothing. LOOK AROUND lists what is here. HINT shows the choices as buttons, and you can type their numbers.', 'list');
    else if (res.meta === 'hint') { toggleChoices(); reply(showing ? 'The choices are below. You can type their numbers.' : 'Choices hidden.'); }
    else if (res.meta === 'board') { var d = $('board'); if (!d.hidden) { d.open = true; reply('The case board is open below.'); } else reply('There is nothing on the board yet.'); }
    else if (res.meta === 'time') reply(v.hours !== null ? v.hours + (v.hours === 1 ? ' hour' : ' hours') + ' left. ' + v.stamp + '.' : 'No clock moves here.');
  } else if (res.ask) {
    entry.r = 'ask';
    reply('Which one: ' + lower(res.ask[0]) + ', or ' + lower(res.ask[1]) + '?');
  } else if (res.disabled) {
    entry.r = 'disabled';
    reply(res.disabled);
  } else {
    entry.r = 'miss'; if (res.miss) misses++;
    reply(res.miss, window.P2.Parser.HOLLOW[v.phase] ? 'hollow' : '');
  }
  typedLog.push(entry);
  store(G.cmds);
  $('cmd').select();
}
if (TYPING) {
  $('cmdform').addEventListener('submit', function (e) { e.preventDefault(); submitTyped($('cmd').value.trim()); });
  $('lookbtn').onclick = function () { typedLog.push({ t: '[look around]', r: 'meta:look' }); lookAround(); $('cmd').focus(); };
  $('hintbtn').onclick = toggleChoices;
}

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
  var text = 'PLAYER TWO · WEEKEND v0.6' + (TYPING ? ' · TYPING EXPERIMENT' : '') + ' · transcript\nCommands: ' + JSON.stringify(G.cmds) + '\n\n' + G.transcript();
  if (TYPING) text += '\n\n== What you typed, and what it did ==\n' + typedLog.map(function (e) { return e.t + '  ->  ' + e.r; }).join('\n');
  function fallback() { var t = $('copybox'); t.hidden = false; t.value = text; t.focus(); t.select(); $('copied').textContent = 'Select all and copy from the box below.'; }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { $('copied').textContent = 'Transcript copied.'; }, fallback);
    else fallback();
  } catch (e) { fallback(); }
};

if (TYPING) loadExtra();
restore();
render(false);
})();

/* Helpers for the weekend tests: seeded random play, scripted routes, the replay fixture routes, and one run per ending. */
'use strict';
var Game = require('../src/engine.js');

function rng(seed) { // mulberry32
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

var NAMES = ['Mara', 'June', 'Ada Lovelace', 'Ò', 'x', 'ROSALIND', 'Wren', '  Lee  ', '名前', 'a{old}b', 'Sam—Jo', 'Theodora-Grace Marie'];

function randomRun(rand) {
  var g = new Game(); g.start(); var steps = 0;
  while (!g.s.ended && steps < 1000) {
    steps++;
    if (g.s.phase === 'name') {
      if (rand() < 0.1) g.do('name', '   '); // empty names are refused and never recorded
      g.do('name', NAMES[Math.floor(rand() * NAMES.length)]);
      continue;
    }
    if (g.s.phase === 'name2' && rand() < 0.6) { g.do('name', rand() < 0.5 ? g.s.name : NAMES[Math.floor(rand() * NAMES.length)]); continue; }
    var c = g.choices().filter(function (x) { return !x.disabled; });
    if (!c.length) throw new Error('no choices in phase ' + g.s.phase);
    if (g.do(c[Math.floor(rand() * c.length)].id) === null) throw new Error('offered choice refused');
  }
  return { g: g, steps: steps };
}

/* '*' takes the first available choice. */
function script(cmds) {
  var g = new Game(); g.start();
  cmds.forEach(function (c, i) {
    if (c === '*') c = g.choices().filter(function (x) { return !x.disabled; })[0].id;
    if (typeof c === 'string' && c.indexOf('pin@') === 0) { var pre = c.slice(4), k = g.s.cards.findIndex(function (x) { return x.indexOf(pre) === 0; }); c = 'pin:' + k; }
    var o = Array.isArray(c) ? g.do(c[0], c[1]) : g.do(c);
    if (o === null) throw new Error('script step ' + i + ' ' + JSON.stringify(c) + ' unavailable in ' + g.s.phase + ' at ' + g.s.loc);
  });
  return g;
}

var PROLOGUE = ['start', ['name', 'Mara'], 'q:0', 'q:0', 'q:0', 'q:0', 'q:0', 'lantern', 'sit', 'wait', 'later'];
var FINISH = ['open', 'plug', 'continue', '*', 'cross', 'save', 'night:hold', '*', 'bed'];

/* House routes that make each room the most avoided. */
function routes() {
  return {
    dining: ['walk:kitchen', 'walk:den', 'walk:front', 'up'],
    den: ['walk:kitchen', 'walk:dining', 'hard', 'walk:front', 'up'],
    front: ['walk:kitchen', 'walk:dining', 'hard', 'walk:front', 'walk:den', 'pick:guide', 'push', 'toss', 'walk:front', 'up'],
    kitchen: ['walk:kitchen', 'pick:strainer', 'push', 'setdown', 'pick:menus', 'push', 'setdown', 'walk:dining', 'hard', 'walk:front', 'hard',
      'walk:den', 'pick:guide', 'stay', 'toss', 'walk:front', 'up'],
    laundry: ['pick:leash', 'push', 'setdown', 'pick:pins', 'push', 'setdown', 'walk:kitchen', 'pick:strainer', 'stay', 'setdown',
      'walk:dining', 'hard', 'walk:front', 'hard', 'walk:den', 'pick:blanket', 'stay', 'setdown', 'walk:front', 'up']
  };
}
function lockRoutes() {
  var r = routes(), out = {};
  Object.keys(r).forEach(function (k) { out[k] = PROLOGUE.concat(r[k], FINISH); });
  return out;
}
var LOUD = ['walk:kitchen', 'walk:dining', 'pick:folder', 'push', 'setdown', 'pick:ledger', 'push', 'setdown', 'walk:front', 'up'];

/* A careful, varied run: the recorded replay fixture. */
var FIXTURE = ['start', ['name', 'Juniper'], 'q:0', 'q:1', 'q:1', 'q:0', 'q:0', 'reach', 'call', 'lantern', 'wait', 'sit', 'later',
  'hard', 'pick:leash', 'push', 'toss', 'walk:kitchen', 'pick:strainer', 'stay', 'keep', 'walk:dining', 'pick:folder', 'push', 'keep',
  'walk:front', 'pick:floss', 'stay', 'up',
  'leave', 'openLate', 'plug', 'continue', '*', 'poster', 'fox', 'notebook', 'cross', 'save', 'night:ask', '*', 'bed'];

/* Saturday: a player who does an hour of work in every room but one, and never walks into that one if it can help it. */
function avoidRoute(target, stopAt) {
  /* A Friday that locks some other room and leaves the target's pressure where Friday put it. */
  var fri = target === 'dining' ? ['walk:kitchen', 'walk:den', 'pick:guide', 'push', 'setdown', 'pick:blanket', 'push', 'setdown', 'walk:front', 'up'] : routes().dining;
  var g = script(PROLOGUE.concat(fri, FINISH, ['continue', 'm:drink']));
  var guard = 0;
  function first(re) { return g.choices().filter(function (c) { return !c.disabled && re.test(c.id); })[0]; }
  function pathTo(goal) { // breadth-first over open rooms, never through the target unless it's the only way
    var prev = {}, q = [g.s.loc], seen = {}; seen[g.s.loc] = 1;
    while (q.length) { var r = q.shift(); if (r === goal) break;
      g.adjOf(r).forEach(function (a) { if (!seen[a] && (a !== target || a === goal)) { seen[a] = 1; prev[a] = r; q.push(a); } }); }
    if (!seen[goal]) { q = [g.s.loc]; seen = {}; seen[g.s.loc] = 1; prev = {};
      while (q.length) { r = q.shift(); g.adjOf(r).forEach(function (a) { if (!seen[a]) { seen[a] = 1; prev[a] = r; q.push(a); } }); } }
    if (!seen[goal]) return [];
    var p = [], c = goal; while (c && c !== g.s.loc) { p.unshift(c); c = prev[c]; } return p;
  }
  var todo = Game.SAT_ORDER.filter(function (r) { return r !== target && g.isOpen(r) && !g.settled(r); });
  while (!g.s.ended && g.s.phase !== stopAt && guard++ < 400) {
    var ph = g.s.phase;
    if (ph !== 'house') { g.do(g.choices().filter(function (c) { return !c.disabled; })[0].id); continue; }
    if (g.s.holding) { var c0 = first(/^(push|toss|donate|setdown)$/); g.do(c0.id); continue; }
    var here = g.s.loc, act = here !== target && (first(/^hard$/) || first(/^pick:/));
    if (act && todo.indexOf(here) >= 0) { g.do(act.id); if (act.id === 'hard' || !first(/^hard$/)) todo = todo.filter(function (x) { return x !== here; }); continue; }
    todo = todo.filter(function (x) { return x !== here; });
    if (!todo.length) { g.do('stop'); continue; }
    var step = pathTo(todo[0])[0];
    if (!step) { todo.shift(); continue; }
    g.do('walk:' + step);
  }
  return g;
}

/* Sunday: random play that never walks into one room, from a given seed. Used to show each room can lock on Monday. */
function sundayAvoid(target, seed) {
  var rand = rng(seed), g = new Game(); g.start(); var steps = 0;
  while (!g.s.ended && steps++ < 1200) {
    if (g.s.phase === 'name') { g.do('name', 'Mara'); continue; }
    var c = g.choices().filter(function (x) { return !x.disabled; });
    if (g.s.day === 'sunday' && g.s.phase === 'house') {
      var ok = g.s.loc === target ? c.filter(function (x) { return /^(walk:|easy$|pick:|push$|setdown$)/.test(x.id); })
        : c.filter(function (x) { return x.id !== 'walk:' + target && x.id !== 'stop'; });
      if (ok.length) c = ok;
    }
    g.do(c[Math.floor(rand() * c.length)].id);
  }
  return g;
}

/* Random play by a careful player: never walks out on Wren, and looks closer and answers whenever she can. */
var HURTFUL = /^(night:leave|n2:leave|n3:leave|ev:early|ev3:early|m:take|m3:take|push)$/;
function carefulRun(rand) {
  var g = new Game(); g.start(); var steps = 0;
  while (!g.s.ended && steps++ < 1200) {
    if (g.s.phase === 'name' || g.s.phase === 'name2') { g.do('name', 'Mara'); continue; }
    var c = g.choices().filter(function (x) { return !x.disabled && !HURTFUL.test(x.id); });
    if (g.s.phase === 'board') { var right = c.filter(function (x) { return x.id === 'pinnone' || g.answers(['when', 'locked', 'wren'][g.s.mon.qi], x.label); }); c = right.length > 1 ? right.filter(function (x) { return x.id !== 'pinnone'; }) : right; }
    if (g.s.loc === 'sister' && g.s.phase === 'house' && g.wrenRoom && g.wrenRoom() === 'sister') c = c.filter(function (x) { return x.id.indexOf('walk:') < 0 || c.length === 1; });
    var eager = c.filter(function (x) { return /^(look|looked|answer|note2|sitwith|s3:ask|s3:who|walk:attic|pick:(questionnaire|mask|diary|coats)|lcloser|scloser|askin|gkey:.*|mkeys:.*)$/.test(x.id); });
    if (eager.length && rand() < 0.8) c = eager;
    g.do(c[Math.floor(rand() * c.length)].id);
  }
  return g;
}

/* A careful weekend run for the replay fixture: Friday's FIXTURE, then Saturday. */
var WEEKEND = FIXTURE.concat(['continue', 'm:drink', 'walk:dining', 'walk:front', 'walk:storage', 'walk:brother', 'hard', 'pick:controller', 'stay', 'keep',
  'nb:notalone', 'walk:kitchen', 'walk:dining', 'walk:front', 'walk:storage', 'walk:mother', 'pick:tapes', 'push', 'toss', 'hard',
  'walk:storage', 'walk:sister', 'easy', 'call:wren', 'walk:storage', 'walk:front', 'walk:dining', 'pick:ledger', 'stay', 'keep', 'easy',
  '*', 'plug2', 'turtle', 'rules', 'noa', 'knock', 'knock', 'lantern', 'wait', 'save2', 'n2:sit', '*', 'bed2', 'lens', 'lensFri', 'go']);

/* The whole weekend so far, Friday through Monday 04:30. */
var WEEKEND2 = WEEKEND.concat(['continue', 'm3:drink', 'walk:dining', 'walk:front', 'walk:storage', 'walk:attic', 'hard', 'looked',
  'pick:questionnaire', 'qz:fox', 'qz:idk', 'qz:wren', 'qz:seen', 'qz:name', 'keep', 'pick:mask', 'answer', 'look', 'keep',
  'pick:diary', 'answer', 'look', 'toss', 'walk:storage', 'note2', 'walk:sister', 'act', 'van:try', 'ev3:board', 'plug3',
  'tags', 'teacher', 'fox', 'kneel', 'ask', 'wait', 'save3', 'door:hall', 'n3:sit', 's3:ask', 'bed3', 'lens3', 'go3']);

/* Monday, four ways: one recorded run for each ending, all from the same weekend. */
var MON_CAREFUL = ['continue', 'turn', 'climb', 'loft:dust', 'lstay', 'lcloser', 'loft:shoebox', 'lstay', 'loft:window', 'lstay', 'lplug',
  'gate', 'sign', 'fox', 'gap', 'gsit', 'tell', 'gwait', 'gsave', 'looked', 'pick:carrier', 'stay', 'setdown', 'walk:laundry', 'walk:kitchen',
  'mkeys:den', 'walk:den', 'gkey:computer', 'walk:yard', 'hard', 'looked', 'pick:bowls', 'answer', 'in:sister', 'toshed',
  'askin', 'light', 'drawings', 'scloser', 'tape', 'openboard'];
var ENDINGS = {
  found: WEEKEND2.concat(MON_CAREFUL, ['pin@Detergent', 'pin@The storm night', 'pin@Keeper', 'pin@Third note', 'pin@Photographs',
    ['name', 'Juniper'], 'who:me', 'beat', 'beat', 'beat', 'beat']),
  almost: WEEKEND2.concat(['continue', 'climb', 'loft:dust', 'lpush', 'loft:window', 'lstay', 'lplug', 'gsit', 'tell', 'gwait', 'gsave',
    'walk:yard', 'easy', 'pick:bowls', 'push', 'toss', 'stop', 'in:brother', 'toshed', 'tape', 'openboard',
    'pin@The night of the split · carrying', 'pinnone', 'pin@Two handhelds', ['name', 'June'], 'who:me', 'beat', 'beat', 'beat']),
  wren: WEEKEND2.concat(['continue', 'climb', 'loft:shoebox', 'lstay', 'lplug', 'fox', 'gsit', 'tell', 'gwait', 'gsave', 'walk:laundry',
    'walk:kitchen', 'mkeys:den', 'stop', 'in:sister', 'toshed', 'askin', 'openboard', 'pinnone', 'pinnone', 'pinnone', 'skipname',
    'who:wren', 'beat', 'beat', 'beat', 'beat']),
  unsolved: WEEKEND2.concat(['continue', 'turn', 'climb', 'lplug', 'gate', 'gsit', 'tell', 'gwait', 'gsave', 'easy',
    'stop', 'in:brother', 'toshed', 'openboard', 'pinnone', 'pinnone', 'pinnone', 'skipname', 'who:detective', 'beat', 'beat', 'beat', 'beat'])
};

function bridgeReplies(house) {
  var g = script(PROLOGUE.concat(house, ['open', 'plug', 'continue']));
  return g.choices();
}

function dataText() {
  return ['prologue', 'house', 'hollow', 'story', 'wren', 'saturday/rooms', 'saturday/scenes', 'saturday/hollow', 'saturday/wren',
    'sunday/rooms', 'sunday/scenes', 'sunday/hollow', 'sunday/wren', 'monday/rooms', 'monday/scenes', 'monday/hollow', 'monday/wren'].map(function (m) { return JSON.stringify(require('../src/data/' + m + '.js')); }).join('\n');
}
function uniqueLines(events) { var s = {}; events.forEach(function (e) { s[e.text] = 1; }); return Object.keys(s); }
function wrenLineCount() {
  var W = require('../src/data/wren.js'), S = require('../src/data/saturday/wren.js'), n = W.bridge.length + W.kitchen.length + W.close.length;
  ['morning', 'extra', 'sister', 'afterNeighbor', 'hollow', 'night', 'close'].forEach(function (k) { n += S[k].length; });
  Object.keys(S.room).forEach(function (k) { n += S.room[k].length; });
  var U = require('../src/data/sunday/wren.js');
  ['morning', 'extra', 'sister', 'hollow', 'deep', 'plain', 'close'].forEach(function (k) { n += U[k].length; });
  Object.keys(U.room).forEach(function (k) { n += U.room[k].length; });
  var M = require('../src/data/monday/wren.js');
  ['hollow', 'extra'].forEach(function (k) { n += M[k].length; });
  Object.keys(M.room).forEach(function (k) { n += M.room[k].length; });
  return n;
}
/* Every string in the data that is about her brother or another third party, where he/him/his is right. */
function thirdParty() {
  var out = [], SR = require('../src/data/saturday/rooms.js'), SC = require('../src/data/saturday/scenes.js'), SW = require('../src/data/saturday/wren.js');
  function walk(x) { if (typeof x === 'string') out.push(x); else if (x && typeof x === 'object') Object.keys(x).forEach(function (k) { walk(x[k]); }); }
  walk(SR.ROOMS.brother); walk([SR.OBJECTS.controller, SR.OBJECTS.jersey, SR.THOUGHTS.controller, SR.THOUGHTS.jersey]);
  walk(SC.call); walk([SW.opinion.controller, SW.opinion.jersey, SW.opinion.floss, SW.room.brother]);
  walk(require('../src/data/hollow.js').bridge);
  var UR = require('../src/data/sunday/rooms.js'), UW = require('../src/data/sunday/wren.js');
  walk([UR.ACTS.brother, UR.OBJECTS.coats, UR.THOUGHTS.coats, UR.NOTE2_ANSWERS.brother, UR.ROOMS.attic.hard, UW.room.brother]);
  return out;
}

module.exports = { rng: rng, randomRun: randomRun, script: script, PROLOGUE: PROLOGUE, FINISH: FINISH, routes: routes, lockRoutes: lockRoutes,
  LOUD: LOUD, FIXTURE: FIXTURE, WEEKEND: WEEKEND, WEEKEND2: WEEKEND2, ENDINGS: ENDINGS, sundayAvoid: sundayAvoid, carefulRun: carefulRun, avoidRoute: avoidRoute, thirdParty: thirdParty, bridgeReplies: bridgeReplies, dataText: dataText, uniqueLines: uniqueLines, wrenLineCount: wrenLineCount };

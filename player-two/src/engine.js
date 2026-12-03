/* Player Two: the whole weekend, Friday night through the van on Monday and its four endings. Engine.
   No DOM. Deterministic: the same command list always produces the same transcript.
   Content lives in ./data/*. This file holds rules only. */
'use strict';

var PRO = require('./data/prologue.js');
var HOUSE = require('./data/house.js');
var HOL = require('./data/hollow.js');
var ST = require('./data/story.js');
var WREN = require('./data/wren.js');
var SAT = {
  rooms: require('./data/saturday/rooms.js'), scenes: require('./data/saturday/scenes.js'),
  hollow: require('./data/saturday/hollow.js'), wren: require('./data/saturday/wren.js')
};
var SUN = {
  rooms: require('./data/sunday/rooms.js'), scenes: require('./data/sunday/scenes.js'),
  hollow: require('./data/sunday/hollow.js'), wren: require('./data/sunday/wren.js')
};
var MON = {
  rooms: require('./data/monday/rooms.js'), scenes: require('./data/monday/scenes.js'),
  hollow: require('./data/monday/hollow.js'), wren: require('./data/monday/wren.js')
};
function merge(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

function merge4(k) { return merge(merge(merge(HOUSE[k], SAT.rooms[k]), SUN.rooms[k]), MON.rooms[k]); }
var R = merge4('ROOMS'), O = merge4('OBJECTS'), T = merge4('THOUGHTS'), F = merge4('FRAGMENTS');
var ANS = merge(SUN.rooms.ANSWERS, MON.rooms.ANSWERS); // thoughts she can answer, Sunday on
/* Rooms that can lock on Sunday morning, and the order that breaks a tie. Her own room never locks. */
var SAT_ORDER = ['laundry', 'front', 'kitchen', 'den', 'dining', 'computer', 'brother', 'sister', 'mother'];
var SAT_TIES = ['mother', 'dining', 'sister', 'front', 'brother', 'den', 'computer', 'kitchen', 'laundry'];
var DAYS = { friday: { hours: 6, start: 19 * 60 + 10, label: 'FRIDAY' }, saturday: { hours: SAT.scenes.DAY.hours, start: SAT.scenes.DAY.start, label: 'SATURDAY' },
  sunday: { hours: SUN.scenes.DAY.hours, start: SUN.scenes.DAY.start, label: 'SUNDAY' },
  monday: { hours: MON.scenes.DAY.hours, start: MON.scenes.DAY.start, label: 'MONDAY' } };
var DAY_IX = { friday: 0, saturday: 1, sunday: 2, monday: 3 };

/* The old name is never stored and never shown. Wherever the world uses it, the text carries {old},
   and the engine prints this scratched-out mark in its place. */
var MASK = '\u2592\u2592\u2592\u2592\u2592';

var HOURS = 6;          // Friday evening
var SLOTS = 6;          // box slots for the whole weekend
var START_MIN = 19 * 60 + 10;
var VOICE_AT = 7;       // pressure at which her spoken options shrink
var FAR = 8;            // Wren distance at which her typed replies shrink too
var PRESS = { push: 2, stay: -2, sort: -1, hard: -4, unentered: 3, idle: 1, hold: -2, leave: 2, answer: -3, note: -3 };

/* Verbs for a surfaced thought. "answer" opens on Sunday, for thoughts that have an answer in data/sunday/rooms.js. */
var VERBS = { stay: true, push: true, answer: 'sunday' };

function clamp(v) { return Math.max(0, Math.min(10, v)); }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function hhmm(min) { var h = Math.floor(min / 60) % 24, m = min % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
function listNames(a) { return a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + (a.length > 2 ? ',' : '') + ' and ' + a[a.length - 1]; }
var NUM = ['none', 'one', 'two', 'three', 'four', 'five', 'six'];

function cleanName(v) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f{}<>]/g, '').replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').trim();
  return v.slice(0, 16).trim();
}

function Game() { this.reset(); }

Game.prototype.reset = function () {
  var s = this.s = {
    phase: 'title', name: '', quiz: {}, qi: 0,
    fox: { calm: 0, lantern: false, sat: false, reach: 0, call: 0, wait: 0 },
    loc: 'laundry', hours: HOURS, p: {}, entered: {}, engaged: {}, held: {}, easy: {}, loudShown: {},
    holding: null, pending: null, objs: {}, picked: {}, thoughts: {}, pushedIn: {}, pushed: 0, stayed: 0,
    boxes: [], cards: [], frags: {}, questions: [], flags: {},
    w: {}, used: {}, pushIdx: 0,
    hol: { greeted: false, seen: {} },
    night: { beat: 0, choice: null, hard: false },
    warn: null, lock: null, ended: false,
    day: 'friday', locks: [], lock2: null,
    sat: { entered: {}, engaged: {}, neighbor: false, call: false, stopping: false, visitedSister: false, actedInSister: false,
      leftHer: false, cameBack: false, mirror: false, lens: false, lensUsed: {}, warn: null,
      keeper: { turtle: false, rules: false, noa: false, knock: 0, lantern: false, wait: 0 },
      night: { beat: 0, choice: null, hard: false }, withWren: false },
    curious: 0,
    sun: { entered: {}, engaged: {}, acts: {}, looked: {}, answered: 0, heavy: false, agent: false, stopping: false, lock3: null, warn: null,
      freed: null, visitedSister: false, quizI: -1, quiz: {}, vanity: null, door: null, asked: false, lensUsed: false, attic: false,
      coats: { tags: false, teacher: false, fox: false, kneel: false, ask: false, wait: 0 }, night: { beat: 0, choice: null, hard: false } },
    mon: { entered: {}, engaged: {}, looked: {}, turned: false, wrenUp: false, pieces: {}, piece: null, loftLook: false,
      garden: { gate: false, sign: false, gap: false, fox: false, sit: false, tell: false, wait: 0 }, key: false, opened: [], stopping: false,
      balcony: null, shed: { wren: false, light: false, drawings: false, look: false, tape: false },
      qi: 0, pins: { when: null, locked: null, wren: null }, pinned: [], tried: { when: {}, locked: {}, wren: {} },
      named: null, firstName: null, answer: null, ending: null, beat: 0 }
  };
  Object.keys(R).forEach(function (r) { s.p[r] = R[r].start; s.pushedIn[r] = 0; });
  Object.keys(O).forEach(function (o) { s.objs[o] = 'room'; });
  Object.keys(WREN.START).forEach(function (k) { s.w[k] = WREN.START[k]; });
  this.out = []; this.log = []; this.cmds = [];
};

/* ---------- output ---------- */

Game.prototype.fmt = function (text, extra) {
  var s = this.s;
  text = String(text).replace(/\{name\}/g, s.name).replace(/\{NAME\}/g, s.name.toUpperCase()).replace(/\{old\}/g, MASK)
    .replace(/\{initial\}/g, s.name.charAt(0).toUpperCase());
  if (extra) for (var k in extra) text = text.split('{' + k + '}').join(extra[k]);
  return text;
};
Game.prototype.say = function (type, text, extra) {
  var e = { type: type, text: this.fmt(text, extra) };
  this.out.push(e); this.log.push(e);
};
Game.prototype.lines = function (arr) { var self = this; arr.forEach(function (l) { self.say(l[0], l[1]); }); };
Game.prototype.flush = function () { var o = this.out; this.out = []; return o; };
Game.prototype.mark = function () { var v = this.view(); this.say('time', v.stamp + ' · ' + v.heading); };

/* ---------- small rules ---------- */

Game.prototype.press = function (r, d) { if (R[r]) this.s.p[r] = clamp(this.s.p[r] + d); };
Game.prototype.wfx = function (fx) { var w = this.s.w; for (var k in fx) w[k] = clamp(w[k] + fx[k]); };
Game.prototype.stageOf = function (r) { var p = this.s.p[r]; return p >= 7 ? 2 : (p >= 5 ? 1 : 0); };
Game.prototype.dayRooms = function () {
  var self = this;
  if (this.s.day === 'friday') return HOUSE.ORDER;
  var extra = { saturday: [], sunday: ['attic'], monday: ['attic', 'garage', 'yard'] }[this.s.day];
  return SAT_ORDER.concat(extra).filter(function (r) { return !self.isLocked(r); });
};
Game.prototype.maxPressure = function () { var s = this.s; return Math.max.apply(null, this.dayRooms().map(function (r) { return s.p[r]; })); };
Game.prototype.mostAvoided = function () {
  var s = this.s, best = null;
  HOUSE.LOCK_TIES.forEach(function (r) { if (best === null || s.p[r] > s.p[best]) best = r; });
  return best;
};
Game.prototype.card = function (text) {
  text = this.fmt(text);
  if (this.s.cards.indexOf(text) >= 0) return;
  this.s.cards.push(text);
  this.say('card', 'NEW CARD · ' + text);
};
Game.prototype.fragment = function (key) {
  var s = this.s; if (!key || s.frags[key]) return;
  s.frags[key] = true;
  this.say('frag', F[key].text);
  this.card(F[key].card);
};
/* Pick the first unused line in a pool whose condition holds. Lines never repeat within a run. */
Game.prototype.pick = function (pool) {
  var s = this.s, w = s.w;
  for (var i = 0; i < pool.length; i++) {
    var l = pool[i], ok = !s.used[l.id];
    for (var k in l.when) {
      if (!ok) break;
      if (k === 'pushed') ok = s.pushed >= l.when[k];
      else if (k === 'curious' || k === 'answered') { var v = k === 'curious' ? s.curious : s.sun.answered; ok = v >= l.when[k][0] && v <= l.when[k][1]; }
      else ok = w[k] >= l.when[k][0] && w[k] <= l.when[k][1];
    }
    if (ok) { s.used[l.id] = true; return l; }
  }
  return null;
};
Game.prototype.voiceShrinks = function (hard, room) {
  var s = this.s;
  if (hard) return true;
  if (room) return s.p[room] >= VOICE_AT;
  return this.maxPressure() >= VOICE_AT || s.w.distance >= FAR;
};

/* ---------- house ---------- */

Game.prototype.loud = function (r) {
  var s = this.s, st = R[r].hub ? 0 : this.stageOf(r);
  for (var i = 1; i <= st; i++) {
    var k = r + i;
    if (!s.loudShown[k]) { s.loudShown[k] = true; if (i === st) this.say('echo', R[r].loud[i - 1]); }
  }
};
Game.prototype.enter = function (r) {
  var s = this.s, prev = s.loc, sat = s.day === 'saturday';
  if (sat) this.satLeave(prev);
  if (s.day === 'sunday') this.sunLeave(prev);
  s.loc = r;
  this.say('room', R[r].name);
  if (!s.entered[r]) {
    s.entered[r] = true;
    if (s.day !== 'friday' && R[r].opens) this.say('p', R[r].opens);
    this.say('p', R[r].desc);
  }
  this.loud(r);
  if (sat) this.satEnter(r);
  if (s.day === 'sunday') this.sunEnter(r);
  if (s.day === 'monday') this.monEnter(r);
};
Game.prototype.spend = function () {
  var s = this.s;
  if (s.day === 'sunday' && this.heavyNow()) { s.sun.heavy = 'used'; if (s.hours > 1) s.hours--; this.say('echo', SUN.scenes.morning.heavyCost); }
  s.hours--;
  this.say('time', this.clock());
  if (s.day === 'saturday' && s.loc === 'sister') s.sat.actedInSister = true;
};
Game.prototype.dusk = function () {
  this.s.phase = 'dusk';
  this.say('p', ST.dusk.text);
};
Game.prototype.afterHour = function () {
  var s = this.s;
  if (s.hours > 0 || s.phase !== 'house') return;
  if (s.holding) {
    this.say('p', 'The last of the light goes while you stand there. You leave ' + O[s.holding].name + ' where you found it.');
    s.holding = null; s.pending = null;
  }
  this.dusk();
};
Game.prototype.nightfall = function () {
  var s = this.s, never = 0, self = this;
  HOUSE.ORDER.forEach(function (r) {
    if (!s.entered[r]) { self.press(r, PRESS.unentered); never++; }
    else if (!s.engaged[r]) self.press(r, PRESS.idle);
  });
  if (never >= 2) this.wfx(WREN.FX.avoidMany);
  s.warn = this.mostAvoided();
};
Game.prototype.goUp = function () {
  var s = this.s;
  if (s.phase === 'house') this.say('p', ST.dusk.early);
  this.nightfall();
  s.phase = 'storage';
  this.say('p', ST.stairs.text);
  if (s.picked.floss) this.fragment('floss');
  this.mark();
  this.say('p', ST.storage.text);
  this.say('echo', ST.storage.warn, { the: R[s.warn].the });
};

/* ---------- choices ---------- */

Game.prototype.choices = function () {
  var s = this.s, c = [], self = this;
  function add(id, label, group, extra) { var o = { id: id, label: label, group: group || 'act' }; for (var k in extra) o[k] = extra[k]; c.push(o); }
  switch (s.phase) {
    case 'title': add('start', 'Press START'); break;
    case 'name': break; // the page asks for a typed name: do('name', value)
    case 'quiz':
      PRO.quiz.questions[s.qi].options.forEach(function (o, i) { add('q:' + i, o.label, 'say'); });
      break;
    case 'hedge': {
      var f = s.fox;
      if (f.reach < PRO.hedge.reach.length) add('reach', 'Reach into the leaves');
      if (f.call < PRO.hedge.call.length) add('call', 'Call to it');
      if (!f.lantern) add('lantern', 'Set down the lantern');
      if (f.lantern && !f.sat) add('sit', 'Sit beside Wren');
      if (f.lantern && f.wait < PRO.hedge.wait.length) add('wait', 'Wait');
      break;
    }
    case 'hedgeDone': add('later', 'Twenty years later', 'go'); break;
    case 'house': {
      var r = s.loc, room = R[r];
      var cost = this.heavyNow() ? 2 : 1;
      if (s.holding) {
        var ob = O[s.holding];
        if (s.pending) {
          add('stay', 'Let it stay', 'thought', { cost: cost });
          add('push', 'Push it down', 'thought');
          if (this.canAnswer(s.pending)) add('answer', 'Answer it', 'thought', { cost: cost });
        } else {
          var lk = this.lookFor(s.holding); if (lk) add('look', lk.label, 'sort', { note: 'free' });
          if (ob.sort.keep) add('keep', 'Keep it', 'sort', { cost: cost, disabled: s.boxes.length >= SLOTS, note: s.boxes.length >= SLOTS ? 'no box slots left' : (SLOTS - s.boxes.length) + ' of ' + SLOTS + ' box slots left' });
          if (ob.sort.donate) add('donate', 'Donate it', 'sort', { cost: cost });
          if (ob.sort.toss) add('toss', 'Throw it out', 'sort', { cost: cost });
          add('setdown', 'Set it down', 'sort');
        }
        break;
      }
      if (!room.hub) {
        if (!s.easy[r]) add('easy', room.easy.label, 'here', { cost: cost });
        if (!s.held[r]) add('hard', room.hard.label, 'here', { cost: cost, hard: true });
      }
      if (s.day === 'saturday') this.satHouseChoices(add, cost);
      if (s.day === 'sunday') this.sunHouseChoices(add, cost);
      if (s.day === 'monday') this.monHouseChoices(add, cost);
      room.objects.forEach(function (o) { if (s.objs[o] === 'room') add('pick:' + o, O[o].label, 'here'); });
      this.adjOf(r).forEach(function (a) { add('walk:' + a, self.walkLabel(r, a), 'walk'); });
      if (s.day === 'friday' && room.stairs) add('up', 'Go up to your old room', 'walk', { note: 'ends the evening' });
      if (s.day !== 'friday') add('stop', ({ saturday: SAT, sunday: SUN, monday: MON })[s.day].scenes.stop.label, 'go', { note: s.day === 'monday' ? 'ends the night' : 'ends the day' });
      break;
    }
    case 'dusk': add('up', 'Go up to your old room', 'go'); break;
    case 'storage': add('open', ST.storage.open.label, 'here', { hard: true }); add('leave', ST.storage.leave.label, 'here'); break;
    case 'storageWait': add('openLate', ST.storage.openLate.label, 'here', { hard: true }); break;
    case 'chestOpen': add('plug', ST.storage.plug.label, 'go'); break;
    case 'boot': add('continue', 'CONTINUE', 'go'); break;
    case 'bridge':
      if (!s.hol.greeted) {
        var set = this.voiceShrinks(false) ? HOL.reply.short : HOL.reply.full;
        set.forEach(function (o) { add('reply:' + o.id, o.label, 'say'); });
      } else {
        if (!s.hol.seen.poster) add('poster', HOL.poster.label, 'here');
        if (!s.hol.seen.fox) add('fox', HOL.fox.label, 'here');
        if (!s.hol.seen.notebook) add('notebook', HOL.notebook.label, 'here');
        add('cross', HOL.cross.label, 'go');
      }
      break;
    case 'case': add('save', HOL.save.label, 'go'); break;
    case 'night':
      if (s.night.beat === 0) {
        ['hold', 'ask', 'leave'].forEach(function (k) { add('night:' + k, ST.night.choices[k].label, 'say'); });
      } else if (s.night.beat === 1) {
        var rs = this.voiceShrinks(s.night.hard, 'kitchen') ? ST.night.reply.short : ST.night.reply.full;
        rs.forEach(function (o) { add('say:' + o.id, o.label, 'say'); });
      } else add('bed', ST.night.bed.label, 'go');
      break;
    default: if (!this.satChoices(add) && !this.sunChoices(add)) this.monChoices(add); break;
  }
  return c;
};

/* ---------- commands ---------- */

/* Run one command. Returns the new output, or null if the command isn't available right now. */
Game.prototype.do = function (id, val) {
  var s = this.s;
  if (s.ended) return null;
  if (id === 'name') {
    if (s.phase !== 'name' && s.phase !== 'name2') return null;
    var n = cleanName(val);
    if (!n) return null;
    this.cmds.push(['name', n]);
    this.say('cmd', 'Name: ' + n);
    if (s.phase === 'name2') { this.monName(n); return this.flush(); }
    s.name = n;
    this.lines(PRO.name.after);
    s.phase = 'quiz'; this.mark();
    this.say('p', PRO.quiz.intro);
    this.say('hh', PRO.quiz.questions[0].ask);
    return this.flush();
  }
  var ch = this.choices().filter(function (c) { return c.id === id && !c.disabled; })[0];
  if (!ch) return null;
  this.cmds.push(id);
  this.say('cmd', ch.label);
  this.act(id);
  return this.flush();
};

Game.prototype.act = function (id) {
  var s = this.s, parts = id.split(':'), verb = parts[0], arg = parts[1];
  switch (s.phase) {
    case 'title': s.phase = 'name'; this.mark(); this.lines(PRO.name.lines); return;
    case 'quiz': return this.answerQuiz(+arg);
    case 'hedge': return this.hedge(verb);
    case 'hedgeDone': return this.arrive();
    case 'house': return this.house(verb, arg);
    case 'dusk': return this.goUp();
    case 'storage': case 'storageWait': return this.chest(verb);
    case 'chestOpen': s.phase = 'boot'; this.mark(); this.lines(HOL.boot.lines); return;
    case 'boot': s.phase = 'bridge'; this.mark(); this.lines(HOL.bridge.lines); return;
    case 'bridge': return this.bridge(verb, arg);
    case 'case': return this.toNight();
    case 'night': return this.night(verb, arg);
    default: if (!this.satAct(verb, arg) && !this.sunAct(verb, arg)) this.monAct(verb, arg);
  }
};

Game.prototype.answerQuiz = function (i) {
  var s = this.s, q = PRO.quiz.questions[s.qi], o = q.options[i];
  s.quiz[q.key] = o.value;
  this.say('p', o.text);
  s.qi++;
  if (s.qi < PRO.quiz.questions.length) { this.say('hh', PRO.quiz.questions[s.qi].ask); return; }
  this.say('hh', PRO.quiz.done);
  s.phase = 'hedge'; this.mark();
  this.lines(PRO.hedge.open);
};

Game.prototype.hedge = function (verb) {
  var f = this.s.fox, H = PRO.hedge;
  if (verb === 'reach') { this.say('p', H.reach[f.reach++]); f.calm = Math.max(0, f.calm - 1); }
  else if (verb === 'call') this.say('p', H.call[f.call++]);
  else if (verb === 'lantern') { f.lantern = true; f.calm++; this.say('p', H.lantern); }
  else if (verb === 'sit') { f.sat = true; f.calm++; this.say('p', H.sit); }
  else if (verb === 'wait') { this.say('p', H.wait[f.wait++]); f.calm++; }
  if (f.lantern && f.calm >= 3) {
    this.lines(H.out);
    this.s.phase = 'hedgeDone';
  }
};

Game.prototype.arrive = function () {
  var s = this.s, A = ST.arrival;
  s.phase = 'house'; this.mark();
  this.lines(A.lines);
  this.fragment(A.frag);
  var self = this; A.rules.forEach(function (t) { self.say('sys', t); });
  this.enter('laundry');
};

Game.prototype.house = function (verb, arg) {
  var s = this.s, r = s.loc, room = R[r], ob, th;
  switch (verb) {
    case 'walk': this.enter(arg); return;
    case 'up': this.goUp(); return;
    case 'stop': if (s.day === 'monday') this.monStop(); else this.stopDay(); return;
    case 'gkey': case 'mkeys': this.useKey(verb, arg); return;
    case 'easy':
      this.spend(); s.easy[r] = true;
      this.say('p', room.easy.text);
      if (room.easy.wrenText && this.wrenHere()) this.out.pop(), this.log.pop(), this.say('p', room.easy.wrenText);
      if (room.easy.late && this.minutes() > 22 * 60) this.say('p', room.easy.late);
      this.press(r, room.easy.press);
      this.wfx({ distance: room.easy.distance });
      this.fragment(room.easy.fragment);
      this.loud(r);
      this.wrenRemarks(r);
      break;
    case 'hard':
      this.spend(); s.held[r] = true; this.engage(r);
      this.say('p', s.day === 'saturday' && room.hard.dayText ? room.hard.dayText : room.hard.text);
      if (room.hard.note) { var self2 = this; room.hard.note.forEach(function (t) { self2.say('other', t); }); this.say('p', room.hard.after); }
      this.press(r, PRESS.hard);
      this.wfx(WREN.FX.hard);
      if (room.hard.flag) s.flags[room.hard.flag] = true;
      if (room.hard.hole) this.emptyHole(); else this.fragment(room.hard.fragment);
      if (room.hard.card) this.card(room.hard.card);
      this.wrenRemarks(r);
      break;
    case 'pick':
      ob = O[arg]; s.holding = arg;
      if (!s.picked[arg]) {
        s.picked[arg] = true;
        this.say('p', ob.desc);
        if (ob.thought && !s.thoughts[ob.thought]) { s.pending = ob.thought; this.say('thought', T[ob.thought].text); }
        this.fragment(ob.fragment);
        if (s.day !== 'friday') this.wrenOpinion(arg);
        if (ob.quiz) return this.startQuiz();
      }
      return;
    case 'answer':
      th = s.pending; this.spend();
      this.say('p', ANS[th]);
      s.thoughts[th] = 'answer'; s.sun.answered++; s.pending = null; this.engage(r);
      this.press(r, PRESS.answer); this.wfx({ distance: -1, hope: 1 });
      break;
    case 'look': this.lookCloser(s.holding); return;
    case 'looked': this.lookCloser(null); return;
    case 'sitwith': this.sitWith(); return;
    case 'act': this.sunRoomAct(r); return;
    case 'note2': this.answerNote2(); break;
    case 'stay':
      th = s.pending; this.spend();
      this.say('p', T[th].stay);
      s.thoughts[th] = 'stay'; s.stayed++; s.pending = null; this.engage(r);
      this.press(r, PRESS.stay); this.wfx(WREN.FX.stay);
      break;
    case 'push':
      th = s.pending;
      this.say('echo', HOUSE.PUSH[s.pushIdx++ % HOUSE.PUSH.length]);
      s.thoughts[th] = 'push'; s.pushed++; s.pushedIn[r]++; s.pending = null;
      this.press(r, PRESS.push); this.wfx(WREN.FX.push);
      this.loud(r);
      return this.dayAfter();
    case 'keep': case 'donate': case 'toss':
      ob = O[s.holding]; this.spend();
      s.objs[s.holding] = verb;
      if (verb === 'keep') s.boxes.push(s.holding);
      this.say('p', ob.sort[verb]);
      if (verb === 'keep') this.say('sys', 'Box slots used: ' + s.boxes.length + ' of ' + SLOTS + '.');
      s.holding = null; this.engage(r);
      this.press(r, PRESS.sort);
      break;
    case 'setdown': s.holding = null; break;
    case 'push': break;
  }
  this.dayAfter();
};
Game.prototype.dayAfter = function () {
  var d = this.s.day;
  if (d === 'saturday') this.satAfter(); else if (d === 'sunday') this.sunAfter(); else if (d === 'monday') this.monAfter(); else this.afterHour();
};

Game.prototype.chest = function (verb) {
  var s = this.s, C = ST.storage;
  if (verb === 'leave') {
    this.say('p', C.leave.text);
    if (s.flags.chirp) this.say('p', C.leave.chirpAgain);
    this.wfx(WREN.FX.chestLeave);
    s.phase = 'storageWait';
    return;
  }
  if (verb === 'open') this.wfx(WREN.FX.chestOpen);
  this.say('p', C.opened.text);
  this.card(C.opened.card);
  this.say('hh', C.opened.hh);
  s.phase = 'chestOpen';
};

Game.prototype.bridge = function (verb, arg) {
  var s = this.s, H = HOL;
  if (verb === 'reply') {
    var o = H.reply.full.concat(H.reply.short).filter(function (x) { return x.id === arg; })[0];
    if (o.say) this.say('say', o.say); else this.say('p', H.reply.silent);
    this.wfx(o.fx); s.hol.greeted = true;
    var l = this.pick(WREN.bridge); if (l) this.say('wren', l.text);
    return;
  }
  if (verb === 'cross') {
    this.say('p', H.cross.text);
    this.lines(H.cross.open);
    s.questions.push(H.cross.question);
    if (s.cards.length >= 5) this.wfx(WREN.FX.cards);
    s.phase = 'case';
    return;
  }
  var it = H[verb]; s.hol.seen[verb] = true;
  if (it.lines) this.lines(it.lines); else this.say('p', it.text);
  this.card(it.card);
};

Game.prototype.toNight = function () {
  var s = this.s, N = ST.night;
  this.lines(HOL.save.lines);
  s.phase = 'night'; this.mark();
  this.say('p', N.wake);
  this.say('p', N.enter);
  var extra = [N.strainer[s.objs.strainer]];
  if (s.flags.twoCups) extra.push(N.twoCups);
  if (s.thoughts.strainer === 'stay') extra.push(N.cableCar);
  if (s.hol.seen.fox) extra.push(N.pencil);
  this.say('p', extra.join(' '));
  if (s.objs.strainer === 'keep') this.wfx(WREN.FX.keptStrainer);
};

Game.prototype.night = function (verb, arg) {
  var s = this.s, N = ST.night, l;
  if (verb === 'night') {
    s.night.choice = arg;
    this.say('p', N.choices[arg].text);
    this.wfx(WREN.FX[arg]);
    if (arg === 'hold') this.press('kitchen', PRESS.hold);
    if (arg === 'leave') this.press('kitchen', PRESS.leave);
    var lead = this.mostAvoided();
    if (lead !== s.warn && (lead === 'kitchen' || s.warn === 'kitchen')) {
      this.say('echo', lead === 'kitchen' ? N.shift.toKitchen : N.shift.offKitchen);
      s.warn = lead;
    }
    if (arg === 'leave') { s.night.beat = 2; return; }
    l = this.pick(WREN.kitchen);
    this.say('speech', l.text); s.night.hard = !!l.hard;
    s.night.beat = 1;
    return;
  }
  if (verb === 'say') {
    var o = N.reply.full.concat(N.reply.short).filter(function (x) { return x.id === arg; })[0];
    if (o.say) this.say('say', o.say); else this.say('p', N.reply.quiet);
    this.wfx(o.fx);
    l = this.pick(WREN.close); this.say('speech', l.text);
    s.night.beat = 2;
    return;
  }
  if (verb === 'bed') { this.say('p', s.night.choice === 'leave' ? N.sleptAlone : N.slept); this.morning(); }
};

Game.prototype.morning = function () {
  var s = this.s, M = ST.morning;
  s.lock = this.mostAvoided();
  s.locks.push(s.lock);
  this.wfx(WREN.FX.lock);
  s.phase = 'friEnd'; this.mark();
  this.say('p', M.recap[s.night.choice]);
  this.say('p', M.locked[s.lock]);
  this.say('p', M.note);
  this.say('p', M.hand);
  if (s.pushedIn[s.lock] > 0) this.say('p', M.pushed);
  else if (s.stayed > 0) this.say('p', M.stayed);
  this.say('sys', this.boxLine());
  this.say('p', s.lock === 'kitchen' ? M.beepLocked : M.beep);
  this.say('hh', M.end);
};

Game.prototype.boxLine = function () {
  var b = this.s.boxes, left = SLOTS - b.length;
  if (!b.length) return 'Your six boxes are still flat. You have the rest of the weekend to fill them.';
  return cap(listNames(b.map(function (k) { return O[k].name; }))) + (b.length === 1 ? ' rides' : ' ride') + ' in your boxes. ' +
    (left ? cap(NUM[left]) + ' of six ' + (left === 1 ? 'is' : 'are') + ' still flat.' : 'Every box is full.');
};

/* ---------- view (for the page; never part of the transcript) ---------- */

Game.prototype.minutes = function () { var d = DAYS[this.s.day]; return d.start + (d.hours - this.s.hours) * 60; };
Game.prototype.clock = function () {
  var m = this.minutes(), lab = DAYS[this.s.day].label;
  return (m >= 24 * 60 ? lab + ' NIGHT · ' : lab + ' · ') + hhmm(m);
};
Game.prototype.view = function () {
  var s = this.s, ph = s.phase, stamp, heading, scene;
  switch (ph) {
    case 'title': stamp = PRO.title.stamp; heading = PRO.title.heading; scene = 'title'; break;
    case 'name': stamp = PRO.name.stamp; heading = PRO.name.heading; scene = 'handhelds'; break;
    case 'quiz': stamp = PRO.quiz.stamp; heading = PRO.quiz.heading; scene = 'handhelds'; break;
    case 'hedge': stamp = PRO.hedge.stamp; heading = PRO.hedge.heading; scene = 'hedge'; break;
    case 'hedgeDone': stamp = 'CASE CLOSED'; heading = 'A burr in its coat'; scene = 'black'; break;
    case 'house': stamp = this.clock(); heading = R[s.loc].name; scene = s.loc; break;
    case 'dusk': stamp = this.clock(); heading = 'The light goes'; scene = s.loc; break;
    case 'storage': case 'storageWait': stamp = ST.storage.stamp; heading = ST.storage.heading; scene = 'storage'; break;
    case 'chestOpen': stamp = ST.storage.stamp; heading = 'File 01 · 97%'; scene = 'storage'; break;
    case 'boot': stamp = HOL.boot.stamp; heading = HOL.boot.heading; scene = 'boot'; break;
    case 'bridge': stamp = HOL.bridge.stamp; heading = HOL.bridge.heading; scene = 'bridge'; break;
    case 'case': stamp = HOL.bridge.stamp; heading = 'The Missing Girl'; scene = 'bridge'; break;
    case 'night': stamp = ST.night.stamp; heading = ST.night.heading; scene = 'kitchenNight'; break;
    case 'friEnd': stamp = ST.morning.stamp; heading = ST.morning.heading; scene = 'morning'; break;
    default: { var sv = this.satView() || this.sunView() || this.monView(); if (sv) { stamp = sv[0]; heading = sv[1]; scene = sv[2]; } }
  }
  var inHouse = ph === 'house' || ph === 'dusk';
  return {
    phase: ph, stamp: stamp, heading: heading, scene: scene,
    awaitName: ph === 'name' || ph === 'name2', ended: s.ended,
    loc: inHouse ? s.loc : null,
    note: inHouse ? (R[s.loc].note || null) : (ph === 'storage' ? 'DO NOT' : (ph === 'friEnd' ? 'LEAVE THIS ONE FOR ME' : (ph === 'sunday' || ph === 'satEnd' ? SAT.rooms.SECOND_NOTES[s.lock2] :
      (ph === 'lock3' || ph === 'sunEnd' ? SUN.rooms.THIRD_NOTES[s.sun.lock3] : null)))),
    hours: inHouse ? s.hours : null, hoursMax: DAYS[s.day].hours, day: s.day, locks: s.locks.slice(), lock2: s.lock2, sat: s.sat, sun: s.sun, mon: s.mon,
    wrenRoom: this.wrenRoom ? this.wrenRoom() : null, wrenNear: s.w.distance <= 3,
    holding: s.holding ? O[s.holding].name : null,
    thought: s.pending ? T[s.pending].text : null,
    boxes: { used: s.boxes.length, max: SLOTS, items: s.boxes.map(function (k) { return O[k].name; }) },
    cards: s.cards.slice(), questions: s.questions.slice(),
    lock: s.lock, objs: s.objs, flags: s.flags, fox: s.fox, hol: s.hol, night: s.night, held: s.held, easy: s.easy,
    debug: { p: JSON.parse(JSON.stringify(s.p)), w: JSON.parse(JSON.stringify(s.w)) }
  };
};

Game.prototype.start = function () { this.mark(); this.lines(PRO.title.lines); return this.flush(); };
Game.prototype.transcript = function () {
  return this.log.map(function (e) {
    if (e.type === 'cmd') return '> ' + e.text;
    if (e.type === 'time') return '\n== ' + e.text + ' ==';
    if (e.type === 'room') return '-- ' + e.text + ' --';
    return e.text;
  }).join('\n');
};

/* Rebuild a game from its command list. Throws if a command isn't available at its step. */
Game.replay = function (cmds) {
  var g = new Game(); g.start();
  cmds.forEach(function (c, i) {
    var r = Array.isArray(c) ? g.do(c[0], c[1]) : g.do(c);
    if (r === null) throw new Error('replay: command ' + i + ' (' + JSON.stringify(c) + ') is not available');
  });
  return g;
};

var X = { R: R, O: O, T: T, F: F, SAT: SAT, SUN: SUN, MON: MON, ANS: ANS, PRESS: PRESS, WREN: WREN, SAT_ORDER: SAT_ORDER, SAT_TIES: SAT_TIES, VOICE_AT: VOICE_AT, DAY_IX: DAY_IX };
require('./saturday.js')(Game, X);
require('./sunday.js')(Game, X);
require('./monday.js')(Game, X);

Game.MASK = MASK; Game.HOURS = HOURS; Game.SLOTS = SLOTS; Game.VERBS = VERBS; Game.PRESS = PRESS;
Game.ROOMS = R; Game.ORDER = HOUSE.ORDER; Game.SAT_ORDER = SAT_ORDER; Game.cleanName = cleanName;

module.exports = Game;

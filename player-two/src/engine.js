/* Player Two: Friday night slice. Engine.
   No DOM. Deterministic: the same command list always produces the same transcript.
   Content lives in ./data/*. This file holds rules only. */
'use strict';

var PRO = require('./data/prologue.js');
var HOUSE = require('./data/house.js');
var HOL = require('./data/hollow.js');
var ST = require('./data/story.js');
var WREN = require('./data/wren.js');

var R = HOUSE.ROOMS, O = HOUSE.OBJECTS, T = HOUSE.THOUGHTS, F = HOUSE.FRAGMENTS;

/* The old name is never stored and never shown. Wherever the world uses it, the text carries {old},
   and the engine prints this scratched-out mark in its place. */
var MASK = '\u2592\u2592\u2592\u2592\u2592';

var HOURS = 6;          // Friday evening
var SLOTS = 6;          // box slots for the whole weekend
var START_MIN = 19 * 60 + 10;
var VOICE_AT = 7;       // pressure at which her spoken options shrink
var FAR = 8;            // Wren distance at which her typed replies shrink too
var PRESS = { push: 2, stay: -2, sort: -1, hard: -4, unentered: 3, idle: 1, hold: -2, leave: 2 };

/* Verbs for a surfaced thought. "answer" arrives in the full game; the hook is here so data can opt in. */
var VERBS = { stay: true, push: true, answer: false };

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
    warn: null, lock: null, ended: false
  };
  HOUSE.ORDER.forEach(function (r) { s.p[r] = R[r].start; s.pushedIn[r] = 0; });
  Object.keys(O).forEach(function (o) { s.objs[o] = 'room'; });
  Object.keys(WREN.START).forEach(function (k) { s.w[k] = WREN.START[k]; });
  this.out = []; this.log = []; this.cmds = [];
};

/* ---------- output ---------- */

Game.prototype.fmt = function (text, extra) {
  var s = this.s;
  text = String(text).replace(/\{name\}/g, s.name).replace(/\{NAME\}/g, s.name.toUpperCase()).replace(/\{old\}/g, MASK);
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
Game.prototype.maxPressure = function () { var s = this.s; return Math.max.apply(null, HOUSE.ORDER.map(function (r) { return s.p[r]; })); };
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
  var s = this.s, st = this.stageOf(r);
  for (var i = 1; i <= st; i++) {
    var k = r + i;
    if (!s.loudShown[k]) { s.loudShown[k] = true; if (i === st) this.say('echo', R[r].loud[i - 1]); }
  }
};
Game.prototype.enter = function (r) {
  var s = this.s; s.loc = r;
  this.say('room', R[r].name);
  if (!s.entered[r]) { s.entered[r] = true; this.say('p', R[r].desc); }
  this.loud(r);
};
Game.prototype.spend = function () {
  this.s.hours--;
  var v = this.view(); this.say('time', v.stamp);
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
      if (s.holding) {
        var ob = O[s.holding];
        if (s.pending) {
          add('stay', 'Let it stay', 'thought', { cost: 1 });
          add('push', 'Push it down', 'thought');
          if (VERBS.answer && T[s.pending].answer) add('answer', 'Answer it', 'thought', { cost: 1 });
        } else {
          if (ob.sort.keep) add('keep', 'Keep it', 'sort', { cost: 1, disabled: s.boxes.length >= SLOTS, note: s.boxes.length >= SLOTS ? 'no box slots left' : (SLOTS - s.boxes.length) + ' of ' + SLOTS + ' box slots left' });
          if (ob.sort.donate) add('donate', 'Donate it', 'sort', { cost: 1 });
          if (ob.sort.toss) add('toss', 'Throw it out', 'sort', { cost: 1 });
          add('setdown', 'Set it down', 'sort');
        }
        break;
      }
      if (!s.easy[r]) add('easy', room.easy.label, 'here', { cost: 1 });
      if (!s.held[r]) add('hard', room.hard.label, 'here', { cost: 1, hard: true });
      room.objects.forEach(function (o) { if (s.objs[o] === 'room') add('pick:' + o, O[o].label, 'here'); });
      room.adj.forEach(function (a) { add('walk:' + a, 'Walk to ' + R[a].the, 'walk'); });
      if (room.stairs) add('up', 'Go up to your old room', 'walk', { note: 'ends the evening' });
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
    default: break;
  }
  return c;
};

/* ---------- commands ---------- */

/* Run one command. Returns the new output, or null if the command isn't available right now. */
Game.prototype.do = function (id, val) {
  var s = this.s;
  if (s.ended) return null;
  if (id === 'name') {
    if (s.phase !== 'name') return null;
    var n = cleanName(val);
    if (!n) return null;
    this.cmds.push(['name', n]);
    this.say('cmd', 'Name: ' + n);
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
    case 'easy':
      this.spend(); s.easy[r] = true;
      this.say('p', room.easy.text);
      if (room.easy.late && START_MIN + (HOURS - s.hours) * 60 > 22 * 60) this.say('p', room.easy.late);
      this.press(r, room.easy.press);
      this.wfx({ distance: room.easy.distance });
      this.fragment(room.easy.fragment);
      this.loud(r);
      break;
    case 'hard':
      this.spend(); s.held[r] = true; s.engaged[r] = true;
      this.say('p', room.hard.text);
      this.press(r, PRESS.hard);
      this.wfx(WREN.FX.hard);
      if (room.hard.flag) s.flags[room.hard.flag] = true;
      this.fragment(room.hard.fragment);
      break;
    case 'pick':
      ob = O[arg]; s.holding = arg;
      if (!s.picked[arg]) {
        s.picked[arg] = true;
        this.say('p', ob.desc);
        if (ob.thought && !s.thoughts[ob.thought]) { s.pending = ob.thought; this.say('thought', T[ob.thought].text); }
        this.fragment(ob.fragment);
      }
      return;
    case 'stay':
      th = s.pending; this.spend();
      this.say('p', T[th].stay);
      s.thoughts[th] = 'stay'; s.stayed++; s.pending = null; s.engaged[r] = true;
      this.press(r, PRESS.stay); this.wfx(WREN.FX.stay);
      break;
    case 'push':
      th = s.pending;
      this.say('echo', HOUSE.PUSH[s.pushIdx++ % HOUSE.PUSH.length]);
      s.thoughts[th] = 'push'; s.pushed++; s.pushedIn[r]++; s.pending = null;
      this.press(r, PRESS.push); this.wfx(WREN.FX.push);
      this.loud(r);
      return;
    case 'keep': case 'donate': case 'toss':
      ob = O[s.holding]; this.spend();
      s.objs[s.holding] = verb;
      if (verb === 'keep') s.boxes.push(s.holding);
      this.say('p', ob.sort[verb]);
      if (verb === 'keep') this.say('sys', 'Box slots used: ' + s.boxes.length + ' of ' + SLOTS + '.');
      s.holding = null; s.engaged[r] = true;
      this.press(r, PRESS.sort);
      break;
    case 'setdown': s.holding = null; return;
  }
  this.afterHour();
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
  this.wfx(WREN.FX.lock);
  s.phase = 'end'; this.mark();
  this.say('p', M.recap[s.night.choice]);
  this.say('p', M.locked[s.lock]);
  this.say('p', M.note);
  this.say('p', M.hand);
  if (s.pushedIn[s.lock] > 0) this.say('p', M.pushed);
  else if (s.stayed > 0) this.say('p', M.stayed);
  this.say('sys', this.boxLine());
  this.say('p', s.lock === 'kitchen' ? M.beepLocked : M.beep);
  this.say('hh', M.end);
  s.ended = true;
};

Game.prototype.boxLine = function () {
  var b = this.s.boxes, left = SLOTS - b.length;
  if (!b.length) return 'Your six boxes are still flat. You have the rest of the weekend to fill them.';
  return cap(listNames(b.map(function (k) { return O[k].name; }))) + (b.length === 1 ? ' rides' : ' ride') + ' in your boxes. ' +
    (left ? cap(NUM[left]) + ' of six ' + (left === 1 ? 'is' : 'are') + ' still flat.' : 'Every box is full.');
};

/* ---------- view (for the page; never part of the transcript) ---------- */

Game.prototype.clock = function () {
  var used = HOURS - this.s.hours, m = START_MIN + used * 60;
  return (m >= 24 * 60 ? 'FRIDAY NIGHT · ' : 'FRIDAY · ') + hhmm(m);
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
    case 'end': stamp = ST.morning.stamp; heading = ST.morning.heading; scene = 'morning'; break;
  }
  var inHouse = ph === 'house' || ph === 'dusk';
  return {
    phase: ph, stamp: stamp, heading: heading, scene: scene,
    awaitName: ph === 'name', ended: s.ended,
    loc: inHouse ? s.loc : null,
    note: inHouse ? R[s.loc].note : (ph === 'storage' ? 'DO NOT' : (ph === 'end' ? 'LEAVE THIS ONE FOR ME' : null)),
    hours: inHouse ? s.hours : null, hoursMax: HOURS,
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

Game.MASK = MASK; Game.HOURS = HOURS; Game.SLOTS = SLOTS; Game.VERBS = VERBS; Game.PRESS = PRESS;
Game.ROOMS = R; Game.ORDER = HOUSE.ORDER; Game.cleanName = cleanName;

module.exports = Game;

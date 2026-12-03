/* Player Two: Saturday rules, mixed into the Game from engine.js.
   Saturday runs from Friday's CONTINUE? to the second lock on Sunday morning. No DOM, deterministic. */
'use strict';

module.exports = function (Game, X) {
  var R = X.R, O = X.O, F = X.F, SAT = X.SAT, PRESS = X.PRESS, WREN = X.WREN;
  var SR = SAT.rooms, SC = SAT.scenes, SH = SAT.hollow, SW = SAT.wren, DAY = SC.DAY;
  var P = Game.prototype;

  P.isLocked = function (r) { return this.s.locks.indexOf(r) >= 0; };
  P.isOpen = function (r) {
    var room = R[r];
    if (!room) return false;
    if (room.day && X.DAY_IX[room.day] > X.DAY_IX[this.s.day]) return false;
    return !this.isLocked(r);
  };
  P.adjOf = function (r) {
    var self = this;
    return this.rawAdj(r).filter(function (x) { return self.isOpen(x); });
  };
  /* Every way out of a room today, locked or not. When the front room is locked, the back staircase joins the kitchen to her old room. */
  P.rawAdj = function (r) {
    var d = this.s.day, a = R[r].adj.slice(), SU = X.SUN.rooms;
    if (d !== 'friday' && SR.ADJ_SAT[r]) a = a.concat(SR.ADJ_SAT[r]);
    if ((d === 'sunday' || d === 'monday') && SU.ADJ_SUN[r]) a = a.concat(SU.ADJ_SUN[r]);
    if (d === 'monday' && X.MON.rooms.ADJ_MON[r]) a = a.concat(X.MON.rooms.ADJ_MON[r]);
    /* The back staircase comes down in the kitchen, or by the boiler in the laundry room if the kitchen is locked.
       It appears whenever the front stairs can't be reached: the front room is locked, or the den and dining room both are. */
    if (d !== 'friday' && (this.isLocked('front') || (this.isLocked('den') && this.isLocked('dining')))) {
      /* The kitchen, or by the boiler if the kitchen is locked. If both are shut (only possible by Monday), it comes down in the dining room or the den. */
      var self = this, foot = ['kitchen', 'laundry', 'dining', 'den'].filter(function (x) { return !self.isLocked(x); })[0];
      if (r === foot) a.push('storage');
      if (r === 'storage') a.push(foot);
      /* With the den and the front room both shut, the computer room opens onto the kitchen by the pantry door. */
      if (this.isLocked('den') && !this.isLocked('kitchen')) { if (r === 'computer') a.push('kitchen'); if (r === 'kitchen') a.push('computer'); }
    }
    /* On Monday, if the laundry room, the den, and the dining room are all shut, the window over the sink opens onto the yard. */
    if (d === 'monday' && this.isLocked('laundry') && this.isLocked('den') && this.isLocked('dining')) {
      if (r === 'kitchen') a.push('yard'); if (r === 'yard') a.push('kitchen');
    }
    /* On Monday, with the den, the front room, and the kitchen all shut, the computer room's window opens onto the yard. */
    if (d === 'monday' && this.isLocked('den') && this.isLocked('front') && this.isLocked('kitchen')) {
      if (r === 'computer') a.push('yard'); if (r === 'yard') a.push('computer');
    }
    /* When the kitchen is locked, the yard joins the laundry room to the glass back door of the den and the side door of the dining room. */
    if (d !== 'friday' && this.isLocked('kitchen')) {
      if (r === 'laundry') a.push('den', 'dining');
      if (r === 'den' || r === 'dining') a.push('laundry');
    }
    return a;
  };
  P.walkLabel = function (from, to) {
    var l = (R[from].adjLabel && R[from].adjLabel[to]) || (from === 'front' && SR.ADJ_LABEL[to]) || X.MON.rooms.ADJ_LABEL[from + '>' + to];
    var outside = { garage: 1, yard: 1 };
    var feet = { kitchen: 1, laundry: 1, dining: 1, den: 1 };
    if (to === 'storage' && feet[from] && from !== 'front') l = 'Take the back staircase up';
    if (from === 'storage' && feet[to]) l = 'Take the back staircase down';
    if ((from === 'computer' && to === 'kitchen') || (from === 'kitchen' && to === 'computer')) l = 'Go through the pantry door';
    if (from === 'storage' && to === 'attic') l = 'Climb the ladder to the attic';
    if (this.isLocked('kitchen') && (from === 'laundry' || to === 'laundry') && R[from].adj.indexOf(to) < 0 && from !== 'storage' && to !== 'storage' && !outside[from] && !outside[to]) l = to === 'laundry' ? 'Go around by the yard to the laundry room' : 'Go around by the yard to ' + R[to].the;
    return l || 'Walk to ' + R[to].the;
  };
  P.usedHours = function () { return ({ sunday: X.SUN.scenes.DAY, monday: X.MON.scenes.DAY })[this.s.day] ? ({ sunday: X.SUN.scenes.DAY, monday: X.MON.scenes.DAY })[this.s.day].hours - this.s.hours : DAY.hours - this.s.hours; };
  /* Where Wren is during Saturday's day: at your side until 13:00, then packing in her room. */
  P.wrenRoom = function () {
    var s = this.s;
    if (s.day === 'friday' || s.phase !== 'house') return null;
    if (s.day === 'monday') return s.loc; // before dawn she stays with you
    var at = s.day === 'sunday' ? X.SUN.scenes.DAY.wrenSister : DAY.wrenSister;
    if (this.usedHours() < at) return s.loc;
    return this.isLocked('sister') ? this.wrenKitchen() : 'sister';
  };
  P.wrenHere = function () { return this.wrenRoom() === this.s.loc && !R[this.s.loc].hub; };
  P.wrenKitchen = function () { return this.isLocked('kitchen') ? 'laundry' : 'kitchen'; };
  P.settled = function (r) {
    var s = this.s, room = R[r];
    if (room.hub) return true;
    if (!s.easy[r] || !s.held[r]) return false;
    return room.objects.every(function (o) { return s.objs[o] !== 'room'; });
  };
  P.engage = function (r) { var d = this.s.day; if (d === 'saturday') this.s.sat.engaged[r] = true; else if (d === 'sunday') this.s.sun.engaged[r] = true; else if (d === 'monday') this.s.mon.engaged[r] = true; else this.s.engaged[r] = true; };
  P.mostAvoided2 = function () {
    var s = this.s, self = this, best = null;
    X.SAT_TIES.forEach(function (r) { if (self.isLocked(r)) return; if (best === null || s.p[r] > s.p[best]) best = r; });
    return best;
  };

  /* ---------- Friday's end leads into Saturday morning ---------- */

  P.startSaturday = function () {
    var s = this.s, M = SC.morning, home = this.wrenKitchen();
    s.day = 'saturday'; s.hours = DAY.hours; s.loc = home;
    s.phase = 'satMorning'; this.mark();
    this.say('p', M[home]);
    var l = this.pick(SW.morning); this.say('speech', l.text);
  };
  P.satMorning = function (arg) {
    var s = this.s, M = SC.morning, c = M.choices[arg], self = this;
    this.say('p', c.text); this.wfx(c.fx);
    M.rules.forEach(function (t) { self.say('sys', t); });
    s.phase = 'house';
    this.say('time', this.clock());
    this.enter(s.loc);
  };

  /* ---------- Saturday hooks inside the house ---------- */

  P.satLeave = function (prev) {
    var s = this.s, S = s.sat;
    if (prev !== 'sister' || this.wrenRoom() !== 'sister') return;
    if (!S.actedInSister && !S.leftHer) { S.leftHer = true; this.say('echo', SW.leftHer); this.wfx({ hurt: 1 }); }
  };
  P.satEnter = function (r) {
    var s = this.s, S = s.sat;
    S.entered[r] = true;
    if (SR.DAYLIGHT[r] && !S.daylight) S.daylight = {};
    if (SR.DAYLIGHT[r] && !S.daylight[r]) { S.daylight[r] = true; this.say('p', SR.DAYLIGHT[r]); }
    if (r === 'sister') S.actedInSister = false;
    if (r === 'sister' && this.wrenRoom() === 'sister') {
      S.visitedSister = true;
      if (S.leftHer && !S.cameBack) { S.cameBack = true; this.wfx({ hurt: -1 }); this.say('echo', 'Wren looks up when you come back in, and moves a box so there\'s room.'); }
      else { var l = this.pick(SW.sister); if (l) this.say('speech', l.text); }
    }
    if (r === 'mother' && s.w.distance <= 3 && !S.mirror) { S.mirror = true; this.say('echo', R.mother.mirror); }
  };
  P.wrenRemarks = function (r) {
    if (!this.wrenHere()) return;
    var W = ({ sunday: X.SUN.wren, monday: X.MON.wren })[this.s.day] || SW;
    var l = this.pick(W.room[r] || []) || this.pick(W.extra);
    if (l) this.say('speech', l.text);
  };
  P.wrenOpinion = function (o) {
    var op = SW.opinion[o] || X.SUN.wren.opinion[o] || X.MON.wren.opinion[o];
    if (!this.wrenHere() || !op) return;
    this.say('speech', op);
  };

  /* ---------- Saturday afternoon: sit with Wren in her room ---------- */

  P.satHouseChoices = function (add, cost) {
    var s = this.s;
    if (s.loc === 'sister' && this.usedHours() >= DAY.wrenSister && this.wrenRoom() === 'sister' && !s.sat.withWren) add('sitwith', 'Sit with her', 'here', { cost: cost });
  };
  P.sitWith = function () {
    var s = this.s, WW = X.SUN.wren.withWren;
    this.spend(); s.sat.withWren = true; this.engage('sister');
    this.say('p', WW.open);
    s.phase = 'withWren';
  };
  P.withWrenReply = function (arg) {
    var s = this.s, WW = X.SUN.wren.withWren, o = WW.full.concat(WW.short).filter(function (x) { return x.id === arg; })[0];
    if (o.say) this.say('say', o.say);
    this.say('speech', o.reply);
    this.wfx(o.fx); if (o.curious) s.curious += o.curious;
    this.say('p', WW.face);
    s.phase = 'house';
    this.satAfter();
  };
  P.emptyHole = function () {
    var s = this.s, self = this, back = 0, gentle = s.w.distance <= 5;
    this.fragment('hole');
    Object.keys(SR.RETURNS).forEach(function (t) {
      if (s.thoughts[t] === 'push') { back++; self.say('thought', SR.RETURNS[t][gentle ? 'gentle' : 'sharp']); s.thoughts[t] = 'returned'; }
    });
    if (!back) this.say('p', SR.HOLE_EMPTY);
  };
  /* After any Saturday command in the house: the clock may call in the neighbor, the phone, or the end of the day. */
  P.satAfter = function () {
    var s = this.s;
    if (s.phase !== 'house') return;
    if (s.hours <= 0 && s.holding) {
      this.say('p', 'The daylight goes while you stand there. You put ' + O[s.holding].name + ' back.');
      s.holding = null; s.pending = null;
    }
    if (s.holding) return;
    var used = this.usedHours();
    if (used >= DAY.neighborAt && !s.sat.neighbor) return this.startNeighbor();
    if (used >= DAY.callAt && !s.sat.call) return this.startCall();
    if (s.hours <= 0) return this.endDay();
  };
  P.stopDay = function () {
    if (this.s.day === 'sunday') return this.sunStop();
    this.say('p', SC.stop.text);
    this.s.sat.stopping = true;
    this.endDay();
  };
  P.resumeDay = function () {
    var s = this.s;
    if (s.sat.stopping || s.hours <= 0) return this.endDay();
    s.phase = 'house';
    this.say('room', R[s.loc].name);
    this.satAfter();
  };
  P.endDay = function () {
    var s = this.s;
    s.sat.stopping = true;
    if (!s.sat.neighbor) return this.startNeighbor();
    if (!s.sat.call) return this.startCall();
    this.evening();
  };

  /* ---------- the neighbor ---------- */

  P.startNeighbor = function () {
    var s = this.s, N = SC.neighbor;
    s.phase = 'neighbor'; s.sat.neighbor = true; this.mark();
    s.loc = this.isLocked('laundry') ? 'front' : 'laundry';
    this.say('p', this.isLocked('laundry') ? N.knockFront : N.knock);
    this.say('other', N.line);
    this.say('p', N.wren);
  };
  P.neighborReply = function (arg) {
    var N = SC.neighbor, o = N.full.concat(N.short).filter(function (x) { return x.id === arg; })[0];
    if (o.say) this.say('say', o.say);
    this.say('p', o.reply);
    this.wfx(o.fx);
    this.card(N.card);
    var l = this.pick(SW.afterNeighbor); if (l) this.say('speech', l.text);
    this.resumeDay();
  };

  /* ---------- her brother's call ---------- */

  P.startCall = function () {
    var s = this.s, C = SC.call;
    s.phase = 'call'; s.sat.call = true; this.mark();
    this.say('p', C.ring);
    this.say('other', C.hello);
    this.say('p', C.crackle);
    this.say('other', C.rest);
  };
  P.callReply = function (arg) {
    var C = SC.call, o = C.full.concat(C.short).filter(function (x) { return x.id === arg; })[0];
    if (o.say) this.say('say', o.say);
    this.say('p', o.reply);
    this.wfx(o.fx);
    this.card(o.card);
    this.resumeDay();
  };

  /* ---------- the evening, the night's pressure, and the warning ---------- */

  P.evening = function () {
    var s = this.s, E = SC.evening;
    s.phase = 'evening'; s.hours = 0; this.mark();
    this.say('p', this.isLocked('den') ? E.step : E.den);
  };
  P.eveningChoice = function (arg) {
    var s = this.s, E = SC.evening, c = E.choices[arg], step = this.isLocked('den'), self = this;
    this.say('p', step && c.stepText ? c.stepText : c.text);
    this.wfx(c.fx);
    if (arg === 'quiet' && !step) this.press('den', PRESS.hold);
    if (!s.sat.visitedSister) { this.say('p', E.hurtSkip); this.wfx({ hurt: 1 }); }
    X.SAT_ORDER.forEach(function (r) {
      if (self.isLocked(r) || self.settled(r)) return;
      if (!s.sat.entered[r]) self.press(r, PRESS.unentered);
      else if (!s.sat.engaged[r]) self.press(r, PRESS.idle);
    });
    if (s.cards.length >= 12) this.wfx(WREN.FX.cards);
    s.sat.warn = this.mostAvoided2();
    this.say('echo', E.warn, { the: R[s.sat.warn].the });
    s.phase = 'lh2boot';
  };

  /* ---------- Lantern Hollow, night two ---------- */

  P.keeperStart = function () {
    var s = this.s;
    this.lines(SH.boot.lines);
    s.phase = 'keeper'; this.mark();
    this.lines(SH.keeper.lines);
    var l = this.pick(SW.hollow); if (l) this.say('wren', l.text);
  };
  P.keeper = function (verb) {
    var s = this.s, k = s.sat.keeper;
    if (verb === 'turtle') { k.turtle = true; this.say('p', SH.turtle.text); }
    else if (verb === 'rules') { k.rules = true; this.lines(SH.rules.lines); }
    else if (verb === 'noa') { k.noa = true; this.lines(SH.noa.lines); }
    else if (verb === 'knock') this.say('p', SH.knock[k.knock++].text);
    else if (verb === 'lantern') { k.lantern = true; this.say('p', SH.lantern.text); }
    else if (verb === 'wait') this.say('p', SH.wait[k.wait++]);
    if (k.lantern && k.turtle && k.wait >= 1) {
      this.lines(SH.solved);
      this.card(SH.card);
      s.sat.lens = true;
      s.phase = 'keeperDone';
    }
  };
  P.keeperSave = function () {
    var s = this.s, N = SC.night;
    this.say('p', SC.sleep.lines);
    if (s.sat.entered.mother) this.fragment('nightmare'); else this.say('p', SC.sleep.plain);
    s.phase = 'night2'; this.mark();
    this.say('p', N.wake);
    this.say('p', N[this.wrenKitchen()]);
  };
  P.night2 = function (verb, arg) {
    var s = this.s, N = SC.night, nt = s.sat.night, l, o;
    if (verb === 'n2') {
      nt.choice = arg;
      this.say('p', N.choices[arg].text); this.wfx(N.choices[arg].fx);
      if (arg === 'leave') { nt.beat = 2; return; }
      l = this.pick(SW.night); this.say('speech', l.text); nt.hard = !!l.hard; nt.beat = 1;
      return;
    }
    if (verb === 's2') {
      o = N.reply.full.concat(N.reply.short).filter(function (x) { return x.id === arg; })[0];
      if (o.say) this.say('say', o.say); else this.say('p', N.reply.hush);
      this.wfx(o.fx);
      l = this.pick(SW.close); this.say('speech', l.text);
      nt.beat = 2;
      return;
    }
    this.say('p', nt.choice === 'leave' ? N.sleptAlone : N.slept);
    this.sunday();
  };

  /* ---------- Sunday, 07:12: the second lock ---------- */

  P.sunday = function () {
    var s = this.s, U = SC.sunday;
    s.lock2 = this.mostAvoided2();
    s.locks.push(s.lock2);
    this.wfx(WREN.FX.lock);
    s.phase = 'sunday'; this.mark();
    this.say('p', SR.LOCKED2[s.lock2]);
    this.say('p', U.note, { note: SR.SECOND_NOTES[s.lock2] });
    this.say('p', U.look);
  };
  P.sundayAct = function (verb) {
    var s = this.s, U = SC.sunday;
    if (verb === 'lens') { s.sat.lensUsed.second = true; this.say('p', U.lens.text); this.card(U.lens.card); return; }
    if (verb === 'lensFri') { s.sat.lensUsed.friday = true; this.say('p', U.lensFri.text); return; }
    s.questions.push('Who locked the doors?');
    this.say('sys', U.question);
    this.say('sys', 'Two days left. ' + this.boxLine());
    this.say('p', U.beep);
    this.say('hh', U.end);
    s.phase = 'satEnd';
  };

  /* ---------- choices for Saturday's phases ---------- */

  P.satChoices = function (add) {
    var s = this.s, S = s.sat, self = this, set, rs;
    switch (s.phase) {
      case 'friEnd': add('continue', SC.friEnd.label, 'go'); return true;
      case 'withWren': {
        var WW = X.SUN.wren.withWren;
        (this.voiceShrinks(false, 'sister') ? WW.short : WW.full).forEach(function (o) { add('ww:' + o.id, o.label, 'say'); });
        return true;
      }
      case 'satMorning':
        ['drink', 'take'].forEach(function (k) { add('m:' + k, SC.morning.choices[k].label, 'say'); });
        return true;
      case 'neighbor':
        set = this.voiceShrinks(false) ? SC.neighbor.short : SC.neighbor.full;
        set.forEach(function (o) { add('nb:' + o.id, o.label, 'say'); });
        return true;
      case 'call':
        set = this.voiceShrinks(false) ? SC.call.short : SC.call.full;
        set.forEach(function (o) { add('call:' + o.id, o.label, 'say'); });
        return true;
      case 'evening': {
        var step = this.isLocked('den'), E = SC.evening.choices;
        add('ev:quiet', step ? E.quiet.step : E.quiet.label, 'say');
        if (!step) add('ev:watch', E.watch.label, 'say');
        add('ev:early', E.early.label, 'say');
        return true;
      }
      case 'lh2boot': add('plug2', 'Plug in the link cable', 'go'); return true;
      case 'keeper': {
        var k = S.keeper;
        if (!k.turtle) add('turtle', SH.turtle.label, 'here');
        if (!k.rules) add('rules', SH.rules.label, 'here');
        if (!k.noa) add('noa', SH.noa.label, 'here');
        if (k.knock < SH.knock.length) add('knock', SH.knock[k.knock].label, 'here');
        if (!k.lantern) add('lantern', SH.lantern.label, 'here');
        if (k.lantern && k.wait < SH.wait.length) add('wait', SH.waitLabel, 'here');
        return true;
      }
      case 'keeperDone': add('save2', SH.save.label, 'go'); return true;
      case 'night2':
        if (S.night.beat === 0) ['sit', 'leave'].forEach(function (k) { add('n2:' + k, SC.night.choices[k].label, 'say'); });
        else if (S.night.beat === 1) {
          rs = this.voiceShrinks(S.night.hard, this.wrenKitchen()) ? SC.night.reply.short : SC.night.reply.full;
          rs.forEach(function (o) { add('s2:' + o.id, o.label, 'say'); });
        } else add('bed2', SC.night.bed.label, 'go');
        return true;
      case 'sunday':
        if (!S.lensUsed.second) add('lens', SC.sunday.lens.label, 'here');
        if (!S.lensUsed.friday) add('lensFri', SC.sunday.lensFri.label, 'here');
        add('go', SC.sunday.go.label, 'go');
        return true;
    }
    return false;
  };

  /* Route a command in one of Saturday's phases. Returns true if handled. */
  P.satAct = function (verb, arg) {
    switch (this.s.phase) {
      case 'friEnd': this.startSaturday(); return true;
      case 'withWren': this.withWrenReply(arg); return true;
      case 'satMorning': this.satMorning(arg); return true;
      case 'neighbor': this.neighborReply(arg); return true;
      case 'call': this.callReply(arg); return true;
      case 'evening': this.eveningChoice(arg); return true;
      case 'lh2boot': this.keeperStart(); return true;
      case 'keeper': this.keeper(verb); return true;
      case 'keeperDone': this.keeperSave(); return true;
      case 'night2': this.night2(verb, arg); return true;
      case 'sunday': this.sundayAct(verb); return true;
    }
    return false;
  };

  /* Stamp, heading, and scene for Saturday's phases. */
  P.satView = function () {
    var s = this.s, ph = s.phase;
    switch (ph) {
      case 'satMorning': return [SC.morning.stamp, SC.morning.heading, this.wrenKitchen() + 'Day'];
      case 'withWren': return [this.clock(), 'Her room', 'sister'];
      case 'neighbor': return [SC.neighbor.stamp, SC.neighbor.heading, this.isLocked('laundry') ? 'front' : 'laundry'];
      case 'call': return [SC.call.stamp, SC.call.heading, s.loc];
      case 'evening': return [SC.evening.stamp, SC.evening.heading, this.isLocked('den') ? 'step' : 'denEvening'];
      case 'lh2boot': return [SC.evening.stamp, 'Upstairs', 'storage'];
      case 'keeper': case 'keeperDone': return [SH.keeper.stamp, SH.keeper.heading, 'lighthouse'];
      case 'night2': return [SC.night.stamp, SC.night.heading, 'kitchenNight'];
      case 'sunday': return [SC.sunday.stamp, SC.sunday.heading, 'morning'];
    }
    return null;
  };
};

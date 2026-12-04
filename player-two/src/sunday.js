/* Player Two: Sunday rules, mixed into the Game from engine.js.
   Sunday runs from Saturday's CONTINUE? to the third lock before dawn on Monday. No DOM, deterministic. */
'use strict';

module.exports = function (Game, X) {
  var R = X.R, O = X.O, T = X.T, PRESS = X.PRESS, WREN = X.WREN;
  var SU = X.SUN.rooms, SS = X.SUN.scenes, SH = X.SUN.hollow, SW = X.SUN.wren, DAY = SS.DAY;
  var SAT_SECOND = X.SAT.rooms.SECOND_NOTES;
  var P = Game.prototype;
  var LOCKABLE = X.SAT_ORDER; // her own room and the attic never lock

  P.heavyNow = function () { return this.s.day === 'sunday' && this.s.sun.heavy === true; };
  P.canAnswer = function (th) { return (this.s.day === 'sunday' || this.s.day === 'monday') && !!X.ANS[th]; };
  P.loudHere = function () { return this.s.p[this.s.loc] >= X.VOICE_AT; };
  /* The closer look an object offers right now, if any. Fear doesn't wonder: a loud room hides it. */
  P.lookFor = function (k) {
    var s = this.s;
    if ((s.day !== 'sunday' && s.day !== 'monday') || !k || this.loudHere() || s.sun.looked[k]) return null;
    return (O[k] && O[k].look) || SU.LOOKS[k] || null;
  };
  P.lookCloser = function (k) {
    var s = this.s, lk = k ? this.lookFor(k) : R[s.loc].look;
    s.sun.looked[k || s.loc] = true; if (s.day === 'monday' && !k) s.mon.looked[s.loc] = true; s.curious++;
    this.say('p', lk.text);
    this.card(lk.card);
  };
  /* Rooms that share a door with the given room, whichever side the door is listed on. */
  P.touches = function (a, b) { return this.rawAdj(a).indexOf(b) >= 0 || this.rawAdj(b).indexOf(a) >= 0; };
  P.mostAvoided3 = function () {
    var s = this.s, self = this, best = null;
    X.SAT_TIES.forEach(function (r) {
      if (self.isLocked(r) || r === s.sun.freed) return;
      if (best === null || s.p[r] > s.p[best]) best = r;
    });
    return best;
  };

  /* ---------- Saturday's end leads into Sunday morning ---------- */

  P.startSunday = function () {
    var s = this.s, M = SS.morning, home = this.wrenKitchen();
    s.day = 'sunday'; s.hours = DAY.hours; s.loc = home;
    s.phase = 'sunMorning'; this.mark();
    this.say('p', M.wake);
    this.say('p', M[home]);
    var l = this.pick(SW.morning); this.say('speech', l.text);
  };
  P.sunMorning = function (arg) {
    var s = this.s, M = SS.morning, c = M.choices[arg], self = this;
    this.say('p', c.text); this.wfx(c.fx);
    M.rules.forEach(function (t) { self.say('sys', t); });
    if (this.maxPressure() >= X.VOICE_AT || s.w.distance >= 8) { s.sun.heavy = true; this.say('echo', M.heavy); }
    s.phase = 'house';
    this.say('time', this.clock());
    this.enter(s.loc);
  };

  /* ---------- Sunday hooks inside the house ---------- */

  P.sunLeave = function () {};
  P.sunEnter = function (r) {
    var s = this.s, U = s.sun;
    U.entered[r] = true;
    if (r === 'attic' && !U.attic && this.wrenRoom() === 'attic') { U.attic = true; this.say('speech', SS.attic.first); }
    if (r === 'sister' && this.wrenRoom() === 'sister' && !U.visitedSister) {
      U.visitedSister = true;
      var l = this.pick(SW.sister); if (l) this.say('speech', l.text);
    }
    if (r === 'sister' && !U.acts.sister && this.usedHours() < SU.ACTS.sister.late && !U.vanityHint) { U.vanityHint = true; this.say('p', SS.sister.early); }
  };
  P.sunHouseChoices = function (add, cost) {
    var s = this.s, r = s.loc, U = s.sun, room = R[r], act = SU.ACTS[r];
    if (room.look && s.held[r] && !U.looked[r] && !this.loudHere()) add('looked', room.look.label, 'here', { note: 'free' });
    if (act && !U.acts[r]) {
      var early = act.late && this.usedHours() < act.late;
      add('act', act.label, 'here', early ? { disabled: true, note: act.lateNote } : { cost: cost });
    }
    if (s.lock2 && this.isLocked(s.lock2) && U.answered >= 2 && this.touches(r, s.lock2)) {
      add('note2', this.fmt(SS.note2.label, { short: R[s.lock2].short }), 'here', { cost: cost });
    }
  };
  P.sunRoomAct = function (r) {
    var s = this.s, act = SU.ACTS[r], self = this;
    this.spend(); s.sun.acts[r] = true; this.engage(r);
    if (r === 'brother') {
      if (!s.held.brother) { this.say('p', act.unread); s.held.brother = true; }
      this.say('p', act.text);
      act.note.forEach(function (t) { self.say('mine', t); });
      this.say('p', act.after);
      this.card(act.card);
      act.fragments.forEach(function (f) { self.fragment(f); });
      this.press(r, PRESS.hard); this.wfx(WREN.FX.hard);
      this.wrenRemarks(r);
      return this.dayAfter();
    }
    /* the vanity */
    this.say('p', act.text);
    this.fragment(act.fragment);
    this.press(r, PRESS.hard);
    s.phase = 'vanity';
  };
  P.vanityChoice = function (arg) {
    var s = this.s, v = SU.VANITY[arg];
    s.sun.vanity = arg;
    this.say('p', v.text); this.wfx(v.fx);
    s.phase = 'house';
    this.dayAfter();
  };
  P.answerNote2 = function () {
    var s = this.s, r2 = s.lock2, N = SS.note2;
    this.spend();
    this.say('p', N.text, { short: R[r2].short, note: SAT_SECOND[r2] });
    this.say('p', N.then);
    this.say('say', SU.NOTE2_ANSWERS[r2]);
    this.say('p', N.open);
    this.card(N.card);
    s.locks = s.locks.filter(function (x) { return x !== r2; });
    s.sun.freed = r2;
    this.press(r2, PRESS.note); this.wfx({ distance: -1, hope: 1 });
  };

  /* ---------- the questionnaire, answered again at 34 ---------- */

  P.quizVal = function (key) { var v = this.s.quiz[key]; return v ? v : SS.quiz.blank; };
  P.startQuiz = function () {
    var s = this.s, Q = SS.quiz;
    s.phase = 'quiz34'; s.sun.quizI = 0;
    this.say('hh', Q.name.ask);
    this.say('p', Q.name.text);
    this.say('hh', Q.questions[0].ask + ' · AT 14: ' + this.quizVal(Q.questions[0].key));
  };
  P.quizOptions = function () {
    var q = SS.quiz.questions[this.s.sun.quizI];
    return this.voiceShrinks(false, 'attic') && q.short ? q.short : q.full;
  };
  P.quizAnswer = function (arg) {
    var s = this.s, Q = SS.quiz, q = Q.questions[s.sun.quizI], o = this.quizOptions().filter(function (x) { return x.id === arg; })[0];
    if (o.v) this.say('p', s.quiz[q.key] === o.v ? q.same : q.diff, { v: o.v });
    else this.say('p', o.text);
    s.sun.quiz[q.key] = o.v || o.id;
    if (o.curious) s.curious += o.curious;
    if (o.fx) this.wfx(o.fx);
    s.sun.quizI++;
    if (s.sun.quizI < Q.questions.length) {
      var n = Q.questions[s.sun.quizI];
      this.say('hh', n.ask + ' · AT 14: ' + this.quizVal(n.key));
      return;
    }
    this.say('p', Q.done);
    this.card(Q.card);
    s.phase = 'house';
    this.spend(); this.engage(s.loc); this.press(s.loc, PRESS.stay);
    this.dayAfter();
  };

  /* ---------- the day's clock ---------- */

  P.sunAfter = function () {
    var s = this.s;
    if (s.phase !== 'house') return;
    if (s.hours <= 0 && s.holding) {
      this.say('p', 'The daylight goes while you stand there. You set ' + O[s.holding].name + ' down where it was.');
      s.holding = null; s.pending = null;
    }
    if (s.holding) return;
    if (this.usedHours() >= DAY.agentAt && !s.sun.agent) { s.sun.agent = true; this.say('p', SS.agent); }
    if (s.hours <= 0 || s.sun.stopping) this.sunEvening();
  };
  P.sunStop = function () {
    this.say('p', SS.stop.text);
    this.s.sun.stopping = true;
    if (!this.s.sun.agent) { this.s.sun.agent = true; this.say('p', SS.agent); }
    this.sunEvening();
  };

  /* ---------- the evening, the night's pressure, and the warning ---------- */

  P.sunEvening = function () {
    var s = this.s, E = SS.evening;
    s.phase = 'sunEvening'; s.hours = 0; this.mark();
    this.say('p', this.isLocked('den') ? E.step : E.den);
  };
  P.sunEveningChoice = function (arg) {
    var s = this.s, E = SS.evening, c = E.choices[arg], step = this.isLocked('den'), self = this;
    this.say('p', step && c.stepText ? c.stepText : c.text);
    this.wfx(c.fx);
    if (!s.sun.visitedSister && !this.isLocked('sister')) { this.say('p', E.hurtSkip); this.wfx({ hurt: 1 }); }
    s.questions.push('Who is Wren?');
    this.say('sys', E.question);
    this.say('speech', E.wrenSays);
    LOCKABLE.forEach(function (r) {
      if (self.isLocked(r) || self.settled(r)) return;
      if (!s.sun.entered[r]) self.press(r, PRESS.unentered);
      else if (!s.sun.engaged[r]) self.press(r, PRESS.idle);
    });
    if (s.cards.length >= 18) this.wfx(WREN.FX.cards);
    s.sun.warn = this.mostAvoided3();
    this.say('echo', E.warn, { the: R[s.sun.warn].the });
    s.phase = 'lh3boot';
  };

  /* ---------- Lantern Hollow, night three: the Swapped Coats ---------- */

  P.coatsStart = function () {
    var s = this.s;
    this.lines(SH.boot.lines);
    s.phase = 'coats'; this.mark();
    this.lines(SH.coats.lines);
    if (s.curious >= 3) this.say('p', SH.coats.cocoon);
    var l = this.pick(SW.hollow); if (l) this.say('wren', l.text);
  };
  P.coats = function (verb) {
    var s = this.s, k = s.sun.coats;
    if (verb === 'tags') { k.tags = true; this.say('p', SH.tags.text); }
    else if (verb === 'teacher') { k.teacher = true; this.lines(SH.teacher.lines); }
    else if (verb === 'fox') { k.fox = true; this.say('p', SH.fox.text); this.card(SH.fox.card); }
    else if (verb === 'kneel') { k.kneel = true; this.say('p', SH.kneel.text); }
    else if (verb === 'ask') { k.ask = true; this.say('p', SH.ask.text); }
    else if (verb === 'wait') this.say('p', SH.wait[k.wait++]);
    if (k.kneel && k.ask && k.wait >= 1) {
      this.lines(SH.solved);
      this.card(SH.card);
      s.sun.question = true;
      s.phase = 'coatsDone';
    }
  };
  P.coatsSave = function () {
    var s = this.s, D = SS.dream;
    this.say('p', SS.sleep.lines);
    s.phase = 'dream'; this.mark();
    this.lines(D.lines);
  };
  P.dreamChoice = function (arg) {
    var s = this.s, c = SS.dream.choices[arg];
    s.sun.door = arg;
    this.say('p', c.text); this.wfx(c.fx);
    this.say('p', SS.dream.wake);
    s.phase = 'night3'; this.mark();
    this.say('p', SS.night[this.wrenKitchen()]);
  };

  /* ---------- Monday, 02:00 ---------- */

  P.night3 = function (verb, arg) {
    var s = this.s, N = SS.night, nt = s.sun.night, l, o;
    if (verb === 'n3') {
      nt.choice = arg;
      this.say('p', N.choices[arg].text); this.wfx(N.choices[arg].fx);
      nt.beat = arg === 'leave' ? 2 : 1;
      return;
    }
    if (verb === 's3') {
      o = N.ask.full.concat(N.ask.short).filter(function (x) { return x.id === arg; })[0];
      if (o.say) this.say('say', o.say); else this.say('p', N.ask.hush);
      this.wfx(o.fx);
      if (o.asks) { s.sun.asked = true; l = this.pick(SW.deep); nt.hard = !!l.hard; }
      else l = this.pick(SW.plain);
      this.say('speech', l.text);
      l = this.pick(SW.close); this.say('speech', l.text);
      nt.beat = 2;
      return;
    }
    this.say('p', nt.choice === 'leave' ? N.sleptAlone : N.slept);
    this.lock3();
  };

  /* ---------- Monday, 04:30: the third lock ---------- */

  P.lock3 = function () {
    var s = this.s, L = SS.lock3, r3 = this.mostAvoided3();
    s.sun.lock3 = r3; s.locks.push(r3);
    this.wfx(WREN.FX.lock);
    s.phase = 'lock3'; this.mark();
    this.say('p', SU.LOCKED3[r3]);
    if (s.sun.freed) this.say('p', L.freed);
    this.say('p', L.note, { note: SU.THIRD_NOTES[r3] });
    this.say('p', L.know);
  };
  P.lock3Act = function (verb) {
    var s = this.s, L = SS.lock3;
    if (verb === 'lens3') { s.sun.lensUsed = true; this.say('p', L.lens.text); this.card(L.lens.card); return; }
    this.say('p', L.garage);
    this.say('sys', L.left + this.boxLine());
    this.say('p', L.beep);
    this.say('hh', L.end);
    s.phase = 'sunEnd';
  };

  /* ---------- choices, routing, and the view for Sunday's phases ---------- */

  P.sunChoices = function (add) {
    var s = this.s, U = s.sun, self = this, set;
    switch (s.phase) {
      case 'satEnd': add('continue', SS.satEnd.label, 'go'); return true;
      case 'sunMorning':
        ['drink', 'take'].forEach(function (k) { add('m3:' + k, SS.morning.choices[k].label, 'say'); });
        return true;
      case 'quiz34':
        this.quizOptions().forEach(function (o) { add('qz:' + o.id, o.label, 'say'); });
        return true;
      case 'vanity':
        ['back', 'try'].forEach(function (k) { add('van:' + k, SU.VANITY[k].label, 'here'); });
        return true;
      case 'sunEvening': {
        var step = this.isLocked('den'), E = SS.evening.choices;
        add('ev3:board', step ? E.board.step : E.board.label, 'say');
        add('ev3:play', E.play.label, 'say');
        add('ev3:early', E.early.label, 'say');
        return true;
      }
      case 'lh3boot': add('plug3', 'Plug in the link cable', 'go'); return true;
      case 'coats': {
        var k = U.coats;
        if (!k.tags) add('tags', SH.tags.label, 'here');
        if (!k.teacher) add('teacher', SH.teacher.label, 'here');
        if (!k.fox) add('fox', SH.fox.label, 'here');
        if (!k.kneel) add('kneel', SH.kneel.label, 'here');
        if (k.kneel && !k.ask) add('ask', SH.ask.label, 'here');
        if (k.ask && k.wait < SH.wait.length) add('wait', SH.waitLabel, 'here');
        return true;
      }
      case 'coatsDone': add('save3', SH.save.label, 'go'); return true;
      case 'dream':
        ['skirt', 'trousers', 'hall'].forEach(function (k) { add('door:' + k, SS.dream.choices[k].label, 'go'); });
        return true;
      case 'night3':
        if (U.night.beat === 0) ['sit', 'leave'].forEach(function (k) { add('n3:' + k, SS.night.choices[k].label, 'say'); });
        else if (U.night.beat === 1) {
          set = this.voiceShrinks(false, this.wrenKitchen()) ? SS.night.ask.short : SS.night.ask.full;
          set.forEach(function (o) { add('s3:' + o.id, o.label, 'say'); });
        } else add('bed3', SS.night.bed.label, 'go');
        return true;
      case 'lock3':
        if (!U.lensUsed) add('lens3', SS.lock3.lens.label, 'here');
        add('go3', SS.lock3.go.label, 'go');
        return true;
    }
    return false;
  };

  P.sunAct = function (verb, arg) {
    switch (this.s.phase) {
      case 'satEnd': this.startSunday(); return true;
      case 'sunMorning': this.sunMorning(arg); return true;
      case 'quiz34': this.quizAnswer(arg); return true;
      case 'vanity': this.vanityChoice(arg); return true;
      case 'sunEvening': this.sunEveningChoice(arg); return true;
      case 'lh3boot': this.coatsStart(); return true;
      case 'coats': this.coats(verb); return true;
      case 'coatsDone': this.coatsSave(); return true;
      case 'dream': this.dreamChoice(arg); return true;
      case 'night3': this.night3(verb, arg); return true;
      case 'lock3': this.lock3Act(verb); return true;
    }
    return false;
  };

  P.sunView = function () {
    var s = this.s;
    switch (s.phase) {
      case 'satEnd': return [X.SAT.scenes.sunday.stamp, X.SAT.scenes.sunday.heading, 'morning'];
      case 'sunMorning': return [SS.morning.stamp, SS.morning.heading, this.wrenKitchen() + 'Day'];
      case 'quiz34': return [this.clock(), 'The questionnaire', 'attic'];
      case 'vanity': return [this.clock(), 'The vanity', 'vanity'];
      case 'sunEvening': return [SS.evening.stamp, SS.evening.heading, this.isLocked('den') ? 'step' : 'denEvening'];
      case 'lh3boot': return [SS.evening.stamp, 'Upstairs', 'storage'];
      case 'coats': case 'coatsDone': return [SH.coats.stamp, SH.coats.heading, 'schoolyard'];
      case 'dream': return [SS.dream.stamp, SS.dream.heading, 'dream'];
      case 'night3': return [SS.night.stamp, SS.night.heading, 'kitchenNight'];
      case 'lock3': return [SS.lock3.stamp, SS.lock3.heading, 'dawn'];
    }
    return null;
  };
};

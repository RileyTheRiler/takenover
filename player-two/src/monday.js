/* Player Two: Monday rules, mixed into the Game from engine.js.
   Monday runs from Sunday's CONTINUE? at 04:30 to the van at nine and one of four endings. No DOM, deterministic. */
'use strict';

module.exports = function (Game, X) {
  var R = X.R, O = X.O, PRESS = X.PRESS, WREN = X.WREN;
  var MR = X.MON.rooms, MS = X.MON.scenes, MH = X.MON.hollow, MW = X.MON.wren, DAY = MS.DAY, B = MS.board;
  var P = Game.prototype;

  function listNames(a) { return a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + (a.length > 2 ? ',' : '') + ' and ' + a[a.length - 1]; }

  /* ---------- locks and keys ---------- */

  /* Whose hand wrote a lock: the first lock is her mother's; every lock after it is hers. */
  P.lockHand = function (r) { return r === this.s.lock ? 'mother' : 'hers'; };
  P.noteOn = function (r) {
    var s = this.s;
    if (r === s.lock2) return X.SAT.rooms.SECOND_NOTES[r];
    if (r === s.sun.lock3) return X.SUN.rooms.THIRD_NOTES[r];
    return 'LEAVE THIS ONE FOR ME.';
  };
  P.openLock = function (r, how) {
    var s = this.s;
    s.locks = s.locks.filter(function (x) { return x !== r; });
    s.mon.opened.push(r);
    this.press(r, PRESS.note);
    this.wfx({ distance: -1, hope: 1 });
    if (how) this.card(this.fmt(MR.KEYS[how].card, { short: R[r].short }));
  };
  P.monHouseChoices = function (add, cost) {
    var s = this.s, r = s.loc, room = R[r], self = this, U = s.mon;
    if (room.look && s.held[r] && !U.looked[r] && !s.sun.looked[r] && !this.loudHere()) add('looked', room.look.label, 'here', { note: 'free' });
    s.locks.forEach(function (l) {
      if (!self.touches(r, l)) return;
      var hand = self.lockHand(l), K = MR.KEYS[hand === 'mother' ? 'mother' : 'garden'], lab = self.fmt(K.label, { short: R[l].short });
      if (hand === 'mother') add('mkeys:' + l, lab, 'here', s.held.laundry ? { note: K.note } : { disabled: true, note: K.missing });
      else add('gkey:' + l, lab, 'here', { note: K.note });
    });
  };
  P.useKey = function (verb, l) {
    var s = this.s, K = MR.KEYS[verb === 'mkeys' ? 'mother' : 'garden'];
    this.say('p', K.text, { short: R[l].short, note: this.noteOn(l) });
    this.openLock(l, verb === 'mkeys' ? 'mother' : 'garden');
    this.monAfter();
  };

  /* ---------- Sunday's end leads into the garage ---------- */

  P.startMonday = function () {
    var s = this.s, G = MS.garage;
    s.day = 'monday'; s.hours = DAY.hours; s.loc = 'garage';
    s.entered.garage = true; s.held.garage = true; s.mon.entered.garage = true;
    s.phase = 'monGarage'; this.mark();
    this.lines(G.lines);
    s.mon.wrenUp = s.w.distance <= 3;
    this.say('speech', s.mon.wrenUp ? G.near : G.far);
  };
  P.monGarage = function (verb) {
    var s = this.s, G = MS.garage, L = MS.loft;
    if (verb === 'turn') { s.mon.turned = true; this.say('p', G.turn.text); this.card(G.turn.card); return; }
    s.phase = 'loft'; this.mark();
    this.say('p', L.desc);
    this.say('p', s.mon.wrenUp ? L.wrenUp : L.wrenDown);
  };

  /* ---------- the garage attic: the night of the split, in pieces ---------- */

  P.loftChoices = function (add) {
    var s = this.s, U = s.mon;
    if (U.piece) { add('lstay', MS.loft.stay, 'thought'); add('lpush', MS.loft.push, 'thought'); return; }
    MR.LOFT_ORDER.forEach(function (k) { if (!U.pieces[k]) add('loft:' + k, MR.LOFT[k].label, 'here'); });
    if (U.pieces.dust && !U.loftLook && s.w.distance < 8) add('lcloser', MS.loft.look.label, 'here', { note: 'free' });
    add('lplug', MS.loft.plug.label, 'go');
  };
  P.loftAct = function (verb, arg) {
    var s = this.s, U = s.mon, L;
    if (verb === 'loft') { L = MR.LOFT[arg]; U.piece = arg; U.pieces[arg] = 'open'; this.say('p', L.desc); this.say('thought', L.coming); return; }
    if (verb === 'lstay' || verb === 'lpush') {
      L = MR.LOFT[U.piece];
      if (verb === 'lstay') { this.say('p', L.stay); this.fragment(L.frag); U.pieces[U.piece] = 'stay'; this.wfx(WREN.FX.stay); }
      else { this.say('echo', L.push); U.pieces[U.piece] = 'push'; this.wfx(WREN.FX.push); }
      U.piece = null;
      return;
    }
    if (verb === 'lcloser') { U.loftLook = true; s.curious++; this.say('p', MS.loft.look.text); this.card(MS.loft.look.card); return; }
    /* plug in: the rest never comes */
    this.say('p', MS.loft.rest);
    this.card(MS.loft.restCard);
    this.lines(MH.boot.lines);
    s.phase = 'garden'; this.mark();
    this.lines(MH.garden.lines);
    if (s.curious >= 3) this.say('p', MH.garden.cocoon);
    var l = this.pick(MW.hollow); if (l) this.say('wren', l.text);
  };

  /* ---------- Lantern Hollow, night four: the Locked Garden ---------- */

  P.gardenChoices = function (add) {
    var k = this.s.mon.garden;
    ['gate', 'sign', 'gap', 'fox'].forEach(function (v) { if (!k[v]) add(v, MH[v].label, 'here'); });
    if (!k.sit) add('gsit', MH.sit.label, 'here');
    if (k.sit && !k.tell) add('tell', MH.tell.label, 'here');
    if (k.tell && k.wait < MH.wait.length) add('gwait', MH.waitLabel, 'here');
  };
  P.garden = function (verb) {
    var s = this.s, k = s.mon.garden;
    if (verb === 'gsit') { k.sit = true; this.say('p', MH.sit.text); }
    else if (verb === 'gwait') this.say('p', MH.wait[k.wait++]);
    else { k[verb] = true; this.say('p', MH[verb].text); if (MH[verb].card) this.card(MH[verb].card); }
    if (k.sit && k.tell && k.wait >= 1) {
      this.lines(MH.solved);
      this.card(MH.card);
      s.mon.key = true;
      s.phase = 'gardenDone';
    }
  };
  P.gardenSave = function () {
    var s = this.s, self = this;
    this.say('p', MH.save.lines);
    s.phase = 'house';
    this.say('time', this.clock());
    MS.rules.forEach(function (t) { self.say('sys', t); });
    this.enter('garage');
  };

  /* ---------- the last hours ---------- */

  P.monEnter = function (r) { this.s.mon.entered[r] = true; };
  P.monAfter = function () {
    var s = this.s;
    if (s.phase !== 'house') return;
    if (s.hours <= 0 && s.holding) {
      this.say('p', MS.dawnCuts, { it: O[s.holding].name });
      s.holding = null; s.pending = null;
    }
    if (s.holding) return;
    if (s.hours <= 0 || s.mon.stopping) this.balcony();
  };
  P.monStop = function () {
    this.say('p', MS.stop.text);
    this.s.mon.stopping = true;
    this.balcony();
  };

  /* ---------- first light: the balcony ---------- */

  P.balcony = function () {
    var s = this.s, Bc = MS.balcony, d = s.sun.door || 'hall';
    s.phase = 'balcony'; s.hours = 0; this.mark();
    this.say('p', Bc.lines);
    this.fragment('balcony');
    this.say(d === 'hall' ? 'speech' : 'p', Bc.dream[d]);
  };
  P.balconyIn = function (arg) {
    var s = this.s, Bc = MS.balcony, d = s.sun.door || 'hall';
    var ajar = d === 'hall' || (d === 'skirt' && arg === 'sister') || (d === 'trousers' && arg === 'brother');
    s.mon.balcony = arg;
    this.say('p', Bc.choices[arg].text);
    if (!ajar) this.say('p', Bc.stuck);
    if (this.isLocked(arg)) {
      this.say('p', Bc.inside);
      s.locks = s.locks.filter(function (x) { return x !== arg; });
      s.mon.opened.push(arg);
      this.card(this.fmt(Bc.insideCard, { short: R[arg].short }));
    }
    this.wfx({ closeness: 1 });
    s.phase = 'balconyDone';
  };

  /* ---------- the shed: the last door ---------- */

  P.shed = function () {
    var s = this.s, S = MS.shed;
    s.phase = 'shed'; this.mark();
    this.lines(S.lines);
    this.say('p', S.wren);
  };
  P.shedChoices = function (add) {
    var U = this.s.mon.shed, S = MS.shed;
    if (!U.wren) add('askin', S.askIn.label, 'say');
    if (!U.light) add('light', S.light.label, 'here');
    if (!U.drawings) add('drawings', S.drawings.label, 'here');
    if (U.drawings && !U.look && this.s.w.distance < 8) add('scloser', S.look.label, 'here', { note: 'free' });
    if (!U.tape) add('tape', S.tape.label, 'here');
    add('openboard', S.board.label, 'go');
  };
  P.shedAct = function (verb) {
    var s = this.s, U = s.mon.shed, S = MS.shed;
    if (verb === 'askin') { U.wren = true; this.say('p', s.w.hurt >= 7 ? S.askIn.slow : S.askIn.text); this.wfx({ closeness: 1, distance: -1, hurt: -1 }); return; }
    if (verb === 'light') { U.light = true; this.say('p', S.light.text); this.card(S.light.card); return; }
    if (verb === 'drawings') { U.drawings = true; this.say('p', S.drawings.text); this.card(S.drawings.card); return; }
    if (verb === 'scloser') { U.look = true; s.curious++; this.say('p', S.look.text); this.card(S.look.card); return; }
    if (verb === 'tape') { U.tape = true; this.say('p', S.tape.text); this.say('p', S.tape.after); this.card(S.tape.card); return; }
    this.openBoard();
  };

  /* ---------- the final deduction ---------- */

  P.openBoard = function () {
    var s = this.s;
    s.phase = 'board'; s.mon.qi = 0; this.mark();
    this.say('p', B.intro);
    s.questions.push('What is the missing girl\'s name?', 'Who is the missing girl?');
    this.say('sys', B.opens);
    this.say('speech', s.mon.shed.wren ? B.wrenIn : B.wrenOut);
    this.say('sys', B.pinHelp);
    this.say('hh', B.qs[0].ask);
  };
  /* Does this card truly answer the question? */
  P.answers = function (key, card) {
    return B.pins[key].some(function (p) { return card.indexOf(p) === 0; });
  };
  P.boardChoices = function (add) {
    var s = this.s, U = s.mon, q = B.qs[U.qi], tried = U.tried[q.key];
    s.cards.forEach(function (c, i) {
      if (tried[i] || U.pinned.indexOf(c) >= 0) return;
      add('pin:' + i, c, 'say');
    });
    add('pinnone', B.noneLabel, 'say');
  };
  P.pin = function (verb, arg) {
    var s = this.s, U = s.mon, q = B.qs[U.qi];
    if (verb === 'pin') {
      var c = s.cards[+arg];
      if (!this.answers(q.key, c)) { U.tried[q.key][arg] = true; this.say('pin', q.wrong, { card: c }); return; }
      U.pins[q.key] = c; U.pinned.push(c);
      this.say('pin', q.right, { card: c });
    } else this.say('p', q.none);
    U.qi++;
    if (U.qi < B.qs.length) { this.say('hh', B.qs[U.qi].ask); return; }
    s.phase = 'name2';
    this.say('hh', B.name.ask);
    this.say('p', B.name.text);
  };
  P.monName = function (n) {
    var s = this.s;
    var same = n.toLowerCase() === s.name.toLowerCase();
    s.mon.firstName = s.name; s.name = n; s.mon.named = n;
    this.say('p', B.name.typed);
    this.say('p', same ? B.name.same : B.name.other);
    this.card(B.name.card);
    this.lastQuestion();
  };
  P.lastQuestion = function () {
    this.s.phase = 'final';
    this.say('hh', B.last.ask);
  };
  P.evidenced = function () { var p = this.s.mon.pins; return !!(p.when && p.locked && p.wren); };

  /* ---------- the four endings ---------- */

  P.boxesText = function () {
    var b = this.s.boxes;
    if (!b.length) return MS.boxes.none;
    return listNames(['the handhelds'].concat(b.map(function (k) { return O[k].name; })));
  };
  P.finalAnswer = function (arg) {
    var s = this.s, U = s.mon, E = MS.endings, end;
    U.answer = arg;
    if (arg === 'girl') this.say('say', E.girl);
    if (arg === 'me' || arg === 'girl') end = this.evidenced() && U.named ? 'found' : 'almost';
    else if (arg === 'wren') end = 'wren';
    else end = 'unsolved';
    U.ending = end; U.beat = 0;
    var e = E[end];
    if (end === 'found') {
      this.say('say', e.say);
      this.say('p', e.poster);
      this.say('hh', e.closed);
      this.card(e.card);
      this.say('p', s.w.hurt >= 7 ? e.handSlow : e.hand);
    } else if (end === 'almost') {
      var v = this.almostKey();
      this.say('say', e.say);
      this.say('p', U.named ? e.named : e.unnamed);
      this.say('p', e.poster[v]);
      this.say('hh', e.closed);
      this.card(e.card[v]);
      this.say('speech', s.w.distance <= 4 ? e.wren[v].near : e.wren[v].far);
    } else if (end === 'wren') {
      this.say('say', e.say);
      this.say('hh', e.closed);
      this.card(e.card);
      this.say('p', e.wrenSays);
    } else {
      this.say('say', e[arg]);
      this.card(e.card);
      this.say('speech', e.wrenSays);
    }
    s.phase = 'ending';
  };
  /* Almost reads the name box: "named" if she typed a name, "blank" if she left it empty. */
  P.almostKey = function () { return this.s.mon.named ? 'named' : 'blank'; };
  /* Open a door the ending walks through if it is still locked, and say how. */
  P.endOpen = function (r, line) {
    var s = this.s;
    if (!this.isLocked(r)) return;
    s.locks = s.locks.filter(function (x) { return x !== r; });
    s.mon.opened.push(r);
    this.say('p', line);
  };
  P.endingBeat = function () {
    var s = this.s, U = s.mon, e = MS.endings[U.ending], b = e.beats[U.beat], x = { boxes: this.boxesText() }, self = this;
    var v = U.ending === 'almost' ? this.almostKey() : null;
    function V(t) { return t && typeof t === 'object' ? t[v] : t; }
    var text = V(b.text);
    if (b.doors) this.endOpen('front', V(b.doors));
    if (/THERE IS A TURTLE IN THE POND/.test(text)) this.endOpen('laundry', MS.laundryOpen);
    this.say('p', text, x);
    if (b.openAll && s.locks.length) {
      s.locks.slice().forEach(function (r) { s.locks = s.locks.filter(function (y) { return y !== r; }); U.opened.push(r); });
      this.say('p', b.openAll);
    }
    if (b.plank && s.held.front) this.say('p', b.plank);
    if (b.mirror) { this.say('p', U.balcony === 'brother' ? b.brother : b.sister); this.say('p', b.mirror); }
    if (b.vanity && b.mirror && s.sun.vanity) this.say('p', b.vanity[s.sun.vanity]);
    if (b.go) { if (s.w.closeness >= 6) this.say('p', b.hug); this.say('p', b.go); }
    if (b.van) this.say('p', b.vanNoKeys && !s.held.laundry ? b.vanNoKeys : V(b.van));
    if (b.train) this.say('p', V(b.train));
    if (b.vanity && !b.mirror && s.sun.vanity) this.say('p', b.vanity[s.sun.vanity]);
    if (b.moth) this.say('p', b.moth);
    U.beat++;
    if (U.beat >= e.beats.length) { this.say('hh', V(b.end)); s.ended = true; }
  };

  /* ---------- choices, routing, and the view for Monday's phases ---------- */

  P.monChoices = function (add) {
    var s = this.s, U = s.mon, self = this;
    switch (s.phase) {
      case 'sunEnd': add('continue', MS.sunEnd.label, 'go'); return true;
      case 'monGarage':
        if (!U.turned) add('turn', MS.garage.turn.label, 'here', { note: 'free' });
        add('climb', MS.garage.climb.label, 'go');
        return true;
      case 'loft': this.loftChoices(add); return true;
      case 'garden': this.gardenChoices(add); return true;
      case 'gardenDone': add('gsave', MH.save.label, 'go'); return true;
      case 'balcony':
        ['sister', 'brother'].forEach(function (k) { add('in:' + k, MS.balcony.choices[k].label, 'go'); });
        return true;
      case 'balconyDone': add('toshed', MS.balcony.down.label, 'go'); return true;
      case 'shed': this.shedChoices(add); return true;
      case 'board': this.boardChoices(add); return true;
      case 'name2': add('skipname', B.name.skip.label, 'say'); return true;
      case 'final':
        Object.keys(B.last.choices).forEach(function (k) { add('who:' + k, B.last.choices[k], 'say'); });
        return true;
      case 'ending':
        if (!s.ended) add('beat', MS.endings[U.ending].beats[U.beat].label, 'go');
        return true;
    }
    return false;
  };
  P.monAct = function (verb, arg) {
    var s = this.s;
    switch (s.phase) {
      case 'sunEnd': this.startMonday(); return true;
      case 'monGarage': this.monGarage(verb); return true;
      case 'loft': this.loftAct(verb, arg); return true;
      case 'garden': this.garden(verb); return true;
      case 'gardenDone': this.gardenSave(); return true;
      case 'balcony': this.balconyIn(arg); return true;
      case 'balconyDone': this.shed(); return true;
      case 'shed': this.shedAct(verb); return true;
      case 'board': this.pin(verb, arg); return true;
      case 'name2': this.say('p', B.name.skip.text); this.lastQuestion(); return true;
      case 'final': this.finalAnswer(arg); return true;
      case 'ending': this.endingBeat(); return true;
    }
    return false;
  };
  P.monView = function () {
    var s = this.s, U = s.mon;
    switch (s.phase) {
      case 'sunEnd': return [X.SUN.scenes.lock3.stamp, X.SUN.scenes.lock3.heading, 'dawn'];
      case 'monGarage': return [MS.garage.stamp, MS.garage.heading, 'garageNight'];
      case 'loft': return [MS.loft.stamp, MS.loft.heading, 'loft'];
      case 'garden': case 'gardenDone': return [MH.garden.stamp, MH.garden.heading, 'garden'];
      case 'balcony': case 'balconyDone': return [MS.balcony.stamp, MS.balcony.heading, 'balcony'];
      case 'shed': return [MS.shed.stamp, MS.shed.heading, 'shed'];
      case 'board': case 'name2': case 'final': return [MS.board.stamp, MS.board.heading, 'shed'];
      case 'ending': return [s.ended && U.ending === 'unsolved' ? 'YEARS LATER' : (U.beat >= 2 ? 'MONDAY · 09:00' : 'MONDAY · 08:45'), MS.endings[U.ending].heading, 'end' + U.ending];
    }
    return null;
  };
};

/* Player Two, Friday to the van on Monday: every test from BUILD-PLAN.md, BUILD-PLAN-SATURDAY.md, BUILD-PLAN-SUNDAY.md,
   and BUILD-PLAN-MONDAY.md, plus guards.
   Run: node tests/test.js          (from player-two/)
   Optional: P2_DEADNAME="name1,name2" node tests/test.js  scans every output for those strings too.
             The repo never stores the real deadname; pass it locally if you want the extra check.
   Re-record the replay fixture: node tests/test.js --record */
'use strict';
var fs = require('fs'), path = require('path');
var Game = require('../src/engine.js');
var lib = require('./lib.js');

var fails = 0;
function check(name, ok, detail) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? '  · ' + detail : ''));
  if (!ok) fails++;
}

var PROSE = function (e) { return e.type !== 'cmd' && e.type !== 'time' && e.type !== 'room'; };
var deadnames = (process.env.P2_DEADNAME || '').split(',').map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean);
var DASH = /[\u2014\u2013]|\s--\s/;
var TOKEN = /\{[a-zA-Z]+\}|undefined|NaN|\bnull\b|\[object/;
var MISGENDER = /\b(he|him|his|himself|son|boy|man|sir|mister)\b/i;
var THIRD_PARTY = /harbor cat|boy detective|a boy in a (school )?cap|the boy in the cap|the boy closes|You remember the boy/i; // lines where he/his refers to someone else (the cat; the boy detective in Lantern Hollow)
var NOT_BUT = /\bnot\b[^.!?"]*,\s*but\b/i;     // "not X, but Y"

/* ---------- 1. 3,000 random runs ---------- */
var t0 = Date.now(), runs = [], bad = [], tally = {}, maxSteps = 0;
for (var i = 0; i < 3000; i++) {
  try {
    var r = lib.randomRun(lib.rng(1000 + i));
    runs.push(r);
    maxSteps = Math.max(maxSteps, r.steps);
    if (!r.g.s.ended || r.g.s.phase !== 'ending') bad.push('run ' + i + ' stopped in ' + r.g.s.phase);
    tally[r.g.s.lock] = (tally[r.g.s.lock] || 0) + 1;
  } catch (e) { bad.push('run ' + i + ': ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
}
var friEnds = runs.filter(function (r) { return r.g.log.some(function (e) { return e.type === 'hh' && e.text === 'CONTINUE?'; }); }).length;
check('3,000 random runs all reach Friday\'s end, Saturday 07:12, and its CONTINUE?', friEnds === runs.length, friEnds + ' of ' + runs.length);
var sunPass = runs.filter(function (r) { return r.g.log.some(function (e) { return e.type === 'hh' && e.text === 'CONTINUE? FILE 1 · 98%'; }); }).length;
check('3,000 random runs all go on through Saturday to Sunday 07:12 and its CONTINUE?', sunPass === runs.length, sunPass + ' of ' + runs.length);
check('3,000 random runs all go on through Sunday to Monday 04:30 and CONTINUE?', runs.every(function (r) { return r.g.log.some(function (e) { return e.type === 'hh' && e.text === 'CONTINUE? FILE 1 · 99%'; }); }));
check('3,000 random runs all go on through Monday to one of the four endings, with no errors', bad.length === 0 && runs.every(function (r) { return ['found', 'almost', 'wren', 'unsolved'].indexOf(r.g.s.mon.ending) >= 0; }),
  bad.length ? bad.slice(0, 3).join(' ; ') : 'longest run ' + maxSteps + ' commands, ' + (Date.now() - t0) + ' ms');
check('Every run ends on CONTINUE?', runs.every(function (r) { var l = r.g.log; return /^CONTINUE\?/.test(l[l.length - 1].text); }));

var all = []; runs.forEach(function (r) { r.g.log.forEach(function (e) { all.push(e); }); });
var badText = all.filter(function (e) { return !e.text || TOKEN.test(e.text); });
check('No broken text (empty, undefined, NaN, null, or a leftover {token})', badText.length === 0, badText.slice(0, 2).map(function (e) { return JSON.stringify(e); }).join(' '));

/* ---------- 2. Deadname ---------- */
var dataText = lib.dataText();
var dn = all.filter(function (e) {
  var t = e.text.toLowerCase();
  return /\{old\}/.test(e.text) || deadnames.some(function (d) { return t.indexOf(d) >= 0; });
});
var dnData = deadnames.filter(function (d) { return dataText.toLowerCase().indexOf(d) >= 0; });
check('The deadname never appears in any output', dn.length === 0 && dnData.length === 0,
  deadnames.length ? 'also scanned for ' + deadnames.length + ' name(s) from P2_DEADNAME' : 'set P2_DEADNAME to scan for the real name too');
var tags = all.filter(function (e) { return /HELLO MY NAME IS/.test(e.text) && e.type === 'card'; });
check('The name tag card shows the name scratched out', tags.length > 0 && tags.every(function (e) { return e.text.indexOf(Game.MASK) >= 0 && /IS \u2592+$/.test(e.text); }), tags.length + ' name tag cards seen');
var call = all.filter(function (e) { return /calls up the stairs/.test(e.text); });
check('Her mother\'s call never prints a name', call.length > 0 && call.every(function (e) { return !/"/.test(e.text); }));

/* ---------- 3. Em dashes ---------- */
var dashes = all.filter(function (e) { return DASH.test(e.text); });
check('No generated text contains an em dash', dashes.length === 0 && !DASH.test(dataText), dashes.slice(0, 2).map(function (e) { return e.text; }).join(' | '));

/* ---------- 4. No line repeats within a run ---------- */
var reps = [];
runs.forEach(function (r, k) {
  var seen = {};
  r.g.log.filter(PROSE).forEach(function (e) { if (seen[e.text]) reps.push('run ' + k + ': ' + e.text.slice(0, 70)); seen[e.text] = true; });
});
check('No line repeats within a run', reps.length === 0, reps.slice(0, 3).join(' ; '));

/* ---------- 5. Each ground-floor room can lock ---------- */
var routes = lib.lockRoutes();
Object.keys(routes).forEach(function (room) {
  var g = lib.script(routes[room]);
  check('Room can lock: ' + room, g.s.lock === room, 'locked ' + g.s.lock + ' · pressure ' + JSON.stringify(g.s.p));
});
check('Random play locks every one of the five rooms at least once', Game.ORDER.every(function (r) { return tally[r] > 0; }), JSON.stringify(tally));

/* ---------- 6. Replay ---------- */
var fx = path.join(__dirname, 'fixtures', 'friday-01.json');
if (process.argv.indexOf('--record') >= 0 || !fs.existsSync(fx)) {
  var rec = lib.script(lib.FIXTURE);
  fs.mkdirSync(path.dirname(fx), { recursive: true });
  fs.writeFileSync(fx, JSON.stringify({ note: 'Recorded command list and its transcript. tests/test.js replays it and compares.', cmds: rec.cmds, transcript: rec.transcript() }, null, 1) + '\n');
  console.log('     recorded ' + path.relative(process.cwd(), fx));
}
var saved = JSON.parse(fs.readFileSync(fx, 'utf8'));
var again = Game.replay(saved.cmds);
check('A replay of a recorded command list reproduces its transcript exactly', again.transcript() === saved.transcript, saved.cmds.length + ' commands');
var mism = 0;
for (i = 0; i < 300; i++) if (Game.replay(runs[i].g.cmds).transcript() !== runs[i].g.transcript()) mism++;
check('Replaying 300 random runs from their command lists reproduces each transcript', mism === 0, mism + ' mismatches');

/* ---------- Guards beyond the plan ---------- */
var third = {}; lib.thirdParty().forEach(function (t) { third[t] = 1; });
/* A pinned card is quoted inside its line; the card itself is checked as a card, so only the words around the quote count here. */
var unquote = function (e) { return e.type === 'pin' ? e.text.replace(/"[^"]*"/g, '') : e.text; };
var mis = lib.uniqueLines(all.filter(function (e) { return PROSE(e) && e.type !== 'other' && MISGENDER.test(unquote(e)) && !third[e.text.replace(/^NEW CARD · /, '')] && !THIRD_PARTY.test(e.text); }));
check('Narration and Wren never use he, him, his, son, boy, or man for her', mis.length === 0, mis.slice(0, 2).join(' | '));
var others = {}, SC6 = require('../src/data/saturday/scenes.js'), SR6 = require('../src/data/saturday/rooms.js');
[SC6.neighbor.line, SC6.call.hello, SC6.call.rest].concat(SR6.ROOMS.brother.hard.note).forEach(function (t) { others[new Game().fmt(t)] = 1; });
var strayOther = all.filter(function (e) { return e.type === 'other' && !others[e.text]; });
check('Other people\'s words for her appear only in the neighbor\'s and her brother\'s lines', strayOther.length === 0, strayOther.slice(0, 1).map(function (e) { return e.text; }).join(''));
var nb = lib.uniqueLines(all).filter(function (t) { return NOT_BUT.test(t); });
check('No "not X, but Y" sentences', nb.length === 0, nb.slice(0, 2).join(' | '));
check('Wren starts at distance 6, closeness 2, hurt 3, hope 4', JSON.stringify(new Game().s.w) === JSON.stringify({ distance: 6, closeness: 2, hurt: 3, hope: 4 }));

var g = lib.script(lib.PROLOGUE.concat(['walk:kitchen']));
var h0 = g.s.hours; g.do('walk:den'); g.do('walk:kitchen');
check('Walking is free', g.s.hours === h0);
g.do('easy'); check('An act costs one hour', g.s.hours === h0 - 1);
g.do('pick:strainer'); var h1 = g.s.hours; g.do('push');
check('Pushing a thought down is free and presses the room', g.s.hours === h1 && g.s.pushed === 1);
check('Push it down shows the thought going into the wall', g.log.slice(-3).some(function (e) { return e.type === 'echo' && /wall|plaster|ceiling/.test(e.text); }));
g.s.boxes = ['leash', 'pins', 'floss', 'candles', 'menus', 'blanket'];
var keep = g.choices().filter(function (c) { return c.id === 'keep'; })[0];
check('Keep is unavailable once all six box slots are full', keep && keep.disabled);
var early = runs.filter(function (r) { var i = r.g.log.findIndex(function (e) { return e.type === 'cmd' && e.text === 'Answer it'; }), j = r.g.log.findIndex(function (e) { return e.type === 'time' && /^SUNDAY · 07:30/.test(e.text); });
  return i >= 0 && i < j; }).length;
check('"Answer it" never appears before Sunday', early === 0 && runs.some(function (r) { return r.g.s.sun.answered > 0; }), early + ' runs answered early');

var loudR = lib.bridgeReplies(lib.LOUD), calmR = lib.bridgeReplies(lib.routes().laundry);
check('Voice: a loud house shrinks her reply on the bridge to one word or nothing', loudR.length === 2 && loudR.every(function (c) { return /YEAH$|nothing/.test(c.label); }));
check('Voice: a quiet house leaves her whole sentences', calmR.length === 3);
var hard = lib.script(lib.PROLOGUE.concat(lib.routes().laundry, ['open', 'plug', 'continue', '*', 'cross', 'save', 'night:hold']));
var hardOk = !hard.s.night.hard || hard.choices().length === 2;
check('Voice: a hard subject at 2 a.m. shrinks her reply', hardOk && (function () {
  var g = lib.script(lib.PROLOGUE.concat(lib.LOUD, ['open', 'plug', 'continue', '*', 'cross', 'save']));
  g.s.w.distance = 9; g.s.pushed = 0; g.do('night:ask'); return g.s.night.hard && g.choices().length === 2 && g.choices().every(function (c) { return /Mm|nothing/.test(c.label); });
})());
var cards = {}; runs.forEach(function (r) { r.g.s.cards.forEach(function (c) { cards[c] = 1; }); });
['Two handhelds', 'Pencil stub', 'First poster', 'Name tag', 'Detergent'].forEach(function (c) {
  check('Case board card can be found: ' + c, Object.keys(cards).some(function (k) { return k.indexOf(c) === 0; }));
});
var frags = {}; runs.forEach(function (r) { Object.keys(r.g.s.frags).forEach(function (f) { frags[f] = 1; }); });
check('At least four memory fragments, including detergent, keys, name tag, and laugh track', ['detergent', 'keys', 'nametag', 'laugh'].every(function (f) { return frags[f]; }) && Object.keys(frags).length >= 4, Object.keys(frags).join(', '));
var wl = {}; runs.forEach(function (r) { Object.keys(r.g.s.used).forEach(function (k) { wl[k] = (wl[k] || 0) + 1; }); });
var careful = []; for (i = 0; i < 600; i++) careful.push(lib.carefulRun(lib.rng(5000 + i)));
careful.forEach(function (g) { Object.keys(g.s.used).forEach(function (k) { wl[k] = (wl[k] || 0) + 1; }); });
check('Wren\'s variables reach every line in her pools, Friday to Monday, in random and careful play', Object.keys(wl).length === lib.wrenLineCount(), Object.keys(wl).length + ' of ' + lib.wrenLineCount() + ' lines seen');

var warnOff = runs.filter(function (r) { return r.g.s.warn !== r.g.s.lock; }).length;
check('The house\'s warning always names the room that locks by morning', warnOff === 0, warnOff + ' runs disagree');
var lateTV = all.some(function (e) { return /^It is past ten/.test(e.text); });
check('Watching the sitcom after ten acknowledges her rule', lateTV);
var awake = runs.filter(function (r) { return r.g.s.night.choice === 'leave' && /sleep without dreaming/.test(r.g.transcript()); }).length;
check('Walking out on Wren never ends in a dreamless sleep', awake === 0);

/* ---------- Saturday ---------- */
var tally2 = {}; runs.forEach(function (r) { tally2[r.g.s.lock2] = (tally2[r.g.s.lock2] || 0) + 1; });
Game.SAT_ORDER.forEach(function (room) {
  var g2 = lib.avoidRoute(room);
  check('Saturday room can lock on Sunday: ' + room, g2.s.lock2 === room, 'locked ' + g2.s.lock2);
});
check('Her own room never locks', runs.every(function (r) { return r.g.s.lock2 !== 'storage' && r.g.s.lock !== 'storage'; }));
var warn2 = runs.filter(function (r) { return r.g.s.sat.warn !== r.g.s.lock2; }).length;
check('Saturday evening\'s warning always names the room that locks on Sunday', warn2 === 0, warn2 + ' runs disagree');
check('The neighbor and her brother\'s call happen in every run', runs.every(function (r) { return r.g.s.sat.neighbor && r.g.s.sat.call; }));
var nb = all.filter(function (e) { return e.type === 'other' && /hon\./.test(e.text); });
check('The neighbor never addresses Wren', nb.length > 0 && nb.every(function (e) { return !/Wren/.test(e.text); }) && !/Wren/.test(SC6.neighbor.line));
check('Her brother\'s call never shows the old name legibly', all.filter(function (e) { return /^"Hey, /.test(e.text); }).every(function (e) { return e.text.indexOf(Game.MASK) >= 0; }));
check('Every run earns the keeper\'s lens', runs.every(function (r) { return r.g.s.sat.lens; }));
var lensRuns = runs.filter(function (r) { return r.g.s.sat.lensUsed.second; });
check('Sunday\'s note is always in her hand, and the lens always shows it', lensRuns.length > 0 && runs.every(function (r) {
  var t = r.g.transcript(); return /capitals that look like your mother's/.test(t) && (!r.g.s.sat.lensUsed.second || /a smaller hand, slanted/.test(t)) && (!r.g.s.sat.lensUsed.friday || /upright capitals in pen/.test(t));
}), lensRuns.length + ' runs used the lens on it');
var gh = lib.script(lib.PROLOGUE.concat(['pick:leash', 'push', 'toss', 'walk:kitchen', 'pick:strainer', 'push', 'toss', 'walk:dining', 'walk:front', 'up'], lib.FINISH, ['continue', 'm:drink']));
var near = new (require('../src/engine.js'))(); near.s = JSON.parse(JSON.stringify(gh.s)); near.s.w.distance = 2; near.emptyHole();
var far = new (require('../src/engine.js'))(); far.s = JSON.parse(JSON.stringify(gh.s)); far.s.w.distance = 9; far.emptyHole();
var SRr = require('../src/data/saturday/rooms.js').RETURNS;
check('Thoughts from the hole come back gentler when Wren is near, sharper when she is far',
  near.log.some(function (e) { return e.text === SRr.leash.gentle; }) && far.log.some(function (e) { return e.text === SRr.leash.sharp; }));
check('Saturday has nine hours of daylight', lib.script(lib.PROLOGUE.concat(lib.routes().dining, lib.FINISH, ['continue', 'm:drink'])).s.hours === 9);
var sf = {}; runs.forEach(function (r) { ['loud', 'tapes', 'alarm', 'hole', 'nightmare'].forEach(function (f) { if (r.g.s.frags[f]) sf[f] = 1; }); });
check('Saturday has at least five memory fragments: loud afternoon, tapes, alarm melody, hole, nightmare', Object.keys(sf).length === 5, Object.keys(sf).join(', '));
check('Leaving Wren\'s room as she packs raises hurt, and coming back lowers it', (function () {
  var g = lib.script(lib.PROLOGUE.concat(lib.routes().den, lib.FINISH, ['continue', 'm:drink', 'easy', 'walk:dining', 'easy', 'walk:front', 'easy', '*',
    'walk:kitchen', 'hard', 'walk:dining', 'walk:front', 'walk:storage']));
  if (g.wrenRoom() !== 'sister') return false;
  var h0 = g.s.w.hurt; g.do('walk:sister'); g.do('walk:storage'); var h1 = g.s.w.hurt; g.do('walk:sister'); var h2 = g.s.w.hurt;
  return h1 === h0 + 1 && h2 === h1 - 1;
})());
var wf = path.join(__dirname, 'fixtures', 'weekend-01.json');
if (process.argv.indexOf('--record') >= 0 || !fs.existsSync(wf)) {
  var wr = lib.script(lib.WEEKEND);
  fs.writeFileSync(wf, JSON.stringify({ note: 'A recorded weekend run, Friday through Sunday 07:12, and its transcript.', cmds: wr.cmds, transcript: wr.transcript() }, null, 1) + '\n');
  console.log('     recorded ' + path.relative(process.cwd(), wf));
}
var wsaved = JSON.parse(fs.readFileSync(wf, 'utf8'));
check('A replay of the recorded weekend command list reproduces its transcript exactly', Game.replay(wsaved.cmds).transcript() === wsaved.transcript, wsaved.cmds.length + ' commands');
console.log('INFO Sunday locks across random runs: ' + JSON.stringify(tally2));

/* ---------- Sunday ---------- */
var SUr = require('../src/data/sunday/rooms.js'), SUs = require('../src/data/sunday/scenes.js'), MOs = require('../src/data/monday/scenes.js'), MOr = require('../src/data/monday/rooms.js');
var tally3 = {}; runs.forEach(function (r) { tally3[r.g.s.sun.lock3] = (tally3[r.g.s.sun.lock3] || 0) + 1; });
Game.SAT_ORDER.forEach(function (room) {
  var hit = null;
  for (var sd = 1; sd <= 600 && !hit; sd++) { var ga = lib.sundayAvoid(room, sd); if (ga.s.sun.lock3 === room) hit = sd; }
  check('Sunday room can lock on Monday: ' + room, hit !== null, hit ? 'seed ' + hit : 'no seed in 600');
});
check('Her own room and the attic never lock', runs.every(function (r) { return ['storage', 'attic'].indexOf(r.g.s.sun.lock3) < 0 && r.g.s.locks.indexOf('attic') < 0; }));
var warn3 = runs.filter(function (r) { return r.g.s.sun.warn !== r.g.s.sun.lock3; }).length;
check('Sunday evening\'s warning always names the room that locks on Monday', warn3 === 0, warn3 + ' runs disagree');
var lens3 = runs.filter(function (r) { return r.g.s.sun.lensUsed; });
check('Monday\'s note is always in her hand, and the lens always shows it', lens3.length > 0 && runs.every(function (r) {
  var t = r.g.transcript(), n = SUr.THIRD_NOTES[r.g.s.sun.lock3];
  return t.indexOf('in capitals that look like your mother\'s: ' + n) >= 0 && (!r.g.s.sun.lensUsed || /the hand underneath shows plainly: smaller, slanted/.test(t));
}), lens3.length + ' runs used the lens on it');
var freed = runs.concat(careful.map(function (g) { return { g: g }; })).filter(function (r) { return r.g.s.sun.freed; });
check('Answering two thoughts lets her answer Sunday\'s note, and its door opens and stays open', freed.length > 0 && freed.every(function (r) {
  var s = r.g.s; return s.sun.answered >= 2 && s.locks.indexOf(s.sun.freed) < 0 && s.sun.lock3 !== s.sun.freed;
}), freed.length + ' runs opened it');

/* answer, stay, and look closer, from one Sunday state */
var base = lib.script(lib.WEEKEND.concat(['continue', 'm3:drink', 'walk:dining', 'walk:front', 'walk:storage', 'walk:attic', 'pick:mask']));
function clone(g) { var c = new Game(); c.s = JSON.parse(JSON.stringify(g.s)); return c; }
var ga = clone(base), gs = clone(base); ga.do('answer'); gs.do('stay');
check('Answering a thought lowers the room\'s pressure more than letting it stay', ga.s.p.attic < gs.s.p.attic, 'answer ' + ga.s.p.attic + ' · stay ' + gs.s.p.attic);
var sat0 = lib.script(lib.WEEKEND.slice(0, lib.WEEKEND.indexOf('pick:controller') + 1));
check('Saturday never offers "Answer it"', sat0.s.pending && !sat0.choices().some(function (c) { return c.id === 'answer'; }));
var gl = clone(ga), h0 = gl.s.hours, lk = gl.choices().filter(function (c) { return c.id === 'look'; })[0]; gl.do('look');
check('Look closer costs no time and adds a question card', lk && gl.s.hours === h0 && /^Q · /.test(gl.s.cards[gl.s.cards.length - 1]));
var loud = clone(ga); loud.s.p.attic = 8;
check('A loud room hides Look closer', !loud.choices().some(function (c) { return c.id === 'look' || c.id === 'looked'; }));
check('Curiosity counts every closer look', gl.s.curious === ga.s.curious + 1);

/* the questionnaire */
var quizRuns = runs.filter(function (r) { return r.g.s.picked.questionnaire; });
check('The questionnaire at 34 always shows her own answers from 14', quizRuns.length > 0 && quizRuns.every(function (r) {
  var t = r.g.transcript(), q = r.g.s.quiz;
  return ['animal', 'grow', 'friend', 'afraid', 'live'].every(function (k) { return t.indexOf('AT 14: ' + (q[k] || '(BLANK)')) >= 0; });
}), quizRuns.length + ' runs read it');
check('The name question is never answered on Sunday', quizRuns.every(function (r) { return !('name' in r.g.s.sun.quiz); }) &&
  all.filter(function (e) { return /^WHAT'S YOUR NAME\? · AT 14: /.test(e.text); }).every(function (e) { return e.type === 'hh'; }));
var photo = all.filter(function (e) { return e.type === 'card' && /Photographs/.test(e.text); });
check('Every photo card shows two children and no girl', photo.length > 0 && photo.every(function (e) { return /two children, and no girl/.test(e.text); }));

/* the dream */
var doors = {}; runs.forEach(function (r) { doors[r.g.s.sun.door] = 1; });
var dreamAt = lib.script(lib.WEEKEND2.slice(0, lib.WEEKEND2.indexOf('door:hall')));
var dreamOk = ['skirt', 'trousers', 'hall'].every(function (d) {
  var c = clone(dreamAt), w0 = JSON.parse(JSON.stringify(c.s.w)), p0 = JSON.stringify(c.s.p); c.do('door:' + d);
  return c.s.w.hurt <= w0.hurt && c.s.w.hope >= w0.hope && JSON.stringify(c.s.p) === p0;
});
check('In the dream every door is reachable, and none raises pressure or hurt or lowers hope', dreamOk && doors.skirt && doors.trousers && doors.hall, Object.keys(doors).join(', '));

/* mirrors and the vanity stay gentle */
var BODY = /\b(body|bodies|lips?|mouth|face|skin|chest|breasts?|hips?|waist|shoulders?|hands?|legs?|arms?|thighs?|jaw|stubble|beard|throat|adam's|figure)\b/i;
var mirrorLines = [SUr.ACTS.sister.text, SUr.VANITY.back.text, SUr.VANITY.try.text, SUr.FRAGMENTS.lipstick.text, require('../src/data/saturday/rooms.js').ROOMS.mother.mirror,
  require('../src/data/sunday/wren.js').sister[1].text, MOs.balcony.choices.sister.text, MOs.endings.found.beats[0].mirror];
var bodyHits = mirrorLines.filter(function (t) { return BODY.test(t); });
check('Vanity and mirror lines use no words from the body list', bodyHits.length === 0, bodyHits.map(function (t) { return t.match(BODY)[0]; }).join(', '));
var vans = {}; runs.forEach(function (r) { if (r.g.s.sun.vanity) vans[r.g.s.sun.vanity] = 1; });
check('At the vanity the player can put the lipstick back or try it', vans.back && vans.try, Object.keys(vans).join(', '));

/* nobody misgenders her on Sunday */
var sunOther = runs.filter(function (r) { var i = r.g.log.findIndex(function (e) { return e.type === 'time' && /^SUNDAY · 07:30/.test(e.text); });
  return r.g.log.slice(i).some(function (e) { return e.type === 'other' && SR6.ROOMS.brother.hard.note.indexOf(e.text) < 0; }); }).length;
check('Nobody speaks the old name or the wrong word for her on Sunday (his old note can still be read)', sunOther === 0, sunOther + ' runs');
var bro = all.filter(function (e) { return e.type === 'frag' && (e.text === SUr.FRAGMENTS.girls.text || e.text === SUr.FRAGMENTS.blame.text); }).length;
check('Her brother\'s two fragments come back when she answers his note', bro > 0 && runs.every(function (r) { return !!r.g.s.frags.girls === !!r.g.s.sun.acts.brother && !!r.g.s.frags.blame === !!r.g.s.sun.acts.brother; }));
var heavyRuns = runs.filter(function (r) { return r.g.s.sun.heavy === 'used'; });
check('A heavy Sunday morning makes the first act cost two hours', heavyRuns.length > 0 && heavyRuns.every(function (r) { return /It takes you two hours to start\./.test(r.g.transcript()); }), heavyRuns.length + ' heavy mornings');

/* Saturday's afternoon with Wren */
var satAt = lib.script(lib.PROLOGUE.concat(lib.routes().den, lib.FINISH, ['continue', 'm:drink', 'easy', 'walk:dining', 'easy', 'walk:front', 'easy', '*',
  'walk:kitchen', 'hard', 'walk:dining', 'walk:front', 'walk:storage', 'walk:sister']));
var satEarly = lib.script(lib.PROLOGUE.concat(lib.routes().den, lib.FINISH, ['continue', 'm:drink', 'walk:dining', 'walk:front', 'walk:storage', 'walk:sister']));
var hw0 = satAt.s.w.hurt; satAt.do('sitwith'); satAt.do(satAt.choices()[0].id); satAt.do('walk:storage');
check('Wren\'s Saturday scene happens only in her room after 13:00, and sitting with her never raises hurt',
  !satEarly.choices().some(function (c) { return c.id === 'sitwith'; }) && satAt.s.sat.withWren && satAt.s.w.hurt <= hw0);

/* every open room can be reached on every day */
var stranded = [];
runs.slice(0, 300).forEach(function (r, k) {
  var g = new Game(); g.start(); var done = {};
  r.g.cmds.forEach(function (c) {
    if (Array.isArray(c)) g.do(c[0], c[1]); else g.do(c);
    var d = g.s.day; if (g.s.phase !== 'house' || done[d]) return; done[d] = 1;
    var seen = {}, q = [g.s.loc]; seen[g.s.loc] = 1;
    while (q.length) g.adjOf(q.shift()).forEach(function (a) { if (!seen[a]) { seen[a] = 1; q.push(a); } });
    var rooms = Object.keys(Game.ROOMS).filter(function (x) { return g.isOpen(x); });
    rooms.forEach(function (x) { if (!seen[x]) stranded.push('run ' + k + ' ' + d + ': ' + x); });
  });
});
var combos = [];
Game.ORDER.forEach(function (l1) { combos.push(['saturday', [l1]]); Game.SAT_ORDER.forEach(function (l2) { if (l2 !== l1) combos.push(['sunday', [l1, l2]]);
  Game.SAT_ORDER.forEach(function (l3) { if (l3 !== l1 && l3 !== l2) combos.push(['monday', [l1, l2, l3]]); }); }); });
combos.forEach(function (cb) {
  var g = new Game(); g.s.day = cb[0]; g.s.locks = cb[1].slice();
  var open = Object.keys(Game.ROOMS).filter(function (x) { return g.isOpen(x); });
  open.forEach(function (from) {
    var seen = {}, q = [from]; seen[from] = 1;
    while (q.length) g.adjOf(q.shift()).forEach(function (a) { if (!seen[a]) { seen[a] = 1; q.push(a); } });
    open.forEach(function (x) { if (!seen[x]) stranded.push(cb[0] + ' with ' + cb[1].join('+') + ' locked: ' + from + ' to ' + x); });
  });
});
check('Every open room can be reached on every day, whichever rooms are locked', stranded.length === 0, stranded.length ? stranded.slice(0, 3).join(' ; ') : combos.length + ' lock combinations and 300 runs checked');

var wf2 = path.join(__dirname, 'fixtures', 'weekend-02.json');
if (process.argv.indexOf('--record') >= 0 || !fs.existsSync(wf2)) {
  var wr2 = lib.script(lib.WEEKEND2);
  fs.writeFileSync(wf2, JSON.stringify({ note: 'A recorded weekend run, Friday through Monday 04:30, and its transcript.', cmds: wr2.cmds, transcript: wr2.transcript() }, null, 1) + '\n');
  console.log('     recorded ' + path.relative(process.cwd(), wf2));
}
var w2 = JSON.parse(fs.readFileSync(wf2, 'utf8'));
check('A replay of the recorded weekend, Friday to Monday 04:30, reproduces its transcript exactly', Game.replay(w2.cmds).transcript() === w2.transcript, w2.cmds.length + ' commands');
console.log('INFO Monday locks across random runs: ' + JSON.stringify(tally3));
var sunW = function (g) { var i = g.log.findIndex(function (e) { return e.type === 'time' && /^SUNDAY · 07:30/.test(e.text); });
  var part = g.log.slice(i), n = part.filter(PROSE).reduce(function (a, e) { return a + e.text.split(/\s+/).length; }, 0), c = part.filter(function (e) { return e.type === 'cmd'; }).length;
  return n + ' words over ' + c + ' choices, about ' + Math.round(n / 150 + c * 8 / 60) + ' minutes'; };
console.log('INFO careful Sunday (fixture): ' + sunW(Game.replay(w2.cmds)));

/* ---------- Monday ---------- */
var endTally = {}, whoTally = {};
runs.forEach(function (r) { var U = r.g.s.mon; endTally[U.ending] = (endTally[U.ending] || 0) + 1; whoTally[U.answer] = (whoTally[U.answer] || 0) + 1; });
var efx = path.join(__dirname, 'fixtures', 'monday-endings.json');
if (process.argv.indexOf('--record') >= 0 || !fs.existsSync(efx)) {
  var recE = {}; Object.keys(lib.ENDINGS).forEach(function (k) { var ge = lib.script(lib.ENDINGS[k]); recE[k] = { cmds: ge.cmds, transcript: ge.transcript() }; });
  fs.writeFileSync(efx, JSON.stringify({ note: 'One recorded run for each ending, Friday through CONTINUE?, and their transcripts.', runs: recE }, null, 1) + '\n');
  console.log('     recorded ' + path.relative(process.cwd(), efx));
}
var savedE = JSON.parse(fs.readFileSync(efx, 'utf8')).runs, endGames = {};
Object.keys(savedE).forEach(function (k) {
  var ge = Game.replay(savedE[k].cmds); endGames[k] = ge;
  check('Ending reachable, and its recorded run replays exactly: ' + k, ge.s.ended && ge.s.mon.ending === k && ge.transcript() === savedE[k].transcript, savedE[k].cmds.length + ' commands');
});
check('Random play reaches all four endings and all five answers', ['found', 'almost', 'wren', 'unsolved'].every(function (k) { return endTally[k] > 0; }) &&
  ['town', 'wren', 'detective', 'girl', 'me'].every(function (k) { return whoTally[k] > 0; }), JSON.stringify(endTally) + ' · ' + JSON.stringify(whoTally));
var endRuns = runs.concat(Object.keys(endGames).map(function (k) { return { g: endGames[k] }; }));
var wrongEnd = endRuns.filter(function (r) {
  var U = r.g.s.mon, ev = !!(U.pins.when && U.pins.locked && U.pins.wren && U.named);
  var want = (U.answer === 'me' || U.answer === 'girl') ? (ev ? 'found' : 'almost') : (U.answer === 'wren' ? 'wren' : 'unsolved');
  return U.ending !== want;
});
check('Found only from me or the girl with the lantern, with every question backed and a name; Almost from those without; Wren goes from Wren; Unsolved from a town girl or the boy detective', wrongEnd.length === 0, wrongEnd.length + ' runs disagree');
var B = MOs.board, badPin = 0;
endRuns.forEach(function (r) { var p = r.g.s.mon.pins; ['when', 'locked', 'wren'].forEach(function (k) { if (p[k] && !B.pins[k].some(function (x) { return p[k].indexOf(x) === 0; })) badPin++; }); });
check('Only a card that truly answers a question stays pinned under it', badPin === 0, badPin + ' bad pins');
check('Every ending ends on CONTINUE?, with its own file line', endRuns.every(function (r) { var l = r.g.log[r.g.log.length - 1]; return l.type === 'hh' && /^CONTINUE\? /.test(l.text) && l.text !== 'CONTINUE? FILE 1 · 99%'; }));

/* keys and locks */
var keyBad = 0, keyUsed = { garden: 0, mother: 0 };
endRuns.forEach(function (r) {
  var g = new Game(); g.start();
  r.g.cmds.forEach(function (c) {
    if (typeof c === 'string' && /^(gkey|mkeys):/.test(c)) {
      var room = c.split(':')[1], hand = room === g.s.lock ? 'mother' : 'hers';
      if ((c.indexOf('gkey') === 0) !== (hand === 'hers')) keyBad++;
      if (c.indexOf('mkeys') === 0 && !g.s.held.laundry) keyBad++;
      keyUsed[hand === 'hers' ? 'garden' : 'mother']++;
    }
    if (Array.isArray(c)) g.do(c[0], c[1]); else g.do(c);
  });
});
check('The garden key opens only locks in her hand, and her mother\'s keys open only her mother\'s lock, once taken down', keyBad === 0 && keyUsed.garden > 0 && keyUsed.mother > 0, JSON.stringify(keyUsed));
var keyAt = lib.script(lib.ENDINGS.found.slice(0, lib.ENDINGS.found.indexOf('walk:laundry')));
var noKeys = clone(keyAt); noKeys.s.held.laundry = false; noKeys.s.loc = 'kitchen';
var mk = noKeys.choices().filter(function (c) { return c.id === 'mkeys:den'; })[0];
check('Without her mother\'s keys, the first lock waits for them', mk && mk.disabled);
var gkAll = runs.filter(function (r) { return r.g.s.mon.key; }).length;
check('Every run earns the garden key', gkAll === runs.length, gkAll + ' of ' + runs.length);
var monLock = runs.filter(function (r) { var n3 = r.g.s.sun.lock3; return r.g.s.locks.some(function (l) { return l !== r.g.s.lock && l !== r.g.s.lock2 && l !== n3; }); }).length;
check('No room locks on Monday', monLock === 0, monLock + ' runs');

/* the garage attic */
var loftBad = endRuns.filter(function (r) {
  var n = ['split1', 'split2', 'split3', 'split4'].filter(function (k) { return r.g.s.frags[k]; }).length;
  return n > 4 || r.g.s.cards.indexOf(MOs.loft.restCard) < 0;
}).length;
check('The garage attic never returns the whole night: at most four pieces, and "I don\'t remember the rest" every time', loftBad === 0, loftBad + ' runs');

/* the two detectives (Dec 12) */
var dataAll = lib.dataText ? lib.dataText() : '';
var friG = lib.script(lib.FIXTURE), friT = friG.transcript();
check('Friday\'s save shows both detectives: the boy with every early case closed, the girl still on the first lane', /PLAYER 1 · THE BOY DETECTIVE/.test(friT) && /PLAYER 2 · THE GIRL WITH THE LANTERN · CASE 01 · THE LANE/.test(friT));
var nights = [require('../src/data/hollow.js').bridge.lines, require('../src/data/saturday/hollow.js').keeper.lines, require('../src/data/sunday/hollow.js').coats.lines, require('../src/data/monday/hollow.js').garden.lines];
check('The boy detective stands idle on every Lantern Hollow night, and never speaks', nights.every(function (ls) { return ls.some(function (l) { return /boy detective/.test(l[1]); }); }) &&
  !/BOY DETECTIVE:|BOY:/.test(JSON.stringify(nights)));
var girlRun = lib.script(lib.ENDINGS.found.slice(0, lib.ENDINGS.found.indexOf('who:me')).concat(['who:girl']));
var girlAlmost = lib.script(lib.ENDINGS.almost.slice(0, lib.ENDINGS.almost.indexOf('who:me')).concat(['who:girl']));
check('Naming the girl with the lantern leads into "me": Found with the evidence and a name, Almost without', girlRun.s.mon.ending === 'found' && girlAlmost.s.mon.ending === 'almost' &&
  /The girl with the lantern/.test(girlRun.transcript()) && /"Me\."/.test(girlRun.transcript()));
var cableRun = lib.script(lib.ENDINGS.almost.slice(0, lib.ENDINGS.almost.indexOf('lplug')).concat(['loft:cable', 'lstay']));
check('The link cable in the garage attic brings back one pair of hands on both handhelds, as a card that answers Who is Wren?',
  cableRun.s.frags.split4 && cableRun.s.cards.some(function (c) { return /both handhelds, one pair of hands/.test(c); }) &&
  MOs.board.pins.wren.some(function (p) { return 'The night of the split · both handhelds, one pair of hands'.indexOf(p) === 0; }));

/* the balcony */
var balAt = lib.script(lib.ENDINGS.found.slice(0, lib.ENDINGS.found.indexOf('in:sister')));
var balOk = ['sister', 'brother'].every(function (d) {
  var c = clone(balAt), w0 = JSON.parse(JSON.stringify(c.s.w)), p0 = c.s.p; c.do('in:' + d);
  return c.s.w.hurt <= w0.hurt && c.s.w.hope >= w0.hope && Object.keys(p0).every(function (k) { return c.s.p[k] <= p0[k]; });
});
var balTally = {}; runs.forEach(function (r) { balTally[r.g.s.mon.balcony] = 1; });
check('On the balcony both doors are reachable, and neither raises pressure or hurt or lowers hope', balOk && balTally.sister && balTally.brother);
var dreamFeed = runs.every(function (r) {
  var d = r.g.s.sun.door, t = r.g.transcript();
  return t.indexOf(MOs.balcony.dream[d]) >= 0;
});
check('The dream\'s door stands open on the balcony', dreamFeed);

/* nobody misgenders her on Monday */
var monOther = runs.filter(function (r) { var i = r.g.log.findIndex(function (e) { return e.type === 'time' && /^MONDAY · 04:40/.test(e.text); });
  return r.g.log.slice(i).some(function (e) { return e.type === 'other' && SR6.ROOMS.brother.hard.note.indexOf(e.text) < 0; }); }).length;
check('Nobody speaks the old name or the wrong word for her on Monday (his old note can still be read)', monOther === 0, monOther + ' runs');

/* the name */
function hasName(text, n) { // whole-word match, for names a word test can check
  if (!n || !/^[A-Za-z][A-Za-z '-]{2,}$/.test(n) || /^wren$/i.test(n)) return null;
  return new RegExp('\\b' + n.replace(/[-' ]/g, '.') + '\\b', 'i').test(text);
}
var nameBad = endRuns.filter(function (r) {
  var U = r.g.s.mon, log = r.g.log, at = log.findIndex(function (e) { return e.text === MOs.board.name.ask; });
  if (U.named && hasName(U.firstName, U.named) === false &&
    log.slice(0, at).some(function (e) { return e.type !== 'cmd' && hasName(e.text, U.named); })) return true;
  var van = log.filter(function (e) { return /\bthe driver\b/i.test(e.text); });
  if (van.length !== 1) return true;
  if (U.ending === 'found') return van[0].text.indexOf(U.named) < 0;
  return hasName(van[0].text, r.g.s.name) === true;
}).length;
check('The name she types appears only after the deduction, and the van\'s paperwork uses it in Found and no name otherwise', nameBad === 0, nameBad + ' runs');

/* the planks and the turtle note */
var plankBad = endRuns.filter(function (r) {
  var t = r.g.transcript(), e = r.g.s.mon.ending, down = /DO NOT REMOVE comes away/.test(t), inch = /back out one screw/.test(t);
  return down !== (e === 'found' || e === 'wren') || inch !== (e === 'almost');
}).length;
check('The planks come down only in Found and Wren goes, and loosen an inch only in Almost', plankBad === 0, plankBad + ' runs');
var turtle = endRuns.filter(function (r) { return /THERE IS A TURTLE IN THE POND\. BE GENTLE WITH IT\./.test(r.g.transcript()); }).length;
check('The turtle note appears in every ending', turtle === endRuns.length, turtle + ' of ' + endRuns.length);
/* ---------- Continuity: later scenes reflect earlier choices ---------- */
var MEnd = MOs.endings, AL = MEnd.almost;
function swapCmd(cmds, from, to) { // replace one recorded command; JSON compare so ['name', x] pairs match too
  var i = cmds.findIndex(function (c) { return JSON.stringify(c) === JSON.stringify(from); });
  if (i < 0) throw new Error('no command ' + JSON.stringify(from));
  var out = cmds.slice(); out[i] = to; return out;
}
function has(g, raw) { return g.transcript().indexOf(g.fmt(raw, { boxes: g.boxesText() })) >= 0; }
var alNamedCmds = savedE.almost.cmds, alNamedName = alNamedCmds.filter(function (c) { return Array.isArray(c) && c[0] === 'name'; }).pop();
var alNamed = Game.replay(alNamedCmds), alBlank = Game.replay(swapCmd(alNamedCmds, alNamedName, 'skipname'));
var alParts = function (k) {
  var p = [AL.poster[k], AL.card[k], AL.wren[k].near, AL.wren[k].far];
  AL.beats.forEach(function (b) { ['text', 'van', 'train', 'end'].forEach(function (f) { if (b[f]) p.push(b[f][k]); }); });
  return p;
};
var alNear = alNamed.s.w.distance <= 4 ? 'near' : 'far';
function alCheck(g, k, other) {
  var mine = [AL.poster[k], 'NEW CARD · ' + AL.card[k], AL.wren[k][g.s.w.distance <= 4 ? 'near' : 'far']];
  AL.beats.forEach(function (b) { ['text', 'van', 'train', 'end'].forEach(function (f) { if (b[f]) mine.push(b[f][k]); }); });
  var theirs = alParts(other).filter(function (t) { return alParts(k).indexOf(t) < 0; });
  return mine.every(function (t) { return has(g, t); }) && !theirs.some(function (t) { return has(g, t); });
}
check('Almost splits on the name box: every beat after the shed differs between a typed name and an empty box',
  alNamed.s.mon.ending === 'almost' && alBlank.s.mon.ending === 'almost' && !!alNamed.s.mon.named && !alBlank.s.mon.named &&
  alCheck(alNamed, 'named', 'blank') && alCheck(alBlank, 'blank', 'named') &&
  alParts('named').every(function (t, i) { return t !== alParts('blank')[i]; }), 'distance ' + alNear);
var blankSign = alBlank.log.filter(function (e) { return /You sign it with one letter, /.test(e.text); });
check('Almost with the box empty signs the turtle note with the first letter of the name she gave the girl at fourteen',
  blankSign.length === 1 && blankSign[0].text.indexOf('one letter, ' + alBlank.s.name.charAt(0).toUpperCase() + ',') >= 0 &&
  alBlank.s.name === alNamedCmds.filter(function (c) { return Array.isArray(c) && c[0] === 'name'; })[0][1]);
var alNamedSign = alNamed.log.filter(function (e) { return /You sign it with one letter, /.test(e.text); });
check('Almost with a typed name signs with that name\'s first letter, and its van form stays empty',
  alNamedSign.length === 1 && alNamedSign[0].text.indexOf('one letter, ' + alNamed.s.mon.named.charAt(0).toUpperCase() + '.') >= 0);

/* doors the endings walk through are open when they do */
var doorBad = endRuns.filter(function (r) {
  var s = r.g.s, e = s.mon.ending;
  if (e === 'found' && s.locks.length) return true;
  if ((e === 'almost' || e === 'wren') && s.locks.indexOf('front') >= 0) return true;
  return s.locks.indexOf('laundry') >= 0;
}).length;
var doorSeen = runs.filter(function (r) { var t = r.g.transcript(); return t.indexOf(MEnd.found.beats[0].openAll) >= 0 || t.indexOf(MEnd.wren.beats[0].doors) >= 0 ||
  t.indexOf(AL.beats[0].doors.named) >= 0 || t.indexOf(AL.beats[0].doors.blank) >= 0; }).length;
check('No ending walks through a door that is still locked: Found opens every door, Almost and Wren goes open the front room, and the turtle note opens the laundry room', doorBad === 0 && doorSeen > 0, doorBad + ' runs walk through a lock · ' + doorSeen + ' runs open one on the way');

/* the plank she levered on Friday or Saturday */
var plankCb = endRuns.filter(function (r) {
  var s = r.g.s, e = s.mon.ending, t = r.g.transcript(), b = e === 'found' ? MEnd.found.beats[1] : e === 'almost' ? AL.beats[0] : e === 'wren' ? MEnd.wren.beats[0] : null;
  if (!b) return false;
  return (t.indexOf(b.plank) >= 0) !== !!s.held.front;
}).length;
check('The plank she levered an inch earlier in the weekend is remembered in Found, Almost, and Wren goes', plankCb === 0, plankCb + ' runs disagree');

/* her mother's keys */
var WV = MEnd.wren.beats[3];
var keysBad = endRuns.filter(function (r) {
  if (r.g.s.mon.ending !== 'wren') return false;
  var t = r.g.transcript(); return r.g.s.held.laundry ? t.indexOf(WV.van) < 0 : t.indexOf(WV.vanNoKeys) < 0;
}).length;
check('Wren goes hands over her mother\'s keys only if she took them down; otherwise she points to the nail', keysBad === 0, keysBad + ' runs disagree');

/* the vanity */
var fTry = endGames.found, fBack = Game.replay(swapCmd(savedE.found.cmds, 'van:try', 'van:back'));
var aTry = alNamed, aBack = Game.replay(swapCmd(alNamedCmds, 'van:try', 'van:back'));
var FV = MEnd.found.beats[0].vanity, AV = AL.beats[2].vanity;
var noVan = endRuns.filter(function (r) { var t = r.g.transcript(); return !r.g.s.sun.vanity && [FV.try, FV.back, AV.try, AV.back].some(function (x) { return t.indexOf(x) >= 0; }); }).length;
check('The lipstick she tried or put back on Sunday comes with her in Found and Almost, and never shows up if she never opened the drawer',
  fTry.s.sun.vanity === 'try' && has(fTry, FV.try) && !has(fTry, FV.back) && fBack.s.mon.ending === 'found' && has(fBack, FV.back) && !has(fBack, FV.try) &&
  has(aTry, AV.try) && !has(aTry, AV.back) && aBack.s.mon.ending === 'almost' && has(aBack, AV.back) && !has(aBack, AV.try) && noVan === 0, noVan + ' runs without the vanity mention it');

var noTwist = endRuns.filter(function (r) { return /(it was you|you were the monster|it was her all along)/i.test(r.g.transcript()); }).length;
check('The thing behind the glass is never her, and nothing arrives as a twist', noTwist === 0 && /heron/.test(MOr.ROOMS.yard.hard.text));

var monW = function (g) { var i = g.log.findIndex(function (e) { return e.type === 'time' && /^MONDAY · 04:40/.test(e.text); });
  var part = g.log.slice(i), n = part.filter(PROSE).reduce(function (a, e) { return a + e.text.split(/\s+/).length; }, 0), c = part.filter(function (e) { return e.type === 'cmd'; }).length;
  return { words: n, choices: c, minutes: Math.round(n / 150 + c * 8 / 60) }; };
var mw = monW(endGames.found);
check('A careful Monday runs 25 to 35 minutes by word count', mw.minutes >= 25 && mw.minutes <= 35, mw.words + ' words over ' + mw.choices + ' choices, about ' + mw.minutes + ' minutes');
console.log('INFO endings across random runs: ' + JSON.stringify(endTally) + ' · answers ' + JSON.stringify(whoTally));

/* ---------- Play length (report only) ---------- */
var words = runs.map(function (r) { return r.g.log.filter(PROSE).reduce(function (n, e) { return n + e.text.split(/\s+/).length; }, 0); }).sort(function (a, b) { return a - b; });
var careful = lib.script(lib.FIXTURE), cw = careful.log.filter(PROSE).reduce(function (n, e) { return n + e.text.split(/\s+/).length; }, 0);
console.log('INFO words per random run: median ' + words[words.length >> 1] + ', max ' + words[words.length - 1] +
  ' · careful run (fixture): ' + cw + ' words over ' + careful.cmds.length + ' choices, about ' + Math.round(cw / 150 + careful.cmds.length * 8 / 60) + ' minutes at a reading pace');
console.log('INFO locks across random runs: ' + JSON.stringify(tally));

console.log(fails ? '\n' + fails + ' FAILED' : '\nALL PASS');
process.exit(fails ? 1 : 0);

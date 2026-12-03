/* Player Two, Friday and Saturday: every test from BUILD-PLAN.md and BUILD-PLAN-SATURDAY.md, plus guards.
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
var THIRD_PARTY = /harbor cat/;                 // lines where he/his refers to someone else
var NOT_BUT = /\bnot\b[^.!?"]*,\s*but\b/i;     // "not X, but Y"

/* ---------- 1. 3,000 random runs ---------- */
var t0 = Date.now(), runs = [], bad = [], tally = {}, maxSteps = 0;
for (var i = 0; i < 3000; i++) {
  try {
    var r = lib.randomRun(lib.rng(1000 + i));
    runs.push(r);
    maxSteps = Math.max(maxSteps, r.steps);
    if (!r.g.s.ended || r.g.s.phase !== 'sunday') bad.push('run ' + i + ' stopped in ' + r.g.s.phase);
    tally[r.g.s.lock] = (tally[r.g.s.lock] || 0) + 1;
  } catch (e) { bad.push('run ' + i + ': ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
}
var friEnds = runs.filter(function (r) { return r.g.log.some(function (e) { return e.type === 'hh' && e.text === 'CONTINUE?'; }); }).length;
check('3,000 random runs all reach Friday\'s end, Saturday 07:12, and its CONTINUE?', friEnds === runs.length, friEnds + ' of ' + runs.length);
check('3,000 random runs all go on through Saturday to Sunday 07:12 and CONTINUE?', bad.length === 0, bad.length ? bad.slice(0, 3).join(' ; ') : 'longest run ' + maxSteps + ' commands, ' + (Date.now() - t0) + ' ms');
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
var mis = lib.uniqueLines(all.filter(function (e) { return PROSE(e) && e.type !== 'other' && MISGENDER.test(e.text) && !third[e.text.replace(/^NEW CARD · /, '')] && !THIRD_PARTY.test(e.text); }));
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
check('The "Answer it" hook exists and stays off for Friday', Game.VERBS.answer === false && Object.keys(require('../src/data/house.js').THOUGHTS).every(function (k) { return 'answer' in require('../src/data/house.js').THOUGHTS[k]; }));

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
check('Wren\'s variables reach every line in her Friday pools', Object.keys(wl).length === lib.wrenLineCount(), Object.keys(wl).length + ' of ' + lib.wrenLineCount() + ' lines seen');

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

/* ---------- Play length (report only) ---------- */
var words = runs.map(function (r) { return r.g.log.filter(PROSE).reduce(function (n, e) { return n + e.text.split(/\s+/).length; }, 0); }).sort(function (a, b) { return a - b; });
var careful = lib.script(lib.FIXTURE), cw = careful.log.filter(PROSE).reduce(function (n, e) { return n + e.text.split(/\s+/).length; }, 0);
console.log('INFO words per random run: median ' + words[words.length >> 1] + ', max ' + words[words.length - 1] +
  ' · careful run (fixture): ' + cw + ' words over ' + careful.cmds.length + ' choices, about ' + Math.round(cw / 150 + careful.cmds.length * 8 / 60) + ' minutes at a reading pace');
console.log('INFO locks across random runs: ' + JSON.stringify(tally));

console.log(fails ? '\n' + fails + ' FAILED' : '\nALL PASS');
process.exit(fails ? 1 : 0);

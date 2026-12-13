/* The typing experiment: every choice can be reached by typing, natural phrasings land, nonsense is refused.
   Run: node tests/parser-test.js */
'use strict';
var Game = require('../src/engine.js');
var P = require('../src/parser.js');
var pass = 0, fail = 0, fails = [];
function check(name, ok, info) { if (ok) pass++; else { fail++; if (fails.length < 40) fails.push(name + (info ? ' :: ' + info : '')); } }
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* 1. Every offered choice, typed as its label (and lowercased without punctuation), resolves to itself. */
var seen = {}, tried = 0;
for (var s = 1; s <= 600; s++) {
  var rand = rng(s), g = new Game(); g.start(); var steps = 0;
  while (!g.s.ended && steps < 1000) {
    steps++;
    if (g.s.phase === 'name' || g.s.phase === 'name2') { g.do('name', 'Mara'); continue; }
    var ch = g.choices(), v = g.view();
    ch.forEach(function (c) {
      if (c.disabled) return;
      var key = g.s.phase + '|' + c.id + '|' + c.label + '|' + ch.map(function (x) { return x.label; }).join('/');
      if (seen[key]) return; seen[key] = 1; tried++;
      [c.label, c.label.toLowerCase().replace(/[^a-z0-9 ]/g, '')].forEach(function (t) {
        var r = P.match(t, ch, v, 0);
        check('label ' + JSON.stringify(t) + ' in ' + g.s.phase, r.id === c.id, JSON.stringify(r) + ' among ' + ch.map(function (x) { return x.label; }).join(' / '));
      });
    });
    var live = ch.filter(function (x) { return !x.disabled; });
    g.do(live[Math.floor(rand() * live.length)].id);
  }
}
console.log('label situations tried:', tried);

/* 2. Natural phrasings, each in a real situation found by walking a seeded run until the target choice is on offer. */
function situation(pred) {
  for (var s = 1; s <= 400; s++) {
    var rand = rng(s), g = new Game(); g.start(); var steps = 0;
    while (!g.s.ended && steps < 1000) {
      steps++;
      if (g.s.phase === 'name' || g.s.phase === 'name2') { g.do('name', 'Mara'); continue; }
      var ch = g.choices();
      if (pred(ch, g)) return g;
      var live = ch.filter(function (x) { return !x.disabled; });
      g.do(live[Math.floor(rand() * live.length)].id);
    }
  }
  return null;
}
function has(id) { return function (ch) { return ch.some(function (c) { return c.id === id && !c.disabled; }); }; }
var CASES = [
  ['go to the kitchen', 'walk:kitchen'], ['kitchen', 'walk:kitchen'], ['head into the den', 'walk:den'], ['walk to th kitchn', 'walk:kitchen'],
  ['grab the keys', 'hard', function (ch) { return ch.some(function (c) { return c.label === 'Take down the keys'; }); }],
  ['take the dog leash', 'pick:leash'], ['get leash', 'pick:leash'],
  ['keep', 'keep'], ['keep it', 'keep'], ['trash it', 'toss'], ['throw it away', 'toss'], ['give it away', 'donate'], ['donate', 'donate'],
  ['open the chest', 'open'], ['press start', 'start'], ['wait', 'wait'],
  ['let it stay', 'stay'], ['push it down', 'push'], ['bury it', 'push'],
  ['me', 'who:me'], ['it was me', 'who:me'], ['wren', 'who:wren'],
  ['say nothing', 'say:quiet'], ['stay silent', 'say:quiet'], ['mm', 'say:mm'],
  ['make tea', 'easy', function (ch) { return ch.some(function (c) { return c.label === 'Make tea for one'; }); }],
  ['sit with wren', 'sit'], ['save and switch off', 'save'],
  ['go upstairs', 'walk:storage', function (ch) { return ch.some(function (c) { return c.label === 'Climb the stairs'; }); }],
  ['follow the fox', 'fox', function (ch) { return ch.some(function (c) { return c.label === 'Follow the fox under the bridge'; }); }],
  ['knock', 'knock', function (ch) { return ch.some(function (c) { return c.label === 'Knock on her door'; }); }],
  ['crouch down', 'kneel'], ['kneel', 'kneel'],
  ['look at the photos', 'looked', function (ch) { return ch.some(function (c) { return c.label === 'Look closer at the photographs'; }); }],
  ['try the lipstick', 'van:try'], ['put it back', 'van:back'],
  ['go through the women’s door', 'door:skirt'], ['stay in the hall', 'door:hall'],
  ['leave it blank', 'pinnone'], ['skip', 'pinnone']
];
CASES.forEach(function (k) {
  var g = situation(k[2] || has(k[1]));
  if (!g) { check('situation for ' + k[0], false, 'not found'); return; }
  var r = P.match(k[0], g.choices(), g.view(), 0);
  check('phrase ' + JSON.stringify(k[0]), r.id === k[1], JSON.stringify(r) + ' among ' + g.choices().map(function (x) { return x.label; }).join(' / '));
});

/* 3. Nonsense and off-script requests are refused, never guessed. */
var g0 = situation(has('walk:kitchen'));
var gk = situation(function (ch) { return ch.some(function (c) { return c.label === 'Take down the keys'; }); });
['look at the keys', 'read the keys'].forEach(function (t) { var r = P.match(t, gk.choices(), gk.view(), 0); check('clash ' + t, !r.id, JSON.stringify(r)); });
['dance', 'eat the couch', 'asdfgh', 'call the police', 'fly away', 'kiss', 'kill', 'xyzzy'].forEach(function (t) {
  var r = P.match(t, g0.choices(), g0.view(), 0);
  check('refuse ' + JSON.stringify(t), !!r.miss, JSON.stringify(r));
});
['look around', 'help', 'hint', 'time'].forEach(function (t) {
  var r = P.match(t, g0.choices(), g0.view(), 0);
  check('meta ' + t, !!r.meta, JSON.stringify(r));
});

/* 3b. The final question: the two detectives are never guessed between. */
var gf = situation(has('who:girl'));
[['the girl detective', 'who:girl'], ['girl with the lantern', 'who:girl'], ['the boy detective', 'who:detective'], ['boy', 'who:detective'], ['me', 'who:me']].forEach(function (k) {
  var r = P.match(k[0], gf.choices(), gf.view(), 0); check('final ' + JSON.stringify(k[0]), r.id === k[1], JSON.stringify(r));
});
var rdet = P.match('detective', gf.choices(), gf.view(), 0);
check('final "detective" asks which one', !!rdet.ask && rdet.ask.join('|').indexOf('boy') >= 0 && rdet.ask.join('|').indexOf('lantern') >= 0, JSON.stringify(rdet));

/* 4. The questionnaire at 14: a typed career is deleted, an empty box is left blank, a wrong animal is told the options. */
var gq = situation(function (ch) { return ch.some(function (c) { return /hold DELETE/.test(c.label); }); });
var rq = P.match('astronaut', gq.choices(), gq.view(), 0); check('grow up: typed answer is deleted', rq.erase && rq.id === 'q:1', JSON.stringify(rq));
var rb = P.match('', gq.choices(), gq.view(), 0); check('grow up: empty box is blank', rb.id === 'q:0', JSON.stringify(rb));
var ga = situation(function (ch) { return ch.some(function (c) { return c.label === 'TURTLE'; }); });
var rd = P.match('dog', ga.choices(), ga.view(), 0); check('animal: unknown answer lists the options', /ONLY KNOWS: FOX/.test(rd.miss || ''), JSON.stringify(rd));
var rt = P.match('turtles', ga.choices(), ga.view(), 0); check('animal: plural', rt.id === 'q:2', JSON.stringify(rt));

console.log(fail ? 'FAIL' : 'PASS', pass, 'passed,', fail, 'failed');
fails.forEach(function (f) { console.log('  x ' + f); });
process.exit(fail ? 1 : 0);

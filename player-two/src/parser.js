/* Player Two: the typing experiment. Turns what the player types into one of the choices on offer.
   Pure and offline: no model, no network. It only ever picks from G.choices(), so every typed run
   is the same command list a button run would make, and replays, saves and tests stay exact. */
'use strict';

/* Words that mean the same thing as a word in the labels. Left side is the word the labels use. */
var SYN = {
  walk: ['go', 'head', 'move', 'enter', 'return', 'visit', 'wander', 'travel', 'run'],
  take: ['grab', 'get', 'fetch', 'collect', 'remove'],
  look: ['examine', 'inspect', 'check', 'study', 'view', 'see', 'search', 'x', 'observe', 'peer'],
  say: ['speak', 'talk', 'reply', 'tell'],
  throw: ['toss', 'trash', 'bin', 'discard', 'dump', 'chuck', 'junk', 'garbage', 'rubbish'],
  donate: ['give', 'charity', 'goodwill'],
  keep: ['pack', 'save'],
  open: ['unlock', 'unseal'],
  sit: ['seat'],
  read: ['skim'],
  answer: ['respond'],
  push: ['suppress', 'bury', 'ignore', 'repress', 'shove'],
  stay: ['remain', 'linger', 'allow', 'accept'],
  stairs: ['stair', 'staircase', 'steps'],
  mother: ['mom', 'mum', 'mama', 'mommy', 'momma', 'ma'],
  tv: ['television', 'telly'],
  brother: ['bro'],
  yeah: ['yes', 'yep', 'yup', 'ok', 'okay', 'sure', 'yea', 'uh-huh'],
  nothing: ['silent', 'silence', 'shush', 'mute', 'nobody', 'none'],
  thanks: ['thank', 'thx', 'ty'],
  crouch: ['squat', 'duck', 'bend', 'kneel', 'stoop'],
  light: ['ignite', 'kindle'],
  climb: ['ascend', 'clamber'],
  wait: ['pause', 'linger', 'idle', 'z'],
  lantern: ['lamp'],
  photographs: ['photos', 'pictures', 'pics', 'photo']
};
var CANON = {};
Object.keys(SYN).forEach(function (k) { CANON[k] = k; SYN[k].forEach(function (w) { if (!CANON[w]) CANON[w] = k; }); });

/* Words that carry no meaning here. */
var STOP = ' the a an to of at for my your his its this that these those please i id ill im is was be were am are did do does want would like could can should will just really then now and also some little bit go_ '
  .split(' ').reduce(function (o, w) { if (w) o[w] = 1; return o; }, {});
/* Words that count for half: they steer between near choices but never decide alone. */
var LIGHT = ' up down back out in into on off through over under with beside by again it her him them one way along toward around across from here there your her '
  .split(' ').reduce(function (o, w) { if (w) o[w] = 1; return o; }, {});
/* Verbs count for one; things and places count for two. */
var VERB = ' walk take look say throw donate keep open sit read answer push stay climb turn try put stand make watch help ask knock set hold follow lift pull unwind play plug carry stack box test tidy light peel crouch send squeeze tell let type write drink cross switch stop leave wait call reach press drop write empty '
  .split(' ').reduce(function (o, w) { if (w) o[w] = 1; return o; }, {});

/* Verbs close enough that typing one for the other is no surprise. */
var FAMILY = [['walk', 'climb', 'cross', 'follow', 'stop'], ['take', 'lift', 'pull', 'hold', 'carry', 'put', 'set', 'unwind', 'empty'],
  ['look', 'read', 'watch', 'study'], ['say', 'ask', 'tell', 'call', 'type', 'write', 'answer'], ['sit', 'crouch', 'stand', 'wait', 'stay']];
function kin(a, b) { return a === b || FAMILY.some(function (f) { return f.indexOf(a) >= 0 && f.indexOf(b) >= 0; }); }

function stem(w) {
  if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
  if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
  if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
  return w;
}

function words(text) {
  var t = String(text || '').toLowerCase()
    .replace(/[‘’']/g, '').replace(/[“”"]/g, ' ')
    .replace(/\bpick(ed|ing)? up\b/g, 'take').replace(/\bput down\b/g, 'set down')
    .replace(/\b(stay|keep|be|remain|go) (silent|quiet)\b/g, 'say nothing').replace(/\b(shut up|hush|dont say anything|do not say anything)\b/g, 'say nothing')
    .replace(/\bupstairs\b/g, 'up stairs').replace(/\bdownstairs\b/g, 'down stairs')
    .replace(/\bdont\b/g, 'do not').replace(/\bcant\b/g, 'can not')
    .replace(/[^a-z0-9À-￿]+/g, ' ');
  var out = [];
  t.split(' ').forEach(function (w) {
    if (!w || STOP[w]) return;
    var c = CANON[w] || CANON[stem(w)] || stem(w);
    out.push(c);
  });
  return out;
}
function weight(w) { return LIGHT[w] ? 0.5 : (VERB[w] ? 1 : 2); }

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  var prev = [], cur, i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    cur = [i];
    for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/* Same word, a shortened word ("photo", "fridge"), or a typo. */
function same(a, b) {
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) return true;
  var m = Math.min(a.length, b.length);
  if (m >= 5 && lev(a, b) <= 1) return true;
  if (m >= 8 && lev(a, b) <= 2) return true;
  return false;
}

/* Extra words a choice answers to, beyond its label, read from its id. */
function aliases(c) {
  var id = String(c.id), extra = [];
  var m = /^walk:(\w+)$/.exec(id);
  if (m) extra.push(m[1] === 'storage' ? 'old room bedroom' : (m[1] === 'yard' ? 'yard outside backyard garden' : m[1]));
  if (/^door:skirt$/.test(id)) extra.push('women woman girl left');
  if (/^door:trousers$/.test(id)) extra.push('men man boy right');
  if (/^pick:/.test(id)) extra.push(id.slice(5));
  if (id === 'toss') extra.push('throw away');
  if (id === 'pinnone') extra.push('nothing none skip blank');
  if (id === 'who:me') extra.push('myself i self');
  if (id === 'who:girl') extra.push('detective her she player two'); // the girl with the lantern is a detective too, so "detective" alone asks which
  if (id === 'later' || id === 'continue' || id === 'beat') extra.push('continue next onward');
  return extra.join(' ');
}

function prep(c) {
  var lab = c.label.replace(/^(Say|Type|Write|Ask her):\s*/, '');
  var ws = words(lab);
  return { c: c, ws: ws, all: ws.concat(words(aliases(c))), exact: ws.join(' ') };
}

function score(inp, p) {
  if (!inp.length || !p.ws.length) return 0;
  var labW = 0, hitLab = 0, inW = 0, hitIn = 0, strong = false;
  p.ws.forEach(function (w) {
    var k = weight(w); labW += k;
    if (inp.some(function (x) { return same(x, w); })) { hitLab += k; if (k === 2) strong = true; }
  });
  inp.forEach(function (x) {
    var k = weight(x); inW += k;
    if (p.all.some(function (w) { return same(x, w); })) { hitIn += k; if (k === 2) strong = true; }
  });
  var recall = hitLab / labW, precision = hitIn / inW;
  if (!hitIn) return 0;
  /* Named only by one of its extra words ("skip", "backyard"): good enough when nothing else was typed. */
  if (!hitLab && precision === 1 && strong) return 0.55;
  /* A choice whose label has no things in it ("Keep it", "Wait", "Try it") can be named by its verb alone. */
  var verbOnly = p.ws.every(function (w) { return weight(w) < 2; });
  /* A clashing verb ("look at the keys" against "Take down the keys") never acts for the player. */
  var vin = inp.filter(function (w) { return VERB[w]; }), vlab = p.ws.filter(function (w) { return VERB[w]; });
  if (vin.length && vlab.length && !vin.some(function (a) { return vlab.some(function (b) { return kin(a, b); }); })) return 0;
  if (!strong && !verbOnly) return Math.min(0.39, 0.6 * recall + 0.4 * precision);
  return 0.6 * recall + 0.4 * precision;
}

var HOLLOW = { title: 1, quiz: 1, hedge: 1, hedgeDone: 1, boot: 1, bridge: 1, 'case': 1, lh2boot: 1, keeper: 1, keeperDone: 1, lh3boot: 1, coats: 1, coatsDone: 1, garden: 1, gardenDone: 1 };
var MISS = {
  house: ['Your hands don’t know how to do that here.', 'You think about it. The house doesn’t answer.', 'That isn’t something you can do in this room.', 'You stand still. Nothing in here moves for that.'],
  hollow: ['? NOT UNDERSTOOD', 'THE DETECTIVE TILTS HER HEAD.  ?', 'BEEP.  TRY ANOTHER WAY.'],
  talk: ['The words won’t come out that way.', 'You open your mouth, and that isn’t what comes.']
};
var THRESH = 0.45, TIE = 0.06;

/* When only a few choices are open and none of them is a way out, a refusal names them. */
function low1(t) { return t === t.toUpperCase() ? t.toLowerCase() : t.charAt(0).toLowerCase() + t.slice(1); }
function either(ls) { return ls.length < 2 ? ls.join('') : ls.slice(0, -1).join(', ') + (ls.length > 2 ? ',' : '') + ' or ' + ls[ls.length - 1]; }
function waiting(live) {
  if (live.some(function (c) { return c.group === 'walk'; })) return '';
  var labels = live.map(function (c) { return low1(c.label); }).filter(function (l, i, a) { return a.indexOf(l) === i; });
  if (!labels.length || labels.length > 4) return '';
  if (live.every(function (c) { return c.group === 'thought'; })) return ' The thought waits for you first: ' + either(labels) + '.';
  if (live.every(function (c) { return c.group === 'sort'; })) return ' It\u2019s still in your hands: ' + either(labels) + '.';
  return ' Right now: ' + either(labels) + '.';
}

/* text: what the player typed. choices: G.choices(). view: G.view() (for the phase). n: how many misses so far (picks the line).
   Returns one of: { id, label } · { ask: [labelA, labelB] } · { meta: 'look'|'help'|'board'|'hint'|'time' } · { miss: line } · { disabled: line } */
function match(text, choices, view, n) {
  var raw = String(text || '').trim(), low = raw.toLowerCase().replace(/[.!?]+$/, '');
  var ph = view && view.phase;
  var blank = choices.filter(function (c) { return !c.disabled && c.label === '[Leave it blank]'; })[0];
  if (!raw) return blank ? { id: blank.id, label: blank.label } : { miss: '' };
  if (/^(l|look|look around|where am i|around|what is here|whats here|what can i do|options|\?)$/.test(low)) return { meta: 'look' };
  if (/^(help|h|how do i play|commands)$/.test(low)) return { meta: 'help' };
  if (/^(hint|hints|choices|show choices|hide choices|buttons)$/.test(low)) return { meta: 'hint' };
  if (/^(board|case board|cards|notes|clues|case|i|inventory)$/.test(low) && !choices.some(function (c) { return /board|case/i.test(c.label); })) return { meta: 'board' };
  if (/^(time|clock|hours|what time is it)$/.test(low)) return { meta: 'time' };

  var live = choices.filter(function (c) { return !c.disabled; });
  var num = /^#?(\d{1,2})$/.exec(low);
  if (num && view && view.showing) { var pick = live[+num[1] - 1]; if (pick) return { id: pick.id, label: pick.label }; }

  var inp = words(raw);
  var ps = choices.map(prep);
  /* The label typed whole always wins, so "Knock" never turns into "Knock again". */
  var bare = /^(say|type|write|ask)$/.test(inp[0]) ? inp.slice(1) : inp;
  var joined = inp.join(''), bareJoined = bare.join('');
  var exact = ps.filter(function (p) { return p.exact && (p.exact === inp.join(' ') || p.ws.join('') === joined || p.ws.join('') === bareJoined); });
  var best = exact.filter(function (p) { return !p.c.disabled; })[0];
  if (best) return { id: best.c.id, label: best.c.label };

  /* Only verbs typed ("knock", "crouch down", "put it back"): fine if exactly one choice here does that. */
  var verbs = inp.filter(function (w) { return weight(w) === 1; });
  if (verbs.length && inp.every(function (w) { return weight(w) < 2; })) {
    var doers = ps.filter(function (p) { return !p.c.disabled && verbs.every(function (v) { return p.ws.some(function (w) { return same(v, w); }); }); });
    var ids = doers.map(function (p) { return p.c.id; }).filter(function (id, i, a) { return a.indexOf(id) === i; });
    if (ids.length === 1) return { id: doers[0].c.id, label: doers[0].c.label };
  }

  var ranked = ps.map(function (p) { return { p: p, s: score(inp, p) }; })
    .filter(function (r) { return r.s >= THRESH; })
    .sort(function (a, b) { return b.s - a.s; });
  if (!ranked.length) {
    /* The questionnaire at 14: whatever she types for what she wants to be, she deletes. */
    var erase = live.filter(function (c) { return /hold DELETE/.test(c.label); })[0];
    if (erase) return { id: erase.id, label: erase.label, erase: true };
    if (HOLLOW[ph] && live.length && live.every(function (c) { return c.group === 'say'; })) {
      var known = live.filter(function (c) { return c.label.charAt(0) !== '['; }).map(function (c) { return c.label.toUpperCase(); });
      return { miss: 'THE CARTRIDGE ONLY KNOWS: ' + known.join(' \u00b7 ') + (blank ? (known.length ? ', OR ' : '') + 'A BLANK BOX' : '') + '.' };
    }
    var pool = HOLLOW[ph] ? MISS.hollow : (live.length && live.every(function (c) { return c.group === 'say'; }) ? MISS.talk : MISS.house);
    var w = waiting(live);
    return { miss: w ? w.slice(1) : pool[(n || 0) % pool.length] };
  }
  var top = ranked[0];
  if (top.p.c.disabled) return { disabled: top.p.c.note ? 'Not yet: ' + top.p.c.note.toLowerCase() + '.' : 'Not yet.' };
  var rival = ranked.filter(function (r) { return !r.p.c.disabled && r.p.c.id !== top.p.c.id && top.s - r.s < TIE; })[0];
  /* An answer is never guessed: if another answer also covers every word typed, ask which. */
  if (!rival && top.p.c.group === 'say') {
    var covers = function (p) { return inp.every(function (x) { return weight(x) < 2 || p.all.some(function (w) { return same(x, w); }); }); };
    if (covers(top.p)) rival = ps.filter(function (p) { return !p.c.disabled && p.c.group === 'say' && p.c.id !== top.p.c.id && covers(p); }).map(function (p) { return { p: p }; })[0];
  }
  if (rival) return { ask: [top.p.c.label, rival.p.c.label] };
  return { id: top.p.c.id, label: top.p.c.label };
}

module.exports = { match: match, words: words, HOLLOW: HOLLOW };

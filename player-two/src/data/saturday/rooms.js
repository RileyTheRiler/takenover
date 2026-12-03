/* Player Two: the rooms that open on Saturday. Content only.
   Same shape as Friday's rooms in ../house.js. The engine merges them in. */
'use strict';

var ROOMS = {
  storage: {
    name: 'Your old room', the: 'your old room', short: 'old room', hub: true, day: 'saturday',
    start: 0, adj: ['front', 'brother', 'sister', 'mother'], adjLabel: { front: 'Go downstairs' },
    note: 'DO NOT',
    desc: 'In daylight your old room is smaller. The chest stands open under the window, the quilt folded over its edge, and the mattress lies where you slept. When you push on the hatch in the ceiling, it won\'t move.',
    loud: ['', ''],
    objects: []
  },

  computer: {
    name: 'The computer room', the: 'the computer room', short: 'computer room', day: 'saturday',
    start: 3, adj: ['den', 'front'],
    opens: 'The computer room door, swollen shut all Friday, gives when you lean on it.',
    note: 'NO NOISE AFTER NINE',
    desc: 'The family computer sits on a desk built for a smaller one, its tower on the floor under a hood of dust. A guitar case leans in the corner, black, with a band sticker peeled down to the glue. On the monitor, on a sticky note gone brittle: NO NOISE AFTER NINE.',
    loud: [
      'The monitor ticks as it cools, though you never turned it on.',
      'From the dark screen comes the faint hum of a game waiting at its menu.'
    ],
    easy: { label: 'Turn the computer on and look', press: 1, distance: 1,
      text: 'The fan spins up like a small plane. A game about little people in little houses loads to its menu, and your old saved household sits there with its tiny picture of a house, waiting for you to click it. You look at it for an hour and click nothing.' },
    hard: { label: 'Plug in the guitar and play it loud', fragment: 'loud',
      text: 'The amp hums when you plug it in. You don\'t remember the chords, and your hands do. You turn it up until the window buzzes in its frame, and you play until the hour runs out, loud enough to reach the street.' },
    objects: ['disc', 'picks']
  },

  brother: {
    name: 'Your brother\'s room', the: 'your brother\'s room', short: 'brother\'s room', day: 'saturday',
    start: 3, adj: ['storage'],
    note: 'KEEP OUT',
    desc: 'Your brother\'s room still smells faintly of rubber and deodorant. Trophies stand in a row on a shelf he put up himself, a little crooked. Weights sit under the bed. A controller lies on the carpet with its thumbsticks worn down to the plastic from your matches. On the door, in a twelve-year-old\'s marker: KEEP OUT.',
    loud: [
      'A trophy on the shelf tips over by itself and lies there.',
      'The controller\'s cord has wound itself around the leg of the bed.'
    ],
    easy: { label: 'Box the trophies', press: 1, distance: 1,
      text: 'You wrap each trophy in newspaper: small gold figures on marble bases, a year on every one. You box them, tape the box shut, and write his name on the lid.' },
    hard: { label: 'Read his note', card: 'His note · rules at twelve',
      text: 'The note is folded into a square small enough to hide in a fist, tucked behind a shelf bracket. His capitals from age twelve, careful, the way you write something you mean to keep.',
      note: ['HOW TO BE A MAN', '1. DONT CRY WHERE THEY CAN SEE.', '2. LIFT EVERY DAY EVEN SUNDAY.', '3. KEEP YOUR ROOM CLEAN SO SHE HAS NOTHING TO SAY.', '4. LOOK AFTER'],
      after: 'The rest of the line is torn away. You fold the note along its creases. Your hand reaches for a pen and stops. You don\'t know yet what you would write back.' },
    objects: ['controller', 'jersey']
  },

  sister: {
    name: 'The sister\'s room', the: 'the sister\'s room', short: 'sister\'s room', day: 'saturday',
    start: 4, adj: ['storage'],
    note: 'PRIVATE',
    desc: 'The sister\'s room is the only tidy room in the house. Books stand spine-out on a white shelf. A pony game cartridge sits on the desk beside a cup of gel pens. The closet door stands open an inch on a row of dresses. Photographs are tucked into the frame of the vanity mirror, every one of them turned around. On the door, in round handwriting you half-recognize: PRIVATE.',
    loud: [
      'The closet door has drifted shut by itself.',
      'All the gel pens in the cup lean the same way, toward the door.'
    ],
    easy: { label: 'Knock, and wait', press: 1, distance: 1,
      text: 'You step back into the hall, pull the door shut, and knock. You wait. Nobody answers, and you stand there long enough to hear the house settle around the door.',
      wrenText: 'You knock on the open door anyway, from the inside. Wren looks up. "It\'s open," she says. "It was always open."' },
    hard: { label: 'Read the papers in her desk', card: 'School papers · a hand you know',
      text: 'The desk drawer holds a year of school papers graded in red: spelling tests, a book report, a map of the harbor with every street labeled. The handwriting is round and careful, and you know where each letter is going before your eye gets there.' },
    objects: ['books', 'pony']
  },

  mother: {
    name: 'Your mother\'s room', the: 'your mother\'s room', short: 'mother\'s room', day: 'saturday',
    start: 5, adj: ['storage'],
    note: 'DON\'T TOUCH MY THINGS',
    desc: 'Her room is a drift of bags and boxes up to the bed, and the bed is unmade, the sheets still in the shape she left them. An old TV with a VCR stands on the dresser beside a row of tapes labeled in a teenager\'s capitals. A clock radio glows on the nightstand next to a book lying face down. In the wall by the door, at the height of a doorknob, there is a hole. The bathroom door stands open on a mirror. Above the bed, in ink older than every other note in the house: DON\'T TOUCH MY THINGS.',
    mirror: 'In the bathroom mirror, for a second, Wren stands where you are standing.',
    loud: [
      'The clock radio clicks over a minute, louder than a clock should.',
      'Something shifts inside the wall, behind the hole, and settles.'
    ],
    easy: { label: 'Tidy a corner and close the door', press: 1, distance: 1,
      text: 'You clear one corner, fold three sweaters, and stack the shoeboxes by size. Then you step out and close the door behind you, gently, the way you closed it as a kid when she was sleeping.' },
    hard: { label: 'Sit on the bed and empty the hole in the wall', fragment: 'hole', hole: true,
      text: 'You sit on the edge of her bed. The mattress still holds her side. You put your hand into the hole in the wall, and it goes further back than a wall should let it.' },
    objects: ['tapes', 'clock', 'book']
  }
};

var OBJECTS = {
  disc: { room: 'computer', name: 'the game\'s case', label: 'Open the game\'s case',
    desc: 'The game\'s case, cracked at the hinge. Inside the cover someone wrote cheat codes in pencil, and under them a column of names, each one rubbed out with an eraser until the paper went soft.',
    thought: 'disc', sort: {
      keep: 'The game\'s case goes in a box, the soft page facing in.',
      donate: 'You set the game in the donation tray. Somebody else can build a house in it.',
      toss: 'The case goes in the black bag. The hinge finally snaps on the way down.' } },
  picks: { room: 'computer', name: 'the tin of guitar picks', label: 'Pick up the tin of guitar picks',
    desc: 'A mint tin of guitar picks in every color, most of them chewed at one corner.',
    thought: 'picks', sort: {
      keep: 'The tin goes in a box. It rattles like a pocket of change.',
      toss: 'You tip the picks into the black bag, and they scatter down the sides like confetti.' } },

  controller: { room: 'brother', name: 'the worn controller', label: 'Pick up the worn controller',
    desc: 'The controller from your matches. Both thumbsticks are worn smooth, the left one more than the right.',
    thought: 'controller', sort: {
      keep: 'You wind the cord around the controller and lay it in a box.',
      donate: 'The controller goes in the donation tray, cord and all.',
      toss: 'The controller goes in the black bag. One button clicks as it lands.' } },
  jersey: { room: 'brother', name: 'the jersey', label: 'Take down the jersey',
    desc: 'A jersey on a hanger on the back of the closet door, number 12, two sizes too big, bought for him to grow into.',
    thought: 'jersey', sort: {
      keep: 'You fold the jersey with the number on top and lay it in a box.',
      donate: 'The jersey goes in the donation tray. Somebody will grow into it.',
      toss: 'The jersey goes in the black bag, the hanger still inside the neck.' } },

  books: { room: 'sister', name: 'the books on her shelf', label: 'Take down the books on her shelf',
    desc: 'Paperbacks with cracked spines: a girl detective series, a book of myths, a horse story read so often that the cover came off.',
    thought: 'books', sort: {
      keep: 'You choose the girl detective books and stand them in a box, spines up.',
      donate: 'The books go in the donation tray in a stack, the coverless one on top.',
      toss: 'The books go in the black bag. You take the girl detectives back out, then put them in again.' } },
  pony: { room: 'sister', name: 'the pony game', label: 'Pick up the pony game',
    desc: 'A pony game, the cartridge label faded by the sun, with a name on the back in silver gel pen rubbed half away.',
    thought: 'pony', sort: {
      keep: 'The pony game goes in a box, label side down.',
      donate: 'The pony game goes in the donation tray. Some kid will love it out loud.',
      toss: 'The pony game goes in the black bag. It makes almost no sound.' } },

  tapes: { room: 'mother', name: 'the tapes', label: 'Play one of the tapes',
    desc: 'The tapes are labeled in a teenager\'s capitals: show titles, episode numbers, dates. You choose one and push it into the VCR. The picture rolls, then holds.',
    fragment: 'tapes', thought: 'tapes', sort: {
      keep: 'You take the tapes off the dresser, all of them, and they fill a box to the top.',
      toss: 'The tapes go in the black bag, clattering like dominoes.' } },
  clock: { room: 'mother', name: 'the clock radio', label: 'Pick up the clock radio',
    desc: 'A clock radio with red numbers, still keeping time. The alarm switch is set to MUSIC.',
    fragment: 'alarm', thought: 'clock', sort: {
      keep: 'You unplug the clock radio. The red numbers go out, and it goes in a box.',
      donate: 'The clock radio goes in the donation tray, still set to MUSIC.',
      toss: 'You pull the plug, and the clock radio goes in the black bag with its cord trailing.' } },
  book: { room: 'mother', name: 'the book on her nightstand', label: 'Pick up the book on her nightstand',
    desc: 'A self-help book with its spine broken at the same chapter. She underlined in pen and wrote YES in the margins. Her bookmark is a postcard of a beach, blank on the back, never sent.',
    thought: 'book', sort: {
      keep: 'The book goes in a box with the postcard still marking her place.',
      donate: 'You slide the postcard out and put the book in the donation tray. The postcard goes in your pocket.',
      toss: 'The book goes in the black bag. The postcard stays in it, marking her place.' } }
};

var THOUGHTS = {
  disc: { text: 'I built a whole family in there and never once let them leave the house.', answer: null,
    stay: 'You let it stay. You remember the little people walking into walls, and you placing every door yourself.' },
  picks: { text: 'I practiced with the door shut and a towel along the bottom of it.', answer: null,
    stay: 'You let it stay. You can still feel the towel under your heel, keeping the sound in.' },
  controller: { text: 'We played until the TV went to static. He never once let me win.', answer: null,
    stay: 'You let it stay. His shoulder against yours on the carpet, both of you leaning into every turn.' },
  jersey: { text: 'Everyone said he would grow into it. He did.', answer: null,
    stay: 'You let it stay. You remember the hem down past his knees, and him wearing it anyway.' },
  books: { text: 'I read every one of these. I couldn\'t tell you when.', answer: null,
    stay: 'You let it stay. You open the myths and know which page has the drawing of the girl with the lamp.' },
  pony: { text: 'Somebody played this with the sound off.', answer: null,
    stay: 'You let it stay. A thumb on the volume wheel, rolled all the way down, every time.' },
  tapes: { text: 'I taped them on her machine because she never checked it.', answer: null,
    stay: 'You let it stay. The click of the record button, and you holding your breath until it caught.' },
  clock: { text: 'She set it to music and never once to the buzzer.', answer: null,
    stay: 'You let it stay. You turn the alarm switch from MUSIC to OFF and back again.' },
  book: { text: 'She wanted it to work so badly.', answer: null,
    stay: 'You let it stay. You read one sentence she underlined twice, and you put the book down where she left it.' }
};

var FRAGMENTS = {
  loud: { card: 'The loud afternoon · aren\'t you supposed to be sick',
    text: 'A weekday afternoon, school going on without you, the amp turned all the way up. Through the ceiling, from a door upstairs, a sister\'s voice: "Aren\'t you supposed to be sick?" You played louder.' },
  tapes: { card: 'Tapes · your shows, her TV',
    text: 'Your shows, taped late and watched again on her TV while she worked overtime. You learned every line of a world where people said what they meant.' },
  alarm: { card: 'Alarm melody · a whole song',
    text: 'You were very small, in this bed, and the radio came on soft. A melody you have never heard since. She was asleep beside you, and for one whole song nobody in the house was angry.' },
  hole: { card: 'The hole · fed by hand',
    text: 'Your hand remembers this first. You were small, and you fed the hole whatever you couldn\'t keep: a note, a drawing, a barrette. She found out and taped it over, and you kept finding a way in.' },
  nightmare: { card: 'The nightmare · a plume, a truck',
    text: 'You dream of her window: a plume standing on the horizon, and a truck coming down the road straight at the glass, and your feet won\'t move. You wake before it gets there. You always did.' }
};

/* What comes back out of the hole: each Friday thought she pushed down, changed by Wren's distance.
   gentle at distance 5 or less, sharp above. */
var RETURNS = {
  leash: { gentle: 'She knew how to be gentle. You watched her do it every morning, and you learned it from her anyway.',
    sharp: 'She had gentleness in her the whole time. She gave it to the dogs.' },
  pins: { gentle: 'You sewed a pocket where one was needed, and it held for twenty years.',
    sharp: 'You fixed things in that house and waited to be thanked, and the pocket outlasted the waiting.' },
  floss: { gentle: 'A trap with one end tied is mostly a string. You were playing.',
    sharp: 'You wanted someone to fall, and you were the only one on the stairs.' },
  candles: { gentle: 'She kept a light ready for the next storm, for all of you.',
    sharp: 'She kept them in reach for twenty years and never lit one for you.' },
  strainer: { gentle: 'The cable car made it all the way across. Somebody was on the other side to catch it.',
    sharp: 'You built something that crossed a gap once, and then you took the string down.' },
  menus: { gentle: 'You learned to eat standing up, and you learned to feed yourself.',
    sharp: 'Nobody ever pulled out a chair for you, and you stopped looking at the chairs.' },
  blanket: { gentle: 'The corner is still yours. The loose thread still fits your fingers.',
    sharp: 'You took one corner of everything and called it enough.' },
  guide: { gentle: 'You circled what you loved, small, and you kept on circling.',
    sharp: 'You only ever loved things in pencil, where they could be rubbed out.' },
  folder: { gentle: 'You lost a name tag once. A name is harder to lose.',
    sharp: 'Every September she asked, and every September you had no answer ready.' },
  ledger: { gentle: 'She had a younger hand once, before the capitals. So did you.',
    sharp: 'She learned to write in capitals so nobody could read her mood. You learned it from her.' }
};
var HOLE_EMPTY = 'Behind the dust you find a marble and a square of folded paper with nothing written on it.';

/* The first time she walks into a Friday room by daylight. */
var DAYLIGHT = {
  laundry: 'By day the laundry room is all lint and sun. The chewed blinds throw a ragged stripe across the dryer.',
  front: 'Daylight finds its way around the edges of the planks and lies on the stairs in thin gold lines.',
  kitchen: 'In daylight the kitchen shows its age: the grout gone grey, a calendar still on the month she died.',
  den: 'By day the den is only brown. The TV screen shows the window and nothing else.',
  dining: 'Daylight gets no further into the dining room than the first stack of boxes.'
};

/* Friday rooms reach new places on Saturday. */
var ADJ_SAT = { front: ['storage', 'computer'], den: ['computer'] };
var ADJ_LABEL = { storage: 'Climb the stairs' }; // from the front room only

/* The note on each door that locks on Sunday. Her hand, in capitals that look like her mother's. */
var SECOND_NOTES = {
  laundry: 'SHUT IT BEHIND YOU.',
  front: 'THEY ALWAYS LEAVE. LEAVE FIRST.',
  kitchen: 'DON\'T MAKE A FUSS.',
  den: 'YOU\'RE TOO MUCH.',
  dining: 'YOU RUIN THINGS.',
  computer: 'NOBODY WANTS TO HEAR IT.',
  brother: 'DON\'T CRY WHERE THEY CAN SEE.',
  sister: 'LEAVE HER ALONE.',
  mother: 'KEEP YOUR MOUTH SHUT.'
};

var LOCKED2 = {
  laundry: 'The laundry room has locked. The back door is on the far side of it now, and the dryer turns over once behind the door, empty.',
  front: 'The front room has locked, planks and stairs and all. You come down the narrow back staircase again, the one you can never find in daylight.',
  kitchen: 'The kitchen has locked. Behind the door the tap spits, and keeps spitting.',
  den: 'The den has locked. Under the door, the light of the TV moves over the carpet.',
  dining: 'The dining room has locked. The boxes behind the door don\'t make a sound.',
  computer: 'The computer room has locked. Through the door, very faintly, a single guitar string is still ringing.',
  brother: 'Your brother\'s room has locked. KEEP OUT is still on the door, and now there is another note under it.',
  sister: 'The sister\'s room has locked. Inside, someone is folding sweaters, one at a time.',
  mother: 'Your mother\'s room has locked. The clock radio is playing behind the door, a melody you almost know.'
};

module.exports = { DAYLIGHT: DAYLIGHT, ROOMS: ROOMS, OBJECTS: OBJECTS, THOUGHTS: THOUGHTS, FRAGMENTS: FRAGMENTS, RETURNS: RETURNS, HOLE_EMPTY: HOLE_EMPTY,
  ADJ_SAT: ADJ_SAT, ADJ_LABEL: ADJ_LABEL, SECOND_NOTES: SECOND_NOTES, LOCKED2: LOCKED2 };

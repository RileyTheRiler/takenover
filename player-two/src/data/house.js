/* Player Two: the ground floor on Friday night. Content only.
   Each room: a note from her mother, an easy act (obeys the note), a hard thing (breaks it),
   two objects to sort, and a thought in every object.
   Pressure runs 0 to 10. Effects are applied by the engine; numbers live here so tuning stays in data. */
'use strict';

var ROOMS = {
  laundry: {
    name: 'The laundry room', the: 'the laundry room', short: 'laundry room',
    start: 1, adj: ['kitchen'],
    note: 'SHUT THE BACK DOOR. THE DOGS.',
    desc: 'A washer and a dryer side by side, the dryer door hanging open as if it just finished. The blinds on the back door are chewed ragged at dog height, and the dogs are years gone. Above the boiler, on a nail in the pipe, hangs a ring of rusted keys. Taped to the back door, in your mother\'s upright capitals: SHUT THE BACK DOOR. THE DOGS.',
    loud: [
      'The dryer ticks as it cools, though nobody has run it.',
      'The back door rattles in its frame, the way it did when the dogs wanted in.'
    ],
    easy: { label: 'Stand in the warm air', press: 0, distance: 0,
      text: 'You stand in front of the open dryer and let the warm air reach your hands. The hour goes by like that. Nothing in the house gets louder.' },
    hard: { label: 'Take down the keys', fragment: 'keys',
      text: 'You stand on the detergent box and reach over the boiler. The keys come off the nail with a scrape of rust. Twelve of them, and you can\'t name a single lock they fit.' },
    objects: ['leash', 'pins']
  },

  front: {
    name: 'The front room', the: 'the front room', short: 'front room',
    start: 4, adj: ['den', 'dining'],
    note: 'DO NOT REMOVE',
    desc: 'The front room keeps its curtains shut. Three planks cross the front door, screwed into the frame from the inside, and behind them the glass is still broken from the year of the storm. Pen on the middle plank: DO NOT REMOVE. Floss runs twice around the foot of the banister, white gone grey. The stairs go up into the dark.',
    loud: [
      'A draft comes in around the planks and moves the floss across the first stair.',
      'Something taps on the far side of the planks, patient, like a knuckle that already knows the answer.'
    ],
    easy: { label: 'Test the planks', press: 1, distance: 1,
      text: 'You put your shoulder to the planks and push. They hold. They have held for twenty years, and they hold for you.' },
    hard: { label: 'Lift one plank an inch',
      dayText: 'You fetch the screwdriver from the kitchen drawer and lever the bottom plank an inch from the frame. Daylight comes through the gap, white and salty. You can see a slice of the street and a neighbor\'s mailbox. A sheet of paper is taped to the inside of the door, past the broken glass, and from here you can read YOU\'D BE and no more.',
      text: 'You fetch the screwdriver from the kitchen drawer and lever the bottom plank an inch from the frame. Night air comes through the gap, wet and salty. You can see a slice of the street and a neighbor\'s porch light. A sheet of paper is taped to the inside of the door, past the broken glass, and from here you can read YOU\'D BE and no more.' },
    objects: ['floss', 'candles'],
    stairs: true
  },

  kitchen: {
    name: 'The kitchen', the: 'the kitchen', short: 'kitchen',
    start: 3, adj: ['laundry', 'den', 'dining'],
    note: 'CLEAN UP AFTER YOURSELF',
    desc: 'The kitchen smells of cold coffee and dish soap. The tap spits before it runs. A drawer by the stove won\'t close over a fat stack of takeout menus, and a chipped enamel strainer hangs on a hook above the sink. Taped to the cabinet over the kettle: CLEAN UP AFTER YOURSELF.',
    loud: [
      'The tap lets go of one drop, then another, at the speed of a slow clock.',
      'The kettle ticks on the cold burner as if someone lit it.'
    ],
    easy: { label: 'Make tea for one', press: 1, distance: 1,
      text: 'You fill the kettle, wait for the tap to finish spitting, and make one cup. "Okay," you say to the kitchen, about nothing. You wash the cup, dry it, and put it back where it lives.' },
    hard: { label: 'Leave your cup in the sink', flag: 'twoCups',
      text: 'You make tea, drink it at the counter, and set the cup in the sink without washing it. It sits there. The house does nothing about it. After a while you take a second cup down from the cabinet and set it beside the first, and you couldn\'t say why.' },
    objects: ['strainer', 'menus']
  },

  den: {
    name: 'The den', the: 'the den', short: 'den',
    start: 3, adj: ['kitchen', 'front'],
    note: 'TV OFF AT TEN',
    desc: 'The den is the darkest room on the floor: wood panels and a brown couch with the cushions sunk. The old TV sits on a cart with its antennas crossed, and a strip of masking tape across the top says TV OFF AT TEN. A crocheted blanket lies folded over the arm of the couch. A TV guide lies open on the cushion, a whole week of it circled.',
    loud: [
      'The dead screen holds a small grey copy of the room.',
      'Through the wall, faint, an audience laughs at something nobody said.'
    ],
    easy: { label: 'Watch the sitcom', press: 1, distance: 1, fragment: 'laugh',
      text: 'You turn the dial until you find it, the same show, still on somewhere at this hour. A family in a bright kitchen talks over each other, and the audience laughs at every pause. You watch until you stop thinking. When you look up, the hour is gone.',
      late: 'It is past ten. You keep the volume low enough for her rule to sleep through it.' },
    hard: { label: 'Turn it off and sit in the quiet', flag: 'chirp',
      text: 'You turn the TV off. The picture shrinks to a white dot and goes. You sit on the sunk couch in the quiet for a long time, and the quiet has a sound in it: somewhere above you, a small electronic chirp, twice.' },
    objects: ['blanket', 'guide']
  },

  dining: {
    name: 'The dining room', the: 'the dining room', short: 'dining room',
    start: 4, adj: ['kitchen', 'front'],
    note: 'DON\'T TOUCH MY THINGS',
    desc: 'Nobody ever ate in the dining room. Boxes stand in it floor to ceiling, labeled in your mother\'s capitals by year and subject: TAXES 2011, RECEIPTS, DESK. A path one person wide runs between them to a table you can only see the legs of. A bottle stands in the gap between two boxes, half full, the cap on tight. On the nearest stack: DON\'T TOUCH MY THINGS.',
    loud: [
      'Somewhere in the stacks a box shifts and settles.',
      'The path between the boxes has narrowed. You have to turn sideways now.'
    ],
    easy: { label: 'Stack the boxes without opening them', press: 1, distance: 1,
      text: 'You square the stacks so the corners line up. You read every label and open nothing. When you finish, the room looks exactly the way she kept it.' },
    hard: { label: 'Open her boxes', fragment: 'uniform',
      text: 'You choose the box marked DESK and cut the tape. Ledgers, filed in order, every column added twice. Under them, wrapped in a pillowcase, a frame: your school photograph at twelve, in uniform, with a brass plate on the bottom engraved with the name of her firm.' },
    objects: ['folder', 'ledger']
  }
};

var ORDER = ['laundry', 'front', 'kitchen', 'den', 'dining'];
/* When two rooms tie for most avoided, the earlier one here locks. */
var LOCK_TIES = ['dining', 'front', 'den', 'kitchen', 'laundry'];

var OBJECTS = {
  leash: { room: 'laundry', name: 'the dog leash', label: 'Pick up the dog leash',
    desc: 'A red leash, still clipped to the back doorknob, the clip gone stiff. The loop at the end has a dark patch where one hand always held it.',
    thought: 'leash', sort: {
      keep: 'You coil the leash and lay it in a box. It takes up almost no room.',
      donate: 'The leash goes in the donation tray. Some other dog, some other door.',
      toss: 'You drop the leash in a black bag. The clip clacks once against the bottom.' } },
  pins: { room: 'laundry', name: 'the clothespin bag', label: 'Pick up the clothespin bag',
    desc: 'A cloth bag of wooden clothespins on a hook by the dryer. Someone stitched a pocket onto the front by hand, crooked, in thread that almost matches.',
    thought: 'pins', sort: {
      keep: 'The clothespin bag goes in a box. It rattles when you shift the box, a small wooden sound.',
      donate: 'You set the clothespins in the donation tray. Somebody will hang a wash with them.',
      toss: 'The clothespins go in the black bag, crooked pocket and all.' } },

  floss: { room: 'front', name: 'the floss on the banister', label: 'Unwind the floss on the banister',
    desc: 'Dental floss, wound twice around the bottom post of the banister and knotted once. The loose end trails across the first stair and stops. It goes nowhere.',
    thought: 'floss', sort: {
      keep: 'You wind the floss around two fingers, slide it off in a loop, and lay it in a box.',
      toss: 'You cut the floss at the post. It drops across the stair, and you sweep it into the bag.' } },
  candles: { room: 'front', name: 'the storm candles', label: 'Pick up the storm candles',
    desc: 'A coffee can of white candle stubs on the windowsill, all burned to the same height. Your mother bought them the week of the storm. Nobody lit them again.',
    thought: 'candles', sort: {
      keep: 'The coffee can goes in a box. The stubs knock together softly when you lift it.',
      donate: 'The candles go in the donation tray. Someone else can keep them in reach.',
      toss: 'You tip the stubs into the black bag. They weigh less than they look.' } },

  strainer: { room: 'kitchen', name: 'the chipped strainer', label: 'Take down the chipped strainer',
    desc: 'An enamel strainer, white with a blue rim, chipped to the black metal in three places. Two small holes are punched near the rim, as if somebody once ran a string through it.',
    thought: 'strainer', sort: {
      keep: 'You wrap the strainer in a dish towel and lay it in a box.',
      donate: 'The strainer goes in the donation tray by the back door.',
      toss: 'The strainer goes in a black bag. The enamel rings once against something hard.' } },
  menus: { room: 'kitchen', name: 'the takeout menus', label: 'Pull out the takeout menus',
    desc: 'Forty menus, maybe more, rubber-banded by cuisine. Your mother circled the same dish on every one in the same pen and wrote the price beside it, to check them against.',
    thought: 'menus', sort: {
      keep: 'You put the whole stack in a box, rubber bands and all.',
      toss: 'The menus go in a black bag in their rubber bands, a whole city of dinners.' } },

  blanket: { room: 'den', name: 'the crocheted blanket', label: 'Pick up the crocheted blanket',
    desc: 'Squares of orange, brown, and a yellow gone the color of weak tea, joined in rows. One corner has come unraveled where someone worked a thread loose during a long show.',
    thought: 'blanket', sort: {
      keep: 'You fold the blanket with the loose corner inside and lay it in a box. It fills most of the box.',
      donate: 'The blanket goes in the donation tray, folded the way she folded it.',
      toss: 'You stuff the blanket into a black bag and have to sit on the bag to tie it.' } },
  guide: { room: 'den', name: 'the TV guide', label: 'Pick up the TV guide',
    desc: 'A TV guide from a week nobody would remember, folded back to Thursday. Your mother circled her programs in pen. Someone else circled others, smaller, in pencil.',
    thought: 'guide', sort: {
      keep: 'The TV guide goes in a box, still folded back to Thursday.',
      toss: 'The TV guide goes in the black bag. Thursday goes with it.' } },

  folder: { room: 'dining', name: 'the school folder', label: 'Pull out the school folder',
    desc: 'A blue school folder wedged between two boxes. Inside: a permission slip, a spelling test with a gold star, and a sticker name tag, HELLO MY NAME IS, with the name scratched out in blue pen until the paper tore. A note in your mother\'s capitals is paperclipped to it: WHERE IS YOUR NAME TAG.',
    fragment: 'nametag', thought: 'folder', sort: {
      keep: 'The folder goes in a box with the name tag still inside it.',
      toss: 'The folder goes in the black bag. You keep your hand on the bag a moment after.' } },
  ledger: { room: 'dining', name: 'a ledger from her firm', label: 'Open a ledger from her firm',
    desc: 'A green ledger with a cracked spine. Every client in a column, every column totaled, every total checked with a small tick. Inside the front cover she wrote her own name and the date she started, in handwriting that slants a little, younger than the capitals.',
    thought: 'ledger', sort: {
      keep: 'The ledger goes in a box. It weighs more than a book that size should.',
      toss: 'The ledger goes in the black bag with the receipts. Every column still adds up.' } }
};

/* A thought is a sentence in her own voice. Let it stay (an hour, eases the room) or push it down (free, presses the room).
   answer: reserved for the full game's third verb, "Answer it". Null for every Friday thought. */
var THOUGHTS = {
  leash: { text: 'She was gentler with the dogs than with anyone.', answer: null,
    stay: 'You let the sentence finish. You remember her kneeling on this floor to clip the leash on, talking to the dogs in a voice she kept for them.' },
  pins: { text: 'I sewed that pocket. Nobody ever asked who did.', answer: null,
    stay: 'You let it stay. You run your thumb along the crooked stitches, and they hold.' },
  floss: { text: 'Somebody was supposed to trip on this.', answer: null,
    stay: 'You let it stay. You sit on the bottom stair with the floss across your knee and listen, the way you once listened here for footsteps.' },
  candles: { text: 'She kept them in reach for twenty years.', answer: null,
    stay: 'You let it stay. You stand the can back on the sill, where her hand would find it in the dark.' },
  strainer: { text: 'We made it into a cable car. It ran from chair to chair all afternoon.', answer: null,
    stay: 'You let it stay. Two chair backs, a length of string, the strainer swaying across the gap with a toy inside. Somebody was laughing on the other side.' },
  menus: { text: 'I learned to eat standing up in here.', answer: null,
    stay: 'You let it stay. You stand at the counter where you always stood and look at the chair nobody pulled out.' },
  blanket: { text: 'That was my corner. I always took that corner.', answer: null,
    stay: 'You let it stay. Your fingers find the loose thread before your eyes do.' },
  guide: { text: 'I circled mine in pencil, small, where she wouldn\'t look.', answer: null,
    stay: 'You let it stay. You find your own circles, faint as breath: Tuesday at eight, Thursday at half past seven.' },
  folder: { text: 'Every September she asked me where it went.', answer: null,
    stay: 'You let it stay. You sit on a box with the folder open on your knees, the way you once sat outside her door with it, waiting to be asked.' },
  ledger: { text: 'She had good handwriting before she had rules.', answer: null,
    stay: 'You let it stay. You trace her name inside the cover. The pen pressed lightly back then.' }
};

/* Pushing a thought down sends it into the hole in her mother's wall upstairs. One line per push; never explained. */
var PUSH = [
  'You push it down. Upstairs, in your mother\'s room, something small drops inside the wall.',
  'You push it down. Somewhere over your head, the plaster takes it without a sound.',
  'Down it goes. Above you, a soft knock inside the wall, like a coin reaching the bottom of a jar.',
  'You push it down. Upstairs, the wall in her room settles around it.',
  'You swallow it. A whisper of grit runs down the inside of a wall upstairs.',
  'You push it down. The house takes it in, somewhere in her room, somewhere dark.',
  'Down. Above you, something papery slides an inch and stops.',
  'You push it down. The wall upstairs holds one more thing now.',
  'You push it down, and the ceiling ticks once in the corner over the stairs.',
  'You push it down. In your mother\'s room, the hole in the wall is a little less empty.'
];

/* Memory fragments: each one also becomes a card on the case board. */
var FRAGMENTS = {
  detergent: { card: 'Detergent · the way in',
    text: 'The detergent reaches you before the light does: warm, clean, the one good smell this house ever had. For a second you are coming home from school through the back door, and nothing has happened yet.' },
  keys: { card: 'Keys · hidden on purpose',
    text: 'A voice comes back before the picture does. Your mother in this doorway, shouting liar, and the keys in your coat pocket the whole time. You did hide them. You still can\'t say why.' },
  laugh: { card: 'Laugh track · through the wall',
    text: 'The laugh track comes back to you through a wall, years ago, at night. You lay in bed and listened to a family on TV who talked to each other, and you breathed in time with the laughs.' },
  nametag: { card: 'Name tag · HELLO MY NAME IS {old}',
    text: 'You lost it the first week of school, in a house where nothing could ever be found, and you took the blame for it. You remember the scratching better than the name. Someone pressed hard.' },
  uniform: { card: 'Uniform photo · framed for her coworkers',
    text: 'She kept it on her desk at work. When coworkers asked about her family, she had a picture ready. The face in the frame is waiting for the photograph to be over.' },
  floss: { card: 'Floss · a trap with one end',
    text: 'At the fourth stair the floss comes back to you. A trap, meant for your brother and your sister. You sat on this stair a whole afternoon and never worked out how to tie the far end.' }
};

var STATE_WORDS = { keep: 'Keep it', donate: 'Donate it', toss: 'Throw it out' };

module.exports = { ROOMS: ROOMS, ORDER: ORDER, LOCK_TIES: LOCK_TIES, OBJECTS: OBJECTS, THOUGHTS: THOUGHTS, PUSH: PUSH, FRAGMENTS: FRAGMENTS, STATE_WORDS: STATE_WORDS };

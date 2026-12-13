/* Player Two: Monday's places before first light. The garage and the backyard, their objects and thoughts,
   the doors the keys open, the night of the split in pieces, and the fragments. Content only.
   Same shapes as ../sunday/rooms.js. Nobody misgenders her on Monday. */
'use strict';

var ROOMS = {
  garage: {
    name: 'The garage', the: 'the garage', short: 'garage', day: 'monday',
    start: 3, adj: ['laundry', 'yard'], adjLabel: { laundry: 'Go back into the laundry room', yard: 'Go out the garage side door' },
    note: '',
    desc: 'The garage smells of oil and wet cardboard. Decades of it stand in towers: paint cans, a bicycle on two flat tires, Christmas in bin bags, a lawn chair folded around itself. Through the side window, the streetlight shows the curb where the van will park.',
    loud: [
      'Somewhere in the towers a paint can settles, with a sound like a cough.',
      'The ladder to the garage attic creaks, though nobody is on it.'
    ],
    easy: { label: 'Carry boxes to the curb for the van', press: 1, distance: 1,
      text: 'You carry your mother\'s towers out to the curb one at a time under the streetlight: the paint cans, the bicycle, Christmas. By the end of the hour the curb is a wall, and the garage echoes when you breathe.' },
    hard: { label: 'Climb into the garage attic', text: 'You have already been up.' },
    look: { label: 'Look closer at the ladder', card: 'Q · Did I climb up after them?',
      text: 'The rungs are worn bright in the middle, where feet go. On the third rung from the top, someone scratched a line into the paint at the height of a child\'s reach, then a second line a little higher, and then stopped.' },
    objects: ['carrier']
  },

  yard: {
    name: 'The backyard', the: 'the backyard', short: 'backyard', day: 'monday',
    start: 5, adj: ['laundry', 'garage', 'den', 'dining'],
    adjLabel: { laundry: 'Go in by the back door', garage: 'Go in by the garage side door', den: 'Go in through the glass door', dining: 'Go in by the dining room\'s side door' },
    note: '',
    desc: 'Outside, the dark is soft and wet. The dog run is a rectangle of bare earth behind a sagging fence, its gate tied shut with twine. Past it lies the pond: black water under a skin of leaves, and the rescued turtle\'s flat stone at the edge. Behind you, the den\'s glass door gives back the yard and the shape of you standing in it. At the far end, past the pond, the old shed leans into the hedge with its door shut.',
    loud: [
      'Something moves in the reeds at the edge of the pond and goes still.',
      'The glass door behind you ticks in its frame, the way it did at night when you were small.'
    ],
    easy: { label: 'Keep to the path along the house', press: 1, distance: 1,
      text: 'You keep to the path along the wall of the house, eyes on your feet, the way you always crossed this yard. The pond stays a sound at the edge of things, and you let it.' },
    hard: { label: 'Lift the lantern toward the pond', fragment: 'raptor',
      text: 'You take the little camping lantern off the laundry shelf, switch it on, and lift it the way the detective does. Then you walk toward the pond. For twenty years something with claws and a long jaw stood out here in the dark and watched the glass door. The light finds it at the water\'s edge: a heron, grey, on one leg in the shallows, still as a post. It is watching the water for fish. It does not look at the house. When the light reaches it, it opens its wings, unhurried, lifts over the hedge, and is gone.' },
    look: { label: 'Look closer at the glass door', card: 'Q · What was I really afraid of?',
      text: 'From out here the glass door shows the den, lit by the lamp you left on: the couch, the old TV, the square of carpet where you used to sit. From the yard it looks like any room anyone could walk into.' },
    objects: ['bowls']
  }
};

var OBJECTS = {
  carrier: { room: 'garage', name: 'the turtle carrier', label: 'Pick up the tub with holes in the lid',
    desc: 'A plastic tub with air holes punched in the lid from the inside, the edge of every hole still sharp. TURTLE, in your mother\'s capitals, on a strip of masking tape. A dry leaf in the bottom.',
    thought: 'carrier',
    sort: {
      keep: 'You fit the lid back on the tub and set it in a box. It weighs almost nothing.',
      donate: 'The tub goes on the donation pile. Somebody will need to carry something small somewhere.',
      toss: 'The tub goes out to the curb with the rest. The leaf stays in it.' } },
  bowls: { room: 'yard', name: 'the dog bowls', label: 'Pick up the dog bowls by the run',
    desc: 'Two steel dog bowls stacked upside down by the gate of the run, rain pooled on the top one. The dogs\' names are scratched into the rims with a nail, in capitals you know.',
    thought: 'bowls',
    sort: {
      keep: 'You tip the rain out of the bowls and nest them in a box, one inside the other.',
      donate: 'The bowls go on the donation pile. Some dog will eat out of them and never know.',
      toss: 'The bowls go out to the curb, ringing against each other all the way.' } }
};

var THOUGHTS = {
  carrier: { text: 'She punched every hole by hand so it could breathe.',
    stay: 'You let it stay: her at the kitchen table with a screwdriver, careful with every hole, for something that could never thank her. It is true. It sits in the room beside everything else that is true, and none of it cancels any of the rest.' },
  bowls: { text: 'You left them all here. You always leave first.',
    stay: 'You let it stay, and look at it in the lantern light the way you would look at anything someone else left out in the yard.' }
};

/* Thoughts she can answer on Monday, with Sunday's. */
var ANSWERS = {
  bowls: 'You answer it the way you would answer anyone who said it to a friend of yours. You left because staying was costing you everything you had. You came back when it mattered, and you are still here before dawn in the wet grass. Leaving to stay alive is its own way of staying. The thought sits with that a while, and settles.'
};

/* The keys. The garden key opens any door that locked in her hand. Her mother's keys open her mother's lock. */
var KEYS = {
  garden: { label: 'Turn the garden key in the {short} door', note: 'free',
    text: 'You hold the garden key up to the {short} door. The note is still taped at eye level, in capitals that look like your mother\'s and aren\'t: {note} There is no lock on this side the key could fit. You turn it in the air in front of the note anyway, the way the detective would. The tape lets go. The note comes down into your hand, and the door swings in.',
    card: 'Garden key · the {short} door, opened by its writer' },
  mother: { label: 'Try your mother\'s keys in the {short} door', note: 'free', missing: 'her keys hang over the boiler',
    text: 'Your mother\'s keys are cold from your pocket. Twelve of them, and you still couldn\'t name a lock they fit. You try them one at a time in the {short} door, under LEAVE THIS ONE FOR ME. The ninth one turns. Her note stays where she taped it, and the door opens under it.',
    card: 'Her keys · the {short} door, the ninth key' }
};

/* The night of the split, in pieces. Three objects in the garage attic, one piece each. It never comes back whole. */
var LOFT = {
  dust: { label: 'Look at the shelf',
    desc: 'In the dust on the shelf, two clean rectangles lie side by side, the size of two handhelds, a cable\'s width apart. Twenty years of dust has settled on everything else up here and never quite closed them.',
    coming: 'Something starts to come back. A sound, first.',
    stay: 'You let it come. Rain on this roof, loud, and below it the ladder unfolding with its long metal groan, late, after everyone should have been asleep. Footsteps on the rungs. Then nothing for a long time.',
    push: 'You push it down before it can arrive. The rain stays on the roof where it belongs, twenty years away.',
    frag: 'split1' },
  shoebox: { label: 'Open the shoebox',
    desc: 'The shoebox holds what came in the box with the handhelds: the instruction booklet for Lantern Hollow, two warranty cards nobody filled in, and the twist-tie from the link cable. On the booklet\'s cover the boy detective stands in front with his notebook, and a step behind him the girl holds up her lantern. Across the top, in your mother\'s capitals: NOT AT THE TABLE.',
    coming: 'A voice is coming back. You know whose before it gets here.',
    stay: 'You let it come. Her voice at the foot of the ladder: "You\'re too old to be playing pretend." No name in it. She didn\'t need one. It was the last thing she said that night, or the only thing you kept.',
    push: 'You push it down before the words arrive. You keep the shape of her voice and none of what it said.',
    frag: 'split2' },
  window: { label: 'Look out the little window',
    desc: 'A window the size of a book sits low in the gable, over the garage door. Through it you can see the curb, the street, and the corner of the upstairs hall window of the house, lit faintly from inside, the way it is lit now.',
    coming: 'A few seconds are coming back. They are yours.',
    stay: 'You let them come. You, fourteen, in the upstairs hall in the dark, carrying something that weighs nothing at all from your room to the room next door. You set it down very carefully, the way you set down anything asleep. You stand in that doorway a moment longer, and then the picture goes, and the hall is only a hall.',
    push: 'You push it down before it can show you anything. The upstairs window stays a window.',
    frag: 'split3' },
  cable: { label: 'Lift down the link cable',
    desc: 'A link cable hangs from a nail in the rafter, coiled in a figure eight, both plugs still bent from being pulled out too fast.',
    coming: 'Something comes back through your hands before it reaches your head.',
    stay: 'You let it come. The carpet in your room, cross-legged, both handhelds open, one on each knee. On the left screen the boy closes a case and the chime plays. On the right screen the girl with the lantern waits at the end of the first lane, where she has waited all spring. Your left thumb on one d-pad, your right thumb on the other. Nobody else on the carpet. When the stairs creaked, you closed the right one first.',
    push: 'You push it down before it reaches your hands. The cable stays a cable, coiled on its nail.',
    frag: 'split4' }
};
var LOFT_ORDER = ['dust', 'shoebox', 'window', 'cable'];

var FRAGMENTS = {
  split1: { card: 'The night of the split · rain, and the ladder', text: 'It stays with you: the rain, the ladder, the long quiet after.' },
  split2: { card: 'The night of the split · too old to be playing pretend', text: 'It stays with you: one sentence, and the click of the light going off below.' },
  split3: { card: 'The night of the split · carrying something light next door', text: 'It stays with you: something carried, set down, left to sleep.' },
  split4: { card: 'The night of the split · both handhelds, one pair of hands', text: 'It stays with you: two screens, two thumbs, and nobody else on the carpet.' },
  raptor: { card: 'The raptor · a heron, waiting for fish',
    text: 'It comes back whole, for once: you, small, on the den carpet at night, the glass door black, and something in it with claws and teeth, and you unable to look away and unable to tell anyone. You thought it was waiting for you. It was waiting for fish.' },
  balcony: { card: 'The balcony · locked out of both',
    text: 'It comes back: being out here in your socks, years ago, with both doors locked, your brother\'s on one side and the girl\'s room on the other, and nobody coming. You stood in the middle, exactly in the middle, until someone remembered you were out there.' }
};

/* New ways through the house on Monday. Each door is listed on both sides. */
var ADJ_MON = { laundry: ['garage', 'yard'], den: ['yard'], dining: ['yard'] };
var ADJ_LABEL = { 'laundry>garage': 'Go through to the garage', 'laundry>yard': 'Go out the back door', 'den>yard': 'Go out through the glass door',
  'dining>yard': 'Go out by the side door', 'kitchen>yard': 'Climb out the window over the sink', 'yard>kitchen': 'Climb in by the window over the sink',
  'computer>yard': 'Climb out the window by the desk', 'yard>computer': 'Climb in by the computer room window' };

module.exports = { ROOMS: ROOMS, OBJECTS: OBJECTS, THOUGHTS: THOUGHTS, ANSWERS: ANSWERS, KEYS: KEYS, LOFT: LOFT, LOFT_ORDER: LOFT_ORDER,
  FRAGMENTS: FRAGMENTS, ADJ_MON: ADJ_MON, ADJ_LABEL: ADJ_LABEL };

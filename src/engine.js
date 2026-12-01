/* The Back of the House: engine and content. No DOM in this file. */
(function (root) {
'use strict';

var BACK = ['mother', 'library', 'dining'];
var ROOMS = {
  mother:    { name: "Mother's room",   the: "Mother's room",   adj: ['dining'] },
  library:   { name: 'Library',         the: 'the library',     adj: ['dining'] },
  dining:    { name: 'Dining room',     the: 'the dining room', adj: ['mother', 'library', 'corridor'] },
  corridor:  { name: 'Corridor',        the: 'the corridor',    adj: ['dining', 'kitchen', 'alma', 'vestibule'] },
  alma:      { name: 'Your bedroom',    the: 'your bedroom',    adj: ['corridor'] },
  kitchen:   { name: 'Kitchen',         the: 'the kitchen',     adj: ['corridor', 'front'] },
  bruno:     { name: "Bruno's bedroom", the: "Bruno's bedroom", adj: ['vestibule'] },
  front:     { name: 'Front room',      the: 'the front room',  adj: ['kitchen', 'vestibule'] },
  vestibule: { name: 'Vestibule',       the: 'the vestibule',   adj: ['corridor', 'front', 'bruno'] }
};
var IDS = Object.keys(ROOMS);
var TIMES = ['Morning', 'Morning', 'Midday', 'Midday', 'Afternoon', 'Afternoon', 'Evening', 'Evening'];
var DAY_TITLES = { 1: 'Day one. The sound', 2: 'Day two. The door', 3: 'Day three. The key' };
var SCHED = ['dining', 'library', 'kitchen', 'kitchen', 'library', 'front', 'kitchen', 'front'];
var SOUND_TURN = { 1: 5, 2: 3, 3: 2 };
var START_P = { mother: 5, library: 4, dining: 3, corridor: 2, alma: 3, kitchen: 1, bruno: 2, front: 1, vestibule: 1 };

/* ---------- content ---------- */

var DESC = {
  kitchen: [
    'The kitchen. Two cups drying on the rack, the kettle still warm. The clock over the stove says what it always says at this hour.',
    'The kitchen smells faintly of linen that has dried indoors. One cupboard door stands open that you remember closing.',
    'The kitchen has moved its table a hand\'s width toward the corridor. The tap runs for a second on its own and stops, like someone testing it.'
  ],
  front: [
    'The front room. Your chair by the window, your basket beside it, Bruno\'s drafting table under the good lamp. Twenty years of afternoons have worn two paths in the rug.',
    'The front room. The lamp has shifted closer to your chair. Bruno\'s pencils lie in a row by length, and one is missing from the row.',
    'The front room. The two paths in the rug no longer meet. The window shows the street from slightly too high up.'
  ],
  vestibule: [
    'The vestibule. Coats on their hooks, the umbrella stand, the front door with its key in the lock on the inside. Beyond the glass, the street and the salt wind.',
    'The vestibule. A third coat hangs on the hooks, a woman\'s, in a cut from fourteen years ago. When you look straight at it, it is your own.',
    'The vestibule has grown longer. The front door stands at the far end of it, small, like a door in a drawing.'
  ],
  corridor: [
    'The corridor. Nine steps from the vestibule to the oak door. You have counted them since you were six.',
    'The corridor. It looks a little longer than it should. The brass handle of the oak door is warm, as if a hand just left it.',
    'The corridor runs on ahead of you. The oak door breathes slightly in its frame, in and out.'
  ],
  dining: [
    'The dining room. The long table, laid for four as it has been laid every day of your life. Father\'s chair at the head, Mother\'s at the foot, and the two of you along the sides.',
    'The dining room. Someone has pulled Father\'s chair out a little, the way he left it when he meant to come back.',
    'The dining room. There are more chairs than there were. All of them face the head of the table.'
  ],
  library: [
    'The library. Father\'s atlases, forty years of household ledgers in green cloth, the telephone on its own small table. The clock Bruno winds every morning.',
    'The library. The telephone sits a little off the center of its table. The ledgers on the lowest shelf lean toward one volume, as if it were heavier than the rest.',
    'The library. The shelves have added a row near the ceiling, ledgers for years that have not happened. The telephone cord runs under the door and away down the house.'
  ],
  mother: [
    'Mother\'s room. The bed made tight as a drum, the blind half down, the chair you sat in for nine years. It smells of lavender water and of nothing else.',
    'Mother\'s room. The pillow holds a hollow. You smoothed it this month, and last month, and it comes back.',
    'Mother\'s room. The bed is a little farther from the door each time you look. On the floor outside, a tray, with a cloth over it.'
  ],
  alma: [
    'Your bedroom. The narrow bed, the wardrobe, the window on the courtyard. On the wardrobe shelf sits your old knitting basket, the one with the quilted lining.',
    'Your bedroom. The wardrobe door will not stay shut. The old basket has turned on its shelf so that its lining faces you.',
    'Your bedroom. The shape of an envelope shows through the wall above the bed, the way a letter shows through a page held to the light.'
  ],
  bruno: [
    'Bruno\'s bedroom. A bed made with square corners, a shelf of surveying texts he has not opened in twenty years, a flat cabinet for his plans. A night light, which neither of you mentions.',
    'Bruno\'s bedroom. The plan drawer stands open a finger\'s width. The night light burns in broad day.',
    'Bruno\'s bedroom. Plans cover the floor from wall to wall. In each one the house is smaller, and in the last it is a single room with two chairs.'
  ]
};

var ECHO = [
  { flag: 'unraveled', room: 'corridor', text: 'A strand of grey wool runs along the skirting board and under the oak door. It is the wool you unraveled.' },
  { flag: 'closedOnSound', room: 'corridor', text: 'The step you took backward, away from that sound, is still here. You have to walk through it.' },
  { flag: 'skippedLunch', room: 'kitchen', text: 'The table is laid for three. The third plate sits where you did not sit at noon.' },
  { flag: 'laidFour', room: 'kitchen', text: 'Four cups stand on the drying rack.' },
  { flag: 'smallTalk3', room: 'kitchen', text: 'The window has fogged over. Everything you two have said about the weather hangs in here like steam.' },
  { flag: 'changedSheets', room: 'alma', text: 'Your own bed is made with Mother\'s sheets. You do not remember carrying them here.' },
  { flag: 'askedClara', room: 'alma', text: 'The wardrobe shelf is warm where the old basket sits.' },
  { flag: 'bolted', room: 'front', text: 'The front room door has a bolt on it now, on the inside, brass, the twin of the one on the oak door.' },
  { flag: 'foundNote', room: 'front', text: 'Your knitting has a row you did not plan: a column of figures, and a date in April, seventeen years ago.' },
  { flag: 'trespassed', room: 'front', text: 'On the drafting table, today\'s plan shows a small figure in his bedroom doorway. He has drawn you lightly, in pencil.' },
  { flag: 'dusted', room: 'library', text: 'The spine you did not pull out stands a finger proud of the row.' },
  { flag: 'liftedPhone', room: 'library', text: 'The receiver lies off its cradle. From it comes the sound of a line held open, and someone breathing politely, waiting for your answer.' },
  { flag: 'wentOutside', room: 'vestibule', text: 'Salt has dried in a tide line across the tiles, at the height of your ankles.' },
  { flag: 'lockChecked', room: 'vestibule', text: 'The key has left a print of itself in the door, a second keyhole beside the first.' },
  { flag: 'nightlightOff', room: 'bruno', text: 'The corners of the room are darker than the hour allows.' },
  { flag: 'cleared', room: 'dining', text: 'Two places lie on the long table. The sideboard hums a little, like a cupboard with something shut in it.' },
  { flag: 'saidRelief', room: 'mother', text: 'The words you said in here have stayed. They sit in the chair, where you used to.' }
];

var SOUND = {
  mother: 'the sound of a chair being drawn up to a bed, and a voice kept low for someone sleeping.',
  library: 'pages turning slowly, and the small bell a telephone makes when someone sets the receiver down.',
  dining: 'cutlery being laid, piece by piece, for more places than the table has.',
  corridor: 'footsteps that count themselves aloud and stop just short of you.',
  kitchen: 'a cupboard opening, a pause, the same cupboard closing.',
  alma: 'paper being unfolded and folded again along the same creases.',
  bruno: 'a pencil working, and then, for much longer, an eraser.',
  front: 'two chairs creaking in turn, like a conversation.',
  vestibule: 'a key turning one way and then the other.'
};

var DREAM = {
  mother: 'You dream you are carrying a tray down a corridor that tilts toward you. The cloth on the tray rises and falls.',
  library: 'You dream the telephone rings in every room at once, and in every room Bruno answers it.',
  dining: 'You dream of the table laid for forty. Every guest is your father, and all of them are waiting for someone to begin.',
  corridor: 'You dream of counting. You reach a number you have no name for, and the door is no closer.',
  kitchen: 'You dream that you and Bruno talk about the weather for nine years.',
  alma: 'You dream of an envelope the size of a bed. You are asleep inside it, and it is addressed to someone else.',
  bruno: 'You dream of a house drawn in pencil, and of a patient hand at work with the eraser.',
  front: 'You dream you finish a sleeve, and then another, and another: a garment with a hundred arms and no opening for a head.',
  vestibule: 'You dream that the front door is a painting of a door.'
};

var LOSS = {
  mother: 'Mother\'s sheets are in there, and the chair you sat in.',
  library: 'The ledgers are in there. Forty years of the house, in Father\'s hand and then in Bruno\'s.',
  dining: 'The long table is in there, with everything that was laid on it.',
  corridor: 'The corridor on your side of the oak door is gone. Nine steps, or however many it had become.',
  alma: 'Your bed is in there, and your wardrobe, and what the wardrobe holds.',
  kitchen: 'The kettle is in there, and the peppers, and the table where you ate at noon.',
  bruno: 'Bruno\'s plans are in there. Every house he ever drew.',
  front: 'Your chair is in there, and your wool, and the good lamp.'
};

var ORDINARY = [
  'You say the wind has gone round. Bruno says it will go round again. The subject serves, as it always has.',
  'You ask whether the rents have come. "On the first," Bruno says. "They come on the first." You both knew.',
  'You say the peppers were good. "They are the same peppers," Bruno says, pleased.',
  'You say something about the lamp. He says something about the wick. Either of you could do this asleep, and perhaps you are.',
  'You remark on nothing in particular. Bruno agrees with it.'
];

var BARKS = [
  { t: [8], c: function (s, b) { return b.grief >= 6; }, x: '"She asked for you, at the end," Bruno says. "I heard it through the door. I am telling you because I never have."' },
  { t: [6, 8], c: function (s, b) { return b.denial <= 3; }, x: '"I do not think it is the pipes," Bruno says, to the lamp.' },
  { t: [6, 8], c: function (s, b) { return b.need >= 7; }, x: '"Stay a little," Bruno says. "You do not have to do anything. Stay in the chair."' },
  { t: [1, 2, 3, 4, 5, 6, 7, 8], c: function (s, b) { return b.resent >= 5; }, x: 'Bruno straightens the things on the table that you have touched.' },
  { t: [1, 2], c: function (s) { return taken(s) >= 3; }, x: 'Bruno cleans the same square of floor twice. "It is a smaller square," he says, "so I can afford to."' },
  { t: [1, 2], c: function (s) { return taken(s) >= 1; }, x: '"We have less to clean," Bruno says. "I have revised the schedule. We gain forty minutes." He says it the way one reads out a loss.' },
  { t: [1], c: function (s) { return s.day === 1; }, x: 'Bruno hands you the second cloth without looking. "You take the sideboard. I did it badly yesterday."' },
  { t: [1, 2], c: null, x: '"Father said dust is the house counting us," Bruno says. "He was not a cheerful man."' },
  { t: [3, 4], c: function (s) { return taken(s) >= 3; }, x: 'Bruno counts the plates in the rack. He counts them again. "We have what we need," he says.' },
  { t: [3, 4], c: function (s) { return s.day >= 2; }, x: '"I shall write to the plumber," Bruno says. He has said so before. He owns no stamps.' },
  { t: [3], c: null, x: '"Peppers," Bruno says. "It is an odd day." He has opened the tin on odd days since Mother stopped noticing which day it was.' },
  { t: [4], c: null, x: '"You are thin," Bruno says, and gives you the larger egg, and denies that it was larger.' },
  { t: [5], c: function (s) { return s.day >= 2; }, x: '"I entered last night under repairs," Bruno says. "Pending."' },
  { t: [5], c: function (s) { return s.b.loc === 'library'; }, x: 'Bruno reads you an entry from one of Father\'s ledgers. "To one goose, deceased in transit, no refund sought." He waits for you to laugh, and you do.' },
  { t: [5], c: null, x: '"Wind from the north-east, moderate," Bruno says as he writes. "Nothing received. Nothing sent."' },
  { t: [6], c: function (s) { return taken(s) >= 1; }, x: 'Bruno draws a wall where a door was. He rules it twice.' },
  { t: [6], c: null, x: '"Surveyors close a traverse," Bruno says. "You walk the boundary and come back to your first peg. If you miss it, the error is yours and never the land\'s."' },
  { t: [6], c: null, x: '"Hold still," Bruno says, though he is drawing the house and you are not in it.' },
  { t: [7], c: function (s) { return s.day === 3 && (s.items.atlas === 'library' || s.items.atlas === 'lost'); }, x: '"I have been thinking about the atlas with the sea monsters," Bruno says. "I should have brought it through." He does not say through from where.' },
  { t: [7], c: function (s) { return s.day >= 2; }, x: 'Bruno sets out two forks, then stands looking at the drawer where the others are.' },
  { t: [7], c: null, x: '"Cold supper," Bruno says. "Father\'s rule. A hot meal at night excites the dreams."' },
  { t: [8], c: function (s) { return taken(s) >= 3; }, x: '"We could play the counting game," Bruno says. "There are fewer rooms. It would go quickly."' },
  { t: [8], c: function (s) { return s.day >= 2; }, x: '"Leave the door," Bruno says, when you glance toward the corridor. "It is shut. I checked. I checked twice."' },
  { t: [8], c: function (s) { return s.knit >= 1; }, x: '"Which relative is this one?" Bruno asks, nodding at your knitting. "It has Aunt Remedios\'s shoulders."' },
  { t: [8], c: null, x: 'The lamp ticks as it cools. Bruno turns a pencil end over end. Neither of you is waiting for anything.' }
];

var NOTICES = [
  { flag: 'cleared', x: '"There are two places at the table," Bruno says. He waits for you to explain, and you do not. "I laid four. I have always laid four."', fx: { resent: 2, grief: 1, denial: -1 } },
  { flag: 'ledgerMoved', x: '"One of the ledgers is back on the shelf spine inward," Bruno says. "I shelve them spine outward. I am sure it is nothing."', fx: { resent: 2 } },
  { flag: 'trespassed', x: '"Someone shut my plan drawer left side first," Bruno says. "I shut the right side first. There are two of us in the house, so I have a short list."', fx: { resent: 2 } },
  { flag: 'pocket', x: '"You have something in your pocket," Bruno says. "You keep touching it."', fx: {} },
  { flag: 'oakOpen', transient: true, x: '"You left the oak door open," Bruno says. "I closed it. I am only telling you."', fx: { denial: 1 }, after: function (g) { if (g.s.oak === 'open') g.s.oak = 'closed'; } },
  { flag: 'unbolted', transient: true, x: '"The bolt is drawn back," Bruno says. "Was that you? Of course it was you."', fx: { denial: -1 } },
  { flag: 'bolted', transient: true, x: '"You bolted it. Good," Bruno says. "That is sensible. That is exactly what I would have done."', fx: { denial: 1 } },
  { flag: 'skippedLunch', when: function (s) { return !(s.loc === 'kitchen' && (s.turn === 3 || s.turn === 4)); }, x: function (s) {
      return s.lunchSkips <= 1 ? '"I kept your plate until one," Bruno says. "Then I did not."' :
        (s.lunchSkips === 2 ? '"Your plate was in the warming drawer until two," Bruno says. "It was very warm by then, and very small."' :
          'Bruno does not mention lunch. He has stopped keeping your plate, and he would like you to notice that he has stopped.'); }, fx: {} },
  { flag: 'nightlightOff', x: '"The bulb in my room," Bruno says. "I would rather it stayed on. For the damp."', fx: { need: 1 } },
  { flag: 'changedSheets', transient: true, x: '"You changed her sheets," Bruno says. "It is not the first of the month."', fx: { grief: 1 } },
  { flag: 'wentOutside', transient: true, x: '"There is salt on your shoes," Bruno says. "Was there anything out there?" He asks it lightly, and listens hard for the answer.', fx: {} },
  { flag: 'listened', transient: true, x: '"You stood at that door a long time," Bruno says.', fx: { denial: -1 } },
  { flag: 'finishedAway', x: 'Bruno has found the scarf on his drafting table. He is wearing it indoors. "You finished one," he says.', fx: { grief: 1, resent: -1 } },
  { flag: 'unraveled', x: '"You took out the grey again," Bruno says. "That is four days of work, by my count. I am not counting."', fx: {} },
  { flag: 'knitMuch', transient: true, x: '"That is a great deal of knitting for one afternoon," Bruno says.', fx: {} }
];

function taken(s) { var n = 0; for (var k in s.taken) if (s.taken[k]) n++; return n; }
function clamp(v) { return Math.max(0, Math.min(10, v)); }

/* ---------- v0.2 content: thoughts, keepsakes, dreams ---------- */

/* Alma's thoughts. Entering a room can surface one. Letting it stay costs an hour and eases the room.
   Pushing it down is free, presses the room, and the thought comes back another day. */
var THOUGHTS = [
  { id: 'm1', room: 'mother', surface: 'The chair by the bed pulls at you. Nine years in that chair.',
    dwell: 'You were twenty-three when you sat down in that chair and thirty-two when you stood up. You learned to sleep sitting upright, to wake at a change in breathing, to read her face for pain the way Bruno reads the sky for weather. Nobody taught you. Nobody thanked you either, and you find, letting it stay, that you would have liked to be thanked.' },
  { id: 'm2', room: 'mother', c: function (s) { return s.day >= 2 || s.flags.changedSheets; },
    surface: 'You hear it again, the way she said his name in the evenings.',
    dwell: 'She asked for Bruno nearly every evening of that last winter. "Is he coming?" You said yes. You said it so often it turned into a hymn, and she stopped hearing the words and heard only that someone was there. He was on the other side of the door with the tray. You have never told him she asked.',
    after: function (s) { s.flags.knowsAsked = true; } },
  { id: 'm3', room: 'mother', c: function (s) { return s.day >= 2; },
    surface: 'The window. You remember the window.',
    dwell: 'The morning it ended, you opened that window before you called anyone. The air came in off the salt flats and you stood in it for a full minute, maybe two. Then you went to wake Bruno. You have never told a soul about that minute. It was the best minute of the nine years, and you have been ashamed of it ever since.' },

  { id: 'l1', room: 'library', surface: 'Father\'s chair still has the shape of him in it.',
    dwell: 'You were the one who found him. Nineteen, coming in with his coffee. The pen had gone on moving after he stopped, and the entry ran off the edge of the page in one long line, as though he had tried to leave by it. Bruno came home three days later, sat down in the same chair, and finished the column in his own hand. You have never decided whether that was love or bookkeeping.' },
  { id: 'l2', room: 'library', c: function (s) { return !s.flags.foundNote; },
    surface: 'The Institute never wrote back. The thought arrives the way it always does, as a closed door.',
    dwell: 'You wrote to them once, in the second year, asking whether a place could still be held. You never posted it. It is in your writing case, in your wardrobe, in your room. You decided their silence was your answer, because an answer was easier to live with than a question.' },
  { id: 'l2b', room: 'library', c: function (s) { return s.flags.foundNote; },
    surface: 'The telephone. You were upstairs when it rang.',
    dwell: 'That April you were upstairs with Mother, and you heard it ring. You heard Bruno answer in his telephone voice, the one with corners on it. You did not ask who it was. A telephone in this house had never once rung for you, and you had stopped expecting it to.' },
  { id: 'l3', room: 'library', c: function (s) { return s.day >= 2; },
    surface: 'The sea monsters. The atlas is somewhere on these shelves.',
    dwell: 'When you were small Bruno would take down the atlas and show you the edges of the maps, where the coastlines gave out and the drawings of monsters began. "That is where the surveyors stopped," he said. You took it as a warning. Lately you think he meant it as a hope.' },

  { id: 'd1', room: 'dining', surface: 'Four places. The thought sits down at the table with you.',
    dwell: 'Four places, every day, for nineteen years after it stopped being four. Laying them is easier than the alternative. Leaving them off would be a statement, and this house has never had the vocabulary for statements.' },
  { id: 'd2', room: 'dining', c: function (s) { return s.thoughts.d1 === 'kept' || s.day >= 2; },
    surface: 'Father timing the soup. Under the table, your feet and Bruno\'s.',
    dwell: 'Father set his watch on the cloth and timed the courses. Mother talked to fill the gaps. Under the table you and Bruno kept up a code with your feet: three taps for help, two for look, one for I am still here. You wonder whether he remembers it. You wonder whether you could still find his foot.',
    after: function (s) { s.flags.knowsCode = true; } },
  { id: 'd3', room: 'dining', c: function (s) { return s.day >= 3 || taken(s) >= 2; },
    surface: 'There is no one to inherit this table.',
    dwell: 'Nobody will ever eat at this table who is not one of you two. The Quirogas end here, at a long table with four napkin rings. You have always known it. You have never once let it be true in a room.' },

  { id: 'c1', room: 'corridor', surface: 'Nine steps. Your feet already know the count.',
    dwell: 'You counted heel to toe because Father said that was how a surveyor measured. Bruno got nine. You got eleven, because your feet were smaller, and he made you count again until you got nine too. You understood then that the house was the right size, and that you would have to become it.' },
  { id: 'c2', room: 'corridor', c: function (s) { return s.flags.heard; },
    surface: 'What if it is someone.',
    dwell: 'A person, living very quietly at the back of the house. Someone who keeps the rooms you stopped going into, and keeps them better than you did. Someone with all the time in the world. You expect the thought to frighten you. What you feel is closer to envy.' },
  { id: 'c3', room: 'corridor', c: function (s) { return s.day >= 3 || taken(s) >= 3; },
    surface: 'The front door is nine steps behind you.',
    dwell: 'Nine steps. It has always been nine steps. You have walked past it twice a day for eighteen years on your way to somewhere else in the house, and you have never once counted it as a room.' },

  { id: 'k1', room: 'kitchen', surface: 'This is the only room where the two of you laugh.',
    dwell: 'You do not know why the kitchen. Perhaps because no one ever died in it, or was nursed in it, or kept accounts in it. In Mother\'s time you were not allowed in here, so it has never expected anything of you. It is the one room you have no duties to, and you love it for that.' },
  { id: 'k2', room: 'kitchen', c: function (s) { return s.day >= 2 || s.flags.heard; },
    surface: 'Bruno is afraid. You have always known.',
    dwell: 'Afraid of the dark, of the evenings, of the back of the house, of you leaving. You arranged your life around his fear so carefully that you never had to name it. That has kept you from the next question, which is what you are afraid of.' },
  { id: 'k3', room: 'kitchen', c: function (s) { return s.thoughts.k2 === 'kept'; },
    surface: 'What you are afraid of.',
    dwell: 'Of the house without Bruno. Of Bruno without the house. Of the street, which is only a street. Of finishing anything. Of someone asking what you want, and finding that you have an answer.' },

  { id: 'a1', room: 'alma', surface: 'The old basket. Your eyes go to it and away.',
    dwell: 'Mother quilted the lining. You stopped using the basket the autumn Clara left. When Bruno asked where it had gone you said the handle had broken. The handle is fine. You check it sometimes, the way you check the lock.' },
  { id: 'a2', room: 'alma', c: function (s) { return s.day >= 2 || s.flags.tookLetter; },
    surface: 'The Hotel Continental.',
    dwell: 'She waited at the Hotel Continental until the last day of the month. You know because you went. You took the morning train and stood across the road from the hotel for an hour, and you did not go in. You came home and told Bruno you had been to the dentist. You have never been to that dentist.' },
  { id: 'a3', room: 'alma', c: function (s) { return s.day >= 2; },
    surface: 'Your suitcase, standing in the vestibule. That night.',
    dwell: 'The night before you were meant to leave for the Institute, your suitcase stood packed by the front door. In the morning Mother could not lift her head. You unpacked that afternoon and put each thing back in this wardrobe in the order it came out, so that leaving would be undone exactly, row by row, like knitting.' },

  { id: 'b1', room: 'bruno', surface: 'Storms. You used to sleep on this floor in storms.',
    dwell: 'You crept in here in storms when you were small and slept on his floor. He pretended to be asleep so you would not have to explain. He still sleeps with a night light, and you still pretend not to know. It is the same arrangement. It has only grown older.' },
  { id: 'b2', room: 'bruno', c: function (s) { return s.day >= 2 || s.flags.sawPlans; },
    surface: 'He was going to be a surveyor.',
    dwell: 'He had one year left. A professor wrote to him for two years after he came home, letters with offers in them. Bruno answered every one politely and said he was needed here. You read them later, when he left them in the plan cabinet. He had been very good. Everyone said so, in writing.' },
  { id: 'b3', room: 'bruno', c: function (s) { return s.flags.sawPlans; },
    surface: 'The last plan, with only two chairs in it.',
    dwell: 'He has already drawn the end: one room, two chairs. You notice the number. He has never once drawn a house without you in it.' },

  { id: 'f1', room: 'front', surface: 'Twenty years of afternoons in that chair.',
    dwell: 'By your own count you have started forty sweaters in that chair and finished six. You name the unfinished ones after dead relatives because it makes Bruno laugh, and it still does, every time. You let yourself keep that. Twenty years of making one person laugh is a kind of work too.' },
  { id: 'f2', room: 'front', c: function (s) { return s.knitTotal >= 1 || s.day >= 2; },
    surface: 'Who would wear it, if you finished it.',
    dwell: 'Finishing a piece means giving it to someone, and giving it to someone means admitting there is someone. There is Bruno. There has only ever been Bruno. You have never let that be enough, and you have never let it be too little. You have only let it be.' },
  { id: 'f3', room: 'front', c: function (s) { return s.day >= 3 || taken(s) >= 3; },
    surface: 'The street, through the window. People going past.',
    dwell: 'To them this is a house front with a lamp in the window. You wonder what they imagine goes on in here, and whether it is kinder than what does.' },

  { id: 'v1', room: 'vestibule', surface: 'The key is on the inside.',
    dwell: 'Nobody has ever locked you in. You have checked that lock every night for eighteen years to keep things out, and until this moment it has never occurred to you to wonder which side of it you were keeping.' },
  { id: 'v2', room: 'vestibule', c: function (s) { return s.flags.wentOutside || s.day >= 2; },
    surface: 'The street smells of salt.',
    dwell: 'Salt, and tar from the harbour, and somebody frying onions. The world goes on in smells. You could follow any one of them, and none of them would ask you why.' }
];

/* A pushed-down thought turns up in its room the next time Alma walks in. */
var MANIFEST = {
  m1: 'The chair by the bed has been drawn closer to the pillow. Its seat is warm.',
  m2: 'Someone has written BRUNO in the dust on the windowsill, in Mother\'s slanting hand.',
  m3: 'The window catch has been painted over, fresh, still tacky. The window will not open now.',
  l1: 'Father\'s chair has been pushed in to the desk, the way it stood the morning you found him.',
  l2: 'A blank envelope addressed to you lies on the desk. It has no stamp, and nothing inside it.',
  l2b: 'The telephone has been turned to face the wall.',
  l3: 'One atlas on the shelf has been tied shut with string.',
  d1: 'A fifth place has been laid at the table. Its napkin ring has no initials.',
  d2: 'Under the table, something taps three times. Then nothing.',
  d3: 'The table has grown a leaf in the middle, for guests nobody will invite.',
  c1: 'Someone has chalked numbers on the floorboards: one to nine, and then, faintly, ten.',
  c2: 'There are footprints in the dust of the corridor, walking toward the front. They are your size.',
  c3: 'The vestibule end of the corridor is farther away than it was.',
  k1: 'Someone has drawn a small laughing face in the butter, and then smoothed it over.',
  k2: 'The kitchen light switch has been taped in the on position.',
  k3: 'Every drawer in the kitchen stands open an inch, as if something inside were deciding whether to come out.',
  a1: 'The old basket\'s handle has been mended with grey wool. It was never broken.',
  a2: 'A railway timetable lies on your pillow, folded open at the morning train.',
  a3: 'Your suitcase is out on top of the wardrobe again. It is packed. You did not pack it.',
  b1: 'A folded blanket lies on Bruno\'s floor, at the foot of the bed, where a child would sleep.',
  b2: 'His old university scarf hangs on the back of the door, its colours faded almost to nothing.',
  b3: 'A second chair stands beside his bed, drawn up close, as if for a long visit.',
  f1: 'Your chair has worn deeper. The two paths in the rug have worn deeper too.',
  f2: 'Your knitting has grown a whole sleeve in your absence. It is the wrong size for anyone you know.',
  f3: 'The curtains have been drawn across the window. You did not draw them.',
  v1: 'The key has been taken out of the lock and hung on a hook among the coats.',
  v2: 'Salt has dried along the inside of the front door, as if the street had tried the threshold.'
};

/* A thought allowed to stay eases its room, and the room shows it. */
var EASE = {
  mother: 'The hollow in the pillow fills, slowly, the way sand fills a footprint.',
  library: 'The library clock ticks once, louder, and goes back to its ordinary voice.',
  dining: 'One of the chairs at the table settles back onto all four legs.',
  corridor: 'The corridor seems, very slightly, shorter.',
  kitchen: 'The kettle, which was not on, sighs.',
  alma: 'The wardrobe door, which would not stay shut, stays shut.',
  bruno: 'The night light dims to its ordinary glow.',
  front: 'The lamp steadies.',
  vestibule: 'The coats hang straight on their hooks.'
};

var WAIT = {
  kitchen: 'You watch the kettle, which is not on, and wait for it anyway.',
  front: 'You sit in your chair with your hands in your lap. Without the needles they do not know what they are for.',
  vestibule: 'You stand among the coats and do not put one on.',
  corridor: 'You stand in the corridor, which is a place for passing through, and do not pass through.',
  alma: 'You lie on your bed in your shoes, which Mother never allowed, and look at the ceiling.',
  bruno: 'You sit on the edge of Bruno\'s bed, very lightly, as if he might come back and find the dent.',
  dining: 'You sit at your own place at the long table with nothing in front of you.',
  library: 'You let the library clock do the counting for you.',
  mother: 'You sit in the chair by the bed. Your body remembers how.'
};

var VIGIL = {
  mother: 'You sleep in the chair by her bed, sitting upright. Your body remembers how.',
  library: 'You sleep in Father\'s chair with your cheek on the desk, the way he must have.',
  dining: 'You push two chairs together at the long table and sleep across them.',
  corridor: 'You lie down across the corridor with your coat for a pillow, your back to the oak door.',
  kitchen: 'You sleep with your head on the kitchen table, the way you did as a child when you waited up.',
  bruno: 'You sleep on Bruno\'s floor, as you did in storms. He lets you. Neither of you says anything about it.',
  front: 'You sleep in your chair under the good lamp, with your knitting in your lap.'
};

var PUSH = [
  'You push the thought down. It goes, the way a cork goes.',
  'You put it away. There is a place in you for things put away, and it is roomier than it should be.',
  'You fold the thought small and put it somewhere.',
  'You let the thought pass you in the doorway without looking at it.',
  'Down it goes. You have had a great deal of practice.'
];

/* Keepsakes. Anything left in a room when it falls is lost with it. */
var ITEMS = {
  hairbrush: { name: 'Mother\'s hairbrush', home: 'mother' },
  ledger: { name: 'the ledger from seventeen years ago', home: 'library' },
  atlas: { name: 'the atlas with the sea monsters', home: 'library' },
  rings: { name: 'the four napkin rings', home: 'dining' },
  bowl: { name: 'the blue bowl', home: 'kitchen' },
  basket: { name: 'your old knitting basket', home: 'alma' },
  compass: { name: 'Bruno\'s surveying compass', home: 'bruno' },
  photo: { name: 'the photograph from the beach', home: 'front' }
};
var ITEM_IDS = Object.keys(ITEMS);
var HANDS = 2;

/* Bruno sees what Alma is carrying. */
var HOLD = {
  hairbrush: { x: '"That is her brush," Bruno says, and looks away from it as if from a bright window.', fx: { grief: 1 } },
  ledger: { x: function (s) { return s.flags.foundNote ? '"You are carrying the ledger about," Bruno says. "I would rather you did not carry that one about."' : '"Mind the spine on that," Bruno says. "Those are the records."'; }, fx: function (s) { return s.flags.foundNote ? { resent: 1 } : {}; } },
  atlas: { x: '"My atlas," Bruno says, oddly shy. "I have not opened that since I was twelve. I dust it every week."', fx: { need: -1 } },
  rings: { x: '"Those belong on the table," Bruno says. He holds out his hand for them, then lowers it.', fx: {} },
  bowl: { x: '"Are you ill?" Bruno asks, seeing the blue bowl. "I can make bread and milk."', fx: { need: -1 } },
  basket: { x: '"The basket with the broken handle," Bruno says. He looks at the handle for a moment. He says nothing more.', fx: {} },
  compass: { x: '"That is mine," Bruno says. "That is from a long time ago. Put it back, please." He says please, which he never says.', fx: { resent: 1 } },
  photo: { x: '"Mind the glass," Bruno says. Then, less steadily: "She blinked in that one."', fx: { grief: 1 } }
};

/* Where comfortable work quietly carries things. */
var DRIFT = {
  hairbrush: 'Mother\'s hairbrush is on your dressing table. You do not remember carrying it out of her room. You changed her sheets, and something came away with you.',
  atlas: 'The atlas with the sea monsters lies on your bed, open at the edge of the known world. You were so careful in the library to learn nothing.',
  atlasB: 'The atlas with the sea monsters is on Bruno\'s drafting table. He carried it through from the library and has said nothing about it. He keeps one hand on it while he works.'
};

/* Rooms after Alma has done the hard thing in them. */
var FACED = {
  mother: 'Mother\'s room. The blind is up. You can see the salt flats from the bed, which you never could when it mattered. The room smells of lavender water and of the open window.',
  library: 'The library. The ledgers stand in their rows. The telephone sits square on its table and looks like what it is, a telephone.',
  dining: 'The dining room. Two places at the long table, and the room around them suddenly the right size.',
  corridor: 'The corridor. Nine steps. You counted without meaning to, and it came out right.',
  kitchen: 'The kitchen. The window has cleared. Somebody has put the kettle on, and it was you.',
  alma: 'Your bedroom. The basket sits open on the shelf. It holds wool and needles and nothing else, and it looks lighter.',
  bruno: 'Bruno\'s bedroom. The plan drawer is shut. On top of the cabinet lies a single sheet: the house drawn whole, every room, in a steady hand, with no date.',
  front: 'The front room. Something finished lies over the back of a chair. The lamp is a little brighter than the wick allows.',
  vestibule: 'The vestibule. The door is a door. The key is a key. Beyond the glass the salt wind moves the street about.'
};

/* Night. The dream opens on the room Alma avoided most; she can follow it in. */
var DREAM_DEEP = {
  mother: 'You go in. The tray is on the bed now, and under the cloth there is only a sheet of paper in your own handwriting, addressed to no one, and it says: I was glad. The bed has been made around it with square corners. You understand that you made it.',
  library: 'You follow the telephone cord through the house. It runs under every door and ends in your own hand. Someone on the line is reading out your name, slowly, the way one spells a name for a clerk.',
  dining: 'You sit down at the long table. Every place is laid with a napkin ring, every ring is engraved with your initials, the soup is going cold, and Father is timing you.',
  corridor: 'You keep counting. At a hundred the oak door opens onto the vestibule, and you see that the corridor was a circle all along, and that the door to the street was on your left the whole time.',
  kitchen: 'You sit at the kitchen table and wait for the kettle. Bruno is there, nine years old, eating bread and milk from the blue bowl. He looks up and says the thing he never says, and the kettle screams over it.',
  alma: 'You open the wardrobe. Inside, folded in the order they came out, are the clothes you packed at twenty-three, and on top of them a train ticket that is somehow still valid.',
  bruno: 'You lie down on Bruno\'s floor as you did in storms. The night light is out. In the dark he says, perfectly awake, "I know you are there. I always knew."',
  front: 'You finish the hundred-armed garment and hold it up, and it fits the house. The house puts it on. It is a little tight across the back.',
  vestibule: 'You walk into the painting of the door. It is cold inside the paint, and then it is the street, and the street goes on in every direction without asking you anything.'
};

/* In the dream Alma meets Bruno, and his mind leaks into hers. */
var DREAM_BRUNO = {
  call: '"The telephone," he says. "If it rings, do not let me answer it."',
  tray: 'He is standing outside a door with a tray, and he cannot lift his hand to knock. "Every day," he says. "Every single day."',
  clara: '"She never wrote," he says, and holds out his empty hands to show you. "Look. Nothing."',
  plans: 'He is scraping rooms off a plan with a blade, and as each one goes the dream gets smaller around you both.',
  both: 'He takes your arm. "We are both in here," he says. "Did you know that? We have always both been in here."'
};

var GIFTS = {
  hairbrush: function (g) {
    if (g.s.b.grief >= 4) {
      g.say('b', 'Bruno takes the brush and turns it over. "You brushed her hair every evening," he says. "A hundred strokes. I could hear it through the door. I used to count along." He puts the brush in his breast pocket, where it does not fit.');
      g.fx({ grief: 2, denial: -1 }); return 'withBruno';
    }
    g.say('b', '"Put it back in her room," Bruno says. "Things should stay where they live." He does not take it, and you are left holding it out.');
    g.fx({ denial: 1, resent: 1 }); return 'hands';
  },
  ledger: function (g) {
    var s = g.s, b = s.b;
    if (s.flags.foundNote && !s.flags.callConfessed && b.grief >= 4 && b.resent < 7) {
      g.say('b', 'Bruno takes the ledger. He does not need to open it.'); g.confess(false); return 'withBruno';
    }
    if (s.flags.foundNote) {
      g.say('b', 'Bruno takes the ledger and holds it shut with both hands. "You have read this," he says. He does not ask which page. He takes it to his room.');
      g.fx({ resent: 2, denial: -2 }); return 'withBruno';
    }
    g.say('b', '"Thank you," Bruno says, tucking it under his arm. "I shall want it for the totals." It goes to his room, and you will not see it again.');
    g.fx({ denial: 1 }); return 'withBruno';
  },
  atlas: function (g) {
    g.say('b', 'Bruno sits down on the floor with the atlas, like a boy, and turns straight to the sea serpent. "Here be monsters," he reads. "Father said the surveyors wrote that when they lost their nerve. I always thought it sounded like an invitation."');
    g.s.flags.giftAtlas = true; g.fx({ grief: 1, need: -1, denial: -1 });
    return g.s.taken.front ? 'withBruno' : 'front';
  },
  rings: function (g) {
    var s = g.s;
    if (s.b.denial >= 6) {
      g.say('b', 'Bruno counts the rings, four, and lays them out on the nearest surface in their order: Father, Mother, Bruno, Alma. "There," he says. The surface is not a table. He leaves them there.');
      g.fx({ denial: 1 }); return s.loc;
    }
    g.say('b', 'Bruno counts the rings. He puts Father\'s and Mother\'s in his waistcoat pocket and closes your fingers over the other two. "Those are ours," he says. "Those we can use."');
    s.flags.ringsSplit = true; g.fx({ grief: 1, denial: -1 }); return 'withBruno';
  },
  bowl: function (g) {
    g.say('b', '"Bread and milk," Bruno says, holding the blue bowl in both hands. "When we were ill. You always got the blue one, because you made more fuss." From now on he sets it at your place.');
    g.fx({ need: -1, resent: -1 }); return g.s.taken.kitchen ? 'withBruno' : 'kitchen';
  },
  basket: function (g) {
    var s = g.s;
    if (s.letter === 'basket') {
      g.say('b', 'Bruno takes the basket and looks inside: wool, needles, the quilted lining. "What am I meant to do with it?" "Hold it," you say. He holds it. The letter is an inch from his hand.');
      s.flags.basketGiven = true; g.fx({ need: -1 }); return 'withBruno';
    }
    g.say('b', 'Bruno takes the basket. "The one with the broken handle," he says, and tests the handle, which is not broken. He gives you a long look and hands the basket back.');
    g.fx({ need: -1 }); return 'hands';
  },
  compass: function (g) {
    if (g.s.b.resent >= 7) {
      g.say('b', 'Bruno takes the box from you without a word and shuts it in a drawer.');
      g.fx({ resent: 1 }); return 'withBruno';
    }
    g.say('b', 'Bruno opens the box. The needle swings, hunts, and settles on north, where it has always been. "One year," he says. "I had one year left, and I was good, Alma." "I know," you say. "I read the letters." He laughs, which is the last thing you expected, and then he does not stop for a while.');
    g.s.flags.giftCompass = true; g.fx({ grief: 2, denial: -2, need: -1 }); return 'withBruno';
  },
  photo: function (g) {
    g.say('b', '"The four of us," Bruno says. "Father had the man take it twice because Mother blinked. This is the one where she blinked. I always liked it better. She looks as if she has just thought of something." He props it against the lamp.');
    g.fx({ grief: 1, need: -1 }); return g.s.taken.front ? 'withBruno' : 'front';
  }
};

function adjTaken(s) { return ROOMS[s.loc].adj.some(function (a) { return s.taken[a]; }); }

BARKS.push(
  { t: [1, 2, 3, 4, 5, 6, 7, 8], c: function (s) { return adjTaken(s); }, x: '"Not so near that wall," Bruno says. He does not say which wall. He does not need to.' },
  { t: [5], c: function (s) { return s.day === 1 && s.flags.heard; }, x: '"Wind south-west, freshening," Bruno writes. "Sound at the back of the house, origin not established." He reads it over, crosses out "sound", and writes "noise", which is smaller.' },
  { t: [5], c: function (s) { return s.flags.foundNote && !s.flags.callConfessed; }, x: 'Bruno enters the day. His pen stops over the page for longer than the weather needs.' },
  { t: [6], c: function (s) { return s.suppressed >= 3; }, x: '"You look like Mother when she was deciding not to say something," Bruno says. "It is a very particular look. It involves the chin."' },
  { t: [3, 4], c: function (s) { return s.flags.askedAfraid; }, x: 'Bruno has left the kitchen light on, though it is noon. He catches you noticing. "Practice," he says.' },
  { t: [7], c: function (s) { return s.flags.giftAtlas; }, x: 'Bruno has the atlas open beside the bread board. "Here be monsters," he reads, and turns the page with a buttery thumb, which Father would have killed him for.' },
  { t: [8], c: function (s) { return s.flags.giftCompass; }, x: 'Bruno sets the compass on the arm of his chair and watches the needle. "It still knows," he says. "Twenty years in a drawer and it still knows which way is north."' },
  { t: [1], c: function (s) { return s.day === 3 && taken(s) >= 3; }, x: 'Bruno sweeps the corridor up to the oak door. Then, very carefully, he sweeps the dust under it.' },
  { t: [6], c: function (s, b) { return s.day >= 2 && b.need >= 7; }, x: 'Bruno draws you into today\'s plan, a small figure in the front room chair. Then he draws himself beside you, smaller.' },
  { t: [1, 2], c: function (s) { return s.flags.cleared; }, x: 'Bruno lays two places now, and leaves a long pause where the others went, as if waiting for applause.' },
  { t: [7], c: function (s, b) { return s.flags.saidRelief && b.grief >= 4; }, x: '"I was glad too," Bruno says, slicing. "When it stopped. I did not have your excuse. I had not been tired."' },
  { t: [4], c: function (s) { return s.flags.wentOutside; }, x: '"What was it like?" Bruno asks. "The street." He asks as if you had been abroad.' },
  { t: [8], c: function (s, b) { return b.denial <= 3 && b.need >= 6; }, x: '"If we went," Bruno says, "I would want to take the lamp. That is all. Only the good lamp."' },
  { t: [2], c: function (s) { return (s.count.help || 0) >= 3; }, x: '"You always take the low places," Bruno says. "I have never once thanked you for the low places."' },
  { t: [8], c: function (s) { return s.kept >= 4; }, x: '"You have been somewhere today," Bruno says. "In your head, I mean. You came back looking rinsed."' },
  { t: [3], c: function (s) { return s.flags.bedding; }, x: 'Bruno\'s blankets are folded on the front room sofa into a square so exact you could survey by it.' },
  { t: [7, 8], c: function (s) { return s.flags.knowsCode && !s.today.code; }, x: 'Under the table Bruno\'s foot is very near yours. It may be an accident. It has been an accident for thirty years.' }
);

NOTICES.push(
  { flag: 'lock2', x: '"You check that lock every night," Bruno says. "I check it again after you. I have never told you. I did not want you to think I did not trust your hands."', fx: { need: 1 } },
  { flag: 'knit5', x: '"That will be the longest one yet," Bruno says, of the knitting. "Whose shoulders are we giving it?"', fx: {} },
  { flag: 'ordinary4', x: '"We have covered the weather," Bruno says, with something close to despair. "We have covered it from every side."', fx: { resent: 1 } }
);

ECHO.push(
  { flag: 'supp4', room: 'alma', text: 'Your drawers will not quite shut. Something in them has been folded too small, too many times.' },
  { flag: 'supp4', room: 'corridor', text: 'The skirting boards have a new seam along them, as if the house had been taken in.' },
  { flag: 'supp7', room: 'kitchen', text: 'Every cupboard is full. You have bought nothing. Things have simply been put away.' },
  { flag: 'keptThoughts3', room: 'front', any: true, text: 'The lamp gives more light than it used to. Bruno has not touched the wick.' },
  { flag: 'dreamt_call', room: 'library', text: 'The receiver sits crooked in its cradle, as if someone put it down in a hurry a long time ago.' },
  { flag: 'giftCompass', room: 'bruno', any: true, text: 'The compass sits on his windowsill, out of its box, pointing north through the wall.' },
  { flag: 'giftAtlas', room: 'front', any: true, text: 'The atlas lies open on the drafting table at the sea serpent. Bruno has begun copying the coastline onto today\'s plan, out past the front door.' }
);

function names(list) {
  if (list.length <= 1) return list.join('');
  return list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
}

/* ---------- game ---------- */

function Game() { this.reset(); }

Game.prototype.reset = function () {
  var p = {}; for (var k in START_P) p[k] = START_P[k];
  this.s = {
    day: 1, turn: 1, loc: 'kitchen', p: p, taken: {}, held: {}, faced: {},
    b: { denial: 6, need: 5, resent: 2, grief: 2, loc: 'dining', mode: 'sched', actKey: '' },
    flags: {}, noticed: {}, used: {}, today: { avoid: {}, listen: {}, thought: {} },
    knit: 0, knitTotal: 0, smallTalk: 0, lastAvoid: null,
    letter: 'basket', oak: 'closed', sound: null, stunned: 0, coat: false,
    ending: null, lostOrder: [],
    items: {}, drift: {}, thoughts: {}, pending: null, kept: 0, suppressed: 0,
    phase: 'day', dream: null, late: false, dreamsFollowed: 0,
    count: {}, apart: 0, bruActs: {}, latch: false, greeted: 0, given: [],
    manifest: {}, relapse: {}, stale: {}, lunchSkips: 0, vigil: null, warned: 0
  };
  for (var it in ITEMS) this.s.items[it] = ITEMS[it].home;
  this.out = [];
};

Game.prototype.say = function (type, text) { this.out.push({ type: type, text: text }); };
Game.prototype.flush = function () { var o = this.out; this.out = []; return o; };
Game.prototype.press = function (r, d) { var s = this.s; if (!s.taken[r]) s.p[r] = clamp(s.p[r] + d); };
Game.prototype.bv = function (k, d) { this.s.b[k] = clamp(this.s.b[k] + d); };
Game.prototype.fx = function (o) { for (var k in o) this.bv(k, o[k]); };
Game.prototype.stage = function (r) { var p = this.s.p[r]; return p <= 3 ? 0 : (p <= 6 ? 1 : 2); };
Game.prototype.avoid = function (r, n) {
  var s = this.s; this.press(r, n == null ? 2 : n);
  if (s.faced[r]) s.relapse[r] = true;
  s.today.avoid[r] = (s.today.avoid[r] || 0) + 1; s.lastAvoid = r;
};
Game.prototype.face = function (r) { var s = this.s; this.press(r, -4); s.held[r] = true; s.faced[r] = true; s.relapse[r] = false; };
Game.prototype.safe = function (r) { var s = this.s; return r === 'vestibule' || s.held[r] || (s.faced[r] && !s.relapse[r]); };
Game.prototype.bar = function (r) { return this.s.faced[r] ? 9 : 7; };
Game.prototype.hands = function () { var s = this.s; return ITEM_IDS.filter(function (k) { return s.items[k] === 'hands'; }); };
Game.prototype.here = function () { return this.s.b.loc === this.s.loc; };
Game.prototype.canTalk = function () { return this.here() && this.s.stunned === 0; };
Game.prototype.pick = function (key, arr) {
  var u = this.s.used;
  for (var i = 0; i < arr.length; i++) { var k = key + ':' + i; if (!u[k]) { u[k] = true; return arr[i]; } }
  return null;
};
Game.prototype.nextToTaken = function (r) {
  var s = this.s; return ROOMS[r].adj.some(function (a) { return s.taken[a]; });
};
Game.prototype.passable = function (a, b, forBruno) {
  var s = this.s;
  if (s.taken[b]) return 'shut';
  if (b === 'bruno' && s.latch && !forBruno) return 'latched';
  if (((a === 'corridor' && b === 'dining') || (a === 'dining' && b === 'corridor')) && s.oak === 'bolted') return 'bolted';
  return 'ok';
};
Game.prototype.reachable = function (target) {
  var s = this.s, self = this, seen = {}, q = ['vestibule']; seen.vestibule = true;
  while (q.length) {
    var r = q.shift(); if (r === target) return true;
    ROOMS[r].adj.forEach(function (a) { if (!seen[a] && self.passable(r, a, true) === 'ok') { seen[a] = true; q.push(a); } });
  }
  return false;
};

Game.prototype.start = function () {
  this.say('time', DAY_TITLES[1]);
  this.say('p', 'You are Alma Quiroga. You are forty-one. You live with your brother Bruno in the house your great-grandfather built, and the two of you keep it, room by room, the way other people keep a faith.');
  this.say('p', 'Mornings you clean. Lunch is at noon. In the afternoons you knit and he draws. It is a good life, and you have arranged it so that nothing in it needs to be said.');
  this.say('sys', 'Walking between rooms costs nothing. Everything else you do uses one of the day\'s eight hours.');
  this.say('sys', 'Thoughts surface as you enter rooms. Letting one stay takes an hour. Pushing it down is free, and it will come back.');
  this.describe('Bruno has already gone to the back of the house with the duster.');
  this.surface();
  return this.flush();
};

Game.prototype.describe = function (extra) {
  var s = this.s, r = s.loc, self = this;
  this.say('room', ROOMS[r].name);
  var parts = [(s.faced[r] && this.stage(r) <= 1) ? FACED[r] : DESC[r][this.stage(r)]];
  if (r === 'corridor') {
    if (s.taken.dining || s.oak === 'bolted') parts.push('The oak door is bolted.');
    else if (s.oak === 'open') parts.push('The oak door stands open on the back of the house.');
    else parts.push('The oak door is closed.');
  }
  if (extra) parts.push(extra);
  this.say('p', parts.filter(Boolean).join(' '));
  var shown = 0, st = this.stage(r);
  s.today.echo = s.today.echo || {};
  ECHO.forEach(function (e, i) {
    if (shown < 2 && e.room === r && s.flags[e.flag] && (st >= 1 || e.any) && !s.today.echo[i]) { s.today.echo[i] = true; self.say('echo', e.text); shown++; }
  });
  var man = THOUGHTS.filter(function (t) { return t.room === r && s.manifest[t.id] === 'pending' && s.thoughts[t.id] !== 'kept'; })[0];
  if (man) { s.manifest[man.id] = 'shown'; this.say('echo', MANIFEST[man.id]); }
  ITEM_IDS.forEach(function (k) {
    if (s.items[k] === r && s.drift[k]) { self.say('echo', DRIFT[s.drift[k]]); delete s.drift[k]; }
  });
  var here = ITEM_IDS.filter(function (k) { return s.items[k] === r; }).map(function (k) { return ITEMS[k].name; });
  if (here.length) this.say('items', 'You could carry ' + names(here) + '.');
  ROOMS[r].adj.forEach(function (a) {
    if (s.taken[a]) self.say('shut', 'The door to ' + ROOMS[a].the + ' is shut. It stays shut.');
  });
  if (this.here()) this.say('b', this.activity().text);
};

/* ---------- Bruno ---------- */

Game.prototype.brunoTarget = function () {
  var s = this.s, b = s.b, t = s.turn, self = this;
  function ok(r) { return !s.taken[r] && self.reachable(r); }
  function fall() { return ok('front') ? 'front' : 'vestibule'; }
  if (s.stunned > 0) return { loc: ok('bruno') ? 'bruno' : fall(), mode: 'stunned' };
  if (b.resent >= 7 && (t === 4 || t === 8)) return { loc: ok('bruno') ? 'bruno' : fall(), mode: 'withdrawn' };
  if (b.need >= 7 && (t === 2 || t === 5 || t === 6) && ok(s.loc) && s.loc !== 'bruno') return { loc: s.loc, mode: 'follow' };
  var want = SCHED[t - 1];
  if (ok(want)) return { loc: want, mode: 'sched' };
  if (t <= 2 && ok('corridor')) return { loc: 'corridor', mode: 'brass' };
  return { loc: fall(), mode: 'fallback' };
};

Game.prototype.activity = function () {
  var s = this.s, b = s.b, t = s.turn, text;
  var key = (b.mode === 'sched' || b.mode === 'fallback') ? b.mode + t + b.loc : b.mode + b.loc;
  if (b.mode === 'stunned') text = 'Bruno sits on the edge of his bed with the letter open on his knee. He does not look up, and you find you cannot make him.';
  else if (b.mode === 'withdrawn') text = 'Bruno is in here with his plate on his knees and the door, until a moment ago, shut.';
  else if (b.mode === 'follow') text = 'Bruno is in the doorway. He has brought nothing to do.';
  else if (b.mode === 'brass') text = 'Bruno is polishing the brass on the oak door. He looks at the handle and never at the door.';
  else if (b.mode === 'fallback') {
    text = [
      'Bruno is dusting the front room, which he dusted yesterday.',
      'Bruno is winding his watch, since he cannot reach the clock.',
      'Bruno has laid out bread and cold meat on a tray. Lunch will be at noon, wherever it is.',
      'Bruno sits with a tray on his knees. It is noon exactly.',
      s.day >= 3 ? 'Bruno has ruled another sheet like a ledger page. Yesterday\'s is pinned beside it, and his memory has begun to disagree with it.' : 'Bruno has ruled a sheet of paper like a ledger page. He is entering the day from memory.',
      'Bruno is at the drafting table, drawing the house.',
      'Bruno is slicing cold meat on a tray, very thin.',
      'Bruno sits with a pencil he is not using.'
    ][t - 1];
  } else {
    text = [
      'Bruno is going round the long table with a cloth, laying four places as he goes.',
      'Bruno is winding the library clock. Eleven turns. He counts them under his breath.',
      'Bruno is cooking lunch: rice, an egg each, the tin of peppers he opens on odd days.',
      'Bruno sits at the kitchen table with two plates served. It is noon exactly.',
      'Bruno stands at the ledger, entering the day. He writes the weather first.',
      'Bruno is at the drafting table, drawing the house.',
      'Bruno is slicing cold meat for supper, very thin, the way Father liked it.',
      'Bruno sits under the good lamp with a pencil he is not using.'
    ][t - 1];
  }
  return { key: key, text: text };
};

Game.prototype.moveBruno = function () {
  var s = this.s, b = s.b, prev = b.loc, tg = this.brunoTarget();
  var wasHere = prev === s.loc;
  b.loc = tg.loc; b.mode = tg.mode;
  var act = this.activity();
  if (wasHere && b.loc !== s.loc) this.say('b', 'Bruno goes out, toward ' + (b.loc === 'bruno' ? 'his bedroom' : ROOMS[b.loc].the) + '.');
  else if (!wasHere && b.loc === s.loc) {
    this.say('b', b.mode === 'follow' ? act.text : 'Bruno comes in. ' + act.text.replace(/^Bruno /, 'He '));
    if (s.loc === 'bruno' && b.mode !== 'stunned' && !s.today.caught) {
      s.today.caught = true; this.say('b', '"This is my room," Bruno says from the doorway, mildly, as if correcting a date.'); this.bv('resent', 1);
    }
  }
  else if (b.loc === s.loc && act.key !== b.actKey) this.say('b', act.text);
  b.actKey = act.key;
};

Game.prototype.thresholds = function () {
  var s = this.s, b = s.b, f = s.flags;
  if (b.need >= 7 && !f.thNeed) { f.thNeed = true; this.say('b', 'From now on, when you look up, Bruno is in the doorway. He has always only just arrived.'); }
  if (b.resent >= 7 && !f.thResent) { f.thResent = true; this.say('b', 'Bruno has begun to carry his plate to his own room. He shuts the door quietly. He is careful with the latch.'); }
  if (b.denial <= 3 && !f.thDenial) { f.thDenial = true; this.say('b', 'Somewhere in the house Bruno puts the duster down in the middle of a floor and leaves it there. "I hear it too," he says, when he next sees you. "I have heard it for a while."'); }
  if (b.grief >= 6 && !f.thGrief) { f.thGrief = true; this.say('b', 'Bruno has stopped humming. You had not known that he hummed until it stopped.'); }
};

Game.prototype.confess = function (unprompted) {
  var s = this.s;
  if (unprompted) this.say('b', '"There is an entry," Bruno says. Nobody asked him. "In the ledger, seventeen years back. I know it by heart. I should like to say it to you before the house says it for me."');
  this.say('b', '"Fourteenth of April," Bruno says. "Twenty past eleven. A woman with a pleasant voice. She asked whether you would be taking up your place." He sits down. "I said you had decided to remain. I said it very naturally. Then I entered it, because I enter everything, and I have not opened that volume since."');
  this.say('p', '"Why," you say.');
  this.say('b', '"Because you had somewhere to go," Bruno says, "and I had already come back."');
  if (s.letter === 'given') this.say('b', '"So," he says. "We each kept the other. Like a pair of gaolers who share a cell."');
  s.flags.callConfessed = true; s.flags.foundNote = true;
  if (!s.taken.library) this.face('library');
  this.fx({ grief: 2, denial: -3, resent: -1 });
};

Game.prototype.brunoReact = function (onEntry) {
  var s = this.s, b = s.b, self = this;
  if (!this.canTalk()) return;
  if (onEntry) { var stamp = s.day * 10 + s.turn; if (s.greeted === stamp) return; s.greeted = stamp; }
  if (s.apart >= 4 && b.mode !== 'withdrawn') {
    s.apart = 0;
    if (b.need >= 7) { this.say('b', '"There you are," Bruno says. "I went through the rooms. All the rooms we have." He says it lightly. He is out of breath.'); this.bv('need', 1); }
    else if (b.resent >= 5) this.say('b', '"You have been busy," Bruno says, in the tone of a man reading a total he does not like.');
    else this.say('b', '"I wondered where you had got to," Bruno says. "I had entered you as missing, provisionally."');
    return;
  }
  var held = this.hands();
  for (var h = 0; h < held.length; h++) {
    var hk = held[h], H = HOLD[hk];
    if (s.noticed['hold:' + hk]) continue;
    s.noticed['hold:' + hk] = true;
    this.say('b', typeof H.x === 'function' ? H.x(s) : H.x);
    this.fx(typeof H.fx === 'function' ? H.fx(s) : H.fx);
    return;
  }
  if (!onEntry && s.day === 3 && s.turn >= 7 && !s.flags.callConfessed && b.denial <= 3 && b.grief >= 5 && b.resent < 7) {
    this.confess(true); return;
  }
  for (var i = 0; i < NOTICES.length; i++) {
    var n = NOTICES[i];
    var on = n.flag === 'pocket' ? (s.letter === 'pocket') : s.flags[n.flag];
    if (on && !s.noticed[n.flag] && (!n.when || n.when(s))) {
      s.noticed[n.flag] = true; this.say('b', typeof n.x === 'function' ? n.x(s) : n.x); this.fx(n.fx); if (n.after) n.after(this); return;
    }
  }
  if (b.mode === 'stunned' || onEntry) return;
  for (var j = 0; j < BARKS.length; j++) {
    var k = BARKS[j];
    if (s.used['bark:' + j]) continue;
    if (k.t.indexOf(s.turn) < 0) continue;
    if (k.c && !k.c(s, b)) continue;
    s.used['bark:' + j] = true; this.say('b', k.x); return;
  }
};

/* ---------- sound ---------- */

Game.prototype.soundCheck = function () {
  var s = this.s, self = this;
  if (SOUND_TURN[s.day] !== s.turn || s.today.sound) return;
  s.today.sound = true;
  var any = taken(s) > 0;
  var cands = IDS.filter(function (r) {
    if (s.taken[r] || r === 'vestibule') return false;
    return BACK.indexOf(r) >= 0 || (any && self.nextToTaken(r));
  });
  if (!cands.length) cands = IDS.filter(function (r) { return !s.taken[r] && r !== 'vestibule'; });
  if (!cands.length) return;
  cands.sort(function (a, c) { return s.p[c] - s.p[a] || IDS.indexOf(a) - IDS.indexOf(c); });
  var r = cands[0];
  s.sound = { room: r, day: s.day, done: false };
  s.flags.heard = true;
  this.press(r, s.day === 3 ? 2 : 1);
  if (s.day === 3) ROOMS[r].adj.forEach(function (a) { if (a !== 'vestibule') self.press(a, 1); });
  var lead = s.day === 1 ? 'Then, for the first time, the sound. ' : (s.day === 2 ? 'The sound again. ' : 'The sound, on your side of the house now. ');
  if (r === s.loc) this.say('snd', lead + 'It is in this room with you: ' + SOUND[r]);
  else this.say('snd', lead + 'From ' + ROOMS[r].the + ': ' + SOUND[r]);
  if (this.here() && s.stunned === 0) {
    var b = s.b;
    if (b.denial >= 7) this.say('b', 'Bruno does not look up. "Pipes," he says. "The house is settling."');
    else if (b.denial >= 4) this.say('b', 'Bruno stops what he is doing. He waits until it is over, and then he goes on exactly where he left off.');
    else this.say('b', 'Bruno looks at you. For once neither of you pretends.');
  }
};

/* ---------- turn and night ---------- */

Game.prototype.endTurn = function () {
  var s = this.s;
  if (s.ending) return;
  if (s.turn === 4 && !s.today.lunch && s.b.loc === 'kitchen' && s.b.mode === 'sched' && s.loc === 'kitchen') s.today.lunch = true;
  if (s.turn === 4 && !s.today.lunch && s.b.loc === 'kitchen' && s.b.mode === 'sched') {
    s.lunchSkips++; s.flags.skippedLunch = true; delete s.noticed.skippedLunch; delete s.stale.skippedLunch; this.fx({ need: 1, resent: 1 });
  }
  if (s.turn === 8) { this.night(); return; }
  var before = TIMES[s.turn - 1];
  s.turn++;
  if (TIMES[s.turn - 1] !== before) this.say('time', TIMES[s.turn - 1]);
  if (s.turn === 7) this.eveningWarn();
  if (s.stunned > 0) s.stunned--;
  this.soundCheck();
  this.moveBruno();
  this.thresholds();
  if (s.b.loc !== s.loc) s.apart++;
  this.brunoReact();
  if (s.b.loc === s.loc) s.apart = 0;
};

Game.prototype.take = function (r) {
  var s = this.s;
  s.taken[r] = true; s.lostOrder.push(r);
  if (r === 'front') { s.knit = 0; s.flags.woolLost = true; }
  if (!this.tookTonight) this.say('take', 'In the night the sound moves into ' + ROOMS[r].the + '. By morning the door will not open, and neither of you tries it twice. ' + LOSS[r]);
  else this.say('take', (this.tookTonight === 1 ? 'It does not stop there. It takes ' : (this.tookTonight % 2 ? 'Then ' : 'And it takes ')) + ROOMS[r].the + '. ' + LOSS[r]);
  this.tookTonight = (this.tookTonight || 0) + 1;
  var gone = ITEM_IDS.filter(function (k) { return s.items[k] === r; });
  gone.forEach(function (k) { s.items[k] = 'lost'; });
  if (gone.length) {
    var gl = names(gone.map(function (k) { return ITEMS[k].name; }));
    this.say('take', this.tookTonight === 1 ? 'It takes ' + gl + ' with it.' : 'Gone with it: ' + gl + '.');
  }
  if (s.items.basket === 'lost' && s.letter === 'basket') {
    s.letter = 'lost';
    this.say('take', 'The old basket is gone, with what is in its lining. That subject is closed now. You did not close it.');
  }
  if (s.items.ledger === 'lost' && !s.flags.foundNote && !s.flags.ledgerLost) {
    s.flags.ledgerLost = true;
    this.say('take', 'Whatever that ledger recorded, it has stopped recording it for you.');
  }
};

Game.prototype.night = function () {
  var s = this.s, b = s.b, self = this, n = s.day;
  this.say('time', 'Night');
  if (s.vigil) {
    this.say('p', VIGIL[s.vigil]);
    if (s.vigil === 'bruno') this.fx({ need: -1, grief: 1 });
    else { this.say('p', 'Somewhere in the house Bruno goes to bed alone. He leaves his door open and the light on.'); this.fx({ need: 2 }); }
  } else if (s.loc === 'front' && b.loc === 'front' && b.resent < 7 && s.stunned === 0) {
    this.say('p', 'You sit together until the lamp needs trimming. Nothing is said, and it is the old, good kind of nothing. Then bed.');
    this.fx({ denial: 1, need: -1, resent: -1 });
  } else {
    this.say('p', 'You go to bed without the hour in the front room. Through the wall you can hear Bruno not sleeping.');
    this.fx({ need: 1 });
  }
  /* drift */
  var frontier = IDS.filter(function (r) { return !s.taken[r] && self.nextToTaken(r); });
  IDS.forEach(function (r) { self.press(r, n); });
  frontier.forEach(function (r) { self.press(r, 2); });
  if (b.denial >= 7) { this.press('library', 1); this.press('corridor', 1); }
  if (s.flags.askedClara && s.letter !== 'given') this.press('alma', 2);

  /* the dream opens on the room avoided most, else the loudest */
  var av = s.today.avoid, standing = IDS.filter(function (r) { return !s.taken[r]; });
  var top = standing.filter(function (r) { return av[r]; }).sort(function (a, c) { return av[c] - av[a] || s.p[c] - s.p[a]; });
  var room = top.length ? top[0] : standing.slice().sort(function (a, c) { return s.p[c] - s.p[a] || IDS.indexOf(a) - IDS.indexOf(c); })[0];
  if (top[1] && !s.used['dreamIn:' + top[1]]) { s.used['dreamIn:' + top[1]] = true; this.say('dream', DREAM[top[1]]); }
  if (!s.used['dreamIn:' + room]) { s.used['dreamIn:' + room] = true; this.say('dream', DREAM[room]); }
  else this.say('dream', 'You are back in the dream of ' + ROOMS[room].the + '. It has been waiting where you left it.');
  this.say('dreamq', 'In the dream the door to ' + ROOMS[room].the + ' stands ajar. Something behind it is waiting to be looked at. If you follow it in, you will sleep late.');
  s.dream = { room: room }; s.phase = 'dream';
};

Game.prototype.dawn = function (follow) {
  var s = this.s, b = s.b, self = this, n = s.day, r = s.dream.room;
  s.phase = 'day';
  if (follow) {
    this.say('dream', DREAM_DEEP[r]);
    var open = { call: !s.flags.callConfessed, tray: !s.flags.askedWhy, clara: s.letter !== 'given', plans: !s.flags.askedCrossed };
    var k = ['call', 'tray', 'clara', 'plans'].filter(function (x) { return open[x] && !s.used['dreamB:' + x]; })[0] || 'both';
    s.used['dreamB:' + k] = true; s.flags['dreamt_' + k] = true;
    this.say('dream', 'Bruno is in the dream too. He does not seem surprised to see you. ' + DREAM_BRUNO[k]);
    this.press(r, -3); s.late = true; s.dreamsFollowed++;
  } else {
    this.say('dream', 'You wake with your heart going. You lie still and listen to the house until the dark turns into morning.');
    this.press(r, 1);
  }
  var dev = [['denial', b.denial - 6], ['need', b.need - 5], ['resent', b.resent - 2], ['grief', b.grief - 2]];
  dev.sort(function (a, c) { return c[1] - a[1]; });
  var talk = {
    denial: 'Through the wall Bruno says, quite clearly, "It is only the pipes," and then, "Enter that under repairs."',
    need: 'Through the wall Bruno says your name, the way he said it when you were six and hiding and he had stopped looking.',
    resent: 'Through the wall Bruno says, "She moves things," and then, "Put that down."',
    grief: 'Through the wall Bruno says, "Tell her I did come to the door. Tell her I stood there."'
  };
  var tk = dev.filter(function (d) { return d[1] > 0 && !s.used['talk:' + d[0]]; })[0];
  if (!tk && !s.used['talk:denial']) tk = ['denial'];
  if (tk) { s.used['talk:' + tk[0]] = true; this.say('dream', talk[tk[0]]); }
  else this.say('dream', 'Through the wall Bruno turns over, and is quiet, and you lie listening to him be quiet.');

  /* taking */
  var forced = this.forcedRoom(n);
  if (forced) this.press(forced, 2);
  var took = 0; this.tookTonight = 0;
  var limit = n >= 3 ? 4 : n;
  while (took < limit) {
    var c = IDS.filter(function (r) {
      if (s.taken[r] || self.safe(r) || self.wouldCut(r)) return false;
      if (r === forced) return true;
      return s.p[r] >= self.bar(r) && self.reach(r, n);
    });
    if (!c.length) break;
    c.sort(function (a, d) { return (d === forced) - (a === forced) || s.p[d] - s.p[a] || IDS.indexOf(a) - IDS.indexOf(d); });
    this.take(c[0]); took++;
  }
  if (!took && !s.lostOrder.length) this.say('take', 'The night passes. Every door in the house opens in the morning.');
  else if (!took) this.say('take', 'The night passes. Nothing more goes.');

  if (taken(s) >= 5) { this.end('taken'); return; }
  if (n === 3) {
    if (s.letter === 'given' && s.flags.callConfessed) this.end('keptTogether');
    else if (s.letter === 'given') this.end('keptAlone');
    else this.end('keptSilence');
    return;
  }
  this.morning();
};

/* Which rooms the presence can reach tonight: the back first, then rooms beside its gains, then anywhere. */
Game.prototype.reach = function (r, n) {
  if (n >= 3) return true;
  if (BACK.indexOf(r) >= 0) return true;
  return n >= 2 && this.nextToTaken(r);
};
/* On the first two nights the presence always takes something, if anything is unguarded within reach. */
Game.prototype.forcedRoom = function (n) {
  var s = this.s, self = this;
  if (n >= 3) return null;
  var c = IDS.filter(function (r) { return !s.taken[r] && !self.safe(r) && !self.wouldCut(r) && self.reach(r, n); })
    .sort(function (a, b) { return s.p[b] - s.p[a] || IDS.indexOf(a) - IDS.indexOf(b); });
  return c[0] || null;
};
/* The evening warning: rooms the house is deciding about tonight. */
Game.prototype.atRisk = function () {
  var s = this.s, self = this, n = s.day;
  var list = IDS.filter(function (r) {
    if (s.taken[r] || self.safe(r) || self.wouldCut(r) || !self.reach(r, n)) return false;
    return s.p[r] + n + (self.nextToTaken(r) ? 2 : 0) >= self.bar(r);
  }).sort(function (a, b) { return s.p[b] - s.p[a]; });
  var f = this.forcedRoom(n);
  if (f && list.indexOf(f) < 0) list.unshift(f);
  return list;
};
Game.prototype.eveningWarn = function () {
  var s = this.s, list = this.atRisk();
  if (list.length) this.say('snd', 'As the light goes, you can hear the house deciding. It is loudest in ' + names(list.map(function (r) { return r === 'bruno' ? 'Bruno\'s bedroom' : ROOMS[r].the; })) + '.');
  else this.say('snd', 'As the light goes, the house is quiet in a way you almost trust.');
  if (!s.warned++) this.say('sys', 'At night the house takes rooms. A room holds through the night if you face what it holds, or if you sleep in it. A room where you have faced it stays safer until you go back to the comfortable thing there.');
};

/* The presence never strands a standing room: a room cannot fall while it is the only way to another. */
Game.prototype.wouldCut = function (x) {
  var s = this.s, seen = { vestibule: true }, q = ['vestibule'];
  while (q.length) {
    var r = q.shift();
    ROOMS[r].adj.forEach(function (a) { if (!seen[a] && !s.taken[a] && a !== x) { seen[a] = true; q.push(a); } });
  }
  return IDS.some(function (r) { return r !== x && !s.taken[r] && !seen[r]; });
};

Game.prototype.morning = function () {
  var s = this.s, b = s.b, self = this;
  var lostLastNight = s.lostOrder.length > (s.lostBefore || 0);
  s.lostBefore = s.lostOrder.length;
  s.day++; s.turn = s.late ? 2 : 1; s.today = { avoid: {}, listen: {}, thought: {} }; s.held = {}; s.sound = null; s.coat = false; s.apart = 0; s.vigil = null;
  if (s.stunned > 0) s.stunned = 0;
  s.loc = !s.taken.kitchen ? 'kitchen' : (!s.taken.front ? 'front' : 'vestibule');
  this.say('time', DAY_TITLES[s.day]);
  var wasLate = s.late; s.late = false;
  if (wasLate) this.say('p', 'You wake late. Bruno has done the morning cleaning without you and says nothing about it, which is how you know he minded.');
  if (lostLastNight) this.say('p', 'At breakfast Bruno has already scraped last night off the plan with a blade. The shavings lie in the saucer of his cup.');
  else this.say('p', 'At breakfast Bruno looks rested and distrusts it. "Nothing in the night," he says. "I must have dreamed the rest."');
  var backLost = BACK.some(function (r) { return s.taken[r]; });
  if (backLost && !s.taken.dining && s.oak !== 'bolted' && b.denial >= 5) {
    s.oak = 'bolted'; s.flags.brunoBolted = true;
    BACK.forEach(function (r) { self.press(r, 2); });
    this.say('b', '"I have bolted the oak door," Bruno says, in the voice he uses to mention the milk. "We shall live on this side. We have everything we need on this side."');
  } else if (s.taken.dining && s.oak !== 'bolted') {
    s.oak = 'bolted';
    this.say('p', 'The oak door is bolted. Neither of you remembers doing it.');
  }
  if (wasLate) {
    if (b.grief >= 3 && !s.used.dreamTalk) {
      s.used.dreamTalk = true;
      this.say('b', '"I had a dream you were in," Bruno says over his cup. "You were in the house. Well. Where else would you be." He looks at you as though you might know the rest of it.');
    }
  }
  NOTICES.forEach(function (nt) {
    if (!nt.transient || !s.flags[nt.flag] || s.noticed[nt.flag]) return;
    s.stale[nt.flag] = (s.stale[nt.flag] || 0) + 1;
    if (s.stale[nt.flag] >= 2) s.noticed[nt.flag] = true;
  });
  this.brunoMorning();
  var tg = this.brunoTarget(); b.loc = tg.loc; b.mode = tg.mode; b.actKey = this.activity().key;
  this.describe();
  this.thresholds();
  this.soundCheck();
  this.surface();
};

/* Each morning Bruno does one thing to the house, chosen by the state of his mind. */
Game.prototype.brunoMorning = function () {
  var s = this.s, b = s.b, A = s.bruActs;
  if (s.items.basket === 'withBruno' && s.letter === 'basket') {
    s.letter = 'given'; s.flags.letterFound = true; s.noticed.pocket = true;
    this.say('b', 'Bruno is at the table with your basket on his knees and an envelope in his hand. The lining has been unpicked along one seam, neatly, with a surveyor\'s care. "The handle was never broken," he says. "I looked, the first time you told me. I always knew you kept something in here. I thought it was money."');
    this.say('b', 'He reads you the date. He does not ask you anything.' + (s.flags.callConfessed ? ' "So we are even," he says, and goes to his room anyway.' : ' He goes to his room and closes the door without a sound.'));
    if (!s.taken.alma) { s.faced.alma = true; this.press('alma', -4); }
    this.fx({ resent: 4, grief: 3, denial: -3 }); s.stunned = 2;
    return;
  }
  if (s.latch && b.resent <= 5) { s.latch = false; this.say('b', 'The hook on Bruno\'s bedroom door hangs loose on its eye this morning.'); }
  if (b.denial <= 4 && s.items.atlas === 'library' && !s.taken.library && !s.taken.front && s.oak !== 'bolted' && !A.atlas) {
    A.atlas = true; s.items.atlas = 'front'; s.drift.atlas = 'atlasB';
  }
  if (b.resent >= 7 && !s.latch && !s.taken.bruno) {
    s.latch = true; this.say('b', 'Bruno has fitted a hook and eye to the inside of his bedroom door. He did it before breakfast, quietly. You heard the screws go in.');
  } else if (b.need >= 8 && !A.bedding && !s.taken.front) {
    A.bedding = true; s.flags.bedding = true; this.press('bruno', 2); this.press('front', -1);
    this.say('b', 'Bruno has moved his bedding into the front room. "For the draughts," he says. There are no draughts in the front room. It is the warmest room in the house, and the farthest from the back.');
  } else if (b.denial <= 3 && !A.door) {
    A.door = true;
    if (!s.taken.mother) { this.press('mother', -2); this.say('b', '"I stood outside her door last night," Bruno says. "I did not go in. I stood there until the clock struck. I thought you should have it in the record."'); }
    else { this.press('corridor', -2); this.say('b', '"I went and stood at the oak door last night," Bruno says, "with my hand flat on it. I thought you should have it in the record."'); }
  } else if (b.grief >= 6 && !A.chair && !s.taken.front) {
    A.chair = true; this.press('front', -1);
    this.say('b', 'Mother\'s chair from the back bedroom stands by the front room window. Bruno does not say how he brought it through, and you do not ask, because asking would mean asking which door.');
  } else if (b.denial >= 7 && !A.lay && !s.taken.dining && s.oak !== 'bolted') {
    A.lay = true; this.press('dining', 2);
    this.say('b', 'Bruno has laid the long table for four before breakfast, with the good cloth. "It is a Thursday," he says. It is not a Thursday.');
  }
};

/* ---------- thoughts ---------- */

Game.prototype.surface = function () {
  var s = this.s, r = s.loc;
  if (s.ending || s.phase !== 'day' || s.pending || s.taken[r] || s.today.thought[r]) return;
  var t = THOUGHTS.filter(function (x) { return x.room === r && s.thoughts[x.id] !== 'kept' && (!x.c || x.c(s)); })[0];
  if (!t) return;
  s.today.thought[r] = true; s.pending = t.id;
  this.say('thought', (s.thoughts[t.id] === 'pushed' ? 'It comes back. ' : '') + t.surface);
};
Game.prototype.thought = function () { var id = this.s.pending; return THOUGHTS.filter(function (x) { return x.id === id; })[0]; };
Game.prototype.pushThought = function () {
  var s = this.s, t = this.thought(); if (!t) return;
  s.thoughts[t.id] = 'pushed'; s.pending = null; s.suppressed++;
  this.press(t.room, 1); s.today.avoid[t.room] = (s.today.avoid[t.room] || 0) + 1; s.lastAvoid = t.room;
  this.say('sys', PUSH[(s.suppressed - 1) % PUSH.length]);
  if (!s.manifest[t.id]) s.manifest[t.id] = 'pending';
  if (s.suppressed >= 4) s.flags.supp4 = true;
  if (s.suppressed >= 7) s.flags.supp7 = true;
};
Game.prototype.keepThought = function () {
  var s = this.s, t = this.thought(); if (!t) return;
  s.thoughts[t.id] = 'kept'; s.pending = null; s.kept++;
  this.say('mem', t.dwell);
  this.press(t.room, -2);
  if (!s.used['ease:' + t.room] && t.room === s.loc) { s.used['ease:' + t.room] = true; this.say('echo', EASE[t.room]); }
  if (t.after) t.after(s);
  if (s.kept >= 3) s.flags.keptThoughts3 = true;
  if (this.canTalk()) {
    var line = this.pick('dwellB', ['"What are you thinking about?" Bruno asks. "Nothing," you say, which in this house is a whole sentence.', '"You were far away," Bruno says when you come back. He does not ask where. He has learned.']);
    if (line) this.say('b', line);
  }
};

Game.prototype.end = function (kind, how) {
  var s = this.s, n = 9 - taken(s), rooms = n === 1 ? 'one room' : n + ' rooms';
  var said = s.flags.callConfessed || s.letter === 'given' || s.flags.saidRelief;
  var hands = this.hands().map(function (k) { return ITEMS[k].name; });
  var brought = s.items.compass === 'withBruno' && s.flags.giftCompass ? '"I have brought the compass," he says. "Only the compass." "Good," you say.' :
    (s.flags.giftAtlas && s.items.atlas !== 'lost' ? '"I have brought the atlas," he says, "for the monsters." "Good," you say.' : '"I have not brought anything," he says. "No," you say.');
  var T = {
    taken: ['Taken', [
      'On the ' + (s.day === 3 ? 'third' : 'second') + ' night the sound comes through to where you are, and there is no door left to shut on it. You are both in the vestibule before either of you decides to be. Bruno has his watch. ' + (hands.length ? 'You have ' + names(hands) + ', and nothing else.' : 'You have nothing. Your knitting is on the other side.'),
      'You do not look back down the hall. Bruno takes your arm, or you take his. Outside it is eleven at night, and the street is exactly as it was.',
      'You lock the front door, because it is your house and that is what one does. Then you let the key fall through the grating of the drain, so that nobody wanders in at this hour and finds the house the way it is.',
      said ? 'You said some of it, at least, before the end. It was true, and it was late.' : 'Neither of you has said it. Whatever it was, it stays in there with the furniture.'
    ]],
    keptSilence: ['Kept, in silence', [
      'The third night passes. In the morning the doors that were shut are still shut, and the doors that were open are still open. The house has stopped at ' + rooms + '.',
      'Bruno draws it as it stands, and the traverse closes. You knit. At noon there are peppers, or there are none, according to the day.',
      'Behind a shut door, something is being kept comfortable. It can wait. It has both your lives to wait in, and nobody has told it anything that would make it leave.'
    ]],
    keptAlone: ['Kept, alone', [
      'The third night passes, and the house holds at ' + rooms + '.',
      'Bruno comes out in his travelling coat, which still fits. He has the letter in his breast pocket' + (s.flags.giftCompass ? ', the compass in its box,' : '') + ' and his plans under his arm. At the door he sets the plans down on the umbrella stand and leaves them there.',
      '"She will not be there," he says. "I know that. I am going to go and find out anyway. It is the first measurement I have taken in twenty years."',
      'He does not say that he forgives you. He kisses the top of your head, as he did when you were six.',
      'The house is yours. It is quiet in the ordinary way. You stand a while and count, out of habit, and the number comes out the same twice.'
    ]],
    keptTogether: ['Kept, together', [
      'The third night passes, and the house holds at ' + rooms + '.',
      'At breakfast neither of you can find the old way of talking. It went in the night, with whatever else went. Bruno pours your tea and his hand is unsteady, and he lets you see it.',
      '"I ended your Institute," he says. "You ended my Clara. We should be able to stand each other. We have had the practice."',
      'You lay the table for two. In the afternoon he draws the house as it is, with the scraped places left blank and lettered LOST. You finish a sleeve. From the shut rooms there is no sound, and you both notice, and for once you both say so.'
    ]],
    leftTogether: ['Left, together', [
      'You put on your coat. Bruno watches from the hall, and then he is beside you, getting his arm into a sleeve the wrong way round.',
      brought,
      'You open the door yourselves. You go out on your own feet, with ' + rooms + ' of the house still yours behind you, and you close the door on them. Bruno locks it and looks at the key in his palm for some time.',
      '"Keep it," you say. "We may want to come and look."',
      'Behind you the house goes on with whatever it was doing. It was never going to tell you what that was. You walk toward the station, counting nothing.'
    ]],
    leftAlone: ['Left, alone', [
      'You put on your coat. Bruno stands in the hall with a pencil in his hand.',
      '"You will want the key," he says. "Keep it," you say. "Come when you can."',
      '"I shall enter that," he says, and tries to smile, and you love him, and you go.',
      'The street takes you without comment. At the corner you look back once. The front room lamp is lit already, in daylight, and under it a man is drawing a house. From here you cannot tell how many rooms it has.'
    ]]
  };
  s.ending = { kind: kind, title: T[kind][0], text: T[kind][1], summary: this.summary() };
  if (kind === 'taken' || kind.indexOf('left') === 0) { s.loc = 'vestibule'; if (kind !== 'leftAlone') s.b.loc = 'vestibule'; }
  this.say('time', 'The end');
};

Game.prototype.summary = function () {
  var s = this.s, f = s.flags, L = [];
  var lost = s.lostOrder.map(function (r) { return ROOMS[r].name; });
  L.push(lost.length ? 'Rooms lost, in order: ' + lost.join(', ') + '.' : 'No room was lost.');
  var faced = IDS.filter(function (r) { return s.faced[r]; }).map(function (r) { return ROOMS[r].name; });
  L.push(faced.length ? 'Rooms where you did the hard thing: ' + faced.join(', ') + '.' : 'You did the hard thing in no room.');
  if (s.letter === 'given') L.push(s.flags.letterFound ? 'Bruno found Clara\'s letter in the basket lining himself.' : 'You gave Bruno the letter from Clara.');
  else if (s.letter === 'pocket') L.push('You carried Clara\'s letter in your pocket and never handed it over.');
  else if (s.letter === 'lost') L.push('Clara\'s letter stayed in the basket lining, and the house took it.');
  else L.push('Clara\'s letter is still in the basket lining.');
  if (f.callConfessed) L.push('Bruno told you about the call from the Institute.');
  else if (f.foundNote) L.push('You read Bruno\'s entry about the Institute. He never spoke of it.');
  else if (f.ledgerLost) L.push('The ledger went with the library before you opened it.');
  else L.push('You never opened the ledger.');
  if (f.saidRelief) L.push('You said aloud that you were glad when it ended.');
  if (f.askedWhy) L.push('You asked Bruno why he never came into her room, and he answered.');
  if (f.closedOnSound) L.push('You closed a door on the sound.');
  if (f.bolted) L.push('You bolted the oak door yourself.');
  if (f.unraveled) L.push('You unraveled your own work.');
  if (f.finished) L.push('You finished a piece and let it be finished.');
  if (f.wentOutside) L.push('You stood in the street and came back in.');
  var rel = s.lostOrder.filter(function (r) { return s.faced[r] && s.relapse[r]; }).map(function (r) { return ROOMS[r].name; });
  if (rel.length) L.push(names(rel) + (rel.length > 1 ? ' fell after you went back to the comfortable thing in them.' : ' fell after you went back to the comfortable thing there.'));
  if (s.count.vigil) L.push('Nights you slept in a room to keep it: ' + s.count.vigil + '.');
  L.push('Thoughts you let stay: ' + s.kept + '. Thoughts you pushed down: ' + s.suppressed + '. Dreams you followed in: ' + s.dreamsFollowed + '.');
  var carried = this.hands().map(function (k) { return ITEMS[k].name; });
  var lostI = ITEM_IDS.filter(function (k) { return s.items[k] === 'lost'; }).map(function (k) { return ITEMS[k].name; });
  if (carried.length) L.push('In your hands at the end: ' + names(carried) + '.');
  if (s.given.length) L.push('You gave Bruno ' + names(s.given.map(function (k) { return ITEMS[k].name; })) + '.');
  if (lostI.length) L.push('Lost with the rooms: ' + names(lostI) + '.');
  var b = s.b;
  L.push('Bruno at the end: denial ' + b.denial + ', need ' + b.need + ', resentment ' + b.resent + ', grief ' + b.grief + ' (each out of 10).');
  return L;
};

/* ---------- actions ---------- */

function cleaningHere(g) {
  var s = g.s; return g.canTalk() && s.turn <= 2 && (s.b.mode === 'sched' || s.b.mode === 'brass');
}
function refuse(g) {
  var line = g.pick('refuse', ['"Not now, Alma." He says it to the wall.', 'Bruno goes on with what he is doing. He has heard you. He goes on.']) || 'Bruno does not answer.';
  g.say('b', line); g.press(g.s.loc, 1);
}
function hardOk(g) { if (g.s.b.resent >= 7) { refuse(g); return false; } return true; }

var ACTIONS = [
  /* kitchen */
  { id: 'lunch', room: 'kitchen', kind: 'do', label: 'Eat lunch with Bruno',
    cond: function (g) { var s = g.s; return (s.turn === 3 || s.turn === 4) && g.canTalk() && !s.today.lunch && s.b.mode === 'sched'; },
    run: function (g) {
      var s = g.s; s.today.lunch = true;
      g.say('p', [
        'Noon. Rice, an egg each, peppers. Bruno eats as he does everything, in order. You talk about the rents and the weather, and it is pleasant. It is a pleasure you could set a clock by.',
        'Noon. The same plates. Bruno serves you first and watches you begin. Neither of you mentions the back of the house, and the silence about it sits at the table like a third person with good manners.',
        'Noon. Bruno has made too much, out of habit, for a kitchen that once fed four. You eat what you can. He wraps the rest with care and then stands holding it.'
      ][s.day - 1]);
      g.fx({ denial: 1, need: -1, resent: -1 });
    } },
  { id: 'tea', room: 'kitchen', kind: 'do', label: 'Make tea for two and take Bruno his',
    cond: function (g) { return !g.s.today.tea; },
    run: function (g) {
      g.s.today.tea = true;
      g.say('p', 'You make tea for two and carry his to wherever he is. He takes the cup without looking up, which in this house is thanks.');
      g.fx({ resent: -2, need: -1 });
    } },
  /* front room */
  { id: 'knit', room: 'front', kind: 'do', hands: true, label: 'Knit',
    cond: function () { return true; },
    run: function (g) {
      var s = g.s; s.knit++; s.knitTotal++; s.today.knit = (s.today.knit || 0) + 1;
      if (s.today.knit >= 2) s.flags.knitMuch = true;
      g.say('p', g.pick('knit', [
        'You knit. Grey wool, plain stitch, the needles clicking like a small clock that keeps better time than the real one. Your hands are in the room. You are somewhere a little behind them.',
        'You knit another hand\'s width. You could not say what you thought about while you did it, which is the purpose of knitting.',
        'You knit. The piece is long enough now to be something. You would rather it were not yet anything.'
      ]) || 'You knit. The rows add up.');
      var r = s.lastAvoid && !s.taken[s.lastAvoid] ? s.lastAvoid : 'front';
      g.press(r, 1); s.today.avoid[r] = (s.today.avoid[r] || 0) + 1;
    } },
  { id: 'unravel', room: 'front', kind: 'do', hands: true, label: 'Unravel what you have made',
    cond: function (g) { return g.s.knit >= 1; },
    run: function (g) {
      var s = g.s; s.knit = 0; s.flags.unraveled = true; g.avoid('front');
      g.say('p', 'You pull the needle out and draw the wool back through itself, row by row, until your lap is full of crimped grey thread and the afternoon has not happened.');
    } },
  { id: 'bindoff', room: 'front', kind: 'do', hands: true, label: 'Finish the piece and bind it off',
    cond: function (g) { return g.s.knit >= 3; },
    run: function (g) {
      var s = g.s; s.knit = 0; s.flags.finished = true; g.face('front');
      g.say('p', 'You bind off the last row and cut the wool. It is a scarf. It was always going to be a scarf. It is finished, which means it is for someone.');
      if (g.canTalk()) {
        g.say('b', 'You put it round Bruno\'s neck. He holds very still, like a man being measured. "It is too warm for it," he says, and does not take it off.');
        g.fx({ grief: 1, resent: -1 });
      } else { g.say('p', 'You fold it and leave it on Bruno\'s drafting table.'); s.flags.finishedAway = true; }
    } },
  /* vestibule */
  { id: 'lock', room: 'vestibule', kind: 'do', label: 'Check the lock on the front door',
    cond: function (g) { return !g.s.today.lock; },
    run: function (g) {
      g.s.today.lock = true; g.s.flags.lockChecked = true; g.avoid('vestibule');
      g.say('p', 'You check the lock. The key turns both ways, as it always has. You hang it back in the door and feel safer, and you do not ask yourself what the feeling is made of.');
    } },
  { id: 'street', room: 'vestibule', kind: 'do', label: 'Open the door and stand in the street',
    cond: function (g) { return !g.s.today.street; },
    run: function (g) {
      var s = g.s; s.today.street = true; s.flags.wentOutside = true; g.face('vestibule'); g.fx({ need: 2 });
      g.say('p', 'You open the front door and stand in the street. Salt wind, a cart going somewhere, a woman who nods because she has no idea who you are. Nobody stops you. Nobody has ever been stopping you. You stay as long as you can stand it, and then you go back in.');
    } },
  { id: 'coat', room: 'vestibule', kind: 'do', free: true, label: 'Take your coat down from the hook',
    cond: function (g) { return taken(g.s) >= 1 && !g.s.coat; },
    run: function (g) { g.s.coat = true; g.say('p', 'You take your coat down. Bruno\'s hangs on the next hook, brushed. The key is in the door. Nothing is decided yet.'); } },
  { id: 'coatOff', room: 'vestibule', kind: 'do', free: true, label: 'Hang the coat back up',
    cond: function (g) { return g.s.coat; },
    run: function (g) { g.s.coat = false; g.say('p', 'You hang the coat back on its hook and smooth the shoulders.'); } },
  { id: 'leaveNow', room: 'vestibule', kind: 'do', free: true, label: 'Walk out of the house for good',
    cond: function (g) { return g.s.coat; },
    run: function (g) {
      var s = g.s, b = s.b;
      var comes = s.stunned === 0 && b.grief >= 4 && (b.grief + b.need - b.resent) >= 7;
      g.end(comes ? 'leftTogether' : 'leftAlone');
    } },
  /* corridor */
  { id: 'count', room: 'corridor', kind: 'do', label: 'Count the steps to the oak door',
    cond: function (g) { return !g.s.today.count; },
    run: function (g) {
      var s = g.s; s.today.count = true; s.flags.counted = true;
      var n = 9 + Math.max(0, s.p.corridor - 3);
      var words = ['Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen'][n - 9];
      g.say('p', 'You count the steps to the oak door the way you did at six, heel to toe. ' + words + '. ' +
        (n === 9 ? 'The house is the size it has always been. Counting it helps, as counting always has.' : 'It was nine for thirty-five years. You count again, to be fair to the house, and get the same answer.'));
      g.avoid('corridor');
    } },
  { id: 'bolt', room: 'corridor', kind: 'do', label: 'Bolt the oak door',
    cond: function (g) { return g.s.oak !== 'bolted' && !g.s.taken.dining; },
    run: function (g) {
      var s = g.s; s.oak = 'bolted'; s.flags.bolted = true; delete s.noticed.bolted; delete s.stale.bolted;
      BACK.forEach(function (r) { g.press(r, 2); });
      s.today.avoid.corridor = (s.today.avoid.corridor || 0) + 1; s.lastAvoid = 'corridor';
      if (s.sound && !s.sound.done && BACK.indexOf(s.sound.room) >= 0) { s.sound.done = true; s.flags.closedOnSound = true; }
      g.say('p', 'You shoot the bolt on the oak door. It goes home with a sound like a full stop. Whatever is back there is back there now, and you are here.');
      g.fx({ need: -1 });
    } },
  { id: 'unbolt', room: 'corridor', kind: 'do', label: 'Draw back the bolt on the oak door',
    cond: function (g) { return g.s.oak === 'bolted' && !g.s.taken.dining; },
    run: function (g) {
      var s = g.s; s.oak = 'closed'; s.flags.unbolted = true; delete s.noticed.unbolted; delete s.stale.unbolted;
      g.say('p', 'You draw the bolt. It moves easily. Bruno keeps it oiled. The back of the house is one door away again.');
    } },
  { id: 'openOak', room: 'corridor', kind: 'do',
    label: function (g) { return (g.s.taken.dining || g.s.oak === 'bolted') ? 'Put your hand on the oak door and listen' : 'Open the oak door, leave it open, and listen'; },
    cond: function (g) { return !g.s.today.openOak; },
    run: function (g) {
      var s = g.s; s.today.openOak = true;
      var srcs = BACK.slice().sort(function (a, c) { return (s.taken[c] ? 11 : s.p[c]) - (s.taken[a] ? 11 : s.p[a]); });
      var snd = SOUND[srcs[0]];
      if (s.taken.dining || s.oak === 'bolted') {
        g.say('p', 'You put your palm flat on the oak door and stand there. Through the wood: ' + snd + ' You stay until your hand stops shaking. It takes a while.');
      } else {
        s.oak = 'open'; s.flags.oakOpen = true; delete s.noticed.oakOpen; delete s.stale.oakOpen;
        g.say('p', 'You open the oak door and leave it open, and you stand in the corridor with nothing between you and the back of the house. You hear ' + snd + ' You do not close the door. Your legs would like you to.');
      }
      g.face('corridor');
      if (s.sound && !s.sound.done) s.sound.done = true;
      if (g.canTalk()) { g.say('b', 'Bruno watches you listen. He does not tell you to stop.'); g.fx({ denial: -1 }); }
      else s.flags.listened = true;
    } },
  /* dining */
  { id: 'layFour', room: 'dining', kind: 'do', label: function (g) { return g.canTalk() && g.s.turn === 1 && g.s.b.mode === 'sched' ? 'Help Bruno lay four places' : 'Lay the table for four'; },
    cond: function (g) { return !g.s.today.layFour && !g.s.flags.cleared; },
    run: function (g) {
      var s = g.s; s.today.layFour = true; s.flags.laidFour = true; g.avoid('dining');
      g.say('p', 'You lay the table for four. Forks left, knives right, the napkins in their rings with the initials. You set a place for your father and a place for your mother, and you do it well.');
      if (g.canTalk()) { g.say('b', 'Bruno nods at the table as at a column that adds up.'); g.fx({ denial: 1, resent: -1 }); }
    } },
  { id: 'clearTwo', room: 'dining', kind: 'do', label: "Clear away your parents' places",
    cond: function (g) { return !g.s.flags.cleared; },
    run: function (g) {
      var s = g.s; s.flags.cleared = true; g.face('dining');
      g.say('p', 'You lift Father\'s plate and Mother\'s plate, their knives and forks, the napkin rings with the initials. You carry them to the sideboard and shut them in. The table is very long with two places on it. It looks like the truth.');
      if (g.canTalk()) {
        s.noticed.cleared = true;
        g.say('b', 'Bruno stands with the cloth in his hand. "I laid four," he says. "I have always laid four." He does not put them back. He looks as if he might, and he does not.');
        g.fx({ resent: 2, grief: 1, denial: -1 });
      }
    } },
  /* library */
  { id: 'dust', room: 'library', kind: 'do', label: 'Dust the spines and leave the books shut',
    cond: function (g) { return !g.s.today.dust; },
    run: function (g) {
      var s = g.s; s.today.dust = true; s.flags.dusted = true; g.avoid('library');
      if (s.items.atlas === 'library' && !s.taken.alma) { s.items.atlas = 'alma'; s.drift.atlas = 'atlas'; }
      g.say('p', 'You run the cloth along the spines without pulling one out. Green cloth, gilt years. You are careful to learn nothing.');
    } },
  { id: 'readLedger', room: null, kind: 'do', label: 'Read the ledger from seventeen years ago',
    cond: function (g) { var s = g.s; return !s.flags.readLedger && (s.items.ledger === 'hands' || s.items.ledger === s.loc); },
    run: function (g) {
      var s = g.s; s.flags.readLedger = true; s.flags.foundNote = true; g.press('library', -2);
      g.say('p', 'You open the volume from seventeen springs ago and find the fourteenth of April. Bruno\'s hand, the young version of it, upright and pleased with itself.');
      g.say('ledger', 'Telephone, 11.20. Textile Institute, re: A. Informed them she has decided to remain.');
      g.say('p', 'You read it until the words stop being words. You never decided. Nobody asked you. They had not forgotten you at all.');
      if (g.canTalk()) {
        s.noticed.ledgerMoved = true;
        g.say('b', '"That is the household record," Bruno says. His voice has no floor under it. He does not ask which page.');
        g.fx({ resent: 2 });
      } else s.flags.ledgerMoved = true;
    } },
  { id: 'phone', room: 'library', kind: 'do', label: 'Lift the telephone receiver',
    cond: function (g) { return !g.s.today.phone; },
    run: function (g) {
      g.s.today.phone = true; g.s.flags.liftedPhone = true; g.avoid('library');
      g.say('p', 'You lift the receiver. The line hums, patient. You still know one number in the capital by heart. You hold the receiver until your arm aches, and then you set it down gently, so that the bell does not sound.');
    } },
  /* mother's room */
  { id: 'sheets', room: 'mother', kind: 'do', label: 'Change the sheets',
    cond: function (g) { return !g.s.today.sheets; },
    run: function (g) {
      var s = g.s; s.today.sheets = true; s.flags.changedSheets = true; g.avoid('mother');
      if (s.items.hairbrush === 'mother' && !s.taken.alma) { s.items.hairbrush = 'alma'; s.drift.hairbrush = 'hairbrush'; }
      g.say('p', 'You strip the bed and make it again with clean sheets, corners square, the top sheet turned down a hand\'s width. Nobody has slept in it for nine years. You tuck it in as if someone were about to.');
    } },
  { id: 'sit', room: 'mother', kind: 'do', label: 'Sit on the bed and say what you felt when it ended',
    cond: function (g) { return !g.s.flags.saidRelief; },
    run: function (g) {
      var s = g.s; s.flags.saidRelief = true; g.face('mother');
      g.say('p', 'You sit on the bed. You have never sat on it, only beside it.');
      g.say('p', '"I was glad," you say, to the room. "When it stopped. Before I was anything else, I was glad. I was so tired, Mother, and I was glad."');
      g.say('p', 'Nothing answers. The room does not forgive you, and it turns out you can live in a room that does not. The hollow in the pillow is only a hollow.');
      if (g.canTalk()) { g.say('b', 'Bruno is in the doorway. He has heard all of it. He stays on the threshold, and for once he does not leave.'); g.fx({ grief: 2 }); }
    } },
  /* Alma's bedroom */
  { id: 'tidy', room: 'alma', kind: 'do', label: 'Straighten the wardrobe and leave the old basket shut',
    cond: function (g) { return !g.s.today.tidy && g.s.letter === 'basket' && g.s.items.basket === 'alma'; },
    run: function (g) {
      g.s.today.tidy = true; g.avoid('alma');
      g.say('p', 'You straighten the wardrobe. You fold what is already folded. You move the old basket a little to the left, and you avoid looking inside it with great thoroughness.');
    } },
  { id: 'takeLetter', room: null, kind: 'do', label: "Take Clara's letter out of the basket lining",
    cond: function (g) { var s = g.s; return s.letter === 'basket' && (s.items.basket === 'hands' || s.items.basket === s.loc); },
    run: function (g) {
      var s = g.s; s.letter = 'pocket'; s.flags.tookLetter = true; delete s.noticed.pocket; delete s.stale.pocket;
      g.say('p', 'You work two fingers under the quilted lining of the old basket, and the envelope is there, where you put it fourteen years ago. Clara\'s handwriting, quick and upright. You know what it says. She will wait at the Hotel Continental until the last day of the month, and she asks him, once and without pleading, to come.');
      g.say('p', 'You put it in your pocket. It weighs nothing. You can feel exactly where it is.');
    } },
  { id: 'putBack', room: null, kind: 'do', label: 'Put the letter back under the lining',
    cond: function (g) { var s = g.s; return s.letter === 'pocket' && (s.items.basket === 'hands' || s.items.basket === s.loc); },
    run: function (g) {
      g.s.letter = 'basket'; g.avoid(g.s.taken.alma ? g.s.loc : 'alma');
      g.say('p', 'You slide the envelope back under the lining and smooth the quilting flat. There. As if it had never been out.');
    } },
  /* Bruno's bedroom */
  { id: 'drawer', room: 'bruno', kind: 'do', label: 'Open the plan drawer and look',
    cond: function (g) { return !g.s.flags.sawPlans; },
    run: function (g) {
      var s = g.s; s.flags.sawPlans = true; g.face('bruno');
      g.say('p', 'You slide open the top drawer of the plan cabinet. Hundreds of sheets, dated in the corner. The house, the house, the house. You go back through the years and it grows, and you come forward and it shrinks. On last month\'s sheet he has already left out Mother\'s room and the library. He scraped them off before anything took them.');
      if (g.here()) {
        s.noticed.trespassed = true; s.flags.trespassed = true;
        g.say('b', 'Bruno watches you from the bed. "Those are working drawings," he says. "They were never meant to be read."'); g.fx({ resent: 2 });
      } else s.flags.trespassed = true;
    } },
  { id: 'nightlight', room: 'bruno', kind: 'do', label: 'Switch off his night light to save the bulb',
    cond: function (g) { return !g.s.flags.nightlightOff; },
    run: function (g) {
      g.s.flags.nightlightOff = true; g.avoid('bruno');
      g.say('p', 'You switch off his night light. It is broad day and bulbs cost money. It is a sensible thing to do, and you tell yourself that is why you are doing it.');
    } },
  /* anywhere */
  { id: 'help', room: null, kind: 'do', label: 'Clean alongside Bruno',
    cond: function (g) { return cleaningHere(g) && !g.s.today['help' + g.s.turn]; },
    run: function (g) {
      var s = g.s; s.today['help' + s.turn] = true;
      g.say('p', g.pick('help', [
        'You take the other cloth. You work down one side of the room and Bruno works down the other, and you meet in the middle, as you have met in the middle of rooms for twenty years.',
        'You clean alongside him. He does the high places and you do the low. Neither of you has ever discussed the division.',
        'You polish what he has dusted. He straightens what you have polished. It is as near as the two of you come to dancing.'
      ]) || 'You clean alongside him until the room is done.');
      g.fx({ resent: -1, need: -1, denial: 1 });
    } },
  { id: 'closeOn', room: null, kind: 'do', label: 'Close the door on the sound and walk away',
    cond: function (g) {
      var s = g.s, sd = s.sound;
      return sd && !sd.done && sd.day === s.day && !s.taken[sd.room] && (sd.room === s.loc || ROOMS[s.loc].adj.indexOf(sd.room) >= 0);
    },
    run: function (g) {
      var s = g.s; s.sound.done = true; s.flags.closedOnSound = true; g.avoid(s.sound.room);
      g.say('p', 'You pull the door to until the latch catches, and you walk away at an ordinary pace. An ordinary pace takes some doing.');
      if (g.canTalk()) { g.say('b', 'Bruno approves, with his shoulders.'); g.fx({ denial: 1 }); }
    } },
  { id: 'listen', room: null, kind: 'do', label: 'Stand still and listen',
    cond: function (g) {
      var s = g.s, sd = s.sound; if (s.today.listen[s.loc] || s.loc === 'corridor') return false;
      var live = sd && !sd.done && sd.day === s.day && !s.taken[sd.room] && (sd.room === s.loc || ROOMS[s.loc].adj.indexOf(sd.room) >= 0);
      return live || g.nextToTaken(s.loc);
    },
    run: function (g) {
      var s = g.s, sd = s.sound; s.today.listen[s.loc] = true;
      var live = sd && !sd.done && sd.day === s.day && !s.taken[sd.room] && (sd.room === s.loc || ROOMS[s.loc].adj.indexOf(sd.room) >= 0);
      var src = live ? sd.room : ROOMS[s.loc].adj.filter(function (a) { return s.taken[a]; })[0];
      g.say('p', 'You stand still and listen. ' + (src === s.loc ? 'Here in the room: ' : 'From ' + ROOMS[src].the + ': ') + SOUND[src] + ' You stay until it finishes, or until you can tell that it will not.');
      g.press(s.loc, -1);
      if (live) { g.press(sd.room, -1); sd.done = true; }
      if (g.canTalk()) { g.say('b', 'Bruno watches you listen. He does not tell you to stop.'); g.fx({ denial: -1 }); }
      else s.flags.listened = true;
    } },
  { id: 'code', room: null, kind: 'do', label: 'Tap the old code under the table: once, for I am still here',
    cond: function (g) { var s = g.s; return g.canTalk() && s.flags.knowsCode && (s.loc === 'kitchen' || s.loc === 'dining') && !s.today.code; },
    run: function (g) {
      var s = g.s; s.today.code = true;
      if (s.b.resent >= 7) { g.say('p', 'You find his foot under the table and tap once. Bruno moves his foot away, gently, the way one moves a foot out of a draught.'); return; }
      if ((s.count.code || 0) === 0) g.say('p', 'You find his foot under the table and tap once. One: I am still here. Bruno goes perfectly still. Then, after a long moment, his foot finds yours. Once.');
      else g.say('p', 'You tap once. He taps back at once this time, without looking up from his plate.');
      g.fx({ need: -2, grief: 1, resent: -1 });
    } },
  { id: 'vigil', room: null, kind: 'do', label: 'Make up a bed here and sleep in this room tonight',
    cond: function (g) { var s = g.s; return s.turn >= 7 && VIGIL[s.loc] && !s.taken[s.loc]; },
    run: function (g) {
      var s = g.s; s.vigil = s.loc; s.held[s.loc] = true;
      g.say('p', 'You fetch a blanket and a pillow and bring them to ' + (s.loc === 'bruno' ? 'Bruno\'s bedroom' : ROOMS[s.loc].the) + '. Whatever comes for this room tonight will have to come past you.');
      s.turn = 8;
    } },
  { id: 'wait', room: null, kind: 'do', label: 'Let the hour pass',
    cond: function () { return true; },
    run: function (g) {
      var s = g.s, k = 'wait:' + s.loc;
      if (!s.used[k]) { s.used[k] = true; g.say('p', WAIT[s.loc]); return; }
      g.say('p', g.pick('wait', ['You let the hour go by. It goes.', 'You stand a while with your hands empty. The hour passes anyway.', 'The hour passes. You are fairly sure you were in it.']) || 'The hour passes.');
    } },

  /* ---- say to Bruno ---- */
  { id: 'ordinary', room: null, kind: 'say', label: 'Say something ordinary',
    cond: function (g) { return g.canTalk(); },
    run: function (g) {
      var s = g.s; s.smallTalk++; if (s.smallTalk >= 3) s.flags.smallTalk3 = true;
      g.say('p', g.pick('ordinary', ORDINARY) || 'You talk about nothing. It takes a long time.');
      g.avoid(s.loc, s.loc === 'kitchen' ? 2 : 1);
    } },
  { id: 'sound', room: null, kind: 'say', label: 'Ask whether he heard it',
    cond: function (g) { return g.canTalk() && g.s.flags.heard && (g.s.today.askSound || 0) < 2; },
    run: function (g) {
      var s = g.s, b = s.b; s.today.askSound = (s.today.askSound || 0) + 1;
      g.say('p', s.flags.askedSound ? '"You heard it again," you say. "Tell me you heard it."' : '"Did you hear that?" you ask.');
      var band = b.denial >= 7 ? 'hi' : (b.denial >= 4 ? 'mid' : 'lo');
      var L = {
        hi: ['"Pipes," Bruno says. "An old house talks. Father had them lagged, and it did no good." He straightens the cloth on the table.', '"I heard the house settling," Bruno says. "I have heard it settle all my life. So have you."'],
        mid: ['Bruno takes a while. "I heard something," he says. "I have chosen a view about it. I would rather keep the view."', '"If I say yes," Bruno says, "then we have both heard it, and then it is a thing in the house. Let me say that I am unsure."'],
        lo: ['"Yes," Bruno says. "It is the back bedroom sound. The sound of someone being kept comfortable." He looks at his hands.', '"I hear it most when I am pretending hardest," Bruno says. "I had hoped that was a coincidence."']
      };
      g.say('b', g.pick('sound' + band, L[band]) || 'Bruno shakes his head. He has said what he will say about it.');
      if (!s.flags.askedSound) { s.flags.askedSound = true; g.fx({ denial: -1 }); }
      else if (band === 'hi') g.fx({ resent: 1, denial: -1 });
      else g.fx({ denial: -1 });
    } },
  { id: 'mother', room: null, kind: 'say', label: 'Talk about Mother',
    cond: function (g) { return g.canTalk() && (g.s.flags.motherTalk || 0) < 2; },
    run: function (g) {
      var s = g.s; s.flags.motherTalk = (s.flags.motherTalk || 0) + 1;
      g.say('p', [
        'You say Mother\'s name aloud, Dolores, the whole of it. Bruno says she hated it. "She said it sounded like an invoice." You both laugh, and something in the house eases by a hair.',
        'You say she used to sing when she thought the kitchen was empty. "She was flat," Bruno says. "I never told her. I am glad I never told her."'
      ][s.flags.motherTalk - 1]);
      g.fx({ grief: 1 }); g.press('mother', -1);
    } },
  { id: 'whyNever', room: null, kind: 'say', label: 'Ask why he never came into her room',
    cond: function (g) { return g.canTalk() && !g.s.flags.askedWhy && (g.s.flags.saidRelief || g.s.day >= 2); },
    run: function (g) {
      var s = g.s; g.say('p', '"Why did you never come into her room?" you ask. It comes out quieter than you meant.'); if (!hardOk(g)) return;
      s.flags.askedWhy = true;
      g.say('b', '"Because I could not," Bruno says. He says it at once, as though it had been waiting behind his teeth for nine years. "I carried the tray to the door. I heard her breathing. I put the tray down, and I went and entered the cost of the medicine. You did everything. I recorded it."');
      if (!s.taken.mother) { g.press('mother', -2); s.held.mother = true; s.faced.mother = true; }
      g.fx({ resent: 2, grief: 2, denial: -2 });
    } },
  { id: 'tellAsked', room: null, kind: 'say', label: 'Tell him Mother asked for him',
    cond: function (g) { return g.canTalk() && g.s.flags.knowsAsked && !g.s.flags.toldAsked; },
    run: function (g) {
      var s = g.s; if (!hardOk(g)) return;
      s.flags.toldAsked = true;
      g.say('p', '"She asked for you," you say. "Every evening, that last winter. I told her you were coming."');
      g.say('b', 'Bruno sits down slowly, the way old men sit, though he is forty-four. "Was I?" he says. "Coming?" "No," you say. He nods, as if a figure has been checked and found correct.');
      if (!s.taken.mother) { g.press('mother', -2); s.held.mother = true; }
      g.fx({ grief: 2, denial: -1, resent: 1 });
    } },
  { id: 'clara', room: null, kind: 'say', label: 'Ask about Clara',
    cond: function (g) { return g.canTalk() && !g.s.flags.askedClara && g.s.letter !== 'given'; },
    run: function (g) {
      var s = g.s; s.flags.askedClara = true; g.say('p', '"Do you ever think about Clara?" you ask.');
      g.say('b', '"Clara," Bruno says, as if checking the spelling. "She left in the autumn. She never wrote. I gave her every reason to leave and no reason to write." He goes back to what he was doing, and does it more carefully than before.');
      if (s.letter === 'pocket') g.say('p', 'The envelope in your pocket has a corner. You find it with your thumb.');
      g.fx({ grief: 1 });
    } },
  { id: 'giveLetter', room: null, kind: 'say', label: "Give him Clara's letter",
    cond: function (g) { return g.here() && g.s.stunned === 0 && g.s.letter === 'pocket'; },
    run: function (g) {
      var s = g.s; s.letter = 'given'; s.noticed.pocket = true;
      g.say('p', 'You put the envelope on the table between you. It has gone soft at the folds from fourteen years in a quilted lining. Bruno knows the handwriting before he knows anything else.');
      g.say('b', 'He reads it standing. He reads the date twice. "The last day of the month," he says. "Which month, Alma." He already knows which month.');
      g.say('p', '"I could not do the back bedroom alone," you say. It is the first true sentence you have given him in years. It is far too small, and it is all there is.');
      if (!s.taken.alma) g.face('alma');
      if (s.flags.callConfessed) {
        g.say('b', 'Bruno folds the letter along its old creases. "Then we are even," he says. "What a thing to be."');
        g.fx({ resent: 2, grief: 3, denial: -3 });
      } else {
        g.say('b', 'Bruno folds the letter along its old creases, puts it in his breast pocket, and walks out of the room. He goes quietly, so as not to slam anything.');
        g.fx({ resent: 4, grief: 3, denial: -3 }); s.stunned = 3;
      }
    } },
  { id: 'call', room: null, kind: 'say',
    label: function (g) { return g.s.flags.foundNote ? "Ask about the Institute's telephone call" : 'Ask why he would not want to answer the telephone'; },
    cond: function (g) { var s = g.s; return g.canTalk() && (s.flags.foundNote || s.flags.dreamt_call) && !s.flags.callConfessed && !s.today.askCall; },
    run: function (g) {
      var s = g.s, b = s.b; s.today.askCall = true;
      if (s.flags.foundNote) g.say('p', '"The Institute telephoned," you say. "Seventeen years ago. You answered."');
      else g.say('p', '"In my dream you told me not to let you answer the telephone," you say. "Why would you say that?"');
      if (b.resent < 7 && b.grief >= (s.flags.foundNote ? 5 : 6)) { g.confess(false); return; }
      s.flags.callDenied = true;
      if (!s.flags.foundNote) {
        g.say('b', '"What a thing to dream about," Bruno says. "I answer the telephone perfectly well." He goes very still, for a man who answers the telephone perfectly well.');
        g.fx({ denial: -1, grief: 1 }); return;
      }
      g.say('b', g.pick('deny', [
        '"I record everything," Bruno says. "Calls, weather, geese. An entry is only an entry." He does not ask how you came to read it.',
        '"It was a long time ago, Alma." That is all he will give you today.'
      ]) || 'Bruno says nothing at all.');
      g.press('library', 2); g.fx({ resent: 1 });
    } },
  { id: 'afraid', room: 'kitchen', kind: 'say', label: 'Ask Bruno what he is afraid of',
    cond: function (g) { return g.canTalk() && !g.s.flags.askedAfraid; },
    run: function (g) {
      var s = g.s; g.say('p', '"What are you afraid of, Bruno?" you ask.'); if (!hardOk(g)) return;
      s.flags.askedAfraid = true;
      if (s.b.denial >= 7) g.say('b', '"Damp," Bruno says. "Rising damp, and the price of coal." You wait. The kettle ticks. "And the evenings," he says, to the kettle. "I do not care for the evenings. There. You have it."');
      else g.say('b', '"The dark," Bruno says. "You know that. You have always known that. You let me pretend the night light is for the damp, and I have never thanked you."');
      g.face('kitchen'); g.fx({ denial: -2, grief: 1, need: 1 });
    } },
  { id: 'seePlan', room: 'front', kind: 'say', label: "Ask to see today's plan",
    cond: function (g) { return g.canTalk() && !g.s.today.seePlan; },
    run: function (g) {
      var s = g.s, n = taken(s); s.today.seePlan = true; g.say('p', '"May I see today\'s plan?" you ask.');
      if (n === 0) g.say('b', 'Bruno turns the board toward you. The house at one to fifty, every wall ruled. "It closes," he says. "I walk it in my head from the front door, and I come back to the front door." Nine rooms. He has lettered each one in capitals.');
      else if (n <= 2) g.say('b', 'Bruno turns the board toward you. Where a room was, he has scraped the paper clean with a blade. "I do not draw what I cannot verify," he says.');
      else g.say('b', 'Bruno turns the board toward you. The house is a few rooms and a great deal of scraped paper. "It still closes," he says. "A smaller traverse closes just the same."');
      if (!s.flags.sawToday) { s.flags.sawToday = true; g.fx({ grief: 1 }); }
    } },
  { id: 'crossed', room: null, kind: 'say', label: 'Ask about the rooms he scraped off his plans',
    cond: function (g) { var s = g.s; return g.canTalk() && (s.flags.sawPlans || s.flags.dreamt_plans) && !s.flags.askedCrossed; },
    run: function (g) {
      var s = g.s; g.say('p', s.flags.sawPlans ? '"Why did you scrape rooms off your plans before they were gone?" you ask.' : '"I dreamed you were scraping rooms off a plan with a blade," you say.'); if (!hardOk(g)) return;
      s.flags.askedCrossed = true; s.noticed.trespassed = true;
      g.say('b', '"You went in my drawer," Bruno says. Then, because he is honest about paper: "I stopped drawing her room three years ago. The library last winter. I thought if I gave them up first, on the sheet, it would be no loss when it came. It would be a correction." He looks at you. "It is still a loss."');
      g.fx({ denial: -2, grief: 1, resent: 1 });
    } },
  { id: 'askLeave', room: null, kind: 'say', label: 'Ask him to leave the house with you',
    cond: function (g) { return g.canTalk() && taken(g.s) >= 1 && !g.s.today.askLeave; },
    run: function (g) {
      var s = g.s, b = s.b; s.today.askLeave = true;
      g.say('p', '"Come away with me," you say. "Out of the house. Only out."');
      if (b.resent >= 7) g.say('b', '"Go, then," Bruno says. "You have been going for twenty years. Someone must stay and enter it."');
      else if (b.grief >= 4 && b.grief + b.need - b.resent >= 7) g.say('b', '"Yes," Bruno says, and it frightens him how fast he says it. "Without the plans. I would leave the plans."');
      else g.say('b', '"This is the house," Bruno says, as if you had asked him to leave his own name. "Ask me again when I am braver. I may be, by evening."');
      if (!s.flags.askedLeave) { s.flags.askedLeave = true; g.fx({ denial: -1, need: 1 }); }
    } }
];

Game.prototype.actions = function () {
  var g = this, s = this.s, out = [];
  if (s.ending) return out;
  if (s.phase === 'dream') return [
    { id: 'dream:follow', kind: 'dream', label: 'Follow it in' },
    { id: 'dream:wake', kind: 'dream', label: 'Wake up' }
  ];
  if (s.pending) out.push({ id: 'thought:keep', kind: 'thought', label: 'Let it stay (one hour)' }, { id: 'thought:push', kind: 'thought', label: 'Push it down' });
  var full = this.hands().length > 0;
  ACTIONS.forEach(function (a) {
    if ((a.room && a.room !== s.loc) || !a.cond(g)) return;
    var label = typeof a.label === 'function' ? a.label(g) : a.label;
    if (a.hands && full) out.push({ id: a.id, kind: a.kind, label: label + ' (your hands are full)', disabled: true });
    else out.push({ id: a.id, kind: a.kind, label: label });
  });
  var held = this.hands();
  ITEM_IDS.forEach(function (k) {
    if (s.items[k] === s.loc && held.length < HANDS) out.push({ id: 'take:' + k, kind: 'carry', label: 'Pick up ' + ITEMS[k].name });
  });
  held.forEach(function (k) {
    out.push({ id: 'drop:' + k, kind: 'carry', label: 'Set down ' + ITEMS[k].name });
    if (g.canTalk()) out.push({ id: 'give:' + k, kind: 'say', label: 'Give Bruno ' + ITEMS[k].name });
  });
  return out;
};

Game.prototype.moves = function () {
  var g = this, s = this.s;
  if (s.ending || s.phase !== 'day') return [];
  return ROOMS[s.loc].adj.map(function (r) {
    var why = g.passable(s.loc, r);
    return { id: r, name: ROOMS[r].name, ok: why === 'ok', why: why };
  });
};

Game.prototype.move = function (r) {
  var s = this.s;
  if (s.ending) return this.flush();
  if (s.phase !== 'day' || ROOMS[s.loc].adj.indexOf(r) < 0 || this.passable(s.loc, r) !== 'ok') return this.flush();
  if (s.pending) this.pushThought();
  s.loc = r; s.coat = false;
  this.describe();
  this.brunoReact(true);
  this.surface();
  return this.flush();
};

Game.prototype.act = function (id) {
  var g = this, s = this.s;
  if (s.ending) return this.flush();
  if (s.phase === 'dream') {
    if (id === 'dream:follow' || id === 'dream:wake') this.dawn(id === 'dream:follow');
    return this.flush();
  }
  if (id === 'thought:push') { if (s.pending) this.pushThought(); return this.flush(); }
  if (id === 'thought:keep') { if (s.pending) { this.keepThought(); this.endTurn(); } return this.flush(); }
  var m = /^(take|drop|give):(\w+)$/.exec(id);
  if (m) {
    var k = m[2], verb = m[1];
    if (!ITEMS[k]) return this.flush();
    if (verb === 'take' && s.items[k] === s.loc && this.hands().length < HANDS) {
      s.items[k] = 'hands'; this.say('sys', 'You pick up ' + ITEMS[k].name + '.');
      if (this.canTalk()) this.brunoReact(true);
    } else if (verb === 'drop' && s.items[k] === 'hands') {
      s.items[k] = s.loc; this.say('sys', 'You set down ' + ITEMS[k].name + '.');
    } else if (verb === 'give' && s.items[k] === 'hands' && this.canTalk()) {
      if (s.pending) this.pushThought();
      s.noticed['hold:' + k] = true;
      var where = GIFTS[k](this);
      s.items[k] = where;
      if (where !== 'hands' && s.given.indexOf(k) < 0) s.given.push(k);
      s.count['give'] = (s.count.give || 0) + 1;
      if (!s.ending) this.endTurn();
    }
    return this.flush();
  }
  var a = ACTIONS.filter(function (x) { return x.id === id; })[0];
  if (!a || (a.room && a.room !== s.loc) || !a.cond(g)) return this.flush();
  if (a.hands && this.hands().length) return this.flush();
  if (s.pending && !a.free) this.pushThought();
  a.run(g);
  s.count[id] = (s.count[id] || 0) + 1;
  if (s.count.lock >= 2) s.flags.lock2 = true;
  if (s.smallTalk >= 4) s.flags.ordinary4 = true;
  if (s.knitTotal >= 5) s.flags.knit5 = true;
  if (!a.free && !s.ending) this.endTurn();
  return this.flush();
};

Game.prototype.view = function () {
  var g = this, s = this.s;
  return {
    day: s.day, turn: s.turn, time: TIMES[s.turn - 1], dayTitle: DAY_TITLES[s.day], loc: s.loc, ending: s.ending,
    oak: s.taken.dining ? 'bolted' : s.oak,
    rooms: IDS.map(function (r) {
      return { id: r, name: ROOMS[r].name, stage: g.stage(r), taken: !!s.taken[r], here: s.loc === r, bruno: s.b.loc === r, p: s.p[r], held: !!s.held[r] };
    }),
    bruno: { denial: s.b.denial, need: s.b.need, resent: s.b.resent, grief: s.b.grief, loc: s.b.loc, mode: s.b.mode },
    flags: Object.keys(s.flags).filter(function (k) { return s.flags[k]; }),
    letter: s.letter, knit: s.knit, phase: s.phase, latch: s.latch,
    hands: this.hands().map(function (k) { return ITEMS[k].name; }),
    items: ITEM_IDS.map(function (k) { return { id: k, name: ITEMS[k].name, loc: s.items[k] }; }),
    thoughts: { kept: s.kept, pushed: s.suppressed }
  };
};

Game.ROOMS = ROOMS; Game.IDS = IDS; Game.ACTIONS = ACTIONS;
Game.counts = function () {
  var n = 0;
  n += ORDINARY.length + BARKS.length + NOTICES.length + ECHO.length;
  for (var k in DESC) n += DESC[k].length;
  n += Object.keys(SOUND).length + Object.keys(DREAM).length + Object.keys(LOSS).length;
  n += Object.keys(MANIFEST).length + Object.keys(EASE).length + Object.keys(WAIT).length + Object.keys(VIGIL).length;
  n += THOUGHTS.length * 2 + PUSH.length + Object.keys(FACED).length + Object.keys(DREAM_DEEP).length + Object.keys(DREAM_BRUNO).length + Object.keys(HOLD).length + Object.keys(GIFTS).length + Object.keys(DRIFT).length;
  return { actions: ACTIONS.length, thoughts: THOUGHTS.length, items: ITEM_IDS.length, barks: BARKS.length, notices: NOTICES.length, echoes: ECHO.length, lines: n };
};

root.HouseGame = Game;
if (typeof module !== 'undefined' && module.exports) module.exports = Game;
})(typeof window !== 'undefined' ? window : globalThis);

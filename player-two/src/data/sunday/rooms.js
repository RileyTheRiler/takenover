/* Player Two: Sunday's rooms. The attic off her old room, the acts that only open on Sunday, the answers,
   the closer looks, and the third lock's notes. Content only. Same shapes as ../saturday/rooms.js. */
'use strict';

var ROOMS = {
  attic: {
    name: 'The attic', the: 'the attic', short: 'attic', day: 'sunday',
    start: 4, adj: ['storage'], adjLabel: { storage: 'Climb down the ladder' },
    note: '',
    desc: 'The ladder creaks under you, and your head comes up into warm, still air. The attic runs the length of the house under a roof you could touch. Boxes stand on boards laid across the joists, marked in your mother\'s capitals: BABY CLOTHES, XMAS, SCHOOL, KIDS, MINE. A toy box sits under the one small window. Two coats hang together on a single nail in the beam. You look for the note, out of habit. There isn\'t one. Nobody ever wrote a rule for up here.',
    loud: [
      'The insulation ticks in the heat, like something small walking.',
      'Down the ladder, the hatch frame creaks, as if someone below put a hand on it.'
    ],
    easy: { label: 'Carry the boxes down without opening them', press: 1, distance: 1,
      text: 'You carry the boxes down the ladder one at a time, held out in front of you so you can\'t read the labels on the sides. Fourteen trips. You stack them in your old room and don\'t open a single one.' },
    hard: { label: 'Open the box marked KIDS', fragment: 'storm', card: 'Photographs · two children, and no girl',
      text: 'The box marked KIDS is full of photographs in paper sleeves: birthdays, a beach, the front step in matching coats, a first day of school. Every one shows two children, your brother, taller each year, and you beside him in whatever he grew out of. You go through them twice. There is no girl in any of them. The years after the storm are rubbed thin, as if someone held them too often, or never at all.' },
    look: { label: 'Look closer at the photographs', after: 'held', card: 'Q · When did I learn that face?',
      text: 'In every photograph after the first few, you make the same face: chin down, smile on, eyes somewhere past the camera. It holds still through a birthday, a beach, a school hallway, a picture of you holding a cat. Only the cat changes.' },
    objects: ['questionnaire', 'mask', 'diary', 'coats']
  }
};

var OBJECTS = {
  questionnaire: { room: 'attic', name: 'the questionnaire', label: 'Pick up the printed questionnaire', quiz: true,
    desc: 'In the box marked SCHOOL, under report cards, a page printed off the family computer in faded ink: the questions from the start of Lantern Hollow. Someone answered them in pencil. You did. A second column runs down the right side of the page, empty, as if the printer always meant to ask twice.',
    sort: {
      keep: 'You fold the questionnaire in half along the line between the two columns and lay it in a box.',
      toss: 'The questionnaire goes in the black bag. It lands face up.' } },
  mask: { room: 'attic', name: 'the paper-plate mask', label: 'Pick up the paper-plate mask',
    desc: 'In the toy box, under a jump rope: a paper plate on a loop of elastic, from a school play. Two eyeholes cut a little uneven, and a smile drawn on in red marker, wide, gone over and over until the plate went soft there.',
    thought: 'mask',
    look: { label: 'Look closer at the mask', card: 'Q · Did I ever take it off?',
      text: 'The elastic has stretched to nothing on one side, from wearing. On the back of the plate, in your own early pencil, one word: ME.' },
    sort: {
      keep: 'You lay the mask face down in a box, the elastic folded under it.',
      donate: 'The mask goes in the donation tray, smile up. Some kid can be a sun in a school play.',
      toss: 'The mask goes in the black bag. The smile looks up at you until the bag folds over it.' } },
  diary: { room: 'attic', name: 'your mother\'s diary', label: 'Open the box marked MINE',
    desc: 'The box marked MINE holds one thing: a diary with a little brass lock that was never locked. Her handwriting inside is round and slanted and young, nothing you would know for hers. On page after page, the same few words in the margins: the name of a beach in Florida, a street, a house with a porch. She wrote them down again and again. The last entry is from the year before your brother was born.',
    thought: 'diary',
    look: { label: 'Look closer at the margins', card: 'Q · What did I ever write down that I wanted?',
      text: 'Beside the name of the beach, every time, she drew the same small square house with one window lit. Forty, fifty times. Some of the houses have a girl on the porch, drawn very small.' },
    sort: {
      keep: 'You close the diary and lay it in a box. The little lock clicks shut for the first time.',
      toss: 'The diary goes in the black bag. Then you take it out, and put it back in the box marked MINE.' } },
  coats: { room: 'attic', name: 'the two coats', label: 'Take down the two coats',
    desc: 'Two navy coats on one nail, one inside the other: the same coat in two sizes, with wooden toggles, bought a year apart for two children. The small one hangs inside the big one, the way you carry something to keep it from the rain.',
    thought: 'coats',
    look: { label: 'Look closer at the collars', card: 'Q · Who chose my coat?',
      text: 'Both coats have a name tag sewn into the collar. On the small one, somebody unpicked the name stitch by stitch and left the tag on, blank.' },
    sort: {
      keep: 'You fold the small coat and lay it in a box. The big one stays on the nail.',
      donate: 'Both coats go in the donation tray, still one inside the other.',
      toss: 'The coats go in the black bag together. The toggles knock like teeth.' } }
};

var THOUGHTS = {
  mask: { text: 'I was good at it. Everyone said I was a natural.',
    stay: 'You let it stay. A gym full of folding chairs, everyone clapping, and you inside the plate the whole time, unsure which part of the clapping was yours.' },
  diary: { text: 'She wrote it down instead of going. I never even wrote it down.',
    stay: 'You let it stay. Her round young letters, and the house with one window lit, drawn so many times the pen knew it by heart.' },
  coats: { text: 'I wore his for a year, until mine came.',
    stay: 'You let it stay. The cuffs rolled twice, and the pocket that already had his sweet wrappers in it.' }
};

/* Answer it: what she says to a cruel thought, the way the detective calms a frightened animal. */
var ANSWERS = {
  mask: 'You sit down on the boards with the mask in your lap and talk to the thought the way you talked to the fox in the hedge. "You were small," you tell it. "You made something to keep you safe, and it worked. You can set it down now." It settles, slowly, the way an animal settles once it knows nobody is going to grab.',
  diary: '"You wrote a whole notebook in Lantern Hollow," you tell it, quietly, the way the detective waited at the keeper\'s door. "You wrote it down where it was safe. You can write it somewhere else now." It stops pacing.',
  floss: '"You were a kid," you tell it, and you sit down on the stair beside it. "You tied one end and couldn\'t do the other. You wanted somebody to notice the stairs." The thought lies down, the way a dog does when you stop standing over it.',
  folder: '"You were a kid in a house where nothing could be found," you tell it, slowly, as if it might bolt. "Losing a name tag there was the most ordinary thing in the world." It stops circling.',
  pins: '"I\'m asking," you tell it. "Who sewed it?" Then you answer out loud, to the empty room: "I did." It settles like a cat finding the warm spot.',
  menus: '"You can sit down now," you tell it. You pull out a chair, and you sit in it, and the thought sits down too.',
  guide: '"You still circled them," you tell it. "In a house like that, small was brave." It lets you put the pencil down.',
  disc: '"You built them a house with no way out because outside was frightening," you tell it, gently. "It doesn\'t have to frighten you forever." It goes quiet, and stays quiet.',
  books: '"You don\'t have to remember when," you tell it, patiently, the way you would wait at a hedge. "You read them. They\'re in you somewhere, and that counts." It lets you close the cover.'
};

/* Look closer on objects from earlier days, when she picks them up on Sunday. */
var LOOKS = {
  pony: { label: 'Look closer at the name on the back', card: 'Q · Whose game was it really?',
    text: 'The name on the back, in silver gel pen, is rubbed away except for the first letter. It\'s {initial}.' },
  picks: { label: 'Look closer at the tin', card: 'Q · Who was I playing for?',
    text: 'Under the picks, taped to the bottom of the tin, a ticket stub from a show you don\'t remember going to, and two seats, side by side.' }
};

/* Acts that only open on Sunday, one per room. */
var ACTS = {
  brother: { label: 'Answer his note', card: 'His note · answered in your hand', fragments: ['girls', 'blame'],
    unread: 'Behind the shelf bracket, folded small enough to hide in a fist, his note in a twelve-year-old\'s capitals: HOW TO BE A MAN, and four rules, the fourth torn off at LOOK AFTER.',
    text: 'You unfold his note on your knee. Under his four rules, in your own smaller hand, you write four answers.',
    note: ['1. CRY WHERE YOU NEED TO.', '2. REST ON SUNDAY.', '3. LET HER SAY WHAT SHE SAYS.', '4. LOOK AFTER YOURSELF.'],
    after: 'You fold it back along his creases and tuck it behind the bracket where he hid it. Somebody else can find it in twenty years.' },
  sister: { label: 'Sit at the vanity', late: 6, lateNote: 'after 15:00', fragment: 'lipstick',
    text: 'Wren\'s things are mostly in boxes now. The vanity is the last thing in the room still set up: the mirror with its photographs turned to the wall, a stool with a cushion gone flat. You sit. The drawer sticks, then gives. Rolled to the back is a lipstick in a gold case worn silver at the edges. You know the click the cap will make before you take it off.' }
};

var VANITY = {
  back: { label: 'Put it back where it was',
    text: 'You put the cap on until it clicks, and roll the lipstick to the back of the drawer, exactly where it was. You still know how. Behind you, on the floor among the boxes, Wren watches you do it in the mirror and says nothing at all.',
    fx: { closeness: 1 } },
  try: { label: 'Try it',
    text: 'You take the cap off. The color is darker than you thought, a plum gone brown with time, and it smells of wax and something sweet. In the mirror there is only a blur behind the turned-over photographs, and it doesn\'t matter. Behind you, on the floor among the boxes, Wren looks up and grins. "Finally," she says. "That was always yours."',
    fx: { closeness: 1, distance: -1, hope: 1 } }
};

var FRAGMENTS = {
  storm: { card: 'The storm night · counted in the dark',
    text: 'The house shakes. The power is gone, and all of you sit in the hall away from the windows while the wind tries every door. In the dark a hand taps each shoulder to keep everyone counted: one, two, and then a third time, on a shoulder you can\'t see.' },
  lipstick: { card: 'The lipstick · everything put back',
    text: 'Afternoons when the house was empty. Trying things on, one at a time, in this mirror, and putting every one of them back exactly where it was, cap clicked, drawer shut, before the back door opened.' },
  girls: { card: 'The girls · a name they made up',
    text: 'A circle of girls by the lockers, and you at the edge of it, wanting in. They made up a name for you and sang it, and you laughed along, so it would sound like a joke you were in on. At home you told nobody.' },
  blame: { card: 'The blame · you didn\'t do it',
    text: 'Something went missing from her room, and somebody had to have taken it. She stood in the doorway and waited for one of you to say it. You knew it wasn\'t you, and you said so, again and again, until saying it was the thing you were in trouble for.' }
};

/* Sunday's own note, the second lock, can be answered once she has answered two thoughts. */
var NOTE2_ANSWERS = {
  laundry: '"Some doors can stay open," you tell it. "The dogs are gone. Nobody is getting out who doesn\'t want to."',
  front: '"Somebody stayed," you tell it. "She\'s making coffee right now. And I came back. That counts too."',
  kitchen: '"It\'s my kitchen this weekend," you tell it. "I can make a little noise in it."',
  den: '"I was a kid who laughed at the TV," you tell it. "That was exactly enough."',
  dining: '"I touched some things," you tell it. "Nothing broke that wasn\'t broken already."',
  computer: '"I want to hear it," you tell it. "I count."',
  brother: '"He wrote his rules when he was twelve," you tell it. "I\'m thirty-four. I can cry where I like."',
  sister: '"She\'s been alone long enough," you tell it. "So have I."',
  mother: '"I kept it shut for twenty years," you tell it. "I\'d like to try it the other way."'
};

/* The third lock, Monday before dawn. Her hand again, continuing her mother's rules. */
var THIRD_NOTES = {
  laundry: 'NOBODY IS COMING HOME.',
  front: 'STAY WHERE THEY CAN\'T SEE YOU.',
  kitchen: 'LEAVE NO TRACE.',
  den: 'LAUGH WHEN THEY LAUGH.',
  dining: 'DON\'T OPEN WHAT YOU CAN\'T CLOSE.',
  computer: 'TURN IT DOWN.',
  brother: 'BE WHAT THEY NEED.',
  sister: 'SHE ISN\'T YOURS.',
  mother: 'SMILE FOR THE PICTURE.'
};
var LOCKED3 = {
  laundry: 'The laundry room has locked. Under the door comes the smell of detergent, faint, then fainter.',
  front: 'The front room has locked, and the planks and the stairs with it. You find the narrow back staircase without having to look for it now.',
  kitchen: 'The kitchen has locked. The kettle is on the far side of the door, and nobody is boiling it.',
  den: 'The den has locked. Behind the door a studio audience laughs at the same joke, and again, and again.',
  dining: 'The dining room has locked. Something heavy has settled against the inside of the door, the way a box settles.',
  computer: 'The computer room has locked. Through the door, the old fan spins up and down, like someone trying to breathe quietly.',
  brother: 'Your brother\'s room has locked. A weight rolls across the floor behind the door and comes to rest against it.',
  sister: 'The sister\'s room has locked. Under the door lies a strip of light from the vanity lamp, which nobody switched on.',
  mother: 'Your mother\'s room has locked. Behind the door the VCR is rewinding, a long, thin whine.'
};

/* Sunday's new way through the house: the ladder. The back staircase, the yard, and the pantry door live in src/saturday.js. */
var ADJ_SUN = { storage: ['attic'] };

module.exports = { ROOMS: ROOMS, OBJECTS: OBJECTS, THOUGHTS: THOUGHTS, ANSWERS: ANSWERS, LOOKS: LOOKS, ACTS: ACTS, VANITY: VANITY,
  FRAGMENTS: FRAGMENTS, NOTE2_ANSWERS: NOTE2_ANSWERS, THIRD_NOTES: THIRD_NOTES, LOCKED3: LOCKED3, ADJ_SUN: ADJ_SUN };

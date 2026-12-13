/* Player Two: Monday's scenes, from the garage at 04:40 to the van at nine and the four endings. Content only.
   Nobody misgenders her on Monday. The van crew uses no name. The night of the split never comes back whole. */
'use strict';

module.exports = {
  DAY: { hours: 3, start: 5 * 60 },

  sunEnd: { label: 'CONTINUE' },

  garage: {
    stamp: 'MONDAY · 04:40', heading: 'KEEP OUT',
    lines: [
      ['p', 'You go down in your socks. The house is dark except for the laundry room, where the light over the boiler has been left on. The door to the garage stands open an inch. On the concrete just inside it, face down, lies the note that hung on that door all weekend.'],
      ['p', 'The garage smells of oil and wet cardboard. Decades of it stand in towers: paint cans, a bicycle on two flat tires, Christmas in bin bags, a lawn chair folded around itself. In the middle of it all, the ladder to the garage attic hangs down out of the dark, its last rung resting on the floor.']
    ],
    near: 'Wren is already there, at the foot of the ladder, in your old coat over her pajamas, both handhelds in her pockets. "I\'m coming up this time," she says. She sounds surprised to hear herself say it.',
    far: 'Wren is already there, at the foot of the ladder, with both handhelds and the link cable. She holds yours out to you. "I\'ll stay down here," she says. "Somebody should hold the ladder."',
    turn: { label: 'Turn the note over with your foot', card: 'KEEP OUT · a shopping list on the back',
      text: 'You turn it over with your foot. KEEP OUT, in your mother\'s capitals. On the back, in the same pen, a shopping list: milk, cat food, turtle pellets, bread, and one more word, crossed out so hard the pen went through.' },
    climb: { label: 'Climb into the garage attic' }
  },

  loft: {
    stamp: 'MONDAY · 04:50', heading: 'The garage attic',
    desc: 'The ladder takes your weight without a sound. Up here the roof slopes to the floor on both sides, and the air is cold and smells of rain that got in years ago. Your mother kept this space for the things she took away. A shelf runs along the gable end under one bare bulb on a string, and there is almost nothing left on it: a shoebox, a coil of extension cord, a dust sheet folded square. Everything else went out to the curb a long time ago.',
    wrenUp: 'Wren comes up after you, slowly, one rung at a time, and sits down on the boards with her back to the chimney. She has never been up here either, or she doesn\'t remember it.',
    wrenDown: 'Below you, Wren keeps one hand on the ladder. You can hear her breathing in the quiet.',
    stay: 'Let it come', push: 'Push it down',
    look: { label: 'Look closer at the two rectangles', card: 'Q · Who put them in the chest?',
      text: 'The rectangles are crisp on three sides. On the fourth, the dust is smudged, the way it smudges when someone picks a thing up in a hurry, at night, without a light. Someone came back up for them. Your mother put them in the chest the next day, or you did.' },
    plug: { label: 'Plug in the link cable' },
    rest: 'That is all of it. You wait for the rest, and the rest doesn\'t come. It may never. You write the gap down the way the detective writes down a gap in a witness\'s story: honestly, so it can count.',
    restCard: 'The night of the split · I don\'t remember the rest'
  },

  rules: [
    'Monday has three hours before first light. The van comes at nine.',
    'The garden key opens any door that locked in your hand. Turning it costs nothing.',
    'Your mother\'s keys open the door she locked.'
  ],

  stop: { label: 'Go up to the balcony', text: 'You leave the rest where it is. Upstairs, the hall window has gone the color of dishwater.' },
  dawnCuts: 'The windows go grey while you stand there, and you leave {it} for the van.',

  balcony: {
    stamp: 'MONDAY · 08:00', heading: 'First light',
    lines: 'You go in and up the fourteen stairs and out onto the balcony, the narrow one that joins your brother\'s room to the sister\'s room, a door at each end. The rail is wet. The street below is grey and empty. Behind you, one door clicks shut, and then the other, the way they always did. Both lock from the inside.',
    dream: {
      skirt: 'The sister\'s door hasn\'t caught. It stands an inch open, the way a door stood open in your dream.',
      trousers: 'Your brother\'s door hasn\'t caught. It stands an inch open, the way a door stood open in your dream.',
      hall: 'Neither door has caught. Both stand an inch open. Wren is out here with you, in your old coat, her elbows on the wet rail. "Same as the hall," she says. "Take your time."'
    },
    choices: {
      sister: { label: 'Go in through the sister\'s door',
        text: 'You go in through the sister\'s door. The room is full of first light and packed boxes, and the vanity mirror catches you coming in and lets you go. Somebody has made the bed. You stand in the middle of the rug and let the day start here.' },
      brother: { label: 'Go in through your brother\'s door',
        text: 'You go in through your brother\'s door. The trophies are in their box, the weights in a row along the wall. It is a room you know how to stand in. You stand in it and let the day start here, and you notice that you chose it, which is new.' }
    },
    stuck: 'The door hasn\'t been opened from this side in twenty years. It opens when you try it anyway.',
    inside: 'Its note is on the hall side. From in here, the knob turns in your hand like any knob.',
    insideCard: 'The {short} door · it opens from the inside',
    down: { label: 'Go out to the shed' }
  },

  shed: {
    stamp: 'MONDAY · 08:15', heading: 'The shed',
    lines: [
      ['p', 'You go down and out the back, across the wet grass, around the pond. The shed leans into the hedge at the far end of the yard, the one place your mother never went. She said it was full of spiders, and she let you have it, maybe for that reason. The door sticks the way it always stuck. You put your shoulder to it the way you always did, and it gives.'],
      ['p', 'Inside, it is smaller than you remember and exactly the same. A milk crate to sit on. A jam jar with a wire handle and the stub of a tea light in it. And on the walls, pinned with thumbtacks gone brown, drawings: the girl detective with her lantern, over and over, in felt tip and pencil and crayon, in your own hand at every age you can\'t remember being.'],
      ['p', 'On the inside of the door, at a child\'s eye level, a strip of brown packing tape covers something written underneath.']
    ],
    wren: 'Wren has followed you across the yard. She stops at the door and doesn\'t come in. This was yours. She knows it.',
    askIn: { label: 'Ask Wren in',
      text: 'You ask her in. "Finally," she says, and ducks under the doorframe and sits on the floor with her knees up, the way you used to.',
      slow: 'You ask her in. She looks at you a long moment, as if you might take it back. Then she ducks under the doorframe and sits on the floor with her knees up.' },
    light: { label: 'Light the jar lantern', card: 'Jar lantern · it still catches',
      text: 'There is a box of matches beside the jar, soft with damp. The third one catches. The tea light takes it, and the jar throws a ring of gold across the drawings, and for a moment the shed looks the way it did when this was the only light you were allowed.' },
    drawings: { label: 'Look at the drawings', card: 'Drawings · her face, never scratched out',
      text: 'You look at the drawings one by one. The detective is everywhere: on the bridge, at the lighthouse, kneeling at a hedge. In the early ones she is a stick figure with a triangle skirt. In the later ones she has a face, the same face every time, drawn with care and never scratched out. A boy in a cap turns up in a few of the early ones, small and stiff, copied from the booklet, and then never again. In some of them, a second girl stands a little behind her.' },
    look: { label: 'Look closer at the second girl', card: 'Q · Who was standing behind her?',
      text: 'The second girl holds a second lantern, unlit. She is always a step behind and a little to the side, where a partner stands. Under one drawing, in pencil, someone has written PLAYER 2 and underlined it twice.' },
    tape: { label: 'Peel back the tape', card: 'The shed door · {NAME}, in your hand',
      text: 'You work a fingernail under the corner of the tape. It comes away slowly, dry and brittle, taking a little paint with it. Underneath, in a child\'s careful capitals, in marker that hasn\'t faded at all: {NAME}.',
      after: 'You wrote it here. You covered it yourself, so nobody would find it, and then you forgot you had.' },
    board: { label: 'Open the case board' }
  },

  board: {
    stamp: 'MONDAY · 08:30', heading: 'The case board',
    intro: 'You sit on the milk crate with the handheld in your lap and open the case board. Every card you found this weekend is there, in rows. Five questions now. The last two are new.',
    opens: 'Two questions open on the case board: What is the missing girl\'s name? Who is the missing girl?',
    wrenIn: '"Take your time," Wren says from the floor. "You have until nine."',
    wrenOut: '"I\'m right here," Wren says from the doorway.',
    pinHelp: 'Pin a card that answers it. A card that answers something else comes back to your hand.',
    qs: [
      { key: 'when', ask: 'WHEN DID THE MISSING GIRL DISAPPEAR?',
        right: 'You pin "{card}" under the first question. It holds.',
        wrong: '"{card}" belongs to some other question. It comes back to your hand.',
        none: 'You leave the first question with nothing under it.' },
      { key: 'locked', ask: 'WHO LOCKED THE DOORS?',
        right: 'You pin "{card}" under the second question. It holds.',
        wrong: 'You hold "{card}" under the second question, and it answers something else. You take it back.',
        none: 'You leave the second question with nothing under it.' },
      { key: 'wren', ask: 'WHO IS WREN?',
        right: 'You pin "{card}" under the third question. It holds. It doesn\'t say who she is. It says where she has been.',
        wrong: '"{card}" doesn\'t fit under the third question. You keep it for later.',
        none: 'You leave the third question with nothing under it.' }
    ],
    noneLabel: 'Leave it empty',
    /* Cards that truly answer each question, by the start of their text. */
    pins: {
      when: ['The storm night', 'The night of the split', 'Q · When did I learn that face', 'Uniform photo', 'Name tag', 'Notebook', 'Q · Did I climb up after them'],
      locked: ['Second note · a smaller hand', 'Third note · your hand', 'The second note · answered', 'Garden key · the ', 'Q · Who put them in the chest'],
      wren: ['Two handhelds', 'Photographs', 'School papers', 'The call · static where Wren', 'The neighbor', 'Swapped Coats · who are you', 'Q · Whose game',
        'Q · Who was I playing for', 'Q · Who was standing behind her', 'Drawings', 'The night of the split · both handhelds']
    },
    name: {
      ask: 'WHAT IS THE MISSING GIRL\'S NAME?',
      text: 'The save file opens on its first page, the one from twenty years ago: PLAYER 1, ENTER NAME, and the cursor blinking in the empty box.',
      typed: 'You type it one letter at a time: {NAME}. The cursor waits after the last letter, and you let it wait.',
      same: 'It is the name you gave her at fourteen. It still fits.',
      other: 'At fourteen you gave her another. This one is hers now. Names are allowed to grow.',
      card: 'Name · {NAME}, typed in by hand',
      skip: { label: 'Leave the box empty', text: 'You leave the box empty. The cursor blinks in it, patient.' }
    },
    last: {
      ask: 'WHO IS THE MISSING GIRL?',
      choices: { town: 'A girl from the town', wren: 'Wren', detective: 'The boy detective', girl: 'The girl with the lantern', me: 'Me' }
    }
  },

  /* The four endings. Each runs in beats; every beat after the first is one press. Every ending closes on CONTINUE? */
  endings: {
    /* Naming the girl with the lantern is the same answer as "me": it leads into it. */
    girl: 'You say: "The girl with the lantern." On the screen she lifts it and looks out at you through the glass, and you hear what you just said. So you say the rest.',
    found: {
      heading: 'Found',
      say: 'You say it out loud, to the shed, to the jar light, to Wren: "Me." Then the name, out loud, for the first time in this house: "{name}."',
      poster: 'On the screen, the scratched poster on the bridge rail fills in, line by line, the way a photograph comes up in a tray. It is a face you know. It isn\'t smiling for anyone.',
      closed: 'CASE CLOSED · THE MISSING GIRL',
      card: 'The Missing Girl · found',
      hand: 'Wren takes your hand.',
      handSlow: 'Wren looks at your hand a long while before she takes it.',
      beats: [
        { label: 'Go back into the house with her',
          text: 'You walk back across the yard together, in through the back door, and up the hall toward the front.',
          sister: 'You pass the sister\'s door, open now, the bed made.',
          brother: 'You pass your brother\'s door, open now, the trophies boxed.',
          mirror: 'In the hall mirror there are two of you, side by side, the way there have been all weekend. Then you look again, and there is one, and you are not alone in it. You can\'t tell where she went, and it doesn\'t worry you.',
          openAll: 'Every door you pass stands open now, the ones that locked in her hand and the ones that locked in yours. The notes lie face down on the floor where they fell, and you step over them.',
          vanity: {
            try: 'You took the plum lipstick from the vanity last night. It rides in your coat pocket now, and you can feel the weight of it, which is almost nothing.',
            back: 'You go upstairs to the vanity, open the drawer, and take the lipstick from the back of it, where you rolled it last night. It goes in your coat pocket. It weighs almost nothing.' } },
        { label: 'Take the planks down',
          text: 'You find the screwdriver in the kitchen drawer with the takeout menus. The screws come out of the frame one by one, rusted, squealing. DO NOT REMOVE comes away with the middle plank, and you lay it on the stack with the others. Behind them is the broken glass. Behind that is the street, and the morning, and a neighbor walking a dog who doesn\'t look up.',
          plank: 'The bottom plank still stands an inch off the frame, where you levered it the first time. It comes away first, as if it had been waiting.' },
        { label: 'Leave a note for whoever comes next',
          text: 'Before you go, you write one more note and tape it inside the laundry room door, in your own hand, slanted, looking like nobody\'s but yours: THERE IS A TURTLE IN THE POND. BE GENTLE WITH IT. You sign it {name}.' },
        { label: 'Walk out the front door',
          text: 'At 8:59 you walk out the front door with {boxes}. The van pulls up at nine.',
          van: '"Morning," the driver says, and holds out a clipboard. "Everything that\'s left?" You sign for the house. You sign {name}, and it fits in the box.',
          train: 'On the train you take the handheld out of your bag and press START. FILE 1 is there, at 100%. Under it, a new line has appeared: NEW FILE. The cursor already holds your name.',
          moth: 'In Lantern Hollow the lighthouse rail catches the light. The cocoon there splits and opens, and a moth climbs out, dries its wings, and flies, slow and sure, to the detective\'s lantern.',
          end: 'CONTINUE? NEW FILE · {NAME}' }
      ]
    },
    almost: {
      heading: 'Almost',
      say: 'You say it: "Me." It comes out small, and the shed takes it.',
      named: 'You try the name after it, "{name}," and it is true, and you can\'t keep hold of it yet. It slides away the way a dream does when you sit up.',
      unnamed: 'You reach for a name to put after it, and the box on the screen stays empty.',
      /* Almost splits on the name box: "named" when she typed a name and some question went without a card,
         "blank" when she left the box empty. Every beat after the shed reads one or the other. */
      poster: {
        named: 'On the screen, the poster on the bridge rail fills in partway: the outline of a face, the shape of the hair, the eyes. The caption line under it prints {NAME} in grey letters and holds them there, unsaved.',
        blank: 'On the screen, the poster on the bridge rail fills in partway: the outline of a face, the shape of the hair, and then it stops, half drawn, and waits. The caption line under it stays empty.' },
      closed: 'CASE OPEN · THE MISSING GIRL · ALMOST',
      card: { named: 'The Missing Girl · almost · {NAME}, unsaved', blank: 'The Missing Girl · almost · no name yet' },
      wren: {
        named: { near: '"You said it," Wren says. "I heard you. You can say it again later." She doesn\'t let go of the jar.',
          far: '"Okay," Wren says. "You know it now. That\'s more than last time."' },
        blank: { near: '"That\'s a start," Wren says. She doesn\'t let go of the jar.',
          far: '"Okay," Wren says. "Okay. That\'s more than last time."' } },
      beats: [
        { label: 'Loosen one plank on your way through',
          text: {
            named: 'On your way through the front room you take the screwdriver to the middle plank, the one that says DO NOT REMOVE, and back out one screw. The plank comes away an inch at the top. A line of morning lies across the floor and reaches the bottom stair. You leave it like that, for now.',
            blank: 'On your way through the front room you take the screwdriver to the middle plank and back out one screw. The plank comes away an inch at the top. A line of morning lies across the floor. You leave it like that.' },
          doors: {
            named: 'The front room door is still locked. You say the name to it under your breath, and the handle turns.',
            blank: 'The front room door is still locked. You try the handle anyway, and this morning it turns.' },
          plank: 'Below it, the bottom plank still stands off the frame where you levered it the first time. Two lines of morning lie across the floor now.' },
        { label: 'Leave a note for whoever comes next',
          text: {
            named: 'You write one more note and tape it inside the laundry room door, in your own hand: THERE IS A TURTLE IN THE POND. BE GENTLE WITH IT. You sign it with one letter, {initial}. The rest of the name fits behind it, and you let it wait there.',
            blank: 'You write one more note and tape it inside the laundry room door, in your own hand: THERE IS A TURTLE IN THE POND. BE GENTLE WITH IT. You sign it with one letter, {initial}, from the name you gave her at fourteen. For now it will do.' } },
        { label: 'Go out the back door',
          text: {
            named: 'At nine you go out the back door, the way you came in, with {boxes}. Wren walks beside you to the curb, half there in the grey light. She tries the name out loud once, to hear how it sounds outdoors, and nobody else hears her.',
            blank: 'At nine you go out the back door, the way you came in, with {boxes}. Wren walks beside you to the curb, half there in the grey light, and nobody else sees her.' },
          van: {
            named: '"Just the one load?" the driver asks. You nod. The form has a line for a name. You hold the pen over it until the driver looks up at the sky, and then you hand the clipboard back with the line still empty. Soon.',
            blank: '"Just the one load?" the driver asks. You nod. The driver doesn\'t ask whose name goes on the form, and you don\'t offer one.' },
          train: {
            named: 'On the train the handheld rides in your bag. Through the canvas you can see the little green light, still on. Under the noise of the rails you say the name once, to the window, and this time it stays a little longer.',
            blank: 'On the train the handheld rides in your bag. Through the canvas you can see the little green light, still on. On the first page the name box waits, still empty, still yours to fill.' },
          vanity: {
            try: 'In your coat pocket the plum lipstick from the vanity sits next to your train ticket. You took it last night. You haven\'t decided anything about it yet, and you don\'t have to today.',
            back: 'You think of the lipstick at the back of the vanity drawer, where you rolled it. The van has it now.' },
          end: { named: 'CONTINUE? FILE 1 · 99% · {NAME}', blank: 'CONTINUE? FILE 1 · 99% · STILL LIT' } }
      ]
    },
    wren: {
      heading: 'Wren goes',
      say: 'You say: "Wren." On the screen the poster on the bridge rail fills in, and it is Wren\'s face, laughing at something past the edge of the paper. CASE CLOSED, the screen says, and plays the chime.',
      closed: 'CASE CLOSED · THE MISSING GIRL · PLAYER 2',
      card: 'The Missing Girl · Wren',
      wrenSays: 'Wren looks at the screen for a long time. Then she looks at you. "Oh," she says. "Oh. Okay." She stands up. She looks lighter, as if she just put down a box she had carried for years.',
      beats: [
        { label: 'Take the planks down for her',
          text: 'You take the planks down for her, one screw at a time. DO NOT REMOVE comes away with the middle one. Wren waits in the hall with her bag, the one she has been packing all weekend, and when the last plank comes off she steps over the broken glass and out onto the front step.',
          doors: 'The front room door is still locked. Wren puts her hand flat on it, and it opens for her. The note on it slides to the floor.',
          plank: 'The bottom plank, the one you levered an inch the first time, comes away first.' },
        { label: 'Watch her go',
          text: '"You could come," she says from the step. You can\'t, yet, and she can see it. "I\'ll be out here," she says. "Out here is big."',
          hug: 'She comes back up the step and holds on to you, hard, for as long as it takes. Then she lets go.',
          go: 'She walks down the street in the morning. A neighbor watering roses doesn\'t look up. At the corner Wren turns once and lifts her hand, and then she is around it. The house is very quiet without her.' },
        { label: 'Leave a note for whoever comes next',
          text: 'You write one more note and tape it inside the laundry room door, in your own hand: THERE IS A TURTLE IN THE POND. BE GENTLE WITH IT. You leave it unsigned.' },
        { label: 'Go out the back door',
          text: 'At nine the van comes. You go out the back door, the way you came in, with {boxes}.',
          van: '"Morning," the driver says. "All of it going?" You hand over the keys and sign for the house the way you always sign, a scrawl nobody could read.',
          vanNoKeys: '"Morning," the driver says. "All of it going?" You point to the keys on their nail over the boiler, where your mother left them, and sign for the house the way you always sign, a scrawl nobody could read.',
          train: 'On the train the second handheld is gone from your bag. Yours shows the save file, FILE 1. Under it, where PLAYER 2 used to be, the slot reads FOUND.',
          end: 'CONTINUE? FILE 1 · PLAYER 2 FOUND' }
      ]
    },
    unsolved: {
      heading: 'Unsolved',
      town: 'You say: "A girl from the town." The screen thinks about it. The poster on the bridge rail stays the way it was, scratched, and a line of text comes up: THE CASE REMAINS OPEN.',
      detective: 'You say: "The boy detective." On the screen the boy in the cap opens his notebook to a fresh page, ready for the next case, the way he always was. Then a line of text comes up: THE CASE REMAINS OPEN.',
      card: 'The Missing Girl · still open',
      wrenSays: '"Okay," Wren says quietly. She doesn\'t argue. She takes her handheld back and switches it off.',
      beats: [
        { label: 'Box the cartridge',
          text: 'You take the cartridge out, fold it into its booklet, and lay it in a box with the case still open inside it. Wren watches from the doorway and says nothing.' },
        { label: 'Leave a note for whoever comes next',
          text: 'You write one more note and tape it inside the laundry room door, in your own hand: THERE IS A TURTLE IN THE POND. BE GENTLE WITH IT. You don\'t put a name to it.' },
        { label: 'Go out the back door',
          text: 'At nine you go out the back door, the way you came in, with {boxes}. When you look back from the curb, nobody is in the kitchen window.',
          van: '"That everything?" the driver asks. You say yes. The van takes the rest.' },
        { label: 'Years later',
          text: 'Years later, in a quiet apartment in another city, the old handheld sits on a shelf between two books. One night, with nobody touching it, it clicks and lights. The screen glows in the dark room. The cursor blinks.',
          end: 'CONTINUE? FILE 1 · 99% · THE MISSING GIRL' }
      ]
    }
  },

  /* An ending that passes a door still locked opens it on the way. */
  laundryOpen: 'The laundry room door is still locked. You try the handle on your way to the back door, and this morning it turns.',

  boxes: { none: 'nothing but the handhelds' }
};

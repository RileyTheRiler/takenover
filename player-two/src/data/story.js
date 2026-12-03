/* Player Two: the frame of Friday night. Arrival, the stairs, the chest, 2 a.m., and the first lock. Content only. */
'use strict';

module.exports = {
  arrival: {
    stamp: 'FRIDAY · 19:10', heading: 'The back door',
    lines: [
      ['p', 'Your mother has been dead three weeks. The van comes Monday at nine. You meant to do this in one day, and the drive already took the afternoon.'],
      ['p', 'Planks cover the front door from the inside, so you come in the way the family always did: around the side, past the empty dog run, and in through the back door to the laundry room, carrying a stack of flat boxes under one arm.']
    ],
    frag: 'detergent',
    rules: [
      'Friday has six hours of evening left. Walking between rooms is free. Everything else you do takes an hour.',
      'Objects bring back thoughts. Letting one stay takes an hour. Pushing it down costs nothing.',
      'You brought six boxes for the whole weekend. What you keep is what you leave with.'
    ]
  },

  dusk: {
    text: 'The light is gone from every window. You have done what you are going to do tonight.',
    early: 'You leave the rest of the evening downstairs with the lights on.'
  },

  stairs: {
    text: 'You count the stairs on the way up without meaning to. Fourteen. You knew it would be fourteen.'
  },

  storage: {
    stamp: 'FRIDAY · LATE', heading: 'The storage room',
    text: 'Your old room has become a storage room. Her overflow fills it to the window: bags of clothes with the tags still on, a stack of picture frames turned to face the wall, an exercise bike wearing a coat. Someone left a bare mattress on the floor. There is a hatch in the ceiling you had forgotten. Under the window sits a packing chest with a sheet of paper taped across the lid: DO NOT, in your mother\'s upright capitals.',
    warn: 'From downstairs, from {the}, comes the small metallic sound of a latch testing its fit.',
    open: { label: 'Lift the note and open the chest' },
    leave: { label: 'Make a bed and leave the chest alone',
      text: 'You make a bed on the mattress with your coat for a blanket and lie with your back to the chest. The streetlight comes through the blinds in stripes. Some time after midnight, inside the chest, something chirps twice.',
      chirpAgain: 'It is the same chirp you heard from the den.' },
    openLate: { label: 'Open the chest' },
    opened: {
      text: 'The tape comes away with a strip of paint. Under a folded quilt: two handhelds face to face, a link cable wound around them both, a cartridge already in the first. Each has the same pale crescent worn into the A button, in exactly the same place.',
      card: 'Two handhelds · worn the same',
      hh: 'FILE 1 · 97% · LAST PLAYED 20 YEARS AGO'
    },
    plug: { label: 'Plug in the link cable' }
  },

  night: {
    stamp: 'SATURDAY · 02:00', heading: 'Someone has boiled water',
    wake: 'The kettle wakes you. Downstairs, someone is setting out cups.',
    enter: 'Wren is barefoot in the kitchen, in a sweatshirt with the sleeves pulled down over her hands. She looks thirty-one, the age a younger sister would be. She has the kettle off the burner and two cups out. "{name}, hold the strainer."',
    strainer: {
      room: 'She takes the strainer down from its hook without looking, the way you find a light switch in your own house.',
      keep: 'She has unwrapped the strainer from the dish towel in your box. "I would have kept it too."',
      donate: 'She has fished the strainer out of the donation tray. "Things get damp by that door."',
      toss: 'The strainer is in her hand. You put it in a black bag earlier tonight. She doesn\'t mention that, and neither do you.'
    },
    twoCups: 'They are the two cups you left out. She has washed yours.',
    cableCar: 'You think of the string between the chair backs, and she smiles as if she heard it.',
    pencil: 'A yellow pencil lies beside the sugar.',
    choices: {
      hold: { label: 'Hold the strainer for her',
        text: 'You hold the strainer over the second cup, and she pours. Your hands remember the angle before you do.' },
      ask: { label: 'Ask how long she has been here',
        text: '"Long enough to know that tap spits," Wren says, and moves the cups before it does.' },
      leave: { label: 'Go back upstairs',
        text: 'You turn around in the doorway. Behind you Wren says, "Fine. I\'ll be in the kitchen. I\'m always in the kitchen."' }
    },
    reply: {
      full: [
        { id: 'know', label: 'Say: "I know."', say: '"I know," you say.', fx: { closeness: 1, distance: -1 } },
        { id: 'monday', label: 'Say: "I\'m only here till Monday."', say: '"I\'m only here till Monday," you say.', fx: { distance: 1, hope: -1 } },
        { id: 'quiet', label: 'Say nothing', fx: { distance: 1 } }
      ],
      short: [
        { id: 'mm', label: 'Say: "Mm."', say: '"Mm."', fx: {} },
        { id: 'quiet', label: 'Say nothing', fx: { distance: 1 } }
      ],
      quiet: 'You say nothing. The fridge hums. Wren lets the quiet be.'
    },
    bed: { label: 'Go back to bed' },
    slept: 'You climb the fourteen stairs, lie down by the chest, and sleep without dreaming.',
    sleptAlone: 'You climb the fourteen stairs and lie down by the chest. Downstairs the water runs for a long time, and then it stops.',
    shift: {
      toKitchen: 'Behind you, the kitchen door\'s latch clicks once, testing its fit.',
      offKitchen: 'The kitchen door swings easy on its hinges behind you, as if it changed its mind.'
    }
  },

  morning: {
    stamp: 'SATURDAY · 07:12', heading: 'The first lock',
    recap: {
      hold: 'Last night Wren poured while you held the strainer. Your hands remembered the angle.',
      ask: 'Last night you asked Wren how long she had been here, and she told you about the tap instead.',
      leave: 'Last night you went back up without a word. You fell asleep to the sound of someone washing two cups.'
    },
    locked: {
      laundry: 'The laundry room has locked. You find out from the kitchen side. The door won\'t give, and the back door, the only way in or out of this house, is on the far side of it. Detergent still comes through the keyhole, warm, as if the dryer just stopped.',
      front: 'The front room has locked. You find out from the top of the stairs: the door at the bottom, which stood open your whole life, is shut, and the knob won\'t turn. You come down another way, a narrow back staircase into the kitchen, though you would have sworn this house had only one.',
      kitchen: 'The kitchen has locked. Last night Wren made tea in there. This morning the door won\'t give, and through the gap at the bottom you can see the cups upside down on the rack.',
      den: 'The den has locked. The TV is on behind the door, low, and an audience laughs every few seconds at nothing you can hear.',
      dining: 'The dining room has locked. On the other side, the boxes shift their weight like people in a waiting room.'
    },
    note: 'On the door, taped at eye level, a sheet of paper in your mother\'s upright capitals: LEAVE THIS ONE FOR ME.',
    hand: 'You stand and look at the capitals for a long time. You would know her hand anywhere.',
    pushed: 'Under the paper you can feel the ridges of a sentence you stopped yourself from finishing.',
    stayed: 'You find a pencil and write the words on the back of your hand before they have time to change.',
    beep: 'From the kitchen comes the soft double beep of two handhelds finding each other.',
    beepLocked: 'From behind the locked kitchen door comes the soft double beep of two handhelds finding each other.',
    end: 'CONTINUE?'
  }
};

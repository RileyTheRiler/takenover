/* Player Two: Wren on Saturday. Pools are ordered by priority; the engine takes the first unused line whose condition holds.
   when keys as in ../wren.js. Lines never repeat across the whole weekend. */
'use strict';

module.exports = {
  morning: [
    { id: 's-m-near', when: { distance: [0, 4] }, text: '"We locked one," Wren says, and then corrects herself. "It locked. One locked."' },
    { id: 's-m-far', when: { distance: [8, 10] }, text: '"I looked at apartments last night," Wren says. "On my phone. Just looking."' },
    { id: 's-m-hurt', when: { hurt: [5, 10] }, text: 'Wren keeps her back to you while she rinses the pot.' },
    { id: 's-m-close', when: { closeness: [4, 10] }, text: '"You still drink it like that," Wren says, pleased, as if she won a bet.' },
    { id: 's-m-van', when: {}, text: '"Van\'s still coming Monday," Wren says. "I checked."' }
  ],

  /* When she is in the room and an hour of work happens there. Keyed by room. */
  room: {
    laundry: [{ id: 's-r-laundry', when: {}, text: 'Wren sniffs the air. "Mom bought the cheap stuff. In here it always smelled like the expensive stuff."' }],
    front: [{ id: 's-r-front', when: {}, text: 'Wren watches you at the planks. "Somebody tried those once. I heard the screws."' }],
    kitchen: [{ id: 's-r-kitchen', when: {}, text: 'Wren dries what you wash without being asked and puts each thing back in the wrong cupboard, on purpose.' }],
    den: [{ id: 's-r-den', when: {}, text: 'Wren drops onto the couch and puts her feet up where the TV guide used to be.' }],
    dining: [{ id: 's-r-dining', when: {}, text: 'Wren reads the box labels aloud in your mother\'s voice until you tell her to stop. You don\'t tell her to stop.' }],
    computer: [{ id: 's-r-computer', when: {}, text: 'Wren leans in the doorway. "You know you can\'t keep the whole computer."' }],
    brother: [{ id: 's-r-brother', when: {}, text: '"He\'d hate you being in here," Wren says from the doorway, delighted.' }],
    sister: [{ id: 's-r-sister', when: {}, text: 'Wren hands you the tape gun without being asked.' }],
    mother: [{ id: 's-r-mother', when: {}, text: 'Wren stays out in the hall. "I\'ll be right here," she says. "I did my time in there."' }]
  },
  extra: [
    { id: 's-x-hum', when: { closeness: [5, 10] }, text: 'Wren hums the Lantern Hollow town music, two bars, over and over.' },
    { id: 's-x-pick', when: {}, text: 'Wren picks something up, puts it down, and picks it up again.' }
  ],

  /* Her opinion when she sees you pick something up. */
  opinion: {
    leash: '"Keep it," Wren says. "No, don\'t. Yes. Keep it."',
    pins: '"That\'s your pocket," Wren says. "Obviously you keep your pocket."',
    floss: 'Wren laughs. "You were going to get him so good with that."',
    candles: '"Donate those," Wren says. "Somebody somewhere is having a storm."',
    strainer: '"Cable car," Wren says, before you can.',
    menus: '"Throw them out. I know every number anyway."',
    blanket: '"That corner\'s yours," Wren says. "I never touched it. I wanted to."',
    guide: 'Wren taps a pencil circle. "Thursday. You never missed a Thursday."',
    folder: 'Wren reads the paperclipped note and puts the folder down carefully, as if it were hot.',
    ledger: '"She did half the street\'s taxes," Wren says. "For free, for the ones she liked."',
    disc: '"Don\'t open the household," Wren says quickly. "Or do. I\'m not your mother."',
    picks: '"You chewed every one," Wren says. "Every single one."',
    controller: '"Left stick\'s worse," Wren says. "You always ran left."',
    jersey: 'Wren holds the jersey up against herself and makes a face at the size of it.',
    books: '"Those are mine," Wren says. Then, quieter: "Take whichever."',
    pony: '"Don\'t you dare throw that out," Wren says.',
    tapes: '"You taped every episode," Wren says. "She thought they were her soaps."',
    clock: 'Wren stops in the doorway when she sees the clock radio, and doesn\'t come in.',
    book: '"She read that one every year," Wren says. "Every year it didn\'t work."'
  },

  /* Walking into her room in the afternoon. */
  sister: [
    { id: 's-s-hurt', when: { hurt: [5, 10] }, text: 'Wren is packing with the door half shut. She doesn\'t look up.' },
    { id: 's-s-near', when: { distance: [0, 4] }, text: 'Wren is packing her books into a box marked WREN. The capitals on the lid lean the way yours do.' },
    { id: 's-s-close', when: { closeness: [4, 10] }, text: 'Wren pats the carpet beside her without looking up. You sit.' },
    { id: 's-s-fold', when: {}, text: 'Wren is on the floor of her room, folding sweaters into a box one at a time, the way you would fold a flag.' }
  ],
  leftHer: 'Behind you, Wren stops folding.',

  afterNeighbor: [
    { id: 's-n-far', when: { distance: [8, 10] }, text: '"She never liked me," Wren says, and puts the casserole in the fridge.' },
    { id: 's-n-dish', when: {}, text: 'Wren lifts the towel off the dish. "She makes that for every funeral. Every single one."' }
  ],

  /* Lantern Hollow, night two. */
  hollow: [
    { id: 's-h-near', when: { distance: [0, 4] }, text: 'WREN: SHE LOOKS LIKE SOMEBODY. I CAN\'T SAY WHO.' },
    { id: 's-h-far', when: { distance: [8, 10] }, text: 'WREN: I\'M NOT GOING UP THERE. I\'LL WAIT BY THE BRIDGE.' },
    { id: 's-h-hurt', when: { hurt: [5, 10] }, text: 'WREN: I\'LL WATCH FROM HERE. YOU DIDN\'T ASK.' },
    { id: 's-h-cart', when: {}, text: 'WREN: SHE STOPS EVERY CART IN TOWN FOR THAT TURTLE. EVERY SINGLE DAY.' }
  ],

  /* 2 a.m., Sunday. */
  night: [
    { id: 's-k-near', when: { distance: [0, 3] }, hard: true, text: '"You\'re going to ask me who the keeper is," Wren says. "You already know."' },
    { id: 's-k-bag', when: { hope: [6, 10] }, hard: false, text: 'A duffel bag sits by the back door, half packed. Wren sees you see it. "Just in case," she says.' },
    { id: 's-k-stay', when: { distance: [7, 10] }, hard: true, text: '"I could stay, you know," Wren says. "After Monday. Somebody has to."' },
    { id: 's-k-turtle', when: { closeness: [4, 10] }, hard: false, text: '"Remember the turtle?" Wren says. "Mom stopped the whole road for it. You held the car door open the entire time."' },
    { id: 's-k-count', when: {}, hard: false, text: '"Two more nights," Wren says, counting on her fingers. "Then the van."' }
  ],
  close: [
    { id: 's-c-both', when: { distance: [0, 3] }, text: 'Wren yawns, and you yawn with her, at exactly the same moment.' },
    { id: 's-c-hurt', when: { hurt: [5, 10] }, text: 'Wren rinses one cup, hers, and leaves yours on the counter.' },
    { id: 's-c-light', when: { closeness: [6, 10] }, text: '"Night," Wren says, and switches off the light with you still standing in it, the way she always did.' },
    { id: 's-c-wake', when: {}, text: '"Go to bed," Wren says. "I\'ll wake you if the house does anything."' }
  ]
};

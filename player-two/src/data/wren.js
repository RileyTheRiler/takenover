/* Player Two: Wren's lines for Friday night.
   Variables (from the Bible): distance starts 6, closeness 2, hurt 3, hope 4. All clamp to 0..10.
   Each pool is ordered by priority. The engine takes the first line whose condition holds and that
   has not been used this run, so no line repeats.
   when keys: distance, closeness, hurt, hope as [min, max]; pushed = thoughts pushed down (min);
   hard = the line raises a hard subject, which shrinks her reply to one word or silence. */
'use strict';

module.exports = {
  START: { distance: 6, closeness: 2, hurt: 3, hope: 4 },

  /* Changes to Wren's variables from what the player does in the house. */
  FX: {
    easy: { distance: 1 },
    hard: { distance: -1, hope: 1 },
    stay: { distance: -1 },
    push: { distance: 1 },
    avoidMany: { distance: 1 },
    chestOpen: { distance: -1 },
    chestLeave: { distance: 1 },
    cards: { hope: 1 },
    keptStrainer: { closeness: 1 },
    hold: { distance: -1, closeness: 1 },
    ask: {},
    leave: { distance: 1, closeness: -1, hurt: 2 },
    lock: { hope: -1 }
  },

  /* After her reply on the bridge. */
  bridge: [
    { id: 'b-near', when: { distance: [0, 4] }, text: 'WREN: I KNEW YOU WOULD OPEN THE CHEST. YOU NEVER COULD LEAVE A RULE ALONE.' },
    { id: 'b-far', when: { distance: [8, 10] }, text: 'WREN: I ALMOST STOPPED CHECKING. I HAVE A WHOLE LIFE OVER HERE, YOU KNOW. SORT OF.' },
    { id: 'b-hurt', when: { hurt: [4, 10] }, text: 'WREN: YOU DIDN\'T SAY GOODBYE LAST TIME. YOU JUST STOPPED.' },
    { id: 'b-quiet', when: {}, text: 'WREN: THE TOWN GOT QUIET WHILE YOU WERE GONE. EVERYBODY IS STILL HERE. THEY STOPPED COMING OUT.' }
  ],

  /* 2 a.m., after the strainer. */
  kitchen: [
    { id: 'k-unison', when: { distance: [0, 3] }, hard: true,
      text: 'You start to tell her you never told anyone about the cable car, and Wren finishes it for you. "...and you never told anyone. I know. I was there."' },
    { id: 'k-jaw', when: { pushed: 2 }, hard: false,
      text: '"You\'re doing the thing with your jaw again." She says it to the kettle.' },
    { id: 'k-go', when: { distance: [7, 10] }, hard: true,
      text: '"I could go, you know." Wren turns her cup by the handle. "People do. You did."' },
    { id: 'k-dryer', when: { closeness: [3, 10] }, hard: false,
      text: '"You used to do your homework in the laundry room," Wren says. "On the floor in front of the dryer, with the door open, for the warm. You thought nobody knew."' },
    { id: 'k-boxes', when: {}, hard: false,
      text: '"Mom kept everything," Wren says. "You\'ll see. She kept the boxes the boxes came in."' }
  ],

  /* 2 a.m., closing. */
  close: [
    { id: 'c-both', when: { distance: [0, 3] }, text: '"Go to bed," you both say at the same moment, and neither of you laughs.' },
    { id: 'c-hurt', when: { hurt: [4, 10] }, text: 'Wren takes her cup to the window and drinks it with her back to you.' },
    { id: 'c-shoulder', when: { closeness: [4, 10] }, text: 'Wren bumps your shoulder with hers. "Go back to bed. The van doesn\'t care if you\'re tired."' },
    { id: 'c-far', when: { distance: [8, 10] }, text: '"Don\'t wait up," Wren says, as if she were the one going out.' },
    { id: 'c-den', when: { hope: [5, 10] }, text: '"We could do the den tomorrow," Wren says. "Together. If you want."' },
    { id: 'c-rack', when: {}, text: 'Wren rinses both cups and sets them upside down on the rack. "Go to sleep. I\'ll be here."' }
  ]
};

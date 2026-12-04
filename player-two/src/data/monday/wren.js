/* Player Two: Wren on Monday, before first light. Pools work as in ../sunday/wren.js: the engine takes the first
   unused line whose condition holds, and lines never repeat across the whole weekend. Before dawn she stays with you. */
'use strict';

module.exports = {
  /* In the garage attic, as the cable goes in. */
  hollow: [
    { id: 'm-h-near', when: { distance: [0, 3] }, text: '"It\'s a garden," Wren says, very quietly, so it won\'t hear. "She\'s in there on purpose."' },
    { id: 'm-h-mid', when: { distance: [4, 7] }, text: '"Last little case," Wren says up the ladder. "After this there\'s only the big one."' },
    { id: 'm-h-far', when: { distance: [8, 10] }, text: '"I can do this one on my own if you\'re tired," Wren says up the ladder. She doesn\'t sound as if she means it.' }
  ],

  room: {
    garage: [{ id: 'm-r-garage', when: {}, text: '"The bike was yours first," Wren says, touching a flat tire. "Then it was nobody\'s."' }],
    yard: [{ id: 'm-r-yard', when: {}, text: '"She used to stand right there with her coffee," Wren says, nodding at the step, "and look at the pond like it owed her money."' }],
    laundry: [{ id: 'm-r-laundry', when: {}, text: 'Wren turns the boiler light off, then on again. "Leave it," she says. "The next people will want to find the way in."' }]
  },

  extra: [
    { id: 'm-x-near', when: { distance: [0, 4] }, text: '"Three hours," Wren says. "We can do a lot in three hours."' },
    { id: 'm-x-far', when: { distance: [5, 10] }, text: '"You don\'t have to do all of it," Wren says. "Nobody does all of it."' },
    { id: 'm-x-hum', when: {}, text: 'Wren hums under her breath while you work, a tune you know before you know where from.' }
  ],

  opinion: {
    carrier: '"Keep that," Wren says. "Or don\'t. I just think somebody should know she did that."',
    bowls: '"She cried for a week over the second one," Wren says. "You were away at college. I was here."'
  }
};

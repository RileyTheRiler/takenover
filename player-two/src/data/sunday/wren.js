/* Player Two: Wren on Sunday, plus her afternoon scene on Saturday. Pools are ordered by priority; the engine takes
   the first unused line whose condition holds. when keys as in ../wren.js, plus curious (how often she has looked closer)
   and answered (thoughts answered today). Lines never repeat across the whole weekend. */
'use strict';

module.exports = {
  /* Saturday afternoon, in her room: Sit with her. */
  withWren: {
    open: 'You sit down on the carpet across the box from her. Wren hands you one end of a sweater to fold without asking. "I always wanted to know what you meant to put in the blank," she says. "What you wanted to be when you grew up. You left it empty, and I watched you do it."',
    full: [
      { id: 'det', label: 'Say: "Someone like the detective."', say: '"Someone like her," you say, and nod at the handheld on the bed.', curious: 1, fx: { closeness: 1, distance: -1 },
        reply: 'Wren folds in one sleeve, then the other. "That\'s allowed," she says. "That was always allowed."' },
      { id: 'none', label: 'Say: "I don\'t remember wanting anything."', say: '"I don\'t remember wanting anything," you say.', fx: { closeness: 1 },
        reply: '"You wanted things," Wren says. "You just wanted them very quietly."' },
      { id: 'quiet', label: 'Say nothing', fx: {},
        reply: 'You fold your end of the sweater. Wren folds hers. You meet in the middle.' }
    ],
    short: [
      { id: 'dunno', label: 'Say: "Dunno."', say: '"Dunno."', fx: { closeness: 1 },
        reply: '"Yeah," Wren says. "Me neither. I just thought one of us should."' },
      { id: 'quiet', label: 'Say nothing', fx: {},
        reply: 'You fold your end of the sweater. Wren folds hers. You meet in the middle.' }
    ],
    face: 'Then Wren looks up and makes a face at you: chin down, a smile switched on, eyes somewhere past your shoulder. "That one," she says. "You still do that one. You did it for the neighbor." You hadn\'t known you had a face for it.'
  },

  morning: [
    { id: 'u-m-near', when: { distance: [0, 3] }, text: 'Wren hands you your mug, and you both say "Thanks" at the same moment, and she makes a face at you over the rim.' },
    { id: 'u-m-curious', when: { curious: [1, 10] }, text: '"You were thinking so loud last night I could hear it through the floor," Wren says.' },
    { id: 'u-m-hurt', when: { hurt: [5, 10] }, text: 'Wren leaves your mug on the counter and goes to stand at the back door with hers.' },
    { id: 'u-m-far', when: { distance: [8, 10] }, text: '"I found a bus schedule in the drawer with the menus," Wren says. "Still good, mostly. Just so you know."' },
    { id: 'u-m-hatch', when: {}, text: '"Attic\'s open," Wren says. "I heard the ladder come down at three. I didn\'t go look."' }
  ],

  room: {
    laundry: [{ id: 'u-r-laundry', when: {}, text: 'Wren hops up on the dryer and kicks her heels against the door, the way you weren\'t allowed to.' }],
    front: [{ id: 'u-r-front', when: {}, text: 'Wren counts the stairs under her breath. She gets fourteen. So do you.' }],
    kitchen: [{ id: 'u-r-kitchen', when: {}, text: 'Wren eats a spoonful of the neighbor\'s casserole cold, straight from the dish, and offers you the spoon.' }],
    den: [{ id: 'u-r-den', when: {}, text: 'Wren pulls the couch cushions off to look for change, and finds a guitar pick, and gives it to you.' }],
    dining: [{ id: 'u-r-dining', when: {}, text: 'Wren runs a finger down a stack of ledgers. "Every year she said she\'d stop," she says. "Every year, another one."' }],
    computer: [{ id: 'u-r-computer', when: {}, text: 'Wren spins once in the desk chair and stops herself with her foot.' }],
    brother: [{ id: 'u-r-brother', when: {}, text: 'Wren sits on his bed and bounces once, just to make it squeak.' }],
    sister: [{ id: 'u-r-sister', when: {}, text: 'Wren tapes a box shut and writes WREN on it, and then, under it, smaller, a lantern.' }],
    mother: [{ id: 'u-r-mother', when: {}, text: 'Wren comes one step into the room today, and no further.' }],
    attic: [{ id: 'u-r-attic', when: {}, text: 'From the foot of the ladder Wren calls up: "Is the toy box still there? Don\'t tell me. Yes. Tell me."' }]
  },
  extra: [
    { id: 'u-x-finish', when: { distance: [0, 3] }, text: 'You start to say something about the van, and Wren finishes the sentence, word for word, before you get there.' },
    { id: 'u-x-twice', when: { curious: [1, 10] }, text: '"You keep looking at things twice," Wren says. "You used to do that. Before."' },
    { id: 'u-x-tape', when: {}, text: 'Wren tears the tape with her teeth, because the scissors are always somewhere else.' }
  ],

  opinion: {
    questionnaire: '"Read yours," Wren calls up the ladder. "Mine are the same. I copied. Don\'t tell."',
    mask: '"Is that the mask?" Wren calls up, and then she is quiet for a while. "You wore it for a week after the play," she says. "To dinner. To bed. She thought it was cute."',
    diary: '"She never let anybody touch that," Wren calls up the ladder. "Touch it for me."',
    coats: '"Navy," Wren calls up. "Always navy. You asked for red once. Once."'
  },

  sister: [
    { id: 'u-s-hurt', when: { hurt: [5, 10] }, text: 'Wren has the door half shut again. The box marked WREN is taped closed.' },
    { id: 'u-s-near', when: { distance: [0, 3] }, text: 'Wren is sitting at the vanity with her back to the mirror when you come in. She gets up and gives you the stool without a word.' },
    { id: 'u-s-pack', when: {}, text: 'Wren has packed almost everything. She sits on the floor among the boxes with her knees up, reading the back of the pony game.' }
  ],

  hollow: [
    { id: 'u-h-near', when: { distance: [0, 3] }, text: 'WREN: I SWAPPED COATS WITH SOMEBODY ONCE. I CAN\'T REMEMBER WHO ENDED UP WITH WHICH.' },
    { id: 'u-h-far', when: { distance: [8, 10] }, text: 'WREN: I\'LL WAIT AT THE GATE. SCHOOLS GIVE ME THE CREEPS.' },
    { id: 'u-h-hurt', when: { hurt: [5, 10] }, text: 'WREN: YOU\'LL WORK IT OUT. YOU ALWAYS DO, EVENTUALLY.' },
    { id: 'u-h-tags', when: {}, text: 'WREN: THAT TEACHER HAS BEEN READING THOSE TAGS ALL AFTERNOON. NOBODY IS ANSWERING HER.' }
  ],

  /* Monday, 2 a.m., when she asks the question from the Swapped Coats. */
  deep: [
    { id: 'u-d-near', when: { distance: [0, 3] }, hard: true, text: '"When nobody is naming me?" Wren turns her cup until the handle points at you. "Then I\'m whoever you are when you stop holding your breath. I\'ve been waiting a long time for you to breathe out."' },
    { id: 'u-d-far', when: { distance: [7, 10] }, hard: true, text: '"Somebody with a bag by the door," Wren says. "Somebody who doesn\'t wait in kitchens. I could be her. I could go and be her tomorrow."' },
    { id: 'u-d-curious', when: { curious: [2, 10] }, hard: false, text: '"Curious," Wren says, and smiles as if it stings a little. "That\'s new. That\'s you, actually. I\'ve been the curious one for twenty years."' },
    { id: 'u-d-hurt', when: { hurt: [6, 10] }, hard: false, text: '"Tired," Wren says. "That\'s who. Ask me again when you mean it."' },
    { id: 'u-d-quiz', when: {}, hard: false, text: '"The girl in the questionnaire," Wren says. "The one who answered everything except what she wanted to be. I always thought she\'d come back and fill it in."' }
  ],
  /* Monday, 2 a.m., when she doesn't ask. */
  plain: [
    { id: 'u-k-answered', when: { answered: [2, 10] }, text: '"You talked back to them today," Wren says. "The thoughts. I heard you through the ceiling. You were nice to them."' },
    { id: 'u-k-last', when: {}, text: '"Last kettle," Wren says. "Tomorrow they take the stove."' }
  ],
  close: [
    { id: 'u-c-both', when: { distance: [0, 3] }, text: 'You both reach for the light switch, and your hands arrive at the same time.' },
    { id: 'u-c-hurt', when: { hurt: [7, 10] }, text: 'Wren goes up the stairs ahead of you without saying good night.' },
    { id: 'u-c-close', when: { closeness: [8, 10] }, text: '"One more day," Wren says, and bumps your shoulder on the way past. "Then we see."' },
    { id: 'u-c-sleep', when: {}, text: '"Sleep," Wren says. "The van doesn\'t care if you\'re tired. I do."' }
  ]
};

/* Player Two: Saturday's scenes, from the morning coffee to the second lock. Content only.
   Lines with a voice field are other people speaking. Only the neighbor and her brother ever use the old name or the wrong word for her,
   and only in their own dialogue. */
'use strict';

module.exports = {
  DAY: { hours: 9, start: 9 * 60, neighborAt: 3, callAt: 6, wrenSister: 4 },

  friEnd: { label: 'CONTINUE' },

  morning: {
    stamp: 'SATURDAY · 07:30', heading: 'Coffee',
    kitchen: 'Wren is at the counter, wiping a counter nobody used. Two mugs. She pours yours without asking how you take it, and gets it right.',
    laundry: 'Wren has set the coffee maker on top of the dryer in the laundry room and plugged it in beside the detergent. Two mugs. She pours yours without a word about the kitchen door.',
    choices: {
      drink: { label: 'Drink it with her', text: 'You lean on the counter beside her and drink it while it\'s too hot. Neither of you says anything for a whole cup.', fx: { closeness: 1 } },
      take: { label: 'Take it upstairs', text: 'You take the mug and go. Behind you, the cloth starts moving over the counter again, slower.', fx: { hurt: 1, distance: 1 } }
    },
    rules: [
      'Saturday has nine hours of daylight. Upstairs is open.',
      'Wren keeps her own day. In the morning she stays at your side. In the afternoon she packs in her room.'
    ]
  },

  stop: { label: 'Stop for the day', text: 'You stop. You leave the rest of the daylight to the house.' },

  neighbor: {
    stamp: 'SATURDAY · 12:00', heading: 'A casserole',
    knock: 'Someone knocks on the back door, which nobody but family uses, and you go down to answer it. It\'s the neighbor from two doors down, holding a casserole under a dish towel. She has known this house for thirty years and has never been past the laundry room.',
    knockFront: 'Someone knocks on the planks over the front door, since the back way is shut, and you go down to answer it. It\'s the neighbor from two doors down, holding a casserole under a dish towel, talking to you through the gap.',
    line: '"I\'m so sorry, hon. I brought this. And how\'s your mother\'s boy holding up? You managing all alone in there?"',
    wren: 'Wren leans in the doorway behind you with her arms folded, close enough to touch. The neighbor talks past her shoulder the whole time.',
    full: [
      { id: 'notalone', label: 'Say: "I\'m not alone."', say: '"I\'m not alone," you say.', fx: { closeness: 1, distance: -1 },
        reply: 'The neighbor smiles and glances toward the window. "Well, good. That\'s good." Behind you, Wren lets out a breath.' },
      { id: 'managing', label: 'Say: "I\'m managing."', say: '"I\'m managing," you say.', fx: { distance: 1 },
        reply: '"Course you are," the neighbor says. "You were always the quiet one."' },
      { id: 'dish', label: 'Take the dish and thank her', fx: {},
        reply: 'You take the dish. It\'s still warm through the towel. "Thank you," you say, and she pats your arm twice, and goes.' }
    ],
    short: [
      { id: 'thanks', label: 'Say: "Thanks."', say: '"Thanks."', fx: {},
        reply: 'She hands you the dish. It\'s still warm through the towel.' },
      { id: 'nothing', label: 'Say nothing', fx: { distance: 1 },
        reply: 'You say nothing. She fills the quiet herself, about the van and the weather and your mother\'s roses, and then she\'s gone.' }
    ],
    card: 'The neighbor · "all alone"'
  },

  call: {
    stamp: 'SATURDAY · 15:00', heading: 'Your brother calls',
    ring: 'Your phone buzzes in your pocket. Your brother. He never calls.',
    hello: '"Hey, {old}. It\'s me."',
    crackle: 'The signal breaks up over the old name, the way it always seems to.',
    rest: '"You doing okay in there? Look, take whatever you want. I don\'t need anything. Mom\'s room was always a mess. Don\'t kill yourself on it."',
    full: [
      { id: 'wren', label: 'Ask him about Wren', say: '"Is Wren..." you start.', fx: { closeness: 1, hope: 1 },
        reply: 'The line fills with static, a long rush like the sea. When it clears, there\'s nobody there.', card: 'The call · static where Wren should be' },
      { id: 'keep', label: 'Ask if he wants anything kept', say: '"Do you want anything?" you ask.', fx: {},
        reply: '"The trophies, maybe," he says after a while. "If they fit. Don\'t go out of your way."', card: 'The call · the trophies, if they fit' },
      { id: 'fine', label: 'Tell him you\'re fine', say: '"I\'m fine," you say.', fx: { distance: 1 },
        reply: '"Good," he says. "Good." Neither of you hangs up for a while.', card: 'The call · good, good' }
    ],
    short: [
      { id: 'yeah', label: 'Say: "Yeah."', say: '"Yeah," you say.', fx: {},
        reply: 'He talks about the traffic where he is, and you listen to the sound of a kitchen that isn\'t this one.', card: 'The call · a different kitchen' },
      { id: 'silent', label: 'Say nothing', fx: { distance: 1 },
        reply: 'You say nothing. He says the old name once more, the line crackles over it, and he says he\'ll let you go.', card: 'The call · the old name, crackling' }
    ]
  },

  evening: {
    stamp: 'SATURDAY · 18:00', heading: 'The evening',
    den: 'Wren is on the couch in the den with the second handheld, the sound off, her face lit green by its little screen. The TV is on with nobody watching it.',
    step: 'Wren is sitting on the back step with the second handheld, the sound off, her face lit green by its little screen. Behind the locked den door, the TV laughs at nothing.',
    choices: {
      quiet: { label: 'Turn the TV off and sit in the quiet with her', step: 'Sit beside her on the step',
        text: 'You turn the TV off. The room goes the color of the street outside. You sit at the other end of the couch, and after a while Wren tilts her screen so you can see it too.',
        stepText: 'You sit down beside her on the step. The dog run is empty, and the pond out back is a dark coin in the grass. She tilts her screen so you can see it too.',
        fx: { closeness: 1, distance: -1 } },
      watch: { label: 'Watch the sitcom beside her',
        text: 'You sit down and watch the family in the bright kitchen. Wren laughs a beat after the audience every time, on purpose, until you laugh too.',
        fx: { closeness: 1, distance: 1 } },
      early: { label: 'Go up early',
        text: 'You say good night from the doorway. Wren says it back without looking up from the little screen.',
        fx: { hurt: 1, distance: 1 } }
    },
    warn: 'Somewhere in the house, in {the}, a latch tries itself against the strike plate and holds.',
    hurtSkip: 'You never went to her room this afternoon. She doesn\'t mention it.'
  },

  sleep: {
    lines: 'Both screens go dark together. You fall asleep with the handhelds on your chest again.',
    plain: 'You sleep, and if you dream, it doesn\'t stay.'
  },

  night: {
    stamp: 'SUNDAY · 02:00', heading: 'The kettle again',
    wake: 'The kettle again. Downstairs, two cups set down, one and then the other.',
    kitchen: 'Wren is at the stove with the sleeves of her sweatshirt over her hands. The steam stands up straight in the cold kitchen.',
    laundry: 'Wren has the kettle on top of the dryer, plugged in beside the detergent. The steam stands up straight in the cold room.',
    choices: {
      sit: { label: 'Sit down across from her', text: 'You sit. She slides a cup across without asking.', fx: { closeness: 1 } },
      leave: { label: 'Go back upstairs', text: 'You turn back toward the stairs. "Again," Wren says to the kettle. Only that.', fx: { hurt: 2, distance: 1, closeness: -1 } }
    },
    reply: {
      full: [
        { id: 'more', label: 'Say: "Tell me more."', say: '"Tell me more," you say.', fx: { closeness: 1, distance: -1 } },
        { id: 'late', label: 'Say: "It\'s late."', say: '"It\'s late," you say.', fx: { distance: 1 } },
        { id: 'hush', label: 'Say nothing', fx: { distance: 1 } }
      ],
      short: [
        { id: 'mhm', label: 'Say: "Mm-hm."', say: '"Mm-hm."', fx: {} },
        { id: 'hush', label: 'Say nothing', fx: { distance: 1 } }
      ],
      hush: 'You say nothing. Wren turns her cup around and around by the handle.'
    },
    bed: { label: 'Go back to bed' },
    slept: 'You climb the fourteen stairs and sleep until the light comes in through the blinds.',
    sleptAlone: 'You climb the fourteen stairs. Below you, a cup goes into the sink, and then a second one, gently.'
  },

  sunday: {
    stamp: 'SUNDAY · 07:12', heading: 'The second lock',
    note: 'On the door, taped at eye level, a sheet of paper in capitals that look like your mother\'s: {note}',
    look: 'You look at it for a long time. Something about the way the E\'s are made.',
    lens: { label: 'Hold the keeper\'s lens up to the note',
      text: 'Through the keeper\'s lens the capitals loosen, and under them runs a smaller hand, slanted to the right, in pencil, pressed hard.',
      card: 'Second note · a smaller hand underneath' },
    lensFri: { label: 'Hold the lens up to Friday\'s note',
      text: 'Through the lens, Friday\'s note stays what it was: upright capitals in pen, each one pressed once and hard.' },
    go: { label: 'CONTINUE' },
    question: 'A second question opens on the case board: Who locked the doors?',
    beep: 'Upstairs, the second handheld chimes once, asking for the first.',
    end: 'CONTINUE? FILE 1 · 98%'
  }
};

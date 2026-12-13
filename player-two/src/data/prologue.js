/* Player Two: the prologue, twenty years ago. Content only.
   Tokens: {name} is the name the player types, {NAME} is the same in capitals. */
'use strict';

module.exports = {
  title: {
    stamp: 'SAVE SLOT 01',
    heading: 'Lantern Hollow',
    lines: [
      ['p', 'A cartridge clicks home. The screen fills with a harbor at dusk, a lighthouse turning, and two detectives at the end of a pier. A boy in a school cap stands in front with his notebook open. A step behind him, a girl holds a lantern up to the dark.'],
      ['p', 'Beside you on the carpet, a second handheld chimes. The little green link light comes on between them.'],
      ['hh', 'LANTERN HOLLOW · PRESS START']
    ]
  },

  name: {
    stamp: 'NEW FILE',
    heading: 'Player 1',
    lines: [
      ['p', 'Wren has already typed her name on the second handheld. She turns her screen so you can see it: WREN, with a little lantern drawn after it in the last space.'],
      ['hh', 'PLAYER 1, ENTER NAME']
    ],
    empty: 'The cursor blinks in the empty box. The game waits.',
    after: [
      ['hh', 'HELLO, {NAME}.'],
      ['p', 'The detective on your screen lifts her lantern, as if she heard.']
    ]
  },

  quiz: {
    stamp: 'FILE 01',
    heading: 'A few questions',
    intro: 'Before the town lets you in, it wants to know you. Wren answered hers last week. She pretends to watch her own screen while you answer yours.',
    questions: [
      { key: 'animal', ask: 'FAVORITE ANIMAL?', options: [
        { label: 'FOX', value: 'FOX', text: 'Wren nods once, as if you passed a test she set years ago.' },
        { label: 'CAT', value: 'CAT', text: 'Wren says cats are allowed, but the fox will be jealous.' },
        { label: 'TURTLE', value: 'TURTLE', text: 'Wren says turtles are the smartest, because they bring their house with them.' }
      ] },
      { key: 'grow', ask: 'WHAT DO YOU WANT TO BE WHEN YOU GROW UP?', options: [
        { label: '[Leave it blank]', value: '', text: 'The cursor blinks in the empty box. You press A, and the game accepts it.' },
        { label: '[Type something, then hold DELETE]', value: '', text: 'You type three letters. You hold DELETE until the box is empty again. The game accepts that too.' }
      ] },
      { key: 'friend', ask: 'WHO IS YOUR BEST FRIEND?', options: [
        { label: 'WREN', value: 'WREN', text: 'Wren keeps her eyes on her screen. The tips of her ears go red.' },
        { label: '[Leave it blank]', value: 'WREN', text: 'Wren leans over and types it on your screen herself: WREN. She doesn\'t say a word about it.' }
      ] },
      { key: 'afraid', ask: 'WHAT ARE YOU AFRAID OF?', options: [
        { label: 'THE DARK GLASS DOOR', value: 'THE DARK GLASS DOOR', text: 'Downstairs, the glass back door holds the yard and the dark. You keep your eyes on the screen.' },
        { label: 'NOTHING', value: 'NOTHING', text: 'The game accepts NOTHING. It has no way to check.' },
        { label: '[Leave it blank]', value: '', text: 'The box stays empty. Downstairs, the glass back door holds the yard and the dark, the way it does every night.' }
      ] },
      { key: 'live', ask: 'IF YOU COULD LIVE ANYWHERE?', options: [
        { label: 'HERE, IN LANTERN HOLLOW', value: 'HERE, IN LANTERN HOLLOW', text: 'On the title screen behind the questions, the lighthouse turns once.' },
        { label: 'FAR AWAY', value: 'FAR AWAY', text: 'The game writes FAR AWAY in small capitals and files it.' },
        { label: '[Leave it blank]', value: '', text: 'You leave it blank. The lighthouse keeps turning.' }
      ] }
    ],
    done: 'THANK YOU, DETECTIVE. YOUR FIRST CASE IS WAITING.'
  },

  hedge: {
    stamp: 'TWENTY YEARS AGO',
    heading: 'The fox in the hedge',
    open: [
      ['p', 'Lantern Hollow at night: a lane, a fence, and a hedge as dark as a coat. A red ear sticks out beneath the leaves. Each time your detective takes a step, the ear folds flat.'],
      ['p', 'On the other screen, Wren\'s detective waits at the end of the lane with her hands behind her back.']
    ],
    reach: [
      'The ear vanishes. Wren slides the volume down on her handheld. "Listen. You can hear it breathing."',
      'Your detective\'s hand comes back with a fistful of leaves. Something small and quick backs deeper into the hedge.',
      'You stop halfway. Your thumb hovers over the button, and stays there.'
    ],
    call: [
      '"Here, fox." The words come out of the tiny speaker as three beeps. The ear turns toward the sound and stays where it is.',
      'You call again. Wren shakes her head without looking up. "It knows you\'re there. That\'s the problem."'
    ],
    lantern: 'Your detective sets the lantern down on the path. It throws a round pool of light, and the dark under the hedge looks less deep.',
    sit: 'On her screen, Wren sits down on the path and leaves the fox a way out. You walk your detective over and sit her down too.',
    wait: [
      'You wait. Wren waits. The handhelds hum in your laps.',
      'A nose comes out of the leaves, then a whisker, then nothing for a while. You keep waiting.',
      'Downstairs, the dishwasher changes cycles. Neither of you moves.',
      'Wren hums the town music under her breath, two bars, over and over, quiet enough for a fox.'
    ],
    out: [
      ['p', 'The fox puts one paw into the light. Then the rest of it comes, thin and careful, with a burr caught in its coat. It sniffs your detective\'s sleeve and decides something.'],
      ['hh', 'CASE CLOSED · THE FOX IN THE HEDGE'],
      ['hh', 'THE FOX WILL FOLLOW YOU NOW.'],
      ['p', 'Downstairs a door opens. Your mother calls up the stairs. The name she calls goes into the crackle of the little speaker, and you let it.'],
      ['p', 'Your thumb is still on the button when the screen goes black. Wren\'s goes black at the same moment.']
    ]
  }
};

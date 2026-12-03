/* Player Two: Sunday's scenes, from waking under the hatch to the third lock before dawn on Monday. Content only.
   Nobody misgenders her on Sunday: the neighbor and her brother don't speak, and the estate agent's text uses no name. */
'use strict';

module.exports = {
  DAY: { hours: 9, start: 9 * 60, agentAt: 3, wrenSister: 5 },

  satEnd: { label: 'CONTINUE' },

  morning: {
    stamp: 'SUNDAY · 07:30', heading: 'Under the hatch',
    wake: 'You wake on the floor of your old room, under the hatch. Sometime in the night it dropped open, and a folding ladder hangs down into the room, its feet a hand\'s width off the carpet. Warm, dusty air comes down it.',
    kitchen: 'Downstairs, Wren has the coffee going. She has found the good mugs, the ones with the gold rims, and set two out.',
    laundry: 'Downstairs, Wren has the coffee going on top of the dryer again. She has found the good mugs, the ones with the gold rims, and set them on the folding shelf.',
    choices: {
      drink: { label: 'Drink it with her', text: 'You drink it standing side by side, looking at the yard. The pond out back has a skin of leaves on it.', fx: { closeness: 1 } },
      take: { label: 'Take it up to the attic', text: 'You take the mug toward the stairs. Behind you, Wren pours hers back into the pot.', fx: { hurt: 1, distance: 1 } }
    },
    rules: [
      'Sunday has nine hours of daylight. The attic is open.',
      'Some thoughts can be answered now. Answering takes an hour.',
      'Some things reward a closer look. Looking closer costs nothing, and a loud room hides it.'
    ],
    heavy: 'It is a heavy morning. Getting started on anything will take longer than it should.',
    heavyCost: 'It takes you two hours to start.'
  },

  stop: { label: 'Stop for the day', text: 'You stop. Whatever is left, the van can have.' },

  agent: 'Your phone buzzes. A text from the estate agent, with no name in it: Van confirmed for Monday at 9. Please leave all keys in the laundry room.',

  attic: { first: 'Wren stops at the foot of the ladder. "Not up there," she says. "Spiders. Also her. She went up there when she was angry." She stays at the bottom and calls her questions up to you instead.' },

  sister: { early: 'The vanity is the only thing in the room still set up. It can wait until later in the day.' },

  note2: {
    label: 'Answer the note on the {short} door',
    text: 'You go and stand at the {short} door and read the note again: {note}',
    then: 'Then you answer it, out loud and quietly, the way the detective talks to something frightened.',
    open: 'The tape lets go of one corner, then the other. The note comes down into your hand, and the door swings open an inch.',
    card: 'The second note · answered, and the door opened'
  },

  evening: {
    stamp: 'SUNDAY · 18:00', heading: 'The case board',
    den: 'Wren is on the couch in the den with the second handheld and the sound off. She has your case board open on her screen, every card you have found laid out in rows.',
    step: 'Wren is on the back step with the second handheld and the sound off. She has your case board open on her screen, every card you have found laid out in rows.',
    choices: {
      board: { label: 'Look at the case board with her', step: 'Sit beside her and look at the board',
        text: 'You sit down beside her, and she tilts the screen so you can both see. She points at cards without touching the glass, one, then another, the way you would point out a constellation.',
        fx: { closeness: 1, distance: -1 } },
      play: { label: 'Play your own handheld beside her',
        text: 'You get your handheld and sit at the other end. For an hour the only sound is two thumbs on two sets of buttons, slightly out of time.',
        fx: { closeness: 1 } },
      early: { label: 'Go up early',
        text: 'You say good night from the doorway. "Sure," Wren says to the screen.',
        fx: { hurt: 1, distance: 1 } }
    },
    question: 'A third question opens on the case board: Who is Wren?',
    wrenSays: '"You have to say who she is," Wren says, without looking up. "I can\'t say it for you."',
    warn: 'Somewhere in the house, in {the}, a latch tries itself against the strike plate, and holds.',
    hurtSkip: 'You never went up to her room today. Wren doesn\'t bring it up, and you notice her not bringing it up.'
  },

  sleep: { lines: 'Both screens go dark together. You fall asleep in your clothes on top of the quilt, and you dream.' },

  dream: {
    stamp: 'SUNDAY NIGHT', heading: 'Two doors',
    lines: [
      ['p', 'You are walking the upstairs hall, and it is longer than it should be. Between your brother\'s door and the sister\'s door stand two doors that were never there, plain and grey, like the ones in a train station or a school, each with a little figure on a metal plate. One figure wears trousers. The other wears a skirt.'],
      ['p', 'Nobody else is in the hall. Nobody is waiting for you to choose. You have chosen without looking up ten thousand times, and here, for once, you can take as long as you like.']
    ],
    choices: {
      skirt: { label: 'Go through the door with the skirt',
        text: 'The door opens on an ordinary room: a row of sinks, a hand dryer, a window of frosted glass with morning behind it. A woman at the far sink is fixing her hair. She glances over the way anyone glances at anyone, and goes back to her hair. You wash your hands. The water runs warm on the first try. Nobody looks twice. You dry your hands and stand there a while, because you can.',
        fx: { distance: -1, hope: 1 } },
      trousers: { label: 'Go through the door with the trousers',
        text: 'You push the door you always push. Inside it is the same as every one you have ever walked into: the tiles, the hum of the light, eyes down, done fast, out. You know the whole routine by heart. Your hands do it without you. Back in the hall, the other door is still there.',
        fx: {} },
      hall: { label: 'Stay in the hall',
        text: 'You stay in the hall, between the two doors. After a while Wren comes up the stairs in her socks and stands beside you, shoulder to shoulder, looking at the doors with you. "You don\'t have to pick tonight," she says. "They\'ll still be here."',
        fx: { closeness: 1 } }
    },
    wake: 'The hall folds up like a map. You wake to the kettle.'
  },

  night: {
    stamp: 'MONDAY · 02:00', heading: 'The kettle, the last time',
    kitchen: 'Wren is at the stove with both hands around a cup she hasn\'t filled yet. The window over the sink is black, and the two of you are in it.',
    laundry: 'Wren is sitting on the dryer with the kettle beside her, swinging her heels against the door. The window is black, and the two of you are in it.',
    choices: {
      sit: { label: 'Sit down across from her', text: 'You sit. She fills both cups, and pushes yours across, and keeps her hands around hers.', fx: { closeness: 1 } },
      leave: { label: 'Go back upstairs', text: 'You turn back toward the stairs. Wren doesn\'t say anything this time. The kettle clicks off by itself.', fx: { hurt: 2, distance: 1, closeness: -1 } }
    },
    ask: {
      full: [
        { id: 'ask', label: 'Ask her: "Who are you when nobody is naming you?"', say: '"Who are you," you ask her, "when nobody is naming you?"', asks: true, fx: { distance: -1 } },
        { id: 'day', label: 'Say: "Long day."', say: '"Long day," you say.', fx: {} },
        { id: 'hush', label: 'Say nothing', fx: { distance: 1 } }
      ],
      short: [
        { id: 'who', label: 'Say: "Who are you?"', say: '"Who are you?"', asks: true, fx: {} },
        { id: 'hush', label: 'Say nothing', fx: { distance: 1 } }
      ],
      hush: 'You say nothing. Wren blows across her cup and watches the steam bend.'
    },
    bed: { label: 'Go back to bed' },
    slept: 'You climb the fourteen stairs. You don\'t sleep, quite. You lie there and listen to the house getting ready for morning.',
    sleptAlone: 'You climb the fourteen stairs. Below you, one cup goes into the sink, and the other stays on the table, full.'
  },

  lock3: {
    stamp: 'MONDAY · 04:30', heading: 'The third lock',
    freed: 'The door you answered yesterday still stands open an inch.',
    note: 'On the door, taped at eye level, in capitals that look like your mother\'s: {note}',
    know: 'You know the E\'s now.',
    lens: { label: 'Hold the keeper\'s lens up to the note',
      text: 'Through the keeper\'s lens the capitals let go of their shape, and the hand underneath shows plainly: smaller, slanted to the right, pressed so hard the pencil tore the paper on the last letter.',
      card: 'Third note · your hand, pressed through' },
    garage: 'Downstairs, in the garage, KEEP OUT has slipped off its nail and lies face down on the concrete. The ladder to the garage attic is down.',
    go: { label: 'CONTINUE' },
    left: 'The van comes at nine. ',
    beep: 'Upstairs, both handhelds are on, and the link light between them is green and steady.',
    end: 'CONTINUE? FILE 1 · 99%'
  },

  /* The questionnaire, answered again at 34. Her answers at 14 come from the prologue. */
  quiz: {
    name: { ask: 'WHAT\'S YOUR NAME? · AT 14: {NAME}',
      text: 'At fourteen you wrote it without stopping. At thirty-four the pencil stops above the box. You skip it. You\'ll come back to it.' },
    questions: [
      { key: 'animal', ask: 'FAVORITE ANIMAL?',
        full: [{ id: 'fox', label: 'FOX', v: 'FOX' }, { id: 'cat', label: 'CAT', v: 'CAT' }, { id: 'turtle', label: 'TURTLE', v: 'TURTLE' }],
        same: 'You write {v} again, in pen this time, beside the pencil.',
        diff: 'You write {v} beside the old answer. The two of them sit there together, both true.' },
      { key: 'grow', ask: 'WHAT DO YOU WANT TO BE WHEN YOU GROW UP?',
        full: [{ id: 'blank', label: '[Leave it blank]', text: 'You leave it blank again. Twenty years, and the box is the same size.' },
          { id: 'idk', label: 'Write: I DON\'T KNOW YET', curious: 1, text: 'You write I DON\'T KNOW YET. It is the first time anything has been in the box.' }],
        short: [{ id: 'blank', label: '[Leave it blank]', text: 'You leave it blank again. Twenty years, and the box is the same size.' },
          { id: 'mark', label: '[Draw a question mark]', curious: 1, text: 'You draw a question mark, small, in the corner of the box. It is the first mark the box has ever had.' }] },
      { key: 'friend', ask: 'WHO IS YOUR BEST FRIEND?',
        full: [{ id: 'wren', label: 'WREN', text: 'You write WREN. Downstairs, a cupboard door closes, gently.' },
          { id: 'blank', label: '[Leave it blank]', text: 'You leave it blank. When you look back, WREN is written in the box in pencil, leaning the way your letters lean.' }] },
      { key: 'afraid', ask: 'WHAT ARE YOU AFRAID OF?',
        full: [{ id: 'door', label: 'THE DARK GLASS DOOR', text: 'You write THE DARK GLASS DOOR. Some answers keep.' },
          { id: 'seen', label: 'BEING SEEN', curious: 1, fx: { distance: -1 }, text: 'You write BEING SEEN, and look at it, and leave it there.' },
          { id: 'nothing', label: 'NOTHING', text: 'You write NOTHING. The paper has no way to check either.' }],
        short: [{ id: 'nothing', label: 'NOTHING', text: 'You write NOTHING. The paper has no way to check either.' },
          { id: 'blank', label: '[Leave it blank]', text: 'You leave it blank. The pencil leaves a small dent in the box anyway.' }] },
      { key: 'live', ask: 'IF YOU COULD LIVE ANYWHERE?',
        full: [{ id: 'here', label: 'HERE, IN LANTERN HOLLOW', text: 'You write HERE, IN LANTERN HOLLOW, and you smile at it before you can stop yourself.' },
          { id: 'far', label: 'FAR AWAY', text: 'You write FAR AWAY, and think of your apartment, which is far away, and which has never once felt like the answer.' },
          { id: 'name', label: 'SOMEWHERE THEY KNOW MY NAME', curious: 1, fx: { hope: 1 }, text: 'You write SOMEWHERE THEY KNOW MY NAME. Then you look up at the first line, still empty, for a long time.' }],
        short: [{ id: 'far', label: 'FAR AWAY', text: 'You write FAR AWAY, and think of your apartment, which is far away, and which has never once felt like the answer.' },
          { id: 'blank', label: '[Leave it blank]', text: 'You leave it blank. The last line of the page stays empty, the way it was.' }] }
    ],
    blank: '(BLANK)',
    done: 'Two columns now, twenty years apart, in two different pencils.',
    card: 'Questionnaire · two columns, one name missing'
  }
};

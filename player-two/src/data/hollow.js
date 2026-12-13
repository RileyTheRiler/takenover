/* Player Two: Lantern Hollow, the first night. Content only.
   hh lines are the handheld's own screen text. Wren speaks through Player 2's message crawl. */
'use strict';

module.exports = {
  boot: {
    stamp: 'LANTERN HOLLOW', heading: 'Continue?',
    lines: [
      ['p', 'You plug the cable into both handhelds and switch on the first. The second wakes up by itself, the way it always did.'],
      ['hh', 'CONTINUE? FILE 1 · {NAME} · 97%'],
      ['hh', 'PLAYER 1 · THE BOY DETECTIVE · CASES 01-04 CLOSED · NOTEBOOK 214'],
      ['hh', 'PLAYER 2 · THE GIRL WITH THE LANTERN · CASE 01 · THE LANE'],
      ['p', 'You remember the boy. You walked him through every case that spring, quick and correct, the way the booklet showed. The girl you named on the first day never got past the end of the first lane. Tonight the game hands you her lantern.']
    ]
  },

  bridge: {
    stamp: 'CASE FILE 05', heading: 'The bridge',
    lines: [
      ['p', 'Lantern Hollow is quiet. Nobody stands in the bakery door. The harbor cat has left his post on the bollard. Every wall in town carries the same poster, MISSING, and on every one somebody has scratched the girl\'s face down to bare paper.'],
      ['p', 'Outside the school, the boy detective stands where the save left him, cap straight, notebook shut. He waits for a player. Nobody picks him up.'],
      ['p', 'Your detective stands at the near end of the bridge with her lantern up. The river runs black underneath. On the far bank, a second figure waits.'],
      ['p', 'Text crawls up from the bottom of your screen one letter at a time, the way Player 2\'s messages always did.'],
      ['wren', 'WREN: YOU CAME BACK.']
    ]
  },

  /* Her reply. The voice rule decides which set she gets. */
  reply: {
    full: [
      { id: 'did', label: 'Type: YEAH. I DID.', say: 'YOU: YEAH. I DID.', fx: { distance: -1, closeness: 1 } },
      { id: 'weekend', label: 'Type: ONLY FOR THE WEEKEND.', say: 'YOU: ONLY FOR THE WEEKEND.', fx: { distance: 1 } },
      { id: 'silent', label: 'Type nothing', fx: { distance: 1, hurt: 1 } }
    ],
    short: [
      { id: 'short', label: 'Type: YEAH', say: 'YOU: YEAH', fx: {} },
      { id: 'silent', label: 'Type nothing', fx: { distance: 1, hurt: 1 } }
    ],
    silent: 'Your thumbs rest on the buttons. The cursor blinks under her message, and you send nothing back.'
  },

  poster: {
    label: 'Lift the corner of a poster',
    text: 'You lift the corner of the nearest poster. Older posters lie underneath, pasted one over another, dozens deep. On the very first sheet, at the bottom of the stack, there is no girl yet. There is only the outline of a lantern, drawn in before the paste dried.',
    card: 'First poster · a lantern'
  },

  fox: {
    label: 'Follow the fox under the bridge',
    text: 'The fox from the hedge is under the bridge, nosing along the bank as if no time has passed. It digs a pencil stub out of the mud and drops it at your detective\'s feet. The yellow paint is dented with bite marks. They fit the gap between your front teeth.',
    card: 'Pencil stub · your bite marks'
  },

  notebook: {
    label: 'Open the detective\'s notebook',
    lines: [
      ['hh', 'DETECTIVE NOTEBOOK · 214 ENTRIES'],
      ['hh', 'fox doesnt like being looked at. look at the hedge instead'],
      ['hh', 'W says the lighthouse is closed but the light still goes round. so who turns it'],
      ['hh', 'if you stand on the bridge long enough the posters change. W says they dont. they DO'],
      ['hh', 'W if you get to the last case first, wait for me'],
      ['p', 'The spelling is yours. You don\'t remember writing a word of it.']
    ],
    card: 'Notebook · wait for me'
  },

  cross: {
    label: 'Cross to Wren',
    text: 'You walk your detective over the bridge. Wren\'s detective doesn\'t come to meet you, and doesn\'t step back. Up close, her lantern has gone out. Yours is enough for both of them.',
    open: [
      ['hh', 'CASE 05 · THE MISSING GIRL'],
      ['wren', 'WREN: THIS IS THE LAST ONE. I SAVED IT.'],
      ['sys', 'The case board is open. First question: When did the missing girl disappear?']
    ],
    question: 'When did the missing girl disappear?'
  },

  save: {
    label: 'Save and switch off',
    lines: [
      ['hh', 'SAVING. DO NOT TURN OFF THE POWER.'],
      ['p', 'Both screens go dark together. You lie down on the mattress with the handhelds on your chest, the cable still joining them, and some time after one you sleep.']
    ]
  }
};

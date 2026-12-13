/* Player Two: Lantern Hollow, the second night. The Lighthouse Keeper. Content only. */
'use strict';

module.exports = {
  boot: {
    stamp: 'LANTERN HOLLOW', heading: 'Continue?',
    lines: [
      ['p', 'Upstairs, the second handheld is already on, waiting on the mattress with its link light glowing. You plug the cable into yours.'],
      ['hh', 'CONTINUE? FILE 1 · {NAME} · 97% · CASE FILE 06']
    ]
  },
  keeper: {
    stamp: 'CASE FILE 06', heading: 'The lighthouse keeper',
    lines: [
      ['p', 'The harbor road at dusk. The lighthouse stands at the end of it, with the keeper\'s cottage leaning on its foot. In the middle of the road a small old woman in a long coat holds up one hand, and every cart in town has stopped for her. She is carrying a turtle across with both arms, slowly.'],
      ['p', 'At the foot of the harbor road the boy detective stands by a lamppost with his notebook shut. The carts roll around him. He never stopped for anything.'],
      ['p', 'A moth cocoon hangs from the lighthouse rail, papery and still, the way it hangs every night.']
    ]
  },
  turtle: { label: 'Help her with the turtle',
    text: 'Your detective walks out and takes the other side of the shell. The keeper doesn\'t look at you. Together you carry the turtle past the stopped carts, around the cottage, to a pond out back where the reeds grow thick. She sets it down in the shallows. Then she goes inside and shuts the door.' },
  rules: { label: 'Read the rules on her stairs',
    lines: [
      ['hh', 'NO VISITORS.'],
      ['hh', 'WIPE YOUR FEET ANYWAY.'],
      ['hh', 'LAMP OFF AT TEN.'],
      ['hh', 'DO NOT KNOCK TWICE.'],
      ['p', 'One rule on every stair, in capitals, all the way up to the door.']
    ] },
  noa: { label: 'Ask Noa about the keeper',
    lines: [
      ['p', 'Noa is up on the gallery wiping salt off the lens-room glass. She talks without turning around.'],
      ['hh', 'NOA: SHE CAME HERE FOR A WARM SEA. THIS ONE ISN\'T WARM. SHE STAYED ANYWAY.']
    ] },
  knock: [
    { label: 'Knock on her door', text: 'You knock once. Inside, something stops moving.' },
    { label: 'Knock again', text: 'You knock again. High above you, the lamp at the top of the lighthouse goes out.' }
  ],
  lantern: { label: 'Set your lantern on her top step',
    text: 'Your detective sets the lantern on the top stair, beside NO VISITORS, and steps back down to the road.' },
  wait: [
    'You wait. The carts start moving again behind you, one at a time.',
    'You wait. Behind the door, a chair creaks, and a kettle goes on.',
    'You wait. The tide comes in under the pier with a sound like someone breathing out.',
    'You wait. On the gallery, Noa stops wiping the glass and watches the door with you.'
  ],
  waitLabel: 'Wait',
  solved: [
    ['p', 'The door opens the width of a hand. The keeper doesn\'t come out. Her hand does, and it sets a brass lens on the top stair beside your lantern, and draws back in. The door stays open that wide.'],
    ['hh', 'CASE CLOSED · THE LIGHTHOUSE KEEPER'],
    ['hh', 'YOU HAVE THE KEEPER\'S LENS. IT SHOWS WHAT SOMEONE TRIED TO ERASE.']
  ],
  card: 'Keeper\'s lens · it shows what was erased',
  save: { label: 'Save and switch off' }
};

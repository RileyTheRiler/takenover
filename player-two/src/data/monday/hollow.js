/* Player Two: Lantern Hollow, night four. The Locked Garden: a walled garden locked from the inside,
   and the gardener holds the key herself. Patience, the truth from outside, and waiting open it. Content only. */
'use strict';

module.exports = {
  boot: { lines: [
    ['p', 'You plug the cable into both handhelds. Wren\'s screen lights a second after yours, the link light green between them.'],
    ['hh', 'NIGHT 4 · THE LOCKED GARDEN']
  ] },
  garden: {
    stamp: 'LANTERN HOLLOW · NIGHT 4', heading: 'The Locked Garden',
    lines: [
      ['p', 'Before dawn in Lantern Hollow. Behind the school, past the harbor road, a garden wall runs higher than the detective can reach, old brick with moss in the joints. Roses look over the top of it. The gate is green iron, and it is locked from the inside.'],
      ['p', 'Through the bars you can see the gardener: a girl in a big straw hat, kneeling in a bed of something blue, working the soil with her fingers. She doesn\'t look up. A key hangs on a string around her neck.'],
      ['p', 'The boy detective isn\'t in the garden lane. On the town map he is a small figure by the school door, in his cap, facing the sea.']
    ],
    cocoon: 'Over the wall, far off, the lighthouse rail catches the first grey light. The cocoon on it has a split along its back.'
  },
  gate: { label: 'Try the gate',
    text: 'The detective takes hold of the bars and pulls. The gate gives a quarter inch and stops against its lock. In the garden, the girl\'s fingers go still in the soil until you let go.' },
  sign: { label: 'Read the sign on the gate', card: 'Garden gate · I AM FINE, in careful letters',
    text: 'A board is wired to the gate, painted by someone small who took a long time over every letter: PRIVATE. NO VISITORS. I AM FINE.' },
  gap: { label: 'Squeeze through the gap in the wall',
    text: 'Where the wall meets the hedge, a brick has fallen out and left a gap. The detective turns sideways, then the other way, then tries it lantern first. The gap is narrower than any girl. You stop trying to fit.' },
  fox: { label: 'Send the fox along the wall', card: 'Seed packet · BLUE, the fox found it',
    text: 'The fox trots the whole length of the wall and comes back with something in its mouth: a seed packet, faded, with BLUE on it in the same careful letters. It drops the packet at the gate. The girl in the hat looks at it for a long moment.' },
  sit: { label: 'Sit down against the wall',
    text: 'The detective sets the lantern down and sits with her back against the brick, facing out, the way you sit beside someone on a step. On the other side of the wall, the trowel stops.' },
  tell: { label: 'Tell her what\'s out here',
    text: 'So you tell her, through the brick. The bakery opens at six, and Calliope burns the first tray every day. Soraya\'s radio picks up ships. Hadley has named a gull. Noa keeps the lamp. The turtle got across the road again. Nobody out here is waiting for her to be anything. They would only like to know she\'s all right.' },
  waitLabel: 'Wait',
  wait: [
    'You wait. The roses move. On Wren\'s screen, her little partner sits down against the wall too, a few bricks along.',
    'You wait longer. Behind the wall, footsteps on gravel come closer, and stop, and come closer.'
  ],
  solved: [
    ['p', 'The lock turns from the inside. The gate stays shut. Instead the key slides out under it on its string, across the flagstones, and stops against the detective\'s boot.'],
    ['p', '"For the other gates," the girl says through the bars. Her hat hides her face. "I can open this one myself. I always could. I only wanted to know somebody would sit there."'],
    ['hh', 'YOU FOUND: THE GARDEN KEY. IT OPENS ANY LOCK SHE WROTE.']
  ],
  card: 'The garden key · it opens any lock she wrote',
  save: { label: 'Save and climb down',
    lines: 'The save chime plays on both handhelds, a half step apart. You climb down the ladder with the handheld in your pocket, and in your hand, heavier than it has any right to be, a small iron key on a string.' }
};

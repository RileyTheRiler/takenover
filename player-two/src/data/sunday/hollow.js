/* Player Two: Lantern Hollow, the third night. The Swapped Coats. Content only. */
'use strict';

module.exports = {
  boot: {
    lines: [
      ['p', 'Upstairs, the second handheld is waiting on the mattress again, its link light already green. You plug the cable into yours.'],
      ['hh', 'CONTINUE? FILE 1 · {NAME} · 98% · CASE FILE 07']
    ]
  },
  coats: {
    stamp: 'CASE FILE 07', heading: 'The swapped coats',
    lines: [
      ['p', 'The schoolyard at the top of the town, after the last bell. Two girls stand by the gate in coats that don\'t fit them: Hadley in a red coat with the sleeves past her fingers, Soraya in a green one that won\'t button. Their teacher reads the name tag inside each collar and calls each girl by it. Neither girl answers.'],
      ['hh', 'TEACHER: PUT YOUR OWN COATS ON, GIRLS. IT\'S GETTING DARK.'],
      ['p', 'They have been standing there since the bell. Down the hill, the lighthouse comes on.'],
      ['p', 'By the school door the boy detective waits in his blazer, which fits him perfectly. Nobody asks him whose it is.']
    ],
    cocoon: 'Far off on the lighthouse rail, the cocoon shifts once in the wind.'
  },
  tags: { label: 'Read the name tags',
    text: 'The tags are sewn in by hand. The red coat says SORAYA. The green coat says HADLEY. The girl in the red coat keeps her chin up, as if she is waiting to be asked something else.' },
  teacher: { label: 'Ask the teacher',
    lines: [
      ['hh', 'TEACHER: THE TAGS DON\'T LIE, DETECTIVE. A COAT KNOWS WHOSE IT IS.'],
      ['p', 'She has been saying it all afternoon. The girls have been hearing it all afternoon.']
    ] },
  fox: { label: 'Let the fox look around', card: 'Swapped Coats · SWAP? YES!!',
    text: 'The fox trots a circle around the girls and noses something out from under the bench: a note folded small. One hand wrote SWAP? and another hand wrote YES!! underneath, pressing so hard the pen went through.' },
  kneel: { label: 'Crouch down to their height',
    text: 'Your detective sets the lantern on the ground and crouches by the gate, lower than the teacher, level with the girls. The girl in the green coat looks at you for the first time.' },
  ask: { label: 'Ask them their names',
    text: 'You don\'t read the tags. You ask. The girl in the red coat looks at the teacher, and down at the coat, and back at you.' },
  wait: [
    'You wait. The teacher opens her mouth, and closes it again.',
    'You wait. Down the hill, the harbor bell rings the half hour.',
    'You wait. The girl in the green coat lets out a breath she has been holding since lunch.'
  ],
  waitLabel: 'Wait',
  solved: [
    ['p', '"Hadley," says the girl in the red coat. "Soraya," says the girl in the green one. "We swapped because we wanted to," Hadley says. "We knew who we were the whole time. You just kept reading the collars."'],
    ['p', 'The teacher looks at the tags, and at the girls, and writes their names on the back of her hand in pen so she won\'t forget.'],
    ['hh', 'CASE CLOSED · THE SWAPPED COATS'],
    ['hh', 'YOU HAVE A NEW QUESTION: WHO ARE YOU WHEN NOBODY IS NAMING YOU?']
  ],
  card: 'Swapped Coats · who are you when nobody is naming you',
  save: { label: 'Save and switch off' }
};

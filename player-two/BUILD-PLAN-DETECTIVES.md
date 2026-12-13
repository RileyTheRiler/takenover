# Build plan: the two detectives

Riley decided on Dec 12, 2026 that the linked handhelds were hers alone. At fourteen she played both sides by herself, and *Lantern Hollow* made her choose which detective to be: the boy or the girl. She kept advancing the boy because that felt necessary, and the girl, whose path was harder, stood to the side. The Missing Girl is that girl, and she solves the final case.

This plan works that into weekend v0.6 with as little rewriting as the idea allows. Nothing here is built until Riley answers the questions at the end.

## What v0.6 already has

- Her detective on screen is a girl with a lantern, named with the name the player types at fourteen.
- Wren's handheld runs a second girl detective, "her little partner," whose lantern has gone out by Friday.
- The shed drawings show the detective, and behind her "a second girl" with an unlit lantern, labelled PLAYER 2.
- The garage attic holds two clean rectangles in the dust, "the size of two handhelds, a cable's width apart."
- The final question offers four answers: a girl from the town, Wren, the detective, me.

So the girl, the lantern, the doubles, and the second handheld all exist. What's missing is the boy, and the truth that one pair of hands held both.

## Proposed changes (the recommended answers)

1. **The boy detective.** *Lantern Hollow* has two detectives. The game's box and booklet put the boy first. He is neat, capable, and never a villain.
2. **The save file tells the history.** On Friday the chest's save shows FILE 1 at 97%: the boy's notebook holds 214 entries and every case but one closed. The girl stands at the end of the first lane with her lantern, where she has stood since 2006. At 34, for the first time, the player walks the girl. Every *Lantern Hollow* night already says "your detective ... her lantern", so those scenes keep their text, with one added line each where the boy stands in, idle now.
3. **Wren and the girl.** The memory is that Wren played the second handheld. The truth, which comes back in the garage attic as a fourth piece of the night of the split, is that one pair of hands held both: the boy on one screen, the girl on the other. Wren stays never confirmed as real; this piece only shows whose hands were on the buttons.
4. **The name.** The name typed at fourteen stays the girl's name, and stays her true name at the end.
5. **The final question.** "The detective" becomes two answers: "The boy detective" (Unsolved, as "the detective" is now) and "The girl with the lantern", which counts like "Me" for Found and Almost.

## Scope

| Area | Change |
| --- | --- |
| `src/data/prologue.js` | Title: two detectives on the box. Name entry: the girl's slot; a line where the boy waits on the other screen. |
| `src/data/story.js` | The chest: the save screen shows both detectives' progress. |
| `src/data/hollow.js`, Saturday, Sunday and Monday `hollow.js` | One line a night for the idle boy; nothing else moves. |
| `src/data/monday/rooms.js`, `src/monday.js` | A fourth garage attic piece: two handhelds, one pair of hands. It feeds the board like the others. |
| `src/data/monday/scenes.js`, `src/monday.js` | The shed drawings gain the boy, drawn small and stiff and then abandoned. The final question gets five answers. |
| `tests/` | A test that the boy never speaks the old name or misgenders her, a test for the fifth answer in every ending route, and re-recorded fixtures only where text changed on purpose. |

## Questions for Riley

1. Where does the boy show up: in the save file's history, with the player walking the girl for the first time at 34 (recommended), or as a choice the player makes at fourteen in the prologue?
2. Wren and the girl: does Wren's handheld run the girl, with the garage attic showing one pair of hands held both (recommended), or do Wren and the girl stay separate characters?
3. The name typed at fourteen: does it stay the girl's name (recommended), or does it go on the boy, with the girl named only at the end?
4. The final question: split "The detective" into the boy and the girl (recommended), or keep the four answers as they are?

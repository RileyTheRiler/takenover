# Player Two: Friday Night Slice, Build Plan

The first playable slice of *Player Two*: the prologue, Friday night in the house, the first night of *Lantern Hollow*, Wren at 2 a.m., and the first lock on Saturday morning. Target play time: 20 to 30 minutes.

## Sources of truth

| What | Where |
| --- | --- |
| Concept | https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb |
| Story and Systems, plus the Memory bank tab and the symbol lexicon | https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA |
| Bible: rooms, notes, Wren, the family, *Lantern Hollow*, memory fragments | https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb |
| Tone and writing standard | `reference/friday-sketch.html` (Riley's file). Match its prose quality. |
| Engine patterns to reuse | `../src/engine.js` from *The Back of the House* (deterministic, replayable, testable in Node) |

If this plan and the docs disagree, the docs win. Ask Riley before changing a locked decision.

## Locked decisions

- Wren is the protagonist's split-off self, and the game never confirms whether she was real.
- The protagonist is 34 and still closeted at the start.
- Four endings: Found, Almost, Wren goes, Unsolved. Every ending closes on CONTINUE?
- The setting is an unnamed coastal city. The storm stays as the dividing event.
- The deadname is never shown legibly. The narration is in second person and never misgenders her.

## Architecture

- **A web build** in plain HTML, CSS, and JavaScript, single file when built. Same workflow as `takenover`: `src/` holds the code, `build.py` inlines it, `dist/index.html` is the playable build.
- **The engine stays free of the DOM** so tests run in Node. It's deterministic, so any run replays from its list of commands.
- **Content lives in data:** scenes, rooms, notes, thoughts, cards, and Wren's lines, kept in separate data modules. That way the bible can grow without changes to engine code.
- **The art is small pixel scenes** drawn on a canvas, like the sketch. The house uses one palette and *Lantern Hollow* another. Each house room needs its own scene; the sketch reused one room for all of them.

## Scope of the slice

1. **Prologue.** The title screen of *Lantern Hollow*, name entry, and the opening questionnaire at 14. Then the Fox in the Hedge: patience gets the fox out. Her mother calls up the stairs, the name is never shown, and the screen goes black.
2. **Arrival.** It's Friday at 19:10. She comes in through the back door, through the laundry room and its detergent smell. The planks cover the front door.
3. **The ground floor.** Five rooms: the laundry room, the front room and staircase, the kitchen, the den, and the dining room. Each has a note from her mother, an easy act, a hard thing, objects to sort, and at least one thought.
4. **The chest.** It's upstairs in her old room, under the DO NOT note. Opening it means breaking a rule.
5. ***Lantern Hollow*, the first night.** The bridge, the scratched posters, the fox under the bridge, and Wren on the far bank: "You came back."
6. **2 a.m.** Wren is in the kitchen and uses the chosen name. This is the first conversation driven by her variables.
7. **Saturday, 7:12.** One avoided room has locked overnight, under a note in her mother's handwriting: LEAVE THIS ONE FOR ME. The slice ends with CONTINUE?

## Systems in the slice

| System | Rule for this slice |
| --- | --- |
| Hours | Friday evening has 6 hours. Walking is free, and each act costs one hour. |
| Notes and locks | Every room has a note from her mother. Obeying it is the easy act. Breaking it costs an hour and lowers Wren's distance. Each room has pressure from 0 to 10, raised by avoidance. The most avoided room locks overnight. |
| Thoughts | Objects surface thoughts. *Let it stay* costs an hour and eases the room. *Push it down* is free, presses the room, and shows the thought going into the hole in her mother's wall. *Answer it* comes later in the full game; leave a hook for it. |
| Sorting and boxes | Each object can be kept, donated, or thrown out. She has 6 box slots for the whole weekend, and what she keeps is what she leaves with. |
| Wren | Variables: distance 6, closeness 2, hurt 3, hope 4. Use the rules from the bible. Lines come from a pool chosen by those variables, and none repeat. |
| Voice | When a room's pressure is 7 or higher, or a hard subject comes up, her spoken options shrink to one word or silence. |
| Case board | Cards collect from both worlds. Friday's cards: two handhelds worn the same, the pencil stub with her bite marks, the first poster with a lantern, the name tag, and the detergent. One question opens: *When did the missing girl disappear?* |
| Memory fragments | At least 4 Friday fragments from the bible: the detergent, the keys, the name tag, and the laugh track. |
| Autosave and transcript | localStorage autosave by command replay, plus a Copy the transcript button for playtests. |

## Writing rules

- Use second person. Be specific about objects and quiet about feelings, and every feeling lives in one object.
- No em dashes. Avoid "not X, but Y" sentences and other AI writing tells. Use active voice.
- Never explain a symbol. Let repetition teach it.
- Her mother speaks only through notes, objects, and voicemail. She is complicated, and nothing excuses her.
- No body horror, no dysphoria as spectacle, no reveal as a twist, and her true self is never the monster.

## Tests that must pass

- Every path through the slice reaches the Saturday morning screen, with no errors across 3,000 random runs.
- The deadname never appears in any output. Check this with a test that scans all generated text.
- No generated text contains an em dash.
- No line repeats within a run.
- Each of the 5 ground-floor rooms can be the one that locks, depending on what the player does.
- A replay of a recorded command list reproduces its transcript exactly.

## Done means

- `dist/index.html` plays from start to the CONTINUE? screen in 20 to 30 minutes.
- It's published as an artifact, and the link is in the repo README.
- Riley has the link and a short list of what to test.

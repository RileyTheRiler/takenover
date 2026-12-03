# Player Two: Saturday Slice, Build Plan

**Status: approved by Riley on Dec 3, 2026,** with her answers to the six questions recorded at the end.

The second playable slice: Saturday from 07:12 to the second lock on Sunday morning. Upstairs opens, which holds her teenage years. Wren is in the house all day. Her brother calls, a neighbor brings a casserole, and *Lantern Hollow* opens the Lighthouse Keeper. Target play time: 30 to 40 minutes, played straight on from Friday's CONTINUE?.

## Sources of truth

| What | Where |
| --- | --- |
| Concept | https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb |
| Story and Systems, plus the Memory bank tab and the symbol lexicon | https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA |
| Bible: rooms, notes, Wren, the family, *Lantern Hollow*, memory fragments, and the Dec 3 decisions | https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb |
| Tone and writing standard | `reference/friday-sketch.html`, then the Friday slice's own text in `src/data/` |
| Engine | `src/engine.js` and `tests/` from the Friday slice |

If this plan and the docs disagree, the docs win. Ask Riley before changing a locked decision.

## Locked decisions

- Wren is the protagonist's split-off self, and the game never confirms whether she was real.
- The protagonist is 34 and still closeted at the start.
- Four endings: Found, Almost, Wren goes, Unsolved. Every ending closes on CONTINUE?
- The setting is an unnamed coastal city. The storm stays as the dividing event.
- The deadname is never shown legibly. The narration is in second person and never misgenders her.
- Decided Dec 3: the 2006 handheld and link cable stay. Every name stays. Her mother meant to move to a Florida beach and never went. Very little of the night of the split ever comes back. The turtle in the road was carried home to the pond out back.

## Architecture changes

- **Days become data.** Each day is a config with its start time, hours, open rooms, and night scene. Friday's numbers move out of the engine into `src/data/friday.js`. Saturday adds `src/data/saturday/` with one module each for the rooms, the visitors, *Lantern Hollow*, and Wren.
- **One save carries the weekend.** Saturday starts from Friday's end state: the locked room, the boxes, the cards, Wren's variables, and every thought and its fate. A Saturday-only test entry point starts from a recorded Friday run.
- **Wren becomes an NPC in the house.** She follows her routine by the clock and shows up in the room where her routine puts her. The engine keeps a ledger of what the protagonist does around her, the way the *House Taken Over* engine kept Bruno's.
- **The art adds the upstairs rooms,** plus Wren as a figure in daytime scenes and a new *Lantern Hollow* scene for the lighthouse.

## Scope of the slice

1. **Saturday, 07:12.** Friday's lock stands. Wren is in the kitchen making coffee, wiping counters nobody used. If the kitchen locked, she makes it in the laundry room on the dryer, and says nothing about it.
2. **The day: 09:00 to 18:00.** Nine hours. Upstairs opens, along with the computer room downstairs. The garage stays under KEEP OUT until Monday. The balcony doors stay locked until the last night.
3. **Upstairs.** Four rooms, each with a note, an easy act, a hard thing, objects, and thoughts, as on Friday:
   - **Her room (now storage).** The chest is open now. The attic hatch in the ceiling won't budge until Sunday.
   - **Her brother's room.** KEEP OUT in his handwriting from age twelve. Hard thing: read his note, and answer it. His real story keeps its shape and loses its facts (see the questions below).
   - **The sister's room.** PRIVATE, in a girl's handwriting she half-recognizes. Easy act: knock, and wait. On Saturday, Wren is in there in the afternoon, packing slowly. The vanity waits for a later night.
   - **Her mother's room.** DON'T TOUCH MY THINGS in the oldest ink. Hard thing: sit on the bed, play a tape, and empty the hole in the wall.
4. **The computer room.** NO NOISE AFTER NINE. Easy act: turn the computer on and look, without opening the old saved household. Hard thing: plug in the guitar and play it loud, which brings back the loud afternoon.
5. **The hole in the wall.** Every thought she pushed down on Friday went into it. Emptying it on Saturday brings each one back, changed. This is the first time the game pays off *Push it down*.
6. **The neighbor, around noon.** She brings a casserole and asks after "your mother's boy," and whether she's managing all alone. Wren stands at the counter the whole time. The neighbor never looks at her.
7. **Her brother's call, in the afternoon.** He uses the old name, which the phone line breaks up so it never reads. He asks whether she wants anything from the house and says Mom's room was always a mess. If she mentions Wren, the line goes to static, and he's gone.
8. **The evening in the den.** Wren plays the second handheld with the sound off. This is where *Turn the TV off and sit in the quiet with Wren* finally happens as the Bible wrote it.
9. ***Lantern Hollow*, the second night: the Lighthouse Keeper.** The keeper stops all the traffic to carry a turtle across the road, and never opens her own door. She has posted rules on every stair. Solving it means getting her to open the door the way the detective works: patience, noticing, and making it safe. The reward is the keeper's lens, which shows hidden or erased handwriting.
10. **2 a.m.** Wren in the kitchen again, with a conversation shaped by everything since Friday night.
11. **Sunday, 07:12. The second lock.** The most avoided room locks, and this time the note is in her own smaller, slanted hand. The text never says so. The keeper's lens is the first thing that can show the difference, and the player sees it before she does. The slice ends on CONTINUE?.

## Systems in the slice

| System | Rule for this slice |
| --- | --- |
| Hours | Saturday's day has 9 hours, 09:00 to 18:00. Walking is free and each act costs an hour, as on Friday. The evening scene and the night are fixed beats. |
| Notes and locks | As Friday. A locked room stays locked through the slice, and whatever is inside goes with the van on Monday. Sunday's lock carries her handwriting. |
| Thoughts | As Friday, plus the payoff: each Friday thought she pushed down comes back out of the hole, changed. *Answer it* stays a hook until the full game decides when it opens. |
| Sorting and boxes | The same 6 box slots carry over from Friday. Wren has opinions about what to keep and argues them. |
| Wren | Same four variables, carried over from Friday. New rule from the Bible: hurt rises when the protagonist leaves a room as Wren comes in, and falls when she comes back. At low distance the blur starts: Wren in a reflection, and a sentence spoken in unison. |
| Voice | As Friday. It also applies to the neighbor and the phone call: when the house is loud, she can't correct anyone. |
| Case board | Saturday's cards come from the brother's room, her mother's room, the computer room, the neighbor, the call, and the lighthouse. A second question opens: *Who locked the doors?* |
| Memory fragments | At least 5 from the Bible's list: the loud afternoon, the tapes, the alarm melody, the hole, and the nightmare. |
| The keeper's lens | Shows hidden or erased handwriting on any note. Friday's LEAVE THIS ONE FOR ME looks the same through it. Sunday's lock does not. |

## Writing rules

- Use second person. Be specific about objects and quiet about feelings, and every feeling lives in one object.
- No em dashes. Avoid "not X, but Y" sentences and other AI writing tells. Use active voice.
- Never explain a symbol. Let repetition teach it.
- Her mother speaks only through notes, objects, voicemail, and the tapes. She is complicated, and nothing excuses her.
- Other people misgender her only in their own dialogue, and only people who don't know her: the neighbor and her brother. The narration and Wren never do. Every such line goes to sensitivity readers.
- No body horror, no dysphoria as spectacle, no reveal as a twist, and her true self is never the monster.
- The Memory bank stays private. Write from the Bible's fragment list, never from the Memory bank's wording.

## Tests that must pass

- Every Friday test still passes.
- Every path from a recorded Friday ending through Saturday reaches the Sunday morning screen, with no errors across 3,000 random runs that each start from a different random Friday.
- The deadname never appears in any output, the brother's call included.
- No generated text contains an em dash.
- No line repeats within a whole run, Friday and Saturday together.
- Each room open on Saturday can be the one that locks on Sunday. Her own room is where she sleeps, so it never locks.
- Sunday's lock note is always in her handwriting, and the lens always tells it apart from Friday's.
- The neighbor never addresses Wren or reacts to her.
- Misgendering appears only in the neighbor's and her brother's dialogue lines, which the test lists by id.
- A replay of a recorded command list for the whole weekend so far reproduces its transcript exactly.

## Done means

- `dist/index.html` plays from the title screen through Friday and Saturday to Sunday's CONTINUE?, and a player who saved at Friday's end continues straight into Saturday.
- Saturday takes 30 to 40 minutes.
- It's published to the same artifact, and the README is updated.
- Riley has the link and a short list of what to test.

## Riley's answers (Dec 3, 2026)

| Question | Answer | What it changes in the build |
| --- | --- | --- |
| Hours | 9 hours, 09:00 to 18:00 | As planned. |
| The neighbor's line | Keep "your mother's boy" word for word | Flagged for sensitivity readers. The test allows it only in her dialogue. |
| Her brother's room | Leave the "kissy boy" and pills memories out of Saturday | His room holds his note, his trophies, the controller, and a jersey. No fragment comes from his room on Saturday. The hard thing is reading his note. Answering it waits for Sunday. |
| *Answer it* | Sunday | Saturday keeps the hook off. |
| The computer room | Open it Saturday | Its door was swollen shut on Friday and gives on Saturday. |
| The hole | Follow Wren's distance | At distance 5 or less, each returned thought comes back gentler. Above 5, it comes back sharper. |

Because the brother's fragments wait, Saturday's fifth fragment is the nightmare from the Bible's list. It comes back on Saturday night if she went into her mother's room.

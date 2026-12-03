# Player Two: Monday Slice, Build Plan

**Status: approved by Riley on Dec 3, 2026,** with her answers to the eight questions recorded at the end.

The last playable slice: Monday from the third lock at 04:30 to the van at nine, through all four endings. She climbs into the garage attic, where a little of the night of the split comes back and most of it never will. *Lantern Hollow* opens the Locked Garden and gives her the garden key. She opens the doors she locked herself, stands on the balcony at first light, opens the backyard room last, and makes the final deduction. The van comes at nine, and every ending closes on CONTINUE?. Target play time: 25 to 35 minutes, played straight on from Sunday's CONTINUE?.

Riley chose on Dec 3 (chat 4) to build Monday first and then pace the whole weekend in one pass, so this slice leaves Saturday and Sunday as they are.

## Sources of truth

| What | Where |
| --- | --- |
| Concept | https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb |
| Story and Systems, plus the Memory bank tab and the symbol lexicon | https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA |
| Bible: rooms, notes, Wren, the family, *Lantern Hollow*, memory fragments, and the Dec 3 decisions | https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb |
| Tone and writing standard | `reference/friday-sketch.html`, then the Friday, Saturday, and Sunday text in `src/data/` |
| Engine | `src/engine.js`, `src/saturday.js`, `src/sunday.js`, and `tests/` from weekend v0.4 |

If this plan and the docs disagree, the docs win. Ask Riley before changing a locked decision.

## Locked decisions

- Wren is the protagonist's split-off self, and the game never confirms whether she was real.
- The protagonist is 34 and still closeted at the start.
- Four endings: Found, Almost, Wren goes, Unsolved. Every ending closes on CONTINUE?
- The setting is an unnamed coastal city. The storm stays as the dividing event.
- The deadname is never shown legibly. The narration is in second person and never misgenders her.
- Decided Dec 3: the backyard room was her hiding place and is the last door she opens. The 2006 handheld and link cable stay. Every name stays. Her mother meant to move to a Florida beach and never went. Very little of the night of the split ever comes back. The turtle in the road was carried home to the pond out back.
- Sunday answers: the dream choice is stored for the balcony on Monday. A door opened by answering its note can't lock again. The questionnaire's name line stays empty until Monday.

## What Monday inherits

Every run reaches Monday carrying these, and Monday reads all of them:

| From | What | Used on Monday for |
| --- | --- | --- |
| Friday | The first lock, in her mother's hand; whether she took the keys down from the boiler | Question 2 |
| Saturday | The second lock, in her hand; the keeper's lens | The garden key, the lens on Monday's notes |
| Sunday | The third lock, in her hand; the door she freed, if any; answered thoughts; curiosity; the dream's door | The garden key, Wren's lines, the balcony |
| All weekend | Cards, fragments, the six box slots, Wren's four variables | The final deduction and every ending |

A careful run reaches Monday with about 27 cards, curiosity 6, two answered thoughts, and Wren at distance 0. A random run reaches it with about 11 cards and Wren far. Both have to land somewhere true.

## Architecture changes

- **Monday becomes a day config** in `src/data/monday/`, with one module each for the rooms, the scenes, *Lantern Hollow*, Wren, and the endings, and its rules in `src/monday.js`, mixed into the engine the way `src/sunday.js` is.
- **Sunday's end stops ending the game.** Pressing CONTINUE at 04:30 goes on into Monday, the way Friday's and Saturday's ends do. The text up to that press stays the same, so every recorded weekend still replays exactly.
- **New places.** The garage and the garage attic, the backyard with the pond and the den's glass door, the balcony, and the backyard room. Monday's day-aware lookups gain these without new branches in Saturday or Sunday code.
- **Locks gain a key.** A lock records whose hand wrote it. The garden key opens locks in her hand. Her mother's lock follows Riley's answer.
- **The case board gains pinning.** For the final deduction, the board lists her cards under each open question. What pinning decides follows Riley's answer.
- **A typed name at the end**, if Riley chooses it, reuses the prologue's name entry and its cleaning rules.
- **The art adds** the garage, the garage attic, the Locked Garden, the backyard at night, the balcony at first light, the backyard room, the case board at dawn, and one closing scene per ending.

## Scope of the slice

1. **Monday, 04:30.** Sunday's third lock and CONTINUE? FILE 1 · 99% stay as they are. Pressing CONTINUE goes on.
2. **The garage.** KEEP OUT lies face down on the concrete. Decades of clutter, the curb through the side window, and the ladder down. Wren stands at the foot of it. She has never come up a ladder after you, and at distance 3 or less she does, for the first time.
3. **The garage attic: the night of the split.** The shelf where her mother put the things she took away. Two clean rectangles in the dust, where two handhelds lay for one night before they went into the chest. Three objects can each bring back one piece: a sound, a sentence with no name in it, a few seconds of carrying something light down the upstairs hall. She can let each piece stay or push it down. The last piece always breaks off before it ends, and the card reads *I don't remember the rest.* It counts as evidence. Nothing here explains her, and nothing arrives as a twist.
4. ***Lantern Hollow*, the fourth night: the Locked Garden.** She plays it up there on both handhelds, Wren on the second one, from the foot of the ladder or beside her. A walled garden is locked from inside, and the gardener holds the key on a string. The detective can try the gate, read the rules painted on it in a child's careful hand, try to squeeze through a gap in the wall, sit down against the wall, tell the gardener what is out here, and wait. The gap is too narrow, and she stops trying to fit. Sitting, telling, and waiting solve it: the gardener slides the key under the gate and says, "For the other gates." The reward is the garden key, which opens any lock she wrote. If her curiosity reached 3, the cocoon on the lighthouse rail, visible over the wall, has a split along its back.
5. **The last hours.** The free time and its clock follow Riley's answer. Walking is free. Every room open on Sunday stays open. Saturday's and Sunday's notes are gone or waiting.
6. **The garden key.** At any door locked in her hand, *Turn the garden key* is free. The note comes down into her hand, the door opens, and a card goes on the board. It raises hope and lowers Wren's distance. Her mother's lock follows Riley's answer.
7. **Rooms she opens give their things back.** Objects inside can still be sorted into the six boxes. What stays behind any door, open or locked, goes in the van.
8. **The garage and the backyard.** The garage's easy act is carrying boxes to the curb for the van. The backyard opens from the laundry room's back door: the dog run, the pond, and the den's glass door from the outside. The hard thing is the one from the Bible: open the glass door in the dark and lift the lantern. The raptor fragment returns, and what the thing behind the glass really was follows Riley's answer.
9. **First light: the balcony.** A fixed beat once the free time ends. She steps out between her brother's room and the sister's room, and both doors lock from inside behind her. The balcony fragment returns: locked out between the two rooms. She chooses which door to come back in through. How the dream feeds it follows Riley's answer. Neither door punishes her, and the choice decides where she stands when the day starts.
10. **The backyard room: the last door.** Her hiding place. What it holds follows Riley's answer. Wren comes out to the yard and waits at the door until she is asked in.
11. **The final deduction.** On the floor of the backyard room, the handheld lit, the case board open. The board shows every question: *When did the missing girl disappear?*, *Who locked the doors?*, *Who is Wren?*, and two new ones, *What is the missing girl's name?* and *Who is the missing girl?* Pinning follows Riley's answer. The name follows Riley's answer. The last question offers four answers: a girl from the town, Wren, the detective, and me. Every answer is allowed. None ends in a game over.
12. **The endings,** from the Story and Systems doc:
    - **Found** (me, with the evidence). She says the name aloud. Wren takes her hand, and in the hall mirror two reflections become one. She walks out at 8:59 with the boxes she chose. On the train she presses START, and the game opens a new file in her name. In *Lantern Hollow* the cocoon opens, and the moth flies to the detective's lantern. The missing girl's poster shows a face.
    - **Almost** (me, with too little evidence). She says it, and can't hold on to it yet. She leaves with Wren beside her, half-believed. The handheld rides home in her bag, and CONTINUE? stays lit.
    - **Wren goes** (Wren). Wren is found, and she walks out the front door alone, free. The protagonist stays split, now without her. A part of her got out, and she didn't, yet.
    - **Unsolved** (a town girl, or the detective). She boxes the cartridge with the case still open. The van comes at nine. Years later, in a quiet apartment, the old handheld on a shelf turns itself on.
13. **The van at nine.** In every ending, the van takes whatever she didn't box. The crew speaks one line with no name in it. The boxes she packed decide what she carries out, and the ending names them.
14. **One note of her own.** Before she goes, in every ending, she writes one note and tapes it inside the laundry room door for whoever comes next: THERE IS A TURTLE IN THE POND. BE GENTLE WITH IT. It is the only rule anyone ever wrote in that house to keep something safe. Its handwriting is hers, and the ending decides whether she signs it.
15. **CONTINUE?** Each ending closes on the old game's prompt, with its own file line.

## Systems in the slice

| System | Rule for this slice |
| --- | --- |
| Hours | From Riley's answer. The garage attic, the Locked Garden, the balcony, the backyard room, the deduction, and the van are fixed beats. |
| Notes and locks | No room locks on Monday. The garden key opens every lock in her hand. Her mother's lock follows Riley's answer. An opened door stays open. |
| Thoughts | Stay, push, and answer, as Sunday. The garage attic's pieces use stay and push only, because nobody can answer a memory. |
| *Look closer* | As Sunday. Free, hidden in a loud room, and counted. Monday adds closer looks in the garage attic and the backyard room. |
| Sorting and boxes | The same six slots. Any object she reaches can still go in a box. The endings read the boxes. |
| Wren | Same four variables. Before dawn she follows the protagonist: the foot of the ladder, the yard, the door of the backyard room. Her deepest lines need the Swapped Coats question and distance 3 or less. |
| Voice | As before. In the deduction, a loud house or a far Wren shrinks her spoken answers, and the board still accepts every answer. |
| Case board | Monday's cards come from the garage attic, the Locked Garden, the opened notes, the balcony, the glass door, and the backyard room. Two questions open: *What is the missing girl's name?* and *Who is the missing girl?* |
| Memory fragments | At least 3 new ones: the night of the split (in pieces), the balcony, and the raptor. |
| The endings | Chosen by the last answer, with the evidence rule from Riley's answer. Each ending varies by Wren's variables, the boxes, and the balcony door, and ends on CONTINUE? |

## Writing rules

- Use second person. Be specific about objects and quiet about feelings, and every feeling lives in one object.
- No em dashes. Avoid "not X, but Y" sentences and other AI writing tells. Use active voice.
- Never explain a symbol. Let repetition teach it. The garden key, the balcony, and the backyard room never get named as what they stand for.
- Her mother speaks only through notes, objects, the diary, and the tapes. She is complicated, and nothing excuses her. No ending asks the protagonist to forgive her.
- The night of the split stays in pieces. No line explains what happened, and no line names the moment Wren began.
- Nobody misgenders her on Monday. The van crew uses no name. Her brother doesn't call.
- Mirrors are gentle. The hall mirror in the Found ending shows two reflections becoming one and never dwells on the body.
- No body horror, no dysphoria as spectacle, no reveal as a twist, and her true self is never the monster. The thing behind the glass is never her.
- Hope is honest. No ending promises the world is safe. Every ending lets her keep going.
- The Memory bank stays private. Write from the Bible's fragment list and Riley's chat notes as symbols, never from the Memory bank's wording.

## Tests that must pass

- Every Friday, Saturday, and Sunday test still passes, and both recorded weekend fixtures replay unchanged up to Monday 04:30.
- 3,000 random runs from Friday all reach one of the four endings and end on CONTINUE?, with no errors.
- Each ending is reachable, and a recorded command list for each, Friday through CONTINUE?, reproduces its transcript exactly.
- Found comes only from me with the evidence, Almost only from me without it, Wren goes only from Wren, and Unsolved only from a town girl or the detective.
- The deadname never appears in any output. No text contains an em dash, and no line has the "not X, but Y" shape.
- No line repeats within a whole run, Friday through the ending.
- The garden key opens every lock in her hand, and her mother's lock follows Riley's answer.
- No room locks on Monday, and every open room, the garage and the backyard included, can be reached whatever rooms are locked.
- The garage attic never returns the whole night of the split: at most three pieces, and the card *I don't remember the rest* every time.
- On the balcony every door is reachable, and neither raises pressure or hurt or lowers hope.
- Every answer to *Who is the missing girl?* is reachable, and none ends the game without an ending.
- Nobody speaks the old name or the wrong word for her on Monday, and the narration and Wren never misgender her.
- Mirror lines use no words from the body list.
- The name she gives at the end appears only after the deduction, and every ending's paperwork either uses that name or no name.
- The planks come down only in the endings Riley's answer allows.
- The turtle note appears in every ending.
- A careful Monday runs 25 to 35 minutes by word count.

## Done means

- `dist/index.html` plays from the title screen through Friday, Saturday, Sunday, and Monday to each of the four endings, and a player who saved earlier continues straight on.
- It's published to the same artifact, and the README is updated.
- Riley has the link and a short list of what to test, including how to reach each ending.
- After that: one pacing pass over Saturday and Sunday, now that the whole weekend exists.

## Questions for Riley (answered below)

1. **Monday's clock: how much free time before first light?** (a) Three hours, 05:00 to 08:00. Each act costs an hour, so she can't do everything, and the van takes what she didn't reach. (b) Four hours, 04:45 to 08:45, enough for a careful player to reach almost everything. (c) No clock: the free time lasts until she goes out to the balcony. *Recommended: (a).*
2. **Her mother's lock (the first one, in her mother's hand): what opens it?** (a) Her mother's keys from over the boiler. If she took them down on Friday or Saturday they're in her pocket; on Monday she can still reach up and take them, for an hour. (b) Nothing. The garden key won't turn in it, and the van takes whatever is inside. (c) The garden key opens it too. *Recommended: (a).*
3. **The backyard room: what was it, and what does it hold?** (a) The old shed behind the pond that her mother never went into. Inside: a jar lantern, drawings of the girl detective in her own hand, and on the inside of the door, in a child's careful letters, a name she wrote and then covered with tape. (b) The space under the back step by the pond, big enough for one child. Inside: a flattened cushion, a flashlight, and the turtle surfacing in the pond a few feet away, which always found her there. (c) Both, the shed outside and the step at its door. (d) Something from your own memory, in your words. *Recommended: (a), unless (d).*
4. **The thing behind the glass door: what was it really?** (a) A heron, standing in the pond at night, watching for fish. It never looked at the house once. (b) Nothing: when she lifts the lantern, the yard is only the yard, the pond, the dog run, and the turtle's back in the leaves. (c) Her mother, sitting out on the step in the dark with a drink, looking in. (d) Something from your own memory, in your words. *Recommended: (a) or (d).*
5. **The balcony: how does the dream's choice feed it?** (a) The door she chose in the dream stands an inch open, and she can still come in through either. If she stayed in the hall, both stand open and Wren is out on the balcony with her. (b) The dream changes one line of narration and nothing else. (c) She can only come back in through the door she took in the dream; staying in the hall lets her choose. *Recommended: (a).*
6. **The final deduction: how is Found earned?** (a) She pins one card under each of the three older questions. Any card that truly answers a question counts, and a wrong pin just comes back to her hand, free. With all three backed, *me* opens Found; with any left empty, *me* opens Almost. (b) A card count: *me* with at least 22 cards opens Found. (c) Both: all three pins and at least 15 cards. *Recommended: (a).*
7. **The name: how does she give it?** (a) She writes the name from the prologue in the empty box with one press. (b) The player types it again, by hand, the way the game started. Whatever they type becomes her name, and the new file opens in it. (c) The player types it, and only the prologue's name fills the box. *Recommended: (b).*
8. **The planks: who takes them down, and when?** (a) In Found she takes them down and walks out the front door. In Wren goes she takes them down for Wren, and Wren walks out alone. In Almost she loosens one plank an inch and leaves by the back. In Unsolved she leaves by the back, as she came in. (b) Taking the planks down becomes a hard thing in Monday's free time, and any ending can leave by the front if she did it. (c) Only Found takes them down. *Recommended: (a).*

## Riley's answers (Dec 3, 2026)

| Question | Answer | What it changes in the build |
| --- | --- | --- |
| Monday's clock | Three hours, 05:00 to 08:00 | Each act costs an hour. First light on the balcony at 08:00, whatever she reached. |
| Her mother's lock | Her mother's keys | The keys from over the boiler open the first lock. If she never took them, on Monday she can, for an hour. |
| The backyard room | The shed | Behind the pond. A jar lantern, the girl-detective drawings in her own hand, and a name on the inside of the door, covered with tape. |
| The thing behind the glass | A heron | It stands in the pond at night, watching for fish, and never once looks at the house. |
| The balcony | The dream's door stands open | She can still come in through either door. If she stayed in the hall, both stand open and Wren is out there with her. |
| Earning Found | A card pinned under each question | Any true card counts, and a wrong pin comes back free. All three backed opens Found; any empty opens Almost. |
| The name | Typed again, any name | The player types it by hand, and whatever they type becomes her name and names the new file. |
| The planks | By ending | Found: she takes them down. Wren goes: she takes them down for Wren. Almost: one plank an inch. Unsolved: the back door. |

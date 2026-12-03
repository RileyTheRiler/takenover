# Player Two: Sunday Slice, Build Plan

**Status: approved by Riley on Dec 3, 2026,** with her answers to the eight questions recorded at the end.

The third playable slice: Sunday from the second lock at 07:12 to the third lock before dawn on Monday. The attic off her old room opens, which holds her childhood. *Answer it* arrives. *Lantern Hollow* opens the Swapped Coats. That night she dreams of two doors. The slice also adds one sit-down scene with Wren to Saturday afternoon. Target play time: 30 to 40 minutes for Sunday, played straight on from Saturday's CONTINUE?.

## Sources of truth

| What | Where |
| --- | --- |
| Concept | https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb |
| Story and Systems, plus the Memory bank tab and the symbol lexicon | https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA |
| Bible: rooms, notes, Wren, the family, *Lantern Hollow*, memory fragments, and the Dec 3 decisions | https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb |
| Tone and writing standard | `reference/friday-sketch.html`, then the Friday and Saturday text in `src/data/` |
| Engine | `src/engine.js`, `src/saturday.js`, and `tests/` from weekend v0.3 |

If this plan and the docs disagree, the docs win. Ask Riley before changing a locked decision.

## Locked decisions

- Wren is the protagonist's split-off self, and the game never confirms whether she was real.
- The protagonist is 34 and still closeted at the start.
- Four endings: Found, Almost, Wren goes, Unsolved. Every ending closes on CONTINUE?
- The setting is an unnamed coastal city. The storm stays as the dividing event.
- The deadname is never shown legibly. The narration is in second person and never misgenders her.
- Decided Dec 3: the backyard room was her hiding place and is the last door she opens. The 2006 handheld and link cable stay. Every name stays. Her mother meant to move to a Florida beach, wrote it down again and again, and never went. Very little of the night of the split ever comes back. The turtle in the road was carried home to the pond out back.
- Saturday answers: *Answer it* arrives on Sunday. Her brother's note gets answered on Sunday. Thoughts from the hole follow Wren's distance.

## Riley's additions (Dec 3)

Two ideas from Riley join the Sunday slice. Both follow the care rules.

**The two doors.** In a dream, the house grows a door for men and a door for women, side by side, the little figures on them like the signs in any public building. She chooses which one to go through. Neither door is a trap. Nothing punishes either choice, and no choice is the wrong one. The dream speaks freely, the way the lexicon says dreams do: it shows a choice she has made without thinking ten thousand times, and lets her make it slowly once.

**Curiosity, and the mask.** She learned to wear a mask so early that she took it for her face. She performed it well enough to fool herself for twenty years, and the cost came out as heaviness and dread. What finally ends it is curiosity: the detective's habit of looking closer, turned on herself. Sunday is the day she starts to wonder. The game carries this three ways:

1. **A verb: *Look closer*.** On Sunday some objects hold a second layer. Looking closer is free. It turns what she sees into a question card in her own words, such as *Why did I always pick the girl detective?* The questions count as evidence on the case board. The detective's curiosity becomes the protagonist's.
2. **An object for the mask** (Riley chooses which; see the questions). The mask is never the monster. It is something a child made to stay safe, and it worked, and it cost her.
3. **The weight of it.** The Story and Systems doc already says rooms go grey and heavy, and getting started costs more on bad mornings. On Sunday, a loud house makes the first act of the day cost two hours (Riley decides; see the questions). The game never names depression. It lives in a lost hour.

## Saturday addition: an afternoon with Wren

Riley approved more length for Saturday. The natural place is the sister's room after 13:00, when Wren is packing.

- A new choice there, *Sit with her*, costs an hour and runs a short scene with two beats of conversation. It raises closeness, lowers distance, and counts as acting in her room, so leaving afterward never raises hurt.
- Wren talks about the questionnaire. She always wanted to know what went in the blank after *WHAT DO YOU WANT TO BE WHEN YOU GROW UP?* The protagonist's answer follows voice rules: whole sentences in a quiet house, one word or nothing in a loud one.
- One line plants the mask: Wren does an impression of the face the protagonist makes for photographs, and gets it exactly right. The protagonist doesn't know she makes it.
- No fragment comes from this scene. It adds about 300 to 400 words to a careful Saturday.

## Architecture changes

- **Sunday becomes a day config** in `src/data/sunday/`, with one module each for the rooms, the scenes, *Lantern Hollow*, and Wren, and its rules in `src/sunday.js`, mixed into the engine the way `src/saturday.js` is.
- **Day-aware lookups.** `dayRooms`, `mostAvoided2`, `adjOf`, and the lock order gain a Sunday entry instead of more `if saturday` branches. Saturday's behavior stays exactly as it is, and the weekend replay fixture proves it.
- **Thoughts gain a third verb.** `VERBS.answer` turns on from Sunday morning. Data marks which thoughts can be answered, and each answerable thought carries its answer text.
- **Question cards.** Cards gain a kind: evidence (as now) and question (from *Look closer*). The case board shows both, with questions in her own words.
- **The art adds** the attic, the dream hall with two doors, the vanity, and the Swapped Coats schoolyard.

## Scope of the slice

1. **Sunday, 07:12.** Saturday's lock stands. She wakes on the floor of her old room under the attic hatch, which has dropped open in the night. A folding ladder hangs from it.
2. **Coffee.** Wren in the kitchen (or the laundry room, if the kitchen locked), the same as Saturday, with a pool shaped by the weekend so far.
3. **The day.** Hours and the heavy morning depend on Riley's answer. Every room open on Saturday stays open unless it locked. The garage stays under KEEP OUT. The balcony doors stay locked.
4. **The attic off her room: her childhood.** No note hangs on the hatch, because nobody ever wrote a rule for the attic. It has an easy act, a hard thing, objects, and thoughts like any room:
   - Easy act: carry the boxes down the ladder without opening them.
   - Hard thing: open the box of early photographs. Every family photo shows two children, her brother and her, and never a girl. The years she lost are rubbed thin. Fragment: the storm night.
   - The questionnaire, printed out and answered in a child's pencil. She reads her answers from fourteen (the ones the player gave in the prologue) and answers again at 34, side by side. When the pencil reaches *WHAT'S YOUR NAME?*, it stops. She skips it and comes back to it on Monday.
   - Her mother's diary, written when she was young. A beach in Florida, written down again and again, and a life she meant to have. It gives her mother depth and excuses nothing.
   - Two coats on one hook, the same coat in two sizes, bought for two children a year apart. They set up the night's case.
   - The mask object, from Riley's answer.
5. ***Answer it* arrives.** Some thoughts are cruel ones in her own voice. She can push them down, let them stay, or answer them the way the detective calms a frightened animal: patiently, without arguing, until the thought settles. Answering costs an hour, lowers the room's pressure more than letting it stay, and lowers Wren's distance. The game counts answered thoughts for Monday.
6. **Her brother's room: answer his note.** HOW TO BE A MAN, with the fourth rule torn at LOOK AFTER. The hard thing on Sunday is writing an answer under it. His story keeps its shape and loses its facts. Whether his two fragments come back depends on Riley's answer.
7. **The sister's room: the vanity.** Late in the day and gently, she sits at the vanity mirror and opens the drawer. The lipstick fragment returns: trying things on alone and putting everything back before anyone got home. The mirror shows Wren, or a blur, and never dwells on her body. How far the scene goes depends on Riley's answer.
8. **Wren's Sunday.** Morning in the kitchen, at her side until early afternoon, then packing, then the den in the evening, then the kitchen at 2 a.m. The blur grows: at low distance Wren finishes her sentences, and a mirror shows Wren standing where she stands. At the case board: "You have to say who she is. I can't say it for you."
9. **The outside world.** The estate agent texts to confirm the van for Monday at nine. The text uses no name.
10. **The evening.** In the den, or on the back step if the den locked. A third question opens on the case board: *Who is Wren?*
11. ***Lantern Hollow*, the third night: the Swapped Coats.** Two girls at the school swapped coats, and now nobody can say which girl is which. The teacher goes by the name tags sewn into the collars. The detective solves it the way she solves everything: she stops reading the labels and asks each girl, patiently, what she wants to be called. The reward is the question *Who are you when nobody is naming you?*, which opens Wren's deepest conversation at 2 a.m.
12. **The dream: two doors.** She sleeps, and walks the upstairs hall, and between her brother's room and the sister's room stand two doors that were never there. One has the little figure in trousers, the other the little figure in a skirt. What she can choose, and what waits behind each, follow Riley's answers. Neither door punishes her.
13. **Monday, 02:00.** Wren in the kitchen. If she has the question from the Swapped Coats, she can ask it, and Wren answers the way only someone who was there could.
14. **Monday, 04:30. The third lock.** The most avoided room locks, its note in her own hand. The keeper's lens shows the smaller hand again. In the garage, the KEEP OUT note has slipped to the floor, and the ladder to the garage attic is down. The slice ends on CONTINUE? FILE 1 · 99%.

## Systems in the slice

| System | Rule for this slice |
| --- | --- |
| Hours | From Riley's answer. Walking is free, and each act costs an hour. The evening, *Lantern Hollow*, the dream, and 2 a.m. are fixed beats. |
| Notes and locks | As Saturday. Both earlier locks stand. Whether answering Sunday's note opens its door the same day follows Riley's answer. The third lock always carries her handwriting. |
| Thoughts | Stay, push, and now answer. Pushed thoughts still go into the wall. Answered thoughts count toward Monday. |
| *Look closer* | Free. Only some Sunday objects have it. Each use adds one question card in her own words. A loud house (pressure 7 or more) hides it, because fear doesn't wonder. |
| Sorting and boxes | The same six box slots carry over. Wren argues about the attic things harder than anything else. |
| Wren | Same four variables, carried over. Her routine follows the Bible. The Swapped Coats question unlocks her deepest 2 a.m. pool. |
| Voice | As before. It also governs the questionnaire at 34: in a loud house her answers shrink to a word or stay blank. |
| Case board | Sunday's cards come from the attic, the diary, the vanity, her brother's note, the Swapped Coats, and *Look closer*. The third question opens: *Who is Wren?* |
| Memory fragments | At least 3 new ones: the storm night (the attic), the lipstick (the vanity), and one from her brother's room or the diary, per Riley's answer. |
| The dream | Every door choice is allowed, none raises pressure or hurt, and none lowers hope. The choice is recorded for the balcony on Monday. |

## Writing rules

- Use second person. Be specific about objects and quiet about feelings, and every feeling lives in one object.
- No em dashes. Avoid "not X, but Y" sentences and other AI writing tells. Use active voice.
- Never explain a symbol. Let repetition teach it. The mask and the two doors never get named as what they stand for.
- Her mother speaks only through notes, objects, the diary, and the tapes. She is complicated, and nothing excuses her.
- Only the neighbor and her brother misgender her, only in their own dialogue. Neither speaks on Sunday. The narration, Wren, the town, and the dream never do.
- Mirrors are gentle. They show Wren, or a blur, or the girl she is, and they never dwell on the body.
- No body horror, no dysphoria as spectacle, no reveal as a twist, and her true self is never the monster.
- The Memory bank stays private. Write from the Bible's fragment list and Riley's chat notes as symbols, never from the Memory bank's wording.

## Tests that must pass

- Every Friday and Saturday test still passes, and the recorded weekend fixture replays unchanged.
- Every path from a random Friday through Saturday and Sunday reaches Monday's CONTINUE?, with no errors across 3,000 random runs.
- The deadname never appears in any output.
- No generated text contains an em dash, and no line has the "not X, but Y" shape.
- No line repeats within a whole run, Friday through Monday 04:30.
- Each room open on Sunday can be the one that locks on Monday. Her own room and the attic never lock.
- Monday's lock note is always in her handwriting, and the lens always tells it apart from Friday's.
- *Answer it* never appears before Sunday, and answering always lowers a room's pressure more than letting the thought stay.
- *Look closer* never costs an hour and never appears in a loud room.
- The questionnaire at 34 always shows the player's own prologue answers from 14, and the name question is never answered on Sunday.
- Every photo card shows two children and never a girl.
- In the dream, every door choice is reachable, and none raises pressure or hurt or lowers hope.
- Vanity and mirror lines contain no words from a body list kept in the test.
- Misgendering appears only in the neighbor's and her brother's dialogue lines, listed by id, and none of them appear on Sunday.
- Wren's Saturday afternoon scene happens only in her room after 13:00, and sitting with her never raises hurt.
- A replay of a recorded command list for the whole weekend, Friday through Monday 04:30, reproduces its transcript exactly.

## Done means

- `dist/index.html` plays from the title screen through Friday, Saturday, and Sunday to Monday's CONTINUE?, and a player who saved earlier continues straight on.
- Sunday takes 30 to 40 minutes, and Saturday gains about 5.
- It's published to the same artifact, and the README is updated.
- Riley has the link and a short list of what to test.

## Questions for Riley (answered below)

1. **The two doors: where do they appear?** (a) Only in Sunday night's dream. (b) In the house by daylight, in the upstairs hall. (c) Both: a glimpse in daylight that's gone when she looks back, then the choice in the dream. *Recommended: (a).*
2. **The two doors: what can she choose, and what waits behind them?** (a) Either door or staying in the hall. Behind the women's door, an ordinary room where nobody looks twice. Behind the men's door, the routine she knows by heart, eyes down and done fast. In the hall, Wren comes and stands beside her. (b) Only the two doors. (c) The men's door is the one she always takes, and the dream only lets her stand in front of the other one. *Recommended: (a).*
3. **The mask: which object carries it?** (a) A paper-plate mask from a school play in the attic toy box, a smile drawn on in marker, its elastic gone slack from wearing. (b) The same practiced smile in every photo in the attic, the one Wren imitates on Saturday. (c) Both. *Recommended: (c).*
4. ***Look closer*: how should curiosity work?** (a) A free verb on some Sunday objects that adds a question card in her own words. (b) A hidden curiosity count that opens Wren lines and Monday options. (c) Both. (d) Story only, no new mechanic. *Recommended: (c).*
5. **The vanity: how far does the scene go?** (a) She holds the lipstick and puts it back exactly where it was. (b) She tries it, told only through the object, Wren's reaction, and the blur in the mirror. (c) The player chooses between those two. *Recommended: (c).*
6. **Sunday's lock: can she answer its note on Sunday?** (a) Yes. Answering two thoughts first lets her answer Sunday's note, and that door opens. The garden key on Monday handles the rest. (b) No. Every lock in her hand waits for the garden key on Monday. *Recommended: (a).*
7. **Her brother's two fragments (the names the girls called her, and refusing the blame) on Sunday?** (a) Both come back when she answers his note. (b) Only the first. (c) Keep both out of the game. *Recommended: (a), with both lines going to sensitivity readers.*
8. **Sunday's day.** (a) Nine hours, 09:00 to 18:00, like Saturday. (b) Nine hours with a heavy morning: if the house is loud or Wren is far, the first act costs two hours. (c) Eight hours, 10:00 to 18:00. *Recommended: (b).*

## Riley's answers (Dec 3, 2026)

| Question | Answer | What it changes in the build |
| --- | --- | --- |
| The doors: where | Sunday night's dream | The hall between her brother's room and the sister's room, after *Lantern Hollow*. |
| The doors: choice | Either door, or the hall | Three choices, none punished. The choice is stored for the balcony on Monday. |
| The mask | Both | The paper-plate mask in the attic toy box, and the practiced smile in the photos that Wren imitates on Saturday. |
| Curiosity | Verb and a count | *Look closer* adds question cards, and a hidden count opens Wren lines and is saved for Monday. |
| The vanity | The player chooses | Hold it and put it back, or try it, told through the object, Wren, and the blur. |
| Sunday's lock | Yes, after two answers | Once two thoughts are answered, she can answer Sunday's note and that door opens. |
| Her brother's fragments | Both, when she answers his note | Both lines go to sensitivity readers. |
| Sunday's day | Nine hours with a heavy morning | 09:00 to 18:00. If the house is loud or Wren is far, the first act costs two hours. |

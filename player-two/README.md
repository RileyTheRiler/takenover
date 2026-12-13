# Player Two

A short narrative game. A woman returns to her late mother's house to empty it in one weekend, and finds the handheld mystery game she played at fourteen. One case in it was never solved: "The Missing Girl." She can only close it by naming herself.

*Player Two* grew out of the *House Taken Over* prototype in this repo, and it reuses that engine's patterns.

**Play the whole weekend:** https://claude.ai/artifact/1DS5scbGK3cSn5scyGkqor (or open `dist/index.html` in a browser)

Current version: **Weekend v0.7** (Dec 12, 2026): the whole weekend and all four endings, now with the two detectives of *Lantern Hollow*. An earlier save carries straight on.

## Docs

- [Concept](https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb)
- [Story and Systems](https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA), with the Memory bank tab and the symbol lexicon
- [Bible](https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb): rooms, notes, Wren, the family, *Lantern Hollow*, and memory fragments

## In this folder

| Path | What it is |
| --- | --- |
| `BUILD-PLAN.md` | Spec for the first playable slice, Friday night |
| `BUILD-PLAN-SATURDAY.md` | Spec for Saturday, approved with Riley's answers |
| `BUILD-PLAN-SUNDAY.md` | Spec for Sunday and Saturday's afternoon with Wren, approved with Riley's answers |
| `BUILD-PLAN-DETECTIVES.md` | Spec for the two detectives, approved with Riley's answers on Dec 12 |
| `BUILD-PLAN-MONDAY.md` | Spec for Monday and the four endings, approved with Riley's answers |
| `reference/friday-sketch.html` | Riley's Friday sketch, the standard for tone and writing |
| `src/engine.js` | Rules only, no DOM. Deterministic: a command list replays to the same transcript. |
| `src/data/prologue.js` | Title, name entry, the questionnaire at 14, the Fox in the Hedge |
| `src/data/house.js` | The five ground-floor rooms: notes, easy acts, hard things, objects, thoughts, fragments |
| `src/data/hollow.js` | *Lantern Hollow*, the first night: the bridge, posters, fox, notebook, the case |
| `src/data/story.js` | Arrival, the stairs, the chest, 2 a.m., and the first lock |
| `src/data/wren.js` | Wren's starting variables, their changes, and her Friday line pools |
| `src/data/saturday/rooms.js` | Her old room, the computer room, her brother's room, the sister's room, her mother's room; the hole's returns; Sunday's notes |
| `src/data/saturday/scenes.js` | Coffee, the neighbor, her brother's call, the evening, 2 a.m., and the second lock |
| `src/data/saturday/hollow.js` | *Lantern Hollow*, night two: the Lighthouse Keeper |
| `src/data/saturday/wren.js` | Wren's Saturday pools: her day, her opinions, her room, the lighthouse, 2 a.m. |
| `src/saturday.js` | Saturday's rules, mixed into the engine, plus the routes the house opens when locks cut it off (back staircase, yard, pantry door) |
| `src/data/sunday/rooms.js` | The attic, its objects and thoughts, *Answer it*, *Look closer*, the vanity, her brother's note answered, and the third lock's notes |
| `src/data/sunday/scenes.js` | Sunday morning, the questionnaire at 34, the evening, the dream of two doors, 2 a.m., and the third lock |
| `src/data/sunday/hollow.js` | *Lantern Hollow*, night three: the Swapped Coats |
| `src/data/sunday/wren.js` | Wren's Sunday pools and her Saturday afternoon scene |
| `src/sunday.js` | Sunday's rules, mixed into the engine |
| `src/data/monday/rooms.js` | The garage and the backyard, the keys, the night of the split in pieces, Monday's fragments, and the routes the house opens on Monday |
| `src/data/monday/scenes.js` | The garage, the garage attic, the balcony, the shed, the case board, and the four endings |
| `src/data/monday/hollow.js` | *Lantern Hollow*, night four: the Locked Garden |
| `src/data/monday/wren.js` | Wren's Monday pools, before first light |
| `src/monday.js` | Monday's rules, mixed into the engine: the keys, the pieces, the balcony, pinning, the name, and the endings |
| `src/art.js` | Pixel scenes on a 192 x 72 canvas, one palette for the house and one for *Lantern Hollow* |
| `src/ui.js`, `src/template.html` | The page: choices, autosave by command replay, Copy the transcript |
| `build.py` | Bundles the modules and inlines everything into `dist/index.html` |
| `tests/test.js`, `tests/lib.js` | Every test from the build plan, plus guards |
| `tests/fixtures/friday-01.json`, `weekend-01.json`, `weekend-02.json`, `monday-endings.json` | Recorded command lists and their exact transcripts (weekend-02 runs Friday to Monday 04:30; monday-endings holds one full run per ending) |

## Typing experiment (branch `player-two/typing-experiment`)

An experiment, kept apart from the game as designed. `python3 build.py` now writes two files: `dist/index.html` (buttons, unchanged in play) and `dist/typing.html`, where the player types what she does. `src/parser.js` matches the typed words against the choices open at that moment, with synonyms ("grab" for take, "mom" for mother), typo tolerance, and room names on their own ("kitchen"). It runs in the browser with no model and no network, and it only ever picks a choice the buttons would offer, so typed runs make the same command lists, replays, and saves.

- Anything it can't match gets a line in the game's voice ("Your hands don't know how to do that here", or the handheld's "? NOT UNDERSTOOD"), and nothing happens. A clashing verb ("look at the keys" when the only choice takes them down) is refused rather than guessed. Two close matches get "Which one: ...?"
- When a thought or an object in her hands is waiting, the prompt says so (WHAT DO YOU DO WITH THE THOUGHT?), and a refusal names what's open.
- At fourteen, for WHAT DO YOU WANT TO BE WHEN YOU GROW UP?, whatever the player types is crossed out and taken as held DELETE. An empty box leaves it blank. A wrong animal gets THE CARTRIDGE ONLY KNOWS: FOX · CAT · TURTLE.
- LOOK AROUND lists what's here; HINT shows the buttons, numbered; BOARD opens the case board; TIME gives the hours left.
- The experiment saves in its own slot, and Copy the transcript adds every typed line and what it did, for tuning the matcher.
- `node tests/parser-test.js` types every choice label in 600 random runs (about 146,000 situations) and checks each lands on itself, plus natural phrasings, refusals, and the questionnaire.

## 3D prototype (same branch)

`dist/3d.html` runs the same engine and page as the 2D build, with the five ground-floor rooms drawn as a lamplit 3D dollhouse (front walls cut away, high three-quarter camera) in Common Dream's Lamplight look. `src/art3d.js` answers the same `P2Art.draw(canvas, view)` call as `src/art.js`. Click a glowing object or another room to act, or use the buttons. Each room's lamp dims and cools as its pressure rises and gutters at 7 or more; a locked room goes dark behind a door with its note. Everything outside the ground floor, *Lantern Hollow* included, keeps the 2D pixel art. three.js 0.149.0 (MIT) is vendored in `vendor/` and inlined, so the page needs no network. It uses primitive shapes as stand-ins until ChatGPT's art arrives (Drive: Player Two > art > inbox; brief at https://claude.ai/artifact/Vb1qqUGGfszwRAhrRL7Ru5).

## Build and test

```sh
cd player-two
python3 build.py
node tests/test.js            # all tests; prints PASS or FAIL per check
node tests/test.js --record   # re-record every replay fixture after a deliberate text change (check the diff first)
P2_DEADNAME="name" node tests/test.js   # optional: also scan every output for a real name, kept out of the repo
```

Add `?debug` to the page URL to see room pressure and Wren's variables under the footer.

## How the slice plays

- **Prologue.** Press START, type the detective's name, answer the questionnaire at 14, coax the fox out with patience. Her mother calls up the stairs, and the name goes into the speaker's crackle.
- **Friday, 19:10 to 01:10.** Six hours. Walking is free; each act costs an hour. Every room has her mother's note, an easy act that obeys it, a hard thing that breaks it, two objects to keep, donate, or throw out, and a thought in each object. Six box slots for the weekend.
- **Pressure.** Rooms run 0 to 10. Easy acts and pushed-down thoughts raise it. Hard things, kept thoughts, and sorting lower it. At bedtime a room she never entered gains 3, and a room she entered without engaging gains 1. The most avoided room locks overnight; the house warns which one from the stairs.
- **Wren.** Distance 6, closeness 2, hurt 3, hope 4. Lines come from pools picked by those numbers and never repeat.
- **Voice.** At pressure 7 or more, or Wren distance 8 or more, or on a hard subject, her replies shrink to one word or nothing.
- **Case board.** Up to 10 cards on Friday. The question *When did the missing girl disappear?* opens on the bridge.
- **Saturday.** Coffee with Wren at 07:30, then nine hours of daylight from 09:00. Upstairs opens, and so does the computer room. Wren stays at your side until 13:00, then packs in her room; walking out on her raises hurt, and coming back lowers it. The neighbor comes at noon and her brother calls at 15:00 in every run. Emptying the hole in her mother's wall returns Friday's pushed-down thoughts, gentler if Wren is near (distance 5 or less) and sharper if she is far. After 13:00 she can sit with Wren in her room. The evening in the den, the Lighthouse Keeper and its lens, 2 a.m., and the second lock on Sunday at 07:12, its note in her own hand under capitals that look like her mother's.
- **Sunday.** She wakes under the open attic hatch. Nine hours of daylight; if the house is loud or Wren is far, it is a heavy morning and the first act costs two hours. The attic holds the photographs (two children, no girl), the questionnaire she answers again at 34 (the name line stays empty), the paper-plate mask, her mother's diary, and two coats. *Answer it* opens: some thoughts can be answered, which costs an hour and quiets the room more than letting them stay. *Look closer* is free on some objects, adds a question card in her own words, and counts her curiosity; a loud room hides it. After two answers she can answer Sunday's own note, and that door opens. Her brother's note gets her four answers. After 15:00 she can sit at the vanity and choose to put the lipstick back or try it. The estate agent texts. The evening opens *Who is Wren?*, then the Swapped Coats, the dream of two doors (either door, or the hall, and none is wrong), 2 a.m. with the question from the case, and the third lock at 04:30.
- **Monday.** KEEP OUT lies face down in the garage, and the ladder is down. In the garage attic four objects can each bring back one piece of the night of the split (the fourth, the link cable, shows both handhelds in one pair of hands); she can let each come or push it down, and the rest never comes ("I don't remember the rest" goes on the board every time). *Lantern Hollow*'s Locked Garden opens when the detective sits, tells the gardener what's out here, and waits; the gardener passes out the garden key. Then three hours before first light, 05:00 to 08:00: the garden key opens every door that locked in her hand for free, and her mother's keys from over the boiler open the first lock (taking them down costs an hour if she never did). The garage and the backyard open: the turtle carrier, the dog bowls, and the lantern lifted toward the pond, where the thing behind the glass turns out to be a heron. At 08:00 she stands on the balcony; the door she took in the dream stands open, and she comes in through either. The shed behind the pond holds a jar lantern, her drawings of the detective, and a name under tape. At the case board she pins a card under each of the three older questions (a wrong card comes back free), types the name, and answers *Who is the missing girl?* Me, or the girl with the lantern, with all three backed and a name gives Found; either one otherwise gives Almost; Wren gives Wren goes; a town girl or the boy detective gives Unsolved. Every ending leaves the turtle note, meets the van at nine, and closes on CONTINUE?.

## Changelog

| Version | Date | What changed |
| --- | --- | --- |
| v0.7 | Dec 12, 2026 | The two detectives, built from BUILD-PLAN-DETECTIVES.md with Riley's answers. *Lantern Hollow* has a boy detective and a girl with a lantern. Friday's save shows the boy closed every early case while the girl she named never left the first lane; the boy stands idle and silent on each night. A link cable in the garage attic brings back a fourth piece of the night of the split: both handhelds in one pair of hands. The shed drawings show the boy early and then never again. The final question has five answers: "The boy detective" leaves the case unsolved, and "The girl with the lantern" leads into "Me." 125 checks pass; recorded transcripts changed only where the text did. |
| v0.6 | Dec 3, 2026 | Continuity pass (iteration 3). Almost now splits on the name box: with a typed name or with the box left empty, every beat after the shed reads differently (the poster, the card, Wren's line, the plank, the turtle note's signature, the walk to the curb, the van, the train, and CONTINUE?). With the box empty she signs with the first letter of the name she gave the girl at fourteen. Fixed endings that walked through rooms still locked (about a third of random runs): Found opens every door, Almost and Wren goes open the front room, and the turtle note opens the laundry room. Earlier choices now come back: the plank she levered an inch, the lipstick she tried or put back (Found and Almost), and in Wren goes her mother's keys only if she took them down. Seven new checks, each shown to fail on v0.5. |
| v0.5 | Dec 3, 2026 | Monday and all four endings, built from BUILD-PLAN-MONDAY.md with Riley's answers. Sunday's CONTINUE? now goes on into Monday. The house opens two more routes when three locks cut it apart (the window over the sink, the computer room window), and the back staircase can come down in the dining room or the den. 114 checks pass, including every three-lock combination, one recorded run per ending, and the recorded weekends replaying unchanged. |
| v0.4 | Dec 3, 2026 | Sunday, built from BUILD-PLAN-SUNDAY.md with Riley's answers, plus Saturday's afternoon with Wren. Fixed two v0.3 bugs: a Friday lock on the front room or the kitchen could cut off the rest of the house on Saturday, and the page never showed other people's lines (the neighbor, the call, his note). 92 checks pass, including every lock combination keeping the house connected and a replay of a recorded Friday-to-Monday run. |
| v0.3 | Dec 3, 2026 | Saturday, built from BUILD-PLAN-SATURDAY.md with Riley's answers. 61 checks pass, including every Saturday room able to lock on Sunday and a replay of a recorded weekend. |
| v0.2 | Dec 3, 2026 | Playtest pass. Walking out on Wren at 2 a.m. no longer ends in a dreamless sleep. If 2 a.m. changes which room leads, the kitchen door says so, so the bedtime warning always matches the lock. Watching the sitcom after ten acknowledges her rule. "Go up to your old room" warns that it ends the evening. Her 2 a.m. reply "Tell me." became "I know." The strainer line no longer names a wrong hour. Three new tests guard these. |
| v0.1 | Dec 3, 2026 | The Friday night slice, built from BUILD-PLAN.md. |

## Status

Weekend v0.7 adds the two detectives. Weekend v0.6: the whole weekend plays to all four endings, and the endings remember the name box, the plank, the lipstick, and her mother's keys. A careful Monday runs about 3,600 words over 51 choices, roughly 31 minutes. Saturday and Sunday still run about 22 minutes each for a careful player; the next pass paces them now that the whole weekend exists. Lines flagged for sensitivity readers: the neighbor's "your mother's boy", her brother's call and note, the two fragments from his room, the vanity, the dream of two doors, and now the night of the split's three pieces, the balcony, and the four endings.

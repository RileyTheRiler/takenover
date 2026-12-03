# Player Two

A short narrative game. A woman returns to her late mother's house to empty it in one weekend, and finds the handheld mystery game she played at fourteen. One case in it was never solved: "The Missing Girl." She can only close it by naming herself.

*Player Two* grew out of the *House Taken Over* prototype in this repo, and it reuses that engine's patterns.

**Play Friday and Saturday:** https://claude.ai/artifact/1DS5scbGK3cSn5scyGkqor (or open `dist/index.html` in a browser)

Current version: **Weekend v0.3** (Dec 3, 2026): Friday night through the second lock on Sunday morning. A Friday save carries straight on into Saturday.

## Docs

- [Concept](https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb)
- [Story and Systems](https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA), with the Memory bank tab and the symbol lexicon
- [Bible](https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb): rooms, notes, Wren, the family, *Lantern Hollow*, and memory fragments

## In this folder

| Path | What it is |
| --- | --- |
| `BUILD-PLAN.md` | Spec for the first playable slice, Friday night |
| `BUILD-PLAN-SATURDAY.md` | Spec for Saturday, approved with Riley's answers |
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
| `src/saturday.js` | Saturday's rules, mixed into the engine |
| `src/art.js` | Pixel scenes on a 192 x 72 canvas, one palette for the house and one for *Lantern Hollow* |
| `src/ui.js`, `src/template.html` | The page: choices, autosave by command replay, Copy the transcript |
| `build.py` | Bundles the modules and inlines everything into `dist/index.html` |
| `tests/test.js`, `tests/lib.js` | Every test from the build plan, plus guards |
| `tests/fixtures/friday-01.json`, `weekend-01.json` | Recorded command lists and their exact transcripts |

## Build and test

```sh
cd player-two
python3 build.py
node tests/test.js            # all tests; prints PASS or FAIL per check
node tests/test.js --record   # re-record the replay fixture after a deliberate text change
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
- **Saturday.** Coffee with Wren at 07:30, then nine hours of daylight from 09:00. Upstairs opens, and so does the computer room. Wren stays at your side until 13:00, then packs in her room; walking out on her raises hurt, and coming back lowers it. The neighbor comes at noon and her brother calls at 15:00 in every run. Emptying the hole in her mother's wall returns Friday's pushed-down thoughts, gentler if Wren is near (distance 5 or less) and sharper if she is far. The evening in the den, the Lighthouse Keeper and its lens, 2 a.m., and the second lock on Sunday at 07:12, its note in her own hand under capitals that look like her mother's.

## Changelog

| Version | Date | What changed |
| --- | --- | --- |
| v0.3 | Dec 3, 2026 | Saturday, built from BUILD-PLAN-SATURDAY.md with Riley's answers. 61 checks pass, including every Saturday room able to lock on Sunday and a replay of a recorded weekend. |
| v0.2 | Dec 3, 2026 | Playtest pass. Walking out on Wren at 2 a.m. no longer ends in a dreamless sleep. If 2 a.m. changes which room leads, the kitchen door says so, so the bedtime warning always matches the lock. Watching the sitcom after ten acknowledges her rule. "Go up to your old room" warns that it ends the evening. Her 2 a.m. reply "Tell me." became "I know." The strainer line no longer names a wrong hour. Three new tests guard these. |
| v0.1 | Dec 3, 2026 | The Friday night slice, built from BUILD-PLAN.md. |

## Status

Weekend v0.3. A careful Saturday runs about 2,400 words over about 47 choices, roughly 20 to 25 minutes, under the plan's 30 to 40. Next: Riley plays it, then Sunday's plan.

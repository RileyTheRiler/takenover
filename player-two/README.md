# Player Two

A short narrative game. A woman returns to her late mother's house to empty it in one weekend, and finds the handheld mystery game she played at fourteen. One case in it was never solved: "The Missing Girl." She can only close it by naming herself.

*Player Two* grew out of the *House Taken Over* prototype in this repo, and it reuses that engine's patterns.

**Play the Friday night slice:** https://claude.ai/artifact/1DS5scbGK3cSn5scyGkqor (or open `dist/index.html` in a browser)

Current version: **Friday slice v0.2** (Dec 3, 2026). A save from v0.1 may start over once, because one reply changed.

## Docs

- [Concept](https://claude.ai/artifact/D6EUG1bSS55rtftKjgAzXb)
- [Story and Systems](https://claude.ai/artifact/U7iSWnP2pAJTzKkmd1dkXA), with the Memory bank tab and the symbol lexicon
- [Bible](https://claude.ai/artifact/1GVfjq8qqVoaPZooPaqAeb): rooms, notes, Wren, the family, *Lantern Hollow*, and memory fragments

## In this folder

| Path | What it is |
| --- | --- |
| `BUILD-PLAN.md` | Spec for the first playable slice, Friday night |
| `BUILD-PLAN-SATURDAY.md` | Draft spec for Saturday, waiting on Riley's answers |
| `reference/friday-sketch.html` | Riley's Friday sketch, the standard for tone and writing |
| `src/engine.js` | Rules only, no DOM. Deterministic: a command list replays to the same transcript. |
| `src/data/prologue.js` | Title, name entry, the questionnaire at 14, the Fox in the Hedge |
| `src/data/house.js` | The five ground-floor rooms: notes, easy acts, hard things, objects, thoughts, fragments |
| `src/data/hollow.js` | *Lantern Hollow*, the first night: the bridge, posters, fox, notebook, the case |
| `src/data/story.js` | Arrival, the stairs, the chest, 2 a.m., and the first lock |
| `src/data/wren.js` | Wren's starting variables, their changes, and her line pools |
| `src/art.js` | Pixel scenes on a 192 x 72 canvas, one palette for the house and one for *Lantern Hollow* |
| `src/ui.js`, `src/template.html` | The page: choices, autosave by command replay, Copy the transcript |
| `build.py` | Bundles the modules and inlines everything into `dist/index.html` |
| `tests/test.js`, `tests/lib.js` | Every test from the build plan, plus guards |
| `tests/fixtures/friday-01.json` | A recorded command list and its exact transcript |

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

## Changelog

| Version | Date | What changed |
| --- | --- | --- |
| v0.2 | Dec 3, 2026 | Playtest pass. Walking out on Wren at 2 a.m. no longer ends in a dreamless sleep. If 2 a.m. changes which room leads, the kitchen door says so, so the bedtime warning always matches the lock. Watching the sitcom after ten acknowledges her rule. "Go up to your old room" warns that it ends the evening. Her 2 a.m. reply "Tell me." became "I know." The strainer line no longer names a wrong hour. Three new tests guard these. |
| v0.1 | Dec 3, 2026 | The Friday night slice, built from BUILD-PLAN.md. |

## Status

Friday slice v0.2. Riley answered the Bible's open questions on Dec 3. Next: Riley plays it, and answers the questions at the end of BUILD-PLAN-SATURDAY.md.

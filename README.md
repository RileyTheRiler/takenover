# The Back of the House

> **Player Two**, the current main project, lives in [`player-two/`](player-two/). Play the Friday night slice: https://claude.ai/artifact/1DS5scbGK3cSn5scyGkqor

A small systems prototype for **Common Dream**, after Julio Cortázar's "House Taken Over." Alma and Bruno Quiroga, a sister and brother in their forties, are slowly forced out of their family house by an unseen presence that feeds on what they avoid. You play Alma. Bruno is a fully pre-authored NPC with no runtime AI.

**Play:** open `dist/index.html` in a browser, or the hosted build at https://claude.ai/artifact/4pBbv6z3beAibBpn6etogU

Current version: **v0.3**

## Layout

| Path | What it is |
| --- | --- |
| `src/engine.js` | Game engine and all authored content. No DOM; runs in Node or the browser. |
| `src/ui.js` | Page code: floor plan, log, controls, autosave, transcript copy |
| `src/template.html` | Page shell and styles |
| `build.py` | Inlines engine and UI into `dist/index.html` |
| `dist/index.html` | Single-file playable build |
| `tests/test.js` | Scripted paths to every ending plus a 3,000-run fuzz test |
| `tests/replay.js`, `tests/riley.js` | Replays playtest 1 command by command |
| `tests/levers.js` | Simulated players measuring how much thoughts and sleeping in rooms help |
| `docs/spec.md` | Sibling bible and system spec (snapshot of the living doc) |
| `docs/playtests/` | Playtest transcripts |

## Build and test

```sh
python3 build.py
cd tests
node test.js      # endings + fuzz, prints error count
node replay.js    # playtest 1 on the current engine
node levers.js    # lever simulation
```

## Systems at a glance

- **House:** nine rooms with hidden pressure fed by avoidance. Rooms fall at night: one, then two, then up to four. Each evening the house names the rooms at risk.
- **Thoughts:** 27 memories surface as Alma enters rooms. Let one stay (an hour) or push it down (free, but it shows up in the room later).
- **Bruno:** an eight-hour routine, four hidden variables (denial, need, resentment, grief), a ledger of everything Alma does, and layered reactions. He acts on the house each morning.
- **Keepsakes:** eight objects, lost with their rooms, each with its own gift reaction.
- **Shared dreams:** each night Alma can follow a dream into the room she avoided, and meet Bruno there.
- **Six endings:** Taken; Kept in silence, alone, or together; Left together or alone.

Full design: [docs/spec.md](docs/spec.md) · living doc: https://claude.ai/artifact/MRFDP4cFDtDNNQjnpPJQbn

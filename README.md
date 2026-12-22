# Mini Mafia

A fresh, offline-first Persian/English Mafia moderator app. The current rebuild is an independent implementation inspired by the publicly listed feature set of Mafia Plus; it does not reuse Mafia Plus code, branding, artwork, or audio.

## Implemented in this rebuild

- Persian-first interface with RTL layout and an English toggle.
- Game setup for 4–35 players, editable names, and seat reordering.
- Godfather, Zodiac, and Classic setup labels with configurable hidden-team size.
- Random role distribution and manual per-player role-slot assignment.
- Pass-and-play private role reveal.
- Moderator-controlled night, discussion, and voting phases.
- Optional night outcome recording, vote tally, tie detection, and elimination.
- Player status board, event log, a 5-minute discussion timer, and undo for recorded state changes.
- Persian/English browser speech synthesis when the device provides a suitable voice; on-screen narration remains available as fallback.
- Offline PWA shell and local browser storage for names and game state snapshots.

## Scenario-engine milestone

- Added a data-driven Godfather ruleset foundation for the documented 11-player Nostradamus variant.
- Added role metadata, faction labels, ability-use limits, and first-night / regular-night ordering.
- Added faction counting that distinguishes the independent role.
- Added automated Node tests for the deck, night order, and faction evaluation.

This is a rules-engine foundation, not yet a complete interactive implementation. The current UI still uses its older demonstration role assignment and does not yet execute the new role actions.

## Important limitations — not a finished Mafia Plus equivalent yet

- Godfather role actions are not yet wired into the moderator UI; some role interactions still require rule-level verification.
- Zodiac role deck, action queue, independent-faction interactions, and endgame rules are not implemented.
- The current UI victory check remains the earlier simplified check until the new engine is integrated.
- No automatic game restoration after closing/reloading has been verified.
- Speech quality and availability depend on the browser and installed device voices.
- CI tests cover the scenario-engine foundation, not full gameplay.
- A real browser/device playthrough, voice availability check, and full gameplay QA are still pending. Do not treat it as release-ready.

## Run locally

Serve this directory over HTTP (for example, with any static file server) and open index.html. The service worker is registered only on HTTP(S). No framework or package installation is required.

## Privacy and project boundaries

Game state is stored in the browser's local storage. No server, Supabase, or external database is used. This project is separate from NOTO.

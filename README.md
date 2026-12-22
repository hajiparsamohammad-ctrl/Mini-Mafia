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

- Added and integrated a data-driven Godfather ruleset for the documented 11-player Nostradamus variant.
- Godfather role deck is now used by setup and private role reveal; the team-size field is hidden for this fixed composition.
- Added role metadata, faction labels, ability-use limits, and first-night / regular-night ordering.
- Added moderator entry for Nostradamus's first-night alignment and faction-aware winner evaluation.
- Added an abstract night-resolution function for team choices, blocking, protection, special role checks, recruitment, information reports, and revival.
- Added automated Node tests for the deck, night order, faction counts, alignment-aware winner checks, and key night-resolution cases.

This is a rules-engine foundation, not yet a complete interactive implementation. The current UI still uses its older demonstration role assignment and does not yet execute the new role actions.

## Important limitations — not a finished Mafia Plus equivalent yet

- The Godfather night-resolution engine is implemented and tested as a pure module, but the moderator UI does not yet collect and submit each role's action; some edge-case interactions still require rule-level verification.
- Zodiac role deck, action queue, independent-faction interactions, and endgame rules are not implemented.
- The Godfather UI now uses the new faction-aware winner evaluator; Zodiac and Classic still use the earlier simplified check.
- No automatic game restoration after closing/reloading has been verified.
- Speech quality and availability depend on the browser and installed device voices.
- CI tests cover the scenario-engine foundation, not full gameplay.
- A real browser/device playthrough, voice availability check, and full gameplay QA are still pending. Do not treat it as release-ready.

## Run locally

Serve this directory over HTTP (for example, with any static file server) and open index.html. The service worker is registered only on HTTP(S). No framework or package installation is required.

## Privacy and project boundaries

Game state is stored in the browser's local storage. No server, Supabase, or external database is used. This project is separate from NOTO.

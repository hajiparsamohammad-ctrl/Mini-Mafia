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

## Important limitations — not a finished Mafia Plus equivalent yet

- Scenario role decks are currently simplified placeholders. They are not verified tournament-accurate Godfather or Zodiac rulesets.
- Night abilities are not yet executed through a complete role-by-role action queue. The moderator records the night outcome.
- The current victory check treats all hidden-team roles as one team; three-sided Zodiac victory/alliance rules are not implemented.
- No automatic game restoration after closing/reloading has been verified.
- Speech quality and availability depend on the browser and installed device voices.
- GitHub Actions currently passes JavaScript syntax validation, PWA manifest parsing, and required-file checks.
- A real browser/device playthrough, voice availability check, and full gameplay QA are still pending. Do not treat it as release-ready.

## Run locally

Serve this directory over HTTP (for example, with any static file server) and open index.html. The service worker is registered only on HTTP(S). No framework or package installation is required.

## Privacy and project boundaries

Game state is stored in the browser's local storage. No server, Supabase, or external database is used. This project is separate from NOTO.

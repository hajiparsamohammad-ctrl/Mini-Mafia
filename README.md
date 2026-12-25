# Mini Mafia

A fresh, offline-first Persian/English Mafia moderator app. The current rebuild is an independent implementation inspired by the publicly listed feature set of Mafia Plus; it does not reuse Mafia Plus code, branding, artwork, or audio.

## Implemented in this rebuild

- Persian-first interface with RTL layout and an English toggle.
- Game setup for 5–59 players, editable names, and seat reordering.
- Setup includes a data-driven scenario guide with role teams, descriptions, recommended player count, night order, and rules notes.
- Godfather, Zodiac, and Classic setup presets; Godfather uses a fixed role composition and Zodiac has a draft 10–15 player three-faction deck.
- Random role distribution and manual per-player role-slot assignment.
- Pass-and-play private role reveal.
- Moderator-controlled night, discussion, nomination, defense, and voting phases, routed through a validated phase-transition state machine.
- Day voting is limited to nominated living candidates, validates voter eligibility, detects ties, supports a revote among tied candidates, and records an explicit moderator no-elimination decision.
- Godfather's five-card last-move pack is drawn randomly after a daytime vote-out: identity disclosure, silence of the lambs, handcuff, face change, and beautiful mind. Card effects are processed by the scenario engine and stored in the save state and event history.
- Optional night outcome recording, vote tally, tie detection, and elimination.
- Player status board, event log, a 5-minute discussion/defense timer, and undo for recorded state changes.
- Seat-ordered daily speaking queue for living players; Last Move silence skips affected players, and the moderator can set a 30/45/60/90/120-second timer for each speaker. The queue state and selected duration are persisted.
- Integrated tiny-ava v2 neural speech synthesis for Persian narration (male voice, Parisa, and Mana), with a browser-local model cache and text fallback. The first model download is about 46 MB; the ONNX Runtime Web loader is fetched from jsDelivr.
- Offline PWA shell and local browser storage for names and game state snapshots.
- Atomic two-slot browser persistence with checksum verification, validated recovery and legacy-save fallback.
- Saved-game resume now includes the Undo history and timer deadline/remaining time, not only the visible game state; browser lifecycle recovery still needs real-device QA.

## Scenario-engine milestone

- Added and integrated a data-driven Classic ruleset with one Doctor, one Detective when available, a configurable Mafia team, and simple citizens.
- Classic night processing is wired into the moderator UI: Mafia target selection, Doctor protection, Detective alignment report, Handcuff blocking, and a required night-resolution step before morning.
- Classic setup rejects an initial Mafia parity/majority so a new game does not begin in an already-triggered win state.
- Added and integrated a data-driven Godfather ruleset for the documented 11-player Nostradamus variant.
- Godfather role deck is now used by setup and private role reveal; the team-size field is hidden for this fixed composition.
- Added role metadata, faction labels, ability-use limits, and first-night / regular-night ordering.
- Added moderator controls for the Godfather night phase, including team choice, blocking, protection, information reports, recruitment, and revival.
- Added Nostradamus's first-night information report, forced-alignment rule, and faction-aware winner evaluation; the selected public rules reference counts living Nostradamus as Town for parity.
- Added Citizen Kane's public positive-check reveal and scheduled next-day exit when Kane survives that night.
- Added a draft Zodiac role deck and three-faction winner evaluation, including the final-three decision panel.
- Added automated Node tests for both scenario decks, faction counts, night order, winner checks, and key Godfather night-resolution cases.

This remains an in-progress ruleset. Some role-specific actions are intentionally left under moderator control, and the Zodiac deck is a draft composition rather than a verified tournament preset.

## Important limitations — not a finished Mafia Plus equivalent yet

- The Godfather moderator panel includes the five-card last-move pack. "Silence of the Lambs" now affects the seat-ordered speaker queue and skips the marked players; the app cannot physically mute people in an in-person game. Not every Godfather role interaction is automated; the Leon role remains moderator-managed.
- Zodiac setup, draft role deck, three-faction endgame evaluation, and a guided ordered night-role call sequence are implemented. The moderator still performs and confirms each Zodiac ability; the engine does not yet resolve those ability effects automatically.
- Classic night actions are automated for the selected base rules, but the role composition and Doctor/Detective rules are a Mini Mafia variant and have not been validated against every tournament or Mafia Plus ruleset. The two-team winner check remains simplified.
- Atomic save recovery and persisted Undo/timer state are implemented and covered by Node unit tests; recovery across browser/device lifecycle still needs real-device QA.
- The neural narrator requires a first-time model download (~46 MB) and access to the ONNX Runtime Web CDN during initialization. Browser-level audio output still depends on device playback support.
- CI tests cover the scenario-engine foundation (including Classic night actions, speaker queue, and last-move effects), phase-state transitions, and browser-persistence module, not full end-to-end gameplay.
- Real-device pronunciation, model-cache recovery, and full gameplay QA are still pending. Do not treat it as release-ready.

## Run locally

Serve this directory over HTTP (for example, with any static file server) and open index.html. The service worker is registered only on HTTP(S). No framework or package installation is required.

## Privacy and project boundaries

Game state is stored in the browser's local storage. No server, Supabase, or external database is used. This project is separate from NOTO.


## Custom character library update — 2026-12-23

The first custom-character milestone is now implemented on `rebuild/mafia-plus-base`:

- Create, edit, activate/deactivate, search, filter, and delete custom character records.
- Store structured metadata for team, descriptions, win condition, activation condition, target rules, limitations, effect duration, night order, and ability-use limits.
- A central ability catalog labels custom abilities as **moderator-managed**. The presence of an ability description is not treated as executable game logic.
- Store role artwork as image Blobs in IndexedDB (PNG/JPEG/WebP, maximum 5 MiB); only small role metadata remains in localStorage.
- The PWA shell cache includes the new role-library module.

**Current boundary:** custom characters can be composed into custom scenarios and distributed in a live game. The custom-night scheduler calls living roles with non-passive abilities in the scenario's configured order. The moderator confirms or skips each call, then records the night result (one elimination or no elimination). Ability effects themselves are not automatically executed and remain moderator-managed.


## Custom scenario composer update — 2026-12-23

Custom scenarios can now be created from the custom character library:

- Choose custom characters and set role-slot counts.
- Set minimum, maximum, and recommended player counts (5–59).
- Choose an optional filler role to scale a composition within the selected range.
- Select an automatic Town/Mafia parity winner rule only for exactly those two factions, or require the moderator to select the winner for other faction combinations.
- Scenario records include role-definition snapshots. Starting a game copies the scenario snapshot into that game's state, so later character/scenario edits do not rewrite an active game.
- Custom night uses a persisted ordered scheduler for living role holders with non-passive abilities. Each role call must be explicitly confirmed as manually performed or skipped before the moderator records the night result.
- Custom role abilities and their effects are **not automatically executed**; the scheduler orchestrates and records manual moderator calls only.
- The existing built-in Classic and Godfather engine paths remain intact. Zodiac and custom-role automation are not represented as fully automated.

The CI suite validates custom-role and custom-scenario data models, the custom-night scheduler, role distribution and persistence snapshots, and the existing engine/persistence tests. Browser IndexedDB, image selection, responsive layout, and complete game playthrough still require manual/browser QA.


## Ordered custom-night scheduler update — 2026-12-23

- A per-round schedule is derived from the scenario snapshot's configured night order.
- Only living players assigned to roles with non-passive registered abilities are included.
- Every call has an explicit pending, confirmed, or skipped state; only the first pending call can be advanced.
- The scheduler state is saved with the game and validated against role IDs, player assignments, ability IDs, and the frozen scenario snapshot.
- The moderator must finish or skip all scheduled calls before the night can be resolved.
- **Not automatic:** no custom ability effect is applied by the engine. A moderator still performs the ability according to the scenario rules and records the call. Target selection, protection/attack conflict resolution, blocking/recruitment/revival effects, and general custom ability execution remain future engine work.


### Latest validation

- Commit: 7b4f6a618ba9ab6ff9cf8884962b685ec2407599
- GitHub Actions run #130: success.
- Automated test suite: 82 passed, 0 failed, 0 skipped.
- JavaScript syntax, PWA manifest parsing, and required-file checks passed.
- Browser, IndexedDB image selection, responsive viewport and real-device QA remain outstanding.

## Godfather three-player handshake

The exact final trio of one Town player, one Mafia player, and Nostradamus now has a dedicated engine-level handshake resolver. The moderator records the observed pair; the engine validates the pair, selects Town or Mafia as winner, and records whether Nostradamus is also a winner. The result is persisted and validated on restore. This is based on the Gorgine Godfather/Nostradamus FAQ and is not asserted as a universal rule across all variants. The full scenario remains in progress; see `docs/GODFATHER_RULES_AUDIT.md`.

## Automatic night narrator and daybreak announcements

During guided nights, the narrator automatically announces the night opening and each role's scenario-specific wake/sleep line. At daybreak, it announces the public summary: eliminations, players silenced for the day, revivals, and recognized public bomb/explosion events. The winner announcement names the winning faction and includes Nostradamus as a co-winner when applicable.

The narrator first uses a matching system voice when one is available. If no Persian system voice is available, it automatically initializes the tiny-ava Persian neural voice and queues the current announcement while the model loads (first download about 46 MB). The voice model is cached in the browser; the ONNX Runtime Web loader still requires its CDN on initialization. A user gesture at game start/reveal/resume unlocks audio where the browser requires it. If neural playback fails, the narrator falls back to system speech and never blocks the game flow indefinitely. Guided-night wake/sleep prompts, custom-scenario role calls, daybreak reports, phase changes, voting updates, and winner announcements are spoken in the selected UI language. Bomb announcements are event-driven; no bomb mechanic is claimed unless the active scenario engine emits a bomb event.

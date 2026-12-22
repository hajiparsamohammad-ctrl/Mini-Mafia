# Mini-Mafia Rebuild Plan

## Goal
Rebuild Mini-Mafia as a high-quality in-person Mafia game moderator inspired by the publicly listed feature set of Mafia Plus. This is an independent implementation; do not copy proprietary app code, assets, branding, or audio.

## Safety and scope
- Keep all role abilities fictional and abstract.
- Do not implement realistic weapon, explosive, or real-world harmful-action mechanics.
- Preserve age-appropriate, non-graphic game presentation.

## Repository handling
- Previous implementation is preserved on the existing main branch.
- New work is isolated on `rebuild/mafia-plus-base`.
- Do not modify main or delete previous files during evaluation.

## Required product capabilities
1. Setup: create a game, add up to 35 players, edit names, assign seat numbers, reorder seats.
2. Role setup: scenario presets, manual role counts, random distribution, validation that role count matches player count.
3. Private reveal: pass-and-play role reveal with automatic hiding between players.
4. Game control: explicit phase state machine for setup, reveal, night, day, discussion, voting, and game over.
5. Moderator tools: timers, vote/re-vote, player status, event log, undo/redo, pause/resume.
6. Narration: Persian and English text narration, optional browser speech, visible captions as fallback.
7. Scenarios: Godfather and Zodiac implemented only from a verified, consistent ruleset; role abilities must be data-driven and tested.
8. Persistence: local save/restore first; no external database until the local game engine is stable.
9. QA: unit tests for role assignment, phase transitions, action resolution, voting ties, undo/redo, and win conditions; then browser playthrough.

## Source audit (2026-12-22)
- `saeidtf/mafia`: MIT-licensed React/TypeScript architecture with role/scenario configuration, Zustand state, routes, and game-flow utilities. It was inspected as a reference but not imported.
- Other candidate repositories had no confirmed license or were not retrievable; their code was not copied.

## Rebuild implementation update (2026-12-22)

### Existing UI
- Responsive dark moderator UI, Persian RTL default, English toggle.
- 4–35 player setup, names, seat ordering, random/manual role-slot assignment.
- Private pass-and-play role reveal.
- Moderator-managed night, discussion, voting, elimination, tie detection, status board, event log, undo, and timer.
- Browser speech synthesis for Persian/English with visible-caption fallback.
- Local browser storage for roster and game snapshots.

### New ruleset foundation
- Added `scenario-engine.js` with role metadata for the 11-player Godfather / Nostradamus variant.
- Added the role list, faction definitions, ability metadata, and ordered first-night / regular-night sequence.
- Integrated the Godfather deck into setup and private role reveal.
- Added and connected the Godfather night-action panel for supported role inputs and results.
- Added the first-night Nostradamus report, forced-alignment handling, and faction-aware winner evaluation.
- Added a draft Zodiac 10–15 player deck, three-faction winner evaluator, and final-three decision panel.
- Expanded automated tests for both scenario decks, parity rules, final-three outcomes, and key Godfather night-resolution cases.
- Expanded GitHub Actions to syntax-check the engine and run the Node test suite.

### Source basis and rule caveats
- The Godfather baseline uses the 11-player composition and night sequence documented by WhiteShow: https://whiteshow.online/scenarios/godfather
- Additional exceptions were cross-checked against the Mafia Farid scenario guide: https://mafia.farid.one/scenario-pedar-khande
- Public guides vary on some details. The ruleset is explicitly versioned and ambiguous interactions are not silently treated as universal rules.
- Zodiac is integrated as a draft three-faction ruleset; role-specific actions and exact variant verification remain pending.

### Still incomplete
- Godfather role data and faction evaluation are connected to setup/reveal and the first-night alignment control.
- Some Godfather role-specific actions remain moderator-managed; additional interaction and endgame edge-case tests are pending.
- Zodiac role actions and the exact official composition remain moderator-managed / unverified.
- No real browser/mobile playthrough or device voice test has been completed.
- No Android APK has been produced.

### Next implementation priority
1. Complete non-weapon role-action controls and edge-case validation for the Godfather panel.
2. Verify the draft Zodiac deck and add tests for its moderator-managed role actions.
3. Improve Persian narration and add reliable game restore after reload.
4. Perform browser and mobile gameplay QA.
5. Build and verify the Android package only after gameplay QA.

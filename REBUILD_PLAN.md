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
- `saeidtf/mafia`: MIT license and a modular React/TypeScript architecture with role/scenario configuration, Zustand state, routes, and game-flow utilities. It is the strongest license-cleared codebase inspected so far, but it is not ready to import unchanged. The current night-action lifecycle appears inconsistent: resolved actions are moved out of the pending-action list, while the day transition processes the pending list. Role assignment also needs validation and unbiased shuffling. A deeper test/build audit is required before reuse.
- `UttaraPraveen/The-Mafia-Game`: README and MIT license are present, but the source paths described by its README could not be retrieved from the repository, so it is not currently a usable code base.
- `ahmadhajji/mafia-game`: useful pass-and-play feature reference, but no license file was found; do not copy its code unless the author provides permission or a suitable license.
- `dancheskus/mafia`: close functional reference for moderator workflow, but no license file was found; do not copy its code unless the author provides permission or a suitable license.

## Next actions
1. Inspect the remaining game-flow and win-condition modules in the MIT-licensed candidate.
2. Verify its latest CI/build/test status and inspect known defects.
3. Decide whether to adapt it or use it only as an architectural reference.
4. If selected, import source with its MIT license and attribution, then repair core logic before UI expansion.
5. Implement the Mafia Plus-inspired workflow incrementally and test each milestone.


## Latest work update (2026-12-22)
- Confirmed the source repository contains 81 tracked files (about 323 KB), 42 role definitions, and 5 predefined scenarios.
- Confirmed the source uses React 18, Vite, TypeScript, Zustand, and TanStack Router; package scripts include dev, build, preview, and lint.
- Started the Git-object import into this repository. GitHub rejected the cross-repository tree operation because referenced source blobs are not all present in the destination repository. No import commit was made and the rebuild branch head remains unchanged at the audit-plan commit. This is a transfer limitation, not a build/test result.
- Next transfer method must explicitly recreate missing blobs in the destination, or use a local Git clone/import workflow. Do not claim source import or build verification until completed.

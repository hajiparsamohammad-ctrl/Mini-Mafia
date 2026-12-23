# PRODUCT AUDIT — Mini-Mafia
**Audit date:** 2026-12-23  
**Audited branch:** `rebuild/mafia-plus-base`  
**Audited head:** `4ad012052a04a8c731b8b00627672d2679ad4676`  
**Main head at audit time:** `d4dada5950ae59b76c24de65a45704702f80af84`

## 1. Product-reference review

The official Myket listing and all eight screenshots supplied in the task were opened and reviewed. The reference app communicates its workflow through a mobile-first dark interface, a textured/industrial background, cyan/teal accents with red emphasis, image-led role cards, role configuration/detail panels, a seat/player board, event/result reporting, a timed speaking screen, and a private role-reveal screen.

The current public listing describes these capabilities: night/day control, host-player mode, narration/audio prompts, last-move cards, selected scenarios, up to 35 players, seat ordering, role customization, random role distribution, night-action handling, speaking/vote timing, elimination announcements, and return to a previous night/day state. The listing currently identifies version 2.2.1 and an update date of 1405/07/13. The 35-player limit belongs to the reference product; Mini-Mafia's requested product target is 5–59 players.

Reference constraints:
- Use the reference for interaction patterns and product expectations only.
- Do not copy its code, trademarks, role artwork, audio, or other proprietary assets.
- Keep Mini-Mafia's identity, artwork, and implementation independent.

## 2. Repository and branch audit

Repository: `hajiparsamohammad-ctrl/Mini-Mafia` (public).  
The requested branch exists and is writable by the connected GitHub account. Its head is 137 commits ahead of `main` and 0 commits behind it at audit time. No changes were made to `main`.

The branch is a lightweight static PWA with no package manifest or front-end framework. Its main source responsibilities are:

| File | Current responsibility |
|---|---|
| `index.html` | Persian RTL page shell, setup, private reveal, moderator board, result panel, and script loading |
| `app.js` | DOM rendering, UI event handling, game orchestration, narration, timer, vote/phase controls, undo, and resume |
| `scenario-engine.js` | Scenario definitions, role decks, phase transitions, night resolution for supported presets, voting helpers, last-move effects, and winner evaluation |
| `persistence.js` | Versioned/checksummed two-slot localStorage save, validation, recovery, and legacy-save compatibility |
| `styles.css` | Dark responsive visual system and component styling |
| `voice-worker.js` | Browser worker for local neural speech synthesis; obtains the ONNX Runtime loader and model assets from remote URLs |
| `sw.js` | PWA service-worker cache and offline fallback |
| `tests/*.test.js` | Node built-in test-suite coverage for scenario-engine and persistence behavior |
| `.github/workflows/validate.yml` | JavaScript syntax checks, Node tests, manifest parsing, and required-file checks |

## 3. Verified implementation baseline

### Existing behavior

- Setup supports 5–59 player names and seat reordering.
- Classic, Godfather, and Zodiac presets are present.
- Role assignment supports random distribution and manual role-slot assignment.
- Private pass-and-play role reveal is implemented.
- Phase transitions cover reveal, night, discussion, nomination, defense, voting, last-move, and finished states.
- Vote tally validates living voters and eligible candidates; ties can trigger a revote and a moderator decision.
- Classic night processing currently wires Mafia target selection, Doctor protection, Detective report, Handcuff blocking, and a mandatory resolution step.
- Godfather has a data-driven 11-player baseline, a scalable citizen remainder deck, supported night controls, faction evaluation, Citizen Kane processing, and the five-card last-move pack.
- Zodiac has a draft 10–15 player three-faction deck and winner evaluation; role-specific night actions remain moderator-managed.
- Speaking order, per-speaker timer presets, event history, undo snapshots, timer recovery, and saved-game resume are present.
- Persistence has atomic two-slot checksummed recovery and tests. Current game records are saved in localStorage.

### Current limitations and product gaps

1. There is no dedicated home/navigation experience; setup and live game are the principal views.
2. There is no editable character library or first-class character-detail/editor screen. Role definitions are currently code-owned scenario data.
3. There is no custom scenario builder. The selector only exposes the three built-in presets.
4. There is no general Ability Registry. Ability behavior is implemented through scenario-specific engine functions and UI branches; labels/descriptions must not be mistaken for executable behavior.
5. Custom character artwork is not stored in IndexedDB. The current persistence layer is designed for small game state, not binary image assets.
6. Custom scenarios do not have a general night scheduler or conflict-resolution pipeline.
7. The single-device pass-and-play reveal is not secure against a person inspecting the device/browser state; no separate-device private session protocol exists.
8. Browser/mobile end-to-end gameplay, real-device lifecycle recovery, and audio output QA are not covered by the current CI suite.
9. Voice synthesis requires an initial model download and depends on a remote ONNX Runtime loader; offline readiness depends on successful prior caching.

## 4. Current CI and test baseline

- Workflow: `Validate Mini Mafia`
- The latest push run associated with the audited head was run **#124** and reported **success**.
- The workflow checks JavaScript syntax for the existing source files, runs `node --test tests/*.test.js`, parses the PWA manifest, and checks required app assets.
- This is unit/syntax/PWA-file validation, not browser-level end-to-end verification.

## 5. Implementation strategy

Work remains isolated to `rebuild/mafia-plus-base`. Preserve the existing engine and save formats unless a migration is required and tested.

### Ordered milestones

1. **Character library foundation:** structured custom-role schema, validation, ability metadata with explicit automation/manual status, image storage in IndexedDB, create/edit/activate/deactivate/delete, and unit tests.
2. **Custom scenario builder:** compose role slots from the character library, validate per-scenario min/max and exact deck size, select a scalable role, and snapshot scenario/role definitions when a game starts.
3. **Night orchestration:** general role-order scheduler, operation states, manual fallback for unsupported abilities, event trace, and scenario-configurable resolution pipeline.
4. **UI/UX refinement:** dedicated home navigation, scenario cards, role cards/details, game-stage-specific layouts, consistent responsive RTL components, and accessibility states.
5. **Reliability and QA:** migration tests, restore/undo edge cases, viewport tests, browser end-to-end playthrough, and real-device narration/PWA checks.

## 6. Status vocabulary

- **Complete:** implemented and verified for the stated scope.
- **Partially Implemented:** some paths are implemented, but not the complete requirement.
- **Not Implemented:** no verified implementation exists yet.
- **Needs Manual QA:** automated checks are insufficient to establish real-device/browser behavior.

The status of each milestone must be updated only after code and corresponding tests exist. A visual control alone is not evidence that an engine capability is complete.

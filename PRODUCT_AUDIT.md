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


## 7. Implementation status update — 2026-12-23

The following work was committed to the development branch after the initial audit. These are scoped implementation claims, not a declaration that the full product brief is complete.

| Capability | Status | Evidence / boundary |
|---|---|---|
| Product and repository audit | **Complete** | This audit; reference screenshots reviewed and current branch recorded. |
| Custom character metadata and CRUD | **Complete** | Role library module; schema validation and Node tests. |
| Custom character artwork | **Partially Implemented** | PNG/JPEG/WebP Blobs stored in IndexedDB, 5 MiB limit; browser/device QA still needed. |
| Ability catalog and capability disclosure | **Partially Implemented** | Ability metadata is structured; unimplemented behavior is explicitly marked moderator-managed. |
| Custom scenario composer | **Complete** | Role slots, per-scenario 5–59 limits, filler role, validation, and scenario editing. |
| Role distribution for custom scenarios | **Complete** | Random/manual deck distribution feeds the existing game state; engine and persistence validate exact role counts. |
| Immutable scenario/role snapshot | **Complete** | Snapshot copied into the active game; later catalog edits do not rewrite the active game's stored role definitions. |
| Custom night call scheduler | **Partially Implemented** | Per-round ordered schedule, pending/confirmed/skipped steps, saved/validated progression. Moderator performs ability effects manually. |
| Custom night resolution | **Partially Implemented** | Moderator records one night elimination or no elimination after calls; there is no general conflict pipeline. |
| Built-in Classic and Godfather engine paths | **Existing / preserved** | Baseline tests continue to run; changes are additive to custom-scenario support. |
| Zodiac night role automation | **Not Implemented** | Role-specific actions remain moderator-managed. |
| General custom Ability Registry execution | **Not Implemented** | No user-authored code execution; no automatic custom ability effects. |
| Custom resolution/conflict pipeline | **Not Implemented** | No generic resolution ordering for protection, blocking, recruitment, revival, or simultaneous actions. |
| Full premium redesign of every screen | **Partially Implemented** | Character and scenario areas added with responsive styling; home/navigation, all detail flows, and full game-stage visual redesign remain. |
| Host-player mode with separate-device privacy | **Not Implemented** | Current pass-and-play remains single-device; it is not a secure multiplayer session. |
| Browser/mobile end-to-end testing | **Needs Manual QA** | CI is syntax + Node unit tests + manifest/required-file checks, not Playwright or device QA. |
| Release / deployment | **Not Performed** | No deployment or publication was performed. |

### Commits and CI

- Audit: 7c8ccfc644e3f9817a7b7fc096f2ad1490c4fc6b.
- Character library: f80d5a2813c472e3fc1d3bc1ac5149daeb61177d — CI run #126 succeeded.
- Custom scenario composer: b1ff71ad80f3f714b4328968d75a3c5aae0c6092 — initial CI run #127 exposed a validation omission; that commit is superseded by the fixes below.
- Validation hardening: 66b140bdefe6af11b4d18ac84220fbd46d49059a — initial CI run #128 exposed a faulty test fixture; corrected below.
- Scenario validation and test correction: 18aa7bedda984a6eeef7919b599395a719476abb — CI run #129 succeeded, including all 80 tests at that point.
- Ordered custom-night scheduler: `7b4f6a618ba9ab6ff9cf8884962b685ec2407599` — CI run #130 succeeded; 82 passed, 0 failed, 0 skipped, with syntax, manifest, and required-file checks all green.

The branch remains separate from main. No product release or deployment is implied by these commits.


## 8. Implementation status update — Persian narrator and guided night flow

The night-flow work was added to `rebuild/mafia-plus-base`. It extends the existing Classic and Godfather resolvers; it does not replace them with a separate game engine.

| Capability | Status | Evidence / boundary |
|---|---|---|
| Deterministic night scheduler | **Implemented and unit-tested** | `night-scheduler.js` builds an ordered session for supported built-in scenarios and records pending, confirmed, skipped, paused, ready-to-resolve, and resolved states. |
| Classic night role sequence | **Implemented** | Living, unblocked Mafia, Doctor, and Detective stages are scheduled in order and feed the existing Classic resolver. |
| Godfather night role sequence | **Implemented for the current built-in ruleset** | First-night Nostradamus, one grouped Mafia/Matador stage, Doctor Watson, Citizen Kane, and eligible Constantine stages feed the existing Godfather resolver. Ability limits and current-round blocking are checked when the plan is built. |
| Real player choices | **Implemented** | The scheduler requests actual target/role choices from the UI; it does not invent a player's decision. Invalid or ineligible Mafia targets are rejected. |
| Automatic / semi-automatic / manual night modes | **Implemented for supported flows** | The selected mode is saved in each new game. Automatic resolves after the final confirmed/skipped role; semi-automatic leaves final resolution to the moderator; manual keeps the previous aggregate controls. |
| Persian night narration | **Implemented for the scheduled announcements** | Night opening, role wake/sleep, all-roles-asleep, and dawn announcements use Persian text even when the UI language is English. Custom-scene role calls also use Persian narration. |
| Narrator controls | **Implemented; audio QA pending** | Existing tiny-ava v2 worker is reused; speed and volume controls, replay, stop, pause, and resume are wired. Browser SpeechSynthesis is a fallback and selects `fa-IR` for Persian text. |
| Pause/resume during role narration | **Implemented in application code** | The active step and interrupted sleep/wake announcement are persisted so a paused sequence can resume without silently skipping the current role. |
| Night-flow persistence | **Implemented and unit-tested** | Atomic persistence validates the saved night session against the game's scenario and round; stale-round state is rejected. Starting a new round clears the previous session. |
| Zodiac role-specific night automation | **Not Implemented** | A Persian notice explains that Zodiac role actions remain moderator-managed. |
| Custom ability execution | **Not Implemented** | Custom roles are announced in order, but their effects still require moderator handling and a manual night outcome. |
| Per-role night countdown / timeout policy | **Not Implemented** | There is no independent countdown or automatic timeout policy for each night role yet. |
| Full day-phase narration coverage | **Partially Implemented** | Several discussion, nomination, defense, voting, tie, no-vote, and result announcements are wired; every game event is not yet covered by a complete narration catalog. |
| Fully offline voice runtime | **Not Verified** | The model assets are cached after download, but the voice worker still imports ONNX Runtime from jsDelivr and configures WASM paths there. Do not promise first-run or fully offline narration without a separate browser/device test. |
| Browser / real-device narration QA | **Needs Manual QA** | CI validates syntax, Node tests, manifest and required files. It does not prove that the selected voice is audible, natural, or reliable on mobile devices. |

### Night-flow test and CI evidence

- `night-scheduler.js` and `tests/night-scheduler.test.js` cover ordered role planning, blocked/dead/spent roles, operation advancement, duplicate prevention, pause/resume, and persisted session validation.
- The Classic full-round integration test also verifies that a new round does not reuse the previous night's scheduler session.
- CI run **#161** passed: **99 tests passed, 0 failed, 0 skipped**, plus JavaScript syntax, PWA manifest, and required-file checks.
- Follow-up CI run **#162** covers custom-night announcement recovery; CI run **#164** covers the subsequent voting, nomination, elimination, and no-elimination narration updates. Both passed with 99 tests, 0 failures, and 0 skipped.

The current implementation is a guided night moderator for Classic and the current Godfather ruleset, not a fully autonomous moderator for every scenario. It intentionally waits for real player choices and leaves unsupported scenario abilities to the moderator.


## 9. Follow-up verification — 2026-12-23

- The sequential night flow now keeps the Pause control available while a role announcement is playing. Interrupted wake/sleep announcements are persisted so resuming does not silently skip the active role.
- Wake-announcement completion markers are saved after playback rather than before it; if the page reloads during a wake announcement, the active role is called again instead of being treated as already announced.
- Custom-scenario role-call narration likewise records completion after the announcement, and handles a custom scenario with no night-action roles.
- Day announcements now include nomination added/removed, vote leader awaiting confirmation, second tie awaiting moderator decision, vote elimination, last-move pending state, and ending a day without elimination.
- CI run **#164** passed: **99 tests passed, 0 failed, 0 skipped**; JavaScript syntax, PWA manifest parsing, and required app-file checks also passed.
- Browser-based UI testing, actual audible TTS testing, mobile-device testing, per-role countdown/timeout policy, and full offline voice-runtime verification remain outstanding.

These changes are on `rebuild/mafia-plus-base`; `main` was not modified.

## Godfather three-player endgame update

- Added an engine-owned final-three resolver for exactly one living Town, one living Mafia, and Nostradamus.
- Added a moderator-recorded handshake pair, alignment validation, winner/co-winner calculation, event-log entries, and persisted endgame outcome validation.
- Added unit tests for the three possible handshake pairs, missing alignment, invalid pair, non-matching final-three compositions, and persistence round-trip.
- Rule source: Gorgine's Godfather/Nostradamus scenario FAQ. Farid's page describes Nostradamus parity differently and WhiteShow does not specify this handshake in its summary; see `docs/GODFATHER_RULES_AUDIT.md`.
- **Not yet verified:** browser UI, mobile layout, full-game flow, and CI after this change. The full scenario remains PARTIALLY COMPLETE.

## Narrator and public event reporting

- Added `announcer-engine.js` as a scenario-agnostic formatter for public daybreak events and terminal winner announcements.
- Guided night role calls continue to use each scenario's own wake/sleep text. Browser speech now starts immediately when narration is requested; the offline voice model is optional rather than a prerequisite.
- The daybreak summary identifies night eliminations, players whose silence status applies to the current day, revivals, and bomb/explosion events only when the engine actually emits a public bomb event.
- Private investigation results and protected-player identities are not included in the public announcement.
- Winner narration identifies Town, Mafia, Zodiac, or Independent and calls out Nostradamus as a co-winner when the stored endgame outcome confirms it.
- Automated tests cover report generation and winner/daybreak text. This is not browser QA and does not prove that every device exposes a Persian system voice.
- The current audited scenario engines do not define a bomb role/action. The reporting layer is ready for public bomb events, but no bomb behavior is invented.

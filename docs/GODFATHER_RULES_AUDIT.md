# Godfather Rules Audit — Mini Mafia

## Scope and baseline

- Repository branch audited: `rebuild/mafia-plus-base`
- Audited remote base: `7277f1ce19f8f2d17d64d11194d5365ebfd53761`
- Selected deck: 11-player Godfather / Nostradamus variant.
- This document records verified behavior and gaps; it does not claim the entire scenario is complete.

## Sources and ruleset decisions

| Source | Relevant published rule | Treatment |
|---|---|---|
| [Gorgine — Godfather/Nostradamus](https://gorgine.com/scenarios/godfather/) | Nostradamus is independent, chooses a side, and has a special three-player handshake FAQ. | Primary source for the three-player handshake mechanic. |
| [Farid — Godfather](https://mafia.farid.one/scenario-pedar-khande) | Nostradamus counts as Town for parity regardless of chosen side; also lists special interactions for roles and cards. | Used for parity and selected interaction notes; its 12-role composition differs from this project's 11-role deck. |
| [WhiteShow — Godfather](https://whiteshow.online/scenarios/godfather) | Three-sided scenario; Mafia parity, Town victory after Mafia elimination, and broad role/night order. | Cross-check only; the page does not specify the same handshake detail. |
| [Gorgine — Last Move cards](https://gorgine.com/cat-card/) | General Last Move card descriptions, including Beautiful Mind and Silence of the Lambs. | Cross-check only; card behavior can differ by scenario version. |

### Three-player handshake interpretation

The special case applies only when exactly three living players remain and their roles are exactly one Town, one Mafia, and Nostradamus.

- Town + Nostradamus handshake: Town wins, regardless of Nostradamus's selected side.
- Town + Mafia handshake: Mafia wins.
- Mafia + Nostradamus handshake: Mafia wins; Nostradamus also wins only if he selected the Mafia side.
- If the alignment was not recorded, the engine refuses to resolve the finale.
- The moderator records the observed pair; the game engine validates the combination and determines the result.

This is an interpretation of the Gorgine scenario page's FAQ and should be checked against the exact table/rule version used by the group before treating it as a universal Mafia rule.

## Current implementation audit

| Mechanic | Expected behavior | Actual implementation at audited base | Test coverage | Status |
|---|---|---|---|---|
| 11-player deck | 3 Mafia, 7 Town, 1 independent Nostradamus | Data-driven deck matches composition | Deck test | COMPLETE |
| Nostradamus intro | First-night scan and side selection | Scan result and alignment UI exist | Night-resolution tests | PARTIALLY COMPLETE |
| Mafia parity | Living Nostradamus counts as Town for parity | `evaluateGodfatherWinner` adds independent count to Town | Winner tests | COMPLETE |
| Three-player handshake | Resolve exact Town/Mafia/Nostradamus trio by recorded pair | Engine resolver, UI selection, event log, and persisted outcome added | New unit and persistence tests | IMPLEMENTED; CI pending |
| Godfather night choice | Team elimination, Sixth Sense, or Saul recruitment are mutually exclusive | Choice modes exist; additional role interactions require more audit | Existing night tests | PARTIALLY COMPLETE |
| Matador | Blocks one target; no consecutive repeat | Implemented in night resolver | Existing night tests | PARTIALLY COMPLETE |
| Doctor Watson | Protect one target; self-save limit | Protection and self-save counter exist | Existing night tests | PARTIALLY COMPLETE |
| Leon | Two lifetime actions; selecting a non-Mafia player removes Leon; Godfather vest absorbs first Leon hit; Doctor protection cancels target hit; Matador block prevents action | Engine action, lifetime-use counter, Godfather vest state, UI target input, scheduler wake call, and event log are implemented | Engine and scheduler tests added; CI pending | IMPLEMENTED IN ENGINE; browser playthrough pending |
| Citizen Kane | Positive Mafia report schedules next-day exit if Kane survives | Implemented | Existing Kane tests | PARTIALLY COMPLETE |
| Constantine | Revive eligible eliminated player once | Implemented with slashed/revealed exclusions | Existing tests | PARTIALLY COMPLETE |
| Last Move — Identity Disclosure | Reveal exiting player's role | Implemented | Existing tests | PARTIALLY COMPLETE |
| Last Move — Silence of the Lambs | Silence eligible target(s) according to selected ruleset | Base resolver marks exactly two players; late-game one-target rule not audited here | Existing tests | PARTIALLY COMPLETE |
| Last Move — Handcuff | Block target's night ability for one night | Implemented | Existing tests | PARTIALLY COMPLETE |
| Last Move — Face Change | Swap roles and ability state | Implemented; edge cases remain | Existing tests | PARTIALLY COMPLETE |
| Last Move — Beautiful Mind | Scenario-specific target/guess and rescue rule | Base resolver accepts generic living role guesses; needs the Nostradamus-specific rule | Existing tests | PARTIALLY COMPLETE |
| Night scheduler | Ordered, persisted role calls | Guided scheduler exists; several role effects remain moderator-managed | Scheduler tests | PARTIALLY COMPLETE |
| Day/voting | Complete discussion, nomination, defense, voting and exit | Phase transitions and vote tally exist; full browser playthrough not evidenced | Unit/integration tests | PARTIALLY COMPLETE |
| Persistence/Undo | Restore complete game and history | Atomic save and undo snapshots exist; browser lifecycle QA pending | Persistence tests | PARTIALLY COMPLETE |
| Web/Pass-and-Play | Functional end-to-end flows | Single-device pass-and-play exists; secure multi-device play is not implemented | No browser E2E evidence | PARTIALLY COMPLETE |

## Professional Leon implementation decision

The selected implementation follows the Gorgine Godfather role description: two uses across the game; selecting a non-Mafia player removes Leon; the Godfather vest absorbs the first Leon hit; a Doctor-protected target remains in play; and a Matador block prevents the action. This is a selected published variant, not a claim that every table uses identical rules.

## Validation boundary

The GitHub workflow runs JavaScript syntax checks, Node tests, manifest parsing, and required-file checks. It does not run browser end-to-end tests or real-device/mobile QA.

Do not mark the Godfather scenario complete based on CI alone. Remaining work includes the full role/card audit, complete night/day integration, end-to-end game simulations, browser/mobile QA, and review of all disputed rule interactions.

## Automated narrator and daybreak report update

The guided night flow calls each scheduled role using the scenario's own wake/sleep text. Browser speech is now used immediately for automatic narration, without forcing a 46 MB offline voice download. The enhanced offline Persian voice remains an explicit preparation option. Browser speech still depends on device voice availability and browser audio permission.

At daybreak, the public report summarizes eliminations, players silenced for the current day, revivals, and recognized public bomb/explosion events. It deliberately does not reveal private investigation results or identify protected targets. Bomb reporting is event-driven: the current Godfather engine emits no bomb event, so the narrator will not invent a bomb or claim one occurred.

Winner narration explicitly names the winning faction and adds Nostradamus as a co-winner when the stored Godfather endgame outcome says so. Browser/mobile QA is still required; these changes do not certify every scenario as complete.

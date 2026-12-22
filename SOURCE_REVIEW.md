# Source review — Social Deduction Game

## Decision

The technical base selected for the isolated experiment branch is:

- Upstream: https://github.com/Jens-3/SocialDeductionGame
- Reviewed release: 1.1.0
- Exact upstream commit: 95a1e2375ab1e1ecd1c8ef3912812edd3242577d
- License: AGPL-3.0-only
- Stack: React 19, TypeScript, Vite, Capacitor (Android), PWA
- Data model: local/offline game state with IndexedDB/browser storage

This is a source-selection record, not a claim that the upstream source has already been imported or tested in this repository.

## Why this source

The upstream code contains real domain modules for:
- players, teams, roles, statuses and game state;
- seat order and moving/swapping seats;
- random role assignment by team or by explicitly selected roles;
- private full-screen role reveal;
- configurable ordered night list and generic role actions;
- manual day/night progression and a rewind of the phase clock;
- game log, save/load, templates, import/export and recovery;
- offline PWA and native Android packaging.

The player-count input and domain factory both set a maximum of 50 players, so the reference target of 35 is within the upstream limit.

## Gaps against Mafia Plus

The reviewed upstream guide/code does not provide a confirmed complete equivalent for:
- automatic role-specific spoken narration/wake-up prompts;
- timed discussion and a complete in-app vote-count / ballot workflow;
- dedicated last-move card flow;
- robust undo/redo of individual night actions (phase rewind exists, which is different);
- ready-to-play Persian Godfather and Zodiac scenario packs.

These features must be implemented and tested rather than represented as already available.

## Localization

The reviewed source already includes a Persian (`fa`) catalog and a Persian-Afghan (`fa-AF`) catalog, in addition to English. RTL direction is derived from the locale script and the tests include RTL direction assertions. The Persian catalog exists but needs a terminology and completeness review; examples in the reviewed file include an untranslated tutorial label and inaccurate audio-volume wording. Preserve English, improve Persian copy, and run full RTL visual QA.

## License obligations

The upstream is explicitly AGPL-3.0-only. If we base a distributed or publicly hosted modified app on it, we must preserve its notices and license and provide the corresponding complete source under AGPL-3.0-only to recipients/users in the manner required by that license. This branch must not be relicensed as MIT or proprietary without separate permission from the copyright holder.

## Safety and scope

All character abilities will remain abstract social-game mechanics (for example, select, protect, block, investigate, vote, or change a game status). No real-world weapon instructions or simulations are part of this project.

## Seed data and scenario readiness

The upstream seed library contains one generic Standard Rule Set with six example roles across Good, Neutral and Evil teams. It does not include ready-made Father Godfather or Zodiac scenarios. Those must be authored as separate, validated rule sets; their night order, uniqueness, teams and legal game actions need tests.

## Import and verification status

- The experiment branch was created without changing `main`.
- An isolated GitHub Actions workflow imports the pinned upstream release, runs `pnpm run android:sync`, then runs `pnpm run check` and `pnpm run build`.
- The first attempts exposed two CI setup issues (pnpm bootstrap ordering and generated Capacitor plugin directory); both have been corrected in the workflow.
- The latest workflow run has completed dependency installation and Android sync; the upstream check step is still running. No source import or test/build pass is claimed until it finishes.

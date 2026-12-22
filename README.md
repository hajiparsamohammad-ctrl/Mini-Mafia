# Mini Mafia

A bilingual (Persian / English) offline pass-and-play Mafia game adapted from **Mafia Doctor** by Srusti-26.

## Upstream source and license

- Original repository: https://github.com/Srusti-26/mafia-doctor
- License: MIT
- Upstream copyright: Copyright (c) 2026 Srusti
- The upstream MIT license is preserved in [LICENSE](./LICENSE).

## Current app

- Single-file HTML/CSS/Vanilla JavaScript; no framework or build step.
- Offline-first, pass-and-play flow on one shared device.
- Language toggle: Persian (RTL) and English (LTR).
- Narrator uses the browser's installed speech voices for the selected language. If a matching voice is unavailable, the on-screen narration remains available.
- Player capacity: 4–24.
- Classic mode plus Godfather and Zodiac role decks.
- Scenario role assignment is shuffled and each role is privately revealed to its player.

## Scenario implementation status

See [SCENARIOS.md](./SCENARIOS.md) for role lists, the selected ruleset variants, and the distinction between automated and moderator-assisted abilities.

Some advanced character abilities and edge-case victory rules are not automated yet. The current scenario modes are an MVP foundation, not a claim of full tournament-rule compliance.

## Testing status

- Inline JavaScript syntax has been checked.
- A real browser playthrough, device-specific speech test, and offline/PWA validation have **not** yet been completed.
- Do not treat the current commit as a fully QA-approved release.

## Data and privacy

- Game state currently runs locally in the browser.
- No Supabase connection is used.
- Never connect this project to or modify the NOTO Supabase project.

## Asset note

The upstream HTML referenced seven background images in an `assets/` directory. Those binary assets were not transferred, so the references were replaced with CSS gradient backgrounds.

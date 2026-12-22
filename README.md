# Mini Mafia

Persian-language adaptation project based on **Mafia Doctor** by Srusti-26.

## Upstream source

- Original repository: https://github.com/Srusti-26/mafia-doctor
- License: MIT
- Upstream copyright: Copyright (c) 2026 Srusti
- The upstream MIT license is preserved in [LICENSE](./LICENSE).

## Current approach

We are reusing the upstream single-file HTML/CSS/JavaScript game as the starting point, then adapting and testing it incrementally rather than rebuilding the game from scratch.

The imported upstream version originally targets 4–20 players and includes Mafia, Doctor, and Civilian roles, private pass-and-play role reveals, night/day flow, group voting, timers, and win detection.

## Adaptation roadmap

1. Verify the imported baseline in a browser and document existing behavior.
2. Translate the interface and narration into Persian with RTL layout.
3. Extend player capacity to 24 and test role distribution.
4. Replace generic roles with validated, data-driven rules for the Godfather and Zodiac scenarios.
5. Add player profiles and local match/ranking data.
6. Optionally sync player statistics through a separate Mini Mafia Supabase project. Never connect to or modify the NOTO Supabase project.

## Asset note

The upstream HTML references seven background images in an `assets/` directory. Those binary assets were not transferred in this first import, so their references have been replaced with CSS gradient backgrounds to keep the baseline self-contained.

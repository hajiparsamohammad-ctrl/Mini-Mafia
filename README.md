# Mini Mafia

A Persian, RTL, offline-first pass-and-play Mafia game designed for a class of 24 players.

## Product boundaries

- The local game engine owns role assignment, private reveals, phase transitions, night actions, voting, eliminations, and win checks.
- In-progress games work offline. No live game state or secret role data is sent to a server.
- Supabase is optional and reserved for player profiles, match history, statistics, and rankings in a separate Mini Mafia project.
- The NOTO Supabase project must never be used or modified by this application.

## MVP roadmap

1. 24-player roster and local profile persistence.
2. Scenario selection and data-driven role configuration.
3. Private pass-and-play role reveal with a screen-clear handoff.
4. Night/day state machine, voting, elimination, and win checks.
5. Persian narrator using browser speech synthesis with text fallback.
6. Match result entry and local ranking, followed by optional isolated Supabase sync.

## Stack

Vanilla HTML, CSS, and JavaScript. IndexedDB/local browser storage for local data. Installable PWA support is planned.

## Run locally

Open `index.html` in a modern browser. The app is designed to remain usable without a network connection after its files have loaded.

## Ruleset integrity

Scenario role definitions and action rules must be explicit data, not guessed from scenario names. Until each scenario is validated against its agreed rules, it must be treated as a configurable prototype rather than an authoritative tournament ruleset.

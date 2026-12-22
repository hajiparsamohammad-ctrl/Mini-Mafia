# Scenario rules and implementation notes

This file records the rule variants selected for Mini Mafia. Mafia rules vary between communities and productions; the app must not silently combine incompatible variants.

## Godfather — Nostradamus variant

Selected base composition for 11 players:

- Mafia (3): Godfather, Matador, Saul Goodman.
- Town (7): Dr. Watson, Leon, Homeshahr Kane, Constantine, and three simple Citizens.
- Independent (1): Nostradamus.

The role names and 11-player composition follow the Godfather-with-Nostradamus ruleset described by the reference guide:
https://gorgine.com/scenarios/godfather/

## Zodiac — 11-role variant

Selected base composition:

- Mafia (3): Godfather, Magician, Bomber.
- Town (7): Doctor, Professional, Detective, Guard, Ocean, Gunner, and one simple Citizen.
- Independent (1): Zodiac.

The role set and night-action order are based on the Zodiac scenario guide:
https://gorgine.com/scenarios/zodiac/

The reference guide describes an 11-role scenario and a three-sided game. Other guides describe different player counts and victory details, so this implementation records the selected variant instead of presenting every variant as interchangeable.

## Scaling beyond the base deck

For more than 11 players, the current app adds one basic Mafia role for every four additional players, then fills the remaining slots with simple Citizens. This is a local balancing extension for larger groups, not a canonical rule from the reference scenario. The app supports up to 24 players, but this scaling still needs playtesting.

At 24 players, the current composition is six Mafia, seventeen Town, and one Independent.

## Automated in this MVP

- Scenario selection and shuffled role distribution.
- Private pass-and-play role reveals.
- Team-aware role metadata and win-counting.
- Mafia team target selection.
- Matador / Magician ability blocking.
- Doctor / Watson protection (with the currently implemented self-protection limits).
- Zodiac action on even-numbered nights.
- Detective / Homeshahr Kane private team investigation.
- Guard's basic passive interaction with the Zodiac and Godfather rules.

## Moderator-assisted or incomplete

The following abilities are represented in role cards but are not fully automated: Saul Goodman, Leon, Constantine, Nostradamus side selection, Bomber, Professional, Ocean, and Gunner.

The app also does not yet implement the complete three-player Zodiac chaos / alliance resolution. For now, Zodiac victory is only declared when Zodiac is the sole remaining player. The Godfather scenario's Nostradamus side choice is also not included in automatic team victory calculations.

These limitations must remain visible until the missing rules are implemented and tested.

## Language and narrator

The UI supports Persian and English. The narrator uses `SpeechSynthesis` voices supplied by the user's browser/device; voice availability and pronunciation vary by device. If the requested language voice is unavailable, the narration caption remains visible.

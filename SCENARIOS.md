# Scenario implementation status

## Current UI presets

The setup screen currently offers three labels:

- Godfather (پدرخوانده)
- Zodiac (زودیاک)
- Classic (کلاسیک)

These presets currently provide simplified role-name pools for demonstration and role assignment. They are not yet complete or verified rule implementations.

## Current role assignment

- The moderator chooses the number of hidden-team slots.
- Remaining slots are filled with town roles.
- Random mode shuffles the role deck.
- Manual mode lets the moderator assign each unique role slot to one player; duplicate slot selections are rejected.

## Not implemented yet

- Full scenario-specific night action ordering and resolution.
- Role ability validation, blocking, protection interactions, and edge cases.
- Complete multi-faction Zodiac win conditions and alliance transitions.
- Scenario-specific balancing across every supported player count.

Until those items are implemented against a single, documented ruleset and tested, the app must describe these presets as setup templates rather than complete scenario engines.

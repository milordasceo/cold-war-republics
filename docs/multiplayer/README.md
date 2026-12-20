# Multiplayer Structure

## Core Decision (2026-12-20)

The shared-world / multi-region meta-layer is **cancelled**. The game focuses on a single match that can support more than 5 participants.

## Match Structure

A match consists of multiple republics on one shared map with buffer zones between neighbors.

Previous assumption of exactly 5 participants (3 humans + 2 bots) is open for revision. Target is a larger number of players (exact size to be determined).

### Positioning

All human players should have comparable starting positions and neighbor relations. No systematic positional advantage (e.g. permanent “center” slot).

Possible approaches:
- Symmetric or near-symmetric arrangement.
- Layouts where every republic has a similar number and type of borders.
- Randomized or balanced starting resource distribution to offset any residual positional differences.

### Bots

Bots remain available to fill empty slots or provide additional neighbors. They start moderately developed and form basic trade (see `docs/bots/`).

## Blocs

- Joining a bloc must be a **conscious and non-trivial** decision.
- Minimal activity requirements exist to filter out players who start and immediately abandon.
- Inactive players can be replaced after a period of inactivity.
- A shared chat or portal for bloc members is desirable for coordination inside the match.

## Design Intent

- One self-contained match is the primary experience.
- Larger player count increases diplomatic and border complexity without requiring a cross-match meta-layer.
- Fair positioning and conscious bloc membership remain important.

## Open Questions

- Target number of participants per match (humans + bots).
- Concrete map layout that keeps positions fair at higher player counts.
- How blocs function and interact when there are more than two possible alignments.
- Replacement rules for inactive players.
- Whether matches are persistent or have a defined duration/season.

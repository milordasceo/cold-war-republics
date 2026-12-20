# Multiplayer Structure

## Core Decision (2026-12-20)

The shared-world / multi-region meta-layer is **cancelled**. The game focuses on a single match that can support more than 5 participants.

## Match Structure

A match consists of up to **15 participants** (including bots) on one shared map with buffer zones between neighbors.

### Territory Size

Two options are available when joining the game:

- **Medium**: 50% smaller than a standard *Workers & Resources: Soviet Republic* map.
- **Large**: 20% smaller than a standard *Workers & Resources: Soviet Republic* map.

### Starting Resources

- **Basic resources** are available to everyone.
- **Rare resources** can appear in normal quantities or in small quantities (randomized per republic).

### Borders / Geometry

Every republic must have **between 3 and 5 borders** with neighboring republics.

This ensures comparable diplomatic and border pressure for all participants. No systematic positional advantage (e.g. permanent “center” slot).

### Bots

Bots remain available to fill empty slots or provide additional neighbors. They start moderately developed and form basic trade (see `docs/bots/`).

## Match Start (Proposed — Call of War style)

Inspired by *Call of War*:

- Matches are created with up to 15 slots.
- Players join by selecting a free republic slot and choosing territory size (Medium / Large).
- The match starts once a minimum number of human players has joined (exact threshold to be decided, e.g. 4–5).
- Remaining empty slots are filled by bots.
- Late joining is possible for a limited period after start (e.g. first 3–5 in-game days) if free slots remain.
- Inactive players are replaced by bots after a period of inactivity.

This model is under discussion.

## Blocs

- Joining a bloc must be a **conscious and non-trivial** decision.
- Minimal activity requirements exist to filter out players who start and immediately abandon.
- Inactive players can be replaced after a period of inactivity.
- A shared chat or portal for bloc members is desirable for coordination inside the match.

## Design Intent

- One self-contained match is the primary experience.
- Up to 15 participants with 3–5 borders each creates meaningful diplomacy and border complexity without a cross-match meta-layer.
- Two clearly defined territory sizes and fair resource baselines keep starting conditions comparable.
- Match start should allow matches to begin without waiting for a full 15 players, while still permitting limited late joins.

## Open Questions

- Minimum number of human players required to start a match.
- Length of the late-join window after match start.
- Exact rules and timing for replacing inactive players with bots.
- Concrete map generation algorithm that guarantees 3–5 borders per republic while supporting the two size options.
- How blocs function and interact when there are more than two possible alignments.
- Whether matches are persistent or have a defined duration/season.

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

## Match Start & Time

- A match starts as soon as **at least 3 human players** have joined.
- Time begins running for those players immediately.
- **Time cannot be accelerated or paused.**
- **1 real-life day = 6 in-game months.**
- Additional players can join within the next **5 real days** after the match starts (if free slots remain).
- Remaining empty slots are filled by bots.
- Inactive players can be replaced by bots after a period of inactivity.

## Blocs

- Joining a bloc must be a **conscious and non-trivial** decision.
- Minimal activity requirements exist to filter out players who start and immediately abandon.
- Inactive players can be replaced after a period of inactivity.
- A shared chat or portal for bloc members is desirable for coordination inside the match.

## Design Intent

- One self-contained match is the primary experience.
- Up to 15 participants with 3–5 borders each creates meaningful diplomacy and border complexity without a cross-match meta-layer.
- Two clearly defined territory sizes and fair resource baselines keep starting conditions comparable.
- Matches start quickly (minimum 3 players) and run in fixed real-time, with a limited late-join window.

## Open Questions

- Exact rules and timing for replacing inactive players with bots.
- Concrete map generation algorithm that guarantees 3–5 borders per republic while supporting the two size options.
- How blocs function and interact when there are more than two possible alignments.
- Whether matches have a defined maximum duration/season or continue indefinitely.

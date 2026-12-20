# Multiplayer Structure

## Core Decision (2026-12-20)

The shared-world / multi-region meta-layer is **cancelled**. The game focuses on a single match that can support more than 5 participants.

## Match Structure

A match consists of up to **15 participants** (including bots) on one shared map with buffer zones between neighbors.

### Territory Size

Each republic’s map size can differ, but not significantly. The size is chosen when the player joins the game.

### Starting Resources

- **Basic resources** are available to everyone.
- **Rare resources** can appear in normal quantities or in small quantities (randomized per republic).

### Borders / Geometry

Every republic must have **between 3 and 5 borders** with neighboring republics.

This ensures comparable diplomatic and border pressure for all participants. No systematic positional advantage (e.g. permanent “center” slot).

### Bots

Bots remain available to fill empty slots or provide additional neighbors. They start moderately developed and form basic trade (see `docs/bots/`).

## Blocs

- Joining a bloc must be a **conscious and non-trivial** decision.
- Minimal activity requirements exist to filter out players who start and immediately abandon.
- Inactive players can be replaced after a period of inactivity.
- A shared chat or portal for bloc members is desirable for coordination inside the match.

## Design Intent

- One self-contained match is the primary experience.
- Up to 15 participants with 3–5 borders each creates meaningful diplomacy and border complexity without a cross-match meta-layer.
- Fair resource baselines and limited territory size variation keep starting conditions comparable.

## Open Questions

- Exact distribution of human vs bot slots within the 15 maximum.
- How territory size is selected and constrained at join time.
- Concrete map generation algorithm that guarantees 3–5 borders per republic.
- How blocs function and interact when there are more than two possible alignments.
- Replacement rules for inactive players.
- Whether matches are persistent or have a defined duration/season.

# Multiplayer Structure

## Core Decision (updated 2026-12-21)

The shared-world / multi-region meta-layer is **cancelled**. The game focuses on a single match that can support more than 5 participants.

## Match Structure

A match consists of up to **15 participants** (including bots) on one shared map with buffer zones between neighbors.

### Territory Size

All republics have the **same territory size**: approximately **50% smaller** than a standard *Workers & Resources: Soviet Republic* map.

Variable sizes were cancelled — WRSR maps are too large for a multiplayer match with up to 15 republics.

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
- Additional players can join within the next **5 real days** after the match starts (if free slots remain).
- Remaining empty slots are filled by bots.

### Time System — Hybrid Active / Offline

- **While the player is actively online** and managing the game (construction, logistics, operations): progress is faster. Speed depends on the player’s efficiency and the quality of their infrastructure.
- **Before logging off**, the player can set instructions / tasks for their party / government. These continue to execute while the player is away.
- **While offline**, the same tasks progress, but significantly slower (example given: ~5× slower than when the player is actively present).

In a 2–3 hour active session the player should be able to accomplish something meaningful: a border military operation, construction of several buildings, setting up or adjusting logistics routes, diplomatic actions, etc.

### Inactive Players

- While the player is absent, the republic continues to develop autonomously in a limited economic mode focused on self-sufficiency (minimal trade). It behaves like a low-capability bot centered on internal supply.
- If the player does not log in for **5 real days**, the republic fully converts into a regular bot and is controlled by the standard bot AI from that point.

## Blocs

- Blocs are **optional**. Players are not required to join a bloc. Non-alignment is a fully supported path.
- Joining a bloc must be a **conscious and non-trivial** decision.
- Minimal activity requirements exist to filter out players who start and immediately abandon.
- Inactive players can be replaced after a period of inactivity.
- A shared chat or portal for bloc members is desirable for coordination inside the match.

## Design Intent

- One self-contained match is the primary experience.
- Up to 15 participants with 3–5 borders each creates meaningful diplomacy and border complexity without a cross-match meta-layer.
- Uniform territory size and fair resource baselines keep starting conditions comparable.
- Hybrid time system rewards active play while still allowing limited offline progress via tasks.
- Matches start quickly (minimum 3 players) with a limited late-join window.

## Open Questions

- Exact speed ratio between active and offline modes, what kinds of tasks can be queued for offline execution.
- What happens to queued offline tasks when a republic converts to a bot after 5 days of inactivity.
- Concrete map generation algorithm that guarantees 3–5 borders per republic with uniform territory size.
- How blocs function and interact when there are more than two possible alignments.
- Whether matches have a defined maximum duration/season or continue indefinitely.

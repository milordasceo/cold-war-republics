# Cold War Republics

**Documentation repository** for a multiplayer city-builder / planned-economy simulation.

Inspired by *Workers & Resources: Soviet Republic*, but built from the ground up around neighboring republics, a shared buffer zone, Cold War tension, and local conflicts.

## Status

Early design / documentation phase. No code yet.

## Core Pitch

You run a planned-economy republic during the Cold War. Your republic sits next to others (human players and AI bots). Between you is a configurable buffer zone where both sides can build, trade, and contest control. Beyond the buffer, visibility is limited and requires active reconnaissance. Diplomacy, trade, sabotage, and limited military pressure all matter.

## Documentation Structure

Documentation is organized into thematic folders. Each folder contains a main `README.md` (overview + links) and separate files for specific features or mechanics.

| Folder | Topic |
|--------|-------|
| [docs/vision/](docs/vision/) | High-level vision, design pillars |
| [docs/core-loop/](docs/core-loop/) | Core gameplay loop |
| [docs/world-and-map/](docs/world-and-map/) | Map generation, resources, layout |
| [docs/borders/](docs/borders/) | Buffer zone, customs, visibility, border movement, illegal routes |
| [docs/economy/](docs/economy/) | Planned economy, production chains, transport |
| [docs/citizens/](docs/citizens/) | Population, needs, loyalty |
| [docs/diplomacy/](docs/diplomacy/) | Blocs, reputation, events |
| [docs/military/](docs/military/) | Sabotage, border pressure, limited combat |
| [docs/multiplayer/](docs/multiplayer/) | Match structure (3 humans + 2 bots), meta-layer |
| [docs/bots/](docs/bots/) | Bot economy and behavior |
| [docs/progression/](docs/progression/) | Goals, win conditions |
| [docs/glossary.md](docs/glossary.md) | Terms |

**Decision log**: [CHANGELOG.md](CHANGELOG.md)  
**Open questions roadmap**: [docs/roadmap-questions.md](docs/roadmap-questions.md)

## Principles

- Document decisions, not just features.
- Prefer clarity and realism over pure fantasy.
- Address known pain points of similar games (onboarding, feedback, logistics AI, late-game stagnation).
- Keep military and conflict *local* and logistics-affecting rather than full RTS.

## Workflow

After each design discussion:
1. Update relevant feature files and the folder’s main README.
2. Update higher-level docs (vision, core loop, etc.) if the change affects them.
3. Add an entry to `CHANGELOG.md`.
4. Update the roadmap questions file.
5. Update this README only if the overall structure or pitch changes.

---

*This is a living design document. Changes are tracked in CHANGELOG.md and git history.*
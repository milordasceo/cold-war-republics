# Cold War Republics

**Documentation repository** for a multiplayer city-builder / planned-economy simulation.

Inspired by *Workers & Resources: Soviet Republic*, but built from the ground up around neighboring republics, a shared buffer zone, Cold War tension, and local conflicts.

## Status

Early design / documentation phase. No code yet.

## Core Pitch

You run a planned-economy republic during the Cold War. Your republic sits next to others (human players and AI bots) on a single shared map (up to 15 participants). Between you is a configurable buffer zone where both sides can build, trade, and contest control. Beyond the buffer, visibility is limited and schematic by default. Diplomacy, trade, sabotage, limited military pressure, and continuous achievable goals all matter.

Victory is long-term and requires full self-sufficiency (internal or via stable trade) plus full border control. Blocs are optional; solo victory is fully supported.

## Documentation Structure

Documentation is organized into thematic folders. Each folder contains a main `README.md` (overview + links) and separate files for specific features or mechanics.

| Folder | Topic |
|--------|-------|
| [docs/vision/](docs/vision/) | High-level vision, design pillars |
| [docs/borders/](docs/borders/) | Buffer zone, customs, visibility, border movement, illegal routes, hostages |
| [docs/economy/](docs/economy/) | Planned economy, production chains, transport, early fixed trade, airlifts |
| [docs/citizens/](docs/citizens/) | Population, needs, loyalty, migration |
| [docs/military/](docs/military/) | Infantry equipment, sabotage, counter-intelligence, local pressure |
| [docs/diplomacy/](docs/diplomacy/) | Optional blocs, propaganda, tourism, events & goals |
| [docs/multiplayer/](docs/multiplayer/) | Single match structure (up to 15), hybrid time, inactive players |
| [docs/bots/](docs/bots/) | Bot starting conditions and post-year-2 opinion formation |
| [docs/roadmap-questions.md](docs/roadmap-questions.md) | Multi-level open questions |
| [docs/glossary.md](docs/glossary.md) | Terms |

**Decision log**: [CHANGELOG.md](CHANGELOG.md)

## Principles

- Document decisions, not just features.
- Prefer clarity and realism over pure fantasy.
- Address known pain points of similar games (onboarding, feedback, logistics micro, late-game stagnation).
- Keep military and conflict *local* and logistics-affecting rather than full RTS.
- Always provide achievable goals so the player has clear direction.

## Workflow

After each design discussion:
1. Update relevant feature files and the folder’s main README with full details.
2. Update higher-level docs (vision, etc.) if the change affects them.
3. Add an entry to `CHANGELOG.md`.
4. Update the roadmap questions file.
5. Update this README only if the overall structure or pitch changes.

---

*This is a living design document. Changes are tracked in CHANGELOG.md and git history.*

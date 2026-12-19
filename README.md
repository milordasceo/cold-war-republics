# Cold War Republics

**Documentation repository** for a multiplayer city-builder / planned-economy simulation.

Inspired by *Workers & Resources: Soviet Republic*, but built from the ground up around neighboring republics, a shared buffer zone, Cold War tension, and local conflicts.

## Status

Early design / documentation phase. No code yet.

## Core Pitch

You run a planned-economy republic during the Cold War. Your republic sits next to others (human players and AI bots). Between you is a configurable buffer zone where both sides can build, trade, and contest control. Beyond the buffer, visibility is limited and requires active reconnaissance. Diplomacy, trade, sabotage, and limited military pressure all matter.

## Documentation Structure

| File | Topic |
|------|-------|
| [docs/01-vision-and-pillars.md](docs/01-vision-and-pillars.md) | High-level vision, design pillars |
| [docs/02-core-loop.md](docs/02-core-loop.md) | Core gameplay loop |
| [docs/03-world-and-map.md](docs/03-world-and-map.md) | Map generation, resources, layout |
| [docs/04-borders-and-buffer-zones.md](docs/04-borders-and-buffer-zones.md) | Buffer zone, customs, visibility, border movement |
| [docs/05-economy-and-logistics.md](docs/05-economy-and-logistics.md) | Planned economy, production chains, transport |
| [docs/06-citizens-and-society.md](docs/06-citizens-and-society.md) | Population, needs, loyalty |
| [docs/07-diplomacy-and-cold-war.md](docs/07-diplomacy-and-cold-war.md) | Blocs, reputation, events |
| [docs/08-military-and-local-conflicts.md](docs/08-military-and-local-conflicts.md) | Sabotage, border pressure, limited combat |
| [docs/09-multiplayer-structure.md](docs/09-multiplayer-structure.md) | Match structure (3 humans + 2 bots), meta-layer |
| [docs/10-bots-and-ai.md](docs/10-bots-and-ai.md) | Bot economy and behavior |
| [docs/11-progression-and-victory.md](docs/11-progression-and-victory.md) | Goals, win conditions |
| [docs/glossary.md](docs/glossary.md) | Terms |

## Principles

- Document decisions, not just features.
- Prefer clarity and realism over pure fantasy.
- Address known pain points of similar games (onboarding, feedback, logistics AI, late-game stagnation).
- Keep military and conflict *local* and logistics-affecting rather than full RTS.

---

*This is a living design document. Changes are tracked via git history.*
# Bots & AI

## Role

Bots occupy republic slots in a match. They are full economic and diplomatic actors, not simple placeholders.

## Starting Conditions

- Bots start **moderately developed**.
- At minimum, they have established extraction of at least one raw resource.
- They form the **basic international trade** from the beginning of the match.
- Receive a randomized set of resources that supports this starting level.

## Development Instructions

Bots follow an initial development instruction focused on:
1. Maintaining and expanding their starting resource extraction.
2. Covering basic internal needs.
3. Sustaining and growing trade flows.

## Behavior After Year 2

For the first 2 years, bots simply develop themselves and treat all neighbors neutrally.

After **2 in-game years**, opinion toward a specific neighbor is formed based on the interactions that occurred during those 2 years (if any).

- If there was little or no interaction, opinion forms with a random probability component.
- Strong local factors that influence opinion: events in the buffer zone and the nature of trade relations.
- Global factors also matter. Example: if the bot is in one bloc and the player is in the opposing bloc, and the player’s bloc mates begin military actions against the bot’s bloc mates elsewhere on the map, the bot’s attitude toward the player should shift accordingly (creating pressure to act against the player even if direct relations were previously neutral).

Bots may still develop bloc preferences over time, but this does not force human players into blocs.

## Inactive Player Conversion

When a human player is inactive, their republic develops autonomously in a limited economic mode focused on self-sufficiency. After **5 real days** of absence it fully converts to a regular bot.

## Design Goals

- Bots should create meaningful pressure without requiring constant micro from the player.
- Their economic decisions should be readable enough that a skilled player can anticipate or exploit them.
- Early trade from bots provides a stable baseline; later interaction-based opinions add geopolitical tension.

## Open Questions

- Exact starting development level and which resources are guaranteed.
- Exact weights and formulas for opinion formation after year 2.
- What happens to queued offline tasks when a republic converts to a bot after 5 days.
- Fog of war symmetry with players.

# Bots & AI

## Role

Bots occupy republic slots in a match (typically 2 out of 5). They are full economic and diplomatic actors, not simple placeholders.

## Starting Conditions

- Receive a randomized set of resources.
- Develop according to a mathematical priority model:
  1. Cover basic internal needs (food, power, housing, transport).
  2. Build export capacity.
  3. Invest in security, intelligence, or military capacity according to personality.

## Behavior

- Can act moderately aggressively (border pressure, trade restrictions, support for internal dissent).
- Aggression and competence levels can be varied at match generation (ranked bots).
- They respond to player actions in the buffer zone and to reputation/bloc status.

## Design Goals

- Bots should create meaningful pressure without requiring constant micro from the player.
- Their economic decisions should be readable enough that a skilled player can anticipate or exploit them.
- Later versions may support different bot “personalities” (isolationist, trader, hardliner, opportunist).

## Open Questions

- Exact decision-making architecture (utility AI, goal-oriented, hybrid).
- How much information bots have versus players (fog of war symmetry).
- Difficulty scaling and personality generation.

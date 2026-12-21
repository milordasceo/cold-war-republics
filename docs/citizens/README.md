# Citizens, Jobs & Loyalty

## Overview

Citizens are the workforce and the social base of the republic. The design aims to address common WRSR complaints (teleporting workers, lack of fixed jobs) while keeping systems performant and readable.

Citizen simulation is not ultra-deep individual life simulation. It is lightweight enough for performance but sufficient for aggregate statistics and mood/loyalty effects.

## Fixed Workplaces

Assigned (fixed) workplaces are a desired feature.

- Implementation must not significantly hurt performance.
- The system should be optional or carefully optimized so players who prefer flexibility are not forced into heavy micromanagement.

## Needs

Citizen needs are basic and logical, not overdone with macro systems like pollution.

Examples of important needs:
- Access to medicine.
- Safety / crime level.
- Supply satisfaction: enough shops with sufficient food and clothing.
- Optional light mechanics such as alcohol.

Needs should be important enough that the player must pay attention to them, but not excessive.

## Loyalty

Loyalty is primarily driven by:
- Living standards (housing, goods, services, wages).
- Ideology / internal political factors.

**Neighbor influence is conditional only:**
- Felt when a tourist agreement exists with that neighbor, or
- When the neighbor is actively conducting propaganda toward your citizens.

There is no automatic loyalty pressure simply from sharing a border.

## Migration

- Mandatory mechanic.
- Realistic: if citizens are highly dissatisfied, they can cross the border.
- Cannot be fully prevented — illegal crossing is possible.
- Legal crossing through main customs can be restricted via laws.

## Related Systems

- Propaganda (strong internal influence on mood; weaker external if no broadcasting ban).
- Tourism (full mechanic that can influence relations and loyalty under certain conditions).
- Laws (affect migration, loyalty, and many other systems; detailed design deferred).

Hostage and coercion mechanics exist as a small supporting system tied to buffer captures.

## Open Questions

- Exact performance budget and technical approach for fixed workplaces and lightweight citizen simulation.
- Whether fixed workplaces are fully optional or a recommended default with a flexible fallback.
- Precise loyalty formulas and thresholds for productivity / emigration / dissent.
- How tourist agreements and propaganda campaigns are established and countered.

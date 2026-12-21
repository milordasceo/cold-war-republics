# Cold War Republics

A multiplayer planned-economy game in the Cold War. Design documentation only. The repository contains no playable build.

## What the player does

A border closure stops coal deliveries. The steelworks still has two shifts of stock. You can send a train through a neighbor, pay for a small airlift, or cut production to keep the settlement supplied. Each option changes what you can finish before you sign off. When you return, the game shows which instruction worked, which failed, and what you can do next.

Up to 15 republics share one match. Each has 3–5 neighbors. Players develop industry, negotiate access to shared resources and defend their side of the border. The Cold War increases pressure from year 2 or 3. Local conflict matters because it can interrupt that economy.

Victory requires **both self-sufficiency and control of every border**. Domestic production and reliable deliveries from bloc allies can qualify. Trade with other partners remains useful. A non-aligned republic can win with its own production and conventional reconnaissance.

## How to read the rules

- **Decision** records the agreed direction. A later explicit correction supersedes an earlier suggestion.
- **Proposal** describes a complete way to playtest that direction. All subsections, formulas, cases and values under a proposal share that status until the next heading of equal or higher rank.
- **Example** gives a reproducible situation. Its numbers are illustrative. **Open** means a choice still needs a decision or playtest.

Start with the [first session](docs/vision/onboarding.md), follow a [year of decisions](docs/vision/goals.md), then check [how a match ends](docs/vision/victory.md).

## Design reference

| Question | Where the rule lives |
|---|---|
| What should a session feel like? | [Vision and core loop](docs/vision/README.md) |
| Who joins, and what keeps running at night? | [Multiplayer](docs/multiplayer/README.md), [map](docs/multiplayer/map.md), [clocks and handover](docs/multiplayer/time.md) |
| Who can build, cross, see or capture? | [Borders and customs](docs/borders/README.md) |
| How do goods reach a shop or a factory? | [Economy](docs/economy/README.md), [production](docs/economy/production.md), [trade](docs/economy/trade.md) |
| What can allies research together? | [Technology](docs/economy/research.md) |
| Who works, moves or supports a law? | [Citizens](docs/citizens/README.md), [work and migration](docs/citizens/population.md), [laws](docs/citizens/laws.md) |
| What can a small republic field? | [Military](docs/military/README.md), [operations and counter-intelligence](docs/military/operations.md) |
| What changes across the border? | [Diplomacy and blocs](docs/diplomacy/README.md), [tourism and broadcasting](docs/diplomacy/influence.md) |
| How do computer-controlled neighbors decide? | [Bots](docs/bots/README.md), [opinion and response](docs/bots/decisions.md) |
| What still needs a decision? | [Four-level roadmap](docs/roadmap-questions.md), [glossary](docs/glossary.md), [decision history](CHANGELOG.md) |

## Updating the design

Discuss one question at a time, in level order. After an answer, update the feature file, its folder index and every rule that consumes the result. Update the roadmap status and record the change and reason at the top of the decision history. Change this index when the pitch or navigation changes. Keep private conversations and account information out of this public repository.

# Multiplayer and joining a match

## Decisions

One match contains up to 15 republics, including bots. Each participant runs one republic. There is no cross-match market, political pressure or required global account progression. A republic has 3–5 neighbors, a common territory size and access to basic resources. See [map generation](map.md).

Start as soon as three humans join. Bots run remaining seats. Additional players can join available seats for five real days after the start. After five real days of absence a human republic passes to a regular bot. These are separate deadlines. See [time and government instructions](time.md).

Players can remain independent or join a [bloc](../diplomacy/README.md). All paths use the [same victory check](../vision/victory.md).

## Proposal: seat ownership

| State | Who issues orders? | Can a newcomer claim it? | Next transition |
|---|---|---|---|
| Lobby reservation | Nobody spends or produces yet | Only after the owner releases it | Third confirmed human starts the match |
| Unclaimed starting seat | Regular economic bot | Yes, before the entry deadline | Human claim or entry window closes |
| Human present | Current player | No | Departure, disconnect or result |
| Human away | Limited government with approved instructions | No | Return before timeout or permanent conversion |
| Regular bot after conversion | Standard bot | No under this proposal | Match result |
| Finished | Results are read-only | No | None |

### Handover to a late arrival

1. List only seats without a prior human owner. Show public indicators, neighbor count, known opening terms and the remaining entry time. Hide private stocks and intelligence until the claim succeeds.
2. Resolve simultaneous claims in match order. Recheck the seat and deadline at confirmation. Give the second claimant the refreshed list. A full match stays closed even if a player temporarily disconnects.
3. Transfer the existing republic intact. Keep its production, people, budget, construction, treaty obligations, trade lock, known contacts and incident history. Remove the bot's uncommitted plans. Reveal the first decision and current risks.
4. Use the shared game date for goals and restrictions. Provide [onboarding](../vision/onboarding.md) at the first unmet step. Never grant another starter village or reset an opening agreement.

### Boundary cases

- A lobby with two humans and thirteen bots waits. The third human starts every economy once. A later disconnect leaves the match running.
- At exactly 120 hours after start, a new claim fails. A returning owner uses the independent absence deadline.
- A player who joins at hour 119 and leaves at hour 120 keeps the seat until hour 240. A claim cannot turn a republic into a second human seat.
- A match with no connected humans continues to honor existing commitments. Whether to end an entirely bot-controlled match early remains open.

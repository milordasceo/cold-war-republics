# Time, government instructions and absence

## Decisions

Active management makes work progress faster. Buildings, transport, workers and supplies affect completion. Before leaving, the player can issue instructions to the government. The same work might take about five times longer unattended. A meaningful outcome should fit a 2–3 hour active session. The fixed conversion of a real day to six game months was superseded.

During absence the republic focuses on self-supply and minimal trade. After five real days away it becomes a regular bot. The optional daily playtime limit of about five hours remains undecided.

## Proposal: separate three clocks

| Clock | Drives | Never changes because of |
|---|---|---|
| Real elapsed time | Entry closes at match start + 120 hours. Conversion occurs at last departure + 120 hours | Game speed, time zone, local clock or a long construction queue |
| Shared game calendar | Shipments, needs, contracts, quarterly proposals, annual reviews, bot neutrality and escalation | An individual signing in or out |
| Work progress | Approved construction, repairs, installation and internal planning | Opening a second client or refreshing the screen |

For a first playtest use one game month per six real hours. A quarter then takes 18 hours, a year 72 hours and the opening entry window spans 20 game months. This candidate keeps late entry inside bot neutrality. A one-year trade lock could already have expired. Show the remaining term before claim. Compare the result with slower calendars before setting a permanent rate.

### One calculation for attended and unattended work

Track completed work units. For each uninterrupted interval, add elapsed hours × staffed rate × supply availability × management factor. Test factors of 1 while actively managed and 0.2 under government instructions. A missing required input gives zero output. The management factor applies once to the project. Do not multiply every stage of a delivery chain by it.

A two-hour task receives 30 minutes of active work, then five hours unattended. The player returns to 1.5 active hours of progress and 30 minutes remaining. If supplies ran out after two unattended hours, progress is 0.9 hours and 66 active minutes remain. The same truck arrives at the same game time for both trading partners.

### What can be delegated

| Instruction | Required limits | Stop and report when |
|---|---|---|
| Finish a funded building or repair | Named site, crew, cost ceiling and protected inputs | Access changes, funds run out or the crew is needed for essential services |
| Maintain shops and reserve stocks | Product priority, reserve floor and allowed sources | No valid supplier or stock falls below the safety floor |
| Continue a trade or research commitment | Existing terms, named route or contribution cap | Route closes, eligibility changes or a payment would exceed the cap |
| Defend an existing post | Existing patrol policy and staff ceiling | Patrol loses access or a choice would start a new conflict |

New attacks, captures, border concessions, bloc entry, ransom agreements and new laws require a human decision during limited government. Existing incidents respect shared deadlines. A lost connection uses the latest confirmed instructions. With no plan, maintain basic services and valid minimum commitments. Never infer permission to spend the full treasury.

### Handover at five real days

1. At departure, record remaining work, spent resources, reservations and deadlines once. Measure absence from the end of actual presence. A background refresh cannot extend ownership.
2. While absent, prioritize food, medical service, basic power, existing deliveries and defensive maintenance. Advance feasible instructions within those limits. Leave blocked work visible with its first cause.
3. A return before 120 hours of absence restores control at the current progress value. Show deliveries, shortages, outstanding offers, elapsed decisions and the next proposed goal.
4. At or after 120 hours, transfer once before processing any late order. Keep people, built assets, paid progress, in-transit freight, active agreements, detained workers and incident history. Cancel unstarted discretionary orders and release unused reservations. The bot reassesses partially completed projects without charging twice.
5. The [standard bot](../bots/decisions.md) uses the existing match date and knowledge. It gets no fresh extraction site, neutrality period, new trade terms or reset of a border dispute. The former owner has no automatic right to resume issuing orders.

### Fairness experiment

First measure active time to the first meaningful result, unattended progress per day, unattended shortages and the gap between a two-hour player and an all-day player. Compare an uncapped version with a five-hour daily active-work allowance that falls back to the unattended factor. Keep viewing, essential decisions and emergency responses available in the experiment. A forced logout is not an agreed rule.

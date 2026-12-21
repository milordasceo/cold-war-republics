# Opening trade and emergency transport

## Decisions

Trade through customs works from the start. For **1–3 game years**, the parties cannot change their opening trade relationship or exchange terms. The correction to the original discussion matters: the rule freezes agreements while goods keep moving. Bots supply the first international market.

Airlifts have small capacity and cost about 3× the ordinary market price. One of the trading parties must own the aircraft. A usable neighboring rail line is another possible bypass. [Illegal routes](../borders/illegal-routes.md) carry small loads at 2–3× with discovery risk. No route creates goods or overrides the [military sourcing restriction](../military/README.md).

## Proposal: keep contracts separate from physical access

Choose the lock duration once per match and publish its exact end date. Generate feasible starting offers from real supplier capacity. Before the clock starts, show each republic its partners, allowed products, price or exchange ratio, minimum obligation, maximum volume per period and settlement currency. Lock those terms on start. A late arrival inherits the agreement and remaining term.

| During the lock | Permitted? | Observable result |
|---|---|---|
| Change delivery times or split a load within the agreed volume | Yes | Same total obligation, price and seller |
| Change an internal priority or use a different authorized crossing | Yes | Forecast updates. Previous commitments still appear |
| Replace a seller, add a good, change a price or exceed a cap | No | Show the locked field and unlock date |
| Sign a tourism agreement or change a bot's opinion | Yes | Social or diplomatic effects only |
| Block a road or lose a customs point | Physical disruption | Mark delivery interrupted. Preserve the agreement and identify the obstruction |
| Join a bloc | Yes, if eligible | Research permissions change. No new locked trade entitlement |

At expiry, keep the last terms until both parties approve a replacement. Existing shipments retain their dispatch terms. For a closed approach, record failed volume separately from refusal to honor the deal. A bot can distinguish an infrastructure failure from a deliberate breach.

### Route selection

Use the ordinary reference price for that good inside this match. Show the quote, load size, arrival time, total cost, receiving capacity and permitted origin. An emergency order can use a permitted supplier and a smaller load during the lock. It cannot silently authorize a prohibited seller or increase a fixed entitlement.

| Route | Physical requirements | Main limit | When it fails |
|---|---|---|---|
| Normal road or rail | Reachable stores and operating customs on the path | Agreement, vehicle and crossing capacity | Queue or redirect the load |
| Neighbor railway | Connected track, access rights, crossing and train slot | Shared track and terminal capacity | Identify the first missing permission or broken section |
| Emergency flight | Real available aircraft at one party, usable endpoints, fuel and a load | Payload, turnaround, fuel and budget | No aircraft means no booking. A busy aircraft shows its next free time |
| Clandestine import | Prepared channel and eligible supply | Low capacity, high price and discovery risk | Use the channel's detection and response rules |

A flight bypasses the failed ground crossing. Reserve aircraft, stock, funds and destination space together. Recheck before dispatch. Release reservations if the flight cannot depart. After departure keep the load in transit until landing or return. Never sell a second simultaneous trip on the same aircraft.

### Example: buy time for a repair

A settlement uses 10 units per shift and holds 16. Its regular shipment will arrive after two shifts. The shortfall is four units. At a reference price of 20, four ordinary units cost 80. A flight at 3× costs 240. A clandestine delivery costs 160–240 before the risk of discovery. Both must arrive before the second shift's consumption. A two-unit aircraft with time for one trip leaves two units unmet. Display that deficit before confirmation.

### Early military supply

A solo republic uses its basic customs service while it builds a domestic equipment chain. It may use permitted civilian inputs. An allied purchase still requires a qualifying producer and valid trade terms. When no opening deal covers it, equipment imports wait for renegotiation. No emergency purchase from a bot fills the gap. Map validation must provide an attainable domestic route.

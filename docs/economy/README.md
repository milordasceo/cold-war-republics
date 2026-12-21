# Economy and logistics

## Decisions

The player chooses what to produce, which facilities to build and how to move scarce supplies. Complex goods require intermediate products and several production stages. The game handles local connections without requiring individual conveyor belts, pipes or sewer layouts.

Customs trade operates from the start. Opening terms stay fixed for the first 1–3 game years. A blocked road can stop a delivery while the agreement remains valid. A real helicopter or plane can carry a small emergency shipment at about 3× the market price. A connected neighbor railway may provide another route.

| Decision | Reference |
|---|---|
| Add a second plant, expand a module or redirect a truck | [Production and dispatch](production.md) |
| Use a reserve, change a route or buy time | [Contracts and emergency transport](trade.md) |
| Invest in specialists or work with an ally | [Research](research.md) |
| Distinguish goods in stock from sustainable supply | [Victory accounting](../vision/victory.md) |
| Diagnose a labor shortage | [Work and migration](../citizens/population.md) |

## Proposal: the supply view

For each good show its origin, usable local stock, reserved stock, loads in transit, next confirmed arrival, required consumption and earliest projected shortage. Selecting a line traces the order back to a source and forward to a consumer. Forecasts show their assumptions.

If deliveries stop, calculate cover as usable stock divided by demand per period. With a continuous partial supply use the positive shortfall as the denominator. For irregular traffic, simulate scheduled arrivals in time order. A train arriving after a missed shift cannot erase that shift. If demand is zero, show *idle*. If supply meets demand, show *balanced at current rates*.

A shortage report should answer four questions: what stopped first, who loses service next, what can still be changed, and when the change takes effect. Preserve these answers in the [return report](../multiplayer/time.md).

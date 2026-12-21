# Production, storage and dispatch

## Decisions

Iron ore and coal feed a steelworks. Steel can become helmets or intermediate goods. More complex products need separate plants or a factory with several modules. A three- or four-module line is a design example. Players plan inputs, staffing, capacity, storage and delivery. The simulation abstracts routing inside a facility.

## Proposal: the production order

Choose a product, target quantity or stock level, allowed suppliers, destination, dispatch priority and spending limit. Preview the first batch and steady throughput separately. Show the cost of the next limiting step before offering an expansion.

| Stage | Consumes or reserves | Completion evidence | Waiting state |
|---|---|---|---|
| Extraction | Accessible deposit, crew, power and storage | A recorded batch enters the mine store | Access denied, insufficient staff or no free capacity |
| Processing | Delivered inputs, available shift and output space | Steel enters a named store | Missing coal, missing ore, power loss or full destination |
| Components | Allocated material and specialized module time | Named intermediate batches ready for assembly | One module can stop while others fill their own stores |
| Assembly | One complete set of intermediates, workers and a destination | Finished goods pass to the dispatch store | Missing set, unavailable shift or finished store full |
| Distribution | Stock, vehicle, reachable route and receiving capacity | Receiver confirms quantity and producer | No road, queue at crossing, missing permission or no unloading space |

A modular complex and several separate factories follow the same recipe and workforce rules. Modules share the site's local handling capacity. Separate factories require transport between stores but allow a backup site to continue after a localized outage. An unfinished module never contributes output.

### Worked example: where a new truck helps

A test batch needs two ore units and one coal unit, with one free steel slot. A shift has 12 ore, 5 coal, 4 free slots and capacity for 6 batches. The upper bound is `min(12 / 2, 5, 4, 6) = 4` whole batches. The shift consumes 8 ore and 4 coal. It leaves 4 ore, 1 coal and a full store. Show *output storage full*. Buying coal first will not increase this shift's result.

An outgoing vehicle that frees two slots before the shift permits five batches. Coal then limits production. A sixth batch needs one more delivered coal unit. A vehicle promised for the next shift cannot free space in this shift.

### Dispatch and traffic

1. Calculate free quantity after existing reservations and local reserve floors. Allocate essential service orders first, then committed deliveries and discretionary work. Break ties by earliest deadline and longest wait.
2. Choose a vehicle that can reach the source, carry the load and unload before the deadline. Combine compatible orders bound for one destination when that still meets the earliest deadline. Show the reason for a partially loaded emergency trip.
3. Reserve once. Loading moves goods from the source into transit. Unloading moves them from transit to the receiver. A queued load never appears in two stores.
4. On a road closure, recheck downstream capacity and permissions. Offer another crossing, a safe wait or return to a reachable store. A loaded truck retains its cargo. Cancelling an unstarted dispatch releases its reservation.
5. Rail dispatch requires connected usable track, a train, an available unloading point and transit rights for each foreign segment. Report the first blocked segment. Never send a train around a loop solely to keep it moving.

### Services and breakdowns

A facility needs a valid service area and sufficient capacity. Show power, available workers, road access, inbound and outbound stores on one placement preview. Abstract local utility connections. If power is lost halfway through a batch, retain consumed material as work in progress. Resume from the last completed stage. A damaged road stops new deliveries, while on-site inputs can still feed an operating plant.

Test conservation at a blocked crossing: initial stock plus output and receipts equals final stock, goods in transit, consumption, deliveries out and recorded losses. Move a shipment across the accounting boundary once. Reopening a route must not duplicate a payment or a batch.

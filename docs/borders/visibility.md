# Observation and reconnaissance

## Decisions

Both neighbors see the entire buffer. Beyond it the baseline is **200 m**. Full military control around one crossing gives **500 m** from the new effective line there. Display location, building type and product schematically. Keep detailed foreign building graphics and private production figures out of this view.

Develop conventional reconnaissance in stages. Orbital observation requires a joint bloc project and at least one member with space launch capability. It can extend survey coverage to an entire target republic. Ground observation remains sufficient for a solo victory.

## Proposal: observation layers

| Source | Area and detail | Refresh and loss |
|---|---|---|
| Shared buffer | Visible terrain, surface facilities, public access and control changes | Current for both neighbors. Concealed activity still needs detection |
| Baseline | From the far edge of the buffer through 200 m into the neighboring core | Update schematic icons while in range |
| Full sector | Through 500 m beyond the fully advanced effective line in that sector | Revert to baseline as soon as control fails |
| Staffed conventional post | More frequent confirmation of a selected approach | Pause when staff, access or power are missing |
| Successful survey operation | Dated snapshot of an authorized target area beyond normal reach | No live update after the assignment ends |
| Joint satellite | Periodic schematic survey of the target republic | Only participating members receive new surveys while the service operates |

Use distance along the local inward normal. Clip the bonus at sector edges. At intersecting views use the freshest authorized observation, never the sum of two ranges. A building exactly at 200 m appears in the baseline. At 201 m it needs a qualifying source. With full control, 500 m is included and 501 m is outside.

### What a report can reveal

Show the observation date, source, confidence, approximate location, facility class and observed product. A steelworks icon can indicate steel production. It cannot expose exact output, inventories, staffing, orders or political intent. A stopped plant must not leak its new status after coverage ends. Ally statistics use the separate [information sheet](../vision/victory.md).

Test a one-quarter lifetime for a last-known report. Mark it stale immediately after loss of coverage. Remove its current-production indicator. At expiry hide it unless observed again. On losing bloc access, stop new satellite reports and remove live allied figures. Changes in hidden territory cannot refresh icons, tooltips, goal suggestions or bot decisions.

### Checks

Lose the second supported position while viewing a site 350 m away. The live icon becomes a dated report unless another source covers it. An adjacent sector retains its own range. A concealed route in plain terrain remains undisclosed until the [discovery check](illegal-routes.md) succeeds.

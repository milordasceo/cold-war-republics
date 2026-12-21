# Buffer rights and shared resources

<!-- guide -->
## Буфер, застройка и общий ресурс

У двух республик один угольный пласт. Две шахты могут работать одновременно. Спор начинается, когда подъезд к одной из них проходит через чужую половину.

**Согласовано.** Ширина настраивается в диапазоне 800–1500 м. Каждая сторона может начать стройку в буфере. Сосед с самого старта способен автоматически остановить чужую стройку на своей части. В каждом буфере есть хотя бы один важный ресурс, который выгоднее добывать на месте, чем покупать. Залежь может пересекать линию разграничения.

### Как разместить объект

**Предложение.** Сохранить внешние края полосы после создания карты. Начальная линия проходит посередине. При ширине 1200 м у каждой стороны по 600 м. Для изогнутой границы определять ширину локально. Показывать не только центр здания, но и весь его контур, въезды и секторы таможен.

- На своей свободной половине проверить подъезд, питание и рабочих. Если всё доступно, можно оплатить проект.
- Если часть здания за линией, показать уязвимую часть и сумму риска. Автоматическая политика соседа может остановить работы. Индивидуальное разрешение привязывается к одному проекту.
- Если дорога проходит через два сектора, приостановить только спорный сегмент. Целостное здание ждёт решения по всем затронутым частям. Для пользователя отдельно отметить, что готовый тупик пока не даёт сквозного проезда.
- Если заявки на одну площадку совпали, принять первую действительную. Остальные вернуть в черновики до оплаты. При изменении границы сохранить построенное и пересмотреть доступ, не перемещая объекты.

### Как делить добычу

За период у общего участка доступно 12 единиц. Обе стороны готовы получить по восемь. При равном доступе принять по шесть. Если у первой есть возможность вывезти только три и нет места для дополнительного хранения, у второй остаётся заявка на восемь. Выдать три и восемь, одну оставить невыбранной. При нечётном неделимом остатке чередовать право на последнюю единицу. За один период не списывать больше доступного выхода.

Право на участок не даёт [зачёта самодостаточности](../vision/victory.md). Нужны рабочая шахта, смена, энергия и реальная доставка. Если дорога закрыта, товар остаётся на складе шахты. Показать, сколько смен ещё проработает потребитель и какой путь восстановления возможен.

**Согласовать.** Делить ли ресурс поровну при одинаковых правах или учитывать мощность вложенных предприятий? Зафиксировать виды сырья, порядок отзыва разрешения и компенсацию за участок при [смене линии](border-movement.md).

**Проверить.** При смене половины в середине добычи не должна появляться вторая копия ни запаса, ни постройки. У сторон сохраняются свои уже полученные партии, а следующая заявка проходит новую проверку доступа.
<!-- /guide -->

---

## Decisions

The grey zone between neighbors is 800–1500 m wide, configurable for the match. Both sides see the entire strip. Each can build on its own side and begin a project on the other side. The neighbor can automatically stop construction on the half it controls. Basic customs authority exists at the start.

Every buffer contains at least one important resource. A deposit may straddle the demarcation line. Local extraction and processing should cost substantially less than import. An alternative supply must remain possible.

## Proposal: placement and ownership

Keep the two outer edges fixed after [map generation](../multiplayer/map.md). Begin with the agreed line halfway between them. Distances follow the local width of the strip. A 1,200 m buffer starts with 600 m on each side. Mark the legal half, current controller and nearest customs sector in the placement preview.

| Site | Player sees before committing | What can happen next |
|---|---|---|
| Entire footprint on own uncontested side | Ordinary access, utility and staffing checks | Work starts if resources are available |
| Part or all beyond the agreed line | Exposed footprint, neighbor's stop right and cost at risk | Neighbor's standing policy can suspend work |
| Project spans two sectors | Permission and access for each affected portion | An affected segment can stop a linear route. A single building waits as a whole |
| Site already occupied or reserved | Conflicting footprint and current status | Replan without spending materials |
| Boundary changes during construction | New rights and first affected dependency | Preserve paid work and recheck access. Never duplicate or relocate the structure |

Evaluate competing plans in match order. Allow a neighbor to approve an exception for one named site. A grant to one warehouse cannot authorize an entire foreign development. Withdrawal pauses future work according to the agreement. It does not transfer finished buildings.

### Accounting for a shared deposit

Each working facility records the quantity it actually extracts. Both draw from the same available yield. For a test with 12 units available and two valid requests of 8 each, allocate 6 each. If one side has access to only 3 units, satisfy 3 and 8 and leave 1 unused. Apply a consistent rotation to indivisible remainders.

A deposit icon gives no economic credit. Production requires an operating site, a staffed shift and an outbound path. The controlling republic can count qualifying output only after delivery under the [supply test](../vision/victory.md). The other side retains its own output and existing stock. Shared geography creates neither shared ownership nor an automatic requirement to conquer the opposite half.

### Recovery case

A stopped mine leaves ore in its store. Separate a shortage at the steelworks from the loss of mine access. Show remaining cover, the next available shipment, restoration cost and the option to negotiate. If stock runs out before the road reopens, record missed shifts rather than producing retroactively.

# Map generation and starting fairness

<!-- guide -->
## Карта и равенство стартов

Представьте три кольца по пять республик. Соседи по кольцу соединены, а между кольцами можно двигаться по совпадающим секторам. У каждой страны есть выход к нескольким партнёрам, даже когда один путь закрыт.

**Согласовано.** У всех территорий один размер, ориентир по площади вдвое меньше стандартной карты Workers & Resources. У каждой республики 3–5 разных соседей, базовые ресурсы доступны всем, редкие встречаются в обычном или малом объёме. Постоянного выгодного места в центре нет. В каждом буфере есть важное сырьё и 2–4 таможни.

### Схема на 15 мест

**Предложение.** Возьмём внешнее кольцо 01–05, среднее 06–10 и внутреннее 11–15. В каждом первое и последнее места соединены. По радиусу идут связи 01–06–11, 02–07–12 и так далее. На старте игроки управляют республиками 01, 08 и 15. Остальные двенадцать ведут [боты](../bots/README.md).

У 01 соседи 02, 05, 06. У 08 это 03, 07, 09, 13. У 15 это 10, 11, 14. Итого пятнадцать круговых и десять радиальных границ. На 25 границ приходится от 50 до 100 таможен. При входе человека на место 09 границы остаются прежними. Кольца иллюстрируют соседство. Равенство площади и проездов надо проверять отдельно.

### Порядок генерации

1. Определить число мест отдельно от числа людей. Для трёх соседей требуется минимум четыре территории. Начинать можно с трёх людей, добавив хотя бы одного бота. Проверить, что из каждой страны достижима любая другая через граф соседей.
2. Построить связные территории. Соприкосновение в углу и непроходимое ущелье не дают соседства. Несколько отрезков с одной страной считать одной границей. Внешний край карты не считается.
3. Зарезервировать ширину буфера до раздачи полезной площади. Для сходной квадратной формы половина площади означает длину стороны около 70,7% от исходной. Уменьшение обеих сторон вдвое оставит только четверть.
4. Для каждой пары выделить таможни, подъезды и пространство под патрульную дорогу. В месте встречи трёх стран исключить двойное право на один участок. Обеим сторонам дать путь к общей залежи на своей половине.
5. Проверить место для посёлка, энергию, еду, материалы, руду, уголь и возможность замкнуть [обязательные цепочки](../vision/victory.md). Если редкий ресурс нужен только совместному проекту, его нехватка допустима. Если без него нельзя победить в одиночку, нужен внутренний заменитель или другая раскладка.
6. Назначить людей после проверки карты. Неудачное размещение исправить локально, затем заменить всю раскладку проверенной схемой. Обменять позиции людей и ботов при повторном испытании.

### Как поймать скрытое преимущество

У двух стран одинаковая площадь, но у одной три короткие дороги, у другой пять переходов за хребтом. Сравнить стоимость объезда всех постов, время до первой партии стали, доступ к услугам и объём доступного сырья. Дополнительный рынок сбыта имеет смысл, только если выручка может покрыть расходы на ещё один переход.

**Согласовать.** Определить эталон полезной площади, допустимый разброс времени первой доставки и варианты карты для разного числа участников. Кольцевая схема остаётся прототипом.

**Проверить.** Для каждого места построить доступные маршруты к сырью и всем переходам. Затем закрыть крупнейший импорт. Карта не проходит испытание, если у республики навсегда пропадает путь к самостоятельной победе.
<!-- /guide -->

---

## Decisions

All republics use one territory size, roughly half the area of a standard *Workers & Resources: Soviet Republic* map. There is no size selector or permanent center seat. Each republic has 3–5 distinct neighbors. Every start has basic resources. Rare deposits vary between small and normal amounts. Bots start with at least one functioning extraction chain.

Each shared border has a configurable 800–1500 m [buffer](../borders/buffer-zone.md), 2–4 customs points and at least one important shared resource. The two sides see the same geography.

## Proposal: generate boundaries before placing resources

1. Choose the total seat count independently of the number of ready humans. At least four territories are necessary for three neighbors each. Use a validated layout for that count. If three humans start, fill at least the fourth seat with a bot.
2. Create connected, non-overlapping cores. Count a neighbor only when the shared edge fits a usable buffer and crossings. A corner contact, lake gap or map edge does not count. A pair with multiple contact segments still counts once.
3. Reserve buffer space outside the playable core budget. Use a common net usable area target. Half the **area** of a square corresponds to about 0.707 of its side length. Halving both sides would give a quarter of its area.
4. Place fixed crossings and allocate one sector to each. Give both sides reachable approaches, room for a patrol road, a buildable site and an accessible share of the important deposit. At junctions assign every buildable point to exactly one border or exclude it from construction.
5. Place a village site, reliable startup supply and the inputs for a viable domestic path. Test ore, coal, basic food, building materials and power access first. Randomize rare yields without making a mandatory solo chain depend on a missing resource.
6. Compare starting travel time, first-batch cost, service coverage and the cost of securing all approaches. More neighbors create more obligations as well as more markets. Reject a layout where one position routinely dominates on both defense and supply.
7. Assign humans and bots after validation. On failure, retry the affected placement, then fall back to a checked layout. Never remove a border or silently give a player a larger territory to rescue a bad seed.

### Example: 15 seats and three human starters

This is an adjacency sketch. Each row is a ring. Join its last seat back to its first. Link matching columns between adjacent rings only. `H` means human and `B` means a bot running an unclaimed republic.

```text
Outer     H01 — B02 — B03 — B04 — B05  (back to 01)
           |     |     |     |     |
Middle    B06 — B07 — H08 — B09 — B10  (back to 06)
           |     |     |     |     |
Inner     B11 — B12 — B13 — B14 — H15  (back to 11)
```

The outer and inner rings have three neighbors per republic. The middle ring has four. The map has 15 ring edges plus 10 links between rings, for 25 distinct borders and 50–100 crossings. For example, 01 borders 02, 05 and 06. Seat 08 borders 03, 07, 09 and 13. Changing the controller of 09 leaves that graph intact.

The sketch proves adjacency only. It still needs terrain, usable area, width and travel checks. A lake at the center can prevent the innermost territories from meeting at a single crowded point. Rotate human assignments across playtests.

### Reject these starts

- A shared deposit can be reached only through land controlled by the other republic.
- A territory has four drawn borders but only two can support crossings and patrol roads.
- The village must import a mandatory good forever, or the initial seller cannot supply an opening order.
- One seat has sufficient gross area but its mountains remove the only workable factory site.

# Economy and logistics

<!-- guide -->
## Как читать экономику

На складе 60 единиц угля. Хватит ли на три смены по 20? Ответ зависит от того, кому уголь уже обещан, куда его можно отвезти и когда придёт следующая машина.

**Согласовано.** Игрок планирует производство, хранение и транспорт. Сложные товары проходят несколько стадий. Первая международная торговля действует с начала матча. При разрыве наземной связи остаются дорогие обходы с ограниченным объёмом.

### Баланс одного товара

**Предложение.** Показывать остаток по месту хранения и отдельно по доступности конкретному потребителю. В карточке указывать производителя, физическое количество, принятые резервы, груз в пути, подтверждённое прибытие, обязательный расход и ближайший дефицит.

Из 60 единиц 12 закреплены за чужим заказом, восемь защищены для котельной. Комбинату доступно 40 единиц. При расходе 20 это две полные смены. Если 10 единиц гарантированно приходят перед каждой выдачей, чистая убыль составит 10 за смену и запаса хватит на четыре. Если все 40 обещаны только к четвёртой смене, третья сорвётся. Средняя скорость за сутки этого не покажет.

### Как пересчитывать прогноз

1. Начать с доступного остатка. Зарезервировать только свободную долю. Освободившийся заказ возвращает резерв в доступную часть один раз.
2. Разложить подтверждённые прибытия и выдачи в порядке фактического времени. Если они совпали, использовать только то, что уже разгружено к началу выдачи. Обещание доставки без машины показать пунктиром в отдельном прогнозе.
3. Найти первую выдачу, для которой не хватает товара. Указать время, потребителя, размер нехватки, последнюю надёжную партию и доступную альтернативу.
4. При нулевом расходе написать «Нет потребления». Если регулярный приход не меньше расхода и не нарушает сроков, указать «Баланс при текущих поставках». Пересчитать при закрытии дороги или смене приоритета.

### Решение по бюджету

Доступные деньги равны остатку казны за вычетом уже обещанных сумм. Отдельно показать ожидаемую выручку и ещё не исполненные платежи. Проверять возможность оплатить рейс на дату списания. Один и тот же будущий экспорт нельзя одновременно потратить на [исследование](research.md) и срочный самолёт.

Для решения о покупке сравнить стоимость аварийной партии с потерей выпуска, штрафом по действующему обязательству, если он предусмотрен, и сроком восстановления. Медицина и питание имеют собственный минимум обслуживания. Положительная прибыль не компенсирует автоматически недоступность этих услуг.

**Согласовать.** Какие остатки защищает государство и кто вправе временно их расходовать? Предлагается дать игроку ручное исключение с прогнозом пострадавших смен и запретить такое исключение временному правительству.

**Проверить.** Остановить [производственную цепочку](production.md) при полном складе. Из сводки должны быть видны получатель резерва, возможность изменить назначение и новая дата простоя после изменения [маршрута](trade.md).
<!-- /guide -->

---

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

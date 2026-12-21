# Production, storage and dispatch

<!-- guide -->
## От шахты до готовой партии

Плавильный цех стоит, хотя руды много. Уголь тоже есть. До покупки ещё одной машины проверьте, есть ли куда поставить готовую сталь.

**Согласовано.** Добыча руды и угля обеспечивает выплавку стали. Простое изделие можно выпустить из подготовленного сырья. Для сложного нужны промежуточные продукты, несколько заводов или модульный комплекс. Игрок управляет стадиями, персоналом и путями подвоза. Локальные соединения внутри площадки упрощены.

### Заказ и место в цепочке

**Предложение.** В заявке указать изделие, количество или целевой запас, разрешённые источники, получателя, приоритет, срок и предел затрат. Перед подтверждением показать два результата: когда поступит первая партия и сколько можно стабильно отправлять за смену.

1. Добыча требует доступного участка, людей, энергии и места на складе шахты. Если склад забит, установить причину задержки вывоза.
2. Переработка резервирует фактически доставленные входы и место под выход. Если электроснабжение прервалось, оплаченная незавершённая партия остаётся внутри цеха. Возобновлять её с сохранённой стадии.
3. У сложного изделия две или три параллельные линии деталей и общий сборочный модуль. Остановка одного модуля даёт другим поработать до заполнения их хранилищ. У отдельных заводов между стадиями появляется перевозка, зато отказ одной площадки не выключает остальные.
4. Сборка принимает только полный набор. Выпущенная партия получает производителя и переходит на склад выдачи. Потребитель закрывает потребность после получения.

### Расчёт узкого места

Для теста одна партия стали расходует две условные единицы руды и одну угля. В наличии 12 руды, пять угля, четыре свободных места и смена на шесть партий. Пределы по порядку: 6, 5, 4 и 6. Выпустим четыре партии, останутся четыре руды, один уголь и ноль мест.

Если **до этой же смены** машина вывезет две старые партии, вместо четырёх мест станет шесть. Теперь предел пять из-за угля. Для шестой партии нужен ещё один уголь. Машина, прибывшая после окончания смены, повлияет только на следующую. Так можно сравнить эффект рейса и расширения склада на одинаковом исходном состоянии.

### Диспетчерская и очереди

Сначала обеспечить обязательные услуги, затем подтверждённые поставки и необязательные проекты. При равенстве брать ближайший срок и самый долго ожидающий заказ. Подбирать транспорт по доступу к источнику, вместимости, времени прибытия и месту разгрузки. Объединять грузы в один рейс, пока это не нарушает ранний срок. Для неполного срочного рейса показывать, какая смена иначе будет потеряна.

До погрузки отмена высвобождает резерв. При погрузке уменьшить склад отправителя и увеличить груз в пути. При разгрузке заменить груз остатком получателя. Если дорога закрыта, предложить разрешённый объезд, ожидание в доступной точке или возврат. Поезду нужны непрерывный путь, состав, свободная разгрузка и разрешения транзита. Не отправлять состав по кругу ради освобождения пути.

### Контроль количества

В пределах республики начальный остаток вместе с грузами в пути плюс выпуск и полученный импорт равны конечному остатку вместе с грузами в пути плюс расход, переданный экспорт и учтённые потери. Внутренняя перевозка сумму не меняет. Международную передачу обе стороны отражают в один момент. Нормы переработки задаются отдельно для каждого продукта.

**Согласовать.** Определить рецепты, длительность смены, лимит хранения, резерв для медицины и приоритеты между важным внутренним заказом и обязательным экспортом.

**Проверить.** Остановить машину между погрузкой и [таможней](../borders/customs.md), переназначить её и дважды открыть отчёт. Груз должен существовать в одном месте. После возобновления поставки проверить выдачу [жителям](../citizens/population.md), а не только разгрузку.
<!-- /guide -->

---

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

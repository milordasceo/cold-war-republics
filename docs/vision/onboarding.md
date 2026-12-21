# First session and recovery

<!-- guide -->
## Первые два часа

Вы начинаете с посёлка, который уже умеет себя обслуживать. До первого завода нужно понять две вещи: кто выйдет на стройку и чем посёлок доживёт до следующей поставки.

**Согласовано.** Небольшой саморегулирующийся посёлок даёт строительные бригады. Игра объясняет зависимости до заселения и оплаты проекта. Путь к первому производству обходится без ручной раскладки конвейеров, трансформаторов и каждой трубы. Обучение идёт по этапам и допускает перерыв.

### Маршрут новичка

**Предложение.** Длительности ниже задают ориентир для испытания. Переходы открывает состояние республики. Игрок, принявший готовую республику, начинает с первого незакрытого условия.

1. **0–15 минут. Посёлок.** До подтверждения участка видно, где магазин, сколько еды доступно и когда придёт пополнение. Если подъезд невозможен, игра показывает место разрыва. Новые жильцы заселяются после подтверждения работающего снабжения.
2. **15–40 минут. Люди и план.** Выберите свободную бригаду. Если это оставит клинику без смены, уменьшите бригаду или перенесите работы. Разместите склад и завод в общем чертеже. Подсветите въезды и будущие потоки в обе стороны.
3. **40–85 минут. Первая партия.** Закажите уголь у доступного поставщика, проверьте руду и мощность. Проследите путь от отгрузки до получения стали на складе. Отметка «построено» открывает пусконаладку. Этап закрывается первой выдачей продукции.
4. **85–110 минут. Перебой.** В прогнозе закройте одну дорогу и сравните время прибытия с запасом. Если в матче уже случился реальный сбой, используйте его. Учебный прогноз не останавливает соседский транспорт и не списывает средства.
5. **110–120 минут. Перерыв.** Выберите расширение склада, потолок расходов и неснижаемый остаток. Посмотрите два срока завершения: при личном управлении и [по поручению](../multiplayer/time.md). Выйти можно на любом этапе.

### Что показывать до оплаты

**Красная отметка с текстом «Размещение невозможно».** Участок занят или нет допустимого въезда. Сохранить черновик и подсветить ближайшую допустимую точку. Оплату не проводить.

**«Построить можно, запуск ждёт условия».** Место пригодно, но отсутствует входной ресурс или мощность сети. Указать первый недостающий объект, его цену и возможность добавить к плану. Явно подтвердить стройку впрок.

**«Проработает две смены».** Мощности хватает, но следующая партия опоздает. Показать первый простой и доступное переключение. После изменения маршрута сразу обновить прогноз.

### Если игрок ушёл раньше

При возврате сверить фактические остатки и выполненные заказы. Завершённую стадию пропустить, потерянную зависимость восстановить. Повторное открытие урока не выдаёт второй посёлок или бесплатную бригаду. Опытный игрок может закрыть подсказки, сохранив все предупреждения.

**Согласовать.** На сколько смен выдавать стартовый продовольственный запас и какая часть стартовых поставок гарантирована каждому месту, включая ботов? Рабочий ориентир: запас до первой обычной поставки плюс одна смена на исправление ошибки.

**Проверить.** Развернуть склад неверной стороной, отключить путь к магазину и выйти на середине стройки. Во всех трёх случаях нужен способ продолжить без сноса исправных объектов, двойной оплаты и повторного обучения с нуля.
<!-- /guide -->

---

## Decisions

Start with a small self-regulating village. Its construction workers build the rest of the republic. Teach essential dependencies before the player commits money or moves residents. The player should reach meaningful production without laying individual conveyor belts, wiring transformers or routing water and sewage. Offer a break and a clear way to resume while work continues.

## Proposal: teach a working chain

Use one live plan throughout the tutorial. Each step ends on an observed result. A completed building alone proves little. A returning player who already meets a condition can skip that step. A late arrival uses the inherited republic's actual facilities.

| Stage | Player action | Visible proof | Recovery if it fails |
|---|---|---|---|
| Establish a village | Preview the settlement, shop catchment, starter stock, access road and available builders | First households receive food and can reach services | Keep new occupancy pending. Highlight the missing service and nearest valid connection |
| Sustain the village | Choose a replenishment source and protect the next delivery | The shop records a refill and shows days of cover | Distinguish an empty warehouse, a missing vehicle and an unreachable shop |
| Release a crew | Assign builders while keeping essential shifts staffed | Crew reaches the site and the clinic keeps working | Offer a smaller crew or a later shift. Show affected services |
| Plan an industry | Select a product and preview inputs, storage and outgoing route together | The plan shows supplied and missing requirements before purchase | Rotate, move or reconnect the draft. Keep valid placements |
| Start a batch | Choose local ore and a permitted coal delivery, then start steel production | First finished batch appears at its destination with cost and elapsed time | Trace the first missing input back to the failed link |
| Manage pressure | Compare alternatives for a disrupted route in the forecast | The selected route has a viable delivery time and the reserve changes | Keep the existing route until the replacement is valid. Simulate a disruption in the preview if the live route is healthy |
| Leave and return | Queue a store extension with a spending limit and protected stocks | Return report shows progress, spending, remaining work and next action | Reopen the failed order at its first unmet dependency |

### Placement and diagnostic rules

Before confirmation, show land rights, site access, active power capacity, workers, input and output storage, route, expected first delivery and cost. Highlight a foreign buffer half separately. Distinguish **cannot place**, **can build but cannot operate**, and **can operate until stock runs out**. Only a deliberate override can fund a viable future site with a missing operating input. An invalid footprint stays a draft.

Selecting a warning focuses the relevant object. Show cause, affected service, time to impact and one available remedy. Combine downstream warnings. For example, one broken coal route explains an idle furnace, a delayed workshop and a missed export. The player can inspect all three without acknowledging three duplicate alerts. Reopen an alert when the cause changes or a new deadline becomes critical.

### Example pacing for the first two hours

Allow 15 minutes to establish the village, 25 to staff and plan the chain, 45 to observe the first shipment, 25 to handle a disruption and 10 to hand over. These are playtest targets. The gates depend on deliveries and services, never elapsed tutorial time. A player can leave earlier. Show the next safe stopping point and the slower unattended estimate side by side.

### Playtest criteria

- A new player sees the food source before accepting residents. Breaking the route after occupancy creates a shortage with a recovery action.
- Moving a draft warehouse fixes access without demolition. A completed warehouse with no transport shows a transport problem.
- A player who skips guidance sees the same prerequisites and warnings. The tutorial grants no exclusive resources or protection.
- On reconnect, start at the first unmet condition. Never duplicate the crew, the settlement or an already paid order.

The suggested five-hour daily limit remains an [open pacing experiment](../multiplayer/time.md). The tutorial never forces a logout.

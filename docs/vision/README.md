# Vision and core loop

<!-- guide -->
## Что решает глава республики

Успех виден по тому, что изменилось для людей. Если новая дорога открыта, но уголь всё ещё лежит на чужом складе, задача снабжения осталась.

**Согласовано.** Плановая экономика задаёт цель каждой стройки. Общий матч создаёт зависимость от живых соседей и ботов. Тактические решения меняют доступ к дорогам, рабочим и информации. У каждого участника отдельная республика. Совместная игра строится на поставках, договорах и исследованиях. За 2–3 часа активной игры должен быть заметен результат хотя бы одного серьёзного решения.

### Один цикл управления

**Предложение.** На входе открывается сводка с тремя вопросами: что изменилось с выхода, когда возникнет первая потеря и чем ещё можно управлять. Для каждой причины видны затронутые объекты. Нажатие на последствие ведёт к первой причине.

1. Выберите результат: обеспечить две следующие смены, вернуть проезд или закрыть зависимость от чужого сырья. У решения есть измеримый признак успеха.
2. Сравните цену сейчас и последствия через квартал. Покупка времени пригодится, если до восстановления останется меньше смен, чем покрывает запас.
3. Подтвердите расходы и назначьте ответственных. Правительство показывает, с какого другого заказа сняли грузовик или людей.
4. Проверьте первый фактический результат. Затем решите, оставить маршрут постоянным, вернуть штатную схему или начать перестройку отрасли.

### Один кризис, три стратегии

Пример: запас угля покрывает две смены. Ремонт дороги займёт три. Есть средства на один небольшой рейс, но его оплата задержит строительство собственного рудника.

- **Удержать выпуск.** Купите недостающую смену [авиапоставкой](../economy/trade.md). Сравните цену с потерей контракта. Сама зависимость останется.
- **Сократить расход.** Отложите экспортную партию, сохраните снабжение населения. Сначала посмотрите, допускает ли это договор. Умышленный срыв повлияет на [отношение бота](../bots/decisions.md).
- **Перестроить маршрут.** Договоритесь о транзите, если у соседа уже есть подходящая ветка. Для первого рейса важны разрешение, свободный состав и место разгрузки. До их подтверждения оставьте запасной план.

### Из чего складывается длинная партия

Сначала игрок видит ближайшую нехватку. Затем выбирает, какую зависимость устранить. Позже соседи и блоки меняют цену прежнего выбора. В конце нужно показать, что экономика и оборона выдерживают перебои. [Годовые цели](goals.md) объясняют переход между этими этапами. [Победа](victory.md) проверяет общий результат независимо от выбранного пути.

**Согласовать.** Что считать минимальным значимым результатом сессии: только первый выпуск на новом объекте или также предотвращённый срыв без нового строительства? Предлагается засчитывать оба, если видна разница с прогнозом.

**Проверить.** Дать новичку и опытному игроку одинаковую остановку поставок. Оба должны самостоятельно обнаружить причину, выбрать доступное действие и увидеть результат за одну сессию. Записать время ожидания без доступных решений.
<!-- /guide -->

---

## Decisions

The player governs a small socialist republic. The design combines production planning and transport inspired by *Workers & Resources: Soviet Republic*, persistent match entry and voluntary blocs inspired by *Call of War*, and local tactical decisions from real-time strategy games. Each player runs a different republic. Cooperation means exchanging goods, making agreements and working on common projects while retaining control of your budget.

The design succeeds when an economic choice has a visible consequence within **2–3 hours** of active play. A player can finish several buildings, reroute a supply chain, settle a dispute or complete a border operation. Players can give instructions to their government before leaving. They return to a changed situation and an achievable goal.

| Principle | Player decision | Evidence in play |
|---|---|---|
| Production has depth | Add a module or buy the missing input | The next batch shows the limiting resource and supplier |
| Neighbors matter | Share a crossing or invest in a backup | A closure changes delivery forecasts on both sides |
| Information has limits | Fund observation or rely on public indicators | A schematic identifies a factory without disclosing its stock |
| Conflict stays local | Secure a crossing or protect a supply route | A dispute changes access, staffing and cost within a named sector |
| Citizens matter | Reassign workers or restore a shop first | The district shows unmet demand and the effect on migration |
| Non-alignment remains viable | Develop a domestic chain or accept a bloc commitment | Both routes can meet the same victory conditions |

The scope excludes free conquest of a neighbor's interior, large mechanized armies, a connected world of separate matches and a requirement to simulate each citizen's private life.

## Proposal: one cycle of play

1. **Read the handover.** Compare the last plan with actual deliveries, current risks and time left on commitments. Group all consequences of one failure under its first cause.
2. **Choose a result.** Pick a suggested goal or initiate a compatible action. Preview the stock, labor, permissions and time required. A player can work directly on the map or delegate a bounded order.
3. **Commit resources.** Reserve only the people, money, transport and goods the plan needs. Show what competing work will wait. An unfunded plan remains a draft.
4. **Observe the first change.** A completed warehouse has capacity. A working supply chain has a recorded delivery. Show those as separate milestones.
5. **Respond.** Negotiate a route, protect it, change priorities or substitute local production. Show which consequence each response can reverse.
6. **Hand over.** Preview unattended work, limits and stop conditions. Record the current objective and the next decision the government cannot make alone.

### Example: the first steel shipment

The village provides builders. A nearby mine supplies ore. A bot sells coal under a fixed opening agreement. The player places a store and a steelworks, sees the road requirement before construction, and verifies the first delivered batch. A blocked approach then creates a choice between preserving coal, changing routes and negotiating access. The player schedules a second store before leaving. On return, the game reports the number of shifts protected and whether the new route actually carried freight.

### Design checks

- Someone who knows nothing about conveyors can diagnose a stopped steelworks from the production panel.
- A peaceful player can solve a late crisis with logistics or diplomacy. An armed player still needs supply and labor.
- A player can describe the last decision, its cost, the observed result and the next attainable step without opening a wiki.

## Feature guides

- [Onboarding and recovery](onboarding.md) follows the settlement through its first breakdown.
- [Events, goals and annual review](goals.md) connects daily choices to escalating pressure.
- [Victory and the information sheet](victory.md) defines what the player is working toward.
- [Match time](../multiplayer/time.md) separates active work from calendar deadlines.

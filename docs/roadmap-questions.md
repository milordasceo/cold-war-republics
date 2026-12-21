# Roadmap of design questions

<!-- guide -->
## Дорожная карта решений

По всем четырём уровням есть направление или явная отсрочка. Ниже собраны 23 темы. Начинать стоит с критерия победы: от него зависят карта, обязательные производства, разведка и длительность партии.

### Следующее решение: 1.1

**Предложение.** На пробной карте потребовать четыре последовательных игровых квартала с устойчивым снабжением и защищёнными границами. Нейтральный импорт поддержит население, но не закроет зависимость. Договор о мирной границе позволит обеим сторонам пройти оборонную проверку. При прорыве в четвёртом квартале начать серию заново. Сравнить этот вариант с более коротким периодом на той же карте.

**Согласовать.** Должна ли республика для победы непрерывно сохранять оба условия в течение одного игрового года?

Вести обсуждение по одному вопросу. После ответа обновить основную механику, зависящие от неё статьи, этот перечень и [историю](../CHANGELOG.md). Сначала закончить основные решения предыдущего уровня. Вопросы на баланс проверять уже на согласованной модели. Конкретные числа из предложений пока не утверждены.

### Уровень 1. Основа партии

- **1.1. [Победа](vision/victory.md).** Срок удержания, обязательные продукты, происхождение сырья, критерии контроля, ничья, победа ботов и максимальная длительность. Сравнить одиночный и союзный пути.
- **1.2. [Время](multiplayer/time.md).** Выбрать скорость календаря, критерий активности и допустимые поручения. Сравнить активную сессию с целым днём в открытом окне.
- **1.3. [Блоки](diplomacy/README.md).** Решить число объединений, подтверждение активности, вступление, обязанности после выхода и формат общения. Испытать выход во время общего исследования.
- **1.4. [Разведка](borders/visibility.md).** Выбрать момент появления постов, срок жизни снимка и период обновления. Доказать, что игрок способен защитить границы без спутника.
- **1.5. [Эскалация](vision/goals.md).** Выбрать первый этап и допустимое число одновременных кризисов. Проследить, остаётся ли у мирного игрока значимый выбор к концу каждого года.

### Уровень 2. Устройство республики

- **2.1. [Наука](economy/research.md).** Уточнить совместные узлы, минимальный вклад и предел помощи. Пройти в обратном направлении по цепочкам обязательных технологий.
- **2.2. [Силы и оснащение](military/README.md).** Определить минимум для каждой обязанности, износ и замену. Сопоставить частично оснащённую смену и полностью обеспеченную оборону.
- **2.3. [Производство](economy/production.md).** Согласовать рецепты, мощность смены, хранение и приоритет рейсов. Проверить, как одна пропущенная поставка доходит до магазина.
- **2.4. [Население](citizens/population.md).** Определить веса нужд, время поездки и условия отъезда. Проверить закрытую таможню при сохранении нелегальной миграции.
- **2.5. [Карта](multiplayer/map.md).** Выбрать полезную площадь, разброс времени пути, доступ к сырью и запасную схему. Сравнить внешние и внутренние старты при смене владельцев.

### Уровень 3. Взаимодействия

- **3.1. [Операции](military/operations.md).** Утвердить расходы, срок, доказательства и восстановление. Разобрать четыре сочетания успеха и обнаружения.
- **3.2. [Скрытый импорт](borders/illegal-routes.md).** Уточнить пропускную способность и последствия решения пострадавшей стороны. Разделить канал и уход жителей.
- **3.3. [Удержание работников](borders/conflict-escalation.md).** Определить срок предложения, безопасный возврат и судьбу обязательств. Проверить пустое здание и отсутствие владельца.
- **3.4. [Туризм и вещание](diplomacy/influence.md).** Связать реальный приём, расходы и охват. Сравнить закрытие маршрута с запретом эфира.
- **3.5. [Отношения ботов](bots/decisions.md).** Подобрать вес локальной истории, случайной основы и давления союза. Отделить ухудшение мнения от разрешения менять торговлю.
- **3.6. [Отсутствие](multiplayer/time.md).** Определить судьбу очереди, действующих предложений и права вернуться. Проверить границу пяти реальных суток.
- **3.7. [Авиация](economy/trade.md).** Установить вместимость, оборот рейса, правила запасного назначения и применение стартового ограничения.
- **3.8. [Законы](citizens/laws.md).** Сначала закрепить периодическое решение. После остальных механик определить перечень, цену, отзыв и последствия отказа.

### Уровень 4. Опыт игрока и границы первой версии

- **4.1. [Обучение](vision/onboarding.md).** Измерить время до первой выдачи, ошибки размещения, восстановление без сноса и возможность перерыва.
- **4.2. [Производительность](citizens/population.md).** Зафиксировать целевое устройство, память и время пересчёта. Сравнить закреплённые и гибкие смены на большой карте.
- **4.3. Модификации.** Нужны стабильные правила обычного матча и формат сценарных данных.
- **4.4. Наблюдатели.** Нужны определённые права на скрытые сведения и история обзора.
- **4.5. [События и пути развития](vision/goals.md).** Подтвердить соотношение личных и общих целей. Проверить пропущенный пересмотр, потерю союзника и пустую казну. Отдельно решить вопрос сезонных изменений.

**Отложено.** 4.3. Модификации и пользовательские сценарии возвращаются в обсуждение после стабилизации обычного матча.

**Отложено.** 4.4. Наблюдатели и повторы возвращаются после определения прав на текущие и исторические сведения.

### Сквозная проверка трёх лет

**Предложение.** Взять карту с тремя людьми и двенадцатью ботами. Испытать заморозку торговли на три года и месяц длиной в шесть реальных часов. Повторить за независимую республику и члена блока.

1. **Старт.** Проверить вход, работающие предложения и доступ каждого места к самостоятельной цепочке. Начать выплавку стали. Перерезать основной маршрут угля в тестовом сценарии.
2. **Первый выход.** Оставить ремонт, прекратить снабжение бригады и войти вновь. Работа должна замедлиться и остановиться на точном остатке. Чужой календарь продолжает идти.
3. **Час 120.** В конце 20-го игрового месяца проверить отказ в новом входе. Вернуть игрока, у которого личный период отсутствия ещё не истёк.
4. **Месяц 24.** Дать боту известный блоковый инцидент. Его мнение меняется, но до конца начальной сделки ещё год. В очередное окно предложить изменение линии и получить отказ без потери имущества.
5. **Месяц 36.** Открыть переговоры по торговле и поменять годовой путь. Ранее отправленные грузы прибывают на прежних условиях. Доступные задачи уже учитывают новые возможности.
6. **Победный год.** Прервать контроль одного сектора, затем восстановить и пройти проверку повторно. Владелец видит подробности, остальные только итог. Ни один обязательный шаг одиночной игры не зависит от чужого добровольного согласия.

**Проверить.** Дополнительно пройти пять стыков: [двойная заявка](multiplayer/README.md), [смена приоритета резерва](economy/README.md), [участок на двух сторонах](borders/buffer-zone.md), [разрыв патрульной дороги](borders/customs.md), [оспоренная линия](borders/border-movement.md). Критерий провала: участники видят несовместимые итоги одной сделки, дублируются люди или деньги либо достижимая цель исчезает.
<!-- /guide -->

---

This is the queue of decisions, organized by depth. The linked feature files hold the working rules, examples and tests. The [decision history](../CHANGELOG.md) preserves earlier alternatives. **Direction set** means the design goal is agreed. A proposed way to implement or measure it still needs review. **Deferred** means excluded from the first design pass.

## Current focus

All four levels have a direction or an explicit deferral. Begin the next pass at 1.1. Resolve one question at a time, starting with the earliest open dependency. Present the current rule, one concrete proposal, a worked consequence and one question. Update the affected features, their indexes, this queue and the history after each answer. Save final law balancing until the affected systems are stable.

**Next decision, 1.1.** Test simultaneous supply and border security over four consecutive game quarters. Food from a neutral seller feeds residents but leaves the qualifying gap visible. A solo producer can close it domestically. A defended agreed border can qualify without annexation. This lets two peaceful neighbors secure the same boundary. An interruption during the fourth quarter restarts the run. See [victory cases](vision/victory.md).

**Question:** Should a republic need one uninterrupted game year of qualifying supply and secure borders to win?

## Level 1: foundations

| ID | Direction set | Remaining decision and evidence needed |
|---|---|---|
| 1.1 | [Victory](vision/victory.md) requires self-sufficiency plus border control. Public checkmarks, full figures for self and allies | Confirm holding period first. Then decide essential basket, input origin, defensive readiness, ties, bot eligibility and any maximum duration. Run solo and bloc cases |
| 1.2 | [Time](multiplayer/time.md) rewards active decisions in 2–3 hours. Delegated work can take about 5× as long | Choose shared month length, active-work definition, delegation limits and daily cap experiment. Compare long absences with short daily sessions |
| 1.3 | [Blocs](diplomacy/README.md) are voluntary. Trade with both sides and solo victory remain possible | Confirm membership count, activity threshold, approval, exit obligations and shared communication. Test a member leaving during a project |
| 1.4 | [Reconnaissance](borders/visibility.md) is schematic. Space observation requires a joint bloc and launch capability | Decide when conventional posts unlock, report lifetime and survey refresh. Verify a solo defense without satellites |
| 1.5 | [Late-game pressure](vision/goals.md) grows from game year 2 or 3 | Select first escalation date and cap the burden of simultaneous incidents. Verify peaceful choices remain meaningful through later reviews |

## Level 2: core systems

| ID | Direction set | Remaining decision and evidence needed |
|---|---|---|
| 2.1 | [Research](economy/research.md) needs facilities, predecessors, funds and educated staff | Approve joint-only nodes, contribution floor, assistance cap and withdrawal. Trace mandatory goods to domestic sources |
| 2.2 | [Military](military/README.md) emphasizes infantry, light support and converted vehicles | Define minimum kit for each duty, replacement demand and readiness. Test partial equipment and rejected bot sales |
| 2.3 | [Production](economy/production.md) uses real stages with simplified local utilities | Set recipes, shift capacities, stock floors, batching and dispatch priorities. Follow a missed delivery through storage, production and service |
| 2.4 | [Population](citizens/population.md) covers essential needs, jobs, mood and migration | Decide weights, access times, workforce fallback and migration thresholds. Test legal closure with continuing irregular movement |
| 2.5 | [Map](multiplayer/map.md) uses one territory size and 3–5 neighbors | Lock usable area tolerance, resource guarantees, travel-time bounds and generator fallback. Compare interior and outer starts |

## Level 3: interactions

| ID | Direction set | Remaining decision and evidence needed |
|---|---|---|
| 3.1 | [Operations](military/operations.md) require preparation and separate reporting | Confirm costs, time, confidence and recovery. Test all four success and detection combinations |
| 3.2 | [Illegal imports](borders/illegal-routes.md) cost 2–3× and risk discovery. The affected player chooses the response | Set throughput and detection by patrol coverage. Keep migration independent. Agent movement and restricted exports need separate approval |
| 3.3 | [Custody](borders/conflict-escalation.md) follows occupied buffer captures | Set offer duration, fallback release and handling of outstanding obligations. Test empty buildings, recapture and absent partners |
| 3.4 | [Tourism and campaigns](diplomacy/influence.md) require actual channels | Confirm visitor capacity, revenue, reach, duration and overlapping campaign limits. Compare a broadcast ban with a closed tourist route |
| 3.5 | [Bots](bots/decisions.md) form opinions after two years | Calibrate observed history, random fallback and bloc pressure. Verify actions remain feasible under locked terms |
| 3.6 | [Absence](multiplayer/time.md) ends in conversion after five real days | Confirm queue inheritance, owner return, unresolved offers and all-bot match policy. Test the exact deadline |
| 3.7 | [Airlift](economy/trade.md) needs a real aircraft, small load and about 3× price | Set actual aircraft payloads, availability, turnaround, diversion and permitted opening orders |
| 3.8 | [Legislation](citizens/laws.md) is a mandatory recurring system. Detailed catalog deferred | After other rules settle, decide whether rejection satisfies a period. Then fix cadence, costs, conflicts, response and repeal |

### Cross-system decisions from the opening discussion

| Topic | Agreed constraint | Next test |
|---|---|---|
| [Seat reservation](multiplayer/README.md) | Three humans start a match of up to 15. Join for five real days | Two simultaneous claims on one seat, a full lobby and a first login just before closing |
| [Opening trade](economy/trade.md) | Trading continues under unchanged terms for 1–3 years | Define exact locked fields and term. Test a blocked approach and a new ally before expiry |
| [Buffer](borders/buffer-zone.md) | Both sides can build, with a stop right and shared resource | Agree footprint rules, extraction shares, persistence and compensation after movement |
| [Customs](borders/customs.md) | Automatic authority, physical patrol road, better fleet and staff | Confirm queues and impact of an isolated post. Compare staffing and fleet upgrades |
| [Boundary movement](borders/border-movement.md) | Stepwise approval every three months or capture, repair, strongpoint and additional infrastructure | Approve step size, sector area, loss of support and maximum reach. Test overlapping claims |

## Level 4: experience, performance and deferred work

| ID | Status and direction | Next test or reason to wait |
|---|---|---|
| 4.1 | Direction set. [Village onboarding](vision/onboarding.md) starts with a working settlement and local builders | Measure first delivery, placement mistakes and recovery without demolition. Compare voluntary breaks and the proposed daily allowance |
| 4.2 | Direction set. [Group simulation](citizens/population.md) preserves statistics at low cost | Set target hardware, time and memory budgets. Compare shift updates and route disruptions with fixed jobs enabled and disabled |
| 4.3 | Deferred. Modding and custom scenarios | Revisit once ordinary match rules and their data are stable |
| 4.4 | Deferred. Spectator and replay support | Revisit once information rights and historical observations are defined |
| 4.5 | Direction set. [Events and paths](vision/goals.md) always offer a reachable goal and annual choice | Approve the individual objective with optional bloc commitments. Test loss of a partner, a missed review and no available funds. Seasonal rule changes remain undecided |

## Combined playtest: one republic over three years

This is a proposal for testing the linked rules together. Use a three-year opening lock, a six-real-hour game month and a non-aligned starting republic. Repeat with a member of a bloc. The numbers below are test inputs.

| Checkpoint | Intervention | Expected observation |
|---|---|---|
| Start | Three humans join the 15-seat example | Twelve bots begin production. Every republic has a valid domestic path and a working opening offer |
| First session | Start steel production and break the primary coal route | The player can identify the blocked link and complete a feasible recovery step before leaving |
| First absence | Leave a funded repair and interrupt its supply | Work slows and then stops. Shared deliveries and other players' deadlines continue |
| Real hour 120 | Attempt a late claim while an existing owner is temporarily absent | Entry closes at month 20. Each owner's independent absence clock remains correct |
| Month 24 | Trigger a known bloc incident and review a bot's opinion | The bot can change its attitude. Its original contract still has a year to run |
| Next eligible quarter | Propose a line change while a building is disputed | Both parties see the same offer. A rejection leaves the line and ownership intact |
| Month 36 | Reopen trade negotiations and change annual path | No forced rewrite of existing orders. New goals reflect the current permissions |
| Later qualifying year | Interrupt one defensive sector, restore it, then hold all conditions | The interruption appears on the private sheet. A fresh complete run can win without a satellite |

The playtest fails if any required step depends solely on a hidden fact, another player's voluntary consent, a nonexistent vehicle or a joint-only technology for a solo republic.

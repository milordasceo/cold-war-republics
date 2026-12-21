# Time, government instructions and absence

<!-- guide -->
## Время, выход и поручения

До завершения склада осталось полтора часа. Можно остаться в игре, можно отдать распоряжение партии. Поезд соседа в обоих случаях придёт в одно и то же время.

**Согласовано.** Активное управление ускоряет работы. Поручения во время отсутствия выполняются медленнее, ориентир примерно в пять раз. Временное правительство поддерживает самообеспечение и минимальную торговлю. Через пять реальных суток отсутствия республика становится обычным ботом. Цель активной сессии в 2–3 часа состоит в заметном результате.

### Три разных отсчёта

**Предложение.** У каждого события один источник времени. Второе устройство, перезапуск или смена часового пояса не меняют его.

- **Реальные часы.** Окно нового входа отсчитывается от старта, право на возврат от окончания последнего присутствия. У каждого срока своя отметка в 120 часов.
- **Игровой календарь.** По нему идут перевозки, спрос жителей, договоры, принятие законов, кварталы и годы. Для теста один игровой месяц занимает шесть реальных часов. Тогда квартал длится 18 часов, год 72 часа, вход закрывается через 20 игровых месяцев, нейтралитет ботов заканчивается через 144 реальных часа. При годовом торговом ограничении поздний игрок может войти уже после его снятия.
- **Работа.** Начислять прогресс стройке, ремонту или монтажу за фактически обеспеченное время. Умножить часы на доступную мощность бригады, долю обеспечения и один коэффициент управления. Для теста 1 при управлении и 0,2 по инструкции. Полное отсутствие обязательного материала означает остановку.

### Сколько будет готово утром

Склад требует двух часов полной работы. Игрок отработал 30 минут и ушёл на пять часов. При полном снабжении прибавился ещё один час, осталось 30 минут. Если материалы закончились через два часа отсутствия, выполнено 0,5 + 2 × 0,2 = 0,9 часа. После пополнения останется 66 минут активной работы. Не замедлять той же формулой каждый участок перевозки.

### Полномочия правительства

Для каждого поручения указать объект, оставшийся объём, доступную бригаду, разрешённый источник материалов, потолок расходов и защищаемый резерв. В прогнозе показать первую причину возможной остановки.

- Продолжать начатую стройку в пределах бюджета. Если изменились права на участок, сохранить сделанное и сообщить об остановке.
- Содержать магазины, медицину, энергетику и минимальные поставки. При конфликте двух заказов сначала защитить обязательную услугу. Не расходовать один резерв дважды.
- Сохранять действующие контракты, разрешённые взносы в науку и существующие оборонные посты. При утрате права остановить следующий платёж.
- Оставить человеку решения о новом конфликте, уступке территории, выкупе, вступлении в блок и законах. У существующего предложения может истечь срок. Показывать это заранее.

### На границе пяти суток

При обрыве связи брать последний подтверждённый план. До окончания срока вернуть управление с фактическими остатками, пропущенными решениями и ближайшим риском. Обновление страницы в фоне само по себе не считается возвращением.

При истечении срока передать страну [полному боту](../bots/decisions.md) до обработки опоздавшего приказа. Оставить людей, удерживаемых работников, деньги, готовые объекты, оплаченный прогресс, грузы в пути, договоры и историю конфликтов. Отменить необязательные неначатые работы, освободить их резервы. Бот оценивает частично готовые проекты заново без повторного списания. Общий год и дата окончания нейтралитета сохраняются.

**Согласовать.** Что считается активным управлением, какой выбрать календарь и нужен ли дневной предел? Для сравнения попробовать пять часов ускоренной работы в сутки с дальнейшим переходом на скорость поручений. Сохранить доступ к отчётам и срочным решениям. Принудительный выход пока не принят.

**Проверить.** Сравнить игрока с двухчасовой сессией и игрока, который держит окно открытым весь день. Измерить выпуск, простои, пропущенные решения и число обязательных ночных входов. При повторном входе на отметке 120 часов не должно появиться двух управляющих.
<!-- /guide -->

---

## Decisions

Active management makes work progress faster. Buildings, transport, workers and supplies affect completion. Before leaving, the player can issue instructions to the government. The same work might take about five times longer unattended. A meaningful outcome should fit a 2–3 hour active session. The fixed conversion of a real day to six game months was superseded.

During absence the republic focuses on self-supply and minimal trade. After five real days away it becomes a regular bot. The optional daily playtime limit of about five hours remains undecided.

## Proposal: separate three clocks

| Clock | Drives | Never changes because of |
|---|---|---|
| Real elapsed time | Entry closes at match start + 120 hours. Conversion occurs at last departure + 120 hours | Game speed, time zone, local clock or a long construction queue |
| Shared game calendar | Shipments, needs, contracts, quarterly proposals, annual reviews, bot neutrality and escalation | An individual signing in or out |
| Work progress | Approved construction, repairs, installation and internal planning | Opening a second client or refreshing the screen |

For a first playtest use one game month per six real hours. A quarter then takes 18 hours, a year 72 hours and the opening entry window spans 20 game months. This candidate keeps late entry inside bot neutrality. A one-year trade lock could already have expired. Show the remaining term before claim. Compare the result with slower calendars before setting a permanent rate.

### One calculation for attended and unattended work

Track completed work units. For each uninterrupted interval, add elapsed hours × staffed rate × supply availability × management factor. Test factors of 1 while actively managed and 0.2 under government instructions. A missing required input gives zero output. The management factor applies once to the project. Do not multiply every stage of a delivery chain by it.

A two-hour task receives 30 minutes of active work, then five hours unattended. The player returns to 1.5 active hours of progress and 30 minutes remaining. If supplies ran out after two unattended hours, progress is 0.9 hours and 66 active minutes remain. The same truck arrives at the same game time for both trading partners.

### What can be delegated

| Instruction | Required limits | Stop and report when |
|---|---|---|
| Finish a funded building or repair | Named site, crew, cost ceiling and protected inputs | Access changes, funds run out or the crew is needed for essential services |
| Maintain shops and reserve stocks | Product priority, reserve floor and allowed sources | No valid supplier or stock falls below the safety floor |
| Continue a trade or research commitment | Existing terms, named route or contribution cap | Route closes, eligibility changes or a payment would exceed the cap |
| Defend an existing post | Existing patrol policy and staff ceiling | Patrol loses access or a choice would start a new conflict |

New attacks, captures, border concessions, bloc entry, ransom agreements and new laws require a human decision during limited government. Existing incidents respect shared deadlines. A lost connection uses the latest confirmed instructions. With no plan, maintain basic services and valid minimum commitments. Never infer permission to spend the full treasury.

### Handover at five real days

1. At departure, record remaining work, spent resources, reservations and deadlines once. Measure absence from the end of actual presence. A background refresh cannot extend ownership.
2. While absent, prioritize food, medical service, basic power, existing deliveries and defensive maintenance. Advance feasible instructions within those limits. Leave blocked work visible with its first cause.
3. A return before 120 hours of absence restores control at the current progress value. Show deliveries, shortages, outstanding offers, elapsed decisions and the next proposed goal.
4. At or after 120 hours, transfer once before processing any late order. Keep people, built assets, paid progress, in-transit freight, active agreements, detained workers and incident history. Cancel unstarted discretionary orders and release unused reservations. The bot reassesses partially completed projects without charging twice.
5. The [standard bot](../bots/decisions.md) uses the existing match date and knowledge. It gets no fresh extraction site, neutrality period, new trade terms or reset of a border dispute. The former owner has no automatic right to resume issuing orders.

### Fairness experiment

First measure active time to the first meaningful result, unattended progress per day, unattended shortages and the gap between a two-hour player and an all-day player. Compare an uncapped version with a five-hour daily active-work allowance that falls back to the unattended factor. Keep viewing, essential decisions and emergency responses available in the experiment. A forced logout is not an agreed rule.

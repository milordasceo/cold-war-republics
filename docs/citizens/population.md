# Work, needs and migration

<!-- guide -->
## Работа, обслуживание и миграция

За клиникой закреплены восемь специалистов. Автобус привёз шестерых. В статистике должно быть восемь закреплённых мест и шесть фактических выходов, иначе игрок будет искать проблему в самой клинике.

**Согласовано.** Постоянные рабочие места желательны при приемлемой нагрузке. Для расчёта статистики достаточно лёгкой модели жителей. Сильное недовольство может привести к отъезду. Закон может ограничить выезд через таможню. Нелегальный переход полностью не исключается и не требует канала, построенного игроком.

### Смена без двойного назначения

**Предложение.** Хранить численность групп по дому, квалификации, назначению и текущей доступности. Статус местонахождения отличать от места жительства. Переводить людей между группами при поездке, начале смены, учёбе, задержании или переселении. Общие времена поездок обновлять при изменении дорог и объёма транспорта.

Назначить постоянные смены, исключить тех, кто в пути или недоступен, затем закрыть вакансии гибким персоналом с нужной подготовкой. Приоритет у обязательных услуг, затем у достижимых в срок рабочих мест. После смены дать время на обратную поездку. При временном закрытии оставить назначение на следующую смену, при окончательном закрытии освободить его.

Пример: доступны 80 человек, из них 12 специалистов. Восемь закреплены за клиникой, четверо за исследованием. Ещё три исследователя потребуют обучения или переназначения. Из оставшихся 68 нельзя автоматически получить специалистов. Удерживаемые при [захвате](../borders/conflict-escalation.md) остаются жителями, но не выходят на работу.

### Пример расчёта лояльности

Для еды и одежды взять наименьшее из спроса, доступного товара и пропускной способности. В магазине 120 единиц, спрос 100, обслужить можно 70. Покрытие 70%. В медицине считать выполненные обращения. Для безопасности показать отдельно происшествия и доступность помощи.

Проверочный вариант весов: еда 40%, одежда 15%, медицина 25%, безопасность 20%. При покрытии 70%, 100%, 80% и 90% итог равен 28 + 15 + 20 + 18 = 81 из 100. Если услуга действительно неприменима, распределить её вес между остальными. Закрытое учреждение при живом спросе остаётся дефицитом.

За пересмотр сдвинуть лояльность на четверть расстояния к устойчивой удовлетворённости. При прежней лояльности 65 и оценке 81 получаем 69 до дополнительных влияний. Ограничить итог диапазоном 0–100. Отдельно хранить длительность серьёзных нехваток, чтобы высокий средний балл не скрывал голод.

### Как посчитать переселение

Сначала определить группы с длительной нехваткой, возможное направление и готовность уехать. Легальные выезды ограничить правилами и пропускной способностью. Для оставшихся недовольных применить отдельную вероятность нерегулярного перехода. Не включать повторно тех, кто уже выехал или недоступен.

Из 20 желающих выехать пропущены 12. Из оставшихся восьми двое смогли перейти самостоятельно. В стране отправления освобождается 14 рабочих назначений, если все 14 были трудоустроены. До прибытия эти 14 числятся в пути. После прибытия у получателя появляется спрос на жильё, работу и магазины. Туристы и обычные поездки не меняют постоянное население.

**Согласовать.** Выбрать пороги и длительность недовольства, правила при отсутствии жилья, бюджет расчёта на устройствах и поведение постоянных мест при нехватке транспорта.

**Проверить.** На одинаковой карте из 15 республик сравнить постоянные и гибкие смены. Измерить время пересчёта при разрыве пути, память, опоздания, пустые смены и сохранение суммы людей после переезда и переподключения. При дорогом расчёте оставить предпочтительные назначения групп без персональных расписаний.
<!-- /guide -->

---

## Decisions

Keep the population simulation light enough for the player's machine. Preserve meaningful statistics on jobs, needs, mood, loyalty and movement. Individuals can attempt an irregular crossing without a player-built route. People at a captured buffer building enter the [custody process](../borders/conflict-escalation.md).

## Proposal: district groups and shifts

Group residents by home district, qualification, work assignment and current availability. Keep counts for study, travel, work, absence, custody and relocation. Transfer people between groups only when a shift, trip, service or incident changes their status. Store aggregate travel times and capacity per route. Recalculate affected routes when roads, jobs or capacity change.

### Fixed and flexible work

1. Reserve recurring shifts for qualified groups with a reachable workplace. A fixed assignment guarantees a preferred job, not instant arrival.
2. Subtract people still traveling, already committed to another shift, in custody or unavailable. Allocate flexible workers to remaining eligible jobs by service priority and travel time.
3. Limit arrivals to transport capacity and shift start times. Keep late workers in transit. Reserve a return trip or count them as away until they return.
4. On a temporary closure, preserve fixed assignments for the next shift and offer substitutes. On permanent closure, release those assignments. Show a warning before taking the only qualified staff from a critical service.

**Example.** A village has 80 available workers including 12 specialists. Eight specialists staff the clinic and four do research. A request for three more researchers requires reassignment or training. Hiring them out of the remaining 68 unqualified workers would hide the shortage. If a bus carries only six clinic staff, the report shows two missing arrivals, even though eight jobs are assigned.

### Service and sentiment

For each district and interval measure required units, reachable staffed capacity, delivered supply and actual service. For food and clothing, service is bounded by the smallest of demand, accessible goods and distribution capacity. A shop with 120 units, capacity for 70 and demand of 100 serves 70%. A second shop helps only if staffed and supplied. For medicine, count completed appointments against need. For safety, display incidents and available response coverage separately.

Calculate satisfaction from actual service. As a first test weight food 40%, clothing 15%, medical access 25% and safety 20%. With respective coverage of 70%, 100%, 80% and 90%, satisfaction is 81%. Track persistent shortages separately so that a good average cannot conceal prolonged hunger. Weight national results by affected residents. Mark a genuinely absent demand as inapplicable and redistribute its weight.

Mood responds in the current period to service gaps, laws and permitted campaigns. Test a slower loyalty adjustment of one quarter of the gap between current loyalty and sustained satisfaction each review. A loyalty of 65 approaching 81 rises to 69 before other effects. Show separate contributions and cap scores at 0–100. A campaign can shift support for an action without delivering food.

### Migration accounting

At each review identify groups with prolonged unmet needs. Estimate departures using the severity and duration of dissatisfaction and a reachable destination. Process permitted legal movements through available customs capacity. Give remaining dissatisfied residents a separate chance of irregular departure. Do not draw twice for someone already in transit or custody. A law may close the legal channel. It cannot set irregular probability to zero.

Record each departure in the source, then as in transit, then as an arrival at the destination. Release the original job and add actual new housing and service demand at arrival. A visitor remains a resident of the origin throughout a visit. Detained workers remain residents but unavailable. Report net migration separately from commuting, return trips and tourism.

### Performance checks before adopting fixed work

Compare flexible and fixed assignments on the same 15-republic layout and identical shift changes. Measure update time, memory, delayed arrivals, unfilled essential shifts and population totals. Route changes should update only affected groups. Verify no extra citizens appear after a closure, transfer or reconnect. If fixed jobs exceed the agreed device budget, retain group-level preferred assignments and omit individual schedules. The device budget still needs measurement.

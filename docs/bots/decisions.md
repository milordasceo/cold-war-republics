# Bot opinion and response

<!-- guide -->
## Почему бот меняет отношение

Сосед честно торгует с вами два года. На другом конце карты ваш союзник нападает на его партнёра. Даже без прямого спора бот может потребовать от вас вмешательства.

**Согласовано.** Отношение формируется отдельно к каждому соседу после двух полных игровых лет. Сильнее всего влияют реальные сделки и события в буфере. Влияет и давление союзников в пределах матча. При отсутствии содержательных контактов допустима случайная исходная оценка.

### Память об инцидентах

**Предложение.** У каждой записи хранить сторону, дату, причину, известные доказательства и исход. Заблокированный груз может быть следствием поломки дороги. Для обвинения в намеренном срыве нужна подтверждённая причина. Тайная операция без обнаружения не даёт боту знания об исполнителе.

До окончания 24-го месяца записывать факты, выполнять обычные оборонные функции и сохранять нейтральную оценку. После этого пересчитывать отношения раз в квартал и при существенном изменении ситуации. Брать последние восемь кварталов разрешённых дел и все незакрытые дела. Сумму вычислять по записям заново, не добавляя к прошлому результату.

### Пробная шкала

- Исполненный торговый квартал даёт +4, максимум +20. Подтверждённый умышленный срыв даёт −8, предел −24. Одно обязательство нельзя оценить как исполненное и сорванное одновременно.
- Блокировка даёт −12. Если она переросла в захват, заменить её на −25. За исполненное соглашение об урегулировании вернуть 8 один раз.
- Пока идёт известный конфликт противоположных блоков, учесть −10. После окончания убрать давление. Если местной истории нет, один раз назначить поправку от −5 до +5 на пару республик и сохранить её при перезагрузке. При появлении истории убрать случайную основу.
- Ограничить итог диапазоном от −100 до +100 и округлить. От +20 предлагать сотрудничество при наличии возможностей. От −19 до +19 сохранять договорённости. От −20 до −39 запросить гарантии или усилить патруль. При −40 и ниже рассмотреть запрет на спорную стройку после предупреждения и проверки полномочий.

Склонность к риску меняет выбор среди доступных ответов. При отсутствии снабжения бот выбирает переговоры. Низкая оценка сама по себе не начинает захват, не снимает [торговую заморозку](../economy/trade.md) и не определяет членство в блоке.

### Два расчёта

Пять исполненных кварталов дают +20. Внешний конфликт временно снижает результат до +10. Действующие поставки идут, готовность к новому сотрудничеству снижается. Если конфликт закончился до выхода событий из окна, вернётся +20.

Блокировку сменила оккупация: остаётся −25. Исполненное освобождение возвращает 8, итог −17. Если просто несколько раз открыть отчёт, никакой прибавки не будет.

**Согласовать.** Сколько хранить последствия завершённых конфликтов и какие признаки достаточны для обвинения? Определить, насколько подробно объяснять игроку изменение отношений без показа внутренней оценки.

**Проверить.** В месяц 23 записать конфликт и сохранить нейтралитет. В месяц 24 сравнить соседей с разной историей. При трёхлетнем ограничении оба договора сохраняют прежние условия ещё год. Повторное наблюдение одного события не меняет балл.
<!-- /guide -->

---

## Decisions

During the first two complete game years the bot remains neutral and records interactions. Later it forms a separate opinion of each neighbor. Direct trade, border incidents and conflicts between allies elsewhere on the map matter. The same bot can cooperate with one neighbor and oppose another.

## Proposal: explainable quarterly evaluation

Store witnessed events by neighbor, date, cause, evidence and resolution. Distinguish an observed service failure from a deliberate act. Count a single incident once even if it affects multiple factories. A later settlement updates the same case. Hidden activity cannot affect the bot before discovery.

### Trial scoring

At month 24, compute the first evaluation from the recorded history. Revisit each quarter or after a material incident. Use the following starting values for testing. They express relative importance, not a final balance.

| Evidence | Trial effect | Limit |
|---|---|---|
| Period with fulfilled trade | +4 | Up to +20 for repeated reliability |
| Deliberate unfulfilled obligation | −8 | Down to −24. Exclude verified route failures |
| Resolved dispute or honored settlement | +8 | Once per case |
| Confirmed hostile block | −12 | Replace with capture severity if it escalates |
| Confirmed capture | −25 | One active assessment per incident |
| Conflict against a bloc partner elsewhere | −10 | Only with known opposing membership and an ongoing conflict |
| No meaningful local history | Seeded value between −5 and +5 | Draw once per pair, retain across reloads |

Sum the contributions and clamp to −100 through +100. Recompute from evidence, not by reapplying the whole history to last quarter's total. Test an eight-quarter rolling window for resolved events. Keep unresolved incidents active. Remove temporary bloc pressure when the conflict ends. Reassess bloc preference from observed support and harm across partners. A negative score for one neighbor does not imply membership of the opposite bloc.

### From opinion to an action

| Opinion | First response | Feasibility gate |
|---|---|---|
| +20 or above | Offer cooperation, a research contribution or new terms when allowed | Eligible partner, capacity and funds |
| −19 to +19 | Retain current relations and prioritize supply | Existing obligations and available routes |
| −20 to −39 | Seek assurances, reinforce patrols or refuse discretionary cooperation | Known reason, staffed route and budget |
| −40 or below | Consider denying a disputed site after a warning | Authority, current evidence, affordable disruption and no cheaper adequate remedy |

Round the final score to a whole number before using this table. Treat aggression as willingness to choose a costly response among feasible options. Capture still requires an actual block, reachable forces and supply. If the resulting shortage threatens the bot's own residents, prefer negotiation. Never select an action solely because a random draw was unfavorable.

### Worked cases

- Five fulfilled quarters give +20. An ongoing attack by the neighbor's ally against the bot's ally reduces this to +10. Cooperation cools while locked shipments continue. The score returns to +20 when that pressure ends, assuming no other change.
- A local block becomes a capture. Replace −12 with −25. Do not add both. With no other evidence, the first response is protective. An honored release can add +8 once.
- At month 23 an incident is recorded without ending neutrality. Existing defensive services continue. At month 24 the bot evaluates the record. A three-year trade lock still has twelve months left.
- A republic converted after month 24 uses known history since match start. With no qualifying observations, initialize the same stable fallback as any other bot. Never read the former human's private unsubmitted plans.

# Operations and counter-intelligence

<!-- guide -->
## Операции и контрразведка

У металлургов сорвалась смена из-за перебоя энергии. Экономическая сводка уже знает, сколько продукции потеряно. Служба безопасности ещё выясняет, был ли это инцидент. Эти две записи должны обновляться независимо.

**Согласовано.** Военные и разведывательные задачи управляются отдельно. Действия требуют подготовки, исполнителей, расходов и времени. Возможны неудача, обнаружение или задержание. Им противостоят милиция, контрразведка и государственная безопасность. В общей статистике видны последствия, в отдельном разделе — ход работ и оценка сведений.

### Жизнь игрового поручения

**Предложение.** У задания есть тип, известный сектор, лимит бюджета, ожидаемый игровой эффект, источник сведений, срок действия и способ завершить последствия. Допустимы датированный обзор, временная потеря мощности инфраструктуры, временная недоступность персонала и расследование. Ни одно из этих действий автоматически не передаёт завод, не меняет договор и не раскрывает всю карту.

1. В черновике показать давность сведений, предполагаемые расходы, недоступные условия и гражданскую альтернативу. Данные скрытой стороны не подставлять в точную подсказку вероятности.
2. Подготовка резервирует доступных людей. Списывать фактически выполненную работу. При отмене до подтверждения вернуть свободные средства и показать понесённые затраты.
3. При подтверждении перепроверить право принять решение и актуальность известной цели. Правительство отсутствующего игрока не начинает новый конфликт.
4. Разрешить действие один раз. Отдельно записать достижение цели, обнаружение события и достоверность причастности конкретной стороны. Возврат в игру не меняет исход.
5. При восстановлении вернуть доступных работников, закрыть остановку производства и сохранить отдельную историю расследования. Если причину установили позже, обновить объяснение, не повторяя экономический ущерб.

### Четыре разных исхода

- Цель достигнута, событие не распознано. Большинство игроков видят только реальное изменение услуги.
- Цель достигнута и событие выявлено. Пострадавший видит последствия, может восстановить работу и начать проверку. Установление виновника требует отдельного подтверждения.
- Цель не достигнута, обнаружения нет. Учесть расходы инициатора. Чужое производство продолжает работать.
- Цель не достигнута, событие выявлено. Учесть расследование и недоступных исполнителей без фиктивного простоя.

### Как считать статистику

Долю успеха считать по завершённым попыткам. Из восьми назначенных две отменили до старта, четыре достигли цели и две завершились без результата. Получаем четыре из шести, около 66,7%. Если ни одна не завершена, написать «Нет завершённых попыток». Один сбой с тремя остановившимися цехами отображать как одно событие с тремя последствиями. Дело о [работниках в буфере](../borders/conflict-escalation.md) ведётся отдельно.

**Согласовать.** Определить длительность, расходы, границы эффектов и стандарт доказательства причастности. Решить, какие сведения могут увидеть союзники без согласия владельца.

**Проверить.** Переключить клинику на резервное питание и оставить комбинат без одной смены. После ремонта клиника не должна получить фиктивный убыток, комбинат потеряет ровно одну смену, расследование может оставаться открытым.
<!-- /guide -->

---

## Decisions

Military and intelligence work has its own controls and statistics. The general overview shows broad effects on the republic. Operations need preparation, people, funds and time. They can fail, be discovered or result in personnel being detained. Militia, counter-intelligence and state security provide countermeasures. Keep actions tied to observed conditions and limited game effects.

## Proposal: one operation record

| Phase | Player decision | Check and result |
|---|---|---|
| Draft | Select a known sector, objective and spending ceiling | Show source age, permitted target, expected effect, uncertainty and alternative civilian response |
| Preparation | Assign available staff and budget | Reserve people, charge work as performed and show earliest resolution time |
| Review | Confirm, postpone or cancel | Recheck legal authority, target knowledge and conflicts. Release unused capacity on cancellation |
| Active | Monitor the committed order | Record the result and discovery separately. A reconnect does not roll again |
| Recovery | Reassign returning staff or investigate a loss | Account for time, expenditure and unavailable personnel |
| Closed | Inspect confirmed effects and remaining uncertainty | Keep the original report separate from later observations |

### Bounded effects

A survey yields a dated schematic report. Infrastructure disruption temporarily reduces a named service until repairs or a fallback restore it. A personnel incident affects staffing for a limited period. A counter-intelligence assignment protects a sector or investigates an observed incident. These game actions cannot annex land, transfer a factory, cancel a trade agreement or expose all hidden information.

Base the forecast on preparation, available resources, report age and effective local security. Show a range based on what the player knows. The defending panel distinguishes a suspected incident from a confirmed event and an attributed actor. Detection does not by itself prove attribution.

| Objective achieved? | Detected? | Player-facing outcome |
|---|---|---|
| Yes | No | Confirm observable effect. Defender sees a service problem without an attributed source |
| Yes | Yes | Effect and incident both exist. Defender can respond and restore service |
| No | No | Record spent effort without inventing a loss for the defender |
| No | Yes | Record failed objective and investigation. Account for any unavailable personnel |

### Separate views of the same event

The military panel shows active work, prepared and committed funds, unavailable staff, completed and failed objectives, detected threats, confidence and recovery deadlines. Report success as achieved objectives divided by resolved attempts. Display cancelled work separately and show *no attempts* for an empty denominator.

The general view shows affected output, service disruption, readiness and cost. A single outage that stops three plants appears once with three affected consumers. The public victory sheet reveals no operation names or staffing figures. Captured civilian workers use the separate [custody case](../borders/conflict-escalation.md).

### Example

A border substation loses capacity. A reserve link keeps the clinic running but a mill misses a shift. The economy panel records the lost batch. Security records one suspected incident. Restoring power ends the service alert even if the investigation remains open. A subsequent report can update attribution without applying the outage again.

# Illegal imports and discovery

<!-- guide -->
## Скрытые поставки и риск обнаружения

Посёлку не хватает одной маленькой партии. Официальный подъезд закрыт. Даже если есть альтернативный канал, сначала нужно понять, успеет ли груз и сколько смен он спасёт.

**Согласовано.** Канал сознательно организует игрок. Варианты в игре включают тоннель, подкуп или скрытый проход. Объём существенно меньше обычной поставки, цена в 2–3 раза выше рыночной, существует риск обнаружения. Реакцию выбирает затронутая сторона. Самовольное перемещение жителей рассчитывается отдельно от перевозки грузов.

### Что оплачивает игрок

**Предложение.** В карточке указать двух участников, товар, разрешённый объём, стоимость подготовки, цену партии, предполагаемую дату доставки и оценку риска. Стоимость подготовки показывать отдельно от множителя цены. Проверить наличие товара в реальном запасе поставщика. Применить [ограничения происхождения](../military/README.md) и действующий договор.

Канал проходит подготовку, затем принимает ограниченную партию. До отправки груз зарезервирован. После отправки он находится в пути. При срыве до отправки снять резерв. После отправки определить его фактическую судьбу один раз, сохранив запись о платеже. Скрытый груз не становится собственной продукцией покупателя.

### Что означает обнаружение

Обе стороны получают запись о событии в пределах доступных сведений. Заинтересованная сторона может не вмешиваться, закрыть доступ в пределах полномочий, потребовать объяснений или назначить проверку. Бот учитывает известное событие при выборе реакции. Сам факт обнаружения не списывает штраф, не изымает товар и не раскрывает другие каналы автоматически.

Пример для испытания: пропускная способность равна десятой части обычной партии. При независимой вероятности обнаружения 10% за перевозку шанс хотя бы одного обнаружения за три рейса равен 1 − 0,9³ = 27,1%. Повторное открытие карточки не считается новым рейсом. При изменении покрытия патруля возможна другая оценка риска. Сам обзор 500 м ничего не гарантирует.

**Согласовать.** Каковы пределы расходов, объёма и обнаружения по типам каналов? Решить отдельно, возможны ли ограниченный экспорт и перемещение агентов. Для первой проверки оставить только импорт.

**Проверить.** Закрыть все каналы грузов и убедиться, что [миграция](../citizens/population.md) по-прежнему возможна. При повторном входе после обнаружения не должно быть второго платежа, второго испытания риска или автоматического конфликта.
<!-- /guide -->

---

## Decisions

A player deliberately funds a channel. Tunnels are the primary example. Bribery or a concealed opening are alternatives. Capacity is much smaller than ordinary trade. Each import costs **2–3×** the reference market price and carries discovery risk. The affected player decides how to respond. Citizen migration is a separate [population process](../citizens/population.md).

## Proposal: one small channel per order

1. Select a border, eligible supplier, good, volume and budget. Show setup time, price, expected delivery and an estimated risk band. No detailed knowledge of a neighbor's hidden patrol plan is required.
2. Spend the setup cost and wait for preparation. Reserve a small load from a real stockpile. Recheck that the seller can supply that good. The channel can bypass a closed approach, never a ban on the origin of equipment.
3. Resolve exposure for the shipment once. If undiscovered, unload at the destination. If discovered, show both sides a dated incident with the affected crossing and known evidence. Preserve the shipment's real location and prevent a second settlement.
4. The affected side may ignore the incident, close access where it has authority, raise it in negotiations or assign an investigation. Charge only for actions actually taken. A bot may weigh the event in its own decision. Discovery imposes no automatic diplomatic penalty, confiscation or retaliation.

### Balance example

Test a channel that can carry one tenth of an ordinary load. If a patrol has a 10% chance to discover each independent shipment, the chance of at least one discovery in three trips is `1 − 0.9³ = 27.1%`. Reopening the menu cannot reroll a trip. Better staffed patrols can raise exposure. A 500 m observation range alone cannot reveal a concealed channel.

Treat repeated trips as separate risks. A broken channel stops new dispatches. Release unshipped reservations. Resolve goods already in transit once under the actual response. A discovery on one channel does not automatically expose others.

### Scope checks

A resident can cross without a player-built channel. Building one never grants control over residents. A clandestine shipment cannot change a locked agreement, provide a sustainable victory credit or turn a bot into a valid infantry supplier. Agent transport and restricted exports remain optional ideas outside this import rule.

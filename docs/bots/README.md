# Computer-controlled republics

<!-- guide -->
## Как живёт сосед под управлением бота

Видимый поезд с углём должен иметь источник. Даже если сосед управляется компьютером, у него есть добыча, обязательства и причина оставить часть топлива себе.

**Согласовано.** Бот на стартовом месте умеренно развит. У него работает добыча хотя бы одного вида сырья. Он начинает международную торговлю с первых дней и первые два игровых года нейтрален ко всем соседям. После двух лет появляются предпочтения по блокам и отношение к каждой республике.

### Как выбрать следующий расход

**Предложение.** Бот планирует теми же объёмами и сроками, которые видит человек. Учитывает только [известное ему](../borders/visibility.md). Будущий дефицит оценивает по подтверждённым поставкам, исключая уже обещанный другим запас.

1. Найти ближайшую неудовлетворённую потребность: питание, лечение, электроэнергию или остановку обязательного производства. Устранить первое ограничение, а не покупать всё подряд.
2. Проверить, какие сделки уже приняты. Сохранить их условия до конца заморозки. Рассчитать, какую часть реального выпуска можно предложить после внутреннего расхода.
3. Если добыча простаивает, сравнить пользу новой смены, расширения хранилища и дополнительного рейса по количеству доставленного сырья. При полном складе шахте нужнее вывоз.
4. Проверить связь таможен, укомплектовать оборону. Оставшиеся средства распределить между технологией, экспортом и переговорами. После нейтралитета выбрать [доступную реакцию](decisions.md) на известный инцидент.

### Пример дефицита у экспортёра

На складе 30 единиц, 12 нужны домам, восемь уже заказаны, пять оставлены на случай задержки. Свободно пять. Запрос соседа на восемь получает предложение на пять в пределах разрешённых условий. Если заказ уже был подписан, бот сначала покажет риск нарушения и попытается восстановить вывоз. Он не создаёт недостающие три единицы.

### Чем различаются три режима

Стартовый бот получает начальную добычу. [Временное правительство](../multiplayer/time.md) использует существующую страну в узких пределах поручений. Постоянный бот после ухода человека принимает его долги и дефициты. Бонус начальной добычи повторно не выдаётся. При переходе от бота к человеку сохраняется и история отношений с другими соседями.

**Согласовать.** Каковы минимальные стартовые запасы и обязательства бота по каждому виду сырья? Предлагается проверять обеспеченность первого контракта до запуска карты и показывать причину отказа в объёме без разглашения частных запасов.

**Проверить.** Дать человеку и боту одинаковые склады, договоры и сведения. Ни один участник не должен продать чужой резерв, узнать скрытую причину сбоя или вызвать отсутствующий самолёт.
<!-- /guide -->

---

## Decisions

Bots occupy real seats. At match start each has at least one operating extraction site and offers basic international trade based on available resources. Local resources are randomized within the [map guarantees](../multiplayer/map.md). For the first two game years bots develop their economies and remain neutral toward all neighbors.

After two years, trade and buffer incidents strongly affect each neighbor relationship. With little interaction, a random component can supply a starting attitude. Conflicts elsewhere on the same map can create bloc pressure. Bots can develop East or West preferences and different levels of aggression. They never force a human to join.

A temporary [government](../multiplayer/time.md) has a narrower mandate than a regular bot. Five real days of absence trigger conversion. See [opinion and response](decisions.md) for a proposed model.

## Proposal: economic priorities

1. Calculate actual service gaps and stock cover including inbound shipments. Restore the first broken link in food, healthcare, power or minimum production before considering expansion.
2. Maintain viable extraction and committed deliveries. Offer only available output after internal requirements and reservations. Honor opening terms, even when opinion changes.
3. Choose between expanding a constrained stage and adding transport. Compare the extra delivered output of each choice. An idle mine behind a full store needs dispatch capacity.
4. Maintain customs access and defensive coverage. Spend discretionary funds on eligible research, trade or diplomacy when essential services are covered.
5. After neutrality, evaluate a limited response to observed events. A bot with no supplied unit must choose a feasible economic or diplomatic response.

### Same rules for every controller

Use the same stock accounting, transport limits, visibility, law effects, trade restrictions and deadlines as a human. A bot cannot see through fog, sell restricted infantry equipment, obtain a satellite alone or summon an aircraft. Record the public reason for a refusal without exposing private intelligence.

### Replacement cases

A human arriving at an unclaimed starting seat inherits existing production and history. A permanent bot taking over a former human seat inherits the actual republic, including shortages. Do not grant the replacement the starting bot's free extraction capability. Its first task can be restoring a disrupted chain.

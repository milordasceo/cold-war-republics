# Multiplayer and joining a match

<!-- guide -->
## Кто занимает республику

На карте может быть три живых игрока и двенадцать ботов. На пятый день в эту же экономику входит ещё один человек. Ему достаются работающие предприятия, невыполненные заказы и последствия прежних решений.

**Согласовано.** Игра ограничена одним матчем до 15 участников вместе с ботами. Когда присоединились минимум три человека, время идёт для всей карты. Свободные места обслуживают боты. Присоединиться можно в следующие пять реальных дней, если есть место. Отсутствие владельца в течение пяти реальных дней превращает его республику в полноценного бота.

### Кто вправе отдать приказ

**Предложение.** Разделить историю страны и право ею управлять. Собственника меняем только после подтверждения. Каждый приказ проверяется по текущему владельцу в момент принятия.

1. **Подготовка.** Человек занимает место. До третьего подтверждения экономика ждёт. Если двое передумали, занятые ими места освобождаются, стартовые ресурсы остаются прежними.
2. **Старт.** Ввести все республики в игру один раз. Если третий человек сразу отключился, матч продолжается. Боты уже добывают и торгуют. Незаполненное человеком место можно выбрать до конца окна входа.
3. **Заявка.** До подтверждения показать число соседей, публичные показатели, сроки и стартовые условия без чужих запасов и разведданных. При конкурирующих заявках подтвердить первую действительную. Второму игроку вернуть обновлённый список без списаний.
4. **Приём дел.** Передать казну, людей, производство, текущие перевозки, договоры, инциденты и известные сведения. Убрать только неподтверждённые намерения бота. Показать ближайший обязательный платёж, риск и первую достижимую цель. [Обучение](../vision/onboarding.md) начинает с ещё не выполненной стадии.
5. **Уход владельца.** Временное правительство закрывает место для посторонних. По истечении срока управление переходит к обычному боту. Предлагается запретить повторную выдачу этой страны человеку до новой партии.

### Два срока, которые легко перепутать

Вход в матч закрывается в момент старта плюс 120 часов. Если игрок вошёл на 119-м часу и ушёл на 120-м, его срок отсутствия закончится на 240-м. Он может вернуться на 180-м часу, когда новым участникам уже поздно. При одновременных возврате и истечении срока сначала проверить срок. [Правила времени](time.md) определяют судьбу незаконченных работ.

### Как сравнить ранний и поздний старт

Бот с готовой добычей может случайно оказаться выгоднее трёх дней самостоятельной игры. Сопоставить места на одной [карте](map.md): сколько осталось долгов, какова полезная мощность, сколько смен закрыто запасом, сколько времени потребуется до первой самостоятельной цели. Если у бота преимущество, менять начальную структуру производства и обязательства, сохраняя реальные сделки.

**Согласовать.** Можно ли вернуть бывшему владельцу страну после превращения в бота? Что делать с партией, если остались только боты? Рабочий вариант: закрыть матч без победителя, когда ни у кого уже нет права вернуться и окно входа истекло.

**Проверить.** Два человека подтверждают последнюю свободную республику в один момент. Повторить непосредственно до и в момент отсечки. Должен остаться один владелец, один набор активов и неизменная история договоров.
<!-- /guide -->

---

## Decisions

One match contains up to 15 republics, including bots. Each participant runs one republic. There is no cross-match market, political pressure or required global account progression. A republic has 3–5 neighbors, a common territory size and access to basic resources. See [map generation](map.md).

Start as soon as three humans join. Bots run remaining seats. Additional players can join available seats for five real days after the start. After five real days of absence a human republic passes to a regular bot. These are separate deadlines. See [time and government instructions](time.md).

Players can remain independent or join a [bloc](../diplomacy/README.md). All paths use the [same victory check](../vision/victory.md).

## Proposal: seat ownership

| State | Who issues orders? | Can a newcomer claim it? | Next transition |
|---|---|---|---|
| Lobby reservation | Nobody spends or produces yet | Only after the owner releases it | Third confirmed human starts the match |
| Unclaimed starting seat | Regular economic bot | Yes, before the entry deadline | Human claim or entry window closes |
| Human present | Current player | No | Departure, disconnect or result |
| Human away | Limited government with approved instructions | No | Return before timeout or permanent conversion |
| Regular bot after conversion | Standard bot | No under this proposal | Match result |
| Finished | Results are read-only | No | None |

### Handover to a late arrival

1. List only seats without a prior human owner. Show public indicators, neighbor count, known opening terms and the remaining entry time. Hide private stocks and intelligence until the claim succeeds.
2. Resolve simultaneous claims in match order. Recheck the seat and deadline at confirmation. Give the second claimant the refreshed list. A full match stays closed even if a player temporarily disconnects.
3. Transfer the existing republic intact. Keep its production, people, budget, construction, treaty obligations, trade lock, known contacts and incident history. Remove the bot's uncommitted plans. Reveal the first decision and current risks.
4. Use the shared game date for goals and restrictions. Provide [onboarding](../vision/onboarding.md) at the first unmet step. Never grant another starter village or reset an opening agreement.

### Boundary cases

- A lobby with two humans and thirteen bots waits. The third human starts every economy once. A later disconnect leaves the match running.
- At exactly 120 hours after start, a new claim fails. A returning owner uses the independent absence deadline.
- A player who joins at hour 119 and leaves at hour 120 keeps the seat until hour 240. A claim cannot turn a republic into a second human seat.
- A match with no connected humans continues to honor existing commitments. Whether to end an entirely bot-controlled match early remains open.

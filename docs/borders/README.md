# Borders and buffer zones

<!-- guide -->
## Что происходит на границе

Вы строите шахту на общей залежи. Сосед видит её, может остановить работы на своей стороне и может предложить передвинуть линию. Это три разных действия с разными последствиями.

**Согласовано.** Между двумя республиками лежит видимая обеим сторонам полоса шириной 800–1500 м. В ней есть важный ресурс и 2–4 фиксированные таможни. Внутри можно строить, торговать и оспаривать доступ. За полосой начинается ограниченный схематический обзор.

### Шесть вопросов к одному участку

**Предложение.** При выборе места показывать несколько независимых слоёв. Оба участника видят одну принятую линию и одинаковую дату её изменения.

1. **Чья сторона?** [Согласованная линия](border-movement.md) задаёт права на новую стройку и предел уступки.
2. **Чьё здание?** [Владелец](buffer-zone.md) оплатил его или получил по соглашению. Это отдельное поле от текущего оператора.
3. **Кто удерживает участок?** Посты и физическое присутствие определяют контроль. Занятие одного здания не передвигает линию всего сектора.
4. **Куда есть доступ?** [Дорога и таможня](customs.md) определяют, смогут ли приехать люди, патруль и груз. Право проезда не чинит мост.
5. **Что известно?** [Обзор](visibility.md) показывает поверхностную обстановку. Скрытый [канал](illegal-routes.md) раскрывается отдельно.
6. **Кто отвечает за людей?** При [захвате](conflict-escalation.md) проверяют присутствовавшую смену. Договор о рабочем месте и фактическое присутствие различаются.

### Судьба одной шахты

Республика А владеет шахтой на стороне Б. Разрешение на стройку было дано до возникновения спора. Б прерывает доступ. Пока есть электричество и свободное место, часть работы может продолжаться. Когда необходимое условие исчезнет, шахта останавливается. Владелец не изменился. Груз, который уже доставили в А, остался у получателя.

После захвата Б контролирует объект. Работники, которые были на месте, переходят в дело о переговорах. Добыча не возобновится без смены, питания и дороги. Освобождение людей и возврат здания можно объединить, а перенос границы потребует обычного дипломатического окна. Бонус обзора 500 м за отдельную шахту не начисляется.

**Согласовать.** Какие сведения о споре видны третьим сторонам и блоку? Предлагается публиковать факт нарушения проезда, а состав смены, запасы и условия переговоров оставлять участникам.

**Проверить.** Открыть один участок со стороны А и Б до запрета, после запрета и после возврата. Правовой статус должен совпадать, частные данные различаться согласно правам, а контроль соседней таможни сохраниться.
<!-- /guide -->

---

## Decisions and feature rules

A border connects two republics. Both see the shared buffer and can build there. A change to a building, a crossing or an agreed line has different consequences. Resolve each through its own rule.

| Question | Governing rule |
|---|---|
| Where can a project start and who can stop it? | [Buffer rights and shared deposits](buffer-zone.md). Width 800–1500 m |
| What can move legally? | [Customs and patrols](customs.md). Each border has 2–4 fixed crossings |
| What does the neighbor know? | [Visibility](visibility.md). Schematic observation reaches 200 m by default and 500 m under full local control |
| Who controls the sector? | [Border movement](border-movement.md). Stepwise agreements or two stages of military control |
| What happens to a blocked building and its workers? | [Escalation and negotiation](conflict-escalation.md). Blocking precedes capture |
| How can supplies bypass customs? | [Illegal routes](illegal-routes.md). Small volumes, 2–3× price and discovery risk |

## Proposal: shared border record

Keep one agreed line and one set of crossings per pair of neighbors. A sector belongs to a crossing. Record legal territory, practical control, building owner, operating access, observed information and the last accepted proposal separately. A map overlay lets players select any one of those layers. Both players see the same accepted line and the same public interruption time.

### Example: a mine changes hands

A owns a mine across the line in B's half. B blocks its access. A still owns the mine. If B captures it, B controls the site and the workers present enter negotiations. Neither event redraws the line, grants 500 m observation or transfers stock already delivered elsewhere. A settlement can return the mine and release the workers together. Any boundary clause must pass the usual diplomatic checks.

Compare [defensive security for victory](../vision/victory.md) with [military control of a sector](border-movement.md) before assigning a control bonus.

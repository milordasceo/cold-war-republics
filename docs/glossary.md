# Glossary

<!-- guide -->
## Словарь игры

Похожие названия здесь часто означают разные права. Если неясно, почему не засчитана поставка или кто распоряжается объектом, начните с соответствующей пары понятий.

### Матч и время

- **Матч** объединяет республики на одной карте с общим календарём. Рыночная цена относится к этому матчу.
- **Республика** хранит имущество, людей, текущую работу и обязательства. **Место** указывает, кто вправе ею управлять. Передача места не создаёт новую страну.
- **Свободное место** ведёт стартовый бот до первой заявки. **Отсутствующий владелец** сохраняет место в пределах срока. Правительство ограничено его поручениями. **Полноценный бот** управляет самостоятельно в пределах правил матча.
- **Реальные сутки** равны 24 часам. **Игровой квартал** состоит из трёх игровых месяцев. **Прогресс** измеряет сделанную работу. [Часы](multiplayer/time.md) этих процессов различаются.

### Экономика и люди

- **Остаток** находится на складе. **Резерв** уже обещан. **В пути** означает, что груз отгружен и ещё не принят. **Доступно** показывает, что можно выделить данному заказу сейчас. [Пример](economy/README.md).
- **Достаточность** показывает покрытие отдельной нужды. **Самодостаточность** требует воспроизводимого покрытия за счёт своих мощностей или подходящих союзников. **Экспорт** означает состоявшуюся внешнюю отгрузку. Возможен экспорт при собственном дефиците.
- **Обслуживание** показывает полученную услугу. **Настроение** меняется быстро. **Лояльность** отражает более устойчивое отношение граждан. **Мнение** относится к другой республике и используется [ботом](bots/decisions.md).
- **Назначение** закрепляет работу. **Явка** означает фактическое прибытие. **Переселение** меняет постоянное место жительства. Поездка и туризм его сохраняют.

### Территория и сведения

- **Ядро территории** находится за внешним краем [буфера](borders/buffer-zone.md). **Буфер** доступен для строительства обеим сторонам. **Линия** задаёт раздел прав. **Сектор** в предложенной схеме относится к одной таможне.
- **Блокировка** прекращает действие или доступ. **Захват** меняет фактического оператора. **Собственность** меняется по правовому основанию. Эти события не равнозначны.
- **Полный контроль сектора** даёт локальный обзор 500 м. **Защищённая граница** в предложенной проверке означает возможность удержать свою сторону. **Базовая видимость** достигает 200 м за буфером. **Снимок** сообщает последнее известное состояние с датой.

### Внешние отношения

- **Торговый партнёр** имеет условия обмена. **Участник проекта** вносит ресурсы в конкретную разработку. **Союзник по блоку** имеет дополнительные права по политическому соглашению. [Разница в правах](diplomacy/README.md).
- **Соло** означает неприсоединение внутри многопользовательского матча. **Путь развития** задаёт приоритет предлагаемых задач на год. **Условия победы** общие для всех путей.

**Согласовать.** Закрепить одно название для оборонной проверки в интерфейсе. Предлагается «Граница защищена», чтобы отличать её от контроля территории соседа.

**Проверить.** Попросить читателя по публичной ведомости определить, что известно о стране. Он должен различать факт экспорта и наличие достаточных запасов, не получая скрытых цифр.
<!-- /guide -->

---

| Term | Meaning in this design |
|---|---|
| Match | One shared map, economy and calendar for up to 15 republics. The market reference price belongs to this match. |
| Republic or seat | Persistent territory, people, assets and obligations. Its controller can change. |
| Unclaimed seat | A starting republic under a bot that a human can claim during the entry window. |
| Limited government | Temporary care of an absent player's republic. Executes eligible orders and maintains essential services. |
| Regular bot | A computer-controlled republic with economic and diplomatic authority subject to the match rules. |
| Game quarter | Three shared game months. The player cannot change its duration by logging out. |
| Real day | 24 elapsed hours. Entry and absence each use an independent five-day period. |
| Work progress | Completed units of a construction, repair or other managed task. Separate from the calendar. |
| Buffer or grey zone | Shared strip 800–1500 m wide between two cores. Both sides can build there. |
| Core | The republic's interior beyond the outer edge of the buffer. |
| Agreed line | Boundary that determines ordinary rights in the buffer. Both neighbors must approve each diplomatic change. |
| Customs point | One of 2–4 fixed official crossings on a shared border. |
| Sector | Proposed area of the buffer associated with one customs point. |
| Blocking | Denial of a required service or permission. Ownership stays unchanged. |
| Capture | Armed control of a denied site. Workers present in the buffer enter custody. |
| Full sector control | Completion of both military stages around a crossing. The local observation range increases to 500 m. |
| Secure border | Ability to protect the agreed side of every sector. See the [proposed victory test](vision/victory.md). |
| Baseline visibility | Schematic information up to 200 m beyond the buffer. |
| Reconnaissance | Additional dated observations from eligible conventional or joint capabilities. |
| Trading partner | A republic allowed to exchange specific goods. Trade alone grants no alliance rights. |
| Bloc ally | A current member of the same political bloc. Eligible supplies may count toward self-sufficiency. |
| Solo | A non-aligned republic in a multiplayer match. It can trade and win independently. |
| Self-sufficiency | Sustainable coverage by domestic production or eligible bloc deliveries. Existing stocks alone do not prove continuity. |
| Service coverage | Share of a need actually met for residents who can reach the service. |
| Mood and loyalty | Short-lived public response and longer-term support within the republic. |
| Opinion | A government's attitude toward a particular neighbor. Separate from citizens' loyalty. |
| Development path | Player-selected priority reconsidered each game year. It guides suggested goals. |

See the [design index](../README.md) for the rules and the [roadmap](roadmap-questions.md) for unresolved choices.

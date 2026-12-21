# Decision & Change Log

<!-- guide -->
## История решений

В проекте несколько раз менялись масштаб матча, время и смысл победы. При расхождении используйте последнюю принятую формулировку в тематической главе. Ниже в исходном файле сохранена подробная хронология ранних версий.

### 22 декабря 2026. Согласование систем

Добавлены русские главы, навигация по механикам, перечень вопросов и сквозная проверка матча. Принятые направления отделены от предложений для испытаний. Расчётные коэффициенты и пробные сроки остаются гипотезами.

- Для [победы](docs/vision/victory.md) разведены обычная покупка и подтверждаемая зависимость от своего блока. Отдельно описаны защита своей стороны и военный контроль чужой части сектора.
- Для [времени](docs/multiplayer/time.md) разделены окно присоединения, личная неактивность, общий календарь и темп поручений. При смене владельца сохраняются грузы, долги и история.
- Для [производства](docs/economy/production.md) уточнены момент передачи груза, резерв и закрытие потребности. Для населения разделены работа, поездка, постоянный переезд и временная недоступность.
- В [дорожной карте](docs/roadmap-questions.md) собраны зависимые решения, условия повторной проверки и отсрочки. Обсуждение продолжается с вопроса 1.1.

### 21 декабря. Один масштаб и гибридное время

От выбора средней или большой территории отказались в пользу одного размера. Раннее соотношение «день за шесть месяцев» заменено направлением с активной работой и медленными поручениями. Темп общего календаря ещё предстоит выбрать.

Блоки стали добровольными. Зафиксированы схема разведки и совместный спутник, нарастающее давление, этапность науки, пехотное снабжение и модульные заводы. Закреплены базовые нужды, самостоятельная миграция, реакция на законы, условия пропаганды и туризма. При захвате занятого здания добавлены переговоры о людях. Уточнены правила ухода игрока и наличие реального воздушного транспорта.

У посёлка появилась роль начальной опоры. Цели стали основной линией с ежегодным пересмотром. Отложены модификации, сценарии, наблюдатели и повторы. Материалы разнесены по тематическим папкам.

### 20 декабря. Одна карта

От первоначальных пяти мест и связанного мира из нескольких матчей перешли к одной карте до 15 участников. Положение в центре больше не считается обязательным. Для каждой республики нужны 3–5 соседей, базовые ресурсы и сопоставимый старт. Боты начинают с добычи и нейтрально развиваются первые два года.

### 19 декабря. Общая граница и торговля

Появились общий буфер, таможни, патрульная дорога, поэтапная дипломатия и две стадии военного контроля. Ранний диапазон обзора заменён базовыми 200 м и условными 500 м. Уточнён важный смысл торговли: обмен идёт, условия в первые годы фиксированы. Влияние соседа на настроение требует реального канала.

**Проверить.** Перед утверждением следующего решения проверить связанный пример, русскую и английскую части, список вопросов и зависимые статьи. Старые записи журнала сохранять с датами, чтобы было видно, почему правило изменилось.
<!-- /guide -->

---

This file records significant design decisions, changes, and rationale.
Newest entries at the top.

## 2026-12-22

### Design review across all four question levels

- Restored the distinction between unrestricted trading partners and eligible victory supply. Domestic production and reliable bloc-ally deliveries count. Solo production remains viable. The public sheet shows checkmarks while the owner and allies see the figures.
- Reconciled the single match, uniform territory size and hybrid work model with the historical alternatives below. Opening trade continues under fixed terms. A disrupted route affects deliveries without rewriting the contract.
- Linked the village tutorial, annual objectives, production, research, citizen needs, laws, tourism and bot decisions to their own feature files. The [former flat military page](docs/08-military-and-local-conflicts.md) now directs existing links to the current rules.
- Documented how an occupied buffer building leads to negotiations. Kept migration separate from player-built routes and discovery separate from the affected player's choice of response.
- Added **proposals for playtesting**, including a defensive border test, quarterly victory checks, a map example, offline handover, research contributions, service accounting and interaction cases. Their thresholds and formulas remain open. The law catalog, modding, scenarios, spectators and replays retain their earlier deferrals.
- Reorganized the [question roadmap](docs/roadmap-questions.md) around decisions still needed and evidence for each. The [design index](README.md) links to current rules. Older entries below preserve the context of superseded decisions.

## 2026-12-21

### Further documentation expansion
- Expanded all remaining `docs/borders/` subfiles (`visibility.md`, `customs.md`, `conflict-escalation.md`, `buffer-zone.md`) with full current rules including schematic reconnaissance, space recon as joint bloc project, shared buffer resource, and hostage connection.
- Updated `docs/borders/README.md` summary to match the expanded subfiles.
- Created `docs/military/README.md` covering infantry equipment focus, sabotage/counter-intelligence as a dedicated realistic system, and late-game escalation.
- Created `docs/diplomacy/README.md` covering optional blocs, propaganda (strong internal / weak external), tourism as a full mechanic, and the core events/goals system with yearly path reviews.
- Updated root `README.md` structure table to include the new military and diplomacy folders.
- **Rationale**: Continue moving all accepted decisions into the correct thematic files with full detail so the documentation remains consistent and usable.

### Documentation cleanup and expansion
- Removed outdated flat files (`docs/01-vision-and-pillars.md`, `docs/02-core-loop.md`, `docs/09-multiplayer-structure.md`, `docs/10-bots-and-ai.md`, and others) that were superseded by the thematic folder structure.
- Expanded `docs/borders/illegal-routes.md` with full current rules (player-built tunnels/bribes/openings, 2–3× cost, discovery risk, supporting role).
- Expanded `docs/borders/border-movement.md` with full diplomatic/military rules plus connection to the small hostage negotiation mechanic on buffer captures.
- Updated root `README.md` to reflect the current single-match structure, optional blocs, hybrid time, and proper folder links.
- **Rationale**: Eliminate conflicting outdated documentation and ensure detailed, current rules live in the correct thematic files.

### Documentation sync — multiplayer, economy, bots, citizens
- Updated `docs/multiplayer/README.md` to reflect fixed single territory size (~50% smaller than WRSR) and hybrid active/offline time system (instead of the old fixed 1 day = 6 months continuous real-time model). Added inactive player rules (limited self-sufficiency mode → full bot after 5 real days).
- Updated `docs/economy/README.md` with refined helicopter/airlift rules (~3× market price, small volume, requires actual aircraft ownership).
- Updated `docs/bots/README.md` with detailed post-year-2 opinion formation (based on interactions, buffer events, trade, and global bloc pressure).
- Updated `docs/citizens/README.md` with basic needs, mandatory migration (not fully preventable), and confirmation of conditional neighbor influence on loyalty.
- **Rationale**: Keep all documentation files consistent with the decisions recorded in the roadmap and this changelog. Previous versions of these files had become outdated as decisions evolved.

### Events, goals, and development paths
- In-game events and goals form a core line of the game. The player should never log in without a clear, achievable purpose.
- There must always be a goal so the player does not feel lost or bored.
- Goals are always achievable.
- Mini-goals exist across different domains: internal republic problems or opportunities, external relations, trade, military, production, etc.
- The player initiates or chooses a direction (military, diplomatic, trade, economic, internal, production, etc.). The game proposes options to pursue.
- The chosen development path is reviewed and adjusted yearly. New proposals appear for which direction to develop further.
- There should be some overarching goal — either inter-bloc or individual for each player. This needs careful design.
- **Rationale**: Ensures continuous direction and engagement so players always have something meaningful to pursue and are less likely to drop off due to lack of clear goals.

### Spectator / replay support
- Spectator mode and replay support are deferred to a later stage of development. Not a priority for the initial design phase.
- **Rationale**: Focus first on core multiplayer gameplay and systems before adding spectator and replay features.

### Modding / custom scenarios
- Modding support and custom scenarios are deferred to a later stage of development. Not a priority for the initial design phase.
- **Rationale**: Focus first on core systems and gameplay loop before opening the game for external content creation.

### Citizen simulation depth
- Citizen simulation should not be ultra-deep individual life simulation.
- Avoid resource-heavy per-citizen detail such as full life stories (birth → school → specific illnesses → university → relationships → moving → work → shopping trips → individual death events, etc.).
- The goal is low computational cost on the player’s machine.
- However, enough simulation is needed to correctly calculate statistics and the effects of mood/loyalty, needs satisfaction, migration pressure, etc.
- The simulation should be designed to be lightweight while still supporting the necessary aggregate statistics and mood systems.
- **Rationale**: Balances meaningful citizen-related systems (needs, loyalty, migration) with performance constraints so the game remains playable on typical hardware.

### Onboarding / UI principles
- Onboarding must avoid the main pain points of *Workers & Resources: Soviet Republic*.
- Problems to fix: extremely long and micro-heavy path (conveyors, power lines, water, sewage, precise placement) before reaching meaningful production; minimal tutorial that does not explain critical dependencies, leading to frequent demolish-and-restart.
- Approach: staged, guided onboarding that starts with a small self-regulating settlement/village. Construction workers come from this settlement. Progress happens in clear stages with guidance; the game can suggest taking a break while things complete.
- Avoid deep micro-management of conveyors, water, and sewage as core early-game requirements.
- Additional idea under consideration: a daily playtime soft limit (e.g. around 5 hours per real day) to keep opportunities more balanced across players.
- **Rationale**: Creates a smoother, more guided entry that focuses on meaningful decisions rather than punishing micro-management and incomplete tutorials.

### Helicopter / airlift supplies
- Helicopter (or airplane) supplies are a costly emergency bypass option.
- Cost is high — approximately **3×** the world market price. The expense must be strongly felt.
- Volume is small compared to regular ground trade.
- The aircraft must actually exist: either the player owns the helicopters/planes, or the trading partner does. There is no abstract button that magically summons a helicopter from nowhere.
- Alternative bypass options can exist, such as using a neighbor’s railway if it is already connected and available.
- **Rationale**: Provides a realistic, expensive emergency logistics option that requires actual infrastructure investment rather than an abstract button.

### Inactive player handling
- When a player is inactive, their republic continues to develop on its own in a limited economic mode focused on self-sufficiency (minimal trade).
- It behaves like a low-capability bot centered on internal supply rather than expansion or aggression.
- If the player does not log in for **5 real days**, the republic fully converts into a regular bot and is controlled by the standard bot AI from that point.
- **Rationale**: Keeps the map populated and functional during temporary absences without harshly punishing players, while ensuring long-term inactive slots become proper bots.

### Bot opinion formation after year 2
- For the first 2 years, bots simply develop themselves and treat all neighbors neutrally.
- After year 2, opinion toward a specific neighbor is formed based on the interactions that occurred during those 2 years (if any).
- If there was little or no interaction, opinion forms with a random probability component.
- Strong local factors that influence opinion: events in the buffer zone and the nature of trade relations.
- Global factors also matter. Example: if the bot is in one bloc and the player is in the opposing bloc, and the player’s bloc mates begin military actions against the bot’s bloc mates elsewhere on the map, the bot’s attitude toward the player should shift accordingly (creating pressure to act against the player even if direct relations were previously neutral).
- **Rationale**: Makes bot behavior feel grounded in actual interaction history and wider geopolitical pressure rather than purely random or fixed personalities.

### Propaganda and tourism
- **Propaganda** is an important mechanic for managing the moods and sentiments of the population.
- **Internal propaganda**: Strong influence. Can turn the population against a neighbor so that military operations are justified and supported by the people. Can also promote or discourage specific activities (e.g. sports — either encouraging sports development or reducing interest to lower spending on sports facilities).
- **External propaganda**: Exists but has weaker influence. Requires an existing connection with the neighbor. Only works if the neighbor does not have a law banning foreign broadcasting. Can modestly affect the mood of the neighbor’s population.
- **Tourism** is a full mechanic of the game. Players can develop tourism and increase tourist attractiveness for neighbors and more broadly across the map. Creates economic and social effects.
- **Rationale**: Gives the player meaningful tools to shape internal public opinion and limited external influence, while making tourism a developed economic and diplomatic option.

### Hostage / coercion mechanics
- Small, supporting hostage mechanic tied to capturing buildings in the buffer zone.
- When armed forces capture a building in the buffer, the workers present are automatically taken as hostages. Workers do not meaningfully resist armed personnel (regardless of equipment level).
- After capture, a negotiation phase begins with the opposing player.
- Possible terms for releasing hostages (examples): border adjustment / redesignation, returning the building, payment in resources or money, obligations (e.g. not exporting a certain resource for a period).
- To make buffer captures worthwhile, the buffer zone always contains at least one important shared resource. The deposit can run across the border line (available to both sides). It is significantly cheaper and more efficient to extract and process locally than to buy on the market.
- **Rationale**: Adds a realistic, limited negotiation layer to buffer captures without creating a large new system, while giving a clear reason to contest buffer buildings.

### Illegal routes and smuggling
- Illegal routes are player-initiated constructions, not something citizens build themselves for migration (citizen illegal crossing is a separate probability-based process).
- Player can build illegal routes, primarily tunnels. Other options: bribing customs officials or creating camouflaged openings in the border fence.
- These routes allow limited illegal import of needed goods. Volume is significantly smaller than official trade.
- Cost is high: 2–3× market price, plus a chance the channel is discovered and burned.
- Not a mega-mechanic — an existing supporting option that has real impact when used, but is moderately complex (preparation, risk, limited throughput).
- Additional grounded suggestions: discovery risk increases with neighbor border security investment; a burned route can temporarily damage relations and raise detection chances on other routes; can also support limited agent movement (ties into sabotage without expanding the system).
- **Rationale**: Provides a risky, expensive alternative for obtaining goods when official trade is restricted or unfavorable, without creating a dominant or overly complex mechanic.

### Sabotage and counter-intelligence
- Sabotage and counter-intelligence form a separate, dedicated part of the aggressive side of the game.
- Controlled through their own interface section (separate menu / control blocks), not mixed into the main economy UI.
- Maximum realism within game constraints. No cartoonish or instant effects. Operations require preparation (agents, resources, time) and carry risk of failure, detection, or capture.
- Examples of operations: infrastructure sabotage (power, logistics, factories), intelligence gathering, limited targeted actions against key personnel, subversion.
- Countered by dedicated security structures (militia, counterintelligence, state security) that the player invests in. Detection chance scales with security investment versus operation quality.
- Separate statistics for the military/intelligence side: active operations, success/failure rates, detected threats, costs, impacts. High-level indicators in general stats; detailed view in dedicated military dashboard.
- Remains a supporting layer that grows in relevance with late-game escalation (from year 2–3). Does not turn the game into pure military strategy.
- **Rationale**: Gives the aggressive side of the game its own clear, realistic, and controllable systems without overwhelming the core economic gameplay or introducing unrealistic mechanics.

### Laws system — general direction set, details deferred
- Laws are a full-fledged, mandatory mechanic that must significantly influence the game.
- Structure: laws for internal policy and external policy. Internal laws subdivided by domain (healthcare, military — e.g. mobilization, martial law, etc.). Many laws expected.
- The player must pass a law periodically (some law must be adopted or rejected within a set period).
- Society reacts to each law based on current overall satisfaction/happiness.
- Laws affect multiple systems (loyalty, economy, military readiness, migration, relations with neighbors, etc.).
- Detailed design (specific laws, exact effects, costs, interactions) is deferred until most other systems are defined so laws can be properly tied to existing mechanics.
- **Rationale**: Establishes laws as a core, impactful system early while avoiding premature detail before the rest of the game systems are solid.

### Territory size — fixed single size
- Variable territory sizes cancelled.
- All republics have the **same territory size**: approximately 50% smaller than a standard *Workers & Resources: Soviet Republic* map.
- **Rationale**: WRSR maps are too large for a multiplayer match with up to 15 republics. A uniform smaller size keeps the focus on borders, diplomacy, and manageable logistics.

### Map generation constraints
- Map generation must guarantee every republic has **between 3 and 5 borders** with neighboring republics.
- Up to 15 participants (humans + bots) on one shared map.
- Territories are roughly equal in area. Layout can be generated via Voronoi / irregular polygon division or a constrained grid so that no republic is isolated or has extreme neighbor counts.
- Starting positions should be comparable (no systematic center advantage).
- **Rationale**: Ensures fair and interesting neighbor relations for all participants without extreme isolation or overcrowding.

### Citizen needs and migration
- Citizen needs are basic and logical, not overdone with macro systems like pollution.
- Important needs include: access to medicine, safety/crime level, supply satisfaction (enough shops with sufficient food and clothing). Optional light mechanics such as alcohol are possible.
- Needs should be important enough that the player must pay attention to them, but not excessive.
- Migration is a mandatory mechanic. If citizens are highly dissatisfied, they can cross the border. Cannot be fully prevented — illegal crossing is possible. Legal crossing through main customs can be restricted via laws.
- A dedicated laws system is required and will be discussed separately.
- **Rationale**: Makes citizen satisfaction a meaningful concern without turning the game into a heavy social simulation, while adding realistic population movement and a clear role for laws.

### Internal logistics depth
- Production chains must be meaningful but not micro-heavy. Avoid deep conveyor, precise routing, water, and sewage micromanagement.
- You cannot build a single building that instantly produces complex finished goods (e.g. assault rifles).
- Chains exist: iron ore mining → smelting into steel (requires ore + coal) → intermediate products → finished goods.
- Complex items require either multiple factories or a modular factory with several blocks (e.g. 3–4 modules producing different components).
- **Rationale**: Provides enough depth for planning and investment to feel rewarding without the tedium of low-level logistics simulation.

### Military system — infantry equipment focus
- Military stays realistic for a small republic. No tanks or heavy vehicles — production cycle is too large.
- Core: infantry equipment (helmets, body armor, assault rifles). These can only be produced domestically or purchased from allies who produced them. Cannot be bought from bots or neutral sources.
- Additional: light support weapons (grenade launchers, mortars), vehicle modifications (mounting grenade launchers on cars for mobile fire groups), armored infantry transport, mines and hand grenades.
- Military is a supporting layer for border control and local pressure, not a full army simulation.
- **Rationale**: Keeps military relevant and interesting without turning the game into a full RTS or requiring unrealistic industrial capacity for a small republic.

### Technology & research system
- Technologies unlock only after constructing specific technology-related buildings (universities are mainly for higher education and internal development).
- Some technologies can only be developed jointly (with other players or bots). Certain advanced technologies cannot be obtained solo — creates an interaction hook.
- All research costs money/resources. Progress speed depends on the number of educated people.
- Joint research is funded by participants; more money accelerates progress.
- Research is sequential — prerequisites are required (e.g. cannot start nuclear without uranium capability).
- Cooperating with an ally who already has a relevant technology makes your research faster and slightly cheaper, but free unlimited technology sharing is not allowed.
- **Rationale**: Creates meaningful player interaction around technology while preventing an overpowered “everyone researches different things and shares everything” meta.

### Late-game pressure & escalation
- Late game must remain interesting; interest should grow over time rather than become pure optimization.
- From the **2nd or 3rd in-game year**, counteraction between players and blocs becomes a significant and escalating factor. Includes events and stages of Cold War escalation.
- Military presence on the map increases gradually, but the game does **not** become a pure military strategy. Economic and logistical management remain central.
- **Rationale**: Keeps the late game engaging through rising external pressure without shifting the core identity of the game away from planned economy and logistics.

### Reconnaissance & military development
- Military development (including reconnaissance) is neither trivial nor extremely hard. It requires progressing through defined stages.
- Baseline visibility beyond the buffer shows **schematic information only**: locations, building types, and production. Full graphical rendering of neighbor buildings is not shown (performance reasons).
- Space reconnaissance (satellites) is only available when a bloc can launch rockets into space. Satellite development is a joint bloc project and cannot be done solo.
- **Rationale**: Keeps reconnaissance useful without overloading performance or making advanced intelligence too easy to obtain alone.

### Blocs — optional; solo victory supported
- Blocs are **optional**. Players are not required to join a bloc.
- Players can trade with both sides (or any combination of neighbors) and maintain normal relations with everyone.
- Non-alignment is a fully supported path.
- Victory conditions must allow a fully solo path to victory (self-sufficiency without relying on bloc allies).
- **Rationale**: Keeps the game flexible and does not force geopolitical alignment as a requirement for progress or victory.

### Time system — hybrid active / offline model
- While the player is actively online and managing the game, progress is faster and depends on the player’s efficiency and infrastructure quality.
- Before logging off, the player can set instructions / tasks for their party / government. These continue while the player is away.
- Offline progress of the same tasks is significantly slower (example: ~5× slower than active play).
- In a 2–3 hour active session the player should accomplish something meaningful (border operation, several buildings, logistics adjustments, diplomatic actions, etc.).
- **Rationale**: Gives active play clear value while still allowing the republic to continue developing when the player is offline, without turning the game into pure passive waiting.

### Time system & session pacing — major revision
- Previous rule (1 real day = 6 in-game months, continuous unpausable time) is no longer the primary model.
- New direction: players should be able to play 2–3 hours per real day and achieve meaningful progress and make decisions during that session.
- The game should not feel like pure WRSR, where buildings construct in the background and little happens while you are away.
- Shift toward more decision-driven gameplay, possibly hybrid or reduced macro simulation, moving from pure macro control toward micro or “mini” control of key systems.
- **Rationale**: Ensures that time spent playing produces visible results and agency rather than passive waiting.

### Victory conditions — direction set
- Victory is mandatory and long-term.
- Requires full self-sufficiency: everything needed is produced internally or reliably supplied by **bloc allies**.
- Plus full border control so that the buffer zone cannot be effectively attacked or captured.
- Public information sheet shows high-level status (checkmarks for sufficient goods and exports) to all players. Full details only for self and allies.
- **Rationale**: Creates a clear long-term goal that combines economic independence and border security without reducing the game to pure military conquest.

### Questions roadmap restructured
- Created a multi-level questions file (`docs/roadmap-questions.md`).
- Levels: 1 (surface/foundational), 2 (core systems), 3 (detailed mechanics), 4 (deep/edge).
- Rule: finish all Level 1 questions before proceeding to Level 2, and so on.
- One question at a time.

### High-level genre mix
- Overall description: a mix of *Workers & Resources: Soviet Republic* (deep planned economy and logistics), *Call of War* (real-time multiplayer match structure, joining, blocs, and persistent real-time progression), and classic RTS elements (direct border pressure, limited combat, and tactical decisions on the map).
- **Rationale**: Provides a clear high-level positioning for the design.

### Match start & time rules
- A match starts as soon as **at least 3 human players** have joined.
- Time begins running immediately for those players.
- **Time cannot be accelerated or paused.**
- **1 real-life day = 6 in-game months.**
- Additional players can join within the next **5 real days** after the match starts (if free slots remain).
- Remaining empty slots are filled by bots.
- **Rationale**: Allows matches to begin quickly without long waits while keeping a fixed, fair real-time pace and a limited late-join window.

## 2026-12-20 (late evening)

### Territory size options
- Two choices when joining a match:
  - **Medium**: 50% smaller than a standard *Workers & Resources: Soviet Republic* map.
  - **Large**: 20% smaller than a standard *Workers & Resources: Soviet Republic* map.
- **Rationale**: Gives players a clear choice while keeping territories smaller than classic WRSR, which helps manage larger multiplayer maps and focus on border/diplomacy interaction.

### Multiplayer — match parameters defined
- Maximum of **15 participants** per match (including bots).
- Each republic’s territory size can differ, but not significantly. Size is chosen when the player joins the game.
- **Basic resources** are available to everyone. **Rare resources** can appear in normal or small quantities.
- Every republic must have **between 3 and 5 borders** with neighboring republics.
- **Rationale**: Provides enough players for interesting diplomacy while keeping starting conditions and border pressure comparable for all participants.

### Multiplayer — global layer cancelled
- The shared-world / multi-region meta-layer is **cancelled**.
- Focus shifts to a single match that can support more than 5 participants.
- Fair positioning (no systematic center advantage) and conscious bloc membership remain important.
- **Rationale**: Simplifies the design while still allowing complex diplomacy and border interaction through a larger player count on one map.

## 2026-12-20 (evening)

### Multiplayer foundations — revised
- Player positioning must be revised: the “one player in the center” layout creates unfair advantage. All human players should have comparable starting positions and neighbor relations.
- Each match is a separate region connected to the wider world primarily through economy and tension between republics (and additional mechanisms to be defined).
- The previous fixed structure of 25–35 players / 5–7 matches is open for revision and should follow from the connection model.
- Joining a bloc must be a conscious and non-trivial decision with minimal requirements to filter out players who start and immediately quit. Inactive players are replaced after a period of inactivity.
- A shared chat or portal for bloc members is desirable.
- **Rationale**: Creates meaningful global context and fair local competition without forcing one match to depend on another for basic survival.

## 2026-12-20

### Bots — starting development and delayed geopolitics
- Bots start **moderately developed**, at minimum with extraction of at least one raw resource.
- They form the basic international trade from the start of the match.
- After **2 in-game years** they develop bloc preferences (West/East) and a defined aggression level toward neighbors.
- Before year 2 they are primarily economic actors.
- **Rationale**: Provides a stable early trade baseline while delaying geopolitical pressure until the player has time to establish their republic.

## 2026-12-19 (late evening)

### Citizens — fixed workplaces and loyalty
- Fixed (assigned) workplaces are desirable, provided they do not significantly hurt performance.
- Loyalty is primarily driven by living standards (and ideology).
- Neighbor influence on loyalty is **conditional only**: felt when a tourist agreement exists with that neighbor, or when the neighbor conducts active propaganda.
- No automatic loyalty pressure from simply sharing a border.
- Hostage/coercion mechanics remain deferred.
- **Rationale**: Addresses WRSR worker complaints while keeping systems performant and making cross-border social influence an active choice rather than a passive penalty.

## 2026-12-19 (late evening, corrected)

### Economy — early-game fixed trade relations
- For the first **1–3 in-game years** trade with neighbors through customs **exists and functions**, but **relations and exchange terms cannot be changed**.
- Whatever conditions exist at the start remain fixed. If the player did not prepare favorable flows early — they are late.
- A **very expensive helicopter airlift** option exists for emergency deliveries (bypasses ground routes and customs).
- **Rationale**: Creates early pressure to plan trade and internal logistics carefully while still allowing actual resource exchange. Helicopter airlift is a costly last resort.

## 2026-12-19 (evening)

### Border Movement — refined
- **Diplomacy**: Once every 3 in-game months a player may propose a stepwise border redesignation via diplomatic channel for neighbor approval. Only incremental moves.
- **Military**: Must capture a customs point, repair it, and build a strongpoint on neighbor territory. Grants 50% control of neighbor territory around that customs point. Additional military infrastructure required for the remaining 50%.
- **Outcome**: Full control around the customs point + 500 m visibility from the new border.
- **Rationale**: Makes both paths concrete, measurable, and gradual.

### Conflict Escalation — capture clarification
- Blocking remains as previously defined.
- Capture does not involve active resistance from workers under armed pressure at this stage.
- Hostage/coercion mechanics deferred to later design.
- **Rationale**: Keeps early implementation realistic without premature complex social simulation.

### Customs & Patrols
- Effective patrols require a physical road connecting all customs points.
- Upgrades are primarily vehicle fleet changes + increased personnel.
- **Rationale**: Ties border control to infrastructure investment, consistent with the logistics focus of the game.

### Illegal Routes — balance
- Balance only through high construction cost/time and detection chance.
- Consequences upon discovery are player-defined (no automatic hard penalties).
- **Rationale**: Preserves player agency and avoids overly punitive automatic systems.

## 2026-12-19

### Documentation Structure
- **Decision**: Move from flat `docs/*.md` to thematic folders.
  - Each major system gets a folder with a main `README.md` (overview + links) and separate files for specific features/mechanics.
- **Decision**: Maintain this `CHANGELOG.md` as the single source of truth for decisions and changes.
- **Rationale**: Better scalability as the design grows; easier to navigate individual mechanics; aligns with studio documentation practices.
- **Status**: Migration started. `docs/borders/`, `docs/vision/`, `docs/multiplayer/`, and `docs/bots/` created with content. Old flat files remain temporarily for reference.

### Borders & Buffer Zone (current model)
- Buffer zone: configurable 800–1500 m.
- Both sides can build in the buffer.
- Neighbor can stop construction on their half via customs/border forces (starts basic, upgradable).
- Customs: 2–4 fixed points in the middle.
- Visibility: full in buffer; 200 m baseline beyond buffer into neighbor territory; further only via reconnaissance.
- Border can be pushed closer via diplomacy (border designation) or military/pressure.
- Escalation realism: first blocking (logistical, energy, administrative), then capture/control.
- Illegal routes (paths, tunnels) are allowed and intentionally impactful; discovery is part of the game.
- Border forces / customs functionality available automatically at start, significantly upgradable later.

### Multiplayer Structure
- Core match: 5 slots (3 humans + 2 bots).
- Global layer: 25–35 players across 5–7 parallel matches.
- Connection between matches: to be decided (independent + ranking, shared market, bloc linkage, or hybrid).

### Bots
- Receive randomized resources.
- Develop according to priority model (needs → export → security/military according to personality).
- Can act moderately aggressively.
- Aggression/competence can be varied at generation.

---

*Future entries should include date, decision/change, and short rationale.*

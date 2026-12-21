# Roadmap of Ideas & Mechanics — Questions by Levels

This file is the single source of open design questions.

Questions are organized by **levels**:
- **Level 1** — Surface / foundational (must be closed before going deeper)
- **Level 2** — Core systems
- **Level 3** — Detailed mechanics
- **Level 4** — Deep / edge / polish

Rules:
- Ask **one question at a time**.
- Finish all open Level 1 questions before starting Level 2, and so on.
- After each answer, update this file and the relevant documentation.

---

## Level 1 — Surface / Foundational

These define the overall shape of the game. Almost everything else depends on them.

### 1.1 Victory conditions
**Status:** Direction set (details open)

**Decision direction (2026-12-21, updated):**

Victory is mandatory and long-term. It requires a combination of:

1. **Full self-sufficiency** as the baseline. Everything needed must either be produced inside the republic or reliably supplied through stable trade relations (bloc allies are one option, but not the only one). Solo self-sufficiency must be a fully viable path.
2. **Full border control**. The republic fully controls its borders and the buffer zone so that an attack or capture of the buffer is effectively impossible. This implies prepared forces, reconnaissance, and infrastructure.

These conditions together mean the republic has become a stable, self-sufficient entity that cannot be easily undermined from outside.

**Visibility:**
- All players see a public information sheet with high-level status: checkmarks for which goods are “sufficient” and what is being exported. Exact quantities are not shown to outsiders.
- The player sees full detailed statistics for their own republic.
- Allies (if any) see more detailed information about each other than non-allies do.

Exact thresholds, duration required to hold the conditions, and precise definition of “full border control” remain open for later refinement.

### 1.2 Time system & session pacing
**Status:** Direction set (details open)

**Model (2026-12-21):**

Hybrid active / offline system:

- **While the player is actively online** and managing the game (construction, logistics, operations): progress is faster. Speed depends on the player’s efficiency and the quality of their infrastructure.
- **Before logging off**, the player can set instructions / tasks for their party / government. These continue to execute while the player is away.
- **While offline**, the same tasks progress, but significantly slower (example given: ~5× slower than when the player is actively present).

In a 2–3 hour active session the player should be able to accomplish something meaningful: a border military operation, construction of several buildings, setting up or adjusting logistics routes, diplomatic actions, etc.

**Open:** Exact speed ratio between active and offline modes, what kinds of tasks can be queued for offline execution, and how much player intervention is required for complex operations.

### 1.3 Blocs
**Status:** Direction set

**Decision (2026-12-21):**

Blocs are **optional**. Players are not required to join a bloc. They can trade with both sides (or any combination of neighbors) and maintain normal relations with everyone. Non-alignment is a fully supported path.

Victory conditions must allow a fully solo path to victory (self-sufficiency without relying on bloc allies).

Bots may still develop preferences over time, but this does not force human players into blocs.

### 1.4 Reconnaissance & military development
**Status:** Direction set

**Decision (2026-12-21):**

Military development (including reconnaissance) is neither trivial nor extremely hard (not on the level of nuclear power). It requires progressing through defined stages.

- Baseline visibility beyond the buffer (200 m, or 500 m with full border control) shows **schematic information only**: locations, building types, and what is produced. Full graphical rendering of neighbor buildings is not shown (to avoid performance issues).
- Advanced space reconnaissance (satellites) is only available when a bloc has the capability to launch rockets into space. Satellite development and deployment is a joint bloc project — it cannot be done solo. Successful satellites provide broader reconnaissance coverage.

### 1.5 Late-game pressure & escalation
**Status:** Direction set

**Decision (2026-12-21):**

Late game must remain interesting and not turn into pure optimization. Interest should grow over time.

From the **2nd or 3rd in-game year**, counteraction between players and blocs becomes a significant factor and continues to escalate. This includes events and stages of Cold War escalation.

Military presence on the map increases gradually over time, but the game does **not** become a pure military strategy. Economic and logistical management remain central; military pressure is an additional growing layer.

### 1.5 status note
Level 1 foundational questions are now all direction-set. Details will be refined in later levels.

---

## Level 2 — Core Systems

To be asked only after Level 1 is closed.

### 2.1 Technology & research
**Status:** Direction set

**Decision (2026-12-21):**

- Technologies unlock only after constructing specific technology-related buildings (not just universities).
- Universities are primarily for higher education and internal development technologies.
- Some technologies can only be developed jointly (with other players or bots). Certain advanced technologies cannot be obtained solo. This creates an interaction hook.
- All research costs money/resources. Progress speed depends on the number of educated people in the republic.
- For joint research: participants contribute money. More funding accelerates progress.
- Research is sequential. You cannot start advanced technologies (e.g. nuclear) without the required prerequisites (e.g. uranium mining capability).
- Even internal technologies can be accelerated and made slightly cheaper by cooperating with an ally who already has the relevant prerequisite technology. However, free unlimited technology sharing is not allowed — cooperation gives a moderate benefit, not an overpowered shortcut.

### 2.2 Military units and capabilities
**Status:** Direction set

**Decision (2026-12-21):**

Military system stays realistic for a small republic. No tanks or heavy vehicles — the production cycle is too large.

Core focus:
- Infantry and their equipment: helmets, body armor, assault rifles.
- These items can only be produced domestically or purchased from allies who produced them. Cannot be bought from bots or neutral sources.

Additional capabilities:
- Light support weapons: grenade launchers, mortars.
- Vehicle modifications: if the republic produces or imports cars, they can be equipped with grenade launchers to create mobile fire groups.
- Armored transport vehicles for moving infantry.
- Production of mines and hand grenades.

The military is a supporting layer for border control and local pressure, not a full army simulation.

### 2.3 Internal logistics depth
**Status:** Direction set

**Decision (2026-12-21):**

Production chains must be meaningful but not micro-heavy. Avoid deep conveyor, precise routing, water, and sewage micromanagement.

Core principle:
- You cannot build a single building that instantly produces complex finished goods (e.g. assault rifles).
- Chains exist: iron ore mining → smelting into steel (requires ore + coal) → intermediate products → finished goods.
- Complex items (such as assault rifles) require either multiple factories or a modular factory with several blocks (e.g. 3–4 modules producing different components: stocks, mechanisms, etc.).

The goal is enough depth to make planning and investment feel rewarding, without the tedium of low-level logistics simulation.

### 2.4 Citizen needs and migration
**Status:** Direction set

**Decision (2026-12-21):**

Citizen needs are basic and logical, not overdone with macro systems like pollution.

Examples of important needs:
- Access to medicine.
- Safety / crime level.
- Supply satisfaction: enough shops with sufficient food and clothing.
- Optional light mechanics such as alcohol.

Needs should be important enough that the player must pay attention to them, but not excessive.

**Migration:**
- Mandatory mechanic.
- Realistic: if citizens are highly dissatisfied, they can cross the border.
- Cannot be fully prevented — illegal crossing is possible.
- Legal crossing through main customs can be restricted via laws.

**Note:** A dedicated laws system is required and should be discussed as a separate topic.

### 2.5 Map generation constraints
**Status:** Direction set

**Decision (2026-12-21):**

- All republics have the **same territory size**: approximately 50% smaller than a standard *Workers & Resources: Soviet Republic* map. Variable sizes cancelled — WRSR maps are too large.
- Map generation must guarantee every republic has **between 3 and 5 borders** with neighboring republics.
- Up to 15 participants (humans + bots) on one shared map.
- Territories are roughly equal in area. Layout can be generated via Voronoi / irregular polygon division or a constrained grid so that no republic is isolated or has extreme neighbor counts.
- Starting positions should be comparable (no systematic center advantage).

---

## Level 3 — Detailed Mechanics

### 3.1 Sabotage and counter-intelligence
**Status:** Direction set

**Decision (2026-12-21):**

Sabotage and counter-intelligence form a separate, dedicated part of the aggressive side of the game. They are controlled through their own interface section (separate menu / control blocks), not mixed into the main economy UI.

Core principles:
- Maximum realism within game constraints. No cartoonish or instant effects.
- Operations require preparation: agents, resources, time, and carry risk of failure, detection, or capture.
- Types of operations (examples): infrastructure sabotage (power, logistics, factories), intelligence gathering, limited targeted actions against key personnel, subversion.
- Countered by dedicated security structures (militia, counterintelligence, state security) that the player invests in through buildings, personnel, and funding. Detection chance scales with security investment versus operation quality.
- Separate statistics for the military/intelligence side: active operations, success/failure rates, detected threats, resource costs, impacts on production and loyalty. High-level indicators appear in general statistics; detailed view is in the dedicated military dashboard.
- Fits the existing escalation model (grows in relevance from year 2–3) and remains a supporting layer rather than turning the game into pure military strategy.

Exact operation list, costs, success formulas, and UI layout will be refined later.

### 3.2 Illegal routes and smuggling consequences
**Status:** Direction set

**Decision (2026-12-21):**

Illegal routes are player-initiated constructions, not something citizens build themselves for migration (citizen illegal crossing is a separate probability-based process).

Core rules:
- Player can build illegal routes, primarily tunnels. Other options: bribing customs officials or creating camouflaged openings in the border fence.
- These routes allow limited illegal import of needed goods. Volume is significantly smaller than official trade.
- Cost is high: 2–3× market price, plus a chance the channel is discovered and burned.
- Not a mega-mechanic — an existing supporting option that has real impact when used, but is moderately complex (preparation, risk, limited throughput).

**Additional grounded suggestions (fitting existing systems):**
- Discovery risk increases if the neighbor invests in border security / patrols / counterintelligence.
- A burned route can temporarily damage relations and raise detection chances on other routes for a period.
- Can also be used for limited export of restricted goods or movement of agents (ties into sabotage/counter-intelligence without expanding the system).

Exact construction costs, throughput numbers, and discovery formulas will be refined later.

### 3.3 Hostage / coercion mechanics
**Status:** Direction set

**Decision (2026-12-21):**

Small, supporting hostage mechanic tied to capturing buildings in the buffer zone.

Core rules:
- When armed forces capture a building in the buffer, the workers present are automatically taken as hostages. Workers do not meaningfully resist armed personnel (regardless of whether the infantry has full equipment, only rifles, or even just pistols).
- After capture, a negotiation phase begins with the opposing player.
- Possible terms for releasing hostages (examples): border adjustment / redesignation, returning the building, payment in resources or money, obligations (e.g. not exporting a certain resource for a period).
- To make buffer captures worthwhile, the buffer zone always contains at least one important shared resource. The resource deposit can run across the border line (available to both sides). It is significantly cheaper and more efficient to extract and process locally than to buy on the market.

This remains a small mechanic, not a major system. Exact negotiation options and resource types will be refined later.

### 3.4 Propaganda and tourism
**Status:** Direction set

**Decision (2026-12-21):**

**Propaganda** is an important mechanic for managing the moods and sentiments of the population.

- **Internal propaganda**: Strong influence. Can turn the population against a neighbor so that military operations are justified and supported by the people. Can also promote or discourage specific activities (e.g. sports — either encouraging sports development or reducing interest to lower spending on sports facilities).
- **External propaganda**: Exists but has weaker influence. Requires an existing connection with the neighbor. Only works if the neighbor does not have a law banning foreign broadcasting. Can modestly affect the mood of the neighbor’s population.

**Tourism** is a full mechanic of the game.
- Players can develop tourism and increase tourist attractiveness.
- Attractiveness applies to neighbors and more broadly across the map.
- Tourism creates economic and social effects (visitor flows, revenue, influence on relations and loyalty under certain conditions).

Exact costs, strength of effects, and specific propaganda options will be refined later.

### 3.5 Bot decision-making details after year 2
**Status:** Direction set

**Decision (2026-12-21):**

Bots form opinions toward neighbors after the first 2 years based on interactions and broader events.

Core rules:
- For the first 2 years, bots simply develop themselves and treat all neighbors neutrally.
- After year 2, opinion toward a specific neighbor is formed based on the interactions that occurred during those 2 years (if any).
- If there was little or no interaction, opinion forms with a random probability component.
- Strong local factors that influence opinion: events in the buffer zone and the nature of trade relations.
- Global factors also matter. Example: if the bot is in one bloc and the player is in the opposing bloc, and the player’s bloc mates begin military actions against the bot’s bloc mates elsewhere on the map, the bot’s attitude toward the player should shift accordingly (creating pressure to act against the player even if direct relations were previously neutral).

Opinion formation is grounded in realistic interaction history and wider geopolitical pressure. Exact weights and formulas will be refined later.

### 3.6 Inactive player replacement rules
**Status:** Direction set

**Decision (2026-12-21):**

When a player is inactive, their republic continues to develop on its own in a limited economic mode.

Core rules:
- While the player is absent, the republic develops autonomously with a focus on self-sufficiency (economic development only, minimal trade).
- It behaves like a low-capability bot centered on internal supply rather than expansion or aggression.
- If the player does not log in for **5 real days**, the republic fully converts into a regular bot and is controlled by the standard bot AI from that point.

This keeps the map populated and functional without punishing temporary absences too harshly, while ensuring long-term inactive slots become proper bots. Exact self-sufficiency priorities and conversion details will be refined later.

### 3.7 Helicopter / airlift supplies
**Status:** Direction set

**Decision (2026-12-21):**

Helicopter (or airplane) supplies are a costly emergency bypass option.

Core rules:
- Cost is high — approximately **3×** the world market price. The expense must be strongly felt.
- Volume is small compared to regular ground trade.
- The aircraft must actually exist: either the player owns the helicopters/planes, or the trading partner does. There is no abstract button that magically summons a helicopter from nowhere.
- Alternative bypass options can exist, such as using a neighbor’s railway if it is already connected and available.

This remains a supporting emergency tool rather than a regular logistics method. Exact volume limits, frequency restrictions, and aircraft production requirements will be refined later.

### 3.8 Laws system
**Status:** Direction set (detailed design deferred to end)

**General direction (2026-12-21):**

Laws are a full-fledged, mandatory mechanic that must significantly influence the game. Detailed design is deferred until most other systems are defined so laws can be properly tied to existing mechanics.

Core structure:
- Laws for **internal policy** and **external policy**.
- Internal laws are subdivided by domain (e.g. healthcare, military — mobilization, martial law, etc.). Many laws are expected.
- The player must pass a law periodically (some law must be adopted or rejected within a set period).
- Society reacts to each law based on current overall satisfaction/happiness.
- Laws affect multiple systems (loyalty, economy, military readiness, migration, relations with neighbors, etc.).

Detailed list of laws, exact effects, costs, and interaction with other systems will be designed later.

---

## Level 4 — Deep / Edge / Polish

### 4.1 UI / onboarding principles to fix WRSR complaints
**Status:** Direction set

**Decision (2026-12-21):**

Onboarding must avoid the main pain points of *Workers & Resources: Soviet Republic*.

Problems to fix:
- WRSR has an extremely long and micro-heavy path (conveyors, power lines, water, sewage, precise placement) before reaching meaningful production.
- The tutorial is minimal and does not explain critical dependencies (food for citizens, warehouse placement, conveyors, transformers, etc.). Players frequently have to demolish and restart.

Our approach:
- Staged, guided onboarding that starts with a small self-regulating settlement/village.
- Construction workers are drawn from this initial settlement.
- Progress happens in clear stages. The game guides the player and can suggest taking a break while things complete, then continuing.
- Avoid deep micro-management of conveyors, water, and sewage as core early-game requirements.

**Additional idea under consideration:**
- A daily playtime soft limit (e.g. around 5 hours per real day) to keep opportunities more balanced across players.

Exact tutorial stages and the status of the daily limit will be refined later.

### 4.2 Performance constraints (especially citizen simulation)
**Status:** Direction set

**Decision (2026-12-21):**

Citizen simulation should not be ultra-deep individual life simulation.

Core principle:
- Avoid resource-heavy per-citizen detail such as full life stories (birth → school → specific illnesses → university → relationships → moving → work → shopping trips → individual death events, etc.).
- The goal is low computational cost on the player’s machine.
- However, enough simulation is needed to correctly calculate statistics and the effects of mood/loyalty, needs satisfaction, migration pressure, etc.
- The simulation should be designed to be lightweight while still supporting the necessary aggregate statistics and mood systems.

Exact implementation approach (aggregated groups, statistical models, limited individual agents, etc.) will be refined later.

### 4.3 Modding / custom scenarios
**Status:** Deferred to later

**Decision (2026-12-21):**

Modding support and custom scenarios are deferred to a later stage of development. Not a priority for the initial design phase.

### 4.4 Spectator / replay support
**Status:** Deferred to later

**Decision (2026-12-21):**

Spectator mode and replay support are deferred to a later stage of development. Not a priority for the initial design phase.

### 4.5 Events, goals, and development paths
**Status:** Direction set

**Decision (2026-12-21):**

In-game events and goals form a core line of the game. The player should never log in without a clear, achievable purpose.

Core principles:
- There must always be a goal so the player does not feel lost or bored.
- Goals are always achievable.
- Mini-goals exist across different domains: internal republic problems or opportunities, external relations, trade, military, production, etc.
- The player initiates or chooses a direction (military, diplomatic, trade, economic, internal, production, etc.). The game proposes options to pursue.
- The chosen development path is reviewed and adjusted yearly. New proposals appear for which direction to develop further.
- There should be some overarching goal — either inter-bloc or individual for each player. This needs careful design.

This system ensures continuous direction and engagement. Exact structure of yearly reviews, goal types, and the overarching goal will be refined later.

---

## Already Decided (for reference)

- No global meta-layer. Single match only.
- Up to 15 participants, 3–5 borders each.
- Territory size: fixed, 50% smaller than standard WRSR map for all republics.
- Match starts at ≥3 humans. Late join window: 5 real days.
- Early trade terms fixed for 1–3 years. Expensive helicopter emergency supply.
- Fixed workplaces desired if performance allows.
- Loyalty mainly from living standards; neighbor influence only via tourism or propaganda.
- Bots start moderately developed, form basic trade immediately, gain bloc preferences and aggression after 2 years.
- Buffer 800–1500 m, customs 2–4, border movement via diplomacy (every 3 months, stepwise) or military capture of customs + strongpoint.
- Escalation: blocking first, then capture. Illegal routes balanced by cost and detection only.
- Victory direction: full self-sufficiency (internal or via stable trade) + full border control. Solo path is viable.
- Blocs are optional. Non-alignment is fully supported.
- Reconnaissance: schematic only at baseline; space recon requires joint bloc project.
- Late game: escalating Cold War pressure and increasing military presence starting from year 2–3. Game does not become pure military strategy.
- Technology: requires specific buildings, costs money, sequential prerequisites, some tech only joint, moderate benefit from ally cooperation without free full sharing.
- Military: infantry equipment focus (helmets, armor, rifles), light support (mortars, grenade launchers), vehicle modifications, mines/grenades. No tanks. Local or ally production only.
- Logistics: meaningful production chains and modular factories, but no heavy micro-management of conveyors, water, or sewage.
- Citizen needs: basic and logical (medicine, safety, supply of food/clothes, etc.). Migration is mandatory and cannot be fully stopped (illegal crossing possible; legal crossing restricted by laws).
- Laws: mandatory full mechanic (internal + external policy). Society reacts based on satisfaction. Detailed design deferred to the end.
- Sabotage & counter-intelligence: separate realistic system with dedicated UI and statistics. Operations require preparation and carry risk. Countered by security investment. Supporting layer, not pure military game.
- Illegal routes: player-built (mainly tunnels, also bribes or camouflaged openings). Limited volume smuggling at 2–3× market price + discovery risk. Supporting option, not a mega-mechanic.
- Hostages: small mechanic on buffer building capture. Workers taken hostage, negotiation follows (border adjustment, return building, resources/money, obligations). Buffer always has important shared resource worth capturing.
- Propaganda: important internal tool for managing population mood (can justify military actions, influence activities like sports). External propaganda is weaker and blocked by laws against foreign broadcasting. Tourism is a full mechanic with attractiveness for neighbors and the map.
- Bots after year 2: form opinions based on 2 years of interactions (or randomly if none). Strongly influenced by buffer events and trade. Global bloc conflicts also shift attitudes even without direct interaction.
- Inactive players: republic continues in limited economic self-sufficiency mode. After 5 real days of absence it fully converts to a regular bot.
- Helicopter/airlift: ~3× market price, small volume, requires actual aircraft ownership by one of the parties. Supporting emergency option.
- Onboarding: staged, guided start from a small self-regulating settlement. Avoid WRSR-style micro-hell and minimal tutorial. Daily playtime soft limit under consideration.
- Citizen simulation: not ultra-deep individual life stories. Lightweight enough for performance, but sufficient for statistics and mood/loyalty effects.
- Modding / custom scenarios: deferred to later.
- Spectator / replay support: deferred to later.
- Events & goals: core system. Always have achievable goals across domains. Player chooses a development path that is reviewed yearly. Overarching goal (individual or inter-bloc) to be designed.

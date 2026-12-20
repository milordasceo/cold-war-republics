# Roadmap of Ideas & Mechanics — Open Questions

This file lists open design questions. Each entry includes a concrete proposal based on existing documentation.

Questions are asked one at a time. After each answer the file and related docs are updated.

## Status

- [x] Economy & Logistics under border pressure
- [x] Citizens, jobs, and loyalty
- [x] Bot personalities and decision-making
- [ ] Global meta-layer coupling (revised direction)
- [ ] Victory conditions
- [ ] Reconnaissance tools and costs
- [ ] Late-game progression
- [x] World map and multiplayer foundations (initial direction)

---

## 1. Economy & Logistics under border pressure

**Decision (corrected 2026-12-19):**

For the first **1–3 in-game years** trade with neighbors through customs exists and functions normally, but **relations and exchange terms cannot be changed**. Whatever trade conditions exist at the start remain fixed. If the player did not prepare favorable flows or internal buffers early — they are late.

Additionally, a **very expensive helicopter airlift** option exists for emergency resource deliveries (bypassing customs and ground routes). High cost makes it a last-resort tool rather than a regular supply method.

No special “rapid rerouting tools” beyond classic manual reorganization.

**Status:** Decided

---

## 2. Citizens, jobs, and loyalty

**Decision (2026-12-19):**

Fixed (assigned) workplaces are desirable, provided they do not significantly hurt performance. The system should be implemented carefully with this constraint in mind.

Loyalty is primarily driven by living standards (and ideology). Neighbor influence on loyalty is **not automatic**. It is felt only when:
- a tourist agreement exists with that neighbor, or
- the neighbor is conducting active propaganda toward your citizens.

Hostage/coercion mechanics remain deferred.

**Status:** Decided

---

## 3. Bot personalities and decision-making

**Decision (2026-12-20):**

Bots start **moderately developed**, at minimum with extraction of at least one raw resource. They form the basic international trade from the start of the match.

After **2 in-game years** they develop bloc preferences (West/East) and a defined aggression level toward neighbors.

Before year 2 they are primarily economic actors.

**Status:** Decided

---

## 4. Global meta-layer coupling

**Revised direction (2026-12-20):**

Each match is a separate region connected to the wider world primarily through economy and tension between republics. The previous fixed 25–35 player / 5–7 match structure is open for revision. Blocs require conscious, non-trivial joining with minimal requirements; inactive players are replaced. Shared chat/portal for blocs is desirable.

**Status:** Direction set, details open

---

## 5. Victory conditions

**Proposal:**

No hard victory inside a match. Success is measured by survival + economic strength + optional secret objectives (e.g. “control two customs points”, “achieve self-sufficiency by year X”). Meta-ranking aggregates these across the season.

Question: Prefer pure sandbox with soft goals, or include at least one clear match-ending condition?

**Status:** Open

---

## 6. Reconnaissance tools and costs

**Proposal:**

Baseline 200 m beyond buffer. Observation posts and agents extend this gradually. Aerial recon and later satellites give broader but lower-detail coverage. Military border control already grants 500 m. Costs scale with range and detail.

Question: Should the first reconnaissance tools be available early (cheap posts) or gated behind mid-game technology?

**Status:** Open

---

## 7. Late-game progression

**Proposal:**

After ~1980 introduce Cold War events, new vehicle generations, and escalating bloc pressure that force the player to adapt logistics and border strategy rather than simply optimize an already-built republic.

Question: What is the primary driver of late-game challenge — external events, internal decay, or neighbor aggression?

**Status:** Open

---

## 8. World map and multiplayer foundations

**Direction (2026-12-20):**

- Player positioning must be fair: no systematic center advantage.
- Each match = separate region connected to the wider world via economy and inter-republic tension.
- Bloc joining is conscious and non-trivial, with activity requirements and replacement of inactive players.
- Shared bloc chat/portal is desirable.

**Status:** Direction set, details open

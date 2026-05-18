# ADR-007: Learning Track Content Strategy — Adaptive Branching Within Shared Structure

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team, Curriculum Design Lead

---

## Context

The platform serves two tracks:

- **Practitioner Track** — technical depth: code examples, JSON schemas, architecture patterns, implementation notes
- **Strategist Track** — conceptual depth: business analogies, visual diagrams, plain-language explanations, no code

Two structural approaches were considered:

**Option A: Separate content trees**
- Two distinct sets of module pages, one per track
- Maximum control over content per track
- Doubles the content authoring and maintenance burden

**Option B: Shared structure with adaptive branching**
- A single module page structure
- Track-specific content rendered conditionally based on the learner's selected track
- Content is tagged `[practitioner]` or `[strategist]` or `[shared]`
- One authoring workflow; conditional display in the UI

The core module concept (what DDD is, what high cohesion means, what memory types exist) is the same for both tracks. Only the **depth**, **vocabulary**, and **illustrative examples** differ.

---

## Decision

Use **adaptive branching within a shared content structure** (Option B).

**Implementation:**
- Module content is stored as structured Markdown with frontmatter tags indicating track applicability (`tracks: [practitioner]`, `tracks: [strategist]`, `tracks: [all]`).
- A content rendering component reads the user's active track from their profile (stored in session) and renders only tagged sections appropriate to that track.
- A track toggle is always visible in the module page header, allowing learners to peek at the other track's content without switching their profile track.
- Arena activities use the same branching: form field labels, help text, and validation messages are track-appropriate; the underlying data model is the same.

**Track differences per module (examples):**

| Module | Practitioner content | Strategist content |
|---|---|---|
| M1: Intro | LLM agent code anatomy, BDI architecture | "Specialist consultant" analogy, no code |
| M2: DDD | Bounded context mapping in code; aggregate roots | Sticky-note domain mapping analogy |
| M4: Autonomy | Decision tree with latency/cost trade-offs | "When to hire an expert vs. follow a checklist" analogy |
| M6: Tools | JSON Schema tool definitions | Plain-language tool specification table |
| M8: Capstone | Full architecture review with schema validation | Design narrative review |

---

## Consequences

**Positive:**
- Single source of truth for shared concepts; core curriculum is maintained once, not twice.
- Learners can switch tracks at any time without losing progress — the same activity data underlies both tracks.
- The track toggle ("peek" feature) encourages cross-track curiosity and bridges the technical / non-technical communication gap — which is itself a learning outcome.
- Content authoring is streamlined: authors write one module, tag sections, and preview both tracks.

**Negative / Trade-offs:**
- The conditional rendering system adds complexity to the content pipeline; authors must tag content correctly or risk wrong-track content appearing.
- Some modules may diverge significantly enough that a shared structure feels forced; the architecture allows extracting a module to a separate content tree later if needed.
- Track-specific Arena activity help text doubles the copy for every interactive field — must be tracked carefully to avoid drift between tracks.

**Rejected alternatives:**
- **Separate content trees** — maximum editorial control; but doubles authoring and maintenance burden with no user-facing benefit; rejected on operational grounds.
- **Single undifferentiated content** — simplest; but fails the non-technical user who is not served by code examples, and wastes the technical user's time on analogies they do not need.

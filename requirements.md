# AI Agent Learning Arena — Requirements Specification

## 1. Project Overview

The **AI Agent Learning Arena** is an interactive educational website for learning how to design Agentic AI systems. Learners are guided — through hands-on exercises, visual tools, and structured design activities — through the principles and practice of building robust, well-structured AI agent architectures.

The site is built around a core learning loop:

> **Pick a use case → Work through guided design modules → Build an agent architecture → Get feedback → Iterate**

It targets both **technical practitioners** (engineers, architects, researchers) and **non-technical stakeholders** (product managers, domain experts, educators) through two adaptive learning tracks with shared core content and track-specific depth.

The experience must feel like a design tool, not a textbook. Every concept is taught through doing.

---

## 2. Target Users

### 2.1 Technical Practitioners
- Software and ML engineers building AI-powered applications
- Solution architects evaluating agent design patterns
- AI researchers studying multi-agent system architecture

**Goals:** Translate domain knowledge into precise agent boundaries; choose memory and tool strategies; reason about autonomy trade-offs with technical rigour.

### 2.2 Non-Technical Stakeholders
- Product managers and business analysts
- Domain experts (legal, medical, finance) evaluating AI adoption
- Researchers and educators building AI literacy programmes

**Goals:** Understand what agents can and cannot do; identify where automation adds value; communicate design intent across technical and non-technical teams.

---

## 3. Core Learning Objectives

By completing the Arena a learner will be able to:

1. Apply **Domain-Driven Design (DDD)** principles to decompose a domain into coherent agent responsibilities.
2. Design agents with **high cohesion** (one focused concern per agent) and **low coupling** (agents talk only through explicit, minimal interfaces).
3. Determine which sub-tasks need **AI autonomy** versus **deterministic tools**.
4. Choose appropriate **memory architectures** for each agent's needs.
5. Write well-scoped **tool specifications** that give agents reliable, composable capabilities.
6. Evaluate an agent design for correctness, safety, and explainability.

---

## 4. Website Structure and Pages

### 4.1 Site Map

```
/                          Landing page
/tracks                    Track selection (Practitioner / Strategist)
/learn                     Learning dashboard (progress overview)
/learn/module/:id          Module page (concept + activity)
/arena                     Design arena home — use case selection
/arena/:useCaseId          Active design session
/arena/:useCaseId/ddd      Module 2 activity — DDD domain map
/arena/:useCaseId/agents   Module 3 activity — Agent design canvas
/arena/:useCaseId/autonomy Module 4 activity — Autonomy mapping
/arena/:useCaseId/memory   Module 5 activity — Memory architecture
/arena/:useCaseId/tools    Module 6 activity — Tool specification
/arena/:useCaseId/orch     Module 7 activity — Orchestration diagram
/arena/:useCaseId/review   Module 8 — Capstone review and feedback
/patterns                  Pattern library
/gallery                   Community design gallery
/profile                   User profile and progress
/about                     About the project
```

### 4.2 Landing Page (`/`)

**Purpose:** Communicate what the Arena is and convert visitors to learners.

**Sections:**
- **Hero** — headline, one-line description, two CTAs: "Start Learning" and "Explore a Use Case"
- **What You'll Learn** — six icon-cards covering the core learning objectives
- **How It Works** — three-step visual flow: Pick a use case → Design in the Arena → Get feedback
- **Who It's For** — two-column split: Practitioner track vs Strategist track with track-appropriate language
- **Featured Use Cases** — three clickable use case cards (Healthcare Triage, Financial Advisory, Supply Chain)
- **Social proof** — quotes from learners (placeholder in v1), course completion count

**Interactive elements:**
- Animated Perceive → Reason → Act loop in the hero (SVG animation)
- Hover states on use case cards preview the domain

---

### 4.3 Track Selection (`/tracks`)

Learners choose between:

| | Practitioner Track | Strategist Track |
|---|---|---|
| **Audience** | Engineers, architects, researchers | PMs, domain experts, educators |
| **Depth** | Technical — schemas, code, architecture patterns | Conceptual — analogies, business framing, visual diagrams |
| **Design activities** | Full tool specification, schema design | Higher-level decisions, no code required |
| **Badge** | "Agent Architect" | "AI System Strategist" |

Track selection is saved to the user's profile and adjusts all subsequent module content. Users can switch track at any time from their profile.

---

### 4.4 Learning Dashboard (`/learn`)

**Purpose:** Central hub for tracking progress across all modules.

**Layout:**
- Progress bar across all 8 modules
- Module cards in a grid — each shows: title, status (locked / in progress / complete), estimated time, track badge
- Current streak and total time spent
- Quick-resume button — returns to last incomplete activity
- "Jump to Arena" shortcut — skips directly to the design session

**Module card states:**
- `locked` — greyed out, shown with prerequisites
- `available` — clickable, shows estimated duration
- `in-progress` — highlighted, shows completion percentage
- `complete` — green check, shows score and replay option

---

### 4.5 Module Pages (`/learn/module/:id`)

Each module page has a consistent three-panel layout:

```
┌────────────────────────────────────────────────────────────┐
│  Module nav sidebar   │  Content area           │ Activity │
│  (8 modules, with     │  (concept explanation,  │ panel    │
│   completion dots)    │   examples, diagrams)   │          │
└────────────────────────────────────────────────────────────┘
```

**Content area components (vary per module):**
- Rich text with syntax-highlighted code blocks (Practitioner) or plain prose (Strategist)
- Inline interactive concept diagrams (see Section 6)
- Expandable "deep dive" accordions for optional technical detail
- Callout boxes: "Key Principle", "Anti-pattern Alert", "Real-world Example"
- Embedded short video (2–4 min) per concept

**Activity panel:**
- Guided prompt for the module's hands-on activity
- Connected to the user's active Arena design session
- "Mark complete" only unlocks after activity is submitted

**Navigation:**
- Previous / Next module buttons
- Breadcrumb: Home → Learn → Module N
- Keyboard navigation between sections (arrow keys)

---

### 4.6 Arena — Use Case Selection (`/arena`)

**Purpose:** Entry point to the hands-on design experience.

**Layout:**
- Search bar and filter chips (by industry, complexity: Beginner / Intermediate / Advanced)
- Use case cards in a responsive grid
- Each card shows: domain icon, title, one-line description, complexity badge, estimated design time

**Use Case Library (v1 — minimum 9 cases, 3 per complexity):**

| Complexity | Use Cases |
|---|---|
| Beginner | Customer support triage bot; Recipe recommendation; Meeting summariser |
| Intermediate | Healthcare appointment scheduling; E-commerce returns handling; Code review assistant |
| Advanced | Financial fraud detection; Clinical trial matching; Supply chain disruption response |

**Interaction:**
- Click a card → modal preview with domain description, what agents are involved, and learning focus
- "Start Design" button in modal → creates a new session and opens `/arena/:useCaseId`
- "Resume" if session already exists

---

### 4.7 Arena — Active Design Session (`/arena/:useCaseId`)

This is the core interactive experience. It is a multi-step guided workspace.

**Global layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  Top bar: Use case name │ Step progress (1-8) │ Save │ Help │
├──────────────┬──────────────────────────────────────────────┤
│  Step nav    │                                              │
│  (sidebar)   │         Active step workspace                │
│              │                                              │
│  1. Domain   │                                              │
│  2. Agents ← │                                              │
│  3. Autonomy │                                              │
│  4. Memory   │                                              │
│  5. Tools    │                                              │
│  6. Orch.    │                                              │
│  7. Review   │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

- Auto-saves design state every 30 seconds and on every user action
- Sessions are resumable across devices
- A collapsible **AI Coach panel** provides hints and Socratic prompts without giving answers (see Section 7.2)

---

## 5. Core Curriculum Modules and Activities

### Module 1: Introduction to Agentic AI Systems

**Concept content:**
- The Perceive → Reason → Act loop
- Single agents vs. multi-agent systems
- The autonomy spectrum (deterministic pipeline → fully autonomous agent)
- When to use agents vs. traditional software

**Track differences:**
- Practitioner: architecture patterns (reactive, deliberative, BDI, LLM-based); code anatomy of a basic LLM agent
- Strategist: real-world analogies (agent as specialist consultant with a role, memory, and tools)

**Interactive element: Animated agent loop**
- SVG diagram of Perceive → Reason → Act
- User clicks each node to reveal explanation and example
- Toggle between "Simple Agent" and "Multi-Agent System" views

**Activity: Use case framing**
- Learner reads their selected use case and answers three guided questions:
  1. What is the user's goal?
  2. What information must the system perceive?
  3. What actions must it be able to take?
- Answers are saved and referenced in later modules

---

### Module 2: Domain-Driven Design for Agents

**Concept content:**

| DDD Concept | Agent Design Equivalent |
|---|---|
| Bounded Context | Agent boundary and scope |
| Ubiquitous Language | Shared vocabulary between agent, tools, and humans |
| Aggregate | Cluster of related agent state and responsibilities |
| Domain Event | Trigger or signal that causes an agent to act |
| Context Map | Agent interaction and orchestration diagram |

**Interactive element: DDD concept map**
- Clickable diagram linking DDD terms to agent design equivalents
- Each link opens an example panel with a before/after comparison

**Activity: Domain Map builder**
- Learner identifies and types in:
  - Key **entities** in their domain (e.g., Patient, Appointment, Doctor)
  - Key **actions** (e.g., schedule, cancel, notify)
  - Key **domain events** (e.g., AppointmentBooked, ReminderSent)
- Canvas auto-organises these into a visual domain map
- Learner draws bounded context lines around related groups
- Output feeds directly into Module 3 (agent design)

---

### Module 3: Cohesion and Coupling in Agent Design

**Concept content:**

**High Cohesion**
Each agent owns one well-defined responsibility. Warning signs:
- Agent handles multiple unrelated domains
- Prompt contains branching logic for unrelated tasks
- Agent has no clear single-sentence description

> **Design heuristic:** If you cannot describe what an agent does in one sentence, it does too much.

**Low Coupling**
Agents communicate only through explicit interfaces. Warning signs:
- Agent A reads Agent B's internal memory directly
- Changing one agent's prompt breaks another's behaviour
- Agents share mutable state without a contract

**Anti-pattern Library**
Named anti-patterns with interactive before/after examples:
- The "God Agent" (zero cohesion)
- The "Spaghetti Agent" (hidden coupling through shared state)
- The "Chatty Interface" (over-communicating agents)

**Interactive element: Cohesion-Coupling Inspector**
- User is shown a poorly-designed agent system
- They drag agents and connections to identify violations
- Inspector panel scores cohesion and coupling in real time

**Activity: Agent definition cards**
- One card per agent. For each, learner fills in:
  - Agent name (must pass the one-sentence test)
  - Responsibility (one sentence)
  - What it receives (inputs)
  - What it produces (outputs)
  - What it must NOT do (anti-scope)
- Learner draws communication lines between agents
- System flags likely coupling violations (e.g., two agents sharing a state box)

---

### Module 4: Autonomy Spectrum

**Concept content:**

```
High Determinism ◄──────────────────────────────► High Autonomy
       │                                                  │
  Rule-based            LLM-assisted           Fully agentic
  tools/scripts         tools with AI          open-ended
  (always correct,      for edge cases         reasoning
   zero ambiguity)      (bounded autonomy)     (novel situations)
```

**Use deterministic tools when:**
- Logic can be expressed as an algorithm or lookup
- Correctness must be 100% verifiable
- Speed and cost are critical
- The operation is high-stakes and auditable

**Use AI reasoning when:**
- Input is unstructured or ambiguous
- The task requires judgment, synthesis, or contextual awareness
- The solution space is too large to enumerate
- User intent must be interpreted

**Interactive element: Autonomy Spectrum Slider**
- A horizontal slider from Deterministic → Autonomous
- Dragging reveals real examples at each point on the scale
- Learner can place their own sub-tasks on the slider

**Activity: Autonomy classification table**
- Listed sub-tasks from the use case (drawn from Module 1 activity answers)
- For each sub-task, learner drags it to a position on the spectrum and justifies in a text field
- System checks for common errors (e.g., placing "database lookup" at high autonomy)

---

### Module 5: Memory Architecture

**Concept content:**

| Memory Type | Description | Storage Mechanism | Use When |
|---|---|---|---|
| **In-context (Working)** | Active prompt window contents | LLM context tokens | Short tasks, single interactions |
| **Episodic** | Past interactions and events | Vector store with timestamps | Agents that recall what happened |
| **Semantic** | General domain knowledge | Vector store / knowledge graph | Agents answering from a knowledge base |
| **Procedural** | How to perform tasks | Prompt templates, tool registries | Agents with reusable action patterns |
| **Long-term Declarative** | Persistent facts about users or entities | Relational / document database | Agents managing ongoing relationships |

**Memory design questions:**
- What does this agent need to remember between calls?
- What does this agent need to remember between sessions?
- What is the source of truth for shared state across agents?
- Who is responsible for memory hygiene (deletion, expiry, updates)?

**Interactive element: Memory Type Explorer**
- Clickable cards for each memory type
- Each card shows: description, real-world analogy, example data stored, suitable storage technology
- Toggle: "Show me a system that got memory wrong" → anti-pattern case study

**Activity: Memory architecture diagram**
- Learner's agent cards from Module 3 appear on canvas
- For each agent, learner assigns one or more memory types from a palette
- Learner draws a shared memory bus between agents that share state
- System validates: warns if two agents write to the same memory without a contract; warns if an agent has no memory type assigned

---

### Module 6: Tool Design

**Concept content:**

**Principles of good tool design:**
- Single responsibility — one tool does one thing
- Idempotent where possible — calling it twice has the same effect as once
- Clear input/output schema — agent and humans know exactly what it expects and returns
- Fail gracefully — structured errors, not raw stack traces
- Auditable — all calls and results are logged

**Tool granularity:**
- Too coarse: `process_entire_order()` — agent loses control of steps
- Too fine: `get_first_name()`, `get_last_name()` separately — unnecessary overhead
- Right-sized: `get_customer_profile(customer_id)` — meaningful, atomic capability

**Tool categories:**
- Data retrieval — read from databases, APIs, files
- Action — write, send, update, delete
- Computation — process, transform, calculate
- Orchestration — invoke sub-agents or workflows
- Human-in-the-loop — pause for human approval or input

**Interactive element: Tool Granularity Tuner**
- Slider from "Too Coarse" to "Too Fine"
- Shows how a tool definition changes at each point
- Learner experiments with splitting or merging a sample tool definition

**Activity: Tool specification cards**
- For each agent, learner creates tool cards using a structured form:
  - Tool name (verb_noun format enforced)
  - Description (one sentence)
  - Input parameters (name, type, required/optional)
  - Output schema (fields and types)
  - Error cases (what can fail and what the tool returns)
  - Category (from list above)
- Practitioner track: schema is shown as JSON Schema
- Strategist track: schema is shown as a plain-language table

---

### Module 7: Multi-Agent Orchestration

**Concept content:**

**Orchestration patterns:**
- **Sequential pipeline** — Agent A → Agent B → Agent C
- **Parallel fan-out** — Orchestrator dispatches to N agents concurrently, collects results
- **Hierarchical** — Orchestrator delegates to sub-orchestrators
- **Peer-to-peer (graph)** — Agents communicate via shared channels

**Orchestrator responsibilities:**
- Route tasks to the correct agent
- Manage state between handoffs
- Handle failures and retries
- Enforce guardrails and policies

**Agent interface contract (each agent must declare):**
- Input schema — what data it receives
- Output schema — what it returns
- Side effects — what external state it modifies
- Preconditions — what must be true before invocation

**Interactive element: Orchestration Pattern Selector**
- Four pattern cards with animated flow diagrams
- Learner clicks a pattern to see it animate with their use case's agents
- Side-by-side comparison mode

**Activity: Orchestration canvas**
- All agents from Module 3 appear as draggable nodes
- Learner draws directed edges between agents (connections carry a label: the message/event that flows)
- Learner selects an orchestration pattern from the palette and applies it
- Canvas validates: flags cycles where none are expected; flags agents with no connections; checks all interface contracts are declared

---

### Module 8: Capstone — Full Design Review

**Purpose:** Consolidate all seven activities into a complete, reviewable agent system design.

**Layout:**
- Read-only summary of all seven design artefacts side by side
- Tabs: Domain Map | Agent Cards | Autonomy Table | Memory Diagram | Tool Specs | Orchestration Canvas

**Automated design evaluation (structured rubric):**

| Criterion | What is checked |
|---|---|
| DDD completeness | All domain entities and events are covered by at least one agent |
| Cohesion | Each agent has a single-sentence description; no agent has more than one bounded context |
| Coupling | No direct state sharing between agents without a declared contract |
| Autonomy balance | Mix of deterministic and autonomous sub-tasks; no 100% autonomous design without justification |
| Memory fit | Each agent has an appropriate memory type; no agent relies solely on in-context memory for long sessions |
| Tool quality | All tools follow verb_noun naming; all have input/output schemas; no tool is scoped to a whole domain |
| Orchestration | Pattern selected matches use case characteristics; all agents connected; interface contracts declared |

**Feedback report:**
- Overall design score (structured, not a single number — one score per criterion)
- Specific actionable feedback per criterion
- Link back to the module activity to revise

**Sharing:**
- Learner can export design as PDF or shareable link
- Opt-in: publish to Community Gallery

---

## 6. Interactive UI Components

These components are shared across the site and must be built as reusable elements.

### 6.1 Design Canvas
Used in: Agent design (M3), Memory architecture (M5), Orchestration (M7)

- Node-based visual editor (built on React Flow or equivalent)
- Draggable, resizable nodes with type-specific appearance (agent / memory / tool / event)
- Directed edge drawing with label input
- Mini-map for large diagrams
- Zoom and pan
- Undo / redo (Ctrl+Z / Ctrl+Y)
- Export as SVG or PNG

### 6.2 Autonomy Spectrum Slider
Used in: Module 4

- Interactive horizontal slider, range 0–100
- Zones: Deterministic (0–33), Hybrid (34–66), Autonomous (67–100)
- Zone background colour changes with slider position
- Each position shows an example card (content driven by use case context)

### 6.3 Card Palette
Used in: Agent cards (M3), Tool spec cards (M6)

- Structured form inside a card UI
- Field validation with inline error messages
- One-sentence constraint enforced on description fields (character + sentence-count validation)
- Card can be flipped to show a compact summary view
- Cards can be connected to canvas nodes

### 6.4 Memory Type Picker
Used in: Module 5

- Drag-and-drop palette of memory type chips
- Drop onto an agent node to assign
- Multiple types allowed per agent
- Tooltip on hover explains each type in context

### 6.5 Pattern Selector
Used in: Module 7

- Four illustrated cards with animated SVG flow diagrams
- Hover plays the animation; click selects and applies to canvas
- "Why this pattern?" expandable rationale per card

### 6.6 AI Coach Panel
Used in: All arena activities

- Collapsible right-hand panel
- Provides Socratic hints when learner is stuck ("What responsibility does this agent have that might belong elsewhere?")
- Does not give direct answers — asks guiding questions
- Adjusts depth based on track (Practitioner / Strategist)
- Learner can type a question; coach responds in track-appropriate language

### 6.7 Progress Tracker
Used in: Dashboard, module pages, arena session

- Eight-step stepper with completion states
- Each step links back to its activity
- Shows time spent per step
- Persists to user profile

### 6.8 Feedback Report Card
Used in: Module 8

- Radar chart across all seven evaluation criteria
- Expandable detail section per criterion
- "Revise" button links to the relevant arena activity
- PDF export

---

## 7. User Flows

### 7.1 First-time Learner Flow
```
Landing page
  → Track selection (/tracks)
  → Module 1 concept content
  → Module 1 activity (Use case framing)
  → Use case selection (/arena)
  → Arena session — step 1 (Domain map)
  → ... continue through all 8 steps
  → Capstone review and feedback
  → Share to gallery (optional)
  → Profile / certificate
```

### 7.2 Returning Learner Flow
```
Landing page or direct URL
  → Dashboard (/learn) — shows progress
  → Resume at last incomplete step
```

### 7.3 Practitioner Deep-Dive Flow
```
Pattern library (/patterns)
  → Select a pattern
  → See detailed explanation + code example
  → "Try this pattern" → opens Arena with a suggested use case
```

### 7.4 Educator / Researcher Flow
```
Landing page
  → About page — links to curriculum PDF and design methodology
  → Gallery (/gallery) — browse community designs for a specific use case
  → Export a design as PDF for classroom use
```

---

## 8. Platform Features

### 8.1 Authentication
- Email / password and OAuth (Google, GitHub) sign-in
- Guest mode: full access to Module 1 and one use case; remaining modules require sign-in
- Profile stores: selected track, module progress, all arena session designs

### 8.2 Progress Persistence
- All design session state saves automatically (debounced 30s + on each action)
- Progress and session state stored server-side, not browser-only
- Resumable across devices

### 8.3 Pattern Library (`/patterns`)
- Named agent design patterns, each with:
  - Problem statement
  - Solution structure (visual diagram)
  - When to use / when not to use
  - Practitioner track: implementation notes
  - Named anti-pattern counterpart

**v1 Pattern set (minimum):**
- Orchestrator-Worker
- Specialist Agent Network
- Human-in-the-Loop Gate
- Tool-First Agent
- Memory-Augmented Agent

### 8.4 Community Gallery (`/gallery`)
- Filter by use case, track, date
- Each published design shows: author (optional), use case, design score per criterion, canvas thumbnail
- Comment thread per design
- "Remix" — copy a published design into your own session as a starting point

### 8.5 Assessments and Certificates
- End-of-module knowledge checks (3–5 questions, multiple choice and short answer)
- Module completion requires: concept content read + activity submitted + knowledge check passed
- Track completion certificate (PDF, shareable URL) upon finishing all 8 modules

### 8.6 Notifications
- Email: weekly progress nudge if user has not visited in 7 days
- In-app: "Your design has been reviewed" when AI Coach feedback is ready

---

## 9. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Accessibility** | WCAG 2.1 AA; all canvas diagrams have text alternatives; keyboard navigation for all interactive components |
| **Performance** | Initial page load < 2 s (LCP); canvas interactions < 100 ms; no jank on slider and drag interactions |
| **Responsiveness** | Fully functional on desktop (1280px+) and tablet (768px+); readable on mobile (360px+); canvas activities require tablet or desktop |
| **Scalability** | Support ≥ 1,000 concurrent design sessions |
| **Security** | User designs private by default; opt-in public sharing; OAuth tokens never stored client-side |
| **Persistence** | Auto-save; no data loss on browser refresh or network interruption |
| **Extensibility** | New use cases, modules, and patterns added via content configuration — no code changes to core platform |
| **Internationalisation** | English-first; string externalisation from day one for future localisation |

---

## 10. Technology Considerations

These are not fixed decisions but are the recommended starting point for evaluation:

| Concern | Recommendation | Rationale |
|---|---|---|
| Frontend framework | React (Next.js) | SSR for SEO on landing/module pages; CSR for arena canvas |
| Visual design canvas | React Flow | Proven node-edge library; extensible with custom node types |
| Styling | Tailwind CSS | Rapid consistent UI; design-token friendly |
| Animations | Framer Motion | SVG and layout animations for concept diagrams |
| Auth | Auth.js (NextAuth) | Supports OAuth + credentials; minimal lock-in |
| Backend | Node.js + tRPC or REST | Type-safe API; matches frontend language |
| Database | PostgreSQL (user/progress) + Redis (session cache) | Relational for structured progress; cache for real-time auto-save |
| Deployment | Vercel (frontend) + Railway or Fly.io (backend) | Fast CDN edge for static assets; containerised backend |

---

## 11. Out of Scope (v1)

- Live agent execution / simulation in the browser
- Integration with external LLM APIs for real agent testing
- Real-time collaborative editing of the same design session
- Automated free-text grading for capstone designs
- Native mobile app

---

## 12. Open Design Questions

1. Should the AI Coach use an actual LLM (e.g., Claude API) for Socratic feedback, or use a rules-based hint engine in v1?
2. Should the automated design evaluation rubric be the sole feedback mechanism, or should human expert review be offered (e.g., for advanced use cases)?
3. Should learners be able to bring their own use case, or only work from the curated library?
4. How should the Practitioner and Strategist tracks diverge visually — the same page with conditional content, or separate content trees?
5. What accessibility standard applies to the canvas — WCAG 2.1 AA requires keyboard operability for all interactions?

---

## 13. Glossary

| Term | Definition |
|---|---|
| Agent | An AI-powered component that perceives input, reasons, and takes action within defined boundaries |
| Orchestrator | A coordinating agent or component that routes tasks to specialised sub-agents |
| Tool | A deterministic, callable function that gives an agent access to external capabilities or data |
| Bounded Context | A DDD concept defining the scope of an agent's domain knowledge and responsibility |
| High Cohesion | Each agent has a single, well-defined responsibility; its internals relate closely to one another |
| Low Coupling | Agents depend on each other only through explicit, minimal, well-defined interfaces |
| Autonomy | The degree to which an agent uses AI reasoning vs. deterministic logic to make decisions |
| Episodic Memory | An agent's record of past events and interactions |
| Semantic Memory | An agent's access to domain knowledge and facts |
| Procedural Memory | An agent's repertoire of skills, workflows, and tool usage patterns |
| Arena | The interactive design workspace within the platform where learners build agent architectures |
| AI Coach | The in-arena AI assistant that gives Socratic hints without revealing direct answers |
| Learning Track | A personalised content path — Practitioner (technical) or Strategist (conceptual) |

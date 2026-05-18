# ADR-009: Agent System Design Data Model — Domain-Aligned JSON Schema

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team, Curriculum Design Lead

---

## Context

The Arena produces a learner's **agent system design** — the primary artefact of the learning experience. This design is built incrementally across seven activities and must:

1. Be persisted and resumable at any step
2. Drive the automated evaluation rubric in Module 8
3. Be exportable as a human-readable PDF and a machine-readable JSON file
4. Be publishable to the Community Gallery with consistent structure for comparison across learners
5. Be the input to the AI Coach (which reads the current design state when generating hints)

The data model must:
- Capture the full output of all seven design activities
- Be stable enough to version (schema changes must not break existing saved designs)
- Be legible in its raw form (a JSON file should be understandable without a schema document)
- Map directly to the domain concepts taught in the curriculum (agents, tools, memory, orchestration)

---

## Decision

Store each Arena session's design as a single **versioned JSON document** with a schema that mirrors the curriculum's domain model exactly.

### Top-level schema

```json
{
  "schemaVersion": "1.0",
  "sessionId": "uuid",
  "useCaseId": "healthcare-appointment-scheduling",
  "track": "practitioner",
  "createdAt": "ISO-8601",
  "updatedAt": "ISO-8601",
  "domainMap": { ... },
  "agents": [ ... ],
  "autonomyClassifications": [ ... ],
  "memoryArchitecture": { ... },
  "tools": [ ... ],
  "orchestration": { ... }
}
```

### `domainMap` (Module 2 output)
```json
{
  "entities": ["Patient", "Doctor", "Appointment"],
  "actions": ["schedule", "cancel", "notify"],
  "domainEvents": ["AppointmentBooked", "ReminderSent"],
  "boundedContexts": [
    {
      "name": "Scheduling",
      "entities": ["Appointment", "Doctor"],
      "actions": ["schedule", "cancel"]
    }
  ]
}
```

### `agents` (Module 3 output)
```json
[
  {
    "id": "uuid",
    "name": "SchedulingAgent",
    "responsibility": "Manages appointment booking and cancellation for patients",
    "boundedContextRef": "Scheduling",
    "inputs": ["PatientRequest", "DoctorAvailability"],
    "outputs": ["BookingConfirmation", "CancellationAck"],
    "antiScope": ["Does not handle billing or medical records"],
    "position": { "x": 100, "y": 200 }
  }
]
```

### `autonomyClassifications` (Module 4 output)
```json
[
  {
    "subTask": "Check doctor availability",
    "autonomyScore": 15,
    "zone": "deterministic",
    "justification": "Availability is a structured lookup from a calendar database"
  },
  {
    "subTask": "Interpret patient scheduling preferences",
    "autonomyScore": 72,
    "zone": "autonomous",
    "justification": "Preferences are expressed in natural language and require interpretation"
  }
]
```

### `memoryArchitecture` (Module 5 output)
```json
{
  "agentMemory": [
    {
      "agentId": "uuid",
      "memoryTypes": ["episodic", "semantic"],
      "justification": "Needs past appointment history (episodic) and medical knowledge base (semantic)"
    }
  ],
  "sharedMemoryContracts": [
    {
      "between": ["uuid-agent-a", "uuid-agent-b"],
      "sharedStore": "AppointmentDatabase",
      "accessPattern": "Agent A writes; Agent B reads via declared interface"
    }
  ]
}
```

### `tools` (Module 6 output)
```json
[
  {
    "id": "uuid",
    "name": "get_doctor_availability",
    "agentId": "uuid",
    "category": "data_retrieval",
    "description": "Returns available appointment slots for a given doctor and date range",
    "inputSchema": {
      "doctor_id": { "type": "string", "required": true },
      "date_range": { "type": "object", "required": true }
    },
    "outputSchema": {
      "slots": { "type": "array", "items": { "type": "string", "format": "ISO-8601" } }
    },
    "errorCases": [
      { "code": "DOCTOR_NOT_FOUND", "description": "doctor_id does not exist" },
      { "code": "NO_SLOTS_AVAILABLE", "description": "No availability in the given range" }
    ]
  }
]
```

### `orchestration` (Module 7 output)
```json
{
  "pattern": "sequential_pipeline",
  "patternJustification": "Each step depends on the output of the previous; no parallelism needed",
  "edges": [
    {
      "from": "uuid-agent-a",
      "to": "uuid-agent-b",
      "label": "PatientRequest",
      "messageSchema": { "patient_id": "string", "request": "string" }
    }
  ]
}
```

---

## Versioning Strategy

- `schemaVersion` is included in every document.
- Breaking schema changes increment the major version (`1.0` → `2.0`).
- A migration function is written for each major version change to upgrade stored documents.
- Additive changes (new optional fields) are non-breaking and do not require a version increment.

---

## Consequences

**Positive:**
- The schema is a direct reflection of the curriculum's domain model — any developer can understand it by reading the module descriptions.
- A single JSON document per session simplifies persistence (one Redis key, one PostgreSQL JSONB column) and export (serialize and write to file).
- The evaluation engine (Module 8) reads this document and applies rubric checks against a well-typed structure.
- The AI Coach receives a stable, predictable JSON structure as context — no ad hoc scraping of UI state.
- Community Gallery comparisons are structurally consistent across all learners.

**Negative / Trade-offs:**
- A single large document grows as the learner completes more steps; at maximum completion the document is approximately 5–15 KB — well within JSON handling norms.
- Schema migrations require a migration function for every breaking change; this must be treated as a first-class concern as the curriculum evolves.
- The `position` fields (canvas coordinates) in agent nodes couple the data model to the visual representation; these are excluded from PDF export and evaluation rubric checks.

**Rejected alternatives:**
- **Normalised relational tables** — each entity (agents, tools, memory assignments) in its own table with foreign keys; better for complex querying but significantly more complex to read back into the canvas and to export as a coherent document.
- **Activity-level documents** — one document per module activity; simpler per-activity writes but requires a join step to assemble the full design for the capstone review and export.

# ADR-003: Backend Architecture — Node.js API with tRPC

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team

---

## Context

The platform needs a backend for:

1. **Authentication** — session management, OAuth token exchange
2. **User progress persistence** — module completion, arena session state (auto-save)
3. **Arena session data** — storing and retrieving canvas node/edge JSON per user per use case
4. **AI Coach endpoint** — proxying requests to an LLM API with streaming response
5. **Community gallery** — storing and retrieving published designs
6. **Assessment results** — recording quiz answers and scores

The frontend is Next.js. The team is TypeScript-first. Type safety at the API boundary is a priority — mismatched request/response shapes are a major source of bugs in interactive applications.

Operational simplicity matters: the team is small and should not spend engineering time on API schema management, code generation, or maintaining separate OpenAPI specs.

---

## Decision

Use **tRPC** for all client–server communication, running within Next.js API routes (App Router Route Handlers).

- All procedures are defined in a single typed router on the server.
- The frontend imports the router type and calls procedures with full TypeScript inference — no `fetch`, no manual typing of responses.
- Mutations use optimistic updates for the auto-save flow (canvas changes are reflected instantly; the server confirms asynchronously).
- The AI Coach streaming endpoint uses a standard `ReadableStream` / Server-Sent Events route (tRPC subscriptions or a raw Route Handler for streaming).

The backend logic lives inside the Next.js project (`/src/server/`) in v1. If the backend needs to scale independently (e.g., the AI Coach sees high load), the tRPC router can be extracted to a standalone Node.js service behind a reverse proxy without changing the frontend call sites.

---

## Consequences

**Positive:**
- End-to-end type safety eliminates an entire category of client–server contract bugs.
- No separate API spec to maintain; the router is the spec.
- Rapid iteration: adding a new procedure requires only defining it on the server and using it on the client — no code generation step.
- Co-located with Next.js; no separate deployment in v1.

**Negative / Trade-offs:**
- tRPC is TypeScript-only; any future non-JS client (e.g., a mobile app) would need a separate REST or GraphQL adapter.
- Less familiar than REST to engineers joining the project; requires a short onboarding period.
- Streaming support in tRPC v11 is stable but requires care with Next.js App Router's route handler constraints.

**Rejected alternatives:**
- **REST with OpenAPI** — type-safe with code generation (zod-openapi, etc.) but adds tooling overhead and a code generation step to the development loop.
- **GraphQL** — powerful for complex querying needs; overkill for this application's relatively flat data model.
- **Separate Express / Fastify server** — adds a second deployment, second CI pipeline, and cross-origin complexity; not justified in v1.

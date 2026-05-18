# ADR-001: Frontend Framework — Next.js (React)

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team

---

## Context

The AI Agent Learning Arena is a multi-page interactive website with two distinct rendering needs:

1. **Content pages** (landing, module concept content, pattern library) — benefit from server-side rendering (SSR) for SEO and fast initial paint.
2. **Arena design canvas** (the active design workspace) — a stateful, highly interactive single-page experience that must run entirely client-side with no perceptible latency on drag, connect, and edit interactions.

The framework must support both patterns without forcing a compromise on either.

Additional constraints:
- Two learning tracks (Practitioner / Strategist) require conditional content rendering at the component level.
- The AI Coach panel may call a streaming API endpoint; the framework must support streaming responses.
- The team is expected to be JavaScript/TypeScript proficient.

---

## Decision

Use **Next.js** (App Router, React 19) as the primary frontend framework.

- Public-facing and content pages use **Server Components** with SSR / static generation for optimal SEO and load performance.
- The Arena workspace (`/arena/*`) uses **Client Components** with React state and context for real-time interactivity.
- API routes within Next.js handle lightweight backend concerns (session persistence calls, AI Coach streaming) without requiring a separate server for those paths.
- TypeScript throughout.

---

## Consequences

**Positive:**
- Single codebase and deployment unit for the majority of the application.
- App Router enables per-route rendering strategy (static / SSR / CSR) without framework switching.
- React ecosystem gives access to React Flow (canvas), Framer Motion (animations), and a mature component library ecosystem.
- Streaming API routes support the AI Coach's real-time hint delivery.

**Negative / Trade-offs:**
- App Router has a steeper learning curve than Pages Router; team must understand the Server / Client Component boundary.
- Heavy canvas interactions must be carefully isolated to Client Components to avoid hydration mismatches.
- Bundle size must be actively managed as the interactive component count grows.

**Rejected alternatives:**
- **Vite + React SPA** — no SSR; poor SEO for content pages; would require a separate server.
- **Remix** — strong SSR story but smaller ecosystem; React Flow integration less proven.
- **Vue / Nuxt** — viable, but team familiarity and ecosystem breadth favour React.

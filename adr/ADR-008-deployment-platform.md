# ADR-008: Deployment Platform — Vercel + Railway

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team

---

## Context

The platform must be deployed with:
- Fast global content delivery for the public-facing site (landing page, module content)
- Low-latency API responses for the auto-save path (< 50 ms write to Redis)
- Managed PostgreSQL and Redis without requiring the team to operate database servers
- Preview deployments for every pull request (enables design review of UI changes)
- A deployment workflow that a small team can operate without a dedicated DevOps engineer

The architecture consists of:
1. **Next.js application** (frontend + tRPC API routes + Auth.js)
2. **PostgreSQL database**
3. **Redis** (canvas state cache)

---

## Decision

**Next.js application → Vercel**
- Vercel is the reference deployment platform for Next.js; App Router features (Server Components, Route Handlers, Edge Middleware) are fully supported without configuration.
- Global CDN edge network serves static assets and SSR pages with < 50 ms TTFB for most regions.
- Automatic preview deployments on every pull request with a unique URL — no additional CI configuration needed.
- Vercel's Fluid Compute handles the mixed SSR + CSR workload without requiring instance sizing decisions.

**PostgreSQL → Neon (serverless PostgreSQL)**
- Neon provides serverless, autoscaling PostgreSQL with a Vercel integration for automatic connection string injection.
- Branches feature mirrors Vercel's preview deployments: each PR preview environment can have its own database branch, enabling safe schema migration testing.
- Scales to zero when idle; no cost for dormant preview environments.

**Redis → Upstash Redis**
- Upstash provides serverless Redis with a REST API — compatible with Vercel's serverless function execution model (no persistent TCP connection needed).
- Per-request pricing aligns with the auto-save usage pattern (frequent small writes during active sessions, zero cost when idle).
- Upstash Vercel integration auto-injects `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` environment variables.

---

## Architecture Diagram

```
User browser
    │
    ▼
Vercel Edge CDN  ──── Static assets (JS, CSS, images)
    │
    ▼
Vercel Serverless Functions  (Next.js SSR + tRPC API routes)
    │                │
    ▼                ▼
Neon PostgreSQL   Upstash Redis
(users, progress, (canvas state cache,
 gallery)          AI coach history)
    │
    ▼
Anthropic API (Claude)  ← AI Coach streaming endpoint
```

---

## Consequences

**Positive:**
- Zero-configuration deployment for Next.js; Vercel handles build caching, edge routing, and SSL automatically.
- Serverless PostgreSQL and Redis remove database operations from the team's responsibilities entirely.
- Preview deployments with database branches enable safe UI and schema review before merging.
- All three services (Vercel, Neon, Upstash) have generous free tiers; cost scales with actual usage.

**Negative / Trade-offs:**
- Vercel's serverless function cold starts can add 200–400 ms on the first request after idle; subsequent requests are fast. Mitigation: keep critical API routes warm with a lightweight health-check ping.
- Upstash Redis REST API adds ~10 ms overhead vs. a persistent TCP Redis connection; acceptable for the auto-save use case (30-second debounce).
- Vendor lock-in across three SaaS platforms; migrating all three simultaneously would be disruptive. Mitigation: the application code is not coupled to Vercel or Upstash APIs directly — standard Next.js and ioredis/upstash-redis interfaces are used throughout.
- Neon's serverless scaling may introduce connection latency spikes under sudden high load; connection pooling via **PgBouncer** (available in Neon) mitigates this.

**Rejected alternatives:**
- **AWS (ECS + RDS + ElastiCache)** — maximum control and scale; but requires significant DevOps investment not justified for v1.
- **Fly.io (standalone Node.js server)** — good developer experience; but loses Vercel's Next.js-native optimisations and preview deployment workflow.
- **Self-hosted on a VPS** — lowest cost at scale; highest operational burden; not suitable for a small team shipping v1.

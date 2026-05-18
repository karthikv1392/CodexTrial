# ADR-004: Database Strategy — PostgreSQL + Redis

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team

---

## Context

The platform stores two broad categories of data:

**Structured / relational data:**
- User accounts and profiles (id, email, track, created_at)
- Module progress per user (module_id, user_id, status, score, completed_at)
- Arena session metadata (session_id, user_id, use_case_id, created_at, updated_at)
- Assessment results (question_id, user_id, answer, correct, timestamp)
- Community gallery entries (session_id, published_at, visibility, comment_count)

**Semi-structured / frequently-updated data:**
- Arena session canvas state (nodes, edges, form field values) — saved every 30 seconds per active session; stored as JSON; queried by session ID only (no relational joins needed)
- AI Coach conversation history per session — ephemeral; only needed for the duration of an active session

Requirements:
- The canvas auto-save path must be low-latency (< 50 ms write, < 100 ms read)
- Session state is write-heavy during active design sessions; a single session can generate 100+ writes per hour
- Structured user and progress data needs relational integrity (foreign keys, transactions)
- The database must support the expected scale: 1,000 concurrent sessions, 10,000 registered users in v1

---

## Decision

Use a **two-store strategy:**

### Primary store: PostgreSQL
Stores all relational data (users, progress, sessions metadata, assessments, gallery entries).

- ORM: **Drizzle ORM** (type-safe, lightweight, no code generation needed with tRPC stack)
- Migrations managed with Drizzle Kit
- Hosted on **Railway** (managed PostgreSQL) or **Neon** (serverless PostgreSQL, good fit for Vercel deployment)

### Cache / ephemeral store: Redis
Stores the active canvas state JSON for in-progress arena sessions.

- On auto-save: write canvas JSON to Redis with a 2-hour TTL
- On session open: read from Redis first; fall back to PostgreSQL if cache miss
- On session close / page unload: flush Redis state to PostgreSQL for durable storage
- AI Coach conversation history stored in Redis with session-scoped TTL (cleared when session ends)

This pattern keeps the hot write path off PostgreSQL while ensuring durability via the flush-on-close mechanism.

---

## Consequences

**Positive:**
- PostgreSQL handles relational integrity, complex queries (e.g., gallery filtering by use case + score), and ACID transactions for progress updates.
- Redis absorbs the write burst from auto-save without adding load to PostgreSQL.
- The flush-on-close strategy means no canvas state is lost even if the Redis TTL expires (the last flushed state is always in PostgreSQL).
- Both stores are well-supported by the Node.js ecosystem (`pg` / Drizzle for PostgreSQL; `ioredis` for Redis).

**Negative / Trade-offs:**
- Two stores to operate and monitor; operational complexity is higher than a single database.
- The flush-on-close must handle edge cases: browser crash, network loss, user navigating away. A background job that flushes sessions not updated in > 5 minutes provides a safety net.
- Redis as a cache means canvas state could theoretically be lost if Redis goes down before a flush. This is accepted given the 30-second auto-save window and the background flush job.

**Rejected alternatives:**
- **PostgreSQL only (JSONB column for canvas state)** — simpler; but JSONB writes at 30-second intervals from 1,000 concurrent sessions would create significant I/O pressure on the primary database.
- **MongoDB** — document model fits canvas JSON well, but relational queries for progress and gallery data would be awkward; operational cost of two NoSQL stores is not justified.
- **DynamoDB** — excellent write throughput; but relational queries require complex design; team familiarity is lower; vendor lock-in.

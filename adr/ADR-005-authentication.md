# ADR-005: Authentication — Auth.js (NextAuth v5)

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team

---

## Context

The platform requires authentication for:
- Persisting user progress and arena session designs across visits and devices
- Gating community gallery publishing (authenticated users only)
- Associating assessment results with a learner record
- Optional: future certificate generation tied to a verified identity

Requirements:
- Support **OAuth** sign-in via Google and GitHub (primary providers for the target technical audience)
- Support **email / password** sign-in for users without Google or GitHub accounts
- Guest mode: anonymous users can access Module 1 and one use case without signing in
- Session tokens must never be stored in a way accessible to client-side JavaScript (HttpOnly cookies)
- Must integrate cleanly with Next.js App Router (middleware for route protection)
- Minimal custom infrastructure to maintain in v1

---

## Decision

Use **Auth.js v5** (formerly NextAuth) with the Next.js adapter.

- Google OAuth and GitHub OAuth configured as providers
- Credentials provider for email / password (passwords hashed with bcrypt; stored in PostgreSQL `users` table)
- Sessions stored as **JWT** (stateless; no session table needed in v1); upgrade to database sessions if fine-grained revocation is needed later
- Auth.js middleware (`auth.ts`) protects `/arena/*`, `/profile`, and `/learn` routes, redirecting unauthenticated users to `/tracks`
- Guest access implemented by allowing unauthenticated access to `/learn/module/1` and `/arena` (use case selection only); arena sessions require sign-in

---

## Consequences

**Positive:**
- Auth.js v5 is purpose-built for Next.js App Router; first-class middleware and Server Component session access.
- OAuth providers handle credential security for the majority of users; no custom password reset flow needed for OAuth users.
- JWT sessions are stateless; no Redis session store required for auth (Redis is used only for canvas state).
- HttpOnly, Secure, SameSite cookies prevent token theft via XSS.
- Minimal code to maintain: Auth.js handles token refresh, CSRF protection, and callback routing.

**Negative / Trade-offs:**
- JWT sessions cannot be individually revoked without a denylist (acceptable in v1; user account deletion clears the user record).
- Credentials provider requires implementing and maintaining password reset and email verification flows — this is custom work not covered by Auth.js itself.
- Auth.js v5 App Router API differs from v4; documentation gaps exist for some edge cases.

**Rejected alternatives:**
- **Clerk** — excellent DX and hosted UI components; but is a paid SaaS with vendor lock-in on the auth layer; data residency concerns for some learner populations.
- **Supabase Auth** — good fit if the database were also Supabase; but mixing Supabase Auth with a separate PostgreSQL instance adds complexity.
- **Custom JWT implementation** — maximum control; prohibitive security risk and maintenance burden for a small team.

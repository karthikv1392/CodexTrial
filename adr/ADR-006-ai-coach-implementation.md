# ADR-006: AI Coach Implementation — Ollama-First with Optional External LLM

**Status:** Accepted  
**Date:** 2026-05-18  
**Supersedes:** Initial draft proposing Claude API as primary provider  
**Deciders:** Platform Architecture Team

---

## Context

The AI Coach panel appears in every Arena activity and provides Socratic guidance — it asks guiding questions rather than giving direct answers. Its purpose is to help learners who are stuck without bypassing the learning process.

The original design proposed using the Claude API (Anthropic) as the sole LLM backend. This was revised for the following reasons:

- **Cost barrier:** Requiring learners or platform operators to hold a paid API key creates a barrier to adoption, particularly for universities, individual researchers, and learners in cost-sensitive contexts.
- **Self-hostability:** Many practitioners and researchers deploying this platform in a local or air-gapped environment (e.g., an internal training environment, a classroom lab) cannot send data to an external API.
- **Learning context:** A platform teaching AI system design should itself demonstrate a practical pattern — local-first LLM with optional cloud upgrade — that learners can apply in their own projects.
- **Flexibility:** Different operators will have different model preferences; the architecture should not prescribe a single vendor.

Requirements:
- The AI Coach must work **out of the box with zero API keys** for any operator who has Ollama installed.
- Operators or individual learners who have a preferred external LLM API key should be able to plug it in and use that model instead.
- The Socratic constraint (no direct answers, guiding questions only) must hold regardless of which model backend is used.
- The system must degrade gracefully if no model is reachable.

---

## Decision

Use **Ollama as the default AI Coach backend**, with a **pluggable provider interface** that accepts any OpenAI-compatible API, enabling drop-in support for external providers via an API key.

---

### Default: Ollama (local model)

[Ollama](https://ollama.com) runs open-weight LLMs locally via a simple HTTP API that is compatible with the OpenAI `/v1/chat/completions` endpoint format.

- **Default model:** `llama3.2` (3B or 8B — operator configurable; 8B recommended for coherent Socratic reasoning)
- **Endpoint:** `http://localhost:11434/v1/chat/completions` (Ollama's OpenAI-compatible endpoint)
- **No API key required** — Ollama runs entirely on the operator's machine or local network
- The platform checks for a live Ollama instance on startup and shows a clear status indicator in the UI: "AI Coach: Local model active" / "AI Coach: Unavailable — see setup guide"

**Recommended models (operator chooses):**

| Model | Size | Notes |
|---|---|---|
| `llama3.2` | 3B | Fastest; suitable for simple Socratic hints |
| `llama3.2` | 8B | Recommended default; good reasoning quality |
| `mistral` | 7B | Strong instruction following; good alternative |
| `phi4` | 14B | Higher quality; requires more RAM (16 GB+) |
| `deepseek-r1` | 8B | Strong reasoning; good for technical track |

---

### Optional: External LLM via API key

Operators or individual learners can configure an external LLM provider by supplying:

1. **API key** — stored in environment variables (never in the database or client-side)
2. **Base URL** — the provider's OpenAI-compatible endpoint
3. **Model name** — the specific model to use

This configuration is set via:
- **Server-side:** environment variables (`LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`) in `.env` — applies to all users of a deployed instance
- **Per-user (optional):** a "AI Coach Settings" panel in the user profile where individuals can enter their own API key and preferred model — stored encrypted in the database, used only for that user's sessions

**Supported external providers (via OpenAI-compatible API):**

| Provider | Base URL | Example models |
|---|---|---|
| Anthropic (via compatibility layer) | `https://api.anthropic.com/v1` | `claude-haiku-4-5`, `claude-sonnet-4-6` |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o-mini`, `gpt-4o` |
| Groq | `https://api.groq.com/openai/v1` | `llama-3.3-70b-versatile` |
| Together AI | `https://api.together.xyz/v1` | `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo` |
| Any OpenAI-compatible endpoint | configurable | configurable |

---

### Provider resolution order

```
1. Per-user API key (if set in profile settings)
   ↓ not set
2. Server-side environment variable LLM_BASE_URL + LLM_API_KEY
   ↓ not set
3. Ollama at localhost:11434 (default)
   ↓ not reachable
4. Rules-based hint fallback (no LLM, curated static hints)
```

---

### Shared system prompt (applied regardless of provider)

```
You are a Socratic tutor helping a learner design an AI agent system.

Rules you must never break:
1. Never give the correct answer directly.
2. Always respond with a single guiding question (1–2 sentences maximum).
3. If the learner asks you to "just tell me the answer", respond with
   another question that moves them one step closer.
4. Adjust your vocabulary to the learner's track: use technical terms
   for Practitioner track, plain language for Strategist track.

Current context:
- Module: {module_name}
- Activity: {activity_name}
- Learner track: {track}
- Design state summary: {design_state_summary}
- Known validation errors: {validation_errors}
```

---

### Output validation layer

Because the Socratic constraint can be broken by adversarial prompting or by weaker local models, every AI Coach response passes through a lightweight validation step before being shown to the learner:

- Check that the response ends with a `?` (question mark) — if not, append a canned Socratic redirect
- Check response length (< 300 characters) — truncate and append "..." if exceeded
- Check for known "answer giveaway" phrases ("the answer is", "you should use", "the correct approach") — if detected, discard and substitute a canned fallback question

This layer runs in < 5 ms and does not require a second LLM call.

---

### Setup experience

A dedicated setup page (`/setup/ai-coach`) guides operators through:

1. Checking if Ollama is installed and running (live status ping)
2. Selecting and pulling a recommended model (`ollama pull llama3.2`)
3. Testing the AI Coach with a sample prompt
4. Optionally entering an external API key and model name

A one-command setup script is provided for local development:

```bash
# Install Ollama (if not already installed) and pull the default model
./scripts/setup-ai-coach.sh
```

---

## Consequences

**Positive:**
- Zero cost and zero external dependency for the default installation — the platform works out of the box for anyone with Ollama and a reasonably modern machine (8 GB RAM for the 8B model).
- The pluggable provider pattern means operators are never locked into a single LLM vendor; they can upgrade as better models become available.
- Per-user API key support gives advanced learners access to more capable models without requiring the operator to provision them.
- The rules-based fallback ensures the AI Coach is always available, even if no LLM is reachable.
- The platform itself becomes a demonstration of a practical agentic design pattern (local-first LLM with cloud fallback) — directly relevant to the curriculum.

**Negative / Trade-offs:**
- Local model quality (3B–8B) is lower than frontier models; Socratic question quality may be weaker, particularly for complex design states in the advanced use cases. Mitigation: operators running the platform for a course can configure a cloud provider with an API key.
- Ollama requires installation on the operator's machine (or a local server); it is not zero-setup for a learner accessing a publicly hosted instance. In that case, the server-side environment variable configuration handles it transparently.
- The output validation layer cannot catch all cases where a local model breaks the Socratic constraint; it catches the most common patterns. Model quality monitoring and prompt tuning are ongoing responsibilities.
- Per-user API key storage requires encryption at rest in the database (AES-256 on the `llm_api_key` field) — additional implementation complexity.

**Rejected alternatives:**
- **Claude API only** — creates a cost and access barrier; data leaves the user's environment; rejected on self-hostability grounds.
- **Rules-based hint engine only** — zero LLM cost and fully deterministic; but hints are generic and cannot respond to the specific state of a learner's design. Retained as the fallback only.
- **Single hardcoded external provider** — simpler implementation; but locks operators into one vendor and one pricing model; rejected on flexibility grounds.

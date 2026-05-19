# Deployment Guide

## Vercel (recommended)

### 1. Create external services

**PostgreSQL — Neon**
1. Create a free account at [neon.tech](https://neon.tech)
2. Create a new project → copy the connection string (`postgresql://...`)

**Redis — Upstash**
1. Create a free account at [upstash.com](https://upstash.com)
2. Create a Redis database → copy the REST URL and REST token

**Auth — Google OAuth**
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a project → Credentials → OAuth 2.0 Client ID
3. Authorised redirect URI: `https://<your-vercel-domain>/api/auth/callback/google`

**Auth — GitHub OAuth**
1. Go to GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
2. Callback URL: `https://<your-vercel-domain>/api/auth/callback/github`

### 2. Deploy to Vercel

1. Push this repo to GitHub (already done)
2. Go to [vercel.com/new](https://vercel.com/new) → Import the `CodexTrial` repository
3. Framework will be auto-detected as **Next.js**
4. Add the following **Environment Variables** in the Vercel dashboard:

| Variable | Value |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `UPSTASH_REDIS_REST_URL` | Upstash REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash REST token |
| `AUTH_SECRET` | Run: `openssl rand -base64 32` |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `AUTH_GITHUB_ID` | GitHub OAuth App client ID |
| `AUTH_GITHUB_SECRET` | GitHub OAuth App client secret |
| `NEXT_PUBLIC_APP_URL` | `https://<your-vercel-domain>` |
| `LLM_BASE_URL` | *(optional)* Override Ollama default, e.g. `https://api.groq.com/openai/v1` |
| `LLM_API_KEY` | *(optional)* API key for the above |
| `LLM_MODEL` | *(optional)* e.g. `llama-3.3-70b-versatile` |

5. Click **Deploy**

### 3. Run database migrations

After the first deploy, run migrations against your Neon database:

```bash
DATABASE_URL="<your-neon-url>" npx drizzle-kit push
```

### 4. AI Coach on Vercel

On Vercel, Ollama is not available (it requires a local process). Set `LLM_BASE_URL`, `LLM_API_KEY`, and `LLM_MODEL` to use any OpenAI-compatible cloud provider (Groq, Together AI, Anthropic, OpenAI). The rules-based fallback activates automatically if no provider is configured.

**Recommended free-tier option:** [Groq](https://groq.com) with `llama-3.3-70b-versatile` — fast, free tier, OpenAI-compatible.

---

## Local development

```bash
# 1. Copy env file
cp .env.example .env.local

# 2. Edit .env.local with your values (Neon or local Postgres, Upstash or local Redis)

# 3. Install dependencies
npm install

# 4. Run DB migrations
npx drizzle-kit push

# 5. Pull Ollama model (for local AI Coach)
ollama pull llama3.2

# 6. Start dev server
npm run dev
```

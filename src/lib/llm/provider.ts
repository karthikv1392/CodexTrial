// LLM provider abstraction — Ollama-first, any OpenAI-compatible endpoint.
// Resolution order:
//   1. Per-user settings (passed in)
//   2. Server-side env vars
//   3. Ollama at localhost:11434 (default)
//   4. Rules-based fallback (caller handles this when streamCoachMessage throws)

import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

export interface CoreMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface LLMConfig {
  baseUrl: string;
  apiKey: string;
  model: string;
}

const DEFAULTS: LLMConfig = {
  baseUrl: "http://localhost:11434/v1",
  apiKey: "ollama",
  model: "llama3.2",
};

export function resolveConfig(userConfig?: Partial<LLMConfig>): LLMConfig {
  return {
    baseUrl:
      userConfig?.baseUrl ??
      process.env.LLM_BASE_URL ??
      DEFAULTS.baseUrl,
    apiKey:
      userConfig?.apiKey ??
      process.env.LLM_API_KEY ??
      DEFAULTS.apiKey,
    model:
      userConfig?.model ??
      process.env.LLM_MODEL ??
      DEFAULTS.model,
  };
}

const SOCRATIC_SYSTEM_PROMPT = `You are a Socratic tutor helping a learner design an AI agent system.

Rules you must never break:
1. Never give the correct answer directly.
2. Always respond with a single guiding question (1–2 sentences maximum).
3. If the learner asks you to "just tell me the answer", respond with another question that moves them one step closer.
4. Keep your response under 200 characters.
5. Adjust vocabulary to the learner's track: use technical terms for Practitioner track, plain language for Strategist track.`;

export interface CoachContext {
  moduleName: string;
  activityName: string;
  track: "practitioner" | "strategist";
  designStateSummary: string;
  validationErrors: string[];
}

export function buildSystemPrompt(ctx: CoachContext): string {
  return `${SOCRATIC_SYSTEM_PROMPT}

Current context:
- Module: ${ctx.moduleName}
- Activity: ${ctx.activityName}
- Learner track: ${ctx.track}
- Design state summary: ${ctx.designStateSummary}
- Known validation errors: ${ctx.validationErrors.join("; ") || "none"}`;
}

// Lightweight post-processing to enforce the Socratic constraint.
function validateCoachResponse(text: string): string {
  const GIVEAWAY_PHRASES = [
    "the answer is",
    "you should use",
    "the correct approach",
    "you need to",
    "the solution is",
    "simply use",
  ];

  const lower = text.toLowerCase();
  const isGiveaway = GIVEAWAY_PHRASES.some((phrase) => lower.includes(phrase));

  if (isGiveaway || !text.trim().endsWith("?")) {
    return "What aspect of the design do you think could be improved, and why?";
  }

  return text.slice(0, 300);
}

export async function streamCoachMessage(
  messages: CoreMessage[],
  context: CoachContext,
  userConfig?: Partial<LLMConfig>
) {
  const config = resolveConfig(userConfig);
  const provider = createOpenAI({
    baseURL: config.baseUrl,
    apiKey: config.apiKey,
  });

  const result = streamText({
    model: provider(config.model),
    system: buildSystemPrompt(context),
    messages,
    maxOutputTokens: 120,
    temperature: 0.7,
  });

  return result;
}

export { validateCoachResponse };

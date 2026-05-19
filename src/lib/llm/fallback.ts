// Rules-based hint fallback — used when no LLM is reachable or rate limit is reached.

interface HintContext {
  moduleId: number;
  activityStep: string;
  validationErrors: string[];
}

const MODULE_HINTS: Record<number, Record<string, string[]>> = {
  1: {
    default: [
      "What is the user trying to accomplish in one sentence?",
      "What information from the outside world does the system need to react to?",
      "What concrete actions should the system be able to take?",
    ],
  },
  2: {
    default: [
      "Which entities in your domain belong to the same bounded context?",
      "What event in your domain triggers a change in state?",
      "Could you draw a line between two groups of entities that communicate only through a defined interface?",
    ],
  },
  3: {
    default: [
      "Can you describe what this agent does in exactly one sentence?",
      "Are any two of your agents sharing responsibilities that should belong to just one?",
      "If you changed Agent A's internal logic, would Agent B need to change too?",
    ],
  },
  4: {
    default: [
      "Can this sub-task be expressed as an algorithm or a lookup table?",
      "Would a wrong answer here have serious consequences that require 100% verifiability?",
      "Is the input to this step unstructured or ambiguous in ways a simple rule cannot handle?",
    ],
  },
  5: {
    default: [
      "Does this agent need to remember anything from previous sessions, or only from the current conversation?",
      "What is the source of truth for data that two agents both need to read?",
      "Who is responsible for keeping this agent's knowledge up to date?",
    ],
  },
  6: {
    default: [
      "Can you describe what this tool does in exactly one sentence starting with a verb?",
      "If you called this tool twice with the same inputs, would the world end up in the same state?",
      "What is the smallest useful unit of capability this agent needs?",
    ],
  },
  7: {
    default: [
      "Does the output of one agent need to be ready before the next agent starts, or can they run at the same time?",
      "What happens if one agent in your system fails — which other agents are affected?",
      "Is there a single agent that knows the overall goal and coordinates the others?",
    ],
  },
};

const ERROR_HINTS: Record<string, string> = {
  no_responsibility: "What is the one thing this agent is responsible for?",
  high_coupling:
    "If you changed Agent B's internals, would Agent A need to change?",
  no_memory:
    "What does this agent need to remember between separate conversations?",
  tool_no_schema:
    "What data does this tool need as input, and what does it return?",
  no_orchestration_pattern:
    "Which of the four orchestration patterns best fits how your agents depend on each other?",
};

export function getFallbackHint(ctx: HintContext): string {
  // Check if a validation error maps to a specific hint
  for (const error of ctx.validationErrors) {
    if (ERROR_HINTS[error]) return ERROR_HINTS[error];
  }

  const moduleHints = MODULE_HINTS[ctx.moduleId];
  if (!moduleHints) return "What feels most uncertain about your current design?";

  const stepHints = moduleHints[ctx.activityStep] ?? moduleHints.default ?? [];
  const index = Math.floor(Math.random() * stepHints.length);
  return stepHints[index] ?? "What would you change first if you had to simplify this design?";
}

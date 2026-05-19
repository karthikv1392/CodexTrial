export const metadata = { title: "Pattern Library — AI Agent Arena" };

const PATTERNS = [
  {
    name: "Orchestrator-Worker",
    problem: "A complex task needs to be broken into sub-tasks handled by specialised agents.",
    solution: "An Orchestrator agent decomposes the goal and delegates to Worker agents, collecting and synthesising their results.",
    when: ["Task has clear independent sub-tasks", "Sub-tasks need different specialisations", "Central state management is needed"],
    whenNot: ["Sub-tasks are tightly sequential with no parallelism", "The domain is simple enough for one agent"],
    antiPattern: "The God Agent — one agent that does everything.",
  },
  {
    name: "Specialist Agent Network",
    problem: "A domain has multiple distinct responsibility areas that each need deep, focused capability.",
    solution: "Define one agent per bounded context. Agents communicate only through declared interfaces and shared events.",
    when: ["Domain has clear bounded contexts (DDD)", "Each specialisation needs its own memory or tools", "Team ownership maps to agent ownership"],
    whenNot: ["Domain is too small to warrant multiple agents", "Coordination overhead exceeds the benefit"],
    antiPattern: "The Spaghetti Agent — agents sharing internal state directly.",
  },
  {
    name: "Human-in-the-Loop Gate",
    problem: "Some decisions are too high-stakes or ambiguous for autonomous action without human review.",
    solution: "Insert a human-approval tool at the decision point. The agent pauses, presents its reasoning, and waits for confirmation before acting.",
    when: ["Action is irreversible (financial, medical, legal)", "Confidence is below a defined threshold", "Regulatory or audit requirements apply"],
    whenNot: ["Volume is too high for human review to scale", "Latency requirements are incompatible with human response times"],
    antiPattern: "Fully autonomous agent in a high-stakes domain with no override mechanism.",
  },
  {
    name: "Tool-First Agent",
    problem: "An agent's behaviour needs to be reliable, auditable, and cost-effective for a well-defined domain.",
    solution: "Define all agent capabilities as deterministic tools. The LLM is used only to interpret intent and select/sequence tools — all actions go through tools.",
    when: ["Domain logic can be expressed as algorithms or lookups", "Auditability is required", "Cost and latency are primary constraints"],
    whenNot: ["Input is inherently unstructured and cannot be fully toolified", "Novel reasoning is a core requirement"],
    antiPattern: "Fully prompt-based agent that does everything in the LLM context, bypassing structured tools.",
  },
  {
    name: "Memory-Augmented Agent",
    problem: "An agent needs to recall facts, past interactions, or domain knowledge beyond its context window.",
    solution: "Attach the appropriate memory store (episodic, semantic, or long-term declarative) and provide retrieval tools. The agent retrieves relevant context before reasoning.",
    when: ["Conversations span multiple sessions", "Knowledge base is too large for the context window", "Personalisation requires per-user history"],
    whenNot: ["All required context fits in the prompt", "Adding memory retrieval creates unacceptable latency"],
    antiPattern: "Stuffing all history into the system prompt — context window exhaustion.",
  },
];

export default function PatternsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Pattern Library</h1>
        <p className="mt-2 text-zinc-500">Named agent design patterns with problem, solution, and anti-pattern counterparts.</p>
      </div>

      <div className="space-y-8">
        {PATTERNS.map((p) => (
          <div key={p.name} className="rounded-xl border border-zinc-200 bg-white p-6">
            <h2 className="mb-3 text-xl font-bold text-zinc-900">{p.name}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-400">Problem</h3>
                <p className="text-sm text-zinc-600">{p.problem}</p>
              </div>
              <div>
                <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-400">Solution</h3>
                <p className="text-sm text-zinc-600">{p.solution}</p>
              </div>
              <div>
                <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">Use when</h3>
                <ul className="space-y-1">
                  {p.when.map((w) => (
                    <li key={w} className="flex items-start gap-1.5 text-xs text-zinc-600">
                      <span className="text-emerald-500 mt-0.5">✓</span>{w}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-rose-600">Avoid when</h3>
                <ul className="space-y-1">
                  {p.whenNot.map((w) => (
                    <li key={w} className="flex items-start gap-1.5 text-xs text-zinc-600">
                      <span className="text-rose-400 mt-0.5">✗</span>{w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-rose-50 border border-rose-100 px-4 py-2">
              <span className="text-xs font-semibold text-rose-700">Anti-pattern: </span>
              <span className="text-xs text-rose-600">{p.antiPattern}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

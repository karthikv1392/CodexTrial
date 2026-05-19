import Link from "next/link";

export const metadata = { title: "Learn — AI Agent Arena" };

const MODULES = [
  { id: 1, title: "Introduction to Agentic AI", duration: "20 min", description: "The Perceive → Reason → Act loop; single vs. multi-agent systems." },
  { id: 2, title: "Domain-Driven Design", duration: "25 min", description: "Bounded contexts, domain events, and context maps applied to agents." },
  { id: 3, title: "Cohesion & Coupling", duration: "20 min", description: "High cohesion, low coupling — and the anti-patterns to avoid." },
  { id: 4, title: "Autonomy Spectrum", duration: "20 min", description: "Deciding when AI reasoning adds value vs. deterministic logic." },
  { id: 5, title: "Memory Architecture", duration: "25 min", description: "Episodic, semantic, procedural, and long-term declarative memory." },
  { id: 6, title: "Tool Design", duration: "25 min", description: "Single-responsibility, idempotent, schema-first tool specifications." },
  { id: 7, title: "Multi-Agent Orchestration", duration: "25 min", description: "Sequential, parallel, hierarchical, and peer-to-peer patterns." },
  { id: 8, title: "Capstone Design Review", duration: "45 min", description: "Assemble your complete agent system design and get scored feedback." },
];

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Learning Dashboard</h1>
        <p className="mt-2 text-zinc-500">Work through all 8 modules, then build your design in the Arena.</p>
      </div>

      {/* Progress bar (static placeholder — becomes dynamic with client component) */}
      <div className="mb-10 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
        <div className="mb-2 flex justify-between text-sm font-medium text-zinc-700">
          <span>Overall progress</span>
          <span>0 / 8 modules complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
          <div className="h-full w-0 rounded-full bg-indigo-600 transition-all" />
        </div>
      </div>

      {/* Module grid */}
      <div className="space-y-3">
        {MODULES.map((mod, i) => (
          <Link
            key={mod.id}
            href={`/learn/module/${mod.id}`}
            className="group flex items-start gap-5 rounded-xl border border-zinc-200 bg-white p-5 hover:border-indigo-200 hover:shadow-sm transition-all"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-zinc-200 text-sm font-bold text-zinc-500 group-hover:border-indigo-400 group-hover:text-indigo-600 transition-colors">
              {mod.id}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-zinc-900">{mod.title}</h3>
                <span className="shrink-0 text-xs text-zinc-400">{mod.duration}</span>
              </div>
              <p className="mt-1 text-sm text-zinc-500">{mod.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/arena"
          className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
        >
          Jump to Arena →
        </Link>
      </div>
    </div>
  );
}

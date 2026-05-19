import Link from "next/link";
import { notFound } from "next/navigation";

const MODULE_CONTENT: Record<number, { title: string; concepts: string[]; activity: string }> = {
  1: { title: "Introduction to Agentic AI", concepts: ["Perceive → Reason → Act", "Single vs. multi-agent", "Autonomy spectrum overview", "When to use agents"], activity: "Frame your use case: what the system perceives, reasons about, and acts on." },
  2: { title: "Domain-Driven Design", concepts: ["Bounded contexts", "Ubiquitous language", "Domain events", "Context mapping"], activity: "Build a domain map: entities, actions, domain events, and bounded contexts." },
  3: { title: "Cohesion & Coupling", concepts: ["High cohesion definition", "Low coupling definition", "The God Agent anti-pattern", "The Spaghetti Agent anti-pattern"], activity: "Define your agent cards: name, responsibility, inputs, outputs, anti-scope." },
  4: { title: "Autonomy Spectrum", concepts: ["Deterministic vs. autonomous", "Decision criteria", "Cost and latency trade-offs", "High-stakes determinism"], activity: "Classify each sub-task on the autonomy spectrum and justify your placement." },
  5: { title: "Memory Architecture", concepts: ["In-context (working) memory", "Episodic memory", "Semantic memory", "Procedural memory", "Long-term declarative memory"], activity: "Assign memory types to each agent and define shared memory contracts." },
  6: { title: "Tool Design", concepts: ["Single responsibility", "Idempotency", "Input/output schemas", "Tool granularity", "Tool categories"], activity: "Write a full tool specification for each agent: name, schema, error cases." },
  7: { title: "Multi-Agent Orchestration", concepts: ["Sequential pipeline", "Parallel fan-out", "Hierarchical orchestration", "Peer-to-peer graph"], activity: "Draw your orchestration diagram and select and justify your pattern." },
  8: { title: "Capstone Design Review", concepts: ["Design rubric", "Evaluation criteria", "Feedback report", "Publishing to gallery"], activity: "Review your complete design, receive scored feedback, and optionally publish." },
};

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const moduleId = parseInt(id);
  const content = MODULE_CONTENT[moduleId];
  if (!content) notFound();

  const prevId = moduleId > 1 ? moduleId - 1 : null;
  const nextId = moduleId < 8 ? moduleId + 1 : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-zinc-400">
        <Link href="/learn" className="hover:text-zinc-700">Learn</Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-700">Module {moduleId}: {content.title}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <h1 className="mb-6 text-2xl font-bold text-zinc-900">
            Module {moduleId}: {content.title}
          </h1>

          <section className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">Core Concepts</h2>
            <ul className="space-y-2">
              {content.concepts.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-zinc-600">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="mb-2 text-sm font-semibold text-amber-900">Activity</h2>
            <p className="text-sm text-amber-800">{content.activity}</p>
            <Link
              href="/arena"
              className="mt-4 inline-block rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 transition-colors"
            >
              Open in Arena →
            </Link>
          </section>
        </div>

        {/* Module nav sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-zinc-200 p-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">All Modules</h3>
            <ul className="space-y-1">
              {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                <li key={n}>
                  <Link
                    href={`/learn/module/${n}`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      n === moduleId
                        ? "bg-indigo-50 font-semibold text-indigo-700"
                        : "text-zinc-600 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="w-5 text-center text-xs font-medium">{n}</span>
                    {MODULE_CONTENT[n]?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="mt-10 flex justify-between">
        {prevId ? (
          <Link href={`/learn/module/${prevId}`} className="text-sm text-indigo-600 hover:underline">
            ← Module {prevId}
          </Link>
        ) : <span />}
        {nextId ? (
          <Link href={`/learn/module/${nextId}`} className="text-sm text-indigo-600 hover:underline">
            Module {nextId} →
          </Link>
        ) : (
          <Link href="/arena" className="text-sm text-indigo-600 hover:underline">
            Go to Arena →
          </Link>
        )}
      </div>
    </div>
  );
}

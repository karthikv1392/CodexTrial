import Link from "next/link";
import { USE_CASES } from "@/types/use-cases";
import { complexityColor, complexityLabel, formatMinutes } from "@/lib/utils";

const FEATURED_IDS = [
  "customer-support-triage",
  "healthcare-appointment-scheduling",
  "financial-fraud-detection",
];

export default function LandingPage() {
  const featured = USE_CASES.filter((u) => FEATURED_IDS.includes(u.id));

  return (
    <div className="flex min-h-full flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-indigo-50 to-white px-4 py-24 text-center sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">
          AI Agent Learning Arena
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Learn to design Agentic AI systems — by doing
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-600">
          Pick a real-world use case, apply Domain-Driven Design, map autonomy,
          design memory and tools, and build a complete multi-agent architecture.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/tracks"
            className="rounded-full bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
          >
            Start Learning
          </Link>
          <Link
            href="/arena"
            className="rounded-full border border-zinc-300 px-8 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            Explore Use Cases
          </Link>
        </div>

        {/* Animated perceive-reason-act loop */}
        <div className="mx-auto mt-16 flex max-w-sm items-center justify-center gap-3 text-sm font-medium text-zinc-500">
          {["Perceive", "Reason", "Act"].map((step, i) => (
            <span key={step} className="flex items-center gap-3">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-700">
                {step}
              </span>
              {i < 2 && <span className="text-zinc-300">→</span>}
            </span>
          ))}
        </div>
      </section>

      {/* ── What you'll learn ─────────────────────────────────────────── */}
      <section className="border-t border-zinc-100 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-zinc-900">
            What you&apos;ll learn
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-zinc-200 p-6 hover:border-indigo-200 hover:shadow-sm transition-all"
              >
                <div className="mb-3 text-2xl">{point.icon}</div>
                <h3 className="mb-1 font-semibold text-zinc-900">{point.title}</h3>
                <p className="text-sm text-zinc-500">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <section className="bg-zinc-50 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-zinc-900">
            How it works
          </h2>
          <ol className="space-y-6">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="flex gap-5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Who it's for ──────────────────────────────────────────────── */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-zinc-900">
            Who it&apos;s for
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-8">
              <h3 className="mb-2 text-lg font-bold text-indigo-900">Practitioner Track</h3>
              <p className="mb-4 text-sm text-indigo-700">
                Engineers, architects, and ML practitioners who want technical depth
                — schemas, code, architecture patterns.
              </p>
              <Link href="/tracks" className="text-sm font-semibold text-indigo-600 hover:underline">
                Start Practitioner Track →
              </Link>
            </div>
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-8">
              <h3 className="mb-2 text-lg font-bold text-emerald-900">Strategist Track</h3>
              <p className="mb-4 text-sm text-emerald-700">
                Product managers, domain experts, and researchers who want conceptual
                clarity without code.
              </p>
              <Link href="/tracks" className="text-sm font-semibold text-emerald-600 hover:underline">
                Start Strategist Track →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured use cases ────────────────────────────────────────── */}
      <section className="bg-zinc-50 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-zinc-900">
            Featured use cases
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {featured.map((uc) => (
              <Link
                key={uc.id}
                href={`/arena`}
                className="group rounded-xl border border-zinc-200 bg-white p-6 hover:border-indigo-200 hover:shadow-sm transition-all"
              >
                <span
                  className={`mb-3 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${complexityColor(uc.complexity)}`}
                >
                  {complexityLabel(uc.complexity)}
                </span>
                <h3 className="mb-2 font-semibold text-zinc-900 group-hover:text-indigo-700 transition-colors">
                  {uc.title}
                </h3>
                <p className="mb-4 text-sm text-zinc-500 line-clamp-2">{uc.description}</p>
                <p className="text-xs text-zinc-400">{formatMinutes(uc.estimatedMinutes)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-zinc-200 px-4 py-8 text-center text-sm text-zinc-400 sm:px-6">
        AI Agent Learning Arena — open-source educational platform
      </footer>
    </div>
  );
}

const LEARNING_POINTS = [
  {
    icon: "🗺️",
    title: "Domain-Driven Design",
    description: "Map your problem domain into bounded contexts that become natural agent boundaries.",
  },
  {
    icon: "🎯",
    title: "High Cohesion",
    description: "Design agents that own one focused responsibility — describable in a single sentence.",
  },
  {
    icon: "🔗",
    title: "Low Coupling",
    description: "Connect agents through explicit, minimal interfaces instead of shared internal state.",
  },
  {
    icon: "⚖️",
    title: "Autonomy Spectrum",
    description: "Decide what needs AI reasoning and what should stay deterministic.",
  },
  {
    icon: "🧠",
    title: "Memory Architecture",
    description: "Choose the right memory type — episodic, semantic, procedural — for each agent.",
  },
  {
    icon: "🔧",
    title: "Tool Design",
    description: "Specify well-scoped, idempotent tools that give agents reliable capabilities.",
  },
];

const HOW_IT_WORKS = [
  {
    title: "Choose a use case",
    description:
      "Pick from a library of real-world scenarios across healthcare, finance, logistics, and more.",
  },
  {
    title: "Work through the Arena",
    description:
      "Seven guided activities take you from domain mapping to full multi-agent orchestration design.",
  },
  {
    title: "Get structured feedback",
    description:
      "An AI Coach asks Socratic questions as you work. The capstone review scores your design against a rubric.",
  },
];

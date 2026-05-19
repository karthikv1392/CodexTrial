import Link from "next/link";
import { USE_CASES } from "@/types/use-cases";
import { complexityColor, complexityLabel, formatMinutes } from "@/lib/utils";

export const metadata = { title: "Arena — AI Agent Learning Arena" };

const INDUSTRIES = ["all", "healthcare", "finance", "logistics", "education", "customer_service", "software"] as const;
const COMPLEXITIES = ["all", "beginner", "intermediate", "advanced"] as const;

export default function ArenaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Choose a Use Case</h1>
        <p className="mt-2 text-zinc-500">
          Select a domain scenario to start your agent system design session.
        </p>
      </div>

      {/* Use case grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {USE_CASES.map((uc) => (
          <div
            key={uc.id}
            className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-6 hover:border-indigo-200 hover:shadow-sm transition-all"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${complexityColor(uc.complexity)}`}>
                {complexityLabel(uc.complexity)}
              </span>
              <span className="text-xs text-zinc-400">{formatMinutes(uc.estimatedMinutes)}</span>
            </div>
            <h3 className="mb-2 font-semibold text-zinc-900 group-hover:text-indigo-700 transition-colors">
              {uc.title}
            </h3>
            <p className="mb-4 flex-1 text-sm text-zinc-500 line-clamp-3">{uc.description}</p>
            <p className="mb-4 text-xs text-zinc-400 italic">Focus: {uc.learningFocus}</p>
            <div className="mb-4">
              <p className="mb-1 text-xs font-medium text-zinc-400">Likely agents:</p>
              <div className="flex flex-wrap gap-1">
                {uc.agentHints.map((a) => (
                  <span key={a} className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">
                    {a}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href={`/arena/${uc.id}/ddd`}
              className="mt-auto block rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
            >
              Start Design
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

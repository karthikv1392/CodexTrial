"use client";

import Link from "next/link";
import type { UseCase } from "@/types/use-cases";

interface Props { useCase: UseCase; }

const RUBRIC_CRITERIA = [
  { key: "ddd", label: "DDD Completeness", description: "All domain entities and events covered by at least one agent" },
  { key: "cohesion", label: "Agent Cohesion", description: "Each agent has a single-sentence responsibility" },
  { key: "coupling", label: "Low Coupling", description: "No direct state sharing without a declared contract" },
  { key: "autonomy", label: "Autonomy Balance", description: "Mix of deterministic and autonomous sub-tasks" },
  { key: "memory", label: "Memory Fit", description: "Appropriate memory types assigned to each agent" },
  { key: "tools", label: "Tool Quality", description: "All tools follow verb_noun naming with input/output schemas" },
  { key: "orchestration", label: "Orchestration", description: "Pattern matches use case; all agents connected" },
];

export function CapstoneReview({ useCase }: Props) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
          <p className="font-semibold text-indigo-900">{useCase.title}</p>
          <p className="text-sm text-indigo-700">Design review — complete all 6 previous steps to receive scored feedback.</p>
        </div>

        {/* Rubric */}
        <h2 className="mb-4 font-semibold text-zinc-900">Design Evaluation Rubric</h2>
        <div className="mb-8 space-y-3">
          {RUBRIC_CRITERIA.map(c => (
            <div key={c.key} className="flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex-1">
                <p className="font-medium text-zinc-900">{c.label}</p>
                <p className="text-sm text-zinc-500">{c.description}</p>
              </div>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-zinc-200">
                <div className="h-full w-0 rounded-full bg-indigo-600" />
              </div>
              <span className="w-10 text-right text-sm font-semibold text-zinc-400">—</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/arena/${useCase.id}/ddd`}
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-center text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            Revise Design
          </Link>
          <button
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Publish to Gallery
          </button>
          <button
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            Export PDF
          </button>
        </div>
      </div>
    </div>
  );
}

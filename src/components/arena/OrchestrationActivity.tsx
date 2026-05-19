"use client";

import { useState } from "react";
import Link from "next/link";
import type { UseCase } from "@/types/use-cases";
import type { OrchestrationPattern } from "@/types/design";
import { CoachPanel } from "@/components/coach/CoachPanel";
import { AgentCanvas } from "@/components/canvas/AgentCanvas";

interface Props { useCase: UseCase; }

const PATTERNS: { id: OrchestrationPattern; label: string; description: string; icon: string }[] = [
  { id: "sequential_pipeline", label: "Sequential Pipeline", description: "A → B → C — each step waits for the previous.", icon: "→" },
  { id: "parallel_fanout", label: "Parallel Fan-out", description: "Orchestrator dispatches to N agents concurrently.", icon: "⇉" },
  { id: "hierarchical", label: "Hierarchical", description: "Orchestrator delegates to sub-orchestrators.", icon: "⬡" },
  { id: "peer_to_peer", label: "Peer-to-Peer", description: "Agents communicate via shared channels.", icon: "⟳" },
];

export function OrchestrationActivity({ useCase }: Props) {
  const [selected, setSelected] = useState<OrchestrationPattern | null>(null);
  const [justification, setJustification] = useState("");

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex flex-1 overflow-hidden">
          {/* Pattern selector */}
          <div className="w-56 shrink-0 overflow-y-auto border-r border-zinc-200 bg-zinc-50 p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">Patterns</p>
            <div className="space-y-2">
              {PATTERNS.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p.id)}
                  className={`w-full rounded-lg border p-3 text-left transition-all ${selected === p.id ? "border-indigo-400 bg-indigo-50" : "border-zinc-200 bg-white hover:border-zinc-300"}`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-lg">{p.icon}</span>
                    <span className="text-xs font-semibold text-zinc-900">{p.label}</span>
                  </div>
                  <p className="text-xs text-zinc-500">{p.description}</p>
                </button>
              ))}
            </div>
            {selected && (
              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-zinc-500">Why this pattern?</label>
                <textarea
                  value={justification}
                  onChange={e => setJustification(e.target.value)}
                  rows={3}
                  placeholder="Justify your choice..."
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs outline-none focus:border-indigo-400 resize-none"
                />
              </div>
            )}
          </div>

          {/* Canvas */}
          <div className="flex-1 overflow-hidden">
            <AgentCanvas agentHints={useCase.agentHints} showOrchestrationEdges />
          </div>
        </div>

        <div className="flex justify-end border-t border-zinc-200 bg-white px-6 py-3">
          <Link href={`/arena/${useCase.id}/review`} className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
            Next: Capstone Review →
          </Link>
        </div>
      </div>
      <CoachPanel moduleId={7} activityName="Orchestration" useCaseId={useCase.id} />
    </div>
  );
}

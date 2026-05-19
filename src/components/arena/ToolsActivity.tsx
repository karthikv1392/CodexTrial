"use client";

import { useState } from "react";
import Link from "next/link";
import type { UseCase } from "@/types/use-cases";
import type { ToolSpec, ToolCategory } from "@/types/design";
import { CoachPanel } from "@/components/coach/CoachPanel";
import { createId } from "@paralleldrive/cuid2";

interface Props { useCase: UseCase; }

const CATEGORIES: ToolCategory[] = ["data_retrieval", "action", "computation", "orchestration", "human_in_the_loop"];
const CATEGORY_LABELS: Record<ToolCategory, string> = {
  data_retrieval: "Data Retrieval",
  action: "Action",
  computation: "Computation",
  orchestration: "Orchestration",
  human_in_the_loop: "Human-in-the-Loop",
};

const VERB_NOUN = /^[a-z]+_[a-z_]+$/;

export function ToolsActivity({ useCase }: Props) {
  const [tools, setTools] = useState<Partial<ToolSpec>[]>([
    { id: createId(), name: "", agentId: useCase.agentHints[0] ?? "", category: "data_retrieval", description: "", errorCases: [] },
  ]);

  const update = (i: number, patch: Partial<ToolSpec>) =>
    setTools(prev => prev.map((t, j) => j === i ? { ...t, ...patch } : t));

  const addTool = () => setTools(prev => [...prev, {
    id: createId(), name: "", agentId: useCase.agentHints[0] ?? "", category: "data_retrieval", description: "", errorCases: [],
  }]);

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-5">
            {tools.map((tool, i) => {
              const nameValid = !tool.name || VERB_NOUN.test(tool.name);
              return (
                <div key={tool.id} className="rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-500">Tool Name (verb_noun)</label>
                      <input
                        value={tool.name ?? ""}
                        onChange={e => update(i, { name: e.target.value })}
                        placeholder="get_doctor_availability"
                        className={`w-full rounded-lg border px-3 py-1.5 font-mono text-sm outline-none focus:ring-2 ${nameValid ? "border-zinc-300 focus:border-indigo-400 focus:ring-indigo-100" : "border-rose-400 focus:ring-rose-100"}`}
                      />
                      {!nameValid && <p className="mt-0.5 text-xs text-rose-500">Use verb_noun format (e.g. get_profile)</p>}
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-500">Category</label>
                      <select
                        value={tool.category}
                        onChange={e => update(i, { category: e.target.value as ToolCategory })}
                        className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-400"
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-500">Belongs to Agent</label>
                      <select
                        value={tool.agentId}
                        onChange={e => update(i, { agentId: e.target.value })}
                        className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-400"
                      >
                        {useCase.agentHints.map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-zinc-500">Description (one sentence starting with a verb)</label>
                      <input
                        value={tool.description ?? ""}
                        onChange={e => update(i, { description: e.target.value })}
                        placeholder="Returns available appointment slots for a given doctor and date range"
                        className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-400"
                      />
                    </div>
                  </div>
                  {tools.length > 1 && (
                    <button onClick={() => setTools(prev => prev.filter((_, j) => j !== i))} className="mt-3 text-xs text-rose-500 hover:text-rose-700">
                      Remove tool
                    </button>
                  )}
                </div>
              );
            })}

            <button onClick={addTool} className="rounded-lg border border-dashed border-zinc-300 px-4 py-2 text-sm text-zinc-500 hover:border-indigo-300 hover:text-indigo-600">
              + Add tool
            </button>
          </div>

          <div className="mt-8 flex justify-end">
            <Link href={`/arena/${useCase.id}/orch`} className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              Next: Orchestration →
            </Link>
          </div>
        </div>
      </div>
      <CoachPanel moduleId={6} activityName="Tool Design" useCaseId={useCase.id} />
    </div>
  );
}

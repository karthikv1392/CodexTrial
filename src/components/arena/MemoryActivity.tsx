"use client";

import { useState } from "react";
import Link from "next/link";
import type { UseCase } from "@/types/use-cases";
import type { MemoryType } from "@/types/design";
import { CoachPanel } from "@/components/coach/CoachPanel";

interface Props { useCase: UseCase; }

const MEMORY_TYPES: { type: MemoryType; label: string; description: string; color: string }[] = [
  { type: "in_context", label: "In-Context", description: "Active prompt window", color: "bg-sky-100 text-sky-800 border-sky-200" },
  { type: "episodic", label: "Episodic", description: "Past interactions", color: "bg-purple-100 text-purple-800 border-purple-200" },
  { type: "semantic", label: "Semantic", description: "Domain knowledge", color: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  { type: "procedural", label: "Procedural", description: "How to perform tasks", color: "bg-amber-100 text-amber-800 border-amber-200" },
  { type: "long_term_declarative", label: "Long-term", description: "Persistent facts", color: "bg-rose-100 text-rose-800 border-rose-200" },
];

interface AgentMemoryRow {
  agentName: string;
  memoryTypes: MemoryType[];
  justification: string;
}

export function MemoryActivity({ useCase }: Props) {
  const [rows, setRows] = useState<AgentMemoryRow[]>(
    useCase.agentHints.map(name => ({ agentName: name, memoryTypes: [], justification: "" }))
  );

  const toggleType = (i: number, type: MemoryType) =>
    setRows(prev => prev.map((row, j) => j !== i ? row : {
      ...row,
      memoryTypes: row.memoryTypes.includes(type)
        ? row.memoryTypes.filter(t => t !== type)
        : [...row.memoryTypes, type],
    }));

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          {/* Memory type legend */}
          <div className="mb-6 flex flex-wrap gap-2">
            {MEMORY_TYPES.map(m => (
              <span key={m.type} className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${m.color}`}>
                {m.label} — {m.description}
              </span>
            ))}
          </div>

          <div className="space-y-4">
            {rows.map((row, i) => (
              <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5">
                <h3 className="mb-3 font-semibold text-zinc-900">{row.agentName}</h3>
                <div className="mb-3 flex flex-wrap gap-2">
                  {MEMORY_TYPES.map(m => (
                    <button
                      key={m.type}
                      onClick={() => toggleType(i, m.type)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                        row.memoryTypes.includes(m.type) ? m.color + " ring-2 ring-offset-1 ring-indigo-400" : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <textarea
                  value={row.justification}
                  onChange={e => setRows(prev => prev.map((r, j) => j !== i ? r : { ...r, justification: e.target.value }))}
                  placeholder="Why does this agent need these memory types?"
                  rows={2}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-indigo-400 resize-none"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link href={`/arena/${useCase.id}/tools`} className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              Next: Tools →
            </Link>
          </div>
        </div>
      </div>
      <CoachPanel moduleId={5} activityName="Memory Architecture" useCaseId={useCase.id} />
    </div>
  );
}

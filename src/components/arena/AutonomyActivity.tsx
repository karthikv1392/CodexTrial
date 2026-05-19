"use client";

import { useState } from "react";
import Link from "next/link";
import type { UseCase } from "@/types/use-cases";
import type { AutonomyClassification } from "@/types/design";
import { CoachPanel } from "@/components/coach/CoachPanel";
import { cn } from "@/lib/utils";

interface Props { useCase: UseCase; }

const ZONE_LABELS = {
  deterministic: { label: "Deterministic", color: "bg-emerald-100 text-emerald-800", range: "0–33" },
  hybrid: { label: "Hybrid", color: "bg-amber-100 text-amber-800", range: "34–66" },
  autonomous: { label: "Autonomous", color: "bg-violet-100 text-violet-800", range: "67–100" },
};

function scoreToZone(score: number): AutonomyClassification["zone"] {
  if (score <= 33) return "deterministic";
  if (score <= 66) return "hybrid";
  return "autonomous";
}

export function AutonomyActivity({ useCase }: Props) {
  const [items, setItems] = useState<AutonomyClassification[]>([
    { subTask: "", autonomyScore: 15, zone: "deterministic", justification: "" },
  ]);

  const update = (i: number, patch: Partial<AutonomyClassification>) =>
    setItems(prev => prev.map((item, j) => j === i ? { ...item, ...patch } : item));

  const add = () => setItems(prev => [...prev, { subTask: "", autonomyScore: 15, zone: "deterministic", justification: "" }]);
  const remove = (i: number) => setItems(prev => prev.filter((_, j) => j !== i));

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          {/* Spectrum reference */}
          <div className="mb-6 overflow-hidden rounded-xl border border-zinc-200">
            <div className="flex">
              <div className="flex-1 bg-emerald-50 px-4 py-3 text-center">
                <p className="text-xs font-semibold text-emerald-700">Deterministic</p>
                <p className="text-xs text-emerald-600">Rules, lookups, algorithms</p>
              </div>
              <div className="flex-1 bg-amber-50 px-4 py-3 text-center border-x border-zinc-200">
                <p className="text-xs font-semibold text-amber-700">Hybrid</p>
                <p className="text-xs text-amber-600">AI-assisted tools</p>
              </div>
              <div className="flex-1 bg-violet-50 px-4 py-3 text-center">
                <p className="text-xs font-semibold text-violet-700">Autonomous</p>
                <p className="text-xs text-violet-600">Open-ended reasoning</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {items.map((item, i) => {
              const zone = ZONE_LABELS[item.zone];
              return (
                <div key={i} className="rounded-xl border border-zinc-200 p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <input
                      value={item.subTask}
                      onChange={e => update(i, { subTask: e.target.value })}
                      placeholder="Sub-task description (e.g. Check doctor availability)"
                      className="flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-400"
                    />
                    <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium", zone.color)}>
                      {zone.label}
                    </span>
                  </div>

                  {/* Slider */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Deterministic (0)</span>
                      <span>Autonomous (100)</span>
                    </div>
                    <input
                      type="range"
                      min={0} max={100}
                      value={item.autonomyScore}
                      onChange={e => {
                        const score = Number(e.target.value);
                        update(i, { autonomyScore: score, zone: scoreToZone(score) });
                      }}
                      className="w-full accent-indigo-600"
                    />
                  </div>

                  <textarea
                    value={item.justification}
                    onChange={e => update(i, { justification: e.target.value })}
                    placeholder="Why does this sub-task sit here on the spectrum?"
                    rows={2}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-indigo-400 resize-none"
                  />
                  {items.length > 1 && (
                    <button onClick={() => remove(i)} className="mt-1 text-xs text-rose-500 hover:text-rose-700">Remove</button>
                  )}
                </div>
              );
            })}

            <button onClick={add} className="rounded-lg border border-dashed border-zinc-300 px-4 py-2 text-sm text-zinc-500 hover:border-indigo-300 hover:text-indigo-600">
              + Add sub-task
            </button>
          </div>

          <div className="mt-8 flex justify-end">
            <Link href={`/arena/${useCase.id}/memory`} className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              Next: Memory →
            </Link>
          </div>
        </div>
      </div>
      <CoachPanel moduleId={4} activityName="Autonomy Spectrum" useCaseId={useCase.id} />
    </div>
  );
}

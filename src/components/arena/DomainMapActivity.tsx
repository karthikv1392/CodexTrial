"use client";

import { useState } from "react";
import Link from "next/link";
import type { UseCase } from "@/types/use-cases";
import type { DomainMap, BoundedContext } from "@/types/design";
import { CoachPanel } from "@/components/coach/CoachPanel";

interface Props { useCase: UseCase; }

function TagInput({ label, items, onChange }: { label: string; items: string[]; onChange: (items: string[]) => void }) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const val = draft.trim();
    if (val && !items.includes(val)) { onChange([...items, val]); }
    setDraft("");
  };

  return (
    <div>
      <label className="mb-1 block text-xs font-semibold text-zinc-500 uppercase tracking-wide">{label}</label>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {items.map((item) => (
          <span key={item} className="flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800">
            {item}
            <button onClick={() => onChange(items.filter(i => i !== item))} className="ml-1 text-indigo-400 hover:text-indigo-700">×</button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => e.key === "Enter" && (e.preventDefault(), add())}
          placeholder={`Add ${label.toLowerCase()}...`}
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
        <button onClick={add} className="rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-200">Add</button>
      </div>
    </div>
  );
}

export function DomainMapActivity({ useCase }: Props) {
  const [domainMap, setDomainMap] = useState<DomainMap>({
    entities: [],
    actions: [],
    domainEvents: [],
    boundedContexts: [],
  });

  const update = (key: keyof DomainMap, value: DomainMap[typeof key]) =>
    setDomainMap(prev => ({ ...prev, [key]: value }));

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Main workspace */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-medium text-blue-900">Use Case: {useCase.title}</p>
          <p className="mt-1 text-sm text-blue-700">{useCase.description}</p>
        </div>

        <div className="space-y-6">
          <TagInput
            label="Entities"
            items={domainMap.entities}
            onChange={v => update("entities", v)}
          />
          <TagInput
            label="Actions"
            items={domainMap.actions}
            onChange={v => update("actions", v)}
          />
          <TagInput
            label="Domain Events"
            items={domainMap.domainEvents}
            onChange={v => update("domainEvents", v)}
          />

          {/* Bounded contexts */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-zinc-500 uppercase tracking-wide">Bounded Contexts</label>
            {domainMap.boundedContexts.map((bc, i) => (
              <div key={i} className="mb-3 rounded-xl border border-zinc-200 p-4">
                <input
                  value={bc.name}
                  onChange={e => {
                    const updated = [...domainMap.boundedContexts];
                    updated[i] = { ...bc, name: e.target.value };
                    update("boundedContexts", updated);
                  }}
                  placeholder="Context name (e.g. Scheduling)"
                  className="mb-3 w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-semibold outline-none focus:border-indigo-400"
                />
                <div className="grid grid-cols-2 gap-3">
                  <TagInput
                    label="Entities"
                    items={bc.entities}
                    onChange={v => {
                      const updated = [...domainMap.boundedContexts];
                      updated[i] = { ...bc, entities: v };
                      update("boundedContexts", updated);
                    }}
                  />
                  <TagInput
                    label="Actions"
                    items={bc.actions}
                    onChange={v => {
                      const updated = [...domainMap.boundedContexts];
                      updated[i] = { ...bc, actions: v };
                      update("boundedContexts", updated);
                    }}
                  />
                </div>
                <button
                  onClick={() => update("boundedContexts", domainMap.boundedContexts.filter((_, j) => j !== i))}
                  className="mt-2 text-xs text-rose-500 hover:text-rose-700"
                >
                  Remove context
                </button>
              </div>
            ))}
            <button
              onClick={() => update("boundedContexts", [...domainMap.boundedContexts, { name: "", entities: [], actions: [] }])}
              className="rounded-lg border border-dashed border-zinc-300 px-4 py-2 text-sm text-zinc-500 hover:border-indigo-300 hover:text-indigo-600"
            >
              + Add bounded context
            </button>
          </div>
        </div>

        {/* Next step */}
        <div className="mt-8 flex justify-end">
          <Link
            href={`/arena/${useCase.id}/agents`}
            className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Next: Agent Design →
          </Link>
        </div>
      </div>

      {/* AI Coach */}
      <CoachPanel
        moduleId={2}
        activityName="Domain Map"
        useCaseId={useCase.id}
      />
    </div>
  );
}

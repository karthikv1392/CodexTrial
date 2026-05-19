"use client";

import Link from "next/link";
import type { UseCase } from "@/types/use-cases";
import { CoachPanel } from "@/components/coach/CoachPanel";
import { AgentCanvas } from "@/components/canvas/AgentCanvas";

interface Props { useCase: UseCase; }

export function AgentsActivity({ useCase }: Props) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-hidden">
          <AgentCanvas agentHints={useCase.agentHints} />
        </div>
        <div className="flex justify-end border-t border-zinc-200 bg-white px-6 py-3">
          <Link
            href={`/arena/${useCase.id}/autonomy`}
            className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Next: Autonomy →
          </Link>
        </div>
      </div>
      <CoachPanel moduleId={3} activityName="Agent Design" useCaseId={useCase.id} />
    </div>
  );
}

import Link from "next/link";
import { USE_CASES } from "@/types/use-cases";

const STEPS = [
  { id: "ddd", label: "Domain Map", step: 1 },
  { id: "agents", label: "Agents", step: 2 },
  { id: "autonomy", label: "Autonomy", step: 3 },
  { id: "memory", label: "Memory", step: 4 },
  { id: "tools", label: "Tools", step: 5 },
  { id: "orch", label: "Orchestration", step: 6 },
  { id: "review", label: "Review", step: 7 },
];

export default async function ArenaSessionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ useCaseId: string }>;
}) {
  const { useCaseId } = await params;
  const useCase = USE_CASES.find((u) => u.id === useCaseId);

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Step sidebar */}
      <aside className="flex w-48 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 py-6">
        <div className="mb-6 px-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Use Case</p>
          <p className="mt-1 text-sm font-medium text-zinc-900 leading-tight">
            {useCase?.title ?? useCaseId}
          </p>
        </div>
        <nav className="flex-1 px-2">
          <ul className="space-y-1">
            {STEPS.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/arena/${useCaseId}/${s.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-white hover:text-zinc-900 transition-colors"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-xs font-medium">
                    {s.step}
                  </span>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="px-4 pt-4 border-t border-zinc-200">
          <Link href="/arena" className="text-xs text-zinc-400 hover:text-zinc-600">
            ← All use cases
          </Link>
        </div>
      </aside>

      {/* Step workspace */}
      <div className="flex flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

import { USE_CASES } from "@/types/use-cases";
import { notFound } from "next/navigation";
import { DomainMapActivity } from "@/components/arena/DomainMapActivity";

export default async function DomainMapPage({ params }: { params: Promise<{ useCaseId: string }> }) {
  const { useCaseId } = await params;
  const useCase = USE_CASES.find((u) => u.id === useCaseId);
  if (!useCase) notFound();

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Step header */}
      <div className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">1</span>
          <div>
            <h2 className="font-semibold text-zinc-900">Domain Map</h2>
            <p className="text-xs text-zinc-500">Identify entities, actions, events, and bounded contexts</p>
          </div>
        </div>
      </div>

      <DomainMapActivity useCase={useCase} />
    </div>
  );
}

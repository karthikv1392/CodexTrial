import { USE_CASES } from "@/types/use-cases";
import { notFound } from "next/navigation";
import { ToolsActivity } from "@/components/arena/ToolsActivity";

export default async function ToolsPage({ params }: { params: Promise<{ useCaseId: string }> }) {
  const { useCaseId } = await params;
  const useCase = USE_CASES.find((u) => u.id === useCaseId);
  if (!useCase) notFound();

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">5</span>
          <div>
            <h2 className="font-semibold text-zinc-900">Tool Design</h2>
            <p className="text-xs text-zinc-500">Specify tools for each agent: name, schema, error cases</p>
          </div>
        </div>
      </div>
      <ToolsActivity useCase={useCase} />
    </div>
  );
}

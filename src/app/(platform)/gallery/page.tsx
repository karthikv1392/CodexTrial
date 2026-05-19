export const metadata = { title: "Community Gallery — AI Agent Arena" };

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Community Gallery</h1>
        <p className="mt-2 text-zinc-500">
          Published agent system designs from the community. Browse, compare, and remix.
        </p>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-dashed border-zinc-300 py-24 text-center text-zinc-400">
        <div>
          <p className="text-lg font-medium">No published designs yet</p>
          <p className="mt-2 text-sm">Complete a design in the Arena and publish it to see it here.</p>
        </div>
      </div>
    </div>
  );
}

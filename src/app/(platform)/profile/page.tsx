import Link from "next/link";

export const metadata = { title: "Profile — AI Agent Arena" };

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-zinc-900">Profile</h1>

      <div className="space-y-6">
        {/* Track */}
        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="mb-4 font-semibold text-zinc-900">Learning Track</h2>
          <div className="flex gap-3">
            <button className="rounded-lg border-2 border-indigo-500 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              Practitioner
            </button>
            <button className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50">
              Strategist
            </button>
          </div>
        </section>

        {/* AI Coach settings */}
        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="mb-1 font-semibold text-zinc-900">AI Coach Settings</h2>
          <p className="mb-4 text-sm text-zinc-500">
            Override the default Ollama model with your own LLM endpoint.{" "}
            <Link href="/setup/ai-coach" className="text-indigo-600 hover:underline">
              Setup guide
            </Link>
          </p>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-600">Base URL</label>
              <input
                type="text"
                placeholder="http://localhost:11434/v1"
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-600">Model</label>
              <input
                type="text"
                placeholder="llama3.2"
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-600">API Key (optional)</label>
              <input
                type="password"
                placeholder="sk-..."
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <button className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors">
              Save
            </button>
          </div>
        </section>

        {/* Sessions */}
        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="mb-4 font-semibold text-zinc-900">My Designs</h2>
          <p className="text-sm text-zinc-400">No designs yet. <Link href="/arena" className="text-indigo-600 hover:underline">Start one in the Arena.</Link></p>
        </section>
      </div>
    </div>
  );
}

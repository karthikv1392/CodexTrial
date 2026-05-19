export const metadata = { title: "AI Coach Setup — AI Agent Arena" };

const RECOMMENDED_MODELS = [
  { name: "llama3.2", size: "3B", notes: "Fastest; suitable for simple hints" },
  { name: "llama3.2", size: "8B", notes: "Recommended default" },
  { name: "mistral", size: "7B", notes: "Strong instruction following" },
  { name: "phi4", size: "14B", notes: "Higher quality; requires 16 GB+ RAM" },
  { name: "deepseek-r1", size: "8B", notes: "Strong reasoning for technical track" },
];

export default function AiCoachSetupPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">AI Coach Setup</h1>
      <p className="mb-10 text-zinc-500">
        The AI Coach uses a local Ollama model by default — no API key required.
        Follow these steps to get started.
      </p>

      <ol className="space-y-8">
        <li className="flex gap-5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">1</div>
          <div>
            <h2 className="font-semibold text-zinc-900">Install Ollama</h2>
            <p className="mt-1 text-sm text-zinc-500">Download and install Ollama for your platform from <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs">ollama.com</code></p>
          </div>
        </li>

        <li className="flex gap-5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">2</div>
          <div>
            <h2 className="mb-3 font-semibold text-zinc-900">Pull a model</h2>
            <p className="mb-3 text-sm text-zinc-500">Run one of these commands in your terminal:</p>
            <div className="overflow-x-auto rounded-lg bg-zinc-900 p-4 font-mono text-sm text-zinc-100">
              ollama pull llama3.2
            </div>
            <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs font-medium text-zinc-500">
                    <th className="px-4 py-2">Model</th>
                    <th className="px-4 py-2">Size</th>
                    <th className="px-4 py-2">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {RECOMMENDED_MODELS.map((m, i) => (
                    <tr key={i} className={`border-b border-zinc-100 ${m.size === "8B" && m.name === "llama3.2" ? "bg-indigo-50" : ""}`}>
                      <td className="px-4 py-2 font-mono text-xs">{m.name}</td>
                      <td className="px-4 py-2 text-zinc-500">{m.size}</td>
                      <td className="px-4 py-2 text-zinc-500">{m.notes}{m.size === "8B" && m.name === "llama3.2" ? " ★ recommended" : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </li>

        <li className="flex gap-5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">3</div>
          <div>
            <h2 className="font-semibold text-zinc-900">Verify connection</h2>
            <p className="mt-1 text-sm text-zinc-500">Make sure Ollama is running (<code className="rounded bg-zinc-100 px-1 text-xs">ollama serve</code>), then check the status below.</p>
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-3 text-sm">
              <span className="h-2 w-2 rounded-full bg-zinc-300" />
              <span className="text-zinc-500">Status check runs in the browser — connect to use</span>
            </div>
          </div>
        </li>

        <li className="flex gap-5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">4</div>
          <div>
            <h2 className="font-semibold text-zinc-900">Optional: use an external API</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Prefer a cloud model? Set your base URL, model, and API key in{" "}
              <a href="/profile" className="text-indigo-600 hover:underline">Profile → AI Coach Settings</a>.
              Any OpenAI-compatible endpoint works.
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}

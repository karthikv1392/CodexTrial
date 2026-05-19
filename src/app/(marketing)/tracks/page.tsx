import Link from "next/link";

export const metadata = { title: "Choose Your Track — AI Agent Arena" };

export default function TracksPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-zinc-50 to-white px-4 py-20 sm:px-6">
      <h1 className="mb-3 text-3xl font-bold text-zinc-900">Choose your track</h1>
      <p className="mb-12 max-w-md text-center text-zinc-500">
        Both tracks cover the same core concepts. Your track adjusts the depth,
        vocabulary, and examples throughout the Arena. You can switch at any time.
      </p>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Practitioner */}
        <Link href="/learn?track=practitioner" className="group">
          <div className="h-full rounded-2xl border-2 border-transparent bg-indigo-50 p-8 transition-all group-hover:border-indigo-300 group-hover:shadow-md">
            <div className="mb-4 text-3xl">⚙️</div>
            <h2 className="mb-2 text-xl font-bold text-indigo-900">Practitioner</h2>
            <p className="mb-6 text-sm text-indigo-700">
              Technical depth — code examples, JSON schemas, architecture patterns.
              For engineers, architects, and ML practitioners.
            </p>
            <ul className="space-y-1 text-xs text-indigo-600">
              <li>✓ JSON Schema tool definitions</li>
              <li>✓ Code anatomy of LLM agents</li>
              <li>✓ Architecture pattern deep-dives</li>
              <li>✓ Agent Architect certificate</li>
            </ul>
          </div>
        </Link>

        {/* Strategist */}
        <Link href="/learn?track=strategist" className="group">
          <div className="h-full rounded-2xl border-2 border-transparent bg-emerald-50 p-8 transition-all group-hover:border-emerald-300 group-hover:shadow-md">
            <div className="mb-4 text-3xl">🗺️</div>
            <h2 className="mb-2 text-xl font-bold text-emerald-900">Strategist</h2>
            <p className="mb-6 text-sm text-emerald-700">
              Conceptual clarity — visual diagrams, business analogies, plain language.
              For PMs, domain experts, and researchers.
            </p>
            <ul className="space-y-1 text-xs text-emerald-600">
              <li>✓ Plain-language tool tables</li>
              <li>✓ Real-world analogies for every concept</li>
              <li>✓ Visual-first diagrams</li>
              <li>✓ AI System Strategist certificate</li>
            </ul>
          </div>
        </Link>
      </div>

      <p className="mt-10 text-sm text-zinc-400">
        Not sure?{" "}
        <Link href="/learn?track=practitioner" className="text-indigo-500 hover:underline">
          Start with Practitioner
        </Link>{" "}
        — you can always switch.
      </p>
    </div>
  );
}

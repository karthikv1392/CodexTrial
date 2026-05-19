"use client";

import { useState, useRef } from "react";

interface Props {
  moduleId: number;
  activityName: string;
  useCaseId: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

const MODULE_NAMES: Record<number, string> = {
  1: "Module 1: Introduction",
  2: "Module 2: Domain-Driven Design",
  3: "Module 3: Cohesion & Coupling",
  4: "Module 4: Autonomy Spectrum",
  5: "Module 5: Memory Architecture",
  6: "Module 6: Tool Design",
  7: "Module 7: Orchestration",
  8: "Module 8: Capstone Review",
};

export function CoachPanel({ moduleId, activityName, useCaseId }: Props) {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "I'm your AI Coach. I won't give you the answers — but I'll ask the right questions. What feels uncertain about your current design?",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const send = async () => {
    const text = draft.trim();
    if (!text || loading) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setDraft("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          context: {
            moduleName: MODULE_NAMES[moduleId] ?? `Module ${moduleId}`,
            activityName,
            track: "practitioner",
            designStateSummary: `Working on ${activityName} for use case: ${useCaseId}`,
            validationErrors: [],
          },
        }),
      });

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let reply = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          reply += decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((m, i) => i === prev.length - 1 ? { ...m, content: reply } : m)
          );
          bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "What aspect of your current design are you most uncertain about?" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex w-8 shrink-0 items-center justify-center border-l border-zinc-200 bg-zinc-50 text-xs text-zinc-400 hover:bg-zinc-100 transition-colors"
        title="Open AI Coach"
      >
        <span style={{ writingMode: "vertical-rl" }}>AI Coach</span>
      </button>
    );
  }

  return (
    <div className="flex w-64 shrink-0 flex-col border-l border-zinc-200 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-zinc-900">AI Coach</p>
          <p className="text-xs text-zinc-400">Socratic guide</p>
        </div>
        <button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-zinc-600 text-lg leading-none">
          ×
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-xl px-3 py-2 text-sm ${
              m.role === "assistant"
                ? "bg-indigo-50 text-indigo-900"
                : "bg-zinc-100 text-zinc-800 ml-4"
            }`}
          >
            {m.content || <span className="animate-pulse text-zinc-400">…</span>}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-zinc-200 p-3">
        <div className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), send())}
            placeholder="Ask a question..."
            disabled={loading}
            className="flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 disabled:opacity-50"
          />
          <button
            onClick={send}
            disabled={loading || !draft.trim()}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-40 transition-colors"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

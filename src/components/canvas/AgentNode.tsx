"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { useState } from "react";

interface AgentNodeData {
  name: string;
  responsibility: string;
  inputs: string[];
  outputs: string[];
  [key: string]: unknown;
}

export function AgentNode({ data, selected }: NodeProps) {
  const d = data as AgentNodeData;
  const [name, setName] = useState(d.name);
  const [responsibility, setResponsibility] = useState(d.responsibility);

  const tooLong = responsibility.split(".").filter(Boolean).length > 1;

  return (
    <div
      className={`min-w-[200px] rounded-xl border-2 bg-white shadow-sm transition-all ${
        selected ? "border-indigo-500 shadow-indigo-100" : "border-zinc-200"
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-indigo-500" />

      {/* Header */}
      <div className="rounded-t-xl bg-indigo-50 px-3 py-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-transparent text-sm font-bold text-indigo-900 outline-none placeholder:text-indigo-300"
          placeholder="Agent name"
        />
      </div>

      {/* Body */}
      <div className="p-3">
        <textarea
          value={responsibility}
          onChange={(e) => setResponsibility(e.target.value)}
          rows={2}
          placeholder="One-sentence responsibility..."
          className={`w-full resize-none rounded-md border px-2 py-1.5 text-xs outline-none focus:ring-1 ${
            tooLong
              ? "border-rose-300 bg-rose-50 focus:ring-rose-300"
              : "border-zinc-200 focus:border-indigo-300 focus:ring-indigo-200"
          }`}
        />
        {tooLong && (
          <p className="mt-1 text-xs text-rose-600">Keep to one sentence.</p>
        )}
      </div>

      <Handle type="source" position={Position.Right} className="!bg-indigo-500" />
    </div>
  );
}

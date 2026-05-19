"use client";

import { useCallback, useState } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Node,
  type Edge,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AgentNode } from "./AgentNode";

const NODE_TYPES = { agentNode: AgentNode };

interface Props {
  agentHints?: string[];
  showOrchestrationEdges?: boolean;
}

function buildInitialNodes(hints: string[]): Node[] {
  return hints.map((name, i) => ({
    id: `agent-${i}`,
    type: "agentNode",
    position: { x: 80 + (i % 3) * 260, y: 80 + Math.floor(i / 3) * 180 },
    data: { name, responsibility: "", inputs: [], outputs: [] },
  }));
}

export function AgentCanvas({ agentHints = [], showOrchestrationEdges = false }: Props) {
  const [nodes, setNodes, onNodesChange] = useNodesState(buildInitialNodes(agentHints));
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, label: "message", animated: showOrchestrationEdges }, eds)),
    [setEdges, showOrchestrationEdges]
  );

  const addAgent = () => {
    const id = `agent-${Date.now()}`;
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: "agentNode",
        position: { x: 80 + (nds.length % 3) * 260, y: 80 + Math.floor(nds.length / 3) * 180 },
        data: { name: "New Agent", responsibility: "", inputs: [], outputs: [] },
      },
    ]);
  };

  return (
    <div className="relative h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={NODE_TYPES}
        fitView
        className="bg-zinc-50"
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#e4e4e7" />
        <Controls />
        <MiniMap nodeColor="#6366f1" maskColor="rgba(255,255,255,0.7)" />
      </ReactFlow>
      <button
        onClick={addAgent}
        className="absolute bottom-4 left-4 z-10 rounded-lg bg-white border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm hover:bg-zinc-50"
      >
        + Add Agent
      </button>
    </div>
  );
}

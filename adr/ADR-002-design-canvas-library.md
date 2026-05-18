# ADR-002: Interactive Design Canvas Library — React Flow

**Status:** Accepted  
**Date:** 2026-05-18  
**Deciders:** Platform Architecture Team

---

## Context

Three Arena activities require a node-edge visual canvas:

- **Module 3** — Agent definition cards connected by communication edges
- **Module 5** — Memory type nodes connected to agent nodes
- **Module 7** — Multi-agent orchestration diagram

Requirements for the canvas:
- Draggable, resizable nodes with custom appearance per type (agent, memory, tool, event)
- Directed edge drawing initiated by the user (click and drag from a node handle)
- Edge labels to describe the message or event flowing between nodes
- Zoom and pan with a mini-map for large diagrams
- Undo / redo
- Programmatic layout (auto-arrange) as an option
- Export to SVG / PNG
- Keyboard accessible (WCAG 2.1 AA)
- Works inside a Next.js Client Component

---

## Decision

Use **React Flow** (v12, `@xyflow/react`) as the canvas rendering library.

Custom node types will be built as React components registered with React Flow's `nodeTypes` prop. This allows full control over node appearance, form fields within nodes (e.g., agent name, responsibility), and validation states.

The canvas state (nodes, edges, their data) will be managed in React state, auto-serialised to JSON, and persisted to the backend on each change via a debounced save call.

---

## Consequences

**Positive:**
- React Flow is actively maintained, has a large community, and is the de-facto standard for node-edge UIs in React.
- Custom node types mean the canvas can embed the Card Palette forms directly inside nodes — no separate panel needed.
- Built-in support for mini-map, background grid, zoom controls, and connection validation callbacks.
- SVG-based rendering; export is straightforward.
- MIT licensed (free for commercial use with attribution).

**Negative / Trade-offs:**
- React Flow's performance degrades above ~500 nodes; the Arena's use cases will stay well below this limit (typically 5–15 agents), so this is not a concern in v1.
- WCAG keyboard operability for node-edge canvases requires additional custom implementation (React Flow provides focus management hooks but not full keyboard graph traversal out of the box).
- Must be wrapped in a `"use client"` boundary — incompatible with React Server Components directly.

**Rejected alternatives:**
- **Miro embed** — requires a third-party account per user; no programmatic control over validation or feedback; data leaves the platform.
- **D3.js** — full control but high implementation cost; not designed for interactive editing.
- **Konva / Fabric.js** — canvas-based (not SVG); poor accessibility; not component-friendly.
- **Custom SVG** — maximum control; prohibitive build time for v1.

// Versioned JSON schema for a learner's complete agent system design.
// One document per Arena session — built incrementally across all 7 activities.

export type LearnerTrack = "practitioner" | "strategist";
export type AutonomyZone = "deterministic" | "hybrid" | "autonomous";
export type ToolCategory =
  | "data_retrieval"
  | "action"
  | "computation"
  | "orchestration"
  | "human_in_the_loop";
export type MemoryType =
  | "in_context"
  | "episodic"
  | "semantic"
  | "procedural"
  | "long_term_declarative";
export type OrchestrationPattern =
  | "sequential_pipeline"
  | "parallel_fanout"
  | "hierarchical"
  | "peer_to_peer";

// ─── Module 1 ─────────────────────────────────────────────────────────────────

export interface UseCaseFraming {
  userGoal: string;
  thingsToPerceive: string[];
  actionsRequired: string[];
}

// ─── Module 2: Domain Map ──────────────────────────────────────────────────────

export interface BoundedContext {
  name: string;
  entities: string[];
  actions: string[];
}

export interface DomainMap {
  entities: string[];
  actions: string[];
  domainEvents: string[];
  boundedContexts: BoundedContext[];
}

// ─── Module 3: Agent Cards ─────────────────────────────────────────────────────

export interface AgentPosition {
  x: number;
  y: number;
}

export interface AgentCard {
  id: string;
  name: string;
  responsibility: string;
  boundedContextRef: string;
  inputs: string[];
  outputs: string[];
  antiScope: string[];
  position: AgentPosition;
}

export interface AgentEdge {
  id: string;
  from: string;
  to: string;
  label: string;
}

export interface AgentDesign {
  agents: AgentCard[];
  edges: AgentEdge[];
}

// ─── Module 4: Autonomy Classifications ───────────────────────────────────────

export interface AutonomyClassification {
  subTask: string;
  autonomyScore: number; // 0–100
  zone: AutonomyZone;
  justification: string;
}

// ─── Module 5: Memory Architecture ────────────────────────────────────────────

export interface AgentMemoryAssignment {
  agentId: string;
  memoryTypes: MemoryType[];
  justification: string;
}

export interface SharedMemoryContract {
  between: string[]; // agent IDs
  sharedStore: string;
  accessPattern: string;
}

export interface MemoryArchitecture {
  agentMemory: AgentMemoryAssignment[];
  sharedMemoryContracts: SharedMemoryContract[];
}

// ─── Module 6: Tool Specifications ────────────────────────────────────────────

export interface ToolParameter {
  type: string;
  required: boolean;
  description?: string;
}

export interface ToolErrorCase {
  code: string;
  description: string;
}

export interface ToolSpec {
  id: string;
  name: string; // verb_noun format
  agentId: string;
  category: ToolCategory;
  description: string;
  inputSchema: Record<string, ToolParameter>;
  outputSchema: Record<string, ToolParameter>;
  errorCases: ToolErrorCase[];
}

// ─── Module 7: Orchestration ──────────────────────────────────────────────────

export interface OrchestrationEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  messageSchema?: Record<string, string>;
}

export interface Orchestration {
  pattern: OrchestrationPattern;
  patternJustification: string;
  edges: OrchestrationEdge[];
}

// ─── Full Session Design Document ─────────────────────────────────────────────

export interface AgentSystemDesign {
  schemaVersion: "1.0";
  sessionId: string;
  useCaseId: string;
  track: LearnerTrack;
  createdAt: string;
  updatedAt: string;
  useCaseFraming?: UseCaseFraming;
  domainMap?: DomainMap;
  agentDesign?: AgentDesign;
  autonomyClassifications?: AutonomyClassification[];
  memoryArchitecture?: MemoryArchitecture;
  tools?: ToolSpec[];
  orchestration?: Orchestration;
}

// ─── Evaluation Rubric ────────────────────────────────────────────────────────

export interface RubricScore {
  criterion: string;
  score: number; // 0–100
  feedback: string;
  actionableSteps: string[];
  moduleLink: string; // route to revisit
}

export interface DesignEvaluation {
  sessionId: string;
  overallScores: RubricScore[];
  evaluatedAt: string;
}

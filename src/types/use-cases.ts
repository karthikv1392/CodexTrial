export type UseCaseComplexity = "beginner" | "intermediate" | "advanced";
export type UseCaseIndustry =
  | "healthcare"
  | "finance"
  | "logistics"
  | "education"
  | "customer_service"
  | "software";

export interface UseCase {
  id: string;
  title: string;
  description: string;
  industry: UseCaseIndustry;
  complexity: UseCaseComplexity;
  estimatedMinutes: number;
  agentHints: string[]; // brief list of agents that will likely emerge
  learningFocus: string; // what design skill this use case emphasises
}

export const USE_CASES: UseCase[] = [
  // Beginner
  {
    id: "customer-support-triage",
    title: "Customer Support Triage Bot",
    description:
      "A system that receives inbound customer messages, classifies their intent, routes them to the right team, and drafts an initial response.",
    industry: "customer_service",
    complexity: "beginner",
    estimatedMinutes: 30,
    agentHints: ["Classifier Agent", "Router Agent", "Response Drafter Agent"],
    learningFocus: "Clear agent boundaries and sequential orchestration",
  },
  {
    id: "recipe-recommendation",
    title: "Recipe Recommendation Assistant",
    description:
      "A system that takes a user's dietary preferences and available ingredients and recommends personalised recipes with shopping lists.",
    industry: "education",
    complexity: "beginner",
    estimatedMinutes: 25,
    agentHints: ["Preference Agent", "Recipe Search Agent", "Shopping List Agent"],
    learningFocus: "Memory architecture and tool design",
  },
  {
    id: "meeting-summariser",
    title: "Meeting Summariser",
    description:
      "A system that processes meeting transcripts, extracts action items, assigns owners, and sends summaries to the right people.",
    industry: "software",
    complexity: "beginner",
    estimatedMinutes: 25,
    agentHints: ["Transcript Parser Agent", "Action Extractor Agent", "Notification Agent"],
    learningFocus: "Autonomy classification — what needs AI vs. deterministic logic",
  },
  // Intermediate
  {
    id: "healthcare-appointment-scheduling",
    title: "Healthcare Appointment Scheduling",
    description:
      "A system that allows patients to book, reschedule, and cancel appointments, handles doctor availability, and sends reminders.",
    industry: "healthcare",
    complexity: "intermediate",
    estimatedMinutes: 50,
    agentHints: [
      "Patient Request Agent",
      "Availability Agent",
      "Booking Agent",
      "Reminder Agent",
    ],
    learningFocus: "Domain-driven design and bounded contexts",
  },
  {
    id: "ecommerce-returns",
    title: "E-Commerce Returns Handling",
    description:
      "A system that processes return requests, validates eligibility, arranges collection, and triggers refunds.",
    industry: "logistics",
    complexity: "intermediate",
    estimatedMinutes: 45,
    agentHints: ["Eligibility Agent", "Collection Agent", "Refund Agent", "Notification Agent"],
    learningFocus: "Human-in-the-loop tools and high-stakes determinism",
  },
  {
    id: "code-review-assistant",
    title: "Code Review Assistant",
    description:
      "A system that analyses pull requests for code quality, security issues, and style violations, and posts structured review comments.",
    industry: "software",
    complexity: "intermediate",
    estimatedMinutes: 45,
    agentHints: ["Code Analyser Agent", "Security Scanner Agent", "Review Comment Agent"],
    learningFocus: "Tool granularity and orchestration patterns",
  },
  // Advanced
  {
    id: "financial-fraud-detection",
    title: "Financial Fraud Detection",
    description:
      "A system that monitors transactions in real time, detects anomalies, escalates suspicious activity for human review, and triggers account actions.",
    industry: "finance",
    complexity: "advanced",
    estimatedMinutes: 75,
    agentHints: [
      "Transaction Monitor Agent",
      "Anomaly Detector Agent",
      "Risk Scorer Agent",
      "Escalation Agent",
      "Action Agent",
    ],
    learningFocus: "Autonomy under high-stakes conditions and memory architecture",
  },
  {
    id: "clinical-trial-matching",
    title: "Clinical Trial Matching",
    description:
      "A system that matches patients to eligible clinical trials based on their medical history, current medications, and trial eligibility criteria.",
    industry: "healthcare",
    complexity: "advanced",
    estimatedMinutes: 80,
    agentHints: [
      "Patient Profile Agent",
      "Trial Eligibility Agent",
      "Matching Agent",
      "Consent Agent",
    ],
    learningFocus: "Semantic memory, DDD bounded contexts, and safety guardrails",
  },
  {
    id: "supply-chain-disruption",
    title: "Supply Chain Disruption Response",
    description:
      "A system that detects supply chain disruptions, evaluates impact across the supplier network, proposes re-routing options, and coordinates responses.",
    industry: "logistics",
    complexity: "advanced",
    estimatedMinutes: 90,
    agentHints: [
      "Disruption Monitor Agent",
      "Impact Assessment Agent",
      "Re-routing Agent",
      "Supplier Communication Agent",
      "Orchestrator Agent",
    ],
    learningFocus: "Hierarchical orchestration and multi-agent coordination",
  },
];

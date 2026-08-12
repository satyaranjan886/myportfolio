import type { ArchitectureNode } from "@/types";

/**
 * Generalized production architecture showcase (not tied to a specific client project).
 */
export const generalizedArchitecture: ArchitectureNode[] = [
  {
    id: "client",
    label: "Client",
    description: "Web and mobile clients that consume the API layer.",
    parentId: null,
  },
  {
    id: "web",
    label: "Web",
    description: "Next.js / React interfaces for product and admin surfaces.",
    parentId: "client",
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Flutter clients when a mobile experience is required.",
    parentId: "client",
  },
  {
    id: "api",
    label: "API Layer · FastAPI",
    description: "Authenticated APIs, domain logic, and integration boundaries.",
    parentId: "client",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    description: "Primary relational data store.",
    parentId: "api",
  },
  {
    id: "redis",
    label: "Redis",
    description: "Caching, queues, and temporary state.",
    parentId: "api",
  },
  {
    id: "ai",
    label: "AI Layer",
    description: "LLM-powered workflows and retrieval systems.",
    parentId: "api",
  },
  {
    id: "workers",
    label: "Workers",
    description: "Background jobs for async and long-running work.",
    parentId: "redis",
  },
  {
    id: "llm-rag",
    label: "LLM / RAG",
    description: "Model calls, embeddings, and retrieval pipelines.",
    parentId: "ai",
  },
  {
    id: "cloud",
    label: "Cloud / Docker",
    description: "Containerized deployment on cloud infrastructure.",
    parentId: "api",
  },
];

export function getGeneralizedArchitecture(): ArchitectureNode[] {
  return generalizedArchitecture;
}

/**
 * Visual lanes for the homepage architecture showcase.
 * Node ids must exist in generalizedArchitecture.
 */
export const architectureLanes: Array<{
  id: string;
  label: string;
  nodeIds: string[];
}> = [
  { id: "clients", label: "Clients", nodeIds: ["client"] },
  { id: "surfaces", label: "Surfaces", nodeIds: ["web", "mobile"] },
  { id: "api", label: "API", nodeIds: ["api"] },
  {
    id: "data-ai",
    label: "Data & AI",
    nodeIds: ["postgres", "redis", "ai"],
  },
  {
    id: "runtime",
    label: "Runtime",
    nodeIds: ["workers", "llm-rag"],
  },
  { id: "infra", label: "Infrastructure", nodeIds: ["cloud"] },
];

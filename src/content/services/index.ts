import type { Service } from "@/types";

/**
 * Freelance / consulting services.
 * Capability offerings — do not overpromise delivery claims.
 */
export const services: Service[] = [
  {
    id: "ai-llm",
    title: "AI / LLM Development",
    summary:
      "Design and integrate LLM-powered features into real products with clear boundaries and reliable workflows.",
    offerings: [
      "AI integrations",
      "LLM applications",
      "RAG systems",
      "AI agents",
      "Prompt engineering",
      "AI automation",
    ],
    icon: "sparkles",
  },
  {
    id: "backend",
    title: "Backend Development",
    summary:
      "Build APIs and data layers that stay fast, observable, and maintainable as products grow.",
    offerings: [
      "FastAPI",
      "Django",
      "REST APIs",
      "PostgreSQL",
      "Redis",
      "Background processing",
    ],
    icon: "server",
  },
  {
    id: "saas",
    title: "SaaS Development",
    summary:
      "Ship SaaS foundations: tenancy, auth, dashboards, billing hooks, and admin workflows.",
    offerings: [
      "Multi-tenant platforms",
      "Authentication",
      "Dashboards",
      "Payments",
      "Admin systems",
    ],
    icon: "layout",
  },
  {
    id: "full-stack",
    title: "Full-Stack Development",
    summary:
      "Connect polished Next.js/React frontends to solid Python APIs and database architecture.",
    offerings: [
      "Next.js",
      "React",
      "Python APIs",
      "Database architecture",
    ],
    icon: "layers",
  },
  {
    id: "mobile",
    title: "Mobile Development",
    summary:
      "Build cross-platform mobile experiences with Flutter when the product needs a native-feeling client.",
    offerings: ["Flutter", "iOS", "Android"],
    icon: "smartphone",
  },
];

export function getAllServices(): Service[] {
  return services;
}

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

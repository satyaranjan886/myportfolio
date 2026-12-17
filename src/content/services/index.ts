import type { Service, WorkingWithMe } from "@/types";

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

/**
 * Step 4d — "Working with me": how an engagement runs, what makes a
 * good brief, and the response commitment. Edit copy here.
 */
export const workingWithMe: WorkingWithMe = {
  title: "Working with me",
  introduction:
    "Every engagement runs the same way: understand the problem first, scope it clearly, build it well, and hand off something your team can operate. No surprises, no overpromised outcomes.",
  process: [
    {
      step: "Discover",
      line: "A short call or written brief: the problem, your constraints, and what done looks like.",
    },
    {
      step: "Scope",
      line: "A concrete plan — architecture, milestones, and where risk lives — before any building starts.",
    },
    {
      step: "Build",
      line: "Incremental, reviewable delivery: you see working software early and often, not at the end.",
    },
    {
      step: "Handoff",
      line: "Documentation and a clean codebase your team can run and extend after I'm gone.",
    },
  ],
  brief: [
    "The problem — what's broken, missing, or slow today.",
    "Constraints — timeline, budget range, and any fixed technical choices.",
    "What done looks like — the measurable or observable outcome you're aiming for.",
    "Context — who uses it, what it's integrated with, and what you've tried.",
  ],
  responseCommitment:
    "I reply to every inquiry within 24 hours with the best next step — a scoping call, a written plan, or a direct no if it's not a fit.",
};

export function getWorkingWithMe(): WorkingWithMe {
  return workingWithMe;
}

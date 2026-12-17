import type { HomeContent } from "@/types";

/**
 * Home-page content — edit here, not in components.
 *
 * Verified metrics only: "6 yrs in production" and the "14% efficiency gain"
 * (Itaims role) are the only confirmed numbers. Per the no-fabrication rule,
 * lines without supplied data are DELETED rather than shown as placeholders.
 * To add a third metric later, append a real one to hero.metrics /
 * proof.metrics below (a render guard drops any value still containing
 * "{{", so tokens can never reach visitors).
 */
export const home: HomeContent = {
  hero: {
    eyebrow: "OPEN FOR SELECT FREELANCE PROJECTS — 2026",
    name: "Satyaranjan Swain",
    valueProp: "I build production AI and web systems in Python & React.",
    // Verified: 6 years; 14% efficiency gain (Itaims).
    metrics: [
      { value: "6 yrs", label: "in production" },
      { value: "14%", label: "efficiency gain at Itaims" },
    ],
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Download résumé", href: "/resume/resume.pdf" },
  },

  // 4 capability clusters (kept short; the full long-tail list stays on /about).
  coreStack: {
    label: "Core stack",
    clusters: [
      { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Flutter"] },
      { label: "Backend & APIs", items: ["Python", "Django", "FastAPI", "REST", "Celery"] },
      {
        label: "Data & Cloud",
        items: ["PostgreSQL", "Redis", "MongoDB", "AWS · Azure · GCP", "Docker"],
      },
      {
        label: "AI",
        items: ["RAG", "LLM integrations", "TensorFlow", "Stable Diffusion"],
      },
    ],
  },

  featuredWork: {
    label: "Featured work",
    eyebrow: "Selected projects",
    description:
      "Impact-first, from the production systems I've shipped. Client details under NDA.",
    // One-sentence outcomes, derived from the verified project narratives
    // (src/content/projects/narratives.ts) — qualitative, no invented
    // metrics. Swap any line for a supplied number when available.
    outcomes: {
      "real-time-video-streaming-with-wowza-and-python":
        "Live and recorded streams now serve authenticated users in production on AWS — with recording, storage, and health monitoring built in.",
      "text-to-image-generator-using-generative-ai":
        "Prompt-to-image generation is live in production: FastAPI orchestrates Stable Diffusion and DALL·E with JWT auth and S3-backed storage.",
      "machine-vault-security-management-system":
        "A secure SaaS in production: encrypted vault data, role-based access, automated CI/CD to AWS and Azure, real-time monitoring.",
      "web-application-development-for-wind-turbine-performance-prediction":
        "In daily use for predicting turbine performance — model-driven analytics operators rely on for optimization.",
      "ai-bill-system":
        "Invoices are generated and optimized automatically: TensorFlow models over real billing data with payment-gateway integration.",
    },
  },

  services: {
    label: "Services",
    description:
      "What I help with — scoped to the problem, not overpromised. Full detail on the services page.",
    linkLabel: "All services",
    linkHref: "/services",
    // 5 tiles, one sentence + 3–4 chips each (from /services content).
    tiles: [
      {
        id: "ai-llm",
        title: "AI / LLM",
        blurb:
          "LLM-powered features with clear boundaries and reliable workflows.",
        chips: ["RAG systems", "LLM apps", "AI agents", "Prompt engineering"],
        icon: "sparkles",
      },
      {
        id: "backend",
        title: "Backend",
        blurb:
          "APIs and data layers that stay fast, observable, and maintainable.",
        chips: ["FastAPI", "Django", "REST APIs", "PostgreSQL"],
        icon: "server",
      },
      {
        id: "saas",
        title: "SaaS",
        blurb:
          "SaaS foundations: tenancy, auth, dashboards, and billing hooks.",
        chips: ["Multi-tenant", "Auth", "Dashboards", "Payments"],
        icon: "layout",
      },
      {
        id: "full-stack",
        title: "Full-stack",
        blurb:
          "Polished React frontends wired to solid Python APIs and data models.",
        chips: ["Next.js", "React", "Python APIs", "Data modeling"],
        icon: "layers",
      },
      {
        id: "mobile",
        title: "Mobile",
        blurb:
          "Cross-platform Flutter experiences when the product needs a native app.",
        chips: ["Flutter", "iOS", "Android"],
        icon: "smartphone",
      },
    ],
  },

  proof: {
    label: "Proof",
    // Honest copy — the numbers above are verified from shipped work; no
    // invented stats. Add real testimonials here when you have them.
    description:
      "These numbers come from shipped, production work — no invented stats. Client and team quotes will appear here once supplied.",
    metrics: [
      { value: "6", label: "years in production" },
      { value: "14%", label: "efficiency gain (Itaims)" },
    ],
    // Empty until real quotes are supplied — the section shows the
    // description block above instead of placeholder text.
    testimonials: [],
  },

  howIWork: {
    label: "How I work",
    steps: [
      { n: "01", title: "Discover", line: "Understand the product constraint and what done looks like." },
      { n: "02", title: "Scope", line: "Define clear API and data boundaries, risks, and a build plan." },
      { n: "03", title: "Build", line: "Ship maintainable systems, automating where it reduces risk." },
      { n: "04", title: "Handoff", line: "Document and hand off so the team can operate it after delivery." },
    ],
  },

  contact: {
    title: "Have a project in mind?",
    line: "Share the problem, constraints, and what done looks like — I reply within 24 hours.",
    primary: { label: "Start a project", href: "/contact" },
  },
};

export function getHomeContent(): HomeContent {
  return home;
}

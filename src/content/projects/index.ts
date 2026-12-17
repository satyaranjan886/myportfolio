import type { ArchitectureNode, Project } from "@/types";
import { assetPaths } from "@/lib/assets";
import {
  resumeProjects,
  type ResumeProjectSource,
} from "@/content/projects/resume-projects";
import { getProjectNarrativeContent } from "@/content/projects/narratives";

const NDA_ACCESS_MESSAGE =
  "This project was developed for a private client and is covered by a confidentiality agreement (NDA). Source code, production URLs, screenshots, and client-specific details cannot be publicly shared.";

function buildGeneralizedArchitecture(technologies: string[]): ArchitectureNode[] {
  const hasAi = technologies.some((tech) =>
    /ai|llm|tensorflow|opencv|yolo|dall·e|diffusion/i.test(tech),
  );
  const hasQueue = technologies.some((tech) => /celery|redis/i.test(tech));

  const nodes: ArchitectureNode[] = [
    {
      id: "users",
      label: "Users",
      description: "Web or mobile clients interacting with the platform.",
      parentId: null,
    },
    {
      id: "api",
      label: "Backend API",
      description: "Application services, business logic, and request handling.",
      parentId: "users",
    },
    {
      id: "db",
      label: "PostgreSQL / Relational DB",
      description: "Durable storage for domain and transaction data.",
      parentId: "api",
    },
    {
      id: "cache",
      label: "Cache / Session Layer",
      description: "Short-lived state, caching, and request acceleration.",
      parentId: "api",
    },
  ];

  if (hasQueue) {
    nodes.push({
      id: "jobs",
      label: "Background Jobs",
      description: "Async processing for long-running workflows.",
      parentId: "api",
    });
  }

  if (hasAi) {
    nodes.push({
      id: "ai",
      label: "AI / ML Layer",
      description: "Model inference, computer vision, or generative workflows.",
      parentId: "api",
    });
  }

  return nodes;
}

function mapResumeProject(source: ResumeProjectSource): Project {
  const shortDescription = `${source.role} (${source.duration}). Built with ${source.technologies.slice(0, 4).join(", ")}${source.technologies.length > 4 ? ", and more" : ""}.`;

  // Step 4 proof layer: structured narrative + outcome-first case-study
  // summary, both editable in src/content/projects/narratives.ts.
  const narrativeContent = getProjectNarrativeContent(source.slug);

  return {
    slug: source.slug,
    name: source.name,
    shortDescription,
    role: source.role,
    // `problem` stays as a data slot (never rendered as "Project scope:"
    // boilerplate) — the narrative carries the real context/challenge.
    problem: source.responsibilities[0] ?? "",
    solution: source.responsibilities[0],
    features: source.responsibilities,
    contributions: source.responsibilities,
    category: source.categories,
    type: source.type,
    status: "shipped",
    technologies: source.technologies,
    access: {
      type: source.accessType ?? "nda",
      githubUrl: source.githubUrl,
      liveUrl: source.liveUrl,
      contactEnabled: (source.accessType ?? "nda") !== "public",
      accessMessage: source.accessMessage ?? NDA_ACCESS_MESSAGE,
    },
    links: {},
    image: {
      src: assetPaths.images.projects.placeholder,
      alt: `${source.name} — project placeholder visual`,
    },
    featured: source.featured,
    contentStatus: "final",
    overview: narrativeContent?.narrative.context ??
      `${source.name}. Duration: ${source.duration}. Role: ${source.role}.`,
    implementation: source.responsibilities.join(" "),
    architecture: buildGeneralizedArchitecture(source.technologies),
    narrative: narrativeContent?.narrative,
    caseStudySummary: narrativeContent?.caseStudySummary,
  };
}

/** Project catalog — mapped from resume.pdf via resume-projects.ts */
export const projects: Project[] = resumeProjects.map(mapResumeProject);

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

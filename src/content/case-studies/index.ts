import type { CaseStudy } from "@/types";
import { getFeaturedProjects, getProjectBySlug } from "@/content/projects";

/**
 * Case study index — links to featured resume projects with engineering detail on detail pages.
 */
export const caseStudies: CaseStudy[] = getFeaturedProjects().map((project) => ({
  slug: project.slug,
  projectSlug: project.slug,
  title: project.name,
  // Outcome-first impact summary (narratives.ts); fall back to the
  // data-driven shortDescription when none is authored yet.
  summary: project.caseStudySummary ?? project.shortDescription,
  contentStatus: "final" as const,
}));

export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudyProject(slug: string) {
  const study = getCaseStudyBySlug(slug);
  if (!study) return undefined;
  return getProjectBySlug(study.projectSlug);
}

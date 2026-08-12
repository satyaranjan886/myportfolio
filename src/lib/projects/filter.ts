import type { Project } from "@/types";
import type { ProjectFilterValue } from "@/components/projects/project-filters";
import { PROJECT_CATEGORIES } from "@/lib/constants";

export function buildProjectCounts(projects: Project[]) {
  const counts = {
    All: projects.length,
  } as Record<ProjectFilterValue, number>;

  for (const category of PROJECT_CATEGORIES) {
    counts[category] = projects.filter((project) =>
      project.category.includes(category),
    ).length;
  }

  return counts;
}

export function filterProjects(
  projects: Project[],
  filter: ProjectFilterValue,
): Project[] {
  if (filter === "All") return projects;
  return projects.filter((project) => project.category.includes(filter));
}

"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import {
  ProjectFilters,
  type ProjectFilterValue,
} from "@/components/projects/project-filters";
import {
  buildProjectCounts,
  filterProjects,
} from "@/lib/projects/filter";
import type { Project } from "@/types";

export function ProjectShowcase({
  projects,
  headingId,
}: {
  projects: Project[];
  headingId?: string;
}) {
  const [filter, setFilter] = useState<ProjectFilterValue>("All");
  const counts = useMemo(() => buildProjectCounts(projects), [projects]);

  const visible = useMemo(
    () => filterProjects(projects, filter),
    [filter, projects],
  );

  return (
    <div className="space-y-6">
      <ProjectFilters value={filter} onChange={setFilter} counts={counts} />

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? "" : "s"}
        {filter === "All" ? "" : ` in ${filter}`}.
      </p>

      {visible.length > 0 ? (
        <ul
          className="grid gap-5 lg:grid-cols-2"
          aria-labelledby={headingId}
        >
          {visible.map((project, index) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} priority={index < 2} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-[var(--ds-radius-lg)] border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}

import { describe, expect, it } from "vitest";
import {
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectSlugs,
} from "@/content/projects";

describe("project content helpers", () => {
  it("returns catalog entries with unique slugs", () => {
    const projects = getAllProjects();
    const slugs = getProjectSlugs();
    expect(projects.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("resolves projects by slug for detail routes", () => {
    const slug = getProjectSlugs()[0];
    expect(slug).toBeTruthy();
    const project = getProjectBySlug(slug!);
    expect(project?.slug).toBe(slug);
  });

  it("returns only featured projects for the home section", () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((project) => project.featured)).toBe(true);
  });
});

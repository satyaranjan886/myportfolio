import { describe, expect, it } from "vitest";
import type { Project } from "@/types";
import {
  buildProjectCounts,
  filterProjects,
} from "@/lib/projects/filter";

const sampleProjects: Project[] = [
  {
    slug: "ai-saas",
    name: "AI SaaS",
    shortDescription: "Sample",
    problem: "Problem",
    category: ["AI", "SaaS"],
    type: "SaaS",
    status: "example",
    access: { type: "nda", contactEnabled: true },
    technologies: ["Python"],
    links: {},
    featured: true,
    contentStatus: "PROJECT_CONTENT_TODO",
  },
  {
    slug: "api-platform",
    name: "API Platform",
    shortDescription: "Sample",
    problem: "Problem",
    category: ["Backend"],
    type: "Backend",
    status: "example",
    access: { type: "nda", contactEnabled: true },
    technologies: ["Django"],
    links: {},
    featured: false,
    contentStatus: "PROJECT_CONTENT_TODO",
  },
];

describe("filterProjects", () => {
  it("returns all projects for the All filter", () => {
    expect(filterProjects(sampleProjects, "All")).toHaveLength(2);
  });

  it("filters projects by category", () => {
    const aiProjects = filterProjects(sampleProjects, "AI");
    expect(aiProjects).toHaveLength(1);
    expect(aiProjects[0]?.slug).toBe("ai-saas");
  });
});

describe("buildProjectCounts", () => {
  it("counts total and per-category projects", () => {
    const counts = buildProjectCounts(sampleProjects);
    expect(counts.All).toBe(2);
    expect(counts.AI).toBe(1);
    expect(counts.Backend).toBe(1);
    expect(counts.Mobile).toBe(0);
  });
});

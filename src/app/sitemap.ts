import type { MetadataRoute } from "next";
import { getAllProjects } from "@/content/projects";
import { getSiteUrl } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

const STATIC_PATHS = [
  "",
  "/about",
  "/projects",
  "/case-studies",
  "/experience",
  "/services",
  "/resume",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path, base),
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = getAllProjects().map(
    (project) => ({
      url: absoluteUrl(`/projects/${project.slug}`, base),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  return [...staticEntries, ...projectEntries];
}

import type { OpenSourceRepo } from "@/types";

/**
 * Open-source / GitHub section data.
 * Manual configuration for v1. A future adapter can fetch GitHub and map into OpenSourceRepo.
 *
 * Example entry (uncomment and replace with real public repos only):
 * {
 *   name: "example-repo",
 *   description: "Short factual description.",
 *   url: "https://github.com/you/example-repo",
 *   language: "Python",
 *   stars: 0,
 *   topics: ["fastapi", "ai"],
 * }
 */
export const openSourceRepos: OpenSourceRepo[] = [
  {
    name: "CineMatch_AI",
    description:
      "Personalized movie discovery platform with hybrid AI recommendations — collaborative filtering, semantic search, Django API, and Next.js UI.",
    url: "https://github.com/satyaranjan886/CineMatch_AI",
    language: "Python",
    topics: ["ai", "recommendations", "django", "nextjs", "postgresql"],
  },
];

export function getOpenSourceRepos(): OpenSourceRepo[] {
  return openSourceRepos;
}

/** Extension point for a later GitHub API integration. */
export type OpenSourceDataSource = "manual" | "github-api";

export const openSourceConfig = {
  source: "manual" as OpenSourceDataSource,
  profileUrl: "https://github.com/satyaranjan886",
};

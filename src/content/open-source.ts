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
  // Add public repositories here when ready. Do not invent stars or private repos.
];

export function getOpenSourceRepos(): OpenSourceRepo[] {
  return openSourceRepos;
}

/** Extension point for a later GitHub API integration. */
export type OpenSourceDataSource = "manual" | "github-api";

export const openSourceConfig = {
  source: "manual" as OpenSourceDataSource,
  profileUrl: undefined as string | undefined,
};

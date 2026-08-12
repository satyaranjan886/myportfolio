import type { OpenSourceRepo } from "@/types";

/** Stable provider contract — UI never talks to GitHub directly. */
export interface OpenSourceProvider {
  readonly source: "manual" | "github-api";
  getRepos(): Promise<OpenSourceRepo[]> | OpenSourceRepo[];
  getProfileUrl(): string | undefined;
}

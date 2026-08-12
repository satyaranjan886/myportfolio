import {
  openSourceConfig,
  openSourceRepos,
} from "@/content/open-source";
import { site } from "@/content/site";
import type { OpenSourceProvider } from "@/lib/open-source/types";
import type { OpenSourceRepo } from "@/types";

/**
 * Manual content provider (v1).
 * Swap to a GitHub API provider later without changing OpenSource UI.
 */
export const manualOpenSourceProvider: OpenSourceProvider = {
  source: "manual",
  getRepos(): OpenSourceRepo[] {
    return openSourceRepos;
  },
  getProfileUrl() {
    return openSourceConfig.profileUrl ?? site.social.github;
  },
};

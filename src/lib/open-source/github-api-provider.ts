import type { OpenSourceProvider } from "@/lib/open-source/types";
import type { OpenSourceRepo } from "@/types";

/**
 * Placeholder GitHub API provider.
 * Implement server-side fetching later; keep mapping into OpenSourceRepo.
 * Never call this from the browser with a secret token.
 */
export const githubApiOpenSourceProvider: OpenSourceProvider = {
  source: "github-api",
  async getRepos(): Promise<OpenSourceRepo[]> {
    throw new Error(
      "GitHub API open-source provider is not implemented yet. Use the manual provider or add a server-side adapter.",
    );
  },
  getProfileUrl() {
    return undefined;
  },
};

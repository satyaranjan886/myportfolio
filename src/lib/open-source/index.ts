import { openSourceConfig } from "@/content/open-source";
import { githubApiOpenSourceProvider } from "@/lib/open-source/github-api-provider";
import { manualOpenSourceProvider } from "@/lib/open-source/manual-provider";
import type { OpenSourceProvider } from "@/lib/open-source/types";
import type { OpenSourceRepo } from "@/types";

export type { OpenSourceProvider } from "@/lib/open-source/types";

export function getOpenSourceProvider(): OpenSourceProvider {
  if (openSourceConfig.source === "github-api") {
    return githubApiOpenSourceProvider;
  }
  return manualOpenSourceProvider;
}

export async function loadOpenSourceRepos(): Promise<OpenSourceRepo[]> {
  const provider = getOpenSourceProvider();
  return Promise.resolve(provider.getRepos());
}

export function getOpenSourceProfileUrl(): string | undefined {
  return getOpenSourceProvider().getProfileUrl();
}

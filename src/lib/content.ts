import { site } from "@/content/site";
import { getTechnologies } from "@/content/skills";

/**
 * Unified read helpers for app code. Domain data lives in `src/content/`.
 */
export { getDisplayName, getSiteEmailHref } from "@/lib/site";

export function getSiteConfig() {
  return site;
}

export function getSiteTechnologies(): string[] {
  return getTechnologies();
}

export function isContentPending(value: string | undefined): boolean {
  return !value || value === "PROJECT_CONTENT_TODO";
}

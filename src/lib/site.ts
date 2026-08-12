import { site } from "@/content/site";
import { SITE_NAME_FALLBACK } from "@/lib/constants";

export function getDisplayName(): string {
  const envName = process.env.NEXT_PUBLIC_AUTHOR_NAME;
  if (envName && envName !== "PROJECT_CONTENT_TODO") return envName;

  if (site.name !== "PROJECT_CONTENT_TODO") return site.name;

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  if (siteName && siteName !== "Portfolio") return siteName;

  return SITE_NAME_FALLBACK;
}

export function getSiteEmailHref(): string | undefined {
  if (site.social.email) return `mailto:${site.social.email}`;
  if (site.email !== "PROJECT_CONTENT_TODO") return `mailto:${site.email}`;
  return undefined;
}

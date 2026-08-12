import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/metadata";
import { getDisplayName } from "@/lib/site";
import { absoluteUrl, isContentTodo } from "@/lib/utils";
import type { Project } from "@/types";

export type JsonLd = Record<string, unknown>;

function siteName(): string {
  const envName = process.env.NEXT_PUBLIC_SITE_NAME;
  if (envName && envName !== "Portfolio") return envName;
  if (site.name !== "PROJECT_CONTENT_TODO") return site.name;
  return getDisplayName();
}

/** Person schema — only fields backed by site content or env. */
export function buildPersonSchema(): JsonLd {
  const name = getDisplayName();
  const url = getSiteUrl();
  const sameAs = [site.social.github, site.social.linkedin].filter(
    (value): value is string => Boolean(value),
  );

  const schema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url,
    jobTitle: site.title,
    description: site.summary,
  };

  if (sameAs.length > 0) schema.sameAs = sameAs;

  if (site.email && site.email !== "PROJECT_CONTENT_TODO") {
    schema.email = site.email;
  }

  if (site.location) {
    schema.address = {
      "@type": "PostalAddress",
      addressLocality: site.location,
    };
  }

  return schema;
}

/** WebSite schema for the portfolio root. */
export function buildWebSiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName(),
    url: getSiteUrl(),
    description: site.seo.defaultDescription,
    inLanguage: "en",
  };
}

/** Skip example / TODO projects — no fabricated structured claims. */
export function isProjectSchemaEligible(project: Project): boolean {
  return project.status !== "example" && !isContentTodo(project.contentStatus);
}

/** SoftwareApplication schema for real shipped projects only. */
export function buildProjectSchema(project: Project): JsonLd {
  const pageUrl = absoluteUrl(`/projects/${project.slug}`, getSiteUrl());

  const schema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.shortDescription,
    url: pageUrl,
    applicationCategory: project.type,
  };

  if (project.technologies.length > 0) {
    schema.keywords = project.technologies.join(", ");
  }

  if (project.links.live) {
    schema.sameAs = project.links.live;
  }

  if (project.links.github) {
    schema.codeRepository = project.links.github;
  }

  return schema;
}

export function buildGlobalSchemas(): JsonLd[] {
  return [buildPersonSchema(), buildWebSiteSchema()];
}

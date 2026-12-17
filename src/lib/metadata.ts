import type { Metadata } from "next";
import { getPageDescription } from "@/content/seo";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

function displayName(): string {
  const envName = process.env.NEXT_PUBLIC_AUTHOR_NAME;
  if (envName && envName !== "PROJECT_CONTENT_TODO") return envName;

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  if (siteName && siteName !== "Portfolio") return siteName;

  if (site.name !== "PROJECT_CONTENT_TODO") return site.name;

  return "Portfolio";
}

function siteBrandName(): string {
  const envName = process.env.NEXT_PUBLIC_SITE_NAME;
  if (envName && envName !== "Portfolio") return envName;
  if (site.name !== "PROJECT_CONTENT_TODO") return site.name;
  return displayName();
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}

export function resolveOgImageUrl(imagePath?: string): string | undefined {
  const path = imagePath ?? site.seo.ogImage;
  if (!path) return undefined;
  return absoluteUrl(path, getSiteUrl());
}

export function createPageMetadata({
  title,
  description,
  path = "",
  noIndex = false,
  ogImage,
}: {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  ogImage?: string;
} = {}): Metadata {
  const name = displayName();
  const brand = siteBrandName();
  const pageTitle = title
    ? site.seo.titleTemplate.replace("%s", title)
    : `${name} · ${site.title}`;
  // Centralized, per-route descriptions live in src/content/seo.ts — the
  // content model, so copy edits never touch page components. An explicit
  // `description` argument still wins (e.g. project detail pages).
  const pageDescription =
    description ?? getPageDescription(path) ?? site.seo.defaultDescription;
  const url = absoluteUrl(path, getSiteUrl());
  const imageUrl = resolveOgImageUrl(ogImage);

  const openGraph: Metadata["openGraph"] = {
    title: pageTitle,
    description: pageDescription,
    url,
    siteName: brand,
    locale: "en_US",
    type: "website",
  };

  const twitter: Metadata["twitter"] = imageUrl
    ? {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: [imageUrl],
      }
    : {
        card: "summary",
        title: pageTitle,
        description: pageDescription,
      };

  if (imageUrl) {
    openGraph.images = [
      { url: imageUrl, alt: site.seo.ogImageAlt ?? pageTitle },
    ];
  }

  return {
    metadataBase: getMetadataBase(),
    title: pageTitle,
    description: pageDescription,
    authors: [{ name }],
    creator: name,
    alternates: {
      canonical: url,
    },
    openGraph,
    twitter,
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

export function getRootMetadata(): Metadata {
  return createPageMetadata();
}

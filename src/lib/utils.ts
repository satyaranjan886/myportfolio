/**
 * Small className helper with Tailwind conflict resolution.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...values: ClassValue[]): string {
  return twMerge(clsx(values));
}

export function isContentTodo(status: string): boolean {
  return status === "PROJECT_CONTENT_TODO";
}

/** Owner/editor placeholder copy — must not render on the public site. */
export function isPlaceholderCopy(value: string | undefined): boolean {
  if (!value) return true;
  if (value === "PROJECT_CONTENT_TODO") return true;
  return value.startsWith("PROJECT_CONTENT_TODO");
}

export function filterDisplayList(items?: string[]): string[] {
  if (!items?.length) return [];
  return items.filter((item) => !isPlaceholderCopy(item));
}

export function absoluteUrl(path = "", baseUrl?: string): string {
  const base =
    baseUrl ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";
  const normalizedBase = base.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") return normalizedBase;
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Base path for the current deployment ("" for Vercel/root hosting,
 * "/myportfolio" on GitHub Pages).
 *
 * Next.js only auto-prefixes route links (`next/link`) and `next/image`.
 * Public-asset URLs used in raw `<a>`/`<img>` tags (resume PDF, og image)
 * must be prefixed manually — use this helper so they stay basePath-aware.
 *
 * Driven by NEXT_PUBLIC_BASE_PATH, which the GitHub Pages workflow sets to
 * match the basePath inferred in `next.config.ts`.
 */
export function getBasePath(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
  if (!raw) return "";
  return raw === "/" ? "" : raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

/** Prefix a site-rooted public asset path with the deployment base path. */
export function absoluteAssetPath(path: string): string {
  const base = getBasePath();
  if (!base) return path;
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

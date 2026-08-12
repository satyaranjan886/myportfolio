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

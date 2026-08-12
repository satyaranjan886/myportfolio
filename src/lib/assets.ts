/**
 * Public asset paths, dimensions, and conventions.
 * Drop files under `public/` — reference paths from here in content and components.
 */

/** Recommended export sizes (width × height). */
export const imageDimensions = {
  project: { width: 1200, height: 750, aspect: "16 / 10" as const },
  projectHero: { width: 1200, height: 675, aspect: "16 / 9" as const },
  caseStudy: { width: 1200, height: 675, aspect: "16 / 9" as const },
  profile: { width: 512, height: 512, aspect: "1 / 1" as const },
  og: { width: 1200, height: 630, aspect: "1.91 / 1" as const },
} as const;

export type ImageVariant =
  | "project-card"
  | "project-hero"
  | "screenshot"
  | "profile"
  | "og";

export const imageVariants: Record<
  ImageVariant,
  { width: number; height: number; sizes: string; quality: number }
> = {
  "project-card": {
    width: imageDimensions.project.width,
    height: imageDimensions.project.height,
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
    quality: 82,
  },
  "project-hero": {
    width: imageDimensions.projectHero.width,
    height: imageDimensions.projectHero.height,
    sizes: "(max-width: 1024px) 100vw, 896px",
    quality: 85,
  },
  screenshot: {
    width: imageDimensions.project.width,
    height: imageDimensions.project.height,
    sizes: "(max-width: 768px) 100vw, 50vw",
    quality: 82,
  },
  profile: {
    width: imageDimensions.profile.width,
    height: imageDimensions.profile.height,
    sizes: "(max-width: 768px) 40vw, 256px",
    quality: 85,
  },
  og: {
    width: imageDimensions.og.width,
    height: imageDimensions.og.height,
    sizes: "1200px",
    quality: 90,
  },
};

/** Built-in placeholders — replace with real assets when ready. */
export const assetPaths = {
  images: {
    projects: {
      placeholder: "/images/projects/placeholder.svg",
      /** Convention: `/images/projects/{slug}.webp` */
      forSlug: (slug: string, ext: "webp" | "jpg" | "png" | "avif" = "webp") =>
        `/images/projects/${slug}.${ext}`,
    },
    profile: {
      placeholder: "/images/profile/placeholder.svg",
    },
    social: {
      /** Open Graph / social preview images */
      ogDefault: "/og/default.svg",
    },
    caseStudies: {
      placeholder: "/images/case-studies/placeholder.svg",
      forSlug: (slug: string, ext: "webp" | "jpg" | "png" = "webp") =>
        `/images/case-studies/${slug}.${ext}`,
    },
  },
  resume: {
    /** Example: `/resume/resume.pdf` — set `site.resumePath` to match */
    directory: "/resume",
  },
  icons: {
    directory: "/icons",
  },
} as const;

export function isSvgAsset(src: string): boolean {
  return src.endsWith(".svg");
}

export function isRasterAsset(src: string): boolean {
  return /\.(avif|gif|jpe?g|png|webp)$/i.test(src);
}

export function isPlaceholderAsset(src: string): boolean {
  return (
    src === assetPaths.images.projects.placeholder ||
    src === assetPaths.images.profile.placeholder ||
    src === assetPaths.images.caseStudies.placeholder ||
    src === assetPaths.images.social.ogDefault
  );
}

import Image from "next/image";
import {
  imageVariants,
  isPlaceholderAsset,
  isSvgAsset,
  type ImageVariant,
} from "@/lib/assets";
import { cn } from "@/lib/utils";

export type ProjectImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  /** Preset dimensions and `sizes` for common layouts. */
  variant?: ImageVariant;
};

/**
 * Optimized media for portfolio content.
 * - SVG placeholders: native `<img>` (no next/image overhead)
 * - Raster: `next/image` with AVIF/WebP (`next.config.ts`)
 */
export function ProjectImage({
  src,
  alt,
  priority = false,
  className,
  sizes,
  variant = "project-card",
}: ProjectImageProps) {
  const config = imageVariants[variant];
  const resolvedSizes = sizes ?? config.sizes;
  const isPlaceholder = isPlaceholderAsset(src);

  if (isSvgAsset(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={config.width}
        height={config.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(isPlaceholder && "project-placeholder-image", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={config.width}
      height={config.height}
      priority={priority}
      sizes={resolvedSizes}
      quality={config.quality}
      className={className}
    />
  );
}

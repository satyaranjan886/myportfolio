import Image from "next/image";
import {
  assetPaths,
  imageVariants,
  isPlaceholderAsset,
  isSvgAsset,
} from "@/lib/assets";
import { cn } from "@/lib/utils";

export type ProfileImageProps = {
  src?: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

/**
 * Square profile / avatar image with placeholder fallback.
 */
export function ProfileImage({
  src = assetPaths.images.profile.placeholder,
  alt,
  priority = false,
  className,
}: ProfileImageProps) {
  const config = imageVariants.profile;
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
        className={cn(
          "aspect-square rounded-full object-cover",
          isPlaceholder && "project-placeholder-image",
          className,
        )}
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
      sizes={config.sizes}
      quality={config.quality}
      className={cn("aspect-square rounded-full object-cover", className)}
    />
  );
}

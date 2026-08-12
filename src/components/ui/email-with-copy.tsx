"use client";

import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";

export function EmailWithCopy({
  label,
  href,
  className,
  linkClassName,
  copyVariant = "icon",
}: {
  label: string;
  href: string;
  className?: string;
  linkClassName?: string;
  copyVariant?: "icon" | "inline";
}) {
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-1", className)}>
      <TextLink href={href} className={linkClassName}>
        {label}
      </TextLink>
      <CopyEmailButton href={href} variant={copyVariant} />
    </span>
  );
}

"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { buttonVariants } from "@/components/ui/button";
import { SocialLink } from "@/components/ui/social-link";
import { getSiteEmailHref } from "@/lib/site";
import { absoluteAssetPath, cn } from "@/lib/utils";
import type { SocialLinks, SiteAvailability } from "@/types";

export function HeroActions({
  resumePath,
  social,
  availability,
  className,
}: {
  resumePath?: string;
  social: SocialLinks;
  availability: SiteAvailability;
  className?: string;
}) {
  const emailHref = getSiteEmailHref();
  const hasSocial = Boolean(social.github || social.linkedin || emailHref);
  const contactLabel = availability.isAvailable ? "Start a project" : "Get in touch";
  // Public-asset <a> tags are not auto-prefixed with the deployment base
  // path (GitHub Pages), so resolve it explicitly to stay basePath-aware.
  const resolvedResumePath = resumePath
    ? absoluteAssetPath(resumePath)
    : undefined;

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="/#projects"
          className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
        >
          See featured work
        </Link>
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "outline",
            size: "lg",
            className: "w-full sm:w-auto",
          })}
        >
          {contactLabel}
        </Link>
        {resolvedResumePath ? (
          <a
            href={resolvedResumePath}
            target="_blank"
            rel="noopener noreferrer"
            title="Download Satyaranjan Swain's resume (PDF)"
            download="Satyaranjan_Swain_Resume.pdf"
            className={buttonVariants({
              variant: "ghost",
              size: "lg",
              className: "w-full sm:w-auto",
            })}
          >
            <Download className="h-4 w-4 icon-hover" aria-hidden />
            Download Resume
          </a>
        ) : null}
      </div>

      {hasSocial ? (
        <div className="flex items-center gap-1">
          <span className="sr-only">Social links</span>
          {social.github ? (
            <SocialLink network="github" href={social.github} />
          ) : null}
          {social.linkedin ? (
            <SocialLink network="linkedin" href={social.linkedin} />
          ) : null}
          {emailHref ? (
            <>
              <SocialLink network="email" href={emailHref} />
              <CopyEmailButton href={emailHref} />
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

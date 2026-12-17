"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/contact/contact-form";
import { EmailWithCopy } from "@/components/ui/email-with-copy";
import { SocialLink } from "@/components/ui/social-link";
import { Heading } from "@/components/ui/heading";
import { getProjectBySlug } from "@/content/projects";
import { getContactPageHeading } from "@/content/sections";
import { site } from "@/content/site";
import { getSiteEmailHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Reads ?project= so the page can greet a visitor arriving from a project
 * page. Isolated in its own <Suspense> boundary: useSearchParams forces
 * client rendering, and without a boundary the whole /contact route would
 * ship as the route-level loading shell ("Loading page") in the static
 * export — no H1, no form in the initial HTML.
 */
function ProjectContextBanner() {
  const searchParams = useSearchParams();
  const projectContextSlug = searchParams.get("project") ?? undefined;
  const projectContext = useMemo(
    () => (projectContextSlug ? getProjectBySlug(projectContextSlug) : undefined),
    [projectContextSlug],
  );

  if (!projectContext) return null;

  return (
    <p className="rounded-[var(--ds-radius-md)] border border-border bg-muted/35 px-3 py-2 text-foreground">
      I&apos;m interested in discussing:{" "}
      <span className="font-medium">{projectContext.name}</span>
    </p>
  );
}

export function ContactSection({
  className,
}: {
  className?: string;
}) {
  const heading = getContactPageHeading();
  const emailHref = getSiteEmailHref();
  const emailLabel =
    site.social.email ??
    (site.email !== "PROJECT_CONTENT_TODO" ? site.email : undefined);

  return (
    <div className={cn("grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]", className)}>
      <div className="space-y-6">
        <Heading
          as="h1"
          eyebrow={heading.eyebrow}
          description={heading.description}
        >
          {heading.title}
        </Heading>

        <div className="space-y-3 text-sm text-muted-foreground">
          {/* null fallback: the banner is ?project= context only; shipping
              "Loading page" here would leave a visible placeholder in place. */}
          <Suspense fallback={null}>
            <ProjectContextBanner />
          </Suspense>
          {site.location ? <p>Location: {site.location}</p> : null}
          {emailLabel && emailHref ? (
            <p>
              Email:{" "}
              <EmailWithCopy label={emailLabel} href={emailHref} />
            </p>
          ) : null}
          {site.phone ? (
            <p>
              Phone:{" "}
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="link-underline hover:text-foreground"
              >
                {site.phone}
              </a>
            </p>
          ) : null}
          {!emailLabel && !site.phone ? (
            <p>Prefer the form below — I&apos;ll reply as soon as I can.</p>
          ) : null}
          <div className="flex items-center gap-1">
            {site.social.github ? (
              <SocialLink network="github" href={site.social.github} showLabel />
            ) : null}
            {site.social.linkedin ? (
              <SocialLink
                network="linkedin"
                href={site.social.linkedin}
                showLabel
              />
            ) : null}
            {emailHref ? (
              <SocialLink network="email" href={emailHref} showLabel />
            ) : null}
          </div>
        </div>
      </div>

      <div className="rounded-[var(--ds-radius-lg)] border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6">
        <ContactForm />
      </div>
    </div>
  );
}

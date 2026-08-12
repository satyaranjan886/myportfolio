import { ScrollReveal } from "@/components/animations";
import { OpenSourceCard } from "@/components/open-source/open-source-card";
import { GitHubIcon } from "@/components/ui/icons";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { getOpenSourceHomeHeading } from "@/content/sections";
import {
  getOpenSourceProfileUrl,
  loadOpenSourceRepos,
} from "@/lib/open-source";
import { cn } from "@/lib/utils";

export async function OpenSourceSection({
  className,
}: {
  className?: string;
}) {
  const repos = await loadOpenSourceRepos();
  const profileUrl = getOpenSourceProfileUrl();
  const heading = getOpenSourceHomeHeading();

  return (
    <Section
      id="open-source"
      spacing="md"
      aria-labelledby="open-source-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            as="h2"
            id="open-source-heading"
            eyebrow={heading.eyebrow}
            description={heading.description}
          >
            {heading.title}
          </Heading>
          {profileUrl ? (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <GitHubIcon className="h-4 w-4" />
              View GitHub
            </a>
          ) : null}
        </div>

        {repos.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {repos.map((repo) => (
              <li key={repo.url}>
                <OpenSourceCard repo={repo} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-[var(--ds-radius-lg)] border border-dashed border-border px-5 py-10 text-center">
            <p className="text-sm text-muted-foreground">
              No public repositories are configured yet. Add entries in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                src/content/open-source.ts
              </code>
              , or set your GitHub profile URL to enable the View GitHub CTA.
            </p>
            {profileUrl ? (
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  className: "mt-4",
                })}
              >
                <GitHubIcon className="h-4 w-4" />
                View GitHub
              </a>
            ) : (
              <p className="mt-3 font-mono text-xs text-muted-foreground">
                site.social.github · openSourceConfig.profileUrl
              </p>
            )}
          </div>
        )}
      </div>
      </ScrollReveal>
    </Section>
  );
}

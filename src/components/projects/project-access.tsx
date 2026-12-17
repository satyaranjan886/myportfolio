import Link from "next/link";
import { ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { TechBadge } from "@/components/ui/tech-badge";
import type { Project } from "@/types";

const DEFAULT_NDA_MESSAGE =
  "This project was developed for a private client and is covered by a confidentiality agreement (NDA). Source code, production URLs, screenshots, and client-specific details cannot be publicly shared.";

const DEFAULT_PRIVATE_MESSAGE =
  "This project is private. Public source code and production URLs are not available.";

function ContributionList({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-foreground">My Contribution</h3>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
        {items.slice(0, 6).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function TechnologyList({ technologies }: { technologies: string[] }) {
  if (technologies.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-foreground">Technology</h3>
      <ul className="flex flex-wrap gap-2" aria-label="Project technologies">
        {technologies.map((tech) => (
          <li key={tech}>
            <TechBadge label={tech} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectAccess({ project }: { project: Project }) {
  const accessType = project.access.type;
  const contributions = project.contributions?.length
    ? project.contributions
    : (project.features ?? []);

  if (accessType === "public") {
    const github = project.access.githubUrl ?? project.links.github;
    const live = project.access.liveUrl ?? project.links.live;
    if (!github && !live) return null;

    return (
      <section aria-labelledby="project-access-heading" className="space-y-3">
        <h2 id="project-access-heading" className="text-xl font-semibold tracking-tight">
          Project Access
        </h2>
        <Card className="border-border/80">
          <CardContent className="flex flex-wrap gap-3 p-5">
            {live ? (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants()}
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
            {github ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline" })}
              >
                Source code
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
          </CardContent>
        </Card>
      </section>
    );
  }

  const isNda = accessType === "nda";
  const message =
    project.access.accessMessage ??
    (isNda ? DEFAULT_NDA_MESSAGE : DEFAULT_PRIVATE_MESSAGE);

  return (
    <section aria-labelledby="project-access-heading" className="space-y-3">
      <h2 id="project-access-heading" className="text-xl font-semibold tracking-tight">
        Project Access
      </h2>
      <Card className="border-border/80 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_8%,transparent),transparent_65%)]">
        <CardHeader className="space-y-3">
          <Badge variant="accent" className="w-fit">
            {isNda ? (
              <Lock className="mr-1 h-3.5 w-3.5" aria-hidden />
            ) : (
              <ShieldCheck className="mr-1 h-3.5 w-3.5" aria-hidden />
            )}
            {isNda ? "Client work — NDA" : "Private Project"}
          </Badge>
          <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
        </CardHeader>
        <CardContent className="space-y-5">
          <ContributionList items={contributions} />
          <TechnologyList technologies={project.technologies} />
          {project.access.contactEnabled ? (
            <p className="text-sm text-muted-foreground">
              Project details can be discussed privately.
            </p>
          ) : null}
        </CardContent>
        {project.access.contactEnabled ? (
          <CardFooter>
            <Link
              href={`/contact?project=${encodeURIComponent(project.slug)}`}
              className={buttonVariants({ size: "md" })}
            >
              Discuss This Project
            </Link>
          </CardFooter>
        ) : null}
      </Card>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ConfidentialProjectVisual } from "@/components/projects/confidential-project-visual";
import { GitHubIcon } from "@/components/ui/icons";
import { ProjectImage } from "@/components/ui/project-image";
import { TechBadge } from "@/components/ui/tech-badge";
import { TextLink } from "@/components/ui/text-link";
import { cn, isContentTodo } from "@/lib/utils";
import type { Project } from "@/types";

export type ProjectCardProps = {
  project: Project;
  className?: string;
  priority?: boolean;
};

export function ProjectCard({
  project,
  className,
  priority = false,
}: ProjectCardProps) {
  const isSample =
    project.status === "example" || isContentTodo(project.contentStatus);
  const detailHref = `/projects/${project.slug}`;
  const caseStudyHref = project.links.caseStudy;

  return (
    <Card
      interactive
      className={cn("flex h-full flex-col overflow-hidden", className)}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        {project.access.type === "nda" ? (
          <ConfidentialProjectVisual />
        ) : project.image ? (
          <ProjectImage
            src={project.image.src}
            alt={project.image.alt}
            priority={priority}
            variant="project-card"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_12%,transparent),transparent_65%)] px-6 text-center">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {project.type}
            </p>
            <p className="text-sm text-muted-foreground">
              Add a screenshot in content when ready
            </p>
          </div>
        )}
      </div>

      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="muted">{project.type}</Badge>
          <Badge variant={project.status === "shipped" ? "success" : "outline"}>
            {project.status}
          </Badge>
          {project.access.type === "nda" ? (
            <Badge variant="accent">Client work — NDA</Badge>
          ) : null}
          {isSample ? <Badge variant="accent">Editable sample</Badge> : null}
        </div>
        <h3 className="text-lg font-semibold tracking-tight">
          <TextLink href={detailHref} className="text-foreground hover:text-accent">
            {project.name}
          </TextLink>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Problem: </span>
          {project.problem}
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.slice(0, 6).map((tech) => (
            <li key={tech}>
              <TechBadge label={tech} />
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2" aria-label="Categories">
          {project.category.map((category) => (
            <li key={category}>
              <Badge variant="outline">{category}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto flex-wrap gap-x-4 gap-y-1">
        <TextLink href={detailHref} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium">
          View details
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </TextLink>
        {caseStudyHref && caseStudyHref !== detailHref ? (
          <TextLink
            href={caseStudyHref}
            className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            Case study
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </TextLink>
        ) : null}
        {project.access.type === "public" && project.links.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        ) : null}
        {project.access.type === "public" && project.links.live ? (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            Live demo
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
      </CardFooter>
    </Card>
  );
}

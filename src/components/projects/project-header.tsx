import Link from "next/link";
import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ConfidentialProjectVisual } from "@/components/projects/confidential-project-visual";
import { ProjectImage } from "@/components/ui/project-image";
import { TechBadge } from "@/components/ui/tech-badge";
import { buttonVariants } from "@/components/ui/button";
import { isContentTodo } from "@/lib/utils";
import type { Project } from "@/types";

export function ProjectHeader({ project }: { project: Project }) {
  const isSample =
    project.status === "example" || isContentTodo(project.contentStatus);

  return (
    <header className="space-y-6 border-b border-border pb-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.name },
        ]}
      />

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="muted">{project.type}</Badge>
        <Badge variant={project.status === "shipped" ? "success" : "outline"}>
          {project.status}
        </Badge>
        {project.category.map((category) => (
          <Badge key={category} variant="outline">
            {category}
          </Badge>
        ))}
        {isSample ? <Badge variant="accent">Editable sample</Badge> : null}
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
            {project.name}
          </h1>
          {project.access.type === "nda" ? (
            <Badge variant="accent">
              <Lock className="mr-1 h-3.5 w-3.5" aria-hidden />
              NDA Protected
            </Badge>
          ) : null}
        </div>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {project.shortDescription}
        </p>
      </div>

      <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
        {project.technologies.map((tech) => (
          <li key={tech}>
            <TechBadge label={tech} />
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3 [&_a]:w-full [&_a]:sm:w-auto">
        {project.access.contactEnabled ? (
          <Link
            href={`/contact?project=${encodeURIComponent(project.slug)}`}
            className={buttonVariants()}
          >
            Discuss This Project
          </Link>
        ) : null}
        <Link
          href="/projects"
          className={buttonVariants({ variant: "ghost" })}
        >
          All projects
        </Link>
      </div>

      {project.access.type === "nda" ? (
        <div className="overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-muted">
          <div className="aspect-[16/9] w-full">
            <ConfidentialProjectVisual />
          </div>
        </div>
      ) : project.image ? (
        <div className="overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-muted">
          <ProjectImage
            src={project.image.src}
            alt={project.image.alt}
            priority
            variant="project-hero"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      ) : null}
    </header>
  );
}

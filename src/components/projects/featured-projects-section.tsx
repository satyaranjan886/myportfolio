import Link from "next/link";
import { ScrollReveal } from "@/components/animations";
import { ProjectCard } from "@/components/projects/project-card";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedProjects } from "@/content/projects";
import { getProjectsFeaturedHeading } from "@/content/sections";
import { cn } from "@/lib/utils";

export function FeaturedProjectsSection({
  className,
}: {
  className?: string;
}) {
  const featured = getFeaturedProjects();
  const heading = getProjectsFeaturedHeading();

  return (
    <Section
      id="projects"
      spacing="md"
      aria-labelledby="featured-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            as="h2"
            id="featured-heading"
            eyebrow={heading.eyebrow}
            description={heading.description}
          >
            {heading.title}
          </Heading>
          <Link
            href="/projects"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            All projects
          </Link>
        </div>

        <ul className="grid gap-5 lg:grid-cols-2">
          {featured.map((project, index) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} priority={index === 0} />
            </li>
          ))}
        </ul>
      </div>
      </ScrollReveal>
    </Section>
  );
}

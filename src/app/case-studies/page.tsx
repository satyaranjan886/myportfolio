import Link from "next/link";
import { MainContent } from "@/components/layout/main-content";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { buttonVariants } from "@/components/ui/button";
import { getAllCaseStudies } from "@/content/case-studies";
import { getCaseStudiesPageHeading } from "@/content/sections";
import { getProjectBySlug } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";
import { isContentTodo } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Case Studies",
  description: "Engineering case studies and project deep dives.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  const heading = getCaseStudiesPageHeading();

  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <Container className="space-y-8">
        <Heading
          as="h1"
          eyebrow={heading.eyebrow}
          description={heading.description}
        >
          {heading.title}
        </Heading>

        <ul className="grid gap-4">
          {studies.map((study) => {
            const project = getProjectBySlug(study.projectSlug);
            const isSample =
              study.contentStatus === "PROJECT_CONTENT_TODO" ||
              (project
                ? project.status === "example" ||
                  isContentTodo(project.contentStatus)
                : true);

            return (
              <li
                key={study.slug}
                className="rounded-[var(--ds-radius-lg)] border border-border bg-card p-5 shadow-[var(--shadow-soft)]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {project ? <Badge variant="muted">{project.type}</Badge> : null}
                  {isSample ? (
                    <Badge variant="accent">Editable sample</Badge>
                  ) : null}
                </div>
                <h2 className="mt-3 text-xl font-semibold tracking-tight">
                  <Link
                    href={`/projects/${study.projectSlug}`}
                    className="rounded-sm transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {study.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
                <Link
                  href={`/projects/${study.projectSlug}`}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className: "mt-4 px-0",
                  })}
                >
                  Read case study
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </MainContent>
  );
}

import Link from "next/link";
import { ScrollReveal } from "@/components/animations";
import { MainContent } from "@/components/layout/main-content";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getAllCaseStudies } from "@/content/case-studies";
import { getCaseStudiesPageHeading } from "@/content/sections";
import { getProjectBySlug } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";
import { isContentTodo } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Case Studies",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  const heading = getCaseStudiesPageHeading();

  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <Container className="space-y-10">
        <Heading
          as="h1"
          eyebrow={heading.eyebrow}
          description={heading.description}
        >
          {heading.title}
        </Heading>

        <ul className="grid gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border sm:grid-cols-2">
          {studies.map((study, i) => {
            const project = getProjectBySlug(study.projectSlug);
            const isSample =
              study.contentStatus === "PROJECT_CONTENT_TODO" ||
              (project
                ? project.status === "example" ||
                  isContentTodo(project.contentStatus)
                : true);
            const isNda = project?.access.type === "nda";
            const year = project?.shortDescription.match(/\b(19|20)\d{2}\b/)?.[0] ?? "";

            return (
              <li key={study.slug} className="bg-card">
                <ScrollReveal delayMs={Math.min(i * 60, 180)}>
                  {/* No nested <a>: the title is the link (HTML forbids
                      <a> inside <a>; nesting broke hydration + LCP). */}
                  <div className="group h-full p-6 transition-colors duration-200 hover:bg-muted/40 sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <p className="eyebrow">
                        {project?.type ?? "Case study"}
                        {year ? ` · ${year}` : ""}
                      </p>
                      {isNda ? <span className="eyebrow">Client work — NDA</span> : null}
                    </div>

                    <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      <Link
                        href={`/projects/${study.projectSlug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {study.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-muted-foreground prose-measure">
                      {study.summary}
                    </p>

                    <Link
                      href={`/projects/${study.projectSlug}`}
                      className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent"
                    >
                      Read case study
                      <span
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </MainContent>
  );
}

import Link from "next/link";
import { ScrollReveal } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedProjects } from "@/content/projects";
import { home } from "@/content/home";
import { getProjectsFeaturedHeading } from "@/content/sections";

/**
 * Featured work — impact-first cards: mono eyebrow (type + year), title,
 * one-sentence outcome, tech tags, "Read case study →". NDA projects are
 * marked tastefully. 1px hairline border + subtle hover lift, no shadow
 * stacks.
 */
export function FeaturedWorkSection({ className }: { className?: string }) {
  const featured = getFeaturedProjects().slice(0, 5);
  const heading = getProjectsFeaturedHeading();
  const outcomes = home.featuredWork.outcomes;

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className={"border-b border-border " + (className ?? "")}
    >
      <Container className="py-[var(--ds-section-md)] sm:py-[var(--ds-section-lg)]">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">{heading.eyebrow}</p>
            <h2 id="featured-heading" className="type-section text-foreground">
              {heading.title}
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground prose-measure">
              {heading.description}
            </p>
          </div>
          <Link
            href="/projects"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            All projects →
          </Link>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border lg:grid-cols-2">
          {featured.map((project, i) => {
            const isNda = project.access.type === "nda";
            // A slot still holding a {{…}} placeholder falls back to the
            // data-driven shortDescription — tokens never render.
            const rawOutcome = outcomes[project.slug];
            const outcome =
              rawOutcome && !rawOutcome.includes("{{")
                ? rawOutcome
                : project.shortDescription;
            // duration (e.g. "2024 Jun to 2024 Oct") lives in the data-driven
            // shortDescription; surface the start year in the eyebrow.
            const year = project.shortDescription.match(/\b(19|20)\d{2}\b/)?.[0] ?? "";

            return (
              <li key={project.slug} className="bg-card">
                <ScrollReveal delayMs={Math.min(i * 60, 180)}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block h-full p-6 transition-colors duration-200 hover:bg-muted/40 sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="eyebrow">
                        {project.type}
                        {year ? ` · ${year}` : ""}
                      </p>
                      {isNda ? <span className="eyebrow">Client work — NDA</span> : null}
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-muted-foreground prose-measure">
                      {outcome}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-[var(--ds-radius-sm)] border border-border px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent">
                      Read case study
                      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </p>
                  </Link>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

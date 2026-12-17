import dynamic from "next/dynamic";
import { ConfidentialProjectVisual } from "@/components/projects/confidential-project-visual";
import { ProjectAccess } from "@/components/projects/project-access";
import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectImage } from "@/components/ui/project-image";
import { TechBadge } from "@/components/ui/tech-badge";
import { filterDisplayList, isPlaceholderCopy } from "@/lib/utils";
import type { Project } from "@/types";

const ProjectArchitectureDiagram = dynamic(
  () =>
    import("@/components/projects/project-architecture-diagram").then(
      (mod) => mod.ProjectArchitectureDiagram,
    ),
);

function DetailSection({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id: string;
}) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="prose-measure space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

function TextBlock({ value }: { value?: string }) {
  if (isPlaceholderCopy(value)) return null;
  return <p className="leading-relaxed">{value}</p>;
}

function ListBlock({ items }: { items?: string[] }) {
  const visible = filterDisplayList(items);
  if (visible.length === 0) return null;

  return (
    <ul className="list-disc space-y-2 pl-5">
      {visible.map((item) => (
        <li key={item} className="leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Step 4 proof layer — the structured engineering narrative:
 * Context → Challenge → Approach → Outcome. Rendered in place of the
 * legacy boilerplate Problem/Solution sections.
 */
function NarrativeSection({ project }: { project: Project }) {
  const n = project.narrative;
  if (!n) return null;

  const parts = [
    { id: "context", title: "Context", body: n.context },
    { id: "challenge", title: "Challenge", body: n.challenge },
    { id: "approach", title: "Approach", body: n.approach },
    { id: "outcome", title: "Outcome", body: n.outcome },
  ].filter((part) => part.body && !isPlaceholderCopy(part.body));

  if (parts.length === 0) return null;

  return (
    <>
      {parts.map((part) => (
        <DetailSection key={part.id} id={part.id} title={part.title}>
          <TextBlock value={part.body} />
        </DetailSection>
      ))}
    </>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const overview = project.overview ?? project.shortDescription;
  const hasNarrative = Boolean(project.narrative);
  const results = filterDisplayList(project.results);
  const nextSteps = filterDisplayList(project.nextSteps);
  const challenges = filterDisplayList(project.challenges);
  const decisions = filterDisplayList(project.decisions);
  const features = filterDisplayList(project.features);

  return (
    <article className="space-y-10">
      <ProjectHeader project={project} />

      {/* Narrative projects: Context replaces the old "Project Overview". */}
      {!hasNarrative && !isPlaceholderCopy(overview) ? (
        <DetailSection id="overview" title="Project Overview">
          <TextBlock value={overview} />
        </DetailSection>
      ) : null}

      {hasNarrative ? <NarrativeSection project={project} /> : null}

      {/* Legacy sections only when no authored narrative exists */}
      {!hasNarrative ? (
        <>
          <DetailSection id="problem" title="Problem">
            <TextBlock value={project.problem} />
          </DetailSection>

          {!isPlaceholderCopy(project.solution) ? (
            <DetailSection id="solution" title="Solution">
              <TextBlock value={project.solution} />
            </DetailSection>
          ) : null}

          {features.length > 0 ? (
            <DetailSection id="features" title="Features">
              <ListBlock items={features} />
            </DetailSection>
          ) : null}
        </>
      ) : null}

      {project.architecture && project.architecture.length > 0 ? (
        <DetailSection id="architecture" title="Architecture">
          <ProjectArchitectureDiagram nodes={project.architecture} />
        </DetailSection>
      ) : null}

      <DetailSection id="stack" title="Technology Stack">
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <TechBadge label={tech} />
            </li>
          ))}
        </ul>
      </DetailSection>

      {!hasNarrative && !isPlaceholderCopy(project.implementation) ? (
        <DetailSection id="implementation" title="Implementation">
          <TextBlock value={project.implementation} />
        </DetailSection>
      ) : null}

      {challenges.length > 0 ? (
        <DetailSection id="challenges" title="Challenges">
          <ListBlock items={challenges} />
        </DetailSection>
      ) : null}

      {decisions.length > 0 ? (
        <DetailSection id="decisions" title="Engineering Decisions">
          <ListBlock items={decisions} />
        </DetailSection>
      ) : null}

      {results.length > 0 ? (
        <DetailSection id="results" title="Results">
          <ListBlock items={results} />
        </DetailSection>
      ) : null}

      <DetailSection id="screenshots" title="Screenshots">
        {project.screenshots && project.screenshots.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <li
                key={shot.src}
                className="overflow-hidden rounded-[var(--ds-radius-md)] border border-border bg-muted"
              >
                <ProjectImage
                  src={shot.src}
                  alt={shot.alt}
                  variant="screenshot"
                  className="aspect-[16/10] w-full object-cover"
                />
              </li>
            ))}
          </ul>
        ) : project.access.type === "nda" ? (
          <div className="overflow-hidden rounded-[var(--ds-radius-md)] border border-border bg-muted">
            <div className="aspect-[16/10] w-full">
              <ConfidentialProjectVisual />
            </div>
          </div>
        ) : project.image ? (
          <div className="overflow-hidden rounded-[var(--ds-radius-md)] border border-border bg-muted">
            <ProjectImage
              src={project.image.src}
              alt={project.image.alt}
              variant="screenshot"
              className="aspect-[16/10] w-full object-cover"
            />
            <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
              Primary project visual — additional screenshots can be added in content.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Visuals will appear here when screenshots are added.
          </p>
        )}
      </DetailSection>

      <ProjectAccess project={project} />

      {nextSteps.length > 0 ? (
        <DetailSection id="next-steps" title="Next Steps">
          <ListBlock items={nextSteps} />
        </DetailSection>
      ) : null}
    </article>
  );
}

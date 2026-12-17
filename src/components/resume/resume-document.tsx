import { ResumeActions } from "@/components/resume/resume-actions";
import { TechBadge } from "@/components/ui/tech-badge";
import { getAllExperience } from "@/content/experience";
import { getAllProjects } from "@/content/projects";
import { getResumeContent } from "@/content/resume";
import { site } from "@/content/site";
import { getTechnologies } from "@/content/skills";
import { getDisplayName, getSiteEmailHref } from "@/lib/site";
import { isContentTodo } from "@/lib/utils";

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 break-inside-avoid">
      <h2 className="border-b border-border pb-1 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ResumeDocument() {
  const displayName = getDisplayName();
  const resume = getResumeContent();
  const experience = getAllExperience();
  const projects = getAllProjects();
  const emailHref = getSiteEmailHref();
  const emailLabel =
    site.social.email ??
    (site.email !== "PROJECT_CONTENT_TODO" ? site.email : undefined);

  return (
    <div className="resume-document space-y-8 overflow-x-auto rounded-[var(--ds-radius-lg)] border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8 print:overflow-visible print:border-0 print:bg-white print:p-0 print:shadow-none">
      <header className="space-y-3 border-b border-border pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            {/* Not a heading: the page's own header is the single H1. */}
            <p className="type-section text-foreground">
              {displayName}
            </p>
            <p className="text-sm text-muted-foreground sm:text-base">
              {site.title}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {site.summary}
            </p>
          </div>
          <ResumeActions resumePath={site.resumePath} />
        </div>

        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {site.location ? <li>{site.location}</li> : null}
          {emailLabel && emailHref ? (
            <li>
              <a href={emailHref} className="hover:text-foreground">
                {emailLabel}
              </a>
            </li>
          ) : null}
          {site.phone ? (
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="hover:text-foreground"
              >
                {site.phone}
              </a>
            </li>
          ) : null}
          {site.social.github ? (
            <li>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
            </li>
          ) : null}
          {site.social.linkedin ? (
            <li>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
            </li>
          ) : null}
        </ul>
      </header>

      <ResumeSection title="Summary">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {site.summary}
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Focus: </span>
          {site.highlight}
        </p>
      </ResumeSection>

      <ResumeSection title="Technical skills">
        {resume.skillGroups && resume.skillGroups.length > 0 ? (
          <div className="space-y-4">
            {resume.skillGroups.map((group) => (
              <div key={group.label} className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  {group.label}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <TechBadge label={skill} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {getTechnologies().map((skill) => (
              <li key={skill}>
                <TechBadge label={skill} />
              </li>
            ))}
          </ul>
        )}
      </ResumeSection>

      <ResumeSection title="Experience">
        <ul className="space-y-5">
          {experience.map((item) => (
            <li key={item.id} className="space-y-2 break-inside-avoid">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <p className="font-medium text-foreground">{item.role}</p>
                  <p className="text-sm text-muted-foreground">{item.company}</p>
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  {item.startDate} — {item.endDate}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              {item.accomplishments.length > 0 ? (
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {item.accomplishments.map((accomplishment) => (
                    <li key={accomplishment}>{accomplishment}</li>
                  ))}
                </ul>
              ) : null}
              {isContentTodo(item.contentStatus) ? (
                <p className="font-mono text-xs text-accent print:hidden">
                  Editable sample
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title="Projects">
        <ul className="space-y-4">
          {projects.map((project) => (
            <li key={project.slug} className="space-y-1 break-inside-avoid">
              <div className="flex flex-wrap items-baseline gap-2">
                <p className="font-medium text-foreground">{project.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {project.type}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.shortDescription}
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {project.technologies.slice(0, 8).join(" · ")}
              </p>
              {project.status === "example" ||
              isContentTodo(project.contentStatus) ? (
                <p className="font-mono text-xs text-accent print:hidden">
                  Editable sample
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </ResumeSection>

      {resume.education.length > 0 ? (
        <ResumeSection title="Education">
          <ul className="space-y-3">
            {resume.education.map((item) => (
              <li key={item.id} className="space-y-1">
                <p className="font-medium text-foreground">{item.credential}</p>
                <p className="text-sm text-muted-foreground">
                  {item.institution}
                  {item.endDate ? ` · ${item.endDate}` : null}
                </p>
                {item.details ? (
                  <p className="text-sm text-muted-foreground">{item.details}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </ResumeSection>
      ) : null}

      {resume.certifications.length > 0 ? (
        <ResumeSection title="Certifications">
          <ul className="space-y-3">
            {resume.certifications.map((item) => (
              <li key={item.id} className="space-y-1">
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.issuer}
                  {item.year ? ` · ${item.year}` : null}
                </p>
              </li>
            ))}
          </ul>
        </ResumeSection>
      ) : null}
    </div>
  );
}

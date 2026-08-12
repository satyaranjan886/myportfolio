import dynamic from "next/dynamic";
import { MainContent } from "@/components/layout/main-content";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getAllProjects } from "@/content/projects";
import { getProjectsPageHeading } from "@/content/sections";
import { createPageMetadata } from "@/lib/metadata";

const ProjectShowcase = dynamic(
  () =>
    import("@/components/projects/project-showcase").then(
      (mod) => mod.ProjectShowcase,
    ),
);

export const metadata = createPageMetadata({
  title: "Projects",
  description: "Selected projects and technical case studies across AI, SaaS, and backend systems.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getAllProjects();
  const heading = getProjectsPageHeading();

  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <Container className="space-y-8">
        <Heading
          as="h1"
          id="projects-heading"
          eyebrow={heading.eyebrow}
          description={heading.description}
        >
          {heading.title}
        </Heading>
        <ProjectShowcase projects={projects} headingId="projects-heading" />
      </Container>
    </MainContent>
  );
}

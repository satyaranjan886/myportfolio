import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects";
import { MainContent } from "@/components/layout/main-content";
import { ProjectJsonLd } from "@/components/seo";
import { Container } from "@/components/ui/container";
import { getProjectBySlug, getProjectSlugs } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

type ProjectPageProps = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({ title: "Project not found", path: "/projects" });
  }

  return createPageMetadata({
    title: project.name,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
    ogImage: project.image?.src.startsWith("/og/") ? project.image.src : undefined,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <ProjectJsonLd project={project} />
      <Container>
        <ProjectDetail project={project} />
      </Container>
    </MainContent>
  );
}

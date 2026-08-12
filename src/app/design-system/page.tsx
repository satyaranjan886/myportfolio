import {
  ProjectCard,
  SocialLink,
  TimelineItem,
} from "@/components/ui";
import {
  DesignSystemDialogDemo,
  DesignSystemPrimitivesPreview,
  DesignSystemTooltipDemo,
} from "@/components/ui/design-system-demos";
import { ArchitectureStub } from "@/components/layout/architecture-stub";
import { getAllExperience } from "@/content/experience";
import { getFeaturedProjects } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Design System",
  description: "Portfolio design tokens and reusable UI primitives.",
  path: "/design-system",
  noIndex: true,
});

export default function DesignSystemPage() {
  const featured = getFeaturedProjects()[0];
  const experience = getAllExperience()[0];

  return (
    <ArchitectureStub
      title="Design system"
      description="Signal Graph identity: cool graphite surfaces, teal accent, Plus Jakarta Sans + JetBrains Mono. Theme tokens support system preference plus .light / .dark overrides."
    >
      <div className="space-y-10">
        <DesignSystemPrimitivesPreview />

        <div className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">Overlays</h2>
          <div className="flex flex-wrap gap-4">
            <DesignSystemDialogDemo />
            <DesignSystemTooltipDemo />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">Social</h2>
          <div className="flex gap-2">
            <SocialLink network="github" href="https://github.com" showLabel />
            <SocialLink
              network="linkedin"
              href="https://linkedin.com"
              showLabel
            />
            <SocialLink network="email" href="mailto:hello@example.com" showLabel />
          </div>
          <p className="text-xs text-muted-foreground">
            Demo links only on this page. Site social URLs stay unset until
            configured in content.
          </p>
        </div>

        {featured ? (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">Project card</h2>
            <ProjectCard project={featured} />
          </div>
        ) : null}

        {experience ? (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">Timeline item</h2>
            <TimelineItem item={experience} />
          </div>
        ) : null}
      </div>
    </ArchitectureStub>
  );
}

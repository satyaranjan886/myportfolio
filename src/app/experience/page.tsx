import { ExperienceTimeline } from "@/components/experience";
import { MainContent } from "@/components/layout/main-content";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getAllExperience } from "@/content/experience";
import { getExperiencePageHeading } from "@/content/sections";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Experience",
  description: "Professional experience and engineering roles.",
  path: "/experience",
});

export default function ExperiencePage() {
  const items = getAllExperience();
  const heading = getExperiencePageHeading();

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
        <ExperienceTimeline items={items} />
      </Container>
    </MainContent>
  );
}

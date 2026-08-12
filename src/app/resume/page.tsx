import { ResumeDocument } from "@/components/resume";
import { MainContent } from "@/components/layout/main-content";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { site } from "@/content/site";
import { getResumePageHeading } from "@/content/sections";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Resume",
  description: site.summary,
  path: "/resume",
});

export default function ResumePage() {
  const heading = getResumePageHeading();

  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <Container className="space-y-8">
        <Heading
          as="h1"
          eyebrow={heading.eyebrow}
          description={heading.description}
          className="print:hidden"
        >
          {heading.title}
        </Heading>
        <ResumeDocument />
      </Container>
    </MainContent>
  );
}

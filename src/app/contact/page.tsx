import { ContactSection } from "@/components/contact";
import { MainContent } from "@/components/layout/main-content";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Start a project conversation about AI, backend, or SaaS work.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <Container>
        <ContactSection />
      </Container>
    </MainContent>
  );
}

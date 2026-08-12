import { MainContent } from "@/components/layout/main-content";
import { ServicesSection } from "@/components/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Freelance services for AI/LLM, backend, SaaS, full-stack, and mobile development.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <MainContent>
      <ServicesSection
        headingAs="h1"
        variant="page"
        showPageLink={false}
        className="border-b-0"
      />
    </MainContent>
  );
}

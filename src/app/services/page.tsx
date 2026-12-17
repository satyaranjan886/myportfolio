import { MainContent } from "@/components/layout/main-content";
import {
  ServicesSection,
  WorkingWithMeSection,
} from "@/components/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <MainContent>
      <ServicesSection
        headingAs="h1"
        variant="page"
        showPageLink={false}
        showCta={false}
        className="border-b-0"
      />
      {/* Step 4d — engagement process + brief + response commitment. */}
      <WorkingWithMeSection className="border-b-0" />
    </MainContent>
  );
}

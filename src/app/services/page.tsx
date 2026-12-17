import { MainContent } from "@/components/layout/main-content";
import { ServicesSection } from "@/components/services";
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
        className="border-b-0"
      />
    </MainContent>
  );
}

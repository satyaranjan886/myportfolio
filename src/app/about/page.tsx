import { AboutSection } from "@/components/about";
import { MainContent } from "@/components/layout/main-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  path: "/about",
});

export default function AboutPage() {
  return (
    <MainContent>
      <AboutSection className="border-b-0" headingAs="h1" />
    </MainContent>
  );
}

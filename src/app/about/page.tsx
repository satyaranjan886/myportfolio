import { AboutSection } from "@/components/about";
import { MainContent } from "@/components/layout/main-content";
import { getAboutContent } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

const about = getAboutContent();

export const metadata = createPageMetadata({
  title: "About",
  description: about.paragraphs[0] ?? about.title,
  path: "/about",
});

export default function AboutPage() {
  return (
    <MainContent>
      <AboutSection className="border-b-0" headingAs="h1" />
    </MainContent>
  );
}

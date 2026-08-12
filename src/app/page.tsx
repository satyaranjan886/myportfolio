import dynamic from "next/dynamic";
import { AboutSection } from "@/components/about";
import { HeroSection } from "@/components/hero";
import { MainContent } from "@/components/layout/main-content";
import { TechnologyStrip } from "@/components/ui";

const FeaturedProjectsSection = dynamic(
  () =>
    import("@/components/projects/featured-projects-section").then(
      (mod) => mod.FeaturedProjectsSection,
    ),
);

const CurrentlyBuildingSection = dynamic(
  () =>
    import("@/components/currently-building").then(
      (mod) => mod.CurrentlyBuildingSection,
    ),
);

const ServicesSection = dynamic(
  () =>
    import("@/components/services/services-section").then(
      (mod) => mod.ServicesSection,
    ),
);

const ExperienceSection = dynamic(
  () =>
    import("@/components/experience").then((mod) => mod.ExperienceSection),
);

const OpenSourceSection = dynamic(
  () =>
    import("@/components/open-source").then((mod) => mod.OpenSourceSection),
);

const ArchitectureShowcaseSection = dynamic(
  () =>
    import("@/components/architecture/architecture-showcase-section").then(
      (mod) => mod.ArchitectureShowcaseSection,
    ),
);

export default function HomePage() {
  return (
    <MainContent>
      <HeroSection />
      <TechnologyStrip />
      <FeaturedProjectsSection />
      <AboutSection />
      <CurrentlyBuildingSection />
      <ExperienceSection />
      <ServicesSection />
      <ArchitectureShowcaseSection />
      <OpenSourceSection />
    </MainContent>
  );
}

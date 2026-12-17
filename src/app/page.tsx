import { HeroSection } from "@/components/hero";
import { MainContent } from "@/components/layout/main-content";
import {
  ContactBandSection,
  CoreStackSection,
  FeaturedWorkSection,
  HowIWorkSection,
  ProofSection,
  ServicesTilesSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <MainContent>
      <HeroSection />
      <CoreStackSection />
      <FeaturedWorkSection />
      <ServicesTilesSection />
      <ProofSection />
      <HowIWorkSection />
      <ContactBandSection />
    </MainContent>
  );
}

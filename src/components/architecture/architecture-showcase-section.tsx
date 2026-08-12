import { ScrollReveal } from "@/components/animations";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getArchitectureHomeHeading } from "@/content/sections";
import { cn } from "@/lib/utils";

export function ArchitectureShowcaseSection({
  className,
}: {
  className?: string;
}) {
  const heading = getArchitectureHomeHeading();

  return (
    <Section
      id="architecture"
      spacing="md"
      aria-labelledby="architecture-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
      <div className="space-y-8">
        <Heading
          as="h2"
          id="architecture-heading"
          eyebrow={heading.eyebrow}
          description={heading.description}
        >
          {heading.title}
        </Heading>

        <ArchitectureDiagram />
      </div>
      </ScrollReveal>
    </Section>
  );
}

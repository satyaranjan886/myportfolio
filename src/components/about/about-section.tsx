import { ScrollReveal } from "@/components/animations";
import { AboutFocusCard } from "@/components/about/about-focus-card";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getAboutContent } from "@/content/about";
import { cn } from "@/lib/utils";

export function AboutSection({
  className,
  id = "about",
  headingAs = "h2",
}: {
  className?: string;
  id?: string;
  headingAs?: "h1" | "h2";
}) {
  const content = getAboutContent();

  return (
    <Section
      id={id}
      spacing="md"
      aria-labelledby="about-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        <div className="space-y-6">
          <Heading
            as={headingAs}
            id="about-heading"
            eyebrow={content.eyebrow}
            description={content.paragraphs[0]}
          >
            {content.title}
          </Heading>

          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {content.paragraphs.slice(1).map((paragraph, index) => (
              <p key={`about-p-${index + 1}`}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-[var(--ds-radius-lg)] border border-border bg-muted/40 p-5">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {content.approachTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
              {content.approach}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {content.focusAreas.map((area) => (
            <AboutFocusCard key={area.id} area={area} />
          ))}
        </div>
      </div>
      </ScrollReveal>
    </Section>
  );
}

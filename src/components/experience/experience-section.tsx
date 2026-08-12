import Link from "next/link";
import { ScrollReveal } from "@/components/animations";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { getAllExperience } from "@/content/experience";
import { getExperienceHomeHeading } from "@/content/sections";
import { cn } from "@/lib/utils";

export function ExperienceSection({
  className,
  showAllLink = true,
}: {
  className?: string;
  showAllLink?: boolean;
}) {
  const items = getAllExperience();
  const heading = getExperienceHomeHeading();

  return (
    <Section
      id="experience"
      spacing="md"
      aria-labelledby="experience-heading"
      className={cn("border-b border-border", className)}
    >
      <div className="space-y-8">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Heading
              as="h2"
              id="experience-heading"
              eyebrow={heading.eyebrow}
              description={heading.description}
            >
              {heading.title}
            </Heading>
            {showAllLink ? (
              <Link
                href="/experience"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Full experience
              </Link>
            ) : null}
          </div>
        </ScrollReveal>

        <ExperienceTimeline items={items} />
      </div>
    </Section>
  );
}

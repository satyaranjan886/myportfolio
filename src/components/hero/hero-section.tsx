import { HeroEntrance, HeroEntranceItem } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { HeroActions } from "@/components/hero/hero-actions";
import { HeroAvailability } from "@/components/hero/hero-availability";
import { HeroBackground } from "@/components/hero/hero-background";
import { site } from "@/content/site";
import { getDisplayName } from "@/lib/site";
import { cn } from "@/lib/utils";

export function HeroSection({ className }: { className?: string }) {
  const displayName = getDisplayName();

  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "relative isolate overflow-hidden border-b border-border",
        className,
      )}
    >
      <HeroBackground />

      <Container className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col justify-center py-16 sm:py-20 lg:py-24">
        <HeroEntrance>
          <HeroEntranceItem className="space-y-3">
            <p className="text-2xl font-semibold tracking-tight text-foreground max-[374px]:text-[1.625rem] sm:text-4xl lg:text-5xl">
              {displayName}
            </p>
            <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase sm:text-sm sm:normal-case sm:tracking-wide">
              {site.title}
            </p>
          </HeroEntranceItem>

          <HeroEntranceItem>
            <h1
              id="hero-heading"
              className="max-w-3xl text-2xl font-semibold tracking-tight text-balance max-[374px]:text-[1.625rem] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              {site.tagline}
            </h1>
          </HeroEntranceItem>

          <HeroEntranceItem>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {site.summary}
            </p>
          </HeroEntranceItem>

          <HeroEntranceItem>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              <span className="font-medium text-foreground">Focus: </span>
              {site.highlight}
            </p>
          </HeroEntranceItem>

          <HeroEntranceItem>
            <HeroAvailability availability={site.availability} />
          </HeroEntranceItem>

          <HeroEntranceItem>
            <HeroActions
              resumePath={site.resumePath}
              social={site.social}
              availability={site.availability}
            />
          </HeroEntranceItem>
        </HeroEntrance>
      </Container>
    </section>
  );
}

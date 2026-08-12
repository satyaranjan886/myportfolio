import { Container } from "@/components/ui/container";
import { getTechnologyStripLabel } from "@/content/sections";
import { getTechnologies } from "@/content/skills";
import { cn } from "@/lib/utils";

export type TechnologyStripProps = {
  technologies?: string[];
  label?: string;
  className?: string;
};

/**
 * Compact trust strip. Content-driven, CSS-only scroll on small screens.
 */
export function TechnologyStrip({
  technologies = getTechnologies(),
  label = getTechnologyStripLabel(),
  className,
}: TechnologyStripProps) {
  if (technologies.length === 0) return null;

  return (
    <section
      aria-labelledby="technology-strip-heading"
      className={cn(
        "border-b border-border bg-muted/35",
        className,
      )}
    >
      <Container className="py-5 sm:py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <h2
            id="technology-strip-heading"
            className="shrink-0 font-mono text-[0.7rem] font-medium tracking-[0.18em] text-muted-foreground uppercase"
          >
            {label}
          </h2>

          <div className="tech-strip-scroller relative min-w-0 flex-1">
            <ul className="flex items-center gap-x-1 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {technologies.map((tech, index) => (
                <li key={tech} className="flex shrink-0 items-center">
                  {index > 0 ? (
                    <span
                      aria-hidden
                      className="mx-2.5 hidden h-1 w-1 rounded-full bg-border sm:mx-3 sm:inline-block"
                    />
                  ) : null}
                  {index > 0 ? (
                    <span
                      aria-hidden
                      className="mx-2 text-border sm:hidden"
                    >
                      /
                    </span>
                  ) : null}
                  <span className="whitespace-nowrap font-mono text-sm tracking-wide text-foreground/85">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

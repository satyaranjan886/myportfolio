import Link from "next/link";
import {
  LayoutDashboard,
  Layers,
  Server,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/content/home";
import { getServicesHomeHeading } from "@/content/sections";

const icons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  server: Server,
  layout: LayoutDashboard,
  layers: Layers,
  smartphone: Smartphone,
};

/**
 * Services — 5 condensed tiles (AI/LLM, Backend, SaaS, Full-stack, Mobile),
 * each with an inline icon, one-sentence blurb, and 3–4 chips. Links to
 * /services for detail.
 */
export function ServicesTilesSection({ className }: { className?: string }) {
  const { label, description, linkLabel, linkHref, tiles } = home.services;
  const heading = getServicesHomeHeading();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={"border-b border-border " + (className ?? "")}
    >
      <Container className="py-[var(--ds-section-md)] sm:py-[var(--ds-section-lg)]">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">{heading.eyebrow}</p>
            <h2 id="services-heading" className="type-section text-foreground">
              {heading.title}
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground prose-measure">
              {description}
            </p>
          </div>
          <Link
            href={linkHref}
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            {linkLabel} →
          </Link>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {tiles.map((tile, i) => {
            const Icon = (tile.icon && icons[tile.icon]) || Layers;
            return (
              <li key={tile.id} className="bg-card p-6">
                <ScrollReveal delayMs={Math.min(i * 60, 200)}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-[var(--ds-radius-md)] border border-border text-accent">
                    <Icon className="h-4 w-4" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                    {tile.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tile.blurb}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {tile.chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-[var(--ds-radius-sm)] border border-border px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

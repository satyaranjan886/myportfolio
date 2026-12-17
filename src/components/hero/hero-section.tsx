import Link from "next/link";
import { HeroBackground } from "@/components/hero/hero-background";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { absoluteAssetPath } from "@/lib/utils";
import { cn } from "@/lib/utils";

/**
 * Hero — left-aligned, asymmetric. The LCP element (the name) and the CTA
 * pair are plain SSR markup: NO scroll-reveal / opacity gating, so the page
 * paints instantly, with JS off, and LCP is not deferred to hydration.
 * (Scroll-reveal is reserved for below-the-fold section headers + cards.)
 */
/** A metric slot still containing a {{…}} placeholder must never render. */
const isSupplied = (value: string) => !value.includes("{{");

export function HeroSection({ className }: { className?: string }) {
  const h = home.hero;
  const resumeHref = absoluteAssetPath(h.secondaryCta.href);
  const metrics = h.metrics.filter(
    (m) => isSupplied(m.value) && isSupplied(m.label),
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className={cn("relative isolate overflow-hidden border-b border-border", className)}
    >
      <HeroBackground />

      <Container className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col justify-center py-[var(--ds-section-md)] sm:py-[var(--ds-section-lg)]">
        <div className="max-w-3xl space-y-8">
          <p className="eyebrow-accent">{h.eyebrow}</p>

          <h1 id="hero-heading" className="type-display text-foreground">
            {h.name}
          </h1>

          <p className="max-w-2xl text-body leading-relaxed text-muted-foreground">
            {h.valueProp}
          </p>

          {/* Metric proof line — only supplied metrics render */}
          {metrics.length > 0 ? (
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-semibold tracking-tight text-foreground">
                    {m.value}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {m.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={h.primaryCta.href}
              className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
            >
              {h.primaryCta.label}
            </Link>
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              title="Download Satyaranjan Swain's resume (PDF)"
              download="Satyaranjan_Swain_Resume.pdf"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              {h.secondaryCta.label}
            </a>
          </div>

          <p className="font-mono text-xs tracking-wide text-muted-foreground">
            {site.availability.label}
          </p>
        </div>
      </Container>
    </section>
  );
}

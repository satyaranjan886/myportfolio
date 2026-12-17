import Link from "next/link";
import { ScrollReveal } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/content/home";
import { site } from "@/content/site";

/**
 * Contact pre-footer — full-bleed dark band, big type, lots of air:
 * "Have a project in mind?" + one line + primary CTA + email secondary.
 */
export function ContactBandSection({ className }: { className?: string }) {
  const c = home.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={"border-b border-border " + (className ?? "")}
    >
      <Container className="py-[var(--ds-section-lg)] sm:py-[calc(var(--ds-section-lg)*1.5)]">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <ScrollReveal>
            <h2 id="contact-heading" className="type-display text-foreground">
              {c.title}
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-body">
              {c.line}
            </p>
          </ScrollReveal>
          <ScrollReveal delayMs={120}>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href={c.primary.href}
                className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
              >
                {c.primary.label}
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="link-underline font-mono text-sm text-muted-foreground hover:text-foreground"
              >
                {site.email}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}

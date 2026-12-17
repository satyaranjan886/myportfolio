import { ScrollReveal } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { home } from "@/content/home";

/**
 * How I work — 4 compact steps (Discover → Scope → Build → Handoff),
 * numbered in mono, one line each.
 */
export function HowIWorkSection({ className }: { className?: string }) {
  const { label, steps } = home.howIWork;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className={"border-b border-border " + (className ?? "")}
    >
      <Container className="py-[var(--ds-section-md)] sm:py-[var(--ds-section-lg)]">
        <div className="mb-10 space-y-3">
          <p className="eyebrow">{label}</p>
          <h2 id="process-heading" className="type-section text-foreground">
            A process built for outcomes
          </h2>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.n} className="bg-card p-6">
              <ScrollReveal delayMs={i * 70}>
                <p className="eyebrow-accent">{step.n}</p>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.line}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

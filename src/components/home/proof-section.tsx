import { ScrollReveal } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { home } from "@/content/home";

const isPlaceholder = (value: string) => value.startsWith("{{");

/**
 * Proof band — 2–3 testimonials (short blockquotes) + a 3-number metrics
 * strip. Placeholder lines render as a quiet "proof coming soon" state
 * rather than invented quotes.
 */
export function ProofSection({ className }: { className?: string }) {
  const { description, metrics, testimonials } = home.proof;
  const filledQuotes = testimonials.filter(
    (t) => !isPlaceholder(t.quote) && t.quote.trim().length > 0,
  );

  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className={"border-b border-border bg-muted/20 " + (className ?? "")}
    >
      <Container className="py-[var(--ds-section-md)] sm:py-[var(--ds-section-lg)]">
        <div className="mb-10 space-y-3">
          <p className="eyebrow">Proof</p>
          <h2 id="proof-heading" className="type-section text-foreground">
            Results over adjectives
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* 3-number metrics strip */}
          <div className="grid content-start gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border sm:grid-cols-3 lg:grid-cols-1">
            {metrics.map((m, i) => (
              <div key={i} className="bg-card p-6">
                <ScrollReveal delayMs={i * 80}>
                  <p className="font-mono text-3xl font-semibold tracking-tight text-foreground">
                    {m.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.label}</p>
                </ScrollReveal>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="space-y-6">
            {filledQuotes.length > 0 ? (
              filledQuotes.map((t, i) => (
                <ScrollReveal key={i} delayMs={i * 100}>
                  <blockquote className="border-l-2 border-accent pl-5">
                    <p className="text-base leading-relaxed text-foreground">
                      “{t.quote}”
                    </p>
                    <footer className="mt-3 eyebrow">{t.role}</footer>
                  </blockquote>
                </ScrollReveal>
              ))
            ) : (
              <div className="rounded-[var(--ds-radius-lg)] border border-dashed border-border p-6 text-sm text-muted-foreground">
                {description}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

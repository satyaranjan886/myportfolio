import { ScrollReveal } from "@/components/animations";
import { Container } from "@/components/ui/container";
import { home } from "@/content/home";

/**
 * Core stack — 4 capability clusters in a clean grid (the home's condensed
 * stack). The full long-tail list stays on /about.
 */
export function CoreStackSection({ className }: { className?: string }) {
  const { label, clusters } = home.coreStack;

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className={"border-b border-border bg-muted/20 " + (className ?? "")}
    >
      <Container className="py-[var(--ds-section-md)] sm:py-[var(--ds-section-lg)]">
        <div className="mb-10 flex items-baseline justify-between gap-4">
          <h2 id="stack-heading" className="type-section text-foreground">
            {label}
          </h2>
          <p className="eyebrow">Four capabilities</p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {clusters.map((cluster, i) => (
            <div key={cluster.label} className="bg-card p-6">
              <ScrollReveal delayMs={i * 70}>
                <p className="eyebrow-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
                  {cluster.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {cluster.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[var(--ds-radius-sm)] border border-border px-2 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

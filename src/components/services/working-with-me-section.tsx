import { ScrollReveal } from "@/components/animations";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { getWorkingWithMe } from "@/content/services";

/**
 * Step 4d — "Working with me": the engagement process, what a good brief
 * includes, and the response-time commitment. Content lives in
 * src/content/services/index.ts (workingWithMe).
 */
export function WorkingWithMeSection({
  className,
}: {
  className?: string;
}) {
  const wwm = getWorkingWithMe();

  return (
    <Section
      id="working-with-me"
      spacing="md"
      aria-labelledby="wwm-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
        <div className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Engagement</p>
            <h2 id="wwm-heading" className="type-section text-foreground">
              {wwm.title}
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground prose-measure">
              {wwm.introduction}
            </p>
          </div>

          {/* Discovery → Scope → Build → Handoff */}
          <ol className="grid gap-px overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {wwm.process.map((step, i) => (
              <li key={step.step} className="bg-card p-6">
                <ScrollReveal delayMs={i * 70}>
                  <p className="eyebrow-accent">{step.step}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.line}
                  </p>
                </ScrollReveal>
              </li>
            ))}
          </ol>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* What a good brief includes */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                A good brief includes
              </h3>
              <ul className="space-y-3">
                {wwm.brief.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span className="text-body leading-relaxed text-muted-foreground prose-measure">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Response-time commitment */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Response commitment
              </h3>
              <div className="rounded-[var(--ds-radius-lg)] border border-border bg-muted/40 p-5">
                <p className="text-body leading-relaxed text-foreground prose-measure">
                  {wwm.responseCommitment}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}

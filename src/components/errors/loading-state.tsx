import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function LoadingState({
  label = "Loading",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <main
      className={cn("flex flex-1 py-[var(--ds-section-md)]", className)}
      aria-busy="true"
      aria-live="polite"
    >
      <Container className="max-w-2xl space-y-6">
        <p className="sr-only">{label}</p>
        <div className="h-8 w-48 animate-pulse rounded-[var(--ds-radius-md)] bg-muted" />
        <div className="space-y-3 rounded-[var(--ds-radius-lg)] border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        </div>
      </Container>
    </main>
  );
}

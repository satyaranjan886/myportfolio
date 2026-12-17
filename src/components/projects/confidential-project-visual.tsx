import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export function ConfidentialProjectVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_62%)] px-6 text-center",
        className,
      )}
    >
      <div className="rounded-full border border-border/70 bg-background/70 p-3">
        <Lock className="h-5 w-5 text-accent" aria-hidden />
      </div>
      <div className="space-y-1.5">
        <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Confidential project
        </p>
        <p className="text-sm font-medium text-foreground">Client work — NDA</p>
      </div>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        Client implementation details are intentionally not publicly disclosed.
      </p>
    </div>
  );
}

import { cn } from "@/lib/utils";
import type { SiteAvailability } from "@/types";

export function HeroAvailability({
  availability,
  className,
}: {
  availability: SiteAvailability;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs tracking-wide sm:text-sm",
        availability.isAvailable ? "text-success" : "text-muted-foreground",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block h-2 w-2 rounded-full",
          availability.isAvailable
            ? "bg-success shadow-[0_0_0_4px_color-mix(in_oklab,var(--success)_22%,transparent)]"
            : "bg-muted-foreground/50",
        )}
      />
      <span>{availability.label}</span>
    </p>
  );
}

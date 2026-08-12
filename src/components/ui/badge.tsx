import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "success" | "outline" | "muted";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-muted text-foreground",
  accent: "bg-accent-soft text-accent",
  success: "bg-success/15 text-success",
  outline: "border border-border text-muted-foreground",
  muted: "bg-transparent text-muted-foreground",
};

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--ds-radius-sm)] px-2 py-0.5 font-mono text-xs tracking-wide",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

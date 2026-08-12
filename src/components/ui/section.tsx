import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

type SectionSpacing = "sm" | "md" | "lg";

const spacingClasses: Record<SectionSpacing, string> = {
  sm: "py-[var(--ds-section-sm)]",
  md: "py-[var(--ds-section-md)]",
  lg: "py-[var(--ds-section-lg)]",
};

export type SectionProps = React.HTMLAttributes<HTMLElement> & {
  spacing?: SectionSpacing;
  contained?: boolean;
};

export function Section({
  className,
  spacing = "md",
  contained = true,
  children,
  id,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        spacingClasses[spacing],
        id && "scroll-mt-[calc(var(--header-height)+1rem)]",
        className,
      )}
      {...props}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}

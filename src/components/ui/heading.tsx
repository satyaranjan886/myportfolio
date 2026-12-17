import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

const levelClasses: Record<HeadingLevel, string> = {
  // H1 — display level of the 3-type scale
  h1: "type-display text-balance text-foreground",
  // H2 — section level
  h2: "type-section text-balance text-foreground",
  h3: "text-lg font-semibold tracking-tight text-balance text-foreground sm:text-xl",
  h4: "text-base font-semibold tracking-tight text-balance text-foreground sm:text-lg",
};

export type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & {
  as?: HeadingLevel;
  eyebrow?: string;
  description?: string;
};

export function Heading({
  as = "h2",
  className,
  eyebrow,
  description,
  children,
  ...props
}: HeadingProps) {
  const Tag = as;

  return (
    <div className={cn("space-y-4", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag className={levelClasses[as]} {...props}>
        {children}
      </Tag>
      {description ? (
        <p className="max-w-2xl text-body leading-relaxed text-muted-foreground prose-measure">
          {description}
        </p>
      ) : null}
    </div>
  );
}

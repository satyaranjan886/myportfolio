import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

const levelClasses: Record<HeadingLevel, string> = {
  h1: "text-2xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl",
  h2: "text-xl font-semibold tracking-tight text-balance sm:text-3xl",
  h3: "text-lg font-semibold tracking-tight sm:text-xl",
  h4: "text-base font-semibold tracking-tight sm:text-lg",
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
    <div className={cn("space-y-3", className)}>
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <Tag className={levelClasses[as]} {...props}>
        {children}
      </Tag>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

import { cn } from "@/lib/utils";

type ContainerWidth = "default" | "narrow" | "wide";

const widthClasses: Record<ContainerWidth, string> = {
  default: "max-w-[var(--container-max)]",
  narrow: "max-w-3xl",
  wide: "max-w-7xl",
};

export type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  width?: ContainerWidth;
};

export function Container({
  className,
  width = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        widthClasses[width],
        className,
      )}
      {...props}
    />
  );
}

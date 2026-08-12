import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type TechBadgeProps = {
  label: string;
  className?: string;
};

export function TechBadge({ label, className }: TechBadgeProps) {
  return (
    <Badge variant="outline" className={cn("border-border/80", className)}>
      {label}
    </Badge>
  );
}

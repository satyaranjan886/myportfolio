import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TechBadge } from "@/components/ui/tech-badge";
import { cn } from "@/lib/utils";
import type { AboutFocusArea } from "@/types";

export function AboutFocusCard({
  area,
  className,
}: {
  area: AboutFocusArea;
  className?: string;
}) {
  return (
    <Card interactive className={cn("h-full", className)}>
      <CardHeader>
        <h3 className="text-lg font-semibold tracking-tight">{area.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {area.description}
        </p>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-wrap gap-2">
          {area.topics.map((topic) => (
            <li key={topic}>
              <TechBadge label={topic} />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

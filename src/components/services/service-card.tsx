import {
  Layers,
  LayoutDashboard,
  Server,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

const icons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  server: Server,
  layout: LayoutDashboard,
  layers: Layers,
  smartphone: Smartphone,
};

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const Icon = (service.icon && icons[service.icon]) || Layers;

  return (
    <Card interactive className={cn("h-full", className)}>
      <CardHeader className="space-y-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--ds-radius-md)] border border-border bg-muted text-accent transition-transform duration-200 group-hover:scale-105">
          <Icon className="h-4 w-4" aria-hidden />
        </div>
        <h2 className="text-lg font-semibold tracking-tight">{service.title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.summary}
        </p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {service.offerings.map((offering) => (
            <li
              key={offering}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <span
                aria-hidden
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
              />
              <span>{offering}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

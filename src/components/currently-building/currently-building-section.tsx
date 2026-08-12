import { ScrollReveal } from "@/components/animations";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getCurrentlyBuildingHeading } from "@/content/sections";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import type { BuildingStatus, CurrentlyBuildingItem } from "@/types";

const statusCopy: Record<BuildingStatus, string> = {
  active: "Active",
  paused: "Paused",
  planned: "Planned",
};

function StatusDot({ status }: { status: BuildingStatus }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mt-1.5 h-2 w-2 shrink-0 rounded-full",
        status === "active" &&
          "bg-success shadow-[0_0_0_4px_color-mix(in_oklab,var(--success)_20%,transparent)]",
        status === "paused" && "bg-muted-foreground/50",
        status === "planned" && "border border-border bg-transparent",
      )}
    />
  );
}

function BuildingRow({ item }: { item: CurrentlyBuildingItem }) {
  return (
    <li className="flex items-start gap-3 border-b border-border/70 px-4 py-3 last:border-b-0 sm:px-5">
      <StatusDot status={item.status} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium tracking-tight text-foreground">
            {item.label}
          </p>
          <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
            {statusCopy[item.status]}
          </p>
        </div>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          {item.category}
        </p>
      </div>
      <span className="sr-only">Status: {statusCopy[item.status]}</span>
    </li>
  );
}

export function CurrentlyBuildingSection({
  className,
}: {
  className?: string;
}) {
  const items = site.currentlyBuilding;
  const heading = getCurrentlyBuildingHeading();

  if (items.length === 0) return null;

  const activeCount = items.filter((item) => item.status === "active").length;

  return (
    <Section
      id="currently-building"
      spacing="md"
      aria-labelledby="currently-building-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <Heading
          as="h2"
          id="currently-building-heading"
          eyebrow={heading.eyebrow}
          description={heading.description}
        >
          {heading.title}
        </Heading>

        <div className="overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-card shadow-[var(--shadow-soft)]">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-3 sm:px-5">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {heading.title}
            </p>
            <p className="font-mono text-xs tabular-nums text-muted-foreground">
              {activeCount} active
            </p>
          </div>
          <ul>
            {items.map((item) => (
              <BuildingRow key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </div>
      </ScrollReveal>
    </Section>
  );
}

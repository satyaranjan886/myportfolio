import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TimelineItem } from "@/components/ui/timeline-item";
import type { ExperienceItem } from "@/types";

export function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="space-y-8">
      {items.map((item, index) => (
        <li key={item.id}>
          <ScrollReveal delayMs={Math.min(index * 60, 180)}>
            <TimelineItem item={item} />
          </ScrollReveal>
        </li>
      ))}
    </ol>
  );
}

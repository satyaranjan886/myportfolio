import { TechBadge } from "@/components/ui/tech-badge";
import { cn, isContentTodo } from "@/lib/utils";
import type { ExperienceItem } from "@/types";

function isIsoLikeDate(value: string): boolean {
  return /^\d{4}(-\d{2}(-\d{2})?)?$/.test(value);
}

export type TimelineItemProps = {
  item: ExperienceItem;
  className?: string;
};

export function TimelineItem({ item, className }: TimelineItemProps) {
  const startDateTime = isIsoLikeDate(item.startDate)
    ? item.startDate
    : undefined;
  const endDateTime =
    item.endDate !== "present" && isIsoLikeDate(item.endDate)
      ? item.endDate
      : undefined;

  return (
    <article
      className={cn(
        "relative grid gap-3 border-l border-border pl-6 sm:grid-cols-[10rem_1fr] sm:gap-8",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-background"
      />

      <p className="font-mono text-xs tracking-wide text-muted-foreground sm:pt-1">
        <time dateTime={startDateTime}>{item.startDate}</time>
        <span aria-hidden> — </span>
        {item.endDate === "present" ? (
          <time dateTime={new Date().toISOString().slice(0, 7)}>Present</time>
        ) : (
          <time dateTime={endDateTime}>{item.endDate}</time>
        )}
      </p>

      <div className="space-y-4 pb-2">
        <header className="space-y-1">
          <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground/90">{item.company}</span>
            {item.location ? (
              <>
                <span aria-hidden> · </span>
                <span>{item.location}</span>
              </>
            ) : null}
          </p>
          {isContentTodo(item.contentStatus) ? (
            <p className="font-mono text-xs text-accent">Editable sample</p>
          ) : null}
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        {item.accomplishments.length > 0 ? (
          <div className="space-y-2">
            <h4 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Key accomplishments
            </h4>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
              {item.accomplishments.map((accomplishment) => (
                <li key={accomplishment}>{accomplishment}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {item.technologies.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {item.technologies.map((tech) => (
              <li key={tech}>
                <TechBadge label={tech} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

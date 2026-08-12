"use client";

import { cn } from "@/lib/utils";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import type { ProjectCategory } from "@/types";

export type ProjectFilterValue = "All" | ProjectCategory;

const FILTERS: ProjectFilterValue[] = ["All", ...PROJECT_CATEGORIES];

export function ProjectFilters({
  value,
  onChange,
  counts,
  className,
}: {
  value: ProjectFilterValue;
  onChange: (value: ProjectFilterValue) => void;
  counts: Record<ProjectFilterValue, number>;
  className?: string;
}) {
  return (
    <fieldset
      className={cn(
        "-mx-4 border-0 px-4 sm:mx-0 sm:px-0",
        className,
      )}
    >
      <legend className="sr-only">Filter projects by category</legend>
      <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTERS.map((filter) => {
          const selected = value === filter;
          const count = counts[filter] ?? 0;
          const disabled = filter !== "All" && count === 0;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(filter)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "disabled:cursor-not-allowed disabled:opacity-40",
                selected
                  ? "border-accent bg-accent-soft text-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground",
              )}
            >
              <span>{filter}</span>
              <span className="font-mono text-xs tabular-nums opacity-70">
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

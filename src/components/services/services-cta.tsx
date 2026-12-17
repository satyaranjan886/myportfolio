import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { getServicesCta } from "@/content/cta";
import { cn } from "@/lib/utils";

export function ServicesCta({ className }: { className?: string }) {
  const cta = getServicesCta();

  return (
    <aside
      className={cn(
        "rounded-[var(--ds-radius-lg)] border border-border bg-muted/40 p-6 sm:p-8",
        className,
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {cta.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {cta.description}
          </p>
        </div>
        <Link
          href={cta.href}
          className={buttonVariants({
            size: "lg",
            className: "w-full shrink-0 sm:w-auto",
          })}
        >
          {cta.buttonLabel}
        </Link>
      </div>
    </aside>
  );
}

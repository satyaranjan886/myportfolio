"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { NavItem } from "@/components/ui/nav-item";
import { buttonVariants } from "@/components/ui/button";
import { PRIMARY_NAV, SECONDARY_NAV } from "@/lib/constants";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  displayName: string;
  panelId: string;
};

export function MobileNav({
  open,
  onOpenChange,
  displayName,
  panelId,
}: MobileNavProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  useFocusTrap(panelRef, open);

  useEffect(() => {
    onOpenChange(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- close only on route change
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      id={panelId}
      className="fixed inset-0 z-50 md:hidden"
      aria-hidden={false}
    >
      <div
        role="presentation"
        aria-hidden="true"
        className="absolute inset-0 bg-foreground/40 opacity-100 motion-reduce:transition-none"
        onClick={() => onOpenChange(false)}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "absolute inset-x-0 top-[var(--header-height)] flex flex-col border-b border-border bg-background shadow-[var(--shadow-lift)] pb-[env(safe-area-inset-bottom)] max-h-[calc(100dvh-var(--header-height))] overflow-y-auto",
          !reduceMotion &&
            "animate-[mobile-nav-in_220ms_ease-out] motion-reduce:animate-none",
        )}
      >
        <div className="flex h-[var(--header-height)] items-center justify-between border-b border-border px-4">
          <p className="font-semibold tracking-tight">{displayName}</p>
          <button
            ref={closeRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--ds-radius-md)] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close menu"
            onClick={() => onOpenChange(false)}
          >
            <span aria-hidden className="text-lg leading-none">
              ×
            </span>
          </button>
        </div>

        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
        >
          {PRIMARY_NAV.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={item.label}
              active={
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
              }
              variant="pill"
              className="min-h-11 w-full justify-start"
              onClick={() => onOpenChange(false)}
            />
          ))}
          <div className="my-3 border-t border-border" />
          <div className="flex flex-col gap-2">
            {SECONDARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className={buttonVariants({
                  variant: item.href === "/contact" ? "primary" : "outline",
                  size: "md",
                  className: "w-full",
                })}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-[var(--ds-radius-md)] border border-border px-3 py-2 md:hidden">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </div>
  );
}

export function MobileMenuButton({
  open,
  onOpenChange,
  controlsId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  controlsId: string;
}) {
  return (
    <button
      type="button"
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--ds-radius-md)] text-foreground hover:bg-muted md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={() => onOpenChange(!open)}
    >
      <span aria-hidden className="flex w-4 flex-col gap-1">
        <span
          className={cn(
            "block h-0.5 w-full origin-center bg-current transition-transform duration-200",
            open && "translate-y-[6px] rotate-45",
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-full bg-current transition-opacity duration-200",
            open && "opacity-0",
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-full origin-center bg-current transition-transform duration-200",
            open && "-translate-y-[6px] -rotate-45",
          )}
        />
      </span>
    </button>
  );
}

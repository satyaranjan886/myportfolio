"use client";

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import {
  fadeOnly,
  fadeUp,
  motionDuration,
  motionEase,
} from "@/components/animations/motion-tokens";
import { Button } from "@/components/ui/button";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { cn } from "@/lib/utils";

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}: DialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : motionDuration.fast;

  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            role="presentation"
            aria-hidden="true"
            className="absolute inset-0 bg-foreground/40"
            initial={fadeOnly.hidden}
            animate={fadeOnly.visible}
            exit={fadeOnly.hidden}
            transition={{ duration, ease: motionEase }}
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(
              "relative z-10 w-full max-w-lg max-h-[min(90dvh,calc(100dvh-2rem))] overflow-y-auto overscroll-contain rounded-[var(--ds-radius-lg)] border border-border bg-card p-6 text-card-foreground shadow-[var(--shadow-lift)]",
              className,
            )}
            initial={reduceMotion ? fadeOnly.hidden : fadeUp.hidden}
            animate={reduceMotion ? fadeOnly.visible : fadeUp.visible}
            exit={reduceMotion ? fadeOnly.hidden : fadeUp.hidden}
            transition={{ duration, ease: motionEase }}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h2 id={titleId} className="text-lg font-semibold tracking-tight">
                  {title}
                </h2>
                {description ? (
                  <p
                    id={descriptionId}
                    className="text-sm text-muted-foreground"
                  >
                    {description}
                  </p>
                ) : null}
              </div>
              <Button
                ref={closeRef}
                variant="ghost"
                size="sm"
                aria-label="Close dialog"
                className="min-h-11 min-w-11 shrink-0 px-0"
                onClick={() => onOpenChange(false)}
              >
                <X aria-hidden className="h-4 w-4" />
              </Button>
            </div>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

"use client";

import {
  cloneElement,
  isValidElement,
  useId,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type TooltipTriggerProps = HTMLAttributes<HTMLElement> & {
  "aria-describedby"?: string;
};

export type TooltipProps = {
  content: ReactNode;
  children: ReactElement<TooltipTriggerProps>;
  className?: string;
  side?: "top" | "bottom";
};

export function Tooltip({
  content,
  children,
  className,
  side = "top",
}: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  if (!isValidElement<TooltipTriggerProps>(children)) {
    return children;
  }

  const describedBy = [
    children.props["aria-describedby"],
    open ? id : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  const trigger = cloneElement(children, {
    "aria-describedby": describedBy || undefined,
    onMouseEnter: (event) => {
      setOpen(true);
      children.props.onMouseEnter?.(event);
    },
    onMouseLeave: (event) => {
      setOpen(false);
      children.props.onMouseLeave?.(event);
    },
    onFocus: (event) => {
      setOpen(true);
      children.props.onFocus?.(event);
    },
    onBlur: (event) => {
      setOpen(false);
      children.props.onBlur?.(event);
    },
  });

  return (
    <span className={cn("relative inline-flex", className)}>
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 w-max max-w-xs -translate-x-1/2 rounded-[var(--ds-radius-md)] border border-border bg-card px-2.5 py-1.5 text-xs text-card-foreground shadow-[var(--shadow-soft)] transition-opacity duration-150",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          open ? "opacity-100" : "opacity-0",
        )}
      >
        {content}
      </span>
    </span>
  );
}

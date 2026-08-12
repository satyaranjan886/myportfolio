import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Primary page landmark — single `#main-content` target for skip links.
 */
export function MainContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={cn("flex-1 outline-none", className)}
    >
      {children}
    </main>
  );
}

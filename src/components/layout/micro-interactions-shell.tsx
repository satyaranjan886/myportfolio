"use client";

import type { ReactNode } from "react";
import { HashScroll } from "@/components/ui/hash-scroll";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { ToastProvider } from "@/components/ui/toast-provider";

export function MicroInteractionsShell({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <ScrollProgress />
      <HashScroll />
      {children}
    </ToastProvider>
  );
}

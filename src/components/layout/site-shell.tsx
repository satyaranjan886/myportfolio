import type { ReactNode } from "react";
import { MicroInteractionsShell } from "@/components/layout/micro-interactions-shell";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDisplayName } from "@/lib/site";

export function SiteShell({ children }: { children: ReactNode }) {
  const displayName = getDisplayName();

  return (
    <MicroInteractionsShell>
      <SiteHeader displayName={displayName} />
      <div className="flex flex-1 flex-col min-w-0">{children}</div>
      <SiteFooter />
    </MicroInteractionsShell>
  );
}

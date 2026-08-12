"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MobileMenuButton,
  MobileNav,
} from "@/components/navigation/mobile-nav";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Container } from "@/components/ui/container";
import { NavItem } from "@/components/ui/nav-item";
import { buttonVariants } from "@/components/ui/button";
import { PRIMARY_NAV, SECONDARY_NAV } from "@/lib/constants";

export function SiteHeader({ displayName }: { displayName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  return (
    <div className="print:hidden">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md transition-colors">
        <Container className="flex h-[var(--header-height)] min-w-0 items-center justify-between gap-2 sm:gap-3">
          <Link
            href="/"
            className="min-w-0 max-w-[42%] truncate text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--ds-radius-sm)] sm:max-w-none sm:shrink-0"
          >
            {displayName}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 md:flex"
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
              />
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <ThemeToggle />
            <div className="hidden items-center gap-2 md:flex">
              {SECONDARY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={buttonVariants({
                    variant: item.href === "/contact" ? "primary" : "outline",
                    size: "sm",
                  })}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <MobileMenuButton
              open={open}
              onOpenChange={setOpen}
              controlsId={menuId}
            />
          </div>
        </Container>
      </header>

      <MobileNav
        open={open}
        onOpenChange={setOpen}
        displayName={displayName}
        panelId={menuId}
      />
    </div>
  );
}

import Link from "next/link";
import { cn } from "@/lib/utils";

export type NavItemProps = {
  href: string;
  label: string;
  active?: boolean;
  className?: string;
  onClick?: () => void;
  variant?: "underline" | "pill";
};

export function NavItem({
  href,
  label,
  active = false,
  className,
  onClick,
  variant = "underline",
}: NavItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex min-h-11 items-center px-1 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground",
        variant === "underline" &&
          "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-200 after:scale-x-0 hover:after:scale-x-100",
        variant === "underline" && active && "text-foreground after:scale-x-100",
        variant === "pill" &&
          "rounded-[var(--ds-radius-md)] px-3 hover:bg-muted/80",
        variant === "pill" && active && "bg-accent-soft text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}

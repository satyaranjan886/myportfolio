"use client";

import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/ui/toast-provider";
import { useCopyToClipboard } from "@/lib/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

function emailFromHref(href: string): string {
  return href.replace(/^mailto:/i, "").trim();
}

export function CopyEmailButton({
  email,
  href,
  className,
  variant = "icon",
}: {
  email?: string;
  href?: string;
  className?: string;
  variant?: "icon" | "inline";
}) {
  const { showToast } = useToast();
  const { copy, copied } = useCopyToClipboard();
  const value = email ?? (href ? emailFromHref(href) : "");

  if (!value) return null;

  const handleCopy = async () => {
    const success = await copy(value);
    if (success) {
      showToast({ message: "Email copied to clipboard" });
    } else {
      showToast({ message: "Could not copy email" });
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "link-underline inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--ds-radius-sm)]",
          className,
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-success" aria-hidden />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden />
        )}
        {copied ? "Copied" : "Copy email"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className={cn(
        "icon-hover inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--ds-radius-md)] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {copied ? (
        <Check className="h-4 w-4 text-success" aria-hidden />
      ) : (
        <Copy className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}

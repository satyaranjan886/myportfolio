import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type SocialNetwork = "github" | "linkedin" | "email";

const labels: Record<SocialNetwork, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  email: "Email",
};

export type SocialLinkProps = {
  network: SocialNetwork;
  href: string;
  className?: string;
  showLabel?: boolean;
};

export function SocialLink({
  network,
  href,
  className,
  showLabel = false,
}: SocialLinkProps) {
  const label = labels[network];
  const isExternal = network !== "email";

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={label}
      className={cn(
        "icon-hover inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--ds-radius-md)] text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        showLabel && "px-3",
        className,
      )}
    >
      {network === "github" ? (
        <GitHubIcon className="h-4 w-4" />
      ) : network === "linkedin" ? (
        <LinkedInIcon className="h-4 w-4" />
      ) : (
        <Mail className="h-4 w-4" aria-hidden />
      )}
      {showLabel ? <span className="text-sm">{label}</span> : null}
    </a>
  );
}

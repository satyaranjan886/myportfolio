import Link from "next/link";
import { EmailWithCopy } from "@/components/ui/email-with-copy";
import { SocialLink } from "@/components/ui/social-link";
import { TextLink } from "@/components/ui/text-link";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { FOOTER_CONNECT_NAV, PRIMARY_NAV } from "@/lib/constants";
import { getDisplayName, getSiteEmailHref } from "@/lib/site";

export function SiteFooter() {
  const displayName = getDisplayName();
  const year = new Date().getFullYear();
  const emailHref = getSiteEmailHref();
  const emailLabel =
    site.social.email ??
    (site.email !== "PROJECT_CONTENT_TODO" ? site.email : undefined);

  return (
    <footer className="mt-auto border-t border-border bg-muted/25 print:hidden">
      <Container className="grid gap-10 py-10 sm:py-12 lg:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,0.8fr))]">
        <div className="space-y-4">
          <Link
            href="/"
            className="link-underline inline-block text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            {displayName}
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.tagline}
          </p>
          <div className="flex items-center gap-1 pt-1">
            {site.social.github ? (
              <SocialLink network="github" href={site.social.github} />
            ) : null}
            {site.social.linkedin ? (
              <SocialLink network="linkedin" href={site.social.linkedin} />
            ) : null}
            {emailHref ? <SocialLink network="email" href={emailHref} /> : null}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Navigate
          </p>
          <nav aria-label="Footer navigation">
            <ul className="space-y-2 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <TextLink
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Connect
          </p>
          <nav aria-label="Footer connect">
            <ul className="space-y-2 text-sm">
              {FOOTER_CONNECT_NAV.map((item) => (
                <li key={item.href}>
                  <TextLink
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </TextLink>
                </li>
              ))}
              {emailLabel && emailHref ? (
                <li>
                  <EmailWithCopy
                    label={emailLabel}
                    href={emailHref}
                    linkClassName="text-muted-foreground hover:text-foreground"
                  />
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col gap-3 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              © {year} {displayName}
            </p>
            {site.privacyHref ? (
              <TextLink
                href={site.privacyHref}
                className="text-muted-foreground hover:text-foreground"
              >
                Privacy
              </TextLink>
            ) : null}
          </div>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </Container>
      </div>
    </footer>
  );
}

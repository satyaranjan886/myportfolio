import Link from "next/link";
import type { ReactNode } from "react";
import { MainContent } from "@/components/layout/main-content";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";

export function PageStatus({
  title,
  description,
  eyebrow = "Error",
  actions,
  className,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <MainContent className={cn("py-[var(--ds-section-md)]", className)}>
      <Container className="max-w-2xl">
        <div className="rounded-[var(--ds-radius-lg)] border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8">
          <Heading as="h1" eyebrow={eyebrow} description={description}>
            {title}
          </Heading>
          {actions ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions}
            </div>
          ) : null}
        </div>
      </Container>
    </MainContent>
  );
}

export function HomeLink({ className }: { className?: string }) {
  return (
    <Link href="/" className={buttonVariants({ size: "md", className })}>
      Back to home
    </Link>
  );
}

export function ContactLink({ className }: { className?: string }) {
  return (
    <Link
      href="/contact"
      className={buttonVariants({ variant: "outline", size: "md", className })}
    >
      Contact
    </Link>
  );
}

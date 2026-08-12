import Link from "next/link";
import type { ReactNode } from "react";
import { MainContent } from "@/components/layout/main-content";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

export function ArchitectureStub({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <MainContent className="py-[var(--ds-section-sm)]">
      <Container className="space-y-8">
        <Heading as="h1" eyebrow="Page" description={description}>
          {title}
        </Heading>
        {children}
        <p className="text-sm text-muted-foreground">
          Looking for primitives?{" "}
          <Link href="/design-system" className="text-accent hover:underline">
            Design system
          </Link>
        </p>
      </Container>
    </MainContent>
  );
}

import { ScrollReveal } from "@/components/animations";
import { ServiceCard } from "@/components/services/service-card";
import { ServicesCta } from "@/components/services/services-cta";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getAllServices } from "@/content/services";
import {
  getServicesHomeHeading,
  getServicesPageHeading,
} from "@/content/sections";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function ServicesSection({
  className,
  showPageLink = true,
  showCta = true,
  headingAs = "h2",
  variant = "home",
}: {
  className?: string;
  showPageLink?: boolean;
  showCta?: boolean;
  headingAs?: "h1" | "h2";
  variant?: "home" | "page";
}) {
  const services = getAllServices();
  const heading =
    variant === "page" ? getServicesPageHeading() : getServicesHomeHeading();

  return (
    <Section
      id="services"
      spacing="md"
      aria-labelledby="services-heading"
      className={cn("border-b border-border", className)}
    >
      <ScrollReveal>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            as={headingAs}
            id="services-heading"
            eyebrow={heading.eyebrow}
            description={heading.description}
          >
            {heading.title}
          </Heading>
          {showPageLink ? (
            <Link
              href="/services"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              All services
            </Link>
          ) : null}
        </div>

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>

        {showCta ? <ServicesCta /> : null}
      </div>
      </ScrollReveal>
    </Section>
  );
}

import {
  ContactLink,
  HomeLink,
  PageStatus,
} from "@/components/errors/page-status";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Page not found",
  description: "The page you requested doesn’t exist or may have moved.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <PageStatus
      eyebrow="404"
      title="Page not found"
      description="The page you’re looking for doesn’t exist, was moved, or the link may be outdated."
      actions={
        <>
          <HomeLink className="w-full sm:w-auto" />
          <Link
            href="/projects"
            className={buttonVariants({
              variant: "outline",
              size: "md",
              className: "w-full sm:w-auto",
            })}
          >
            View projects
          </Link>
          <ContactLink className="w-full sm:w-auto" />
        </>
      }
    />
  );
}

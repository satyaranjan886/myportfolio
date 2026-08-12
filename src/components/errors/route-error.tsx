"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ContactLink,
  HomeLink,
  PageStatus,
} from "@/components/errors/page-status";

export function RouteError({
  reset,
}: {
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary triggered");
  }, []);

  return (
    <PageStatus
      eyebrow="Something went wrong"
      title="We couldn’t load this page"
      description="An unexpected error occurred. You can try again or return home. If the problem continues, use the contact page to reach out."
      actions={
        <>
          <Button type="button" size="md" onClick={() => reset()}>
            Try again
          </Button>
          <HomeLink className="w-full sm:w-auto" />
          <ContactLink className="w-full sm:w-auto" />
        </>
      }
    />
  );
}

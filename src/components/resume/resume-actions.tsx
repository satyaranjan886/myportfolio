"use client";

import { Download, Printer } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ResumeActions({
  resumePath,
  className,
}: {
  resumePath?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden [&_a]:w-full [&_a]:sm:w-auto [&_button]:w-full [&_button]:sm:w-auto", className)}>
      {resumePath ? (
        <a
          href={resumePath}
          download
          className={buttonVariants({ size: "md" })}
        >
          <Download className="h-4 w-4" aria-hidden />
          Download Resume PDF
        </a>
      ) : null}
      <Button
        type="button"
        variant={resumePath ? "outline" : "primary"}
        onClick={() => window.print()}
      >
        <Printer className="h-4 w-4" aria-hidden />
        Print / Save as PDF
      </Button>
      {!resumePath ? (
        <p className="w-full text-sm text-muted-foreground">
          PDF download appears after you set{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            site.resumePath
          </code>{" "}
          (for example <span className="font-mono">/resume/resume.pdf</span>).
        </p>
      ) : null}
    </div>
  );
}

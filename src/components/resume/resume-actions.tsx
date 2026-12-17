"use client";

import { Download, Printer } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { absoluteAssetPath, cn } from "@/lib/utils";

export function ResumeActions({
  resumePath,
  className,
}: {
  resumePath?: string;
  className?: string;
}) {
  // Public-asset <a> tags are not auto-prefixed with the deployment base
  // path (GitHub Pages), so resolve it explicitly to stay basePath-aware.
  const resolvedPath = resumePath ? absoluteAssetPath(resumePath) : undefined;
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden [&_a]:w-full [&_a]:sm:w-auto [&_button]:w-full [&_button]:sm:w-auto", className)}>
      {resolvedPath ? (
        <a
          href={resolvedPath}
          target="_blank"
          rel="noopener noreferrer"
          title="Download Satyaranjan Swain's resume (PDF)"
          download="Satyaranjan_Swain_Resume.pdf"
          className={buttonVariants({ size: "md" })}
        >
          <Download className="h-4 w-4" aria-hidden />
          Download Resume PDF
        </a>
      ) : null}
      <Button
        type="button"
        variant={resolvedPath ? "outline" : "primary"}
        onClick={() => window.print()}
      >
        <Printer className="h-4 w-4" aria-hidden />
        Print / Save as PDF
      </Button>
      {!resolvedPath ? (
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

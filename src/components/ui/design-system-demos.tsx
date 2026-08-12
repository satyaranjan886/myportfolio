"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Dialog,
  Heading,
  MetricCard,
  TechBadge,
  Tooltip,
} from "@/components/ui";

export function DesignSystemDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Dialog primitive"
        description="Accessible modal with Escape, focus trap, focus return, and scroll lock."
      >
        <p className="text-sm text-muted-foreground">
          Use this pattern for confirmations and compact detail views.
        </p>
      </Dialog>
    </div>
  );
}

export function DesignSystemTooltipDemo() {
  return (
    <Tooltip content="Primary relational data store.">
      <Button variant="secondary" size="sm">
        Hover PostgreSQL
      </Button>
    </Tooltip>
  );
}

export function DesignSystemPrimitivesPreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardContent className="space-y-3 p-5">
          <Heading as="h3">Buttons & badges</Heading>
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="outline">Outline</Badge>
            <TechBadge label="FastAPI" />
          </div>
        </CardContent>
      </Card>
      <MetricCard
        label="Design tokens"
        value="OKLCH"
        hint="Light/dark surfaces with a restrained teal accent."
      />
    </div>
  );
}

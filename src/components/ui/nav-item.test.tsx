import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NavItem } from "@/components/ui/nav-item";

describe("NavItem", () => {
  it("exposes aria-current=page for the active route", () => {
    render(<NavItem href="/projects" label="Projects" active />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("does not set aria-current when inactive", () => {
    render(<NavItem href="/projects" label="Projects" active={false} />);
    expect(screen.getByRole("link", { name: "Projects" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});

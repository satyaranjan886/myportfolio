import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProjectFilters } from "@/components/projects/project-filters";

const counts = {
  All: 3,
  AI: 2,
  SaaS: 1,
  Backend: 1,
  Web: 0,
  Mobile: 0,
  Automation: 0,
};

describe("ProjectFilters", () => {
  it("announces the filter group to assistive tech", () => {
    render(
      <ProjectFilters value="All" onChange={() => {}} counts={counts} />,
    );
    expect(
      screen.getByRole("group", { name: /filter projects by category/i }),
    ).toBeInTheDocument();
  });

  it("calls onChange when a filter is selected", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <ProjectFilters value="All" onChange={onChange} counts={counts} />,
    );

    await user.click(screen.getByRole("button", { name: /^AI\s/i }));
    expect(onChange).toHaveBeenCalledWith("AI");
  });

  it("disables filters with zero results", () => {
    render(
      <ProjectFilters value="All" onChange={() => {}} counts={counts} />,
    );
    expect(screen.getByRole("button", { name: /Web/i })).toBeDisabled();
  });

  it("marks the active filter with aria-pressed", () => {
    render(
      <ProjectFilters value="AI" onChange={() => {}} counts={counts} />,
    );
    expect(screen.getByRole("button", { name: /^AI\s/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});

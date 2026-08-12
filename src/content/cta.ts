/**
 * Marketing CTAs — short conversion copy editable without touching components.
 */
export const ctaCopy = {
  services: {
    title: "Have a project in mind?",
    description:
      "Share the problem, constraints, and what done looks like. I will reply with the best next step — scoping, architecture, or a focused build plan.",
    buttonLabel: "Start a project",
    href: "/contact",
  },
} as const;

export function getServicesCta() {
  return ctaCopy.services;
}

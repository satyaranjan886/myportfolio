/**
 * Contact form delivery — the ONE place to point the /contact form.
 *
 * Default (recommended): Formspree free tier — works on fully static
 * hosting (GitHub Pages). Paste your Formspree form ID below, e.g.
 * "abcde123". Sign up: https://formspree.io (dashboard → your form ID).
 *
 * ALTERNATIVE — self-hosted endpoint: instead of a Formspree ID, POST the
 * same fields as JSON to your own serverless endpoint. Set
 * NEXT_PUBLIC_CONTACT_FORM_ENDPOINT to that URL (or copy the line marked
 * below) and it takes precedence over Formspree — no form code changes:
 *
 *   export const CONTACT_FORM_ENDPOINT_OVERRIDE = "{{API_ENDPOINT}}";
 *   // your handler receives: { name, email, message, company, budget }
 *   // (plus a "website" honeypot field that must stay empty)
 */

/** Replace with your Formspree form ID (the letters after formspree.io/f/). */
export const FORMSPREE_FORM_ID = "YOUR_FORM_ID";

const FORMSPREE_BASE_URL = "https://formspree.io/f/";

/** Explicit override — set to a self-hosted JSON endpoint to skip Formspree. */
export const CONTACT_FORM_ENDPOINT_OVERRIDE = "";

export function getContactFormEndpoint(): string {
  const override = CONTACT_FORM_ENDPOINT_OVERRIDE.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() ||
    "";
  if (override) return override;

  if (FORMSPREE_FORM_ID && FORMSPREE_FORM_ID !== "YOUR_FORM_ID") {
    return `${FORMSPREE_BASE_URL}${FORMSPREE_FORM_ID}`;
  }

  // No endpoint configured — the form falls back to a mailto draft.
  return "";
}

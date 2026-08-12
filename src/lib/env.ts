/**
 * Server-only environment accessors.
 * Never import this module from Client Components.
 */

export type ServerEnv = {
  contactFormEndpoint?: string;
  contactFormAccessKey?: string;
  githubToken?: string;
};

export function getServerEnv(): ServerEnv {
  return {
    contactFormEndpoint: process.env.CONTACT_FORM_ENDPOINT?.trim() || undefined,
    contactFormAccessKey:
      process.env.CONTACT_FORM_ACCESS_KEY?.trim() || undefined,
    githubToken: process.env.GITHUB_TOKEN?.trim() || undefined,
  };
}

/** Reject non-HTTPS webhook endpoints in production. */
export function assertSecureEndpoint(url: string, label: string): void {
  if (process.env.NODE_ENV !== "production") return;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") {
      throw new Error(`${label} must use HTTPS in production.`);
    }
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(`${label} must be a valid URL.`);
    }
    throw error;
  }
}

/**
 * Guard against accidental NEXT_PUBLIC_ prefix on secret keys.
 * Call once at module init in server-only contact wiring.
 */
export function assertNoPublicSecretLeaks(): void {
  const leaked = [
    "NEXT_PUBLIC_CONTACT_FORM_ENDPOINT",
    "NEXT_PUBLIC_CONTACT_FORM_ACCESS_KEY",
    "NEXT_PUBLIC_GITHUB_TOKEN",
  ].filter((key) => process.env[key]);

  if (leaked.length > 0) {
    throw new Error(
      `Remove public env vars for secrets: ${leaked.join(", ")}. Use server-only names instead.`,
    );
  }
}

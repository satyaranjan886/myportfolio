import type { ContactFormProvider } from "@/lib/contact/types";
import type { ContactPayload } from "@/types";

/**
 * Posts to an external form endpoint (Formspree, Getform, custom webhook, etc.).
 * Endpoint and access key stay server-only via environment variables.
 */
export function createWebhookContactProvider(options: {
  endpoint: string;
  accessKey?: string;
}): ContactFormProvider {
  return {
    name: "webhook",
    async submit(payload: ContactPayload) {
      const headers: HeadersInit = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };

      if (options.accessKey) {
        headers.Authorization = `Bearer ${options.accessKey}`;
      }

      const response = await fetch(options.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          projectType: payload.projectType,
          budgetRange: payload.budgetRange,
          message: payload.message,
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          message:
            "Something went wrong sending your message. Please try again or email me directly.",
        };
      }

      return {
        ok: true,
        message: "Thanks — your message was sent. I’ll get back to you soon.",
      };
    },
  };
}

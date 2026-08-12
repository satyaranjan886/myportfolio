import type { ContactFormProvider } from "@/lib/contact/types";
import type { ContactPayload } from "@/types";

/**
 * Dev / fallback provider when no external endpoint is configured.
 * Does not send email — logs a redacted payload server-side.
 */
export const consoleContactProvider: ContactFormProvider = {
  name: "console",
  async submit(payload: ContactPayload) {
    console.info("[contact] Received inquiry (console provider)", {
      name: payload.name,
      email: payload.email,
      projectType: payload.projectType,
      budgetRange: payload.budgetRange,
      messageLength: payload.message.length,
    });

    return {
      ok: true,
      message:
        "Thanks — your message was received locally. Configure CONTACT_FORM_ENDPOINT to deliver inquiries by email.",
    };
  },
};

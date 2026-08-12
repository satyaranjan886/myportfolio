import { consoleContactProvider } from "@/lib/contact/console-provider";
import type { ContactFormProvider } from "@/lib/contact/types";
import { createWebhookContactProvider } from "@/lib/contact/webhook-provider";
import { assertNoPublicSecretLeaks, assertSecureEndpoint, getServerEnv } from "@/lib/env";

assertNoPublicSecretLeaks();

export function getContactFormProvider(): ContactFormProvider {
  const { contactFormEndpoint, contactFormAccessKey } = getServerEnv();

  if (contactFormEndpoint) {
    assertSecureEndpoint(contactFormEndpoint, "CONTACT_FORM_ENDPOINT");

    return createWebhookContactProvider({
      endpoint: contactFormEndpoint,
      accessKey: contactFormAccessKey,
    });
  }

  return consoleContactProvider;
}

export type { ContactFormProvider, ContactSubmitResult } from "@/lib/contact/types";

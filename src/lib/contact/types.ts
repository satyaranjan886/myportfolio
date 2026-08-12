import type { ContactPayload } from "@/types";

export type ContactSubmitResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

export interface ContactFormProvider {
  readonly name: string;
  submit(payload: ContactPayload): Promise<ContactSubmitResult>;
}

import {
  CONTACT_BUDGET_RANGES,
  CONTACT_EMAIL_MAX_LENGTH,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_MESSAGE_MIN_LENGTH,
  CONTACT_NAME_MAX_LENGTH,
} from "@/lib/constants";
import type { ContactFieldErrors, ContactPayload } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

/**
 * Contact form validation.
 * Required: name, email, message ("What do you need?").
 * Optional: company/role and an estimated budget bucket — when present,
 * budget must be one of CONTACT_BUDGET_RANGES.
 */
export function validateContactForm(
  input: Partial<ContactPayload>,
): { success: true; data: ContactPayload } | { success: false; errors: ContactFieldErrors } {
  const errors: ContactFieldErrors = {};

  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const message = input.message?.trim() ?? "";
  const company = input.company?.trim() ?? "";
  const budget = input.budget?.trim() ?? "";

  if (!name) errors.name = "Name is required.";
  else if (name.length > CONTACT_NAME_MAX_LENGTH) {
    errors.name = `Name must be ${CONTACT_NAME_MAX_LENGTH} characters or fewer.`;
  }
  if (!email) errors.email = "Email is required.";
  else if (email.length > CONTACT_EMAIL_MAX_LENGTH) {
    errors.email = `Email must be ${CONTACT_EMAIL_MAX_LENGTH} characters or fewer.`;
  } else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!message) errors.message = "Tell me what you need — this is required.";
  else if (message.length < CONTACT_MESSAGE_MIN_LENGTH) {
    errors.message = `Message must be at least ${CONTACT_MESSAGE_MIN_LENGTH} characters.`;
  } else if (message.length > CONTACT_MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be ${CONTACT_MESSAGE_MAX_LENGTH} characters or fewer.`;
  }
  if (budget && !CONTACT_BUDGET_RANGES.some((option) => option.value === budget)) {
    errors.budget = "Select a valid budget range.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name,
      email,
      message,
      ...(company ? { company } : {}),
      ...(budget ? { budget } : {}),
    },
  };
}

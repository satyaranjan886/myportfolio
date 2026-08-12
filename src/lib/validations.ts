import {
  CONTACT_BUDGET_RANGES,
  CONTACT_EMAIL_MAX_LENGTH,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_MESSAGE_MIN_LENGTH,
  CONTACT_NAME_MAX_LENGTH,
  CONTACT_PROJECT_TYPES,
} from "@/lib/constants";
import type { ContactFieldErrors, ContactPayload } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateContactForm(
  input: Partial<ContactPayload>,
): { success: true; data: ContactPayload } | { success: false; errors: ContactFieldErrors } {
  const errors: ContactFieldErrors = {};

  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const projectType = input.projectType?.trim() ?? "";
  const budgetRange = input.budgetRange?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (!name) errors.name = "Name is required.";
  else if (name.length > CONTACT_NAME_MAX_LENGTH) {
    errors.name = `Name must be ${CONTACT_NAME_MAX_LENGTH} characters or fewer.`;
  }
  if (!email) errors.email = "Email is required.";
  else if (email.length > CONTACT_EMAIL_MAX_LENGTH) {
    errors.email = `Email must be ${CONTACT_EMAIL_MAX_LENGTH} characters or fewer.`;
  } else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!projectType) errors.projectType = "Select a project type.";
  else if (!CONTACT_PROJECT_TYPES.some((option) => option.value === projectType)) {
    errors.projectType = "Select a valid project type.";
  }
  if (!budgetRange) errors.budgetRange = "Select a budget range.";
  else if (!CONTACT_BUDGET_RANGES.some((option) => option.value === budgetRange)) {
    errors.budgetRange = "Select a valid budget range.";
  }
  if (!message) errors.message = "Message is required.";
  else if (message.length < CONTACT_MESSAGE_MIN_LENGTH) {
    errors.message = `Message must be at least ${CONTACT_MESSAGE_MIN_LENGTH} characters.`;
  } else if (message.length > CONTACT_MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be ${CONTACT_MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name,
      email,
      projectType,
      budgetRange,
      message,
    },
  };
}

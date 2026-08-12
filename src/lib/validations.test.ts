import { describe, expect, it } from "vitest";
import { CONTACT_MESSAGE_MIN_LENGTH } from "@/lib/constants";
import { isValidEmail, validateContactForm } from "@/lib/validations";

describe("validateContactForm", () => {
  const validPayload = {
    name: "Alex Developer",
    email: "alex@example.com",
    projectType: "ai-llm",
    budgetRange: "2k-5k",
    message: "A".repeat(CONTACT_MESSAGE_MIN_LENGTH),
  };

  it("accepts a complete valid payload", () => {
    const result = validateContactForm(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("alex@example.com");
    }
  });

  it("returns field errors when required fields are missing", () => {
    const result = validateContactForm({});
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.projectType).toBeDefined();
      expect(result.errors.budgetRange).toBeDefined();
      expect(result.errors.message).toBeDefined();
    }
  });

  it("rejects invalid email addresses", () => {
    const result = validateContactForm({ ...validPayload, email: "not-an-email" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.email).toMatch(/valid email/i);
    }
  });

  it("rejects messages shorter than the minimum length", () => {
    const result = validateContactForm({ ...validPayload, message: "Too short" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.message).toMatch(/at least/i);
    }
  });

  it("rejects unknown project types", () => {
    const result = validateContactForm({
      ...validPayload,
      projectType: "invalid-type",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.projectType).toBeDefined();
    }
  });
});

describe("isValidEmail", () => {
  it("validates common email shapes", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("bad@")).toBe(false);
  });
});

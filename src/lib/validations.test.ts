import { describe, expect, it } from "vitest";
import { CONTACT_MESSAGE_MIN_LENGTH } from "@/lib/constants";
import { isValidEmail, validateContactForm } from "@/lib/validations";

describe("validateContactForm", () => {
  const validPayload = {
    name: "Alex Developer",
    email: "alex@example.com",
    message: "A".repeat(CONTACT_MESSAGE_MIN_LENGTH),
  };

  it("accepts a complete valid payload", () => {
    const result = validateContactForm(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("alex@example.com");
    }
  });

  it("accepts optional company and budget fields", () => {
    const result = validateContactForm({
      ...validPayload,
      company: "Acme Corp / PM",
      budget: "2k-10k",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.company).toBe("Acme Corp / PM");
      expect(result.data.budget).toBe("2k-10k");
    }
  });

  it("omits empty optional fields from the payload", () => {
    const result = validateContactForm({
      ...validPayload,
      company: "   ",
      budget: "",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.company).toBeUndefined();
      expect(result.data.budget).toBeUndefined();
    }
  });

  it("returns field errors when required fields are missing", () => {
    const result = validateContactForm({});
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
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

  it("rejects unknown budget ranges but not valid ones", () => {
    const bad = validateContactForm({ ...validPayload, budget: "invalid-range" });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      expect(bad.errors.budget).toBeDefined();
    }
    const good = validateContactForm({ ...validPayload, budget: "50k-plus" });
    expect(good.success).toBe(true);
  });
});

describe("isValidEmail", () => {
  it("validates common email shapes", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("bad@")).toBe(false);
  });
});

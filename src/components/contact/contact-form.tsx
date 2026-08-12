"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  CONTACT_BUDGET_RANGES,
  CONTACT_MESSAGE_MIN_LENGTH,
  CONTACT_PROJECT_TYPES,
} from "@/lib/constants";
import { site } from "@/content/site";
import { validateContactForm } from "@/lib/validations";
import { cn } from "@/lib/utils";
import type { ContactFieldErrors, ContactPayload } from "@/types";

const staticContactEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() || "";
const directContactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  (site.email !== "PROJECT_CONTENT_TODO" ? site.email : "");

const initialValues: ContactPayload = {
  name: "",
  email: "",
  projectType: "",
  budgetRange: "",
  message: "",
};

const FIELD_ORDER: (keyof ContactPayload)[] = [
  "name",
  "email",
  "projectType",
  "budgetRange",
  "message",
];

function RequiredLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium">
      {children}{" "}
      <span aria-hidden="true" className="text-destructive">
        *
      </span>
      <span className="sr-only"> (required)</span>
    </label>
  );
}

export function ContactForm({ className }: { className?: string }) {
  const formId = useId();
  const statusRef = useRef<HTMLParagraphElement>(null);
  const [values, setValues] = useState<ContactPayload>(initialValues);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const fieldId = (name: keyof ContactPayload) => `${formId}-${name}`;
  const errorId = (name: keyof ContactPayload) => `${formId}-${name}-error`;

  function updateField<K extends keyof ContactPayload>(
    key: K,
    value: ContactPayload[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  }

  useEffect(() => {
    const firstInvalid = FIELD_ORDER.find((key) => errors[key]);
    if (!firstInvalid) return;
    document.getElementById(`${formId}-${firstInvalid}`)?.focus();
  }, [errors, formId]);

  useEffect(() => {
    if (statusMessage && status !== "idle") {
      statusRef.current?.focus();
    }
  }, [statusMessage, status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);

    const validation = validateContactForm(values);
    if (!validation.success) {
      setErrors(validation.errors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    if (!staticContactEndpoint) {
      if (!directContactEmail) {
        setStatus("error");
        setStatusMessage(
          "Set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT or NEXT_PUBLIC_CONTACT_EMAIL to enable contact submissions.",
        );
        return;
      }
      const subject = encodeURIComponent(
        `Project inquiry: ${validation.data.projectType}`,
      );
      const body = encodeURIComponent(
        [
          `Name: ${validation.data.name}`,
          `Email: ${validation.data.email}`,
          `Project type: ${validation.data.projectType}`,
          `Budget range: ${validation.data.budgetRange}`,
          "",
          validation.data.message,
        ].join("\n"),
      );
      window.location.href = `mailto:${directContactEmail}?subject=${subject}&body=${body}`;
      setStatus("success");
      setStatusMessage(
        "Email draft opened. Send it from your mail app to complete contact.",
      );
      setValues(initialValues);
      return;
    }

    try {
      const response = await fetch(staticContactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      if (!response.ok) {
        setStatus("error");
        setStatusMessage("Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setStatusMessage("Thanks — your message was sent.");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please try again.");
    }
  }

  const inputClass = (hasError: boolean) =>
    cn(
      "mt-1.5 w-full rounded-[var(--ds-radius-md)] border bg-background px-3 py-2.5 text-sm text-foreground",
      "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      hasError ? "border-destructive" : "border-input",
    );

  const messageDescribedBy = [
    `${fieldId("message")}-hint`,
    errors.message ? errorId("message") : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className={cn("space-y-5", className)}
      aria-describedby={statusMessage ? `${formId}-status` : undefined}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <RequiredLabel htmlFor={fieldId("name")}>Name</RequiredLabel>
          <input
            id={fieldId("name")}
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name ? (
            <p id={errorId("name")} className="mt-1.5 text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <RequiredLabel htmlFor={fieldId("email")}>Email</RequiredLabel>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email ? (
            <p
              id={errorId("email")}
              className="mt-1.5 text-sm text-destructive"
            >
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <RequiredLabel htmlFor={fieldId("projectType")}>
            Project type
          </RequiredLabel>
          <select
            id={fieldId("projectType")}
            name="projectType"
            required
            aria-required="true"
            value={values.projectType}
            onChange={(event) => updateField("projectType", event.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={
              errors.projectType ? errorId("projectType") : undefined
            }
            className={inputClass(Boolean(errors.projectType))}
          >
            <option value="">Select a type</option>
            {CONTACT_PROJECT_TYPES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.projectType ? (
            <p
              id={errorId("projectType")}
              className="mt-1.5 text-sm text-destructive"
            >
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div>
          <RequiredLabel htmlFor={fieldId("budgetRange")}>
            Budget range
          </RequiredLabel>
          <select
            id={fieldId("budgetRange")}
            name="budgetRange"
            required
            aria-required="true"
            value={values.budgetRange}
            onChange={(event) => updateField("budgetRange", event.target.value)}
            aria-invalid={Boolean(errors.budgetRange)}
            aria-describedby={
              errors.budgetRange ? errorId("budgetRange") : undefined
            }
            className={inputClass(Boolean(errors.budgetRange))}
          >
            <option value="">Select a range</option>
            {CONTACT_BUDGET_RANGES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.budgetRange ? (
            <p
              id={errorId("budgetRange")}
              className="mt-1.5 text-sm text-destructive"
            >
              {errors.budgetRange}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <RequiredLabel htmlFor={fieldId("message")}>Message</RequiredLabel>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          aria-required="true"
          rows={6}
          minLength={CONTACT_MESSAGE_MIN_LENGTH}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={messageDescribedBy}
          className={inputClass(Boolean(errors.message))}
          placeholder="Share the problem, timeline, and anything useful about the product or stack."
        />
        <p
          id={`${fieldId("message")}-hint`}
          className="mt-1.5 text-xs text-muted-foreground"
        >
          Minimum {CONTACT_MESSAGE_MIN_LENGTH} characters.
        </p>
        {errors.message ? (
          <p
            id={errorId("message")}
            className="mt-1.5 text-sm text-destructive"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {statusMessage ? (
        <p
          ref={statusRef}
          id={`${formId}-status`}
          tabIndex={-1}
          role={status === "success" ? "status" : "alert"}
          aria-live={status === "success" ? "polite" : "assertive"}
          className={cn(
            "rounded-[var(--ds-radius-md)] border px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
            status === "success"
              ? "border-success/30 bg-success/10 text-success"
              : "border-destructive/30 bg-destructive/10 text-destructive",
          )}
        >
          {statusMessage}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting"
            ? "Sending…"
            : status === "error"
              ? "Try again"
              : "Send message"}
        </Button>
        {status === "error" ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => {
              setStatus("idle");
              setStatusMessage(null);
              setErrors({});
            }}
          >
            Clear form
          </Button>
        ) : null}
      </div>
    </form>
  );
}

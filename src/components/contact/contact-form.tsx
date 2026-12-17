"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { CONTACT_BUDGET_RANGES } from "@/lib/constants";
import { getContactFormEndpoint } from "@/lib/config";
import { site } from "@/content/site";
import { getSiteEmailHref } from "@/lib/site";
import { validateContactForm } from "@/lib/validations";
import { cn } from "@/lib/utils";
import type { ContactFieldErrors, ContactPayload } from "@/types";

const initialValues: ContactPayload = {
  name: "",
  email: "",
  message: "",
  company: "",
  budget: "",
};

const FIELD_ORDER: (keyof ContactPayload)[] = [
  "name",
  "email",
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
  const [honeypot, setHoneypot] = useState("");

  // Formspree endpoint (one clearly-marked constant in lib/config.ts). Empty
  // string falls back to a mailto draft below.
  const endpoint = getContactFormEndpoint();
  const emailHref = getSiteEmailHref();
  const emailLabel =
    site.social.email ??
    (site.email !== "PROJECT_CONTENT_TODO" ? site.email : undefined);

  const fieldId = (name: keyof ContactPayload) => `${formId}-${name}`;
  const errorId = (name: keyof ContactPayload) => `${formId}-${name}-error`;
  const honeypotId = `${formId}-website`;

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

    // Honeypot: a human never sees this field; bots that fill every field
    // trip it. Silently "succeed" so bots don't learn to avoid it.
    if (honeypot.trim() !== "") {
      setStatus("success");
      setStatusMessage("Thanks — I'll reply within 24 hours.");
      setValues(initialValues);
      setHoneypot("");
      return;
    }

    setErrors({});
    setStatus("submitting");

    const payload = validation.data;

    if (!endpoint) {
      // No delivery endpoint configured — fall back to a mailto draft.
      const subject = encodeURIComponent(`Project inquiry from ${payload.name}`);
      const lines = [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        payload.company ? `Company / role: ${payload.company}` : null,
        payload.budget ? `Estimated budget: ${payload.budget}` : null,
        "",
        payload.message,
      ].filter((line): line is string => line !== null);
      const body = encodeURIComponent(lines.join("\n"));
      const fallbackEmail = emailLabel ?? "your email";
      window.location.href = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
      setStatus("success");
      setStatusMessage(
        "Your email draft is ready to send — I'll reply within 24 hours.",
      );
      setValues(initialValues);
      return;
    }

    try {
      // The honeypot value ships in the body so a server handler (or a
      // Formspree inbox review) can reject submissions where "website"
      // is non-empty.
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website: honeypot }),
      });

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(
          "Something went wrong sending your message.",
        );
        return;
      }

      setStatus("success");
      setStatusMessage("Thanks — I'll reply within 24 hours.");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setStatusMessage(
        "Something went wrong sending your message.",
      );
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

  const statusShowsError = status === "error" && statusMessage;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className={cn("space-y-5", className)}
      aria-describedby={statusMessage ? `${formId}-status` : undefined}
    >
      {/* Honeypot — visually hidden, never announced to assistive tech. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={honeypotId}>Website</label>
        <input
          id={honeypotId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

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

      <div>
        <RequiredLabel htmlFor={fieldId("message")}>What do you need?</RequiredLabel>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          aria-required="true"
          rows={6}
          minLength={20}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={messageDescribedBy}
          className={inputClass(Boolean(errors.message))}
        />
        <p id={`${fieldId("message")}-hint`} className="mt-1.5 text-xs text-muted-foreground">
          Problem, constraints, and what done looks like.
        </p>
        {errors.message ? (
          <p id={errorId("message")} className="mt-1.5 text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("company")} className="text-sm font-medium text-muted-foreground">
            Company / role <span className="sr-only">(optional)</span>
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company ?? ""}
            onChange={(event) => updateField("company", event.target.value)}
            className={inputClass(false)}
          />
        </div>

        <div>
          <label htmlFor={fieldId("budget")} className="text-sm font-medium text-muted-foreground">
            Estimated budget <span className="sr-only">(optional)</span>
          </label>
          <select
            id={fieldId("budget")}
            name="budget"
            value={values.budget ?? ""}
            onChange={(event) => updateField("budget", event.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? errorId("budget") : undefined}
            className={inputClass(Boolean(errors.budget))}
          >
            <option value="">Select a range (optional)</option>
            {CONTACT_BUDGET_RANGES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.budget ? (
            <p id={errorId("budget")} className="mt-1.5 text-sm text-destructive">
              {errors.budget}
            </p>
          ) : null}
        </div>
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
          {status === "success" && emailLabel ? (
            <span className="mt-1 block text-xs opacity-80">
              Or email me directly:{" "}
              <a
                href={emailHref}
                className="font-medium underline underline-offset-2"
              >
                {emailLabel}
              </a>
            </span>
          ) : null}
          {statusShowsError ? (
            <span className="mt-1 block text-xs opacity-80">
              You can also email{" "}
              <a
                href={emailHref}
                className="font-medium underline underline-offset-2"
              >
                {emailLabel ?? "me directly"}
              </a>
              .
            </span>
          ) : null}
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
      </div>
      {status === "error" ? (
        <p className="text-sm text-muted-foreground">
          Still stuck? Email{" "}
          <a
            href={emailHref}
            className="link-underline font-medium text-foreground"
          >
            {emailLabel ?? "me directly"}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";

import { submitInquiry } from "@/lib/submit-inquiry";
import { buttonClass } from "@/components/ui";
import { budgetRanges, serviceTypes, type InquiryField, type InquiryState } from "@/lib/inquiry";

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-fg placeholder:text-fg-muted/70 aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: InquiryField;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label} {optional && <span className="font-normal text-fg-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState<InquiryState, FormData>(submitInquiry.bind(null, email), { status: "idle" });
  const params = useSearchParams();
  const preselected = params.get("service") ?? "";
  // When the visitor started on the page, for the "filled in too fast" spam
  // check. Kept outside the form (React resets forms after each submission)
  // and stamped on the client, since the page is pre-rendered at build time.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const submit = (formData: FormData) => {
    formData.set("startedAt", String(startedAt.current));
    formAction(formData);
  };

  const statusRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const err = state.fieldErrors ?? {};
  const v = state.values ?? {};
  const aria = (id: InquiryField) =>
    err[id] ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` } : {};

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-brand-300 bg-brand-50 p-8 dark:border-brand-700 dark:bg-brand-950">
        <h2 className="font-display text-2xl font-bold">Thank you</h2>
        <p className="mt-2 text-fg-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={submit} noValidate className="space-y-5">
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={err.name}>
          <input id="name" name="name" autoComplete="name" required defaultValue={v.name} className={inputClass} {...aria("name")} />
        </Field>
        <Field id="email" label="Email" error={err.email}>
          <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} className={inputClass} {...aria("email")} />
        </Field>
      </div>

      <Field id="company" label="Company or organisation" optional error={err.company}>
        <input id="company" name="company" autoComplete="organization" defaultValue={v.company} className={inputClass} {...aria("company")} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="service" label="Service" error={err.service}>
          <select id="service" name="service" required defaultValue={v.service ?? (serviceTypes.includes(preselected) ? preselected : "")} className={inputClass} {...aria("service")}>
            <option value="" disabled>Choose a service</option>
            {serviceTypes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Budget range" error={err.budget}>
          <select id="budget" name="budget" required defaultValue={v.budget ?? ""} className={inputClass} {...aria("budget")}>
            <option value="" disabled>Choose a range</option>
            {budgetRanges.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Tell us about your project" error={err.message}>
        <textarea id="message" name="message" rows={6} required defaultValue={v.message} placeholder="What problem are you solving, who is it for, and when do you need it?" className={inputClass} {...aria("message")} />
      </Field>

      {/* Spam protection: hidden honeypot field that only bots fill in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>


      <button type="submit" disabled={pending} className={buttonClass("primary", "w-full disabled:opacity-60 sm:w-auto")}>
        {pending ? "Sending…" : "Send message"}
      </button>
      <p className="text-xs text-fg-muted">
        We use your details only to reply to your inquiry. See our <Link href="/legal/privacy" className="underline">privacy policy</Link>.
      </p>
    </form>
  );
}

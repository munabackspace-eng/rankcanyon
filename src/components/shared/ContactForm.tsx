"use client";

import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Field = "full_name" | "email" | "storefront_url";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success";

/** Form fields map 1:1 to the CRM webhook JSON keys from the integration guide. */
const FIELD_KEYS = [
  "full_name",
  "email",
  "company_name",
  "annual_marketplace_revenue",
  "primary_service_interest",
  "storefront_url",
  "goals_message",
] as const;

const serviceOptions = [
  "Marketplace PPC & Advertising Management",
  "Marketplace Account Management",
  "Organic Ranking & Sales Growth",
  "Product Launch & Growth",
  "Product Photography, Video & UGC Production",
  "A+ Content & Brand Store Design",
];

const revenueOptions = [
  "Under $250,000",
  "$250,000 - $500,000",
  "$500,000 - $1,000,000",
  "$1,000,000 - $5,000,000",
  "$5,000,000+",
];

const EMAIL_PATTERN =
  /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
const VALID_NAME_PATTERN = /[\p{L}\p{N}]/u;
const HOSTNAME_PATTERN = /^[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

function isValidStorefrontUrl(value: string): boolean {
  if (!value) return true;
  if (/[\s,]/.test(value) || value.includes("..")) return false;
  try {
    const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    return HOSTNAME_PATTERN.test(parsed.hostname);
  } catch {
    return false;
  }
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const get = (key: Field) => String(data.get(key) ?? "").trim();

  const fullName = get("full_name");
  if (!fullName) {
    errors.full_name = "Please enter your full name.";
  } else if (!VALID_NAME_PATTERN.test(fullName) || fullName.includes(",") || fullName.includes("..")) {
    errors.full_name = "Please enter a valid name without commas or extra periods.";
  }

  const email = get("email");
  if (!email) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address (no commas or misplaced periods).";
  }

  const storefrontUrl = get("storefront_url");
  if (storefrontUrl && !isValidStorefrontUrl(storefrontUrl)) {
    errors.storefront_url =
      "Please enter a valid storefront URL (e.g. https://www.amazon.com/stores/yourstore).";
  }

  return errors;
}

const inputClass =
  "block w-full rounded-xl border border-navy-950/14 bg-surface/75 px-4 py-3 text-sm text-navy-950 placeholder:text-navy-400 transition-colors focus:border-brand-500 focus:bg-background focus:outline-none focus:ring-4 focus:ring-brand-500/15 aria-[invalid=true]:border-red-500 sm:text-base";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validate(data);
    setErrors(nextErrors);
    setSubmitError(null);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const get = (key: string) => String(data.get(key) ?? "").trim();

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(FIELD_KEYS.map((key) => [key, get(key)])),
          rc_hp_field: get("rc_hp_field"),
        }),
      });
      const result = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !result?.ok) {
        throw new Error(
          result?.error ?? "We couldn't send your request. Please try again.",
        );
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("idle");
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : "We couldn't send your request. Please try again.",
      );
    }
  }

  const fieldProps = (name: Field) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const renderError = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-xs font-semibold text-red-600">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="relative rounded-3xl border border-navy-950/12 bg-background p-6 shadow-[0_24px_60px_-18px_rgba(18,41,64,0.16)] sm:p-9 lg:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-md">
              <CheckCircle2 aria-hidden="true" className="size-7" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-extrabold text-navy-950">
              Audit Request Received
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              A senior strategist will review your brand details and reply within one
              business day with available times for your walkthrough.
            </p>
            <Button className="mt-8" onClick={() => setStatus("idle")}>
              Submit Another Inquiry
            </Button>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
            aria-labelledby="contact-form-heading"
          >
            <div>
              <h2
                id="contact-form-heading"
                className="font-display text-2xl font-extrabold text-navy-950 sm:text-[1.65rem]"
              >
                Request Your Free Marketplace Audit
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Tell us where you sell today. Fields marked{" "}
                <span aria-hidden="true">*</span>
                <span className="sr-only">with an asterisk</span> are required.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="full_name"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  {...fieldProps("full_name")}
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Seller"
                  required
                  className={inputClass}
                />
                {renderError("full_name")}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                  required
                  className={inputClass}
                />
                {renderError("email")}
              </div>

              <div>
                <label
                  htmlFor="company_name"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Business name
                </label>
                <input
                  id="company_name"
                  name="company_name"
                  type="text"
                  autoComplete="organization"
                  placeholder="Jane's Store LLC"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="annual_marketplace_revenue"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Annual Marketplace Revenue
                </label>
                <select
                  id="annual_marketplace_revenue"
                  name="annual_marketplace_revenue"
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="">Select revenue range</option>
                  {revenueOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="primary_service_interest"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Primary Service Interest
                </label>
                <select
                  id="primary_service_interest"
                  name="primary_service_interest"
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="storefront_url"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Storefront URL
                </label>
                <input
                  {...fieldProps("storefront_url")}
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="https://www.amazon.com/stores/yourstore"
                  className={inputClass}
                />
                {renderError("storefront_url")}
              </div>
            </div>

            {/* Honeypot: non-semantic name so browser autofill never fills it */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
            >
              <label htmlFor="rc_hp_field">Leave empty</label>
              <input
                id="rc_hp_field"
                name="rc_hp_field"
                type="text"
                tabIndex={-1}
                autoComplete="one-time-code"
                defaultValue=""
              />
            </div>

            <div>
              <label
                htmlFor="goals_message"
                className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
              >
                Goals Message
              </label>
              <textarea
                id="goals_message"
                name="goals_message"
                rows={4}
                placeholder="We want to scale ad spend profitably and improve organic rank."
                className={cn(inputClass, "resize-y")}
              />
            </div>

            {submitError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
              >
                {submitError}
              </p>
            )}

            <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending…" : "Request Free Audit"}
                <Send aria-hidden="true" className="size-4" />
              </Button>

              <p className="text-xs text-muted">
                Protected under our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-navy-900 underline underline-offset-4 hover:text-brand-600"
                >
                  Privacy Policy
                </Link>{" "}
                &amp;{" "}
                <Link
                  href="/security"
                  className="font-semibold text-navy-900 underline underline-offset-4 hover:text-brand-600"
                >
                  Security Standards
                </Link>
                .
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "company" | "service" | "revenue" | "message";
type Errors = Partial<Record<Field, string>>;

const serviceOptions = [
  "Full Growth Stack (Multiple Services)",
  "Marketplace Account Management",
  "Marketplace PPC & Advertising Management",
  "Organic Ranking & Sales Growth",
  "Product Launch & Growth",
  "Product Photography, Video & UGC Production",
  "A+ Content & Brand Store Design",
];

const revenueOptions = [
  "Pre-launch / New product",
  "Under $250k / year",
  "$250k – $1M / year",
  "$1M – $5M / year",
  "$5M – $25M / year",
  "$25M+ / year",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const get = (key: Field) => String(data.get(key) ?? "").trim();

  if (!get("name")) errors.name = "Please enter your name.";
  if (!get("email")) errors.email = "Please enter your work email.";
  else if (!EMAIL_PATTERN.test(get("email")))
    errors.email = "Please enter a valid email address.";
  if (!get("company")) errors.company = "Please enter your brand or company name.";
  if (!get("service")) errors.service = "Please choose the primary area you want reviewed.";
  if (!get("revenue")) errors.revenue = "Please select your annual marketplace revenue.";
  if (get("message").length < 10)
    errors.message = "Share a quick note on your goals (at least 10 characters).";

  return errors;
}

const inputClass =
  "block w-full rounded-xl border border-navy-950/14 bg-surface/75 px-4 py-3 text-sm text-navy-950 placeholder:text-navy-400 transition-colors focus:border-brand-500 focus:bg-background focus:outline-none focus:ring-4 focus:ring-brand-500/15 aria-[invalid=true]:border-red-500 sm:text-base";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validate(data);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      form.reset();
    }, 600);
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
                Tell us where you sell today. Fields marked <span aria-hidden="true">*</span>
                <span className="sr-only">with an asterisk</span> are required.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  {...fieldProps("name")}
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  required
                  className={inputClass}
                />
                {renderError("name")}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Work email <span aria-hidden="true">*</span>
                </label>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="alex@yourbrand.com"
                  required
                  className={inputClass}
                />
                {renderError("email")}
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Brand / company <span aria-hidden="true">*</span>
                </label>
                <input
                  {...fieldProps("company")}
                  type="text"
                  autoComplete="organization"
                  placeholder="Your Brand LLC"
                  required
                  className={inputClass}
                />
                {renderError("company")}
              </div>

              <div>
                <label
                  htmlFor="revenue"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Annual marketplace revenue <span aria-hidden="true">*</span>
                </label>
                <select
                  {...fieldProps("revenue")}
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select revenue range
                  </option>
                  {revenueOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {renderError("revenue")}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="service"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Primary service interest <span aria-hidden="true">*</span>
                </label>
                <select
                  {...fieldProps("service")}
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {renderError("service")}
              </div>

              <div>
                <label
                  htmlFor="website"
                  className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
                >
                  Storefront, ASIN or website URL
                </label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  placeholder="amazon.com/stores/... or yourbrand.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-display text-xs font-extrabold text-navy-950 sm:text-sm"
              >
                What bottlenecks or goals are top of mind? <span aria-hidden="true">*</span>
              </label>
              <textarea
                {...fieldProps("message")}
                rows={4}
                required
                placeholder="E.g. lowering ACoS on 20 hero SKUs, launching a new product on Amazon & Walmart, or refreshing listing creative…"
                className={cn(inputClass, "resize-y")}
              />
              {renderError("message")}
            </div>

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

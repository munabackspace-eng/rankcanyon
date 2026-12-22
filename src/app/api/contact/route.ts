import { NextResponse } from "next/server";

/**
 * Contact form → CRM (LeadConnector inbound webhook).
 *
 * The browser posts the form here; the server validates it, drops bot
 * submissions (honeypot), and forwards the mapped payload to the CRM so the
 * webhook URL never ships in client JavaScript and CORS is never an issue.
 */

const DEFAULT_CRM_WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/oRu07nM4rkXTKt8yOPQG/webhook-trigger/3a40b621-d69b-47e8-b69b-7a7844314241";

function resolveWebhookUrl(): string {
  const raw = process.env.CRM_CONTACT_WEBHOOK_URL?.trim().replace(/^['"]|['"]$/g, "");
  if (!raw) return DEFAULT_CRM_WEBHOOK_URL;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Fall back to the verified default URL if the env var is malformed.
  }
  return DEFAULT_CRM_WEBHOOK_URL;
}

const CRM_WEBHOOK_URL = resolveWebhookUrl();

const EMAIL_PATTERN =
  /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
const VALID_NAME_PATTERN = /[\p{L}\p{N}]/u;
const HOSTNAME_PATTERN = /^[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
const MAX_LENGTH = 5000;

type ContactPayload = {
  full_name: string;
  email: string;
  company_name: string;
  annual_marketplace_revenue: string;
  primary_service_interest: string;
  storefront_url: string;
  goals_message: string;
};

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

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

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors and browser autofill never populate this field.
  if (clean(body.rc_hp_field)) {
    return NextResponse.json({ ok: true });
  }

  const payload: ContactPayload = {
    full_name: clean(body.full_name),
    email: clean(body.email),
    company_name: clean(body.company_name),
    annual_marketplace_revenue: clean(body.annual_marketplace_revenue),
    primary_service_interest: clean(body.primary_service_interest),
    storefront_url: clean(body.storefront_url),
    goals_message: clean(body.goals_message),
  };

  if (
    !payload.full_name ||
    !VALID_NAME_PATTERN.test(payload.full_name) ||
    payload.full_name.includes(",") ||
    payload.full_name.includes("..")
  ) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid name without commas or extra periods." },
      { status: 422 },
    );
  }

  if (!payload.email || !EMAIL_PATTERN.test(payload.email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 422 },
    );
  }

  if (!isValidStorefrontUrl(payload.storefront_url)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid storefront URL." },
      { status: 422 },
    );
  }

  try {
    const res = await fetch(CRM_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error(`CRM webhook responded with ${res.status}`);
      return NextResponse.json(
        { ok: false, error: "We couldn't send your request. Please try again." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("CRM webhook request failed", error);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your request. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

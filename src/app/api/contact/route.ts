import { NextResponse } from "next/server";

/**
 * Contact form → CRM (LeadConnector inbound webhook).
 *
 * The browser posts the form here; the server validates it, drops bot
 * submissions (honeypot), and forwards the mapped payload to the CRM so the
 * webhook URL never ships in client JavaScript and CORS is never an issue.
 */

const CRM_WEBHOOK_URL =
  process.env.CRM_CONTACT_WEBHOOK_URL ??
  "https://services.leadconnectorhq.com/hooks/oRu07nM4rkXTKt8yOPQG/webhook-trigger/3a40b621-d69b-47e8-b69b-7a7844314241";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company_website" field.
  if (clean(body.company_website)) {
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

  if (!payload.full_name || !payload.email || !EMAIL_PATTERN.test(payload.email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide your name and a valid email address." },
      { status: 422 },
    );
  }

  try {
    const res = await fetch(CRM_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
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

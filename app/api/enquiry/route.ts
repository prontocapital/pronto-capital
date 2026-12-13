import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/enquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_FIELD_LENGTH = 2000;

/**
 * Best-effort in-memory rate limiting. Serverless instances are ephemeral, so
 * this is a backstop only; edge/CDN rate limiting should be configured in the
 * hosting layer as well.
 */
const recentHits = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(key: string) {
  const now = Date.now();
  const existing = recentHits.get(key);

  if (existing && existing.resetAt > now) {
    existing.count += 1;
    return existing.count > RATE_LIMIT_MAX;
  }

  if (recentHits.size > 5000) {
    recentHits.clear();
  }

  recentHits.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  return false;
}

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const key = clientKey(request);
  if (isRateLimited(key)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let data: Record<string, unknown>;

  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      data = (await request.json()) as Record<string, unknown>;
    } else {
      const formData = await request.formData();
      data = Object.fromEntries(formData.entries());
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  // Hidden honeypot field: accept silently so bots think they succeeded.
  const honeypot = readString(data["bot-field"]) || readString(data.botField);
  if (honeypot) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const name = readString(data.name).slice(0, 120);
  const email = readString(data.email).slice(0, 200);
  const phone = readString(data.phone).slice(0, 40);
  const loanType = readString(data.loan_type).slice(0, 120);
  const repaymentPeriod = readString(data.repayment_period).slice(0, 60);
  const message = readString(data.message).slice(0, MAX_FIELD_LENGTH);
  const pageContext = readString(data["page-context"]).slice(0, 200);

  if (!name) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const rawAmount = Number(readString(data.target_amount).replace(/[^\d.]/g, ""));
  const targetAmount = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : undefined;

  try {
    await createEnquiry({
      name,
      email,
      phone: phone || undefined,
      loanType: loanType || undefined,
      targetAmount,
      repaymentPeriod: repaymentPeriod || undefined,
      message: message || undefined,
      pageContext: pageContext || undefined
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "We could not save your enquiry. Please email info@prontocapital.ug instead."
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}

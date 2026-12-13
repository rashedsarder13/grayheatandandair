import { NextResponse } from "next/server";

import { normalize, serviceLabel, summarize, validate } from "@/lib/serviceRequest";

/**
 * Delivers service requests. Configure ONE of the following:
 *
 *   Email via Resend (https://resend.com):
 *     RESEND_API_KEY, SERVICE_REQUEST_TO_EMAIL, SERVICE_REQUEST_FROM_EMAIL
 *
 *   Any webhook (Zapier, Make, a CRM, Google Apps Script…):
 *     SERVICE_REQUEST_WEBHOOK_URL   – receives the request as JSON
 *
 * With neither configured the endpoint answers 503 and the form shows the
 * visitor how to call or text the request instead. It never pretends a
 * request was delivered.
 */

async function deliverByEmail(subject: string, text: string, replyTo?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.SERVICE_REQUEST_FROM_EMAIL,
      to: process.env.SERVICE_REQUEST_TO_EMAIL!.split(",").map((s) => s.trim()),
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}

async function deliverByWebhook(payload: Record<string, unknown>) {
  const res = await fetch(process.env.SERVICE_REQUEST_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const data = normalize(body);
  const errors = validate(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, reason: "invalid", errors }, { status: 422 });
  }

  const emailReady =
    process.env.RESEND_API_KEY &&
    process.env.SERVICE_REQUEST_TO_EMAIL &&
    process.env.SERVICE_REQUEST_FROM_EMAIL;
  const webhookReady = process.env.SERVICE_REQUEST_WEBHOOK_URL;

  if (!emailReady && !webhookReady) {
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }

  const subject = `New ${data.propertyType} service request: ${serviceLabel(data.service)} — ${data.name}`;
  const text = summarize(data);

  try {
    if (emailReady) await deliverByEmail(subject, text, data.email || undefined);
    if (webhookReady)
      await deliverByWebhook({
        ...data,
        serviceLabel: serviceLabel(data.service),
        summary: text,
        submittedAt: new Date().toISOString(),
      });
  } catch (error) {
    console.error("[service-request] delivery failed", error);
    return NextResponse.json({ ok: false, reason: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

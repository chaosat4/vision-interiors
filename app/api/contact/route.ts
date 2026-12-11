import { NextResponse } from "next/server";

import { contactContent } from "@/content/contact/contact";

/**
 * Contact brief intake. Briefs are emailed through Resend's REST API.
 * Configure RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (see
 * .env.example). Without them, briefs are only logged in development and the
 * request fails in production so no enquiry is silently lost.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = Record<string, string>;

type ChoiceStepSlug = "project-type" | "scope" | "investment" | "timeline";

const CHOICE_STEP_SLUGS: ChoiceStepSlug[] = [
  "project-type",
  "scope",
  "investment",
  "timeline",
];

function getAllowedChoices(slug: string): string[] {
  const step = contactContent.steps.find((item) => item.slug === slug);

  if (!step || step.kind !== "choice") {
    return [];
  }

  return step.choices.map((choice) => choice.value);
}

function getDetailFields() {
  const step = contactContent.steps.find((item) => item.kind === "fields");

  return step && step.kind === "fields" ? step.fields : [];
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function deliverBrief(brief: Record<string, string>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] email delivery is not configured; brief not sent.");
      return false;
    }

    console.info("[contact] email not configured, brief logged only", brief);
    return true;
  }

  const rows = Object.entries(brief)
    .map(
      ([key, value]) =>
        `<tr><td style="padding:4px 12px 4px 0"><strong>${escapeHtml(key)}</strong></td><td>${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()),
        reply_to: brief.email || undefined,
        subject: `New project enquiry from ${brief.name || "website visitor"}`,
        html: `<table>${rows}</table>`,
      }),
    });

    if (!response.ok) {
      console.error("[contact] email provider rejected the brief", response.status);
    }

    return response.ok;
  } catch (error) {
    console.error("[contact] email delivery failed", error);
    return false;
  }
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed request body." },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { ok: false, message: "Malformed request body." },
      { status: 400 },
    );
  }

  const body = payload as Record<string, unknown>;
  const errors: FieldErrors = {};

  // Honeypot: real users never fill this. Accept silently so bots see success.
  if (asTrimmedString(body.company).length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const choices: Record<string, string> = {};

  for (const slug of CHOICE_STEP_SLUGS) {
    const value = asTrimmedString(body[slug]);
    const allowed = getAllowedChoices(slug);

    if (!value) {
      errors[slug] = "Please choose an option.";
      continue;
    }

    if (!allowed.includes(value)) {
      errors[slug] = "That option is not recognised.";
      continue;
    }

    choices[slug] = value;
  }

  const details: Record<string, string> = {};

  for (const field of getDetailFields()) {
    const value = asTrimmedString(body[field.name]);

    if (field.required && !value) {
      errors[field.name] = `${field.label} is required.`;
      continue;
    }

    if (value.length > field.maxLength) {
      errors[field.name] = `${field.label} is too long.`;
      continue;
    }

    if (field.type === "email" && value && !EMAIL_PATTERN.test(value)) {
      errors[field.name] = "Please enter a valid email address.";
      continue;
    }

    details[field.name] = value;
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const brief = {
    receivedAt: new Date().toISOString(),
    ...choices,
    ...details,
  };

  const delivered = await deliverBrief(brief);

  if (!delivered) {
    return NextResponse.json(
      { ok: false, message: contactContent.errors.submitFailed },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

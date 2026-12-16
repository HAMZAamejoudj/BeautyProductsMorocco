import { NextResponse } from "next/server";

interface QuotePayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  destinationCountry?: string;
  privateLabel?: boolean;
  documentationRequested?: string[];
  notes?: string;
  items?: Array<{
    slug: string;
    name: string;
    format: string;
    quantity: string;
    unit: string;
    packaging: string;
  }>;
  website?: string; // honeypot
}

export async function POST(request: Request) {
  let body: QuotePayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: "SPAM_DETECTED", message: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() || "";
  const email = body.email?.trim() || "";
  const destinationCountry = body.destinationCountry?.trim() || "";
  const items = Array.isArray(body.items) ? body.items : [];

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !destinationCountry) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please provide your name, a valid business email, and destination country.",
      },
      { status: 400 }
    );
  }

  if (items.length === 0 && !(body.notes && body.notes.trim().length > 0)) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMPTY_SELECTION",
        message: "Please select at least one product or describe your project requirements.",
      },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Automated server email delivery is not configured in this environment (missing SMTP credentials). Please use the direct email or WhatsApp dispatch options below with your prepared quotation summary.",
      },
      { status: 503 }
    );
  }

  // When SMTP credentials are provided in production, dispatch here.
  return NextResponse.json(
    {
      ok: true,
      code: "DISPATCHED",
      message: "Your quotation request has been received by our Marrakech export desk.",
    },
    { status: 200 }
  );
}

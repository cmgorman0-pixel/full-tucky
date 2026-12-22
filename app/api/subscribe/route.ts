import { NextResponse } from "next/server";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { CONTACT_EMAIL } from "@/lib/site";

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Email-list signup. There's no mailing-list tool yet, so each signup is
 * emailed to the shop inbox (same Resend setup as the contact form).
 * Swap the send below for Klaviyo/Mailchimp once one is chosen.
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(`subscribe:ip:${clientIp(req)}`, {
    max: 5,
    windowMs: 10 * 60 * 1000,
  });
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot — pretend success so bots aren't tipped off.
  if (String(body.website || "").trim()) return NextResponse.json({ sent: true });

  const email = String(body.email || "").trim().slice(0, 200);
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !fromEmail) return NextResponse.json({ skipped: true });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: fromEmail,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `Full 'Tucky — new email signup`,
        text: `New email-list signup: ${email}`,
      }),
    });
    if (!r.ok) {
      console.error("Resend signup failed:", r.status, await r.text());
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    }
    return NextResponse.json({ sent: true });
  } catch (err) {
    console.error("Resend signup threw:", err);
    return NextResponse.json({ error: "Delivery failed" }, { status: 500 });
  }
}

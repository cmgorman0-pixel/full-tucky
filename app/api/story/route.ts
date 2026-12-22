import { NextResponse } from "next/server";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { CONTACT_EMAIL } from "@/lib/site";

export const runtime = "nodejs";

// The form shrinks every photo to a JPEG in the browser before sending, so
// anything bigger than this, or not a JPEG, did not come from the form.
const MAX_PHOTO_BYTES = 3_500_000;

const escHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
      c
    ] as string)
  );

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// One plain line: no line breaks, so nothing typed can add an email header.
const oneLine = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export async function POST(req: Request) {
  const { allowed, retryAfterMs } = rateLimit(`story:ip:${clientIp(req)}`, {
    max: 3,
    windowMs: 10 * 60 * 1000,
  });
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: { "Retry-After": String(Math.ceil(retryAfterMs / 1000)) },
      }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot, as on the contact form: answer as if it worked.
  if (oneLine(form.get("website"), 200)) {
    return NextResponse.json({ sent: true });
  }

  const name = oneLine(form.get("name"), 100);
  const town = oneLine(form.get("town"), 100);
  const email = oneLine(form.get("email"), 200);
  const rawStory = form.get("story");
  const story = (typeof rawStory === "string" ? rawStory : "").trim().slice(0, 3000);
  const mayShare = form.get("share") === "yes";
  // Set only by the Front Porch: the question of the week this answers.
  const question = oneLine(form.get("question"), 200);

  if (!name || !email || !story) {
    return NextResponse.json(
      { error: "Your name, email, and story are required" },
      { status: 400 }
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  let photo: Buffer | null = null;
  const file = form.get("photo");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > MAX_PHOTO_BYTES) {
      return NextResponse.json({ error: "That photo is too large" }, { status: 413 });
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    // Check the real bytes, not the name or the type the browser claims.
    const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    if (!isJpeg) {
      return NextResponse.json({ error: "That photo could not be read" }, { status: 400 });
    }
    photo = bytes;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !fromEmail) {
    // Same honest fallback as the contact form: nothing was delivered.
    return NextResponse.json({ skipped: true });
  }

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#FAF4E8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:520px;margin:32px auto;background:#fff;border-radius:4px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
    <div style="background:#2A211A;padding:20px 28px;">
      <div style="font-size:16px;font-weight:700;color:#FAF4E8;letter-spacing:0.5px;">FULL&#39;TUCKY</div>
      <div style="font-size:11px;color:rgba(250,244,232,0.6);text-transform:uppercase;letter-spacing:1px;margin-top:2px;">${question ? "The Front Porch &mdash; a new answer" : "What&#39;s Your Tucky? &mdash; a new story"}</div>
    </div>
    <div style="padding:24px 28px;font-size:14px;color:#2A211A;line-height:1.6;">
      ${question ? `<p style="margin:0 0 8px;"><strong>Question:</strong> ${escHtml(question)}</p>` : ""}
      <p style="margin:0 0 8px;"><strong>Name:</strong> ${escHtml(name)}</p>
      ${town ? `<p style="margin:0 0 8px;"><strong>Where:</strong> ${escHtml(town)}</p>` : ""}
      <p style="margin:0 0 8px;"><strong>Email:</strong> ${escHtml(email)}</p>
      <p style="margin:0 0 8px;"><strong>Photo:</strong> ${photo ? "attached" : "none sent"}</p>
      <p style="margin:0 0 8px;"><strong>OK to share:</strong> ${
        mayShare
          ? "Yes &mdash; they ticked the box to let us share it with their first name and town."
          : "NO &mdash; they did not tick the box. Ask before sharing."
      }</p>
      <p style="margin-top:18px;white-space:pre-line;">${escHtml(story)}</p>
    </div>
  </div>
</body>
</html>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `Full 'Tucky — ${question ? "a porch answer" : "a Tucky story"} from ${name}${town ? ` (${town})` : ""}`,
        html,
        ...(photo
          ? { attachments: [{ filename: "tucky-photo.jpg", content: photo.toString("base64") }] }
          : {}),
      }),
    });
    if (!r.ok) {
      console.error("Resend delivery failed:", r.status, await r.text());
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    }
    return NextResponse.json({ sent: true });
  } catch (err) {
    console.error("Resend request threw:", err);
    return NextResponse.json({ error: "Delivery failed" }, { status: 500 });
  }
}

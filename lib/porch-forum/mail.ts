import { db } from "./db";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

/**
 * Sends through Resend, the same as the site's forms. In development without
 * a key, the message is written to the server log instead.
 */
export async function sendMail({
  to,
  subject,
  html,
  devNote,
}: {
  to: string;
  subject: string;
  html: string;
  devNote: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[porch mail] ${devNote}`);
      return true;
    }
    console.error("Porch mail: RESEND_API_KEY or RESEND_FROM_EMAIL missing");
    return false;
  }
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ from, to: [to], subject, html }),
    });
    if (!r.ok) console.error("Porch mail failed:", r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error("Porch mail threw:", e);
    return false;
  }
}

/**
 * Tells the team something is waiting, at most once every 30 minutes, so a
 * busy day doesn't flood the inbox.
 */
export async function noticeWaiting(what: string) {
  try {
    const sql = db();
    const [row] = await sql`
      insert into porch_kv (key, value) values ('last_notice', '1')
      on conflict (key) do update set updated_at = now()
        where porch_kv.updated_at < now() - interval '30 minutes'
      returning key`;
    if (!row) return;
    const to = process.env.PORCH_NOTICE_EMAIL || CONTACT_EMAIL;
    await sendMail({
      to,
      subject: "Bluegrass Dispatch: something is waiting for a look",
      html: `<div style="font-family:Arial,sans-serif;padding:24px;color:#2b1d14">
        <p style="font-size:15px">${what}</p>
        <p><a href="${SITE_URL}/bluegrass-dispatch/mod" style="color:#9a5b1f">Open the moderator page</a></p>
      </div>`,
      devNote: `Notice to ${to}: ${what}`,
    });
  } catch (e) {
    console.error("Porch notice failed:", e);
  }
}

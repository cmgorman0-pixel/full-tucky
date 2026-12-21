import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { normEmail, sendCode, validEmail } from "@/lib/porch-forum/auth";
import { rateLimit, clientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(
    req,
    async () => {
      const body = await req.json().catch(() => ({}));
      const email = normEmail(text(body.email, 200));
      if (!validEmail(email)) return fail("That email doesn't look right.");
      const ip = rateLimit(`porch-code:ip:${clientIp(req)}`, { max: 8, windowMs: 15 * 60 * 1000 });
      const em = rateLimit(`porch-code:email:${email}`, { max: 4, windowMs: 15 * 60 * 1000 });
      if (!ip.allowed || !em.allowed) return fail("Too many codes asked for. Try again in a few minutes.", 429);
      const sent = await sendCode(email);
      return sent ? ok() : fail("We couldn't send the email. Try again in a minute.", 502);
    },
    { signedIn: false },
  );
}

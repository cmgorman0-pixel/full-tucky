import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { currentMember, normEmail, profileDone, verifyCode } from "@/lib/porch-forum/auth";
import { rateLimit, clientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(
    req,
    async () => {
      const body = await req.json().catch(() => ({}));
      const email = normEmail(text(body.email, 200));
      const code = text(body.code, 20);
      if (!rateLimit(`porch-verify:${clientIp(req)}`, { max: 20, windowMs: 15 * 60 * 1000 }).allowed)
        return fail("Too many tries. Wait a few minutes.", 429);
      const r = await verifyCode(email, code);
      if (r === "wrong") return fail("That code isn't right. Check the email and try again.");
      if (r === "expired") return fail("That code has run out. Ask for a new one.");
      const me = await currentMember();
      return ok({ needsProfile: !me || !profileDone(me) });
    },
    { signedIn: false },
  );
}

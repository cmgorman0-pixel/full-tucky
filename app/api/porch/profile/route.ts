import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { makeHandle } from "@/lib/porch-forum/auth";
import { db } from "@/lib/porch-forum/db";
import { ownPhotoUrl } from "@/lib/porch-forum/photos";
import { LIMITS, holdReason } from "@/lib/porch-forum/rules";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(req, async (me) => {
    if (!me) return fail("Sign in first.", 401);
    const b = await req.json().catch(() => ({}));
    const name = text(b.name, LIMITS.name, { label: "Your name" });
    const town = text(b.town, LIMITS.town, { label: "Your town" });
    const bio = text(b.bio, LIMITS.bio, { lines: true, label: "About you" });
    const avatar = b.avatar === null ? null : ownPhotoUrl(b.avatar) ? b.avatar : me.avatar_url;
    if (!name) return fail("Add the name people will see.");
    if (!town) return fail("Add your town or county.");
    if (!me.agreed_at && b.agree !== true) return fail("Check the box to agree to the house rules.");
    if (holdReason(`${name} ${town} ${bio}`, true)) return fail("Let's keep the profile friendly. Try different words.");
    const handle = me.name === name && me.town === town ? me.handle : await makeHandle(name, town, me.id);
    await db()`
      update porch_members set name = ${name}, town = ${town}, bio = ${bio}, avatar_url = ${avatar},
        handle = ${handle}, agreed_at = coalesce(agreed_at, now())
      where id = ${me.id}`;
    return ok({ handle });
  });
}

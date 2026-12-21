import { handle, ok, fail } from "@/lib/porch-forum/api";
import { savePhoto } from "@/lib/porch-forum/photos";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(req, async (me) => {
    if (!me || me.status === "banned") return fail("Sign in first.", 401);
    if (!rateLimit(`porch-photo:${me.id}`, { max: 30, windowMs: 60 * 60 * 1000 }).allowed)
      return fail("That's a lot of photos for one hour. Try again later.", 429);
    const form = await req.formData().catch(() => null);
    const file = form?.get("photo");
    const folder = form?.get("for") === "face" ? "faces" : "posts";
    if (!file || typeof file === "string") return fail("No photo came through.");
    return ok({ url: await savePhoto(file, folder) });
  });
}

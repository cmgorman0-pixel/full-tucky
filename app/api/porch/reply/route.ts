import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { ownPhotoUrl } from "@/lib/porch-forum/photos";
import { LIMITS } from "@/lib/porch-forum/rules";
import { createReply } from "@/lib/porch-forum/store";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(req, async (me) => {
    const b = await req.json().catch(() => ({}));
    const topicId = String(b.topicId || "");
    if (!/^\d{1,15}$/.test(topicId)) return fail("That topic isn't open.");
    const body = text(b.body, LIMITS.reply, { lines: true, label: "Your reply" });
    const photos = (Array.isArray(b.photos) ? b.photos : []).filter(ownPhotoUrl).slice(0, LIMITS.photos);
    if (!body && photos.length === 0) return fail("Add a few words or a photo.");
    return ok(await createReply(me!, topicId, { body, photos }));
  });
}

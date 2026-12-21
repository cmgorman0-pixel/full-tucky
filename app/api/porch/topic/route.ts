import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { ownPhotoUrl } from "@/lib/porch-forum/photos";
import { LIMITS, isCategory } from "@/lib/porch-forum/rules";
import { createTopic } from "@/lib/porch-forum/store";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(req, async (me) => {
    const b = await req.json().catch(() => ({}));
    const category = String(b.category || "");
    if (!isCategory(category)) return fail("Pick where it goes.");
    const title = text(b.title, LIMITS.title, { label: "The title" });
    const body = text(b.body, LIMITS.body, { lines: true, label: "Your post" });
    const photos = (Array.isArray(b.photos) ? b.photos : []).filter(ownPhotoUrl).slice(0, LIMITS.photos);
    if (title.length < 3) return fail("Give it a title.");
    if (!body && photos.length === 0) return fail("Add a few words or a photo.");
    const r = await createTopic(me!, { category, title, body, photos });
    return ok(r);
  });
}

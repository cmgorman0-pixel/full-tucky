import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { LIMITS } from "@/lib/porch-forum/rules";
import { report } from "@/lib/porch-forum/store";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(req, async (me) => {
    const b = await req.json().catch(() => ({}));
    const kind = b.kind === "topic" ? "topic" : b.kind === "reply" ? "reply" : null;
    const id = String(b.id || "");
    if (!kind || !/^\d{1,15}$/.test(id)) return fail("Not found.");
    await report(me!, kind, id, text(b.reason, LIMITS.reason, { label: "The reason" }));
    return ok();
  });
}

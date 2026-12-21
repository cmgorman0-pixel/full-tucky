import { handle, ok, fail, text } from "@/lib/porch-forum/api";
import { moderate, type ModAction } from "@/lib/porch-forum/store";

export const runtime = "nodejs";

const ACTIONS: ModAction[] = ["approve", "remove", "pin", "unpin", "lock", "unlock", "ban", "unban", "make-mod", "make-member", "trust"];

export async function POST(req: Request) {
  return handle(req, async (me) => {
    const b = await req.json().catch(() => ({}));
    const action = ACTIONS.find((a) => a === b.action);
    const kind = ["topic", "reply", "member"].find((k) => k === b.kind) as "topic" | "reply" | "member" | undefined;
    const id = String(b.id || "");
    if (!action || !kind || !/^[0-9a-f-]{1,40}$/i.test(id)) return fail("Not found.");
    await moderate(me!, action, kind, id, text(b.note, 300));
    return ok();
  });
}

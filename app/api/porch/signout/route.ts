import { handle, ok } from "@/lib/porch-forum/api";
import { signOut } from "@/lib/porch-forum/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handle(req, async () => {
    await signOut();
    return ok();
  }, { signedIn: false });
}

import { NextResponse } from "next/server";
import { currentMember, type Member } from "./auth";
import { porchOpen } from "./db";
import { PorchError } from "./store";
import { PhotoError } from "./photos";

export const ok = (data: Record<string, unknown> = {}) => NextResponse.json({ ok: true, ...data });
export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Plain text from a request: trimmed, line breaks kept only where allowed, never cut silently. */
export function text(v: unknown, max: number, { lines = false, label = "That" } = {}) {
  let s = typeof v === "string" ? v : "";
  s = lines ? s.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n") : s.replace(/[\r\n]+/g, " ");
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (s.length > max) throw new PorchError(`${label} is too long (${max} characters at most).`);
  return s;
}

/** Runs a Porch action: same-site only, optionally signed in, with friendly errors. */
export async function handle(
  req: Request,
  fn: (me: Member | null) => Promise<Response>,
  { signedIn = true } = {},
): Promise<Response> {
  if (!porchOpen()) return fail("The Dispatch forum isn't open yet.", 503);
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return fail("Not allowed.", 403);
  try {
    const me = await currentMember();
    if (signedIn && !me) return fail("Sign in first.", 401);
    return await fn(me);
  } catch (e) {
    if (e instanceof PorchError || e instanceof PhotoError) return fail(e.message);
    console.error("Porch error:", e);
    return fail("Something went wrong. Try again in a minute.", 500);
  }
}

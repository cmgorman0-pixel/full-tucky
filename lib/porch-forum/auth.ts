import { createHash, randomBytes, randomInt } from "crypto";
import { cookies } from "next/headers";
import { db, ready } from "./db";
import { sendMail } from "./mail";

/**
 * Sign-in by emailed code: no passwords are kept. A code lasts 10 minutes and
 * allows 5 tries; a session is a random token kept only as a hash.
 */

export const SESSION_COOKIE = "porch_session";
const SESSION_DAYS = 60;

export type Member = {
  id: string;
  email: string | null;
  handle: string;
  name: string;
  town: string;
  bio: string;
  avatar_url: string | null;
  role: "member" | "moderator" | "admin";
  status: "new" | "trusted" | "banned";
  approved_count: number;
  agreed_at: Date | null;
  created_at: Date;
};

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

export const normEmail = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 200;

function adminEmails() {
  return (process.env.PORCH_ADMIN_EMAILS || "")
    .split(",")
    .map((e) => normEmail(e))
    .filter(Boolean);
}

export const isMod = (m: Member | null) => !!m && (m.role === "moderator" || m.role === "admin");

/** Emails a sign-in code. Returns false if it couldn't be sent. */
export async function sendCode(email: string): Promise<boolean> {
  await ready();
  const sql = db();
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await sql`
    insert into porch_codes (email, code_hash, tries, expires_at)
    values (${email}, ${sha(email + ":" + code)}, 0, now() + interval '10 minutes')
    on conflict (email) do update set code_hash = excluded.code_hash, tries = 0,
      expires_at = excluded.expires_at, created_at = now()`;
  return sendMail({
    to: email,
    subject: `${code} is your Bluegrass Dispatch code`,
    html: `<div style="font-family:Arial,sans-serif;background:#f6efe2;padding:28px;color:#2b1d14">
      <p style="font-size:15px;margin:0 0 14px">Here's your code for the Bluegrass Dispatch:</p>
      <p style="font-size:34px;letter-spacing:8px;font-weight:bold;margin:0 0 14px">${code}</p>
      <p style="font-size:13px;color:#6b5a4c;margin:0">It works for 10 minutes. If you didn't ask for it, you can ignore this email.</p>
    </div>`,
    devNote: `Porch sign-in code for ${email}: ${code}`,
  });
}

/** Checks a code; on success signs the person in (making their account the first time). */
export async function verifyCode(email: string, code: string): Promise<"ok" | "wrong" | "expired"> {
  await ready();
  const sql = db();
  const [row] = await sql<{ code_hash: string; tries: number; expired: boolean }[]>`
    select code_hash, tries, expires_at < now() as expired from porch_codes where email = ${email}`;
  if (!row || row.expired || row.tries >= 5) return "expired";
  if (row.code_hash !== sha(email + ":" + code.replace(/\D/g, ""))) {
    await sql`update porch_codes set tries = tries + 1 where email = ${email}`;
    return row.tries + 1 >= 5 ? "expired" : "wrong";
  }
  await sql`delete from porch_codes where email = ${email}`;

  let [member] = await sql<{ id: string; role: string }[]>`select id, role from porch_members where email = ${email}`;
  if (!member) {
    const handle = "member-" + randomBytes(4).toString("hex");
    [member] = await sql<{ id: string; role: string }[]>`
      insert into porch_members (email, handle) values (${email}, ${handle}) returning id, role`;
  }
  if (adminEmails().includes(email) && member.role !== "admin") {
    await sql`update porch_members set role = 'admin', status = 'trusted' where id = ${member.id}`;
  }

  const token = randomBytes(32).toString("base64url");
  await sql`
    insert into porch_sessions (token_hash, member_id, expires_at)
    values (${sha(token)}, ${member.id}, now() + make_interval(days => ${SESSION_DAYS}))`;
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return "ok";
}

/** The signed-in member, or null. */
export async function currentMember(): Promise<Member | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  await ready();
  const [m] = await db()<Member[]>`
    select m.* from porch_sessions s join porch_members m on m.id = s.member_id
    where s.token_hash = ${sha(token)} and s.expires_at > now()`;
  return m ?? null;
}

export async function signOut() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (token) {
    await ready();
    await db()`delete from porch_sessions where token_hash = ${sha(token)}`;
  }
  cookies().delete(SESSION_COOKIE);
}

/** A profile is finished once it has a name and the house rules were agreed. */
export const profileDone = (m: Member) => Boolean(m.name && m.agreed_at);

/** "jake-paducah" style address for a profile, kept unique. */
export async function makeHandle(name: string, town: string, memberId: string) {
  const base =
    `${name} ${town}`
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 30) || "member";
  const sql = db();
  for (let i = 0; i < 20; i++) {
    const h = i === 0 ? base : `${base}-${randomInt(2, 999)}`;
    const [taken] = await sql`select 1 from porch_members where handle = ${h} and id <> ${memberId}`;
    if (!taken) return h;
  }
  return `${base}-${randomBytes(3).toString("hex")}`;
}

import { db, ready } from "./db";
import { isMod, type Member } from "./auth";
import { APPROVALS_TO_TRUST, POSTS_PER_HOUR, REPORTS_TO_HIDE, holdReason } from "./rules";
import { noticeWaiting } from "./mail";
import { questionOfTheWeek, weekNumber } from "@/lib/porch";

export type Author = { handle: string; name: string; town: string; avatar_url: string | null; role: string };

export type TopicRow = {
  id: string;
  category: string;
  title: string;
  body: string;
  photos: string[];
  status: string;
  hold_reason: string | null;
  pinned: boolean;
  locked: boolean;
  week: number | null;
  reply_count: number;
  created_at: Date;
  last_at: Date;
  member_id: string;
  author: Author;
};

export type ReplyRow = {
  id: string;
  topic_id: string;
  body: string;
  photos: string[];
  status: string;
  hold_reason: string | null;
  created_at: Date;
  member_id: string;
  author: Author;
};

const AUTHOR = `json_build_object('handle', m.handle, 'name', m.name, 'town', m.town, 'avatar_url', m.avatar_url, 'role', m.role) as author`;

export class PorchError extends Error {}

/** The Full 'Tucky account that owns the weekly question. */
async function teamMember(): Promise<string> {
  const sql = db();
  const [row] = await sql<{ id: string }[]>`
    insert into porch_members (handle, name, town, role, status, agreed_at)
    values ('fulltucky', 'Full''Tucky', 'Kentucky', 'admin', 'trusted', now())
    on conflict (handle) do update set handle = excluded.handle
    returning id`;
  return row.id;
}

/** Makes sure this week's question has its pinned topic, and unpins last week's. */
export async function ensureWeeklyTopic() {
  await ready();
  const sql = db();
  const week = weekNumber();
  const [have] = await sql`select 1 from porch_topics where week = ${week}`;
  if (have) return;
  const team = await teamMember();
  await sql`update porch_topics set pinned = false where week is not null and week <> ${week}`;
  await sql`
    insert into porch_topics (category, member_id, title, body, status, pinned, week)
    values ('front-porch', ${team}, ${questionOfTheWeek()},
      'This week''s question on the Front Porch. Pull up a chair and tell us below.', 'live', true, ${week})
    on conflict (week) do nothing`;
}

/** Topics anyone can see, plus the viewer's own that are waiting. */
export async function listTopics({ category, viewer, limit = 40 }: { category?: string; viewer: Member | null; limit?: number }) {
  await ready();
  const sql = db();
  const me = viewer?.id ?? null;
  return sql<TopicRow[]>`
    select t.*, ${sql.unsafe(AUTHOR)} from porch_topics t join porch_members m on m.id = t.member_id
    where (t.status = 'live' or (t.status = 'pending' and t.member_id = ${me}))
      ${category ? sql`and t.category = ${category}` : sql``}
    order by t.pinned desc, t.last_at desc
    limit ${limit}`;
}

export async function getTopic(id: string, viewer: Member | null) {
  if (!/^\d{1,15}$/.test(id)) return null;
  await ready();
  const sql = db();
  const [t] = await sql<TopicRow[]>`
    select t.*, ${sql.unsafe(AUTHOR)} from porch_topics t join porch_members m on m.id = t.member_id where t.id = ${id}`;
  if (!t) return null;
  const visible = t.status === "live" || isMod(viewer) || (t.status === "pending" && t.member_id === viewer?.id);
  if (!visible) return null;
  const replies = await sql<ReplyRow[]>`
    select r.*, ${sql.unsafe(AUTHOR)} from porch_replies r join porch_members m on m.id = r.member_id
    where r.topic_id = ${id}
      and (r.status = 'live' or (r.status = 'pending' and r.member_id = ${viewer?.id ?? null}) ${isMod(viewer) ? sql`or true` : sql``})
    order by r.created_at`;
  return { topic: t, replies };
}

export async function memberByHandle(handle: string) {
  await ready();
  const sql = db();
  const [m] = await sql<(Member & { topics: number; replies: number })[]>`
    select m.*, (select count(*)::int from porch_topics where member_id = m.id and status = 'live') as topics,
      (select count(*)::int from porch_replies where member_id = m.id and status = 'live') as replies
    from porch_members m where handle = ${handle} and status <> 'banned' and name <> ''`;
  return m ?? null;
}

export async function topicsBy(memberId: string) {
  const sql = db();
  return sql<TopicRow[]>`
    select t.*, ${sql.unsafe(AUTHOR)} from porch_topics t join porch_members m on m.id = t.member_id
    where t.member_id = ${memberId} and t.status = 'live' order by t.created_at desc limit 30`;
}

async function checkCanPost(m: Member) {
  if (m.status === "banned") throw new PorchError("Your account can't post right now.");
  if (!m.name || !m.agreed_at) throw new PorchError("Finish your profile first.");
  if (isMod(m)) return;
  const sql = db();
  const [{ n }] = await sql<{ n: number }[]>`
    select (select count(*) from porch_topics where member_id = ${m.id} and created_at > now() - interval '1 hour')
         + (select count(*) from porch_replies where member_id = ${m.id} and created_at > now() - interval '1 hour') as n`;
  const max = m.status === "trusted" ? POSTS_PER_HOUR.trusted : POSTS_PER_HOUR.new;
  if (Number(n) >= max) throw new PorchError("That's a lot of posts for one hour. Give it a little while.");
}

function statusFor(m: Member, text: string) {
  if (isMod(m)) return { status: "live", hold: null as string | null };
  const hold = holdReason(text, m.status === "trusted");
  return { status: hold ? "pending" : "live", hold };
}

export async function createTopic(m: Member, d: { category: string; title: string; body: string; photos: string[] }) {
  await ready();
  await checkCanPost(m);
  const { status, hold } = statusFor(m, `${d.title}\n${d.body}`);
  const [t] = await db()<{ id: string }[]>`
    insert into porch_topics (category, member_id, title, body, photos, status, hold_reason)
    values (${d.category}, ${m.id}, ${d.title}, ${d.body}, ${d.photos}, ${status}, ${hold}) returning id`;
  if (status === "pending") await noticeWaiting(`${m.name} started a topic: "${d.title}"`);
  return { id: t.id, pending: status === "pending" };
}

export async function createReply(m: Member, topicId: string, d: { body: string; photos: string[] }) {
  await ready();
  const sql = db();
  const [t] = await sql<{ status: string; locked: boolean }[]>`select status, locked from porch_topics where id = ${topicId}`;
  if (!t || t.status !== "live") throw new PorchError("That topic isn't open.");
  if (t.locked && !isMod(m)) throw new PorchError("This topic is closed to new replies.");
  await checkCanPost(m);
  const { status, hold } = statusFor(m, d.body);
  const [r] = await sql<{ id: string }[]>`
    insert into porch_replies (topic_id, member_id, body, photos, status, hold_reason)
    values (${topicId}, ${m.id}, ${d.body}, ${d.photos}, ${status}, ${hold}) returning id`;
  if (status === "live") await bumpTopic(topicId);
  else await noticeWaiting(`${m.name} replied and it's waiting for a look.`);
  return { id: r.id, pending: status === "pending" };
}

async function bumpTopic(topicId: string) {
  await db()`
    update porch_topics set
      reply_count = (select count(*) from porch_replies where topic_id = ${topicId} and status = 'live'),
      last_at = greatest(last_at, coalesce((select max(created_at) from porch_replies where topic_id = ${topicId} and status = 'live'), last_at))
    where id = ${topicId}`;
}

/** The author takes their own post down. */
export async function deleteOwn(m: Member, kind: "topic" | "reply", id: string) {
  await ready();
  const sql = db();
  if (kind === "topic") {
    const [t] = await sql`update porch_topics set status = 'removed', pinned = false where id = ${id} and member_id = ${m.id} and week is null returning id`;
    if (!t) throw new PorchError("That isn't yours to remove.");
  } else {
    const [r] = await sql<{ topic_id: string }[]>`update porch_replies set status = 'removed' where id = ${id} and member_id = ${m.id} returning topic_id`;
    if (!r) throw new PorchError("That isn't yours to remove.");
    await bumpTopic(r.topic_id);
  }
  await log(m, "removed own", kind, id);
}

export async function report(m: Member, kind: "topic" | "reply", id: string, reason: string) {
  await ready();
  const sql = db();
  const table = kind === "topic" ? sql`porch_topics` : sql`porch_replies`;
  const [target] = await sql<{ member_id: string }[]>`select member_id from ${table} where id = ${id} and status = 'live'`;
  if (!target) throw new PorchError("That post is already gone.");
  if (target.member_id === m.id) throw new PorchError("That's your own post.");
  await sql`
    insert into porch_reports (kind, target_id, member_id, reason) values (${kind}, ${id}, ${m.id}, ${reason})
    on conflict (kind, target_id, member_id) do nothing`;
  const [{ n }] = await sql<{ n: number }[]>`
    select count(*)::int as n from porch_reports where kind = ${kind} and target_id = ${id} and resolved_at is null`;
  // A moderator's report, or enough members', hides it until someone looks.
  if (isMod(m) || n >= REPORTS_TO_HIDE) {
    await sql`update ${table} set status = 'hidden', hold_reason = 'Reported' where id = ${id} and status = 'live'`;
    if (kind === "reply") {
      const [r] = await sql<{ topic_id: string }[]>`select topic_id from porch_replies where id = ${id}`;
      if (r) await bumpTopic(r.topic_id);
    }
  }
  await noticeWaiting(`A ${kind} was reported${reason ? `: "${reason.slice(0, 120)}"` : "."}`);
}

async function log(m: Member, action: string, kind: string | null, target: string | null, note?: string) {
  await db()`insert into porch_log (member_id, action, kind, target, note) values (${m.id}, ${action}, ${kind}, ${target}, ${note ?? null})`;
}

/* ---------------- Moderators ---------------- */

export type QueueItem = {
  kind: "topic" | "reply";
  id: string;
  topic_id: string;
  topic_title: string;
  title: string | null;
  body: string;
  photos: string[];
  status: string;
  hold_reason: string | null;
  created_at: Date;
  member_id: string;
  member_status: string;
  author: Author;
  reports: { reason: string; by: string }[] | null;
};

export async function modQueue() {
  await ready();
  const sql = db();
  const topics = await sql<QueueItem[]>`
    select 'topic' as kind, t.id, t.id as topic_id, t.title as topic_title, t.title, t.body, t.photos, t.status, t.hold_reason,
      t.created_at, t.member_id, m.status as member_status, ${sql.unsafe(AUTHOR)},
      (select json_agg(json_build_object('reason', rp.reason, 'by', rm.name)) from porch_reports rp
        join porch_members rm on rm.id = rp.member_id where rp.kind = 'topic' and rp.target_id = t.id and rp.resolved_at is null) as reports
    from porch_topics t join porch_members m on m.id = t.member_id
    where t.status in ('pending', 'hidden')
       or (t.status = 'live' and exists (select 1 from porch_reports rp where rp.kind = 'topic' and rp.target_id = t.id and rp.resolved_at is null))`;
  const replies = await sql<QueueItem[]>`
    select 'reply' as kind, r.id, r.topic_id, t.title as topic_title, null as title, r.body, r.photos, r.status, r.hold_reason,
      r.created_at, r.member_id, m.status as member_status, ${sql.unsafe(AUTHOR)},
      (select json_agg(json_build_object('reason', rp.reason, 'by', rm.name)) from porch_reports rp
        join porch_members rm on rm.id = rp.member_id where rp.kind = 'reply' and rp.target_id = r.id and rp.resolved_at is null) as reports
    from porch_replies r join porch_members m on m.id = r.member_id join porch_topics t on t.id = r.topic_id
    where r.status in ('pending', 'hidden')
       or (r.status = 'live' and exists (select 1 from porch_reports rp where rp.kind = 'reply' and rp.target_id = r.id and rp.resolved_at is null))`;
  return [...topics, ...replies].sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at));
}

export async function waitingCount() {
  await ready();
  const [{ n }] = await db()<{ n: number }[]>`
    select (select count(*) from porch_topics where status in ('pending','hidden'))
      + (select count(*) from porch_replies where status in ('pending','hidden'))
      + (select count(distinct (kind, target_id)) from porch_reports where resolved_at is null) as n`;
  return Number(n);
}

export async function members() {
  await ready();
  return db()<(Member & { posts: number })[]>`
    select m.*, ((select count(*) from porch_topics where member_id = m.id) + (select count(*) from porch_replies where member_id = m.id))::int as posts
    from porch_members m where m.email is not null order by m.created_at desc limit 300`;
}

export type ModAction = "approve" | "remove" | "pin" | "unpin" | "lock" | "unlock" | "ban" | "unban" | "make-mod" | "make-member" | "trust";

export async function moderate(mod: Member, action: ModAction, kind: "topic" | "reply" | "member", id: string, note = "") {
  if (!isMod(mod)) throw new PorchError("Only moderators can do that.");
  await ready();
  const sql = db();

  if (kind === "member") {
    const [target] = await sql<Member[]>`select * from porch_members where id = ${id}`;
    if (!target) throw new PorchError("Member not found.");
    if (target.id === mod.id) throw new PorchError("That's you.");
    const rank = (r: string) => (r === "admin" ? 2 : r === "moderator" ? 1 : 0);
    if (rank(target.role) >= rank(mod.role)) throw new PorchError("Only an admin can change another moderator.");
    if ((action === "make-mod" || action === "make-member") && mod.role !== "admin") throw new PorchError("Only an admin can choose moderators.");
    if (action === "ban") {
      await sql`update porch_members set status = 'banned' where id = ${id}`;
      await sql`delete from porch_sessions where member_id = ${id}`;
      await sql`update porch_topics set status = 'removed' where member_id = ${id} and status = 'pending'`;
      await sql`update porch_replies set status = 'removed' where member_id = ${id} and status = 'pending'`;
    } else if (action === "unban") await sql`update porch_members set status = 'new' where id = ${id} and status = 'banned'`;
    else if (action === "trust") await sql`update porch_members set status = 'trusted' where id = ${id} and status = 'new'`;
    else if (action === "make-mod") await sql`update porch_members set role = 'moderator', status = 'trusted' where id = ${id}`;
    else if (action === "make-member") await sql`update porch_members set role = 'member' where id = ${id}`;
    else throw new PorchError("Unknown action.");
    await log(mod, action, "member", id, note);
    return;
  }

  const table = kind === "topic" ? sql`porch_topics` : sql`porch_replies`;
  const [row] = await sql<{ member_id: string; status: string; topic_id?: string }[]>`
    select member_id, status ${kind === "reply" ? sql`, topic_id` : sql``} from ${table} where id = ${id}`;
  if (!row) throw new PorchError("Post not found.");

  if (action === "approve") {
    await sql`update ${table} set status = 'live', hold_reason = null where id = ${id}`;
    if (row.status === "pending") {
      await sql`
        update porch_members set approved_count = approved_count + 1,
          status = case when status = 'new' and approved_count + 1 >= ${APPROVALS_TO_TRUST} then 'trusted' else status end
        where id = ${row.member_id}`;
    }
  } else if (action === "remove") {
    await sql`update ${table} set status = 'removed', hold_reason = ${note || null} where id = ${id}`;
  } else if (kind === "topic" && ["pin", "unpin", "lock", "unlock"].includes(action)) {
    if (action === "pin") await sql`update porch_topics set pinned = true where id = ${id}`;
    if (action === "unpin") await sql`update porch_topics set pinned = false where id = ${id}`;
    if (action === "lock") await sql`update porch_topics set locked = true where id = ${id}`;
    if (action === "unlock") await sql`update porch_topics set locked = false where id = ${id}`;
  } else throw new PorchError("Unknown action.");

  if (action === "approve" || action === "remove") {
    await sql`update porch_reports set resolved_at = now() where kind = ${kind} and target_id = ${id} and resolved_at is null`;
  }
  if (kind === "reply" && row.topic_id) await bumpTopic(row.topic_id);
  await log(mod, action, kind, id, note);
}

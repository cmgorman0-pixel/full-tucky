import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentMember, isMod } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import { ago } from "@/lib/porch-forum/rules";
import { members, modQueue } from "@/lib/porch-forum/store";
import Shell from "../_ui/Shell";
import Closed from "../_ui/Closed";
import Avatar from "../_ui/Avatar";
import PostActions from "../_ui/PostActions";
import MemberActions from "../_ui/MemberActions";
import { Body, Photos } from "../_ui/Post";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Moderate | The Bluegrass Dispatch", robots: { index: false, follow: false } };

export default async function Moderate({ searchParams }: { searchParams: { tab?: string } }) {
  if (!porchOpen()) return <Closed />;
  const me = await currentMember();
  if (!me) redirect("/bluegrass-dispatch/join?next=/bluegrass-dispatch/mod");
  if (!isMod(me)) redirect("/bluegrass-dispatch");
  const tab = searchParams.tab === "members" ? "members" : "queue";
  const queue = await modQueue();
  const people = tab === "members" ? await members() : [];
  const pill = (on: boolean) =>
    `px-4 py-2 text-[13px] font-bold uppercase tracking-[0.08em] border ${on ? "bg-[var(--espresso)] text-[var(--cream)] border-[var(--espresso)]" : "border-[var(--line)]"}`;

  return (
    <Shell me={me} waiting={queue.length}>
      <h1 className="text-[44px] leading-none">Moderate</h1>
      <div className="flex gap-2 mt-5">
        <Link href="/bluegrass-dispatch/mod" className={pill(tab === "queue")}>Waiting ({queue.length})</Link>
        <Link href="/bluegrass-dispatch/mod?tab=members" className={pill(tab === "members")}>Members</Link>
      </div>

      {tab === "queue" ? (
        queue.length === 0 ? (
          <p className="accent text-[20px] text-[var(--espresso-2)] py-12">All caught up. Nothing waiting.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {queue.map((q) => (
              <li key={`${q.kind}${q.id}`} className="p-5 bg-white/60 border border-[var(--line)]">
                <div className="flex items-center gap-3">
                  <Avatar member={q.author} size={36} />
                  <div className="text-[14px] leading-tight">
                    <Link href={`/bluegrass-dispatch/u/${q.author.handle}`} className="font-bold hover:underline">{q.author.name}</Link>, {q.author.town}
                    <div className="text-[12px] text-[var(--espresso-2)]">
                      {q.member_status === "new" ? "New member" : q.member_status === "banned" ? "Banned" : "Member"} · {ago(q.created_at)}
                    </div>
                  </div>
                  <div className="flex-1" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] px-2 py-1 bg-[var(--amber)]/20">
                    {q.status === "live" ? "Reported" : q.hold_reason || q.status}
                  </span>
                </div>
                <div className="text-[12px] text-[var(--espresso-2)] mt-3">
                  {q.kind === "topic" ? "New topic" : <>Reply in <Link href={`/bluegrass-dispatch/t/${q.topic_id}#r${q.id}`} className="underline">{q.topic_title}</Link></>}
                </div>
                {q.title && <div className="font-bold text-[18px] mt-1">{q.title}</div>}
                <div className="mt-2"><Body text={q.body} /></div>
                <Photos photos={q.photos} />
                {q.reports && (
                  <ul className="mt-3 text-[13px] text-[var(--barnred)]">
                    {q.reports.map((r, i) => <li key={i}>Reported by {r.by}{r.reason ? `: "${r.reason}"` : ""}</li>)}
                  </ul>
                )}
                <PostActions kind={q.kind} id={q.id} mine={false} signedIn mod status={q.status === "live" ? "reported" : q.status} />
              </li>
            ))}
          </ul>
        )
      ) : (
        <ul className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {people.map((p) => (
            <li key={p.id} className="flex items-center gap-3 py-3">
              <Avatar member={{ name: p.name || p.email || "?", avatar_url: p.avatar_url }} size={36} />
              <div className="min-w-0 flex-1 text-[14px] leading-tight">
                <div className="font-bold truncate">{p.name || "(no profile yet)"}{p.town && <span className="font-normal">, {p.town}</span>}</div>
                <div className="text-[12px] text-[var(--espresso-2)] truncate">
                  {p.role !== "member" ? `${p.role} · ` : ""}{p.status} · {p.posts} posts · joined {ago(p.created_at)}
                </div>
              </div>
              <MemberActions id={p.id} role={p.role} status={p.status} admin={me.role === "admin"} />
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

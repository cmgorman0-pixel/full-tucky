import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { currentMember } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import { ago, categoryName } from "@/lib/porch-forum/rules";
import { memberByHandle, topicsBy } from "@/lib/porch-forum/store";
import Shell from "../../_ui/Shell";
import Closed from "../../_ui/Closed";
import Avatar from "../../_ui/Avatar";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "The Bluegrass Dispatch", robots: { index: false } };

export default async function Profile({ params }: { params: { handle: string } }) {
  if (!porchOpen()) return <Closed />;
  const [me, m] = await Promise.all([currentMember(), memberByHandle(params.handle)]);
  if (!m) notFound();
  const topics = await topicsBy(m.id);
  const since = new Date(m.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  return (
    <Shell me={me}>
      <div className="max-w-3xl">
        <div className="flex items-center gap-5">
          <Avatar member={m} size={96} />
          <div>
            <h1 className="text-[40px] leading-none">{m.name}</h1>
            <div className="text-[15px] text-[var(--espresso-2)] mt-1.5">
              {m.town} · On the Dispatch since {since}
            </div>
            <div className="text-[13px] text-[var(--espresso-2)] mt-1">
              {m.topics} {m.topics === 1 ? "topic" : "topics"} · {m.replies} {m.replies === 1 ? "reply" : "replies"}
            </div>
          </div>
        </div>
        {m.bio && <p className="accent text-[19px] leading-relaxed text-[var(--espresso)] mt-6 whitespace-pre-line">{m.bio}</p>}
        {me?.id === m.id && (
          <Link href="/bluegrass-dispatch/me" className="btn btn-outline !py-2.5 !px-4 mt-6">Edit Profile</Link>
        )}
        <h2 className="text-[24px] mt-10 pb-3 border-b-2 border-[var(--espresso)]">Topics</h2>
        {topics.length === 0 ? (
          <p className="text-[15px] text-[var(--espresso-2)] py-5">No topics yet.</p>
        ) : (
          <ul className="divide-y divide-[var(--line)]">
            {topics.map((t) => (
              <li key={t.id}>
                <Link href={`/bluegrass-dispatch/t/${t.id}`} className="block py-4 group">
                  <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--amber-dark)]">{categoryName(t.category)}</div>
                  <div className="font-bold text-[17px] text-[var(--espresso)] group-hover:underline">{t.title}</div>
                  <div className="text-[13px] text-[var(--espresso-2)] mt-0.5">
                    {ago(t.created_at)}{t.reply_count > 0 && ` · ${t.reply_count} ${t.reply_count === 1 ? "reply" : "replies"}`}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Shell>
  );
}

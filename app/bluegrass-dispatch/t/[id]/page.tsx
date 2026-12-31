import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { currentMember, isMod, profileDone } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import { categoryName } from "@/lib/porch-forum/rules";
import { getTopic, waitingCount } from "@/lib/porch-forum/store";
import Shell from "../../_ui/Shell";
import Closed from "../../_ui/Closed";
import Composer from "../../_ui/Composer";
import PostActions from "../../_ui/PostActions";
import { Body, Byline, Photos, Waiting } from "../../_ui/Post";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  if (!porchOpen()) return { title: "The Bluegrass Dispatch" };
  const data = await getTopic(params.id, null).catch(() => null);
  if (!data) return { title: "The Bluegrass Dispatch", robots: { index: false } };
  const t = data.topic;
  return {
    title: `${t.title} | The Bluegrass Dispatch`,
    description: (t.body || `${t.author.name} on the Bluegrass Dispatch`).slice(0, 160),
    alternates: { canonical: `/bluegrass-dispatch/t/${t.id}` },
    openGraph: t.photos[0] ? { images: [t.photos[0]] } : undefined,
  };
}

export default async function TopicPage({ params, searchParams }: { params: { id: string }; searchParams: { waiting?: string } }) {
  if (!porchOpen()) return <Closed />;
  const me = await currentMember();
  const data = await getTopic(params.id, me);
  if (!data) notFound();
  const { topic: t, replies } = data;
  const mod = isMod(me);
  const waiting = mod ? await waitingCount() : 0;
  const weekly = t.week !== null;

  return (
    <Shell me={me} waiting={waiting}>
      <div className="max-w-3xl">
        <Link href={`/bluegrass-dispatch?c=${t.category}`} className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--amber-dark)] hover:underline">
          ← {categoryName(t.category)}
        </Link>
        {t.status !== "live" && <div className="mt-4"><Waiting reason={t.hold_reason} mod={mod} /></div>}
        {searchParams.waiting && t.status === "pending" && !mod && (
          <p className="text-[15px] text-[var(--forest)] mt-2">Thanks for posting. It&apos;ll show for everyone once Ben or Joe have had a look.</p>
        )}

        <article className="mt-4">
          {weekly && <div className="accent text-[var(--amber-dark)] text-[18px]">This week on the Front Porch</div>}
          <h1 className={`leading-[1.02] ${weekly ? "text-[38px] md:text-[54px] mt-1" : "text-[34px] md:text-[46px]"}`}>{t.title}</h1>
          <div className="mt-5">
            <Byline author={t.author} at={t.created_at} big />
          </div>
          <div className="mt-5">
            <Body text={t.body} big />
            <Photos photos={t.photos} />
          </div>
          <PostActions
            kind="topic"
            id={t.id}
            mine={me?.id === t.member_id}
            signedIn={!!me}
            mod={mod}
            pinned={t.pinned}
            locked={t.locked}
            status={t.status}
            canDelete={!weekly}
          />
        </article>

        <h2 className="text-[24px] mt-12 pb-3 border-b-2 border-[var(--espresso)]">
          {replies.length === 0 ? (weekly ? "Be the first to answer" : "No replies yet") : `${replies.length} ${replies.length === 1 ? (weekly ? "Answer" : "Reply") : weekly ? "Answers" : "Replies"}`}
        </h2>
        <ol className="divide-y divide-[var(--line)]">
          {replies.map((r) => (
            <li key={r.id} id={`r${r.id}`} className="py-6">
              {r.status !== "live" && <Waiting reason={r.hold_reason} mod={mod} />}
              <Byline author={r.author} at={r.created_at} />
              <div className="mt-3 md:pl-[52px]">
                <Body text={r.body} />
                <Photos photos={r.photos} />
                <PostActions kind="reply" id={r.id} mine={me?.id === r.member_id} signedIn={!!me} mod={mod} status={r.status} />
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 p-5 md:p-6 bg-white/55 border border-[var(--line)]">
          {t.locked && !mod ? (
            <p className="text-[15px] text-[var(--espresso-2)]">This topic is closed to new replies.</p>
          ) : me && profileDone(me) && me.status !== "banned" ? (
            <Composer topicId={t.id} trusted={mod || me.status === "trusted"} />
          ) : me && me.status === "banned" ? (
            <p className="text-[15px] text-[var(--espresso-2)]">Your account can&apos;t post right now.</p>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-[16px] text-[var(--espresso)] flex-1 min-w-[200px]">
                {weekly ? "Got an answer? Join the Dispatch to add it." : "Join the Dispatch to reply."} It takes a minute.
              </p>
              <Link href={me ? `/bluegrass-dispatch/me?welcome=1&next=/bluegrass-dispatch/t/${t.id}` : `/bluegrass-dispatch/join?next=/bluegrass-dispatch/t/${t.id}`} className="btn">
                {me ? "Finish Your Profile" : "Join the Dispatch"}
              </Link>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}

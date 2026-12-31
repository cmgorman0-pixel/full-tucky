/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";
import { formatPostDate, sortedPosts } from "@/lib/dispatch";
import { currentMember, isMod } from "@/lib/porch-forum/auth";
import { CATEGORIES, ago, categoryName, isCategory } from "@/lib/porch-forum/rules";
import { ensureWeeklyTopic, listTopics, waitingCount } from "@/lib/porch-forum/store";
import Shell from "./Shell";
import Avatar from "./Avatar";

/** Everything the forum's front page needs. Throws if the database can't be reached. */
export async function loadForum(c?: string) {
  const me = await currentMember();
  await ensureWeeklyTopic();
  const category = c && isCategory(c) ? c : undefined;
  const [topics, waiting] = await Promise.all([listTopics({ category, viewer: me }), isMod(me) ? waitingCount() : 0]);
  return { me, category, topics, waiting };
}

export default function Forum({ me, category, topics, waiting }: Awaited<ReturnType<typeof loadForum>>) {
  const [lead, ...others] = sortedPosts();
  const chip = (active: boolean) =>
    `shrink-0 px-4 py-2 text-[13px] font-bold uppercase tracking-[0.08em] border transition-colors ${
      active ? "bg-[var(--espresso)] text-[var(--cream)] border-[var(--espresso)]" : "border-[var(--line)] text-[var(--espresso)] hover:border-[var(--espresso)]"
    }`;

  return (
    <Shell me={me} hero waiting={waiting}>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-x-12 gap-y-14">
      <div className="min-w-0">
      <nav aria-label="Topics" className="flex md:flex-wrap gap-2 overflow-x-auto pb-2 -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none]">
        <Link href="/bluegrass-dispatch" className={chip(!category)}>All</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/bluegrass-dispatch?c=${c.slug}`} className={chip(category === c.slug)}>
            {c.name}
          </Link>
        ))}
      </nav>
      {category && <p className="accent text-[17px] text-[var(--espresso-2)] mt-4">{CATEGORIES.find((c) => c.slug === category)?.blurb}</p>}

      <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {topics.map((t) =>
          t.week !== null && t.pinned ? (
            <li key={t.id} id="front-porch" className="scroll-mt-24">
              <Link href={`/bluegrass-dispatch/t/${t.id}`} className="block my-4 p-5 md:p-7 bg-[var(--espresso)] text-[var(--cream)] hover:bg-[#2a1d14] transition-colors">
                <div className="accent text-[var(--amber)] text-[17px]">This week on the Front Porch</div>
                <div className="font-display text-[30px] md:text-[40px] leading-[1.02] mt-2">{t.title}</div>
                <div className="mt-4 text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--cream-2)]">
                  {t.reply_count ? `${t.reply_count} ${t.reply_count === 1 ? "answer" : "answers"} · ` : ""}Add yours →
                </div>
              </Link>
            </li>
          ) : (
            <li key={t.id}>
              <Link href={`/bluegrass-dispatch/t/${t.id}`} className="flex gap-4 py-4 md:py-5 group">
                <Avatar member={t.author} size={44} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--amber-dark)]">
                    {t.pinned && "Pinned · "}
                    {categoryName(t.category)}
                    {t.status === "pending" && <span className="ml-2 text-[var(--barnred)]">Waiting for a look</span>}
                  </div>
                  <div className="font-bold text-[17px] md:text-[18px] leading-snug text-[var(--espresso)] group-hover:underline mt-0.5">{t.title}</div>
                  {t.body && <p className="text-[14px] text-[var(--espresso-2)] leading-snug mt-1 line-clamp-2">{t.body}</p>}
                  <div className="text-[13px] text-[var(--espresso-2)] mt-1.5">
                    {t.author.name}
                    {t.author.town && `, ${t.author.town}`} · {ago(t.last_at)}
                    {t.reply_count > 0 && ` · ${t.reply_count} ${t.reply_count === 1 ? "reply" : "replies"}`}
                  </div>
                </div>
                {t.photos[0] && <img src={t.photos[0]} alt="" loading="lazy" className="w-20 h-20 md:w-24 md:h-24 object-cover shrink-0 bg-[var(--cream-2)]" />}
              </Link>
            </li>
          ),
        )}
      </ul>
      {topics.filter((t) => t.week === null).length === 0 && (
        <div className="text-center py-14">
          <p className="accent text-[20px] text-[var(--espresso-2)]">Nobody&apos;s sat down here yet.</p>
          <Link href={me ? `/bluegrass-dispatch/new${category ? `?c=${category}` : ""}` : "/bluegrass-dispatch/join"} className="btn mt-5">
            {me ? "Start the First Topic" : "Join the Dispatch"}
          </Link>
        </div>
      )}
      <p className="text-[13px] text-[var(--espresso-2)] mt-8">
        <Link href="/bluegrass-dispatch/rules" className="underline">House rules</Link>: keep it friendly, keep it true, and share only spots you don&apos;t mind the rest of us finding.
      </p>
      </div>

      {/* OUR OWN STORIES */}
      <aside aria-labelledby="our-stories">
        <h2 id="our-stories" className="text-[26px] leading-none pb-3 border-b-2 border-[var(--espresso)]">Stories From Full ’Tucky</h2>
        <Link href={`/bluegrass-dispatch/${lead.slug}`} className="group block mt-5">
          {lead.image && (
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--cream-2)]">
              <Image src={lead.image} alt="" fill sizes="(max-width: 1024px) 100vw, 300px" className="object-cover" />
            </div>
          )}
          <div className="eyebrow mt-4">{lead.category}</div>
          <h3 className="text-[24px] leading-tight mt-1.5 group-hover:underline">{lead.title}</h3>
          <p className="text-[14.5px] leading-relaxed text-[var(--espresso-2)] mt-2">{lead.excerpt}</p>
          <div className="text-[13px] text-[var(--espresso-2)] mt-2">{formatPostDate(lead.date)}</div>
        </Link>
        <ul className="mt-5 border-t border-[var(--line)] divide-y divide-[var(--line)]">
          {others.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link href={`/bluegrass-dispatch/${p.slug}`} className="block py-3.5 font-bold text-[15.5px] leading-snug text-[var(--espresso)] hover:underline">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/bluegrass-dispatch?stories=all" className="inline-block mt-4 py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]">
          All Stories
        </Link>
      </aside>
      </div>
    </Shell>
  );
}

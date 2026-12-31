import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DispatchInvite from "@/components/DispatchInvite";
import FrontPorch from "@/components/FrontPorch";
import { answers, questionOfTheWeek } from "@/lib/porch";
import { sortedPosts, formatPostDate, toCategory, DISPATCH_CATEGORIES, CATEGORY_BLURBS } from "@/lib/dispatch";

/**
 * Our own stories. With the forum closed this is the whole Dispatch; with it
 * open (`forum`), it's the "all stories" page behind the forum.
 */
export default function Stories({ category, forum }: { category?: string; forum: boolean }) {
  const all = sortedPosts();
  const active = toCategory(category);
  const posts = active ? all.filter((p) => p.category === active) : all;
  // Only offer a category once it has a story in it: an empty tab is a dead end.
  const categories = DISPATCH_CATEGORIES.filter((c) => all.some((p) => p.category === c));
  const [lead, ...rest] = posts;

  return (
    <div className="bg-[var(--cream)]">
      <Header active="/bluegrass-dispatch" />

      {/* MASTHEAD */}
      <section className="px-8 md:px-14 pt-16 pb-12 text-center flex flex-col items-center border-b border-[var(--line)]">
        <h1>
          <Image
            src="/images/bluegrass-dispatch-logo.png"
            alt="The Bluegrass Dispatch"
            width={140}
            height={147}
            priority
          />
        </h1>
        <p className="text-[var(--espresso)] italic mt-6 text-[18px]">
          Places worth visiting. People worth knowing. Stories worth telling.
        </p>
        <div className="text-[var(--espresso-2)] mt-5 max-w-xl leading-relaxed text-[15.5px] space-y-3">
          <p>There&rsquo;s a lot more to Kentucky than most people ever get around to seeing.</p>
          <p>
            Good fishing holes, small towns, hunting traditions, good food, interesting people, back
            roads, and stories that deserve to be told.
          </p>
          <p>The Bluegrass Dispatch is where we get into all of it.</p>
          <p>
            Some of it&rsquo;s familiar. Some of it might surprise you. That&rsquo;s what makes it
            worth exploring.
          </p>
        </div>
      </section>

      {!active && !forum && <FrontPorch question={questionOfTheWeek()} answers={answers} />}

      {/* CATEGORY FILTER */}
      <div className="px-8 md:px-14 pt-8">
        {forum && (
          <Link href="/bluegrass-dispatch" className="block w-fit mb-6 text-[12px] font-semibold uppercase tracking-[0.12em]">
            &larr; Back to the Conversation
          </Link>
        )}
        <div className="flex flex-wrap items-center gap-2.5">
          <Chip href={forum ? "/bluegrass-dispatch?stories=all" : "/bluegrass-dispatch"} label="All" active={!active} />
          {categories.map((c) => (
            <Chip
              key={c}
              href={`/bluegrass-dispatch?category=${encodeURIComponent(c)}`}
              label={c}
              active={active === c}
            />
          ))}
        </div>
        {active && (
          <p className="text-[15px] text-[var(--espresso-2)] mt-5">{CATEGORY_BLURBS[active]}</p>
        )}
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-[var(--espresso-2)] py-24 px-8">
          No dispatches in this category yet.
        </p>
      ) : (
        <section className="px-8 md:px-14 pt-12 pb-24">
          {/* LEAD STORY */}
          <Link href={`/bluegrass-dispatch/${lead.slug}`} className="group block mb-20">
            <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 md:gap-12 items-center">
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--cream-2)]">
                {lead.image && (
                  <Image
                    src={lead.image}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div>
                <div className="eyebrow">{lead.category}</div>
                <h2 className="text-[38px] leading-[1.05] mt-3 text-[var(--espresso)]">
                  {lead.title}
                </h2>
                <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4">
                  {lead.excerpt}
                </p>
                <div className="mt-5 text-[12px] uppercase tracking-[0.14em] text-[var(--espresso-2)] opacity-70">
                  {formatPostDate(lead.date)}
                </div>
              </div>
            </div>
          </Link>

          {/* REST */}
          {rest.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 border-t border-[var(--line)] pt-16">
              {rest.map((p) => (
                <Link key={p.slug} href={`/bluegrass-dispatch/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--cream-2)]">
                    {p.image && (
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="eyebrow mt-5">{p.category}</div>
                  <h3 className="text-[22px] leading-tight mt-2 text-[var(--espresso)]">
                    {p.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[var(--espresso-2)] mt-2.5">
                    {p.excerpt}
                  </p>
                  <div className="mt-4 text-[12px] uppercase tracking-[0.14em] text-[var(--espresso-2)] opacity-70">
                    {formatPostDate(p.date)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      <DispatchInvite />

      <Footer />
    </div>
  );
}

function Chip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] border transition-colors"
      style={{
        borderColor: active ? "var(--espresso)" : "var(--line)",
        background: active ? "var(--espresso)" : "transparent",
        color: active ? "var(--cream)" : "var(--espresso)",
      }}
    >
      {label}
    </Link>
  );
}

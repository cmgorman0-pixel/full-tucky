import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/share";
import { STORE_ITEMS, STORE_LINKS } from "@/lib/store";
import { formatPrice } from "@/lib/products";
import { questionOfTheWeek } from "@/lib/porch";
import { sortedPosts } from "@/lib/dispatch";
import { SITE_TAGLINE } from "@/lib/site";

/**
 * The link in the Instagram bio. One screen on a phone: the store, each item,
 * this week's Front Porch question and the newest story. Visitors pass through
 * this site on the way, so Instagram shows up in the visitor counts. Not for
 * search: it only repeats links found elsewhere.
 */
export const metadata = {
  ...pageMeta({
    title: "Links",
    description: "Shop the gear, answer this week's Front Porch question, and read the Bluegrass Dispatch.",
    path: "/links",
  }),
  robots: { index: false, follow: true },
};

// The Front Porch question changes every Monday.
export const revalidate = 3600;

const row =
  "flex items-center justify-between gap-4 w-full min-h-[58px] px-5 py-3 border border-[oklch(97%_.015_85_/_.35)] text-[var(--cream)] hover:border-[var(--amber)] hover:bg-[oklch(97%_.015_85_/_.06)] transition-colors";
// A card with a small label over a title, left-aligned.
const card =
  "flex flex-col items-start gap-1 w-full px-5 py-4 border border-[oklch(97%_.015_85_/_.35)] text-[var(--cream)] hover:border-[var(--amber)] hover:bg-[oklch(97%_.015_85_/_.06)] transition-colors";
const rowLabel = "text-[13px] font-semibold uppercase tracking-[0.14em]";

export default function LinksPage() {
  const latest = sortedPosts()[0];

  return (
    <div className="min-h-screen bg-[var(--espresso)] px-5 pt-10 pb-16">
      <div className="max-w-[440px] mx-auto flex flex-col items-center">
        <Link href="/" aria-label="Full'Tucky home">
          <span className="relative block overflow-hidden w-[104px] h-[104px]">
            <Image
              src="/images/fulltucky-logo-light.png"
              alt=""
              fill
              sizes="104px"
              priority
              className="object-contain scale-[1.3]"
            />
          </span>
        </Link>
        <h1 className="sr-only">Full&apos;Tucky links</h1>
        <p className="accent text-[18px] text-[var(--cream-2)] mt-3">Kentucky &mdash; {SITE_TAGLINE}</p>

        <a href={STORE_LINKS.all} className="btn btn-cream w-full justify-center mt-8 h-[58px]">
          Shop the Collection
        </a>

        <ul className="w-full mt-3 flex flex-col gap-3">
          {STORE_ITEMS.map((item) => (
            <li key={item.slug}>
              <a href={item.storeUrl} className={`${row} pl-2`}>
                <span className="flex items-center gap-4">
                  <span className="relative block w-[46px] h-[46px] shrink-0 overflow-hidden bg-[var(--cream)]">
                    <Image src={item.image} alt="" fill sizes="46px" className="object-cover" />
                  </span>
                  <span className="text-[15px] leading-tight">{item.name}</span>
                </span>
                <span className="text-[14px] text-[var(--cream-2)]">{formatPrice(item.priceCents)}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-[var(--cream-2)] mt-3 self-start">
          Any two hats, $50. The cart takes care of it.
        </p>

        <div className="w-full mt-10 flex flex-col gap-3">
          <Link href="/bluegrass-dispatch#front-porch" className={card}>
            <span className="eyebrow !text-[var(--amber)]">This week on the Front Porch</span>
            <span className="font-display text-[22px] leading-tight">{questionOfTheWeek()}</span>
          </Link>
          {latest && (
            <Link href={`/bluegrass-dispatch/${latest.slug}`} className={card}>
              <span className="eyebrow !text-[var(--amber)]">Newest in the Dispatch</span>
              <span className="font-display text-[22px] leading-tight">{latest.title}</span>
            </Link>
          )}
          <Link href="/your-tucky" className={row}>
            <span className={rowLabel}>Tell us your Tucky</span>
            <span aria-hidden>&rarr;</span>
          </Link>
          <Link href="/lookbook" className={row}>
            <span className={rowLabel}>Lookbook</span>
            <span aria-hidden>&rarr;</span>
          </Link>
          <Link href="/" className={row}>
            <span className={rowLabel}>fulltucky.com</span>
            <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

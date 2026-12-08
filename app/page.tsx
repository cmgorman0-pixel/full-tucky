import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import HeroVideo from "@/components/HeroVideo";
import ProductCard from "@/components/ProductCard";
import Hills from "@/components/Hills";
import Seal from "@/components/Seal";
import EmailSignup from "@/components/EmailSignup";
import { getCatalog, categoriesFrom } from "@/lib/catalog";
import { productGridClass } from "@/lib/products";
import { RETURN_WINDOW_DAYS } from "@/lib/commerce";
import { INSTAGRAM_URL, SITE_LOCATION } from "@/lib/site";
import { sortedPosts } from "@/lib/dispatch";
import { Truck, RefreshCw, MapPin, Lock } from "lucide-react";

// Pick up new products added in Stripe without a redeploy.
export const revalidate = 60;

// Every claim here mirrors a setting in lib/commerce.ts — keep them in step.
const VALUES = [
  { Icon: Truck, title: "Free Shipping", body: "On every order, no minimum." },
  { Icon: RefreshCw, title: "Free Exchanges", body: `Wrong size? Swap it within ${RETURN_WINDOW_DAYS} days.` },
  { Icon: MapPin, title: "Kentucky Born", body: `Designed in ${SITE_LOCATION}.` },
  { Icon: Lock, title: "Secure Checkout", body: "Payments handled by Stripe." },
];

// Real shoot photography only — never stock images of people in the product.
const COMMUNITY = [
  { src: "/images/lifestyle/hat-back.jpg", alt: "Full'Tucky trucker hat, seen from behind" },
  { src: "/images/dispatch/campfire.jpg", alt: "Backyard fire on a Kentucky evening" },
  { src: "/images/lifestyle/street-band.jpg", alt: "Full'Tucky crew on a Louisville street" },
  { src: "/images/dispatch/backroad.jpg", alt: "A Kentucky back road" },
  { src: "/images/dispatch/rickhouse.jpg", alt: "A bourbon rickhouse" },
  { src: "/images/dispatch/grass.jpg", alt: "Kentucky bluegrass" },
];

export default async function Home() {
  const { items } = await getCatalog();
  const featured = items.slice(0, 4);
  const stories = sortedPosts().slice(0, 3);

  // One tile per category (photo from its first item), plus a "shop all" tile.
  const tiles = [
    ...categoriesFrom(items)
      .map((c) => ({
        label: c,
        href: `/shop?category=${encodeURIComponent(c)}`,
        image: items.find((i) => i.category === c && i.image)?.image,
      }))
      .filter((t): t is { label: string; href: string; image: string } => !!t.image)
      .slice(0, 2),
    { label: "Shop All", href: "/shop", image: "/images/lifestyle/downtown-group.jpg" },
  ];

  return (
    <div className="max-w-[1440px] mx-auto bg-[var(--cream)]">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex flex-col overflow-hidden bg-gradient-to-br from-[oklch(62%_.14_60)] to-[oklch(28%_.05_40)]">
        <HeroVideo />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(20,14,10,.72), rgba(20,14,10,.08) 55%, rgba(20,14,10,.5))",
          }}
        />

        <Header active="/" overlay />

        {/* Short on purpose: the film does the talking. */}
        <div className="relative z-10 mt-auto px-8 md:px-14 pb-14 md:pb-16 flex items-end justify-between gap-8">
          <div>
            <div className="accent text-[19px] text-[var(--cream)]">
              Louisville, Kentucky &mdash; Beyond Southern
            </div>
            <h1 className="text-[58px] sm:text-[76px] md:text-[104px] leading-[0.9] text-[var(--cream)] mt-3">
              IT&apos;S NOT JUST
              <br />
              SOUTHERN.
              <br />
              IT&apos;S FULL&apos;TUCKY.
            </h1>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[var(--cream-2)] mt-5 max-w-md">
              Hats and hoodies built for the tailgate, the backyard fire, and the back road home.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-cream">
                Shop the Collection
              </Link>
              <Link
                href="/lookbook"
                className="btn btn-ghost"
              >
                See the Lookbook
              </Link>
            </div>
          </div>
          <Seal size={148} spin className="hidden lg:block shrink-0 opacity-90" />
        </div>
      </section>

      {/* VALUES STRIP */}
      <section className="border-b border-[var(--line)]">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)]">
          {VALUES.map(({ Icon, title, body }) => (
            <li key={title} className="flex items-start gap-4 px-6 md:px-10 py-8 bg-[var(--cream-2)]">
              <Icon className="shrink-0 mt-0.5 text-[var(--amber-dark)]" size={22} strokeWidth={1.6} />
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--espresso)]">
                  {title}
                </div>
                <div className="text-[13.5px] text-[var(--espresso-2)] mt-1 leading-snug">{body}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* SHOP BY CATEGORY */}
      {tiles.length > 1 && (
        <section className="px-8 md:px-14 pt-24">
          <div className="eyebrow">Shop By Category</div>
          <h2 className="text-[42px] mt-2 leading-none mb-12">Find Your Fit</h2>
          <div className={`grid ${tiles.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"} gap-4 md:gap-6`}>
            {tiles.map((t) => (
              <Link
                key={t.label}
                href={t.href}
                className={`group relative block aspect-[16/10] ${tiles.length === 2 ? "" : "sm:aspect-[4/5]"} overflow-hidden bg-[var(--espresso)]`}
              >
                <Image
                  src={t.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,14,10,.75)] via-[rgba(20,14,10,.1)] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between">
                  <span className="font-display text-[34px] leading-none text-[var(--cream)]">{t.label}</span>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[var(--cream)] border-b border-[var(--amber)] pb-1 group-hover:text-[var(--amber)]">
                    Shop
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FEATURED */}
      <section className="px-8 md:px-14 pt-24 pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <div className="eyebrow">New Arrivals</div>
            <h2 className="text-[42px] mt-2 leading-none">The Latest</h2>
          </div>
          <Link
            href="/shop"
            className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
          >
            See the full collection
          </Link>
        </div>
        <div className={`grid ${productGridClass(featured.length)} gap-x-6 gap-y-14 md:gap-x-10`}>
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 3} />
          ))}
        </div>
      </section>

      {/* THE OLD FASHIONED — the brand in one label */}
      <section className="px-8 md:px-14 pb-28">
        <div className="label-frame max-w-3xl mx-auto text-center px-7 py-14 md:px-16 md:py-16">
          <Seal size={84} color="var(--espresso)" className="mx-auto mb-6" />
          <div className="accent text-[19px] text-[var(--amber-dark)]">Like a good old fashioned</div>
          <h2 className="text-[44px] md:text-[58px] leading-[0.95] mt-3">
            Blue Collar.
            <br />
            Cleans Up Nicely.
          </h2>
          <div className="label-rule w-40 mx-auto my-8" />
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] max-w-lg mx-auto">
            Built for the work week and the weekend after it. Wear it to the tailgate, the back
            porch, or a decent dinner downtown &mdash; nothing fussy, nothing watered down.
          </p>
          <ul className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--espresso)]">
            <li>Honest Work</li>
            <li className="diamond !hidden sm:!inline-block" aria-hidden="true" />
            <li>Good Company</li>
            <li className="diamond !hidden sm:!inline-block" aria-hidden="true" />
            <li>A Little Smoke</li>
          </ul>
        </div>
      </section>

      {/* ROOTED WHERE IT MATTERS */}
      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[340px] md:min-h-[520px]">
          <Image
            src="/images/lifestyle/downtown-walk.jpg"
            alt="Three friends in Full'Tucky gear crossing a downtown Kentucky street"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 bg-[var(--cream-2)]">
          <div className="eyebrow">Our Roots</div>
          <h2 className="text-[40px] mt-2.5">Rooted Where It Matters</h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4.5 max-w-md">
            We didn&apos;t make this to fit in &mdash; we made it to stand out. Kentucky has a
            culture all its own, and we&apos;re not watering it down. Our designs pull from
            what&apos;s real: the rolling hills, the horse barns, the Friday night lights, the
            sound of gravel under your boots.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-3.5 max-w-md">
            We keep things simple &mdash; premium fabrics, clean fits, bold detail. Because when
            you live Full&apos;Tucky, you don&apos;t have to shout to be heard. You just have to
            wear it.
          </p>
        </div>
      </section>

      {/* LIVE FULL BE KENTUCKY — full-bleed landscape band.
          Swap this image for a licensed Kentucky landscape (rolling hills, horse
          fence line, bourbon barrel run) when one is available; the layout and
          scrim are already sized for a wide horizon shot. */}
      <section className="relative min-h-[520px] md:min-h-[620px] flex items-center overflow-hidden">
        <Image
          src="/images/lifestyle/statement-band.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(20,14,10,.86), rgba(20,14,10,.55) 55%, rgba(20,14,10,.35))",
          }}
        />
        <div className="relative z-10 px-8 md:px-14 py-24 max-w-2xl">
          <h2 className="text-[46px] md:text-[58px] leading-[0.95] text-[var(--cream)]">
            LIVE FULL.
            <br />
            BE KENTUCKY.
          </h2>
          <p className="text-base leading-relaxed text-[var(--cream-2)] mt-6 max-w-lg">
            This isn&apos;t for everyone &mdash; and that&apos;s the point. It&apos;s for the ones
            who take pride in where they&apos;re from, who live full and stand a little taller
            because of it. Full&apos;Tucky is more than apparel. It&apos;s a mindset.
          </p>
          <Link href="/about" className="btn btn-cream mt-8 inline-flex">
            Read Our Story
          </Link>
        </div>
      </section>

      {/* COMMUNITY GRID */}
      <section className="px-8 md:px-14 pt-24 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="eyebrow">Out In The Wild</div>
            <h2 className="text-[42px] mt-2 leading-none">Live Full. Wear It Proud.</h2>
          </div>
          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
            >
              Follow along on Instagram
            </a>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {COMMUNITY.map((c) => (
            <div key={c.src} className="group relative aspect-square overflow-hidden bg-[var(--cream-2)]">
              <Image
                src={c.src}
                alt={c.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* DISPATCH — photo-led story tiles */}
      <section className="px-8 md:px-14 pt-8 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="eyebrow">The Bluegrass Dispatch</div>
            <h2 className="text-[36px] md:text-[42px] mt-2 leading-none">
              Stories Worth Telling.
            </h2>
          </div>
          <Link
            href="/bluegrass-dispatch"
            className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
          >
            Read the Dispatch
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {stories.map((s) => (
            <Link
              key={s.slug}
              href={`/bluegrass-dispatch/${s.slug}`}
              className="group relative block aspect-[4/3] md:aspect-[4/5] overflow-hidden bg-[var(--espresso)]"
            >
              {s.image && (
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,14,10,.88)] via-[rgba(20,14,10,.25)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <div className="accent text-[15px] text-[var(--cream-2)]">{s.category}</div>
                <h3 className="text-[26px] md:text-[28px] leading-[1.05] mt-1.5 text-[var(--cream)]">
                  {s.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Hills />

      {/* EMAIL SIGNUP */}
      <section className="bg-[var(--espresso)] px-8 md:px-14 py-20 md:py-24 border-b border-[oklch(35%_.03_50)]">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="eyebrow text-[var(--amber)]">Join The Family</div>
            <h2 className="text-[40px] md:text-[48px] mt-2.5 leading-[0.95] text-[var(--cream)]">
              First Look At Every Drop.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[var(--cream-2)] mt-4 max-w-md">
              New releases, restocks, and stories from the Bluegrass Dispatch &mdash; straight to
              your inbox. No spam, just Kentucky.
            </p>
          </div>
          <div className="md:justify-self-end w-full md:max-w-md">
            <EmailSignup />
            <p className="mt-5 text-[13px] text-[oklch(93%_.02_80_/_.7)]">
              Questions or wholesale?{" "}
              <Link href="/contact" className="underline text-[var(--cream)] hover:text-[var(--amber)]">
                Get in touch
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer hills={false} />
    </div>
  );
}

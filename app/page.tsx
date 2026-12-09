import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { FogHills } from "@/components/FenceHills";
import HeroVideo from "@/components/HeroVideo";
import ProductCard from "@/components/ProductCard";
import Hills from "@/components/Hills";
import Seal from "@/components/Seal";
import EmailSignup from "@/components/EmailSignup";
import { getCatalog } from "@/lib/catalog";
import { productGridClass } from "@/lib/products";
import { RETURN_WINDOW_DAYS, SHIPPING_FLAT_LABEL, FREE_SHIPPING_MIN_LABEL } from "@/lib/commerce";
import { INSTAGRAM_URL, SITE_LOCATION } from "@/lib/site";
import { sortedPosts } from "@/lib/dispatch";
import { Truck, RefreshCw, MapPin, Lock } from "lucide-react";

// Pick up new products added in Stripe without a redeploy.
export const revalidate = 60;

// Every claim here mirrors a setting in lib/commerce.ts — keep them in step.
const VALUES = [
  {
    Icon: Truck,
    title: FREE_SHIPPING_MIN_LABEL ? `Free Shipping At ${FREE_SHIPPING_MIN_LABEL}` : "Free Shipping",
    body: FREE_SHIPPING_MIN_LABEL
      ? `${SHIPPING_FLAT_LABEL} flat on smaller orders.`
      : "On every order, no minimum.",
  },
  { Icon: RefreshCw, title: "Free Exchanges", body: `Wrong size? Swap it within ${RETURN_WINDOW_DAYS} days.` },
  { Icon: MapPin, title: "Kentucky Born", body: `Designed in ${SITE_LOCATION}.` },
  { Icon: Lock, title: "Secure Checkout", body: "Payments handled by Stripe." },
];

// Lines from the Full'Tucky Brand Bible, word for word. Phones show six: the
// ones in WIDE_ONLY appear from the two-column layout up.
const IS_LINES = [
  "Steel-toed boots on concrete at 6 AM.",
  "A truck bed full of tools on Friday, and coolers on Saturday.",
  "Arguing Cats vs. Cards, but shaking hands after.",
  "Calling in “sick” for Derby Friday.",
  "Bonfires that burn till the guitars come out.",
  "Passing down the old rod and reel from your granddad.",
  "Neighbors who show up when your truck won’t start.",
  "“Where you from?” answered with pride, not a map.",
  "Kentucky roots, worn like your favorite hat.",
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

const WIDE_ONLY = new Set([
  "A truck bed full of tools on Friday, and coolers on Saturday.",
  "Bonfires that burn till the guitars come out.",
  "Passing down the old rod and reel from your granddad.",
]);

export default async function Home() {
  const { items } = await getCatalog();
  const featured = items.slice(0, 4);

  // Lead with the community post; the brand's own posts follow.
  const all = sortedPosts();
  const stories = [
    ...all.filter((p) => p.slug === "whats-your-tucky"),
    ...all.filter((p) => p.slug !== "whats-your-tucky"),
  ].slice(0, 3);

  return (
    <div className="bg-[var(--cream)]">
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
              Kentucky &mdash; Beyond Southern
            </div>
            <h1 className="text-[58px] sm:text-[76px] md:text-[104px] leading-[0.9] text-[var(--cream)] mt-3">
              IT&apos;S NOT JUST
              <br />
              SOUTHERN.
              <br />
              IT&apos;S FULL&apos;TUCKY.
            </h1>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[var(--cream-2)] mt-5 max-w-md">
              Not just a brand &mdash; a way of life. For every Kentuckian: east to west, city to
              country, Cards and Cats.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#whats-your-tucky" className="btn btn-cream">
                What&apos;s Your Tucky?
              </Link>
              <Link href="/shop" className="btn btn-ghost">
                Shop the Collection
              </Link>
            </div>
          </div>
          <Seal size={148} spin className="hidden lg:block shrink-0 opacity-90" />
        </div>
      </section>

      {/* FULL'TUCKY IS… — the way of life, in the brand's own lines, set on a
          foggy Kentucky morning: mist behind the words, hills and fences
          coming up out of it underneath. */}
      <section className="relative overflow-hidden bg-[oklch(94%_0.012_90)]">
        <FogHills className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[max(100%,900px)] max-w-none h-auto" />
        <div className="relative z-10 px-8 md:px-14 pt-20 md:pt-24 pb-[290px] lg:pb-[calc(29vw+40px)]">
          <div className="max-w-[1240px] mx-auto">
            <div className="accent text-[19px] text-[var(--bluegrass)]">A way of life</div>
            <h2 className="text-[52px] md:text-[76px] leading-[0.92] text-[var(--espresso)] mt-2">
              FULL&apos;TUCKY IS&hellip;
            </h2>
            <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 border-t border-[oklch(20%_0.03_48_/_0.22)]">
              {IS_LINES.map((line) => (
                <li
                  key={line}
                  className={`${WIDE_ONLY.has(line) ? "hidden sm:block " : ""}border-b border-[oklch(20%_0.03_48_/_0.22)] py-6 font-display text-[22px] md:text-[25px] leading-[1.18] text-[var(--espresso)]`}
                >
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[15.5px] leading-relaxed text-[var(--espresso)] max-w-xl">
              From farm fences and bonfires to bourbon pours, ball games, and city streets. It&apos;s
              about more than where you&apos;re from &mdash; it&apos;s the pride, the community, and
              the everyday moments that make Kentucky home.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT'S YOUR TUCKY — the invitation, with the shoot photos */}
      <section id="whats-your-tucky" className="px-8 md:px-14 pt-24 pb-20 scroll-mt-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-end mb-12">
          <div>
            <div className="eyebrow">Everybody&apos;s got one</div>
            <h2 className="text-[52px] md:text-[72px] mt-2 leading-[0.92]">
              WHAT&apos;S YOUR
              <br />
              TUCKY?
            </h2>
          </div>
          <div>
            <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] max-w-md">
              A bend in the creek. A tailgate lot. Your grandmother&apos;s porch. Kentucky looks
              different to everybody &mdash; that&apos;s the point. Tell us yours and send a photo.
              We run the good ones in the Bluegrass Dispatch.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/your-tucky" className="btn btn-outline">
                Tell Us Yours
              </Link>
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
          </div>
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
      <section className="px-8 md:px-14 pt-4 pb-28">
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
            Built for the work week and the weekend after it. The tailgate, the back porch, or a
            decent dinner downtown &mdash; nothing fussy, nothing watered down.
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
            We keep things simple &mdash; clean fits, bold detail. Because when you live
            Full&apos;Tucky, you don&apos;t have to shout to be heard. You just have to wear it.
          </p>
        </div>
      </section>

      {/* WEAR IT PROUD — the gear, after the way of life */}
      <section className="px-8 md:px-14 pt-24 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <div className="eyebrow">The Gear</div>
            <h2 className="text-[42px] mt-2 leading-none">Wear It Proud.</h2>
            <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
              The clothing is how we show it. Hats and hoodies for the tailgate, the backyard fire,
              and the back road home.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
          >
            See the full collection
          </Link>
        </div>
        <div className={`grid ${productGridClass(featured.length)} gap-x-6 gap-y-14 md:gap-x-10`}>
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* VALUES STRIP — store promises sit with the gear, not at the top */}
      <section className="border-y border-[var(--line)]">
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
          <div className="accent text-[19px] text-[var(--amber)]">Our promise</div>
          <h2 className="text-[46px] md:text-[58px] leading-[0.95] text-[var(--cream)] mt-2">
            LIVE FULL.
            <br />
            BE KENTUCKY.
          </h2>
          <p className="text-base leading-relaxed text-[var(--cream-2)] mt-6 max-w-lg">
            A brand every Kentuckian can see themselves in &mdash; east to west, city to country,
            Cards and Cats, young and old. Told straight, worn with pride, and built into a
            community that feels like family.
          </p>
          <Link href="/about" className="btn btn-cream mt-8 inline-flex">
            Read Our Story
          </Link>
        </div>
      </section>

      <Hills />

      {/* EMAIL SIGNUP */}
      <section className="bg-[var(--espresso)] px-8 md:px-14 py-20 md:py-24 border-b border-[oklch(35%_.03_50)]">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="eyebrow text-[var(--amber)]">Join The Family</div>
            <h2 className="text-[40px] md:text-[48px] mt-2.5 leading-[0.95] text-[var(--cream)]">
              Get The Dispatch.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[var(--cream-2)] mt-4 max-w-md">
              Kentucky stories first, new gear second &mdash; straight to your inbox. No spam, just
              Kentucky.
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

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { FogHills } from "@/components/FenceHills";
import HeroVideo from "@/components/HeroVideo";
import BrandFilm from "@/components/BrandFilm";
import ProductCard from "@/components/ProductCard";
import Hills from "@/components/Hills";
import Seal from "@/components/Seal";
import EmailSignup from "@/components/EmailSignup";
import { STORE_ITEMS, STORE_LINKS, STORE_URL } from "@/lib/store";
import { questionOfTheWeek } from "@/lib/porch";
import { productGridClass } from "@/lib/products";
import { RETURN_WINDOW_DAYS, SHIPPING_FLAT_LABEL, FREE_SHIPPING_MIN_LABEL } from "@/lib/commerce";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  LEGAL_ENTITY,
  SITE_LOCATION,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import { sortedPosts } from "@/lib/dispatch";
import { Truck, RefreshCw, MapPin, Lock } from "lucide-react";

// Rebuilt hourly, so the porch question changes on its own each week.
export const revalidate = 3600;

// Every claim here mirrors a setting in lib/commerce.ts — keep them in step.
const VALUES = [
  {
    Icon: Truck,
    title: `Free Shipping At ${FREE_SHIPPING_MIN_LABEL}`,
    body: `${SHIPPING_FLAT_LABEL} flat on smaller orders.`,
  },
  { Icon: RefreshCw, title: "Free Exchanges", body: `Wrong size? Swap it within ${RETURN_WINDOW_DAYS} days.` },
  { Icon: MapPin, title: "Kentucky Born", body: `Designed in ${SITE_LOCATION}.` },
  { Icon: Lock, title: "Secure Checkout", body: "Payments handled by Square." },
];

// Lines from the Full 'Tucky Brand Bible, word for word. Phones show six: the
// ones in WIDE_ONLY appear from the two-column layout up.
const IS_LINES = [
  "Steel-toed boots on concrete at 6 AM.",
  "A truck bed full of tools on Friday, and coolers on Saturday.",
  "Arguing Cats vs. Cards, but shaking hands after.",
  "Calling in “sick” for Derby Friday.",
  "Bonfires that burn till the guitars come out.",
  "Leaning on a horse fence, talking about tomorrow.",
  "Neighbors who show up when your truck won’t start.",
  "“Where you from?” answered with pride, not a map.",
  "Kentucky roots, worn like your favorite hat.",
];

// Real shoot photography only — never stock images of people in the product.
const COMMUNITY: { src: string; alt: string; focus?: string }[] = [
  { src: "/images/lifestyle/hat-back.jpg", alt: "The Bourbon Hat, seen from behind" },
  { src: "/images/lifestyle/slate-walk.jpg", alt: "Full 'Tucky hoodie, walking downtown" },
  { src: "/images/lifestyle/street-band.jpg", alt: "Full 'Tucky crew on a Kentucky main street", focus: "64% 50%" },
  { src: "/images/dispatch/rickhouse.jpg", alt: "A bourbon rickhouse" },
  { src: "/images/lifestyle/cream-hat-front.jpg", alt: "Full 'Tucky hat on a Kentucky main street", focus: "88% 50%" },
  { src: "/images/dispatch/grass.jpg", alt: "Kentucky bluegrass" },
];

const WIDE_ONLY = new Set([
  "A truck bed full of tools on Friday, and coolers on Saturday.",
  "Bonfires that burn till the guitars come out.",
  "Leaning on a horse fence, talking about tomorrow.",
]);

// Tells search engines who this is and which store and Instagram are ours.
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Full 'Tucky",
      legalName: LEGAL_ENTITY,
      slogan: SITE_TAGLINE,
      url: SITE_URL,
      logo: `${SITE_URL}/images/fulltucky-logo-dark.png`,
      email: CONTACT_EMAIL,
      sameAs: [INSTAGRAM_URL, STORE_URL].filter(Boolean),
    },
    {
      "@type": "WebSite",
      name: "Full 'Tucky",
      alternateName: "Full Tucky",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function Home() {
  // Lead with the community post; the brand's own posts follow.
  const all = sortedPosts();
  const stories = [
    ...all.filter((p) => p.slug === "whats-your-tucky"),
    ...all.filter((p) => p.slug !== "whats-your-tucky"),
  ].slice(0, 3);

  return (
    <div className="bg-[var(--cream)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD).replace(/</g, "\\u003c") }}
      />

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
              Beyond Southern
            </div>
            <h1 className="text-[min(58px,14.8vw)] sm:text-[76px] md:text-[104px] leading-[0.9] text-[var(--cream)] mt-3">
              IT&apos;S NOT JUST{" "}
              <br />
              SOUTHERN.{" "}
              <br />
              IT&apos;S FULL&nbsp;&apos;TUCKY.
            </h1>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[var(--cream-2)] mt-5 max-w-md">
              Hats and sun hoodies from Kentucky, for every Kentuckian: east to west, city to
              country, Cards and Cats.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#whats-your-tucky" className="btn btn-cream">
                What&apos;s Your Tucky?
              </Link>
              <Link href={STORE_LINKS.all} className="btn btn-ghost">
                Shop the Gear
              </Link>
            </div>
          </div>
          <Seal size={148} spin className="hidden lg:block shrink-0 opacity-90" />
        </div>
      </section>

      {/* FULL 'TUCKY IS… — the way of life, in the brand's own lines, set on a
          foggy Kentucky morning: mist behind the words, hills and fences
          coming up out of it underneath. */}
      <section className="relative overflow-hidden bg-[oklch(94%_0.012_90)]">
        <FogHills className="absolute inset-0 w-full h-full" />
        {/* A wash of the mist colour over the drawing, heavier at the top, so
            the words read cleanly with the hills still showing behind them.
            Below desktop width the words run lower, so the wash does too. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 [--wash:.92] [--stop:86%] lg:[--wash:.82] lg:[--stop:55%]"
          style={{
            background:
              // First a patch of mist behind the closing lines, then the wash.
              "radial-gradient(ellipse 48% 22% at 24% 74%, oklch(94% 0.012 90 / .9) 55%, transparent), linear-gradient(to bottom, oklch(94% 0.012 90 / .92), oklch(94% 0.012 90 / var(--wash)) var(--stop), oklch(94% 0.012 90 / .62))",
          }}
        />
        <div className="relative z-10 px-8 md:px-14 pt-20 md:pt-24 pb-28 md:pb-40">
          <div className="max-w-[1240px] mx-auto">
            <div className="accent text-[19px] text-[var(--bluegrass)]">A way of life</div>
            <h2 className="text-[52px] md:text-[76px] leading-[0.92] text-[var(--espresso)] mt-2">
              FULL &apos;TUCKY IS&hellip;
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
            <p className="accent mt-10 text-[21px] md:text-[24px] leading-snug text-[var(--bluegrass)] max-w-2xl">
              Where hard work meets good bourbon, and the view always ends in rolling hills.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--espresso)] max-w-xl">
              Farm fences and bonfires, bourbon pours and ball games, back roads and city streets.
              The people and the everyday moments that make Kentucky home.
            </p>
          </div>
        </div>
      </section>

      {/* WEAR IT PROUD — the gear, after the way of life */}
      <section className="px-8 md:px-14 pt-20 md:pt-24 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <div className="eyebrow">The Gear</div>
            <h2 className="text-[42px] mt-2 leading-none">Wear It Proud.</h2>
            <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
              Hats and hoodies for the tailgate, the backyard fire,
              and the back road home.
            </p>
            <p className="text-[15.5px] font-semibold text-[var(--espresso)] mt-3">
              Any two hats, $50.
            </p>
          </div>
          <Link
            href={STORE_LINKS.all}
            className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
          >
            Shop all gear
          </Link>
        </div>
        <div className={`grid ${productGridClass(STORE_ITEMS.length)} gap-x-6 gap-y-14 md:gap-x-10`}>
          {STORE_ITEMS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* VALUES STRIP — store promises sit with the gear, not at the top */}
      <section className="border-y border-[var(--line)]">
        <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)]">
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

      {/* THE FILM — with sound, plays only when asked */}
      <section className="bg-[var(--espresso)] px-4 sm:px-8 md:px-14 py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto">
          <div className="px-4 sm:px-0 mb-8 md:mb-10">
            <div className="accent text-[19px] text-[var(--amber)]">Sound on</div>
            <h2 className="text-[42px] md:text-[60px] leading-[0.95] text-[var(--cream)] mt-2">
              WEAR IT. LIVE IT.
            </h2>
          </div>
          <BrandFilm />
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
              different to everybody, and that&apos;s the point. Tell us yours and send a photo.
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
                style={{ objectPosition: c.focus }}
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
              className="group relative block aspect-[4/3] md:aspect-[3/5] lg:aspect-[4/5] overflow-hidden bg-[var(--espresso)]"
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
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-5 lg:p-7">
                <div className="accent text-[15px] text-[var(--cream-2)]">{s.category}</div>
                <h3 className="text-[26px] md:text-[23px] lg:text-[28px] leading-[1.05] mt-1.5 text-[var(--cream)]">
                  {s.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* THE FRONT PORCH — this week's question, answered on the Dispatch */}
        <Link
          href="/bluegrass-dispatch#front-porch"
          className="group mt-4 md:mt-6 flex flex-col md:flex-row md:items-center justify-between gap-x-10 gap-y-5 bg-[var(--cream-2)] border border-[var(--line)] px-6 py-8 md:px-10"
        >
          <span>
            <span className="eyebrow block">This Week On The Front Porch</span>
            <span className="block mt-2 text-[24px] md:text-[30px] leading-tight text-[var(--espresso)] font-[family-name:var(--font-display)]">
              {questionOfTheWeek()}
            </span>
          </span>
          <span className="shrink-0 self-start md:self-auto py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] group-hover:text-[var(--barnred)]">
            Answer it
          </span>
        </Link>
      </section>

      {/* THE OLD FASHIONED — the brand in one label */}
      <section className="px-8 md:px-14 pb-28">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[5fr_7fr] gap-6 lg:gap-10 items-stretch">
        <div className="relative aspect-[4/5] lg:aspect-auto w-full max-w-3xl mx-auto overflow-hidden bg-[var(--cream-2)]">
          <Image
            src="/images/lifestyle/work-railing.jpg"
            alt="A man in a stone Full 'Tucky hoodie and tool belt setting a stair railing"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
            style={{ objectPosition: "70% 50%" }}
          />
        </div>
        <div className="label-frame w-full max-w-3xl mx-auto text-center px-7 py-14 md:px-16 md:py-16">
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
            decent dinner downtown. Nothing fussy, nothing watered down.
          </p>
          <ul className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--espresso)]">
            <li>Honest Work</li>
            <li className="diamond !hidden sm:!inline-block" aria-hidden="true" />
            <li>Good Company</li>
            <li className="diamond !hidden sm:!inline-block" aria-hidden="true" />
            <li>A Little Smoke</li>
          </ul>
        </div>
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
          <div className="accent text-[19px] text-[var(--amber)]">Our promise</div>
          <h2 className="text-[46px] md:text-[58px] leading-[0.95] text-[var(--cream)] mt-2">
            LIVE FULL.
            <br />
            BE KENTUCKY.
          </h2>
          <p className="text-base leading-relaxed text-[var(--cream-2)] mt-6 max-w-lg">
            For the ones who are proud of where they&apos;re from, show up when it counts, and
            stay till the fire&apos;s out.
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
              Kentucky stories first, new gear second, straight to your inbox. No spam, just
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

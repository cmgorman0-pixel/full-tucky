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
import Kentucky, { KentuckyRule } from "@/components/Kentucky";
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

// Real shoot photography only — never stock images of people in the product.
// The first one runs large, so it should be a face.
const COMMUNITY: { src: string; alt: string; focus?: string }[] = [
  { src: "/images/lifestyle/street-band.jpg", alt: "Full ’Tucky crew on a Kentucky main street", focus: "64% 50%" },
  { src: "/images/lifestyle/hat-back.jpg", alt: "The Bourbon Hat, seen from behind" },
  { src: "/images/lifestyle/slate-walk.jpg", alt: "Full ’Tucky hoodie, walking downtown" },
  { src: "/images/dispatch/rickhouse.jpg", alt: "A bourbon rickhouse" },
  { src: "/images/lifestyle/stone-detail.jpg", alt: "The chest patch on a stone Full ’Tucky hoodie", focus: "66% 50%" },
];

// Tells search engines who this is and which store and Instagram are ours.
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Full ’Tucky",
      legalName: LEGAL_ENTITY,
      slogan: SITE_TAGLINE,
      url: SITE_URL,
      logo: `${SITE_URL}/images/fulltucky-logo-dark.png`,
      email: CONTACT_EMAIL,
      sameAs: [INSTAGRAM_URL, STORE_URL].filter(Boolean),
    },
    {
      "@type": "WebSite",
      name: "Full ’Tucky",
      alternateName: ["Full Tucky", "Full \u0027Tucky"],
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function Home() {
  // The newest story leads, then the community post, then the rest.
  const [newest, ...older] = sortedPosts();
  const stories = [
    newest,
    ...older.filter((p) => p.slug === "whats-your-tucky"),
    ...older.filter((p) => p.slug !== "whats-your-tucky"),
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
              IT&rsquo;S NOT JUST{" "}
              <br />
              SOUTHERN.{" "}
              <br />
              IT&rsquo;S FULL&nbsp;’TUCKY.
            </h1>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[var(--cream-2)] mt-5 max-w-md">
              Kentucky looks different to everybody. That&rsquo;s what makes it ours.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={STORE_LINKS.all} className="btn btn-cream">
                Shop the Gear
              </Link>
              <Link href="#whats-your-tucky" className="btn btn-ghost">
                What&rsquo;s Your Tucky?
              </Link>
            </div>
          </div>
          <Seal size={148} spin className="hidden lg:block shrink-0 opacity-90" />
        </div>
      </section>

      {/* THE LIFE — before the gear. Set on a foggy Kentucky morning: mist behind
          the words, hills and fences coming up out of it underneath. */}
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
        <div className="relative z-10 px-8 md:px-14 pt-24 md:pt-32 pb-36 md:pb-52">
          <div className="max-w-[1240px] mx-auto">
            <h2 className="text-[52px] md:text-[76px] leading-[0.92] text-[var(--espresso)] text-balance">
              WE&rsquo;RE A LITTLE DIFFERENT HERE.
            </h2>
            <div className="mt-8 max-w-2xl space-y-5 text-[17px] md:text-[19px] leading-[1.7] text-[var(--espresso)]">
              <p>
                Maybe it&rsquo;s summers at your grandparents&rsquo; place. Opening morning of deer
                season. Weekends at the lake. The back roads you learned to drive on.
              </p>
              <p>
                Or maybe it&rsquo;s Derby weekend, a good bourbon downtown, or a night around the
                fire with people you&rsquo;ve known your whole life.
              </p>
              <p>Kentucky can be rugged, refined, and a little bit of everything in between.</p>
              <p className="font-semibold">Wouldn&rsquo;t have it any other way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE GEAR — after the way of life */}
      <section className="px-8 md:px-14 pt-24 md:pt-32 pb-24 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <h2 className="text-[48px] md:text-[64px] leading-none">WEAR WHERE YOU&rsquo;RE FROM.</h2>
            <p className="text-[16px] text-[var(--espresso-2)] mt-3">Good gear. A little piece of home.</p>
            <p className="text-[16px] font-semibold text-[var(--espresso)] mt-1">
              Any two hats, $50.
            </p>
          </div>
          <Link
            href={STORE_LINKS.all}
            className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
          >
            Shop the Gear
          </Link>
        </div>
        <div className={`grid ${productGridClass(STORE_ITEMS.length)} gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-14`}>
          {STORE_ITEMS.map((p, i) => (
            <ProductCard key={p.slug} product={p} wide={i === 0 && STORE_ITEMS.length === 3} />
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
            <h2 className="text-[42px] md:text-[60px] leading-[0.95] text-[var(--cream)]">
              THIS IS FULL&nbsp;’TUCKY.
            </h2>
          </div>
          <BrandFilm />
        </div>
      </section>

      {/* WHAT'S YOUR TUCKY — the invitation, with the shoot photos */}
      <section id="whats-your-tucky" className="px-8 md:px-14 pt-24 md:pt-32 pb-24 md:pb-28 scroll-mt-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-end mb-12">
          <div>
            <h2 className="text-[52px] md:text-[72px] leading-[0.92]">
              WHAT&rsquo;S YOUR
              <br />
              TUCKY?
            </h2>
          </div>
          <div>
            <div className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] max-w-md space-y-3">
              <p className="font-semibold text-[var(--espresso)]">Everybody&rsquo;s got one.</p>
              <p>
                A fishing hole. A family farm. A favorite stretch of road. A weekend you still talk
                about years later.
              </p>
              <p>
                Ours might look a little different than yours. That&rsquo;s the best part. Tell us
                yours.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/your-tucky" className="btn btn-outline">
                Tell Us Your Tucky
              </Link>
              {INSTAGRAM_URL && (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--espresso)] border-b-2 border-[var(--amber)] hover:text-[var(--barnred)]"
                >
                  Follow Along<span className="sr-only"> on Instagram</span>
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {COMMUNITY.map((c, i) => (
            <div
              key={c.src}
              className={`group relative aspect-square overflow-hidden bg-[var(--cream-2)] ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              <Image
                src={c.src}
                alt={c.alt}
                fill
                sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{ objectPosition: c.focus }}
              />
            </div>
          ))}
        </div>
      </section>

      <KentuckyRule />

      {/* DISPATCH — photo-led story tiles */}
      <section className="px-8 md:px-14 pt-20 md:pt-28 pb-24 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-[42px] md:text-[56px] leading-none">THE BLUEGRASS DISPATCH</h2>
            <p className="text-[16px] text-[var(--espresso-2)] mt-3">
              Places worth visiting. People worth knowing. Stories worth telling.
            </p>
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

      <KentuckyRule />

      {/* RUGGED & REFINED — the brand in one label */}
      <section className="px-8 md:px-14 pt-20 md:pt-28 pb-28 md:pb-32">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[5fr_7fr] gap-6 lg:gap-10 items-stretch">
        <div className="relative aspect-[4/5] lg:aspect-auto w-full max-w-3xl mx-auto overflow-hidden bg-[var(--cream-2)]">
          <Image
            src="/images/lifestyle/work-railing.jpg"
            alt="A man in a stone Full ’Tucky hoodie and tool belt setting a stair railing"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
            style={{ objectPosition: "70% 50%" }}
          />
        </div>
        <div className="label-frame w-full max-w-3xl mx-auto text-center px-7 py-14 md:px-16 md:py-16">
          <Seal size={84} color="var(--espresso)" className="mx-auto mb-6" />
          <h2 className="text-[44px] md:text-[58px] leading-[0.95]">
            BLUE COLLAR.
            <br />
            CLEANS UP NICELY.
          </h2>
          <div className="label-rule w-40 mx-auto my-8" />
          <div className="text-[16px] leading-relaxed text-[var(--espresso-2)] max-w-lg mx-auto space-y-4">
            <p>A morning in the woods. An afternoon on the lake. A night downtown.</p>
            <p>We like a good pair of boots and a good glass of bourbon. Sometimes on the same day.</p>
            <p>Rugged when it calls for it. Refined when we feel like it.</p>
            <p className="font-semibold text-[var(--espresso)]">That&rsquo;s Beyond Southern.</p>
          </div>
        </div>
        </div>
      </section>

      {/* THROUGH AND THROUGH — full-bleed landscape band.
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
            KENTUCKY.
            <br />
            THROUGH AND THROUGH.
          </h2>
          <p className="text-base leading-relaxed text-[var(--cream-2)] mt-6 max-w-lg">
            No matter where life takes us, there&rsquo;s something about this place that stays with
            us.
          </p>
          <Link href="/about" className="btn btn-cream mt-8 inline-flex">
            Our Story
          </Link>
        </div>
      </section>

      <Hills />

      {/* EMAIL SIGNUP */}
      <section className="relative overflow-hidden bg-[var(--espresso)] px-8 md:px-14 py-24 md:py-32 border-b border-[oklch(35%_.03_50)]">
        <Kentucky
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] md:w-[46%] max-w-[680px] h-auto text-[var(--copper)] opacity-[.13]"
        />
        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-[40px] md:text-[48px] leading-[0.95] text-[var(--cream)]">
              PULL UP A CHAIR.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[var(--cream-2)] mt-4 max-w-md">
              Good stories, new gear, places worth checking out, and whatever else we&rsquo;ve been
              up to.
            </p>
            <p className="text-[15.5px] leading-relaxed text-[var(--cream-2)] mt-2">
              Straight to your inbox.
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

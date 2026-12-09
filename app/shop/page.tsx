import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hills from "@/components/Hills";
import ProductCard from "@/components/ProductCard";
import { getCatalog, categoriesFrom } from "@/lib/catalog";
import { productGridClass } from "@/lib/products";
import { RETURN_WINDOW_DAYS, FREE_SHIPPING_LINE, SHIPPING_LINE } from "@/lib/commerce";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop the Full'Tucky lineup — Kentucky-built hats and lightweight outdoor hoodies from Louisville.",
};

// Pick up new products added in Stripe without a redeploy.
export const revalidate = 60;

export default async function Shop({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  const { items } = await getCatalog();
  const categories = categoriesFrom(items);
  const active = searchParams?.category;
  const shown = active ? items.filter((i) => i.category === active) : items;
  const anyPriced = items.some((i) => typeof i.priceCents === "number");

  return (
    <div className="bg-[var(--cream)]">
      <Header active="/shop" />

      {/* EDITORIAL HEADER */}
      <section className="relative h-[340px] md:h-[420px] overflow-hidden">
        <Image
          src="/images/lifestyle/street-band.jpg"
          alt="Full'Tucky gear worn on a Kentucky main street"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(20,14,10,.78), rgba(20,14,10,.15) 60%, rgba(20,14,10,.35))",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-14 pb-12">
          <div className="eyebrow text-[var(--cream-2)]">The Collection</div>
          <h1 className="text-5xl md:text-6xl text-[var(--cream)] mt-2 leading-[0.95]">
            BUILT FOR THE LONG WAY HOME
          </h1>
          <p className="text-[var(--cream-2)] mt-4 max-w-lg text-[15px] leading-relaxed">
            {anyPriced
              ? `Kentucky born. Everywhere worn.${FREE_SHIPPING_LINE ? ` ${FREE_SHIPPING_LINE}.` : ""}`
              : "Clean fits, bold detail. An early look — pricing and checkout aren't live yet."}
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <div className="px-8 md:px-14 pt-10">
        <div className="flex flex-wrap items-center gap-2.5 border-b border-[var(--line)] pb-6">
          <FilterChip href="/shop" label="All" count={items.length} active={!active} />
          {categories.map((c) => (
            <FilterChip
              key={c}
              href={`/shop?category=${encodeURIComponent(c)}`}
              label={c}
              count={items.filter((i) => i.category === c).length}
              active={active === c}
            />
          ))}
        </div>
      </div>

      {/* GRID */}
      <section className="px-8 md:px-14 pt-10 pb-20">
        {shown.length === 0 ? (
          <p className="text-[var(--espresso-2)] py-16 text-center">
            Nothing in this category yet.
          </p>
        ) : (
          <div className={`grid ${productGridClass(shown.length)} gap-x-6 gap-y-14 md:gap-x-10 md:gap-y-16`}>
            {shown.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 3} />
            ))}
          </div>
        )}
      </section>

      {/* CRAFT BAND */}
      <section className="grid md:grid-cols-2 border-t border-[var(--line)]">
        <div className="relative min-h-[360px] md:min-h-[560px]">
          <Image
            src="/images/lifestyle/hat-back.jpg"
            alt="Beyond Southern embroidery on a Full'Tucky cap"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 bg-[var(--cream-2)]">
          <div className="eyebrow">Made the Right Way</div>
          <h2 className="text-[38px] mt-2.5 leading-tight">
            Built To Be
            <br />
            Lived In
          </h2>
          {/* No fabric or country-of-origin claims here. Those are facts about one
              specific garment and belong on that product (Stripe metadata `fabric`),
              where they can match its label. "Made in USA" is a regulated claim. */}
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-5 max-w-md">
            We wouldn&apos;t be Full&apos;Tucky if we cut corners. Every piece is designed here
            in Louisville and made for the tailgate, the backyard fire, and the back road home.
          </p>
          <ul className="mt-7 space-y-3 text-[14.5px] text-[var(--espresso-2)]">
            <li className="flex gap-3">
              <Dot />
              Designed in Louisville, Kentucky
            </li>
            <li className="flex gap-3">
              <Dot />
              {SHIPPING_LINE}
            </li>
            <li className="flex gap-3">
              <Dot />
              Free exchanges within {RETURN_WINDOW_DAYS} days
            </li>
          </ul>
        </div>
      </section>

      <Hills from="var(--cream-2)" />

      {/* CLOSING */}
      <section className="bg-[var(--espresso)] text-[var(--cream)] px-8 md:px-14 py-20 text-center">
        <h2 className="text-[38px]">WHAT&apos;S YOUR TUCKY?</h2>
        <p className="text-[var(--cream-2)] max-w-lg mx-auto mt-4 leading-relaxed">
          The gear is how we show it. The stories are why. Tell us about your corner of
          Kentucky &mdash; more styles are on the way either way.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/your-tucky" className="btn btn-cream">
            Tell Us Yours
          </Link>
          <Link href="/about" className="btn btn-ghost">
            Our Story
          </Link>
        </div>
      </section>

      <Footer hills={false} />
    </div>
  );
}

function Dot() {
  return (
    <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--amber)] shrink-0" />
  );
}

function FilterChip({
  href,
  label,
  count,
  active,
}: {
  href: string;
  label: string;
  count: number;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className="px-4 py-3 text-[12.5px] font-semibold uppercase tracking-[0.1em] border transition-colors"
      style={{
        borderColor: active ? "var(--espresso)" : "var(--line)",
        background: active ? "var(--espresso)" : "transparent",
        color: active ? "var(--cream)" : "var(--espresso)",
      }}
    >
      {label} <span className="opacity-60">({count})</span>
    </Link>
  );
}

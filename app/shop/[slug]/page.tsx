import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Truck, RefreshCw, Lock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import PlaceholderPhoto from "@/components/PlaceholderPhoto";
import AddToCart from "@/components/AddToCart";
import { getCatalog, findItem } from "@/lib/catalog";
import Image from "next/image";
import { formatPrice, productGridClass, splitName } from "@/lib/products";
import { RETURN_WINDOW_DAYS, PROCESSING_TIME, SHIPPING_LINE } from "@/lib/commerce";
import { SHIRT_SIZE_GUIDE, SIZE_GUIDE_CATEGORIES } from "@/lib/sizeGuide";
import { SITE_NAME, SITE_URL, CONTACT_EMAIL } from "@/lib/site";

// Pick up new products and edits made in Stripe without a redeploy.
export const revalidate = 60;

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { items } = await getCatalog();
  const product = findItem(items, params.slug);
  if (!product) return { title: "Not found" };

  const description =
    product.description ??
    `${product.name} from Full'Tucky. ${SHIPPING_LINE}, and free exchanges within ${RETURN_WINDOW_DAYS} days.`;

  return {
    title: product.name,
    description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${SITE_NAME}`,
      description,
      url: `/shop/${product.slug}`,
      images: product.image ? [{ url: product.image, alt: product.name }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { items } = await getCatalog();
  const product = findItem(items, params.slug);
  if (!product) notFound();

  const images = product.images?.length ? product.images : product.image ? [product.image] : [];
  const showSizeGuide =
    !!product.sizes && SIZE_GUIDE_CATEGORIES.includes(product.category) && SHIRT_SIZE_GUIDE.length > 0;
  const hasSleeve = SHIRT_SIZE_GUIDE.some((r) => typeof r.sleeve === "number");
  const facts = [
    { label: "Fabric", value: product.fabric },
    { label: "Care", value: product.care },
    { label: "Fit", value: product.fit },
  ].filter((f): f is { label: string; value: string } => !!f.value);

  // Other colours of this same style, this one included, in catalog order.
  const { style, colour } = splitName(product.name);
  const colours = colour ? items.filter((i) => splitName(i.name).style === style) : [];

  // Same category first, then the rest of the lineup.
  const others = items.filter((i) => i.slug !== product.slug);
  const related = [
    ...others.filter((i) => i.category === product.category),
    ...others.filter((i) => i.category !== product.category),
  ].slice(0, 3);

  const absolute = (src: string) => (src.startsWith("/") ? `${SITE_URL}${src}` : src);
  const jsonLd =
    typeof product.priceCents === "number"
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          ...(product.description ? { description: product.description } : {}),
          ...(images.length ? { image: images.map(absolute) } : {}),
          brand: { "@type": "Brand", name: SITE_NAME },
          offers: {
            "@type": "Offer",
            url: `${SITE_URL}/shop/${product.slug}`,
            priceCurrency: "USD",
            price: (product.priceCents / 100).toFixed(2),
          },
        }
      : null;

  return (
    <div className="bg-[var(--cream)]">
      <Header active="/shop" />

      {jsonLd && (
        <script
          type="application/ld+json"
          // "<" is escaped so product text can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <nav aria-label="Breadcrumb" className="px-8 md:px-14 pt-8 text-[12.5px] text-[var(--espresso-2)]">
        <Link href="/shop" className="text-[var(--espresso-2)] underline-offset-2 hover:underline">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="text-[var(--espresso-2)] underline-offset-2 hover:underline"
        >
          {product.category}
        </Link>
      </nav>

      <section className="grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-16 px-8 md:px-14 pt-6 pb-20">
        <div>
          {images.length ? (
            <ProductGallery images={images} name={product.name} />
          ) : (
            <PlaceholderPhoto variant={product.variant ?? "espresso"} height={560} label="Photo coming" />
          )}
        </div>

        <div className="md:pt-4 md:max-w-[480px]">
          <div className="eyebrow">{product.category}</div>
          <h1 className="text-[44px] md:text-[52px] leading-[0.98] mt-2">{style}</h1>
          {typeof product.priceCents === "number" && (
            <div className="text-[22px] mt-4 text-[var(--espresso)]">
              {formatPrice(product.priceCents)}
            </div>
          )}

          {product.description && (
            <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-5 whitespace-pre-line">
              {product.description}
            </p>
          )}

          {colour && (
            <div className="mt-7">
              <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--espresso)]">
                Color: <span className="font-medium normal-case tracking-normal text-[14px]">{colour}</span>
              </div>
              {colours.length > 1 && (
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {colours.map((c) => {
                    const current = c.slug === product.slug;
                    return (
                      <li key={c.slug}>
                        <Link
                          href={`/shop/${c.slug}`}
                          aria-label={splitName(c.name).colour}
                          aria-current={current ? "true" : undefined}
                          title={splitName(c.name).colour}
                          className="relative block w-14 h-14 overflow-hidden bg-[var(--cream-2)]"
                          style={{
                            outline: current ? "2px solid var(--espresso)" : "1px solid var(--line)",
                            outlineOffset: current ? "2px" : "0",
                          }}
                        >
                          {c.image && (
                            <Image src={c.image} alt="" fill sizes="56px" className="object-cover" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          <AddToCart product={product} />

          <ul className="mt-7 space-y-3 text-[13.5px] text-[var(--espresso-2)]">
            <li className="flex gap-3">
              <Truck size={18} strokeWidth={1.6} className="shrink-0 text-[var(--amber-dark)]" />
              <span>
                {SHIPPING_LINE}. Leaves within {PROCESSING_TIME}.
              </span>
            </li>
            <li className="flex gap-3">
              <RefreshCw size={18} strokeWidth={1.6} className="shrink-0 text-[var(--amber-dark)]" />
              <span>
                Free exchanges within {RETURN_WINDOW_DAYS} days.{" "}
                <Link href="/returns">Returns &amp; exchanges</Link>
              </span>
            </li>
            <li className="flex gap-3">
              <Lock size={18} strokeWidth={1.6} className="shrink-0 text-[var(--amber-dark)]" />
              Secure checkout by Stripe.
            </li>
          </ul>

          {product.details && (
            <div className="mt-10 pt-8 border-t border-[var(--line)]">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] font-[family-name:var(--font-body)]">
                Details
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-[var(--espresso-2)]">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--amber)] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {facts.length > 0 && (
            <dl className="mt-8 pt-8 border-t border-[var(--line)] space-y-4 text-[14.5px]">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[84px_1fr] gap-4">
                  <dt className="text-[12px] font-bold uppercase tracking-[0.14em] pt-0.5">{f.label}</dt>
                  <dd className="text-[var(--espresso-2)]">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {product.sizes && (
            <div className="mt-8 pt-8 border-t border-[var(--line)]">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] font-[family-name:var(--font-body)]">
                Size guide
              </h2>
              {showSizeGuide ? (
                <>
                  <table className="w-full mt-4 text-[14px] text-left">
                    <thead>
                      <tr className="border-b border-[var(--line)] text-[12px] uppercase tracking-[0.1em]">
                        <th className="py-2.5 font-bold">Size</th>
                        <th className="py-2.5 font-bold">Chest</th>
                        <th className="py-2.5 font-bold">Length</th>
                        {hasSleeve && <th className="py-2.5 font-bold">Sleeve</th>}
                      </tr>
                    </thead>
                    <tbody className="text-[var(--espresso-2)]">
                      {SHIRT_SIZE_GUIDE.map((r) => (
                        <tr key={r.size} className="border-b border-[var(--line)]">
                          <th scope="row" className="py-2.5 font-semibold text-[var(--espresso)]">
                            {r.size}
                          </th>
                          <td className="py-2.5">{r.chest}&quot;</td>
                          <td className="py-2.5">{r.length}&quot;</td>
                          {hasSleeve && <td className="py-2.5">{r.sleeve ? `${r.sleeve}"` : ""}</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-3 text-[12.5px] text-[var(--espresso-2)]">
                    Inches, measured on the garment laid flat. Chest is armpit to armpit.
                  </p>
                </>
              ) : (
                <p className="mt-3 text-[14.5px] text-[var(--espresso-2)]">
                  Between sizes? Email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll tell you
                  straight what we&apos;d order. Wrong size is a free exchange either way.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="px-8 md:px-14 pt-16 pb-24 border-t border-[var(--line)]">
          <div className="eyebrow">Keep Looking</div>
          <h2 className="text-[38px] mt-2 leading-none mb-12">More From The Lineup</h2>
          <div className={`grid ${productGridClass(related.length)} gap-x-6 gap-y-14 md:gap-x-10`}>
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

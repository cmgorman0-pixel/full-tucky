import Stripe from "stripe";
import { products as localProducts, slugify, type Product } from "@/lib/products";
import { STORE_ITEMS } from "@/lib/store";

/**
 * The shop reads its catalog from Stripe when a key is configured, so products,
 * prices, and photos are managed in the Stripe dashboard rather than in code.
 *
 * Conventions for a product in Stripe:
 *   - Name          → shown on the card
 *   - Image         → the product photo (first image is used)
 *   - Default price → the price shown and charged
 *   - Metadata `category` → e.g. "Hats" or "Hoodies" (defaults to "Shop")
 *   - Metadata `sizes`    → comma-separated, e.g. "S,M,L,XL,XXL" (omit for one-size)
 *
 * If Stripe isn't configured or returns nothing, the local list in products.ts
 * is used instead, so the site always renders something honest.
 */

export type CatalogItem = Product & {
  /** Stripe product id, present only for Stripe-managed items. */
  id?: string;
  /** Stripe price id, present only for Stripe-managed items. */
  priceId?: string;
  /** The item's page in the Square store; cards open it there. */
  storeUrl?: string;
};

/**
 * Optional product-page content, also set in Stripe:
 *   - Description          → the paragraph under the price
 *   - Images               → every image is shown in the gallery, first one leads
 *   - Metadata `slug`      → the page address (defaults to the name, e.g. trucker-hat-sage)
 *   - Metadata `details`   → bullet points, separated by | (e.g. "Leather patch|Snapback")
 *   - Metadata `fabric`    → fabric content, exactly as on the garment label
 *   - Metadata `care`      → care instructions
 *   - Metadata `fit`       → fit note (e.g. "Model is 6'0 and wears a Large")
 * Anything left blank is left off the page.
 */
const text = (v: string | null | undefined) => v?.trim() || undefined;

function fromLocal(): CatalogItem[] {
  return localProducts;
}

export async function getCatalog(): Promise<{
  items: CatalogItem[];
  source: "stripe" | "local";
}> {
  // The store is Square now (lib/store.ts): show what it sells, at its prices.
  if (process.env.CATALOG_SOURCE !== "stripe") return { items: STORE_ITEMS, source: "local" };

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return { items: fromLocal(), source: "local" };

  try {
    const stripe = new Stripe(secret);
    const res = await stripe.products.list({
      active: true,
      limit: 100,
      expand: ["data.default_price"],
    });

    const items: CatalogItem[] = [];
    const usedSlugs = new Set<string>();
    for (const p of res.data) {
      const price = p.default_price;
      // Skip anything without a usable one-time price.
      if (!price || typeof price === "string" || price.unit_amount == null) {
        continue;
      }

      const sizes = p.metadata?.sizes
        ?.split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      // Readable page address; two products with the same name stay distinct.
      let slug = slugify(p.metadata?.slug || p.name) || p.id;
      if (usedSlugs.has(slug)) slug = `${slug}-${p.id.slice(-6).toLowerCase()}`;
      usedSlugs.add(slug);

      const details = p.metadata?.details
        ?.split("|")
        .map((s) => s.trim())
        .filter(Boolean);

      items.push({
        id: p.id,
        slug,
        name: p.name,
        category: p.metadata?.category?.trim() || "Shop",
        image: p.images?.[0],
        images: p.images?.length ? p.images : undefined,
        priceCents: price.unit_amount,
        priceId: price.id,
        sizes: sizes && sizes.length ? sizes : undefined,
        description: text(p.description),
        details: details && details.length ? details : undefined,
        fabric: text(p.metadata?.fabric),
        care: text(p.metadata?.care),
        fit: text(p.metadata?.fit),
      });
    }

    if (!items.length) return { items: fromLocal(), source: "local" };
    return { items, source: "stripe" };
  } catch (err) {
    console.error("Stripe catalog fetch failed, using local list:", err);
    return { items: fromLocal(), source: "local" };
  }
}

/** Find one item by its page address, or by its Stripe product id. */
export function findItem(items: CatalogItem[], key: string) {
  return items.find((i) => i.slug === key || (i.id && i.id === key));
}

export function categoriesFrom(items: CatalogItem[]) {
  return Array.from(new Set(items.map((i) => i.category)));
}

export type Product = {
  slug: string;
  /** Descriptive name based on the actual item in the shoot — confirm against the real catalog. */
  name: string;
  category: string;
  /** Web-optimized still from the 5/13/2026 shoot. Absent until a real shot exists. */
  image?: string;
  /**
   * Retail price in CENTS (e.g. 3200 = $32.00).
   * Leave undefined until the real price is set — undefined hides the buy button
   * and shows "Pricing coming soon" rather than inventing a number.
   */
  priceCents?: number;
  /** Size options shown at checkout. Omit for one-size items. */
  sizes?: string[];
  /** Gradient placeholder used only when there is no photo yet. */
  variant?: "amber" | "red" | "espresso" | "green";
  /**
   * Product-page content. Every field is optional and its section is simply
   * left off the page when empty — nothing here is ever filled with a guess.
   */
  /** Every photo, first one is the main shot. Falls back to `image`. */
  images?: string[];
  /** A sentence or two about the product. */
  description?: string;
  /** Short bullet points (features). */
  details?: string[];
  /** Fabric content, e.g. "88% polyester, 12% spandex". Must match the garment label. */
  fabric?: string;
  /** Care instructions. */
  care?: string;
  /** Fit note, e.g. "Model is 6'0 and wears a Large." */
  fit?: string;
};

export function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SHIRT_SIZES = ["S", "M", "L", "XL", "XXL"];

export const products: Product[] = [
  {
    slug: "trucker-hat-cream-khaki",
    name: "Trucker Hat — Cream & Khaki",
    category: "Hats",
    image: "/images/products/hat-cream-khaki.jpg",
    // priceCents: 2800,
  },
  {
    slug: "trucker-hat-sage",
    name: "Trucker Hat — Sage",
    category: "Hats",
    image: "/images/products/hat-sage.jpg",
    // priceCents: 2800,
  },
  {
    slug: "outdoor-hoodie-slate",
    name: "Lightweight Outdoor Hoodie — Slate",
    category: "Hoodies",
    image: "/images/products/shirt-slate.jpg",
    sizes: SHIRT_SIZES,
    // priceCents: 4800,
  },
  {
    slug: "outdoor-hoodie-stone",
    name: "Lightweight Outdoor Hoodie — Stone",
    category: "Hoodies",
    image: "/images/products/shirt-stone.jpg",
    sizes: SHIRT_SIZES,
    // priceCents: 4800,
  },
];

export const categories = ["Hats", "Hoodies"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/**
 * Grid columns for a product grid, by how many products it holds, so a small
 * catalog never leaves a row half empty (one or two items) or one orphan (four).
 */
export function productGridClass(count: number) {
  // One product fills a phone's width instead of sitting in half of it.
  if (count === 1) return "grid-cols-1 sm:grid-cols-2 max-w-[820px]";
  if (count === 2) return "grid-cols-2 max-w-[820px]";
  if (count === 4) return "grid-cols-2 lg:grid-cols-4";
  return "grid-cols-2 lg:grid-cols-3";
}

/**
 * "Lightweight Outdoor Hoodie — Slate" → style "Lightweight Outdoor Hoodie",
 * colour "Slate". Products that share a style are colours of one another.
 */
export function splitName(name: string) {
  const i = name.lastIndexOf(" — ");
  if (i < 0) return { style: name, colour: undefined as string | undefined };
  return { style: name.slice(0, i).trim(), colour: name.slice(i + 3).trim() || undefined };
}

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

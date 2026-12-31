/** An item the Square store sells, as the cards on this site show it. */
export type Product = {
  slug: string;
  name: string;
  category: string;
  /** One line on where it gets worn. Specs stay on the store page. */
  blurb: string;
  image: string;
  /** Second photo, shown while a mouse is over the card. */
  hover?: { src: string; focus?: string };
  /** Retail price in CENTS (3000 = $30.00). */
  priceCents: number;
  /** Smallest to largest. Leave out for one-size items. */
  sizes?: string[];
  /** The item's page in the Square store; the card opens it. */
  storeUrl: string;
};

/**
 * Grid columns for a product grid, by how many products it holds, so a small
 * catalog never leaves a row half empty (one or two items) or one orphan (four).
 */
export function productGridClass(count: number) {
  // One product fills a phone's width instead of sitting in half of it.
  if (count === 1) return "grid-cols-1 sm:grid-cols-2 max-w-[820px]";
  if (count === 2) return "grid-cols-2 max-w-[820px]";
  if (count === 4) return "grid-cols-2 lg:grid-cols-4";
  // Three: on a phone the first card takes the full width (see ProductCard's
  // className), so the other two pair up under it.
  return "grid-cols-2 sm:grid-cols-3";
}

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

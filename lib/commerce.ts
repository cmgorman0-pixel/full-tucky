/**
 * Commerce settings. These are the knobs to turn once real numbers are decided —
 * nothing here invents a value, and checkout stays disabled until prices are set.
 */

/**
 * Flat shipping charged at checkout, in CENTS, for the whole US (decided
 * 2026-12-08: $7 flat, free at $75 and up). Not priced by zip code: Stripe's
 * checkout page fixes the shipping price before the customer enters an address.
 *
 * Set to 0 to ship everything free. Set to undefined to omit the shipping line
 * entirely; any positive number charges that amount.
 */
// 2026-12-20: matches the Square store ($7.95 flat, free at $75).
export const SHIPPING_FLAT_CENTS: number | undefined = 795;

/**
 * Orders whose items total this much or more (in CENTS) ship free. Set to
 * undefined for no free-shipping threshold.
 */
export const FREE_SHIPPING_MIN_CENTS: number | undefined = 7500;

/**
 * Shipping for an order, in cents, from the items' subtotal. The ONE rule:
 * checkout charges it and the cart shows it. undefined = no shipping line.
 */
export function shippingCentsFor(subtotalCents: number): number | undefined {
  if (typeof SHIPPING_FLAT_CENTS !== "number") return undefined;
  if (SHIPPING_FLAT_CENTS === 0) return 0;
  if (typeof FREE_SHIPPING_MIN_CENTS === "number" && subtotalCents >= FREE_SHIPPING_MIN_CENTS) return 0;
  return SHIPPING_FLAT_CENTS;
}

/** "$7" or "$7.50": whole dollars print without cents. */
function dollars(cents: number): string {
  return cents % 100 === 0 ? "$" + cents / 100 : "$" + (cents / 100).toFixed(2);
}

const ALWAYS_FREE = SHIPPING_FLAT_CENTS === 0 || typeof SHIPPING_FLAT_CENTS !== "number";
const HAS_MIN = !ALWAYS_FREE && typeof FREE_SHIPPING_MIN_CENTS === "number";

/** What the flat rate and the free threshold read as, e.g. "$7" and "$75". */
export const SHIPPING_FLAT_LABEL = typeof SHIPPING_FLAT_CENTS === "number" ? dollars(SHIPPING_FLAT_CENTS) : "";
export const FREE_SHIPPING_MIN_LABEL = HAS_MIN ? dollars(FREE_SHIPPING_MIN_CENTS as number) : "";

/** The free-shipping promise, or null when there is none to make. */
export const FREE_SHIPPING_LINE: string | null = ALWAYS_FREE
  ? SHIPPING_FLAT_CENTS === 0
    ? "Free shipping on every order"
    : null
  : HAS_MIN
    ? "Free shipping on orders " + FREE_SHIPPING_MIN_LABEL + "+"
    : null;

/** The whole shipping price in one line, for product and shop pages. */
export const SHIPPING_LINE: string = ALWAYS_FREE
  ? SHIPPING_FLAT_CENTS === 0
    ? "Free shipping"
    : "Shipping is confirmed at checkout"
  : HAS_MIN
    ? SHIPPING_FLAT_LABEL + " flat shipping, free on orders " + FREE_SHIPPING_MIN_LABEL + "+"
    : SHIPPING_FLAT_LABEL + " flat shipping";

/** Countries the store will ship to. */
export const SHIP_TO_COUNTRIES = ["US"] as const;

/**
 * Sales tax is deliberately OFF for launch (decided 2026-08-27) — no tax is
 * calculated or collected, so the customer's total equals the product price.
 *
 * Turning this on requires enabling Stripe Tax in the dashboard (a paid add-on),
 * setting an origin address, assigning product tax codes, and entering the
 * registrations for each state you collect in.
 */
export const AUTOMATIC_TAX_ENABLED = false;

/**
 * Returns policy, decided 2026-08-27 after benchmarking State Forty Eight (AZ,
 * unlimited window + free return label) and New Frontier (Morehead KY, free
 * 30-day returns and exchanges). Middle path: match their window, cover the
 * shipping cost on exchanges to protect the sale, but let the customer pay to
 * send back a refund.
 */
export const RETURN_WINDOW_DAYS = 30;
export const FREE_EXCHANGE_SHIPPING = true;
export const FREE_REFUND_SHIPPING = false;

/**
 * Stated order handling time before a package leaves. This is a customer-facing
 * promise — confirm it matches how fast orders can realistically be packed
 * before launch, and shorten or lengthen it here.
 */
export const PROCESSING_TIME = "1–2 business days";

/**
 * The store's promises, as this site repeats them. Square charges and enforces
 * them (full-tucky.square.site); when one changes there, change it here.
 */
export const SHIPPING_FLAT_LABEL = "$7.95";
export const FREE_SHIPPING_MIN_LABEL = "$75";
export const FREE_SHIPPING_LINE = `Free shipping on orders ${FREE_SHIPPING_MIN_LABEL}+`;

/** Where the store ships, to finish "anywhere in ...". */
export const SHIP_TO = "the lower 48 states and Washington, DC";

/** How soon an order leaves. */
export const PROCESSING_TIME = "1 business day";

/** Days from delivery to send something back. Exchanges ship free. */
export const RETURN_WINDOW_DAYS = 30;

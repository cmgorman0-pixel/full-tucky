/**
 * Size guide for hoodies, in inches, measured on the real garments laid flat.
 *
 * EMPTY ON PURPOSE. The product page shows the table only once rows exist, so
 * nothing is ever published from a blank's spec sheet or a guess. Fill it from
 * a tape measure on each size, e.g.:
 *
 *   { size: "M", chest: 21, length: 28.5, sleeve: 34 },
 *
 * chest  = armpit to armpit, laid flat
 * length = top of shoulder to hem
 * sleeve = centre back of neck to cuff (leave off for short sleeves)
 */
export type SizeRow = { size: string; chest: number; length: number; sleeve?: number };

export const SHIRT_SIZE_GUIDE: SizeRow[] = [];

/** Categories the shirt guide applies to. */
export const SIZE_GUIDE_CATEGORIES = ["Hoodies", "Shirts"];

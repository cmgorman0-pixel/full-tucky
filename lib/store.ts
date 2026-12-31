import type { Product } from "@/lib/products";

/**
 * The store is Square Online (decided 2026-12-20): orders, prices, the
 * 2-hats-for-$50 deal, shipping, returns and the email list all live there.
 * This site is where the brand and its people gather, and every way to buy
 * hands off to the Square store.
 *
 * Change STORE_URL in one place when the store moves (e.g. shop.fulltucky.com).
 */
export const STORE_URL = "https://full-tucky.square.site";

// Link to these, not to /shop, /returns or /shipping: on this site those are
// redirects, and the app first tries (and fails) to load them in the background.
export const STORE_LINKS = {
  all: `${STORE_URL}/s/shop`,
  hats: `${STORE_URL}/shop/hats/CGP7WSNO4MSPQ6XMBKIFWFUV`,
  apparel: `${STORE_URL}/shop/apparel/WRCM35JSBV52XVFLQMD4FQPV`,
  hoodie: `${STORE_URL}/product/the-full-tucky-sun-hoodie/EM5AMSZHT5DIORWBDOEHMZPJ`,
  trucker: `${STORE_URL}/product/the-bluegrass-trucker/IR4BGOF3EU5CPUWZMBJJRPSS`,
  bourbon: `${STORE_URL}/product/the-bourbon-hat/FJWPNKV2VZVQHLG3SESINC35`,
  returns: `${STORE_URL}/returns`,
  faq: `${STORE_URL}/faq`,
};

const PHOTOS = "https://156685196.cdn6.editmysite.com/uploads/1/5/6/6/156685196";

/**
 * What the store sells, as the Square store lists it. The cards on this site
 * show these and open the item in the store. Keep names and prices in step with
 * Square when they change there.
 */
export const STORE_ITEMS: Product[] = [
  {
    slug: "sun-hoodie",
    name: "The Full ’Tucky Sun Hoodie",
    blurb: "Long days on the water. Cool nights around the fire.",
    category: "Hoodies",
    priceCents: 5000,
    sizes: ["S", "M", "L", "XL"],
    image: `${PHOTOS}/RADDMBZQEGRVYZN65HVTXFGI.jpeg`,
    // The back logo, on Slate Blue.
    hover: { src: "/images/dispatch/campfire.jpg", focus: "80% 50%" },
    storeUrl: STORE_LINKS.hoodie,
  },
  {
    slug: "bluegrass-trucker",
    name: "The Bluegrass Trucker",
    blurb: "From the lake to the tailgate. The hat you'll keep reaching for.",
    category: "Hats",
    priceCents: 3000,
    image: `${PHOTOS}/WQL6X563SPE36VEBVF2W55UR.jpeg`,
    hover: { src: "/images/lifestyle/sage-hat-back.jpg", focus: "53% 50%" },
    storeUrl: STORE_LINKS.trucker,
  },
  {
    slug: "bourbon-hat",
    name: "The Bourbon Hat",
    blurb: "Looks right downtown, around a fire, or wherever the weekend takes you.",
    category: "Hats",
    priceCents: 3000,
    image: `${PHOTOS}/NOG4B4UHWN3HMHYM2NEJ4CNL.jpeg`,
    hover: { src: "/images/lifestyle/hat-back.jpg", focus: "50% 35%" },
    storeUrl: STORE_LINKS.bourbon,
  },
];

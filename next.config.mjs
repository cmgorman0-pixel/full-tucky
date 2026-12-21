// The store is Square Online (2026-12-20). Every way to buy on this site goes
// there; keep these in step with lib/store.ts.
const STORE = "https://full-tucky.square.site";
const STORE_PAGES = {
  all: `${STORE}/s/shop`,
  hats: `${STORE}/shop/hats/CGP7WSNO4MSPQ6XMBKIFWFUV`,
  apparel: `${STORE}/shop/apparel/WRCM35JSBV52XVFLQMD4FQPV`,
  hoodie: `${STORE}/product/the-full-tucky-sun-hoodie/EM5AMSZHT5DIORWBDOEHMZPJ`,
  trucker: `${STORE}/product/the-bluegrass-trucker/IR4BGOF3EU5CPUWZMBJJRPSS`,
  bourbon: `${STORE}/product/the-bourbon-hat/FJWPNKV2VZVQHLG3SESINC35`,
  returns: `${STORE}/returns`,
  faq: `${STORE}/faq`,
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Product photos uploaded to a product in the Stripe dashboard.
      { protocol: "https", hostname: "files.stripe.com" },
      { protocol: "https", hostname: "d1wqzb5bdbcre6.cloudfront.net" },
      // A Stripe product can also be created with an image URL pointing back
      // at our own /public assets (e.g. https://full-tucky.vercel.app/images/...)
      // instead of an uploaded Stripe file. Without this, next/image throws
      // "Invalid src prop — unconfigured host" and crashes the whole page.
      { protocol: "https", hostname: "full-tucky.vercel.app" },
      // Square Online product photos (lib/store.ts).
      { protocol: "https", hostname: "156685196.cdn6.editmysite.com" },
    ],
  },
  // Not permanent: the store may move to shop.fulltucky.com.
  async redirects() {
    const to = (source, destination, extra = {}) => ({ source, destination, permanent: false, ...extra });
    return [
      to("/shop", STORE_PAGES.hats, { has: [{ type: "query", key: "category", value: "Hats" }] }),
      to("/shop", STORE_PAGES.apparel, { has: [{ type: "query", key: "category", value: "Hoodies" }] }),
      to("/shop", STORE_PAGES.all),
      to("/shop/:slug(.*hoodie.*)", STORE_PAGES.hoodie),
      to("/shop/:slug(trucker-hat-sage|bluegrass-trucker)", STORE_PAGES.trucker),
      to("/shop/:slug(trucker-hat-cream.*|bourbon-hat)", STORE_PAGES.bourbon),
      to("/shop/:path*", STORE_PAGES.all),
      to("/returns", STORE_PAGES.returns),
      to("/shipping", STORE_PAGES.faq),
    ];
  },
};

export default nextConfig;

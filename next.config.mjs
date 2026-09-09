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
    ],
  },
};

export default nextConfig;

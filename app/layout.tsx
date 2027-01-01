import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site";
import AnnouncementBar from "@/components/AnnouncementBar";
import "./globals.css";

// Kept in the project (Google Fonts, Open Font License) so a build never
// depends on what Google Fonts sends back.
const display = localFont({
  src: "./fonts/bebas-neue.woff2",
  weight: "400",
  variable: "--font-display",
});
const body = localFont({
  src: "./fonts/libre-franklin.woff2",
  weight: "400 800",
  variable: "--font-body",
});

const accent = localFont({
  src: "./fonts/playfair-display-italic.woff2",
  weight: "500",
  style: "italic",
  variable: "--font-accent",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // What people see in Google: the name, then what we sell.
    default: "Full ’Tucky | Kentucky Hats and Sun Hoodies",
    template: "%s | Full ’Tucky",
  },
  description:
    "Full ’Tucky is a Kentucky lifestyle brand. Trucker hats and sun hoodies for the creek, the tailgate and the backyard fire. Free shipping on orders $75+.",
  // "./" is each page's own address on the one real domain.
  alternates: { canonical: "./" },
  keywords: [
    "Full ’Tucky",
    "Kentucky lifestyle brand",
    "Kentucky apparel",
    "Kentucky clothing brand",
    "Beyond Southern",
    "Kentucky hoodies",
    "Kentucky hats",
  ],
  openGraph: {
    type: "website",
    siteName: "Full ’Tucky",
    title: "Full ’Tucky | Beyond Southern",
    description:
      "Kentucky looks different to everybody. That's what makes it ours.",
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full ’Tucky | Beyond Southern",
    description:
      "Kentucky looks different to everybody. That's what makes it ours.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${accent.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--cream)] focus:px-5 focus:py-3 focus:font-semibold focus:text-[var(--espresso)]"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        {/* Page views only, no cookies. Described on the privacy page. */}
        <Analytics />
      </body>
    </html>
  );
}

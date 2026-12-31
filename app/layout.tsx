import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bebas_Neue, Libre_Franklin, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import AnnouncementBar from "@/components/AnnouncementBar";
import "./globals.css";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});
const body = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const accent = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500"],
  variable: "--font-accent",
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

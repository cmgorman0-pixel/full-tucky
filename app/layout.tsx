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
    default: "Full'Tucky | Beyond Southern",
    template: "%s | Full'Tucky",
  },
  description:
    "It's not just southern, it's Full'Tucky. Kentucky-born apparel for the ones who show up early, stay late, and live full. Based in Louisville, KY.",
  // "./" is each page's own address on the one real domain.
  alternates: { canonical: "./" },
  keywords: [
    "Full'Tucky",
    "Kentucky apparel",
    "Louisville clothing brand",
    "Beyond Southern",
    "Kentucky hoodies",
    "Kentucky hats",
  ],
  openGraph: {
    type: "website",
    siteName: "Full'Tucky",
    title: "Full'Tucky | Beyond Southern",
    description:
      "Kentucky-born apparel for the ones who show up early, stay late, and live full.",
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full'Tucky | Beyond Southern",
    description:
      "Kentucky-born apparel for the ones who show up early, stay late, and live full.",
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

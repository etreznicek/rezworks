import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { site } from "@/data/site";
import { trades } from "@/data/trades";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "RezWorks | Rez works. On everything.",
    template: "%s | RezWorks",
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: ["/og-image.png"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/icon.svg" },
};

/** Tells search engines this is a local business and what it does */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/og-image.png`,
  description: site.description,
  founder: { "@type": "Person", name: site.owner, alternateName: "Rez" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lincoln",
    addressRegion: "NE",
    addressCountry: "US",
  },
  areaServed: site.serviceArea,
  sameAs: [site.instagram, site.facebook],
  makesOffer: trades
    .filter((t) => t.forHire)
    .map((t) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: t.name },
    })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <SmoothScrollProvider>
          <main className="min-h-screen overflow-x-clip pt-20">{children}</main>
        </SmoothScrollProvider>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

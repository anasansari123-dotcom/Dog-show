import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat, Noto_Sans_Devanagari } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppFab from "@/components/WhatsAppFab";
import { ScrollProgress } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { KEYWORDS, ORG_NAME, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["600", "700", "800", "900"] });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", weight: ["500", "700"] });

// Kept under ~158 characters so Google shows it in full.
const DESCRIPTION =
  "All Breed Championship Dog Show, Sun 20 Dec 2026 at Chahaniya, Chandauli near Varanasi. UKC affiliated. Entry ₹1,500, register by 10 Dec. Cat show too!";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dog Show Chandauli & Varanasi 2026 | AUC Grand Dog Show",
    template: "%s | AUC Grand Dog Show 2026",
  },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: ORG_NAME, url: SITE_URL }],
  creator: ORG_NAME,
  publisher: ORG_NAME,
  category: "Pets & Animals",
  alternates: { canonical: "/" },
  icons: { icon: "/images/logo-transparent.png", apple: "/images/logo-transparent.png" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    title: "AUC Grand Dog Show 2026 — Chandauli, Varanasi (U.P.)",
    description: "3rd & 4th All Breed Championship Dog Show — Sunday, 20 December 2026, Chahaniya, Chandauli near Varanasi. UKC affiliated. Register your dog or cat today.",
    images: [{ url: "/images/poster-main.jpeg", alt: "AUC Grand Dog Show 2026 official poster" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AUC Grand Dog Show 2026 — Chandauli, Varanasi",
    description: "All Breed Championship Dog Show · 20 December 2026 · Chahaniya, Chandauli (U.P.)",
    images: ["/images/poster-main.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into these env vars.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Chahaniya, Chandauli, Uttar Pradesh, India",
    "content-language": "en-IN, hi-IN",
  },
};

export const viewport: Viewport = { themeColor: "#0a1633", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} ${devanagari.variable}`} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <JsonLd data={siteJsonLd()} />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}

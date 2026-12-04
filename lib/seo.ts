// SEO settings: keywords, site URL and structured data (schema.org JSON-LD).
// Set NEXT_PUBLIC_SITE_URL to your live domain (e.g. https://aucdogshow.in) before deploying,
// so the sitemap, canonical links and social previews point at the right place.

import type { Metadata } from "next";
import { CAT_SHOW, EVENT, FAQ_GROUPS, JUDGES, TEAM } from "./data";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "AUC Grand Dog Show 2026";
export const ORG_NAME = "Alliance for Universal Care Foundation";

// ---------------------------------------------------------------------------
// Keywords
// ---------------------------------------------------------------------------

/** Brand and event names. */
const BRAND = [
  "AUC Grand Dog Show 2026", "AUC Dog Show", "AUC Foundation", "Alliance for Universal Care Foundation",
  "AUC Championship Dog Show", "3rd & 4th All Breed Championship Dog Show", "AUC Cat Fashion Show", "Rahul Pets",
];

/** Local searches: Chandauli, Varanasi, Purvanchal and nearby districts. */
const LOCAL = [
  "dog show Chandauli", "dog show in Chandauli 2026", "Chandauli dog show", "dog show Chahaniya",
  "dog show Varanasi", "dog show in Varanasi 2026", "Varanasi dog show", "Banaras dog show", "Kashi dog show",
  "dog show Mughalsarai", "dog show Pt. Deen Dayal Upadhyay Nagar", "dog show Sakaldiha", "dog show Saiyadraja",
  "dog show Ghazipur", "dog show Mirzapur", "dog show Jaunpur", "dog show Sonbhadra", "dog show Bhadohi",
  "dog show Azamgarh", "dog show Ballia", "dog show Prayagraj", "dog show Buxar", "dog show Kaimur", "dog show Bihar",
  "dog show Purvanchal", "dog show Uttar Pradesh", "dog show UP 2026", "dog show near me", "dog show near Varanasi",
  "pet show Chandauli", "pet show Varanasi", "pet event Varanasi", "dog competition Varanasi",
  "dog competition Chandauli", "cat show Varanasi", "cat show Chandauli", "Maa Khandwari Devi PG College Chahaniya",
  "dog show December 2026 Uttar Pradesh", "dog show 20 December 2026",
];

/** National and global searches. */
const GLOBAL = [
  "dog show India", "dog show India 2026", "dog show 2026", "upcoming dog show in India", "dog show December 2026",
  "championship dog show", "all breed championship dog show", "all breed dog show India", "UKC dog show",
  "United Kennel Club of India", "UKC championship show", "kennel club dog show India", "dog show registration",
  "dog show entry fee", "how to participate in dog show", "dog show for Indian dogs", "Indian Indie dog show",
  "desi dog show", "pet show India", "pet expo India", "cat fashion show India", "cat show India",
  "best puppy competition", "best grooming competition", "dog handling competition", "dog breed competition",
  "dog show judges India", "dog show trophies", "dog show sponsorship India", "pet stall booking", "kennel stall booking",
  "German Shepherd show India", "Labrador show India", "Golden Retriever show", "Rottweiler show", "Doberman show",
  "English Mastiff show", "Siberian Husky show", "Great Dane show", "Beagle show", "Dalmatian show",
  "animal welfare NGO India", "dog lovers event", "pet lovers event India",
];

/** Hindi searches (Devanagari and Hinglish). */
const HINDI = [
  "डॉग शो", "डॉग शो 2026", "चंदौली डॉग शो", "वाराणसी डॉग शो", "बनारस डॉग शो", "कुत्तों का शो",
  "कुत्ता प्रतियोगिता", "डॉग शो चहनिया", "डॉग शो उत्तर प्रदेश", "पूर्वांचल डॉग शो", "कैट फैशन शो",
  "देसी कुत्ता शो", "डॉग शो रजिस्ट्रेशन", "चैंपियनशिप डॉग शो",
  "kutta show", "kutton ka show", "dog show kab hai", "Chandauli me dog show", "Varanasi me dog show",
];

export const KEYWORDS = [...BRAND, ...LOCAL, ...GLOBAL, ...HINDI];

/** Shared extra keywords per page, merged with a short core set. */
const CORE = ["AUC Grand Dog Show 2026", "dog show Chandauli", "dog show Varanasi", "dog show India 2026"];

type PageSeo = { title: string; description: string; path: string; keywords: string[]; image?: string };

/** Build metadata for an inner page: title, description, keywords, canonical, social cards. */
export function pageMetadata({ title, description, path, keywords, image = "/images/poster-main.jpeg" }: PageSeo): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    // Titles are written to fit Google's ~60-character limit and already carry the brand,
    // so the layout's "%s | AUC Grand Dog Show 2026" template is skipped.
    title: { absolute: title },
    description,
    keywords: [...keywords, ...CORE],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      title,
      description,
      images: [{ url: image, alt: `${title} — ${SITE_NAME}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// ---------------------------------------------------------------------------
// Structured data (JSON-LD) — lets Google show the event date, venue, price and FAQs in results
// ---------------------------------------------------------------------------

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Maa Khandwari Devi P.G. College, Play Ground",
  addressLocality: "Chahaniya, Chandauli",
  addressRegion: "Uttar Pradesh",
  addressCountry: "IN",
};

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: ORG_NAME,
  alternateName: ["AUC Foundation", "AUC"],
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-transparent.png`,
  slogan: EVENT.tagline,
  areaServed: ["Chandauli", "Varanasi", "Uttar Pradesh", "India"],
  contactPoint: TEAM.filter((t) => t.phone).map((t) => ({
    "@type": "ContactPoint",
    name: `${t.name} (${t.role})`,
    telephone: `+91-${t.phone}`,
    contactType: "customer support",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  })),
};

const PLACE = {
  "@type": "Place",
  name: EVENT.venue,
  address: ADDRESS,
};

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ["AUC Dog Show", "Chandauli Dog Show", "AUC Championship Dog Show"],
        inLanguage: ["en-IN", "hi-IN"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Event",
        "@id": `${SITE_URL}/#event`,
        name: `${EVENT.name} — ${EVENT.subtitle}`,
        alternateName: ["AUC Dog Show Chandauli 2026", "Chandauli Dog Show 2026", "Varanasi Dog Show 2026"],
        description:
          "All breed championship dog show affiliated to the United Kennel Club of India, with breed judging, best puppy, best grooming and best handling competitions, plus the AUC Cat Fashion Show. Open to pure breeds, Indian Indie (desi) and mixed-breed dogs.",
        startDate: EVENT.dateISO,
        endDate: "2026-12-20T18:00:00+05:30",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: PLACE,
        image: [
          `${SITE_URL}/images/poster-main.jpeg`,
          `${SITE_URL}/images/poster-landscape-2026.jpg`,
          `${SITE_URL}/images/poster-judges-2026.jpg`,
        ],
        organizer: { "@id": `${SITE_URL}/#organization` },
        performer: JUDGES.map((j) => ({ "@type": "Person", name: j.name, jobTitle: j.role })),
        offers: [
          {
            "@type": "Offer",
            name: "Dog Show Entry (per dog)",
            price: "1500",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            validThrough: "2026-12-10T23:59:00+05:30",
            url: `${SITE_URL}/register`,
          },
          {
            "@type": "Offer",
            name: `${CAT_SHOW.name} Entry (per cat)`,
            price: "1500",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            validThrough: "2026-12-10T23:59:00+05:30",
            url: `${SITE_URL}/register`,
          },
        ],
        inLanguage: ["en-IN", "hi-IN"],
        keywords: "dog show Chandauli, dog show Varanasi, dog show India 2026, UKC championship dog show, cat fashion show",
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

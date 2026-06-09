import type { Metadata } from "next";
import { Anton, Caveat, Inter, Lora } from "next/font/google";
import { site, infos, googleNote } from "@/lib/content";
import "./globals.css";

// Titres display (capitales, type DA). Anton n'a qu'une graisse.
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

// Accent manuscrit (mot signature).
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

// Corps de texte.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Italique décoratif (descriptifs).
const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Grain de folie by Jef – Coffee shop & focaccia à Caen",
    template: "%s · Grain de folie by Jef",
  },
  description:
    "Coffee shop, pâtisserie et focaccia italienne à Caen (12 rue de Bras). Petit-déjeuner, lunch et goûter faits maison, sur place et à emporter. Ouvert du mardi au samedi.",
  keywords: [
    "coffee shop Caen",
    "focaccia Caen",
    "pâtisserie Caen",
    "petit-déjeuner Caen",
    "brunch Caen",
    "café Caen centre-ville",
    "Grain de folie by Jef",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.nom,
    title: "Grain de folie by Jef – Coffee shop & focaccia à Caen",
    description:
      "Café, focaccia et dolce vita faits maison à Caen. Sur place et à emporter, du mardi au samedi.",
    url: "/",
    images: [
      {
        url: "/images/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Focaccia, latte et viennoiserie de Grain de folie by Jef à Caen.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grain de folie by Jef – Coffee shop & focaccia à Caen",
    description: "Café, focaccia et dolce vita faits maison à Caen.",
    images: ["/images/hero-bg.png"],
  },
};

// Données structurées pour le référencement local (commerce de bouche).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.nom,
  description:
    "Coffee shop, pâtisserie et focaccia italienne à Caen. Fait maison, sur place et à emporter.",
  image: `${site.url}/images/hero-bg.png`,
  url: site.url,
  telephone: infos.telephoneLien,
  priceRange: "€€",
  servesCuisine: ["Italienne", "Café", "Pâtisserie"],
  address: {
    "@type": "PostalAddress",
    streetAddress: infos.adresseLigne1,
    postalCode: "14000",
    addressLocality: "Caen",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 49.1825,
    longitude: -0.3635,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: googleNote.note.replace(",", "."),
    reviewCount: 135,
    bestRating: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${anton.variable} ${caveat.variable} ${inter.variable} ${lora.variable}`}
    >
      <body className="min-h-dvh bg-creme text-encre antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

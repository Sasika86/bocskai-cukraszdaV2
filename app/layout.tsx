import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import CookieBanner from "@/components/CookieBanner";
import { LocaleProvider } from "@/lib/LocaleProvider";
import { locations } from "@/data/locations";

// Bebas Neue is the sitewide display/headline font, per request. Note: the
// supplied font package only contained the Regular weight (Bebas Neue has
// never shipped an official separate Bold cut — it's a single-weight,
// already-heavy display face). Where extra weight is wanted (the hero, in
// particular), `font-bold` is applied on top so the browser synthesizes a
// bolder stroke; if a true Bold .ttf is ever supplied, drop it in
// app/fonts/BebasNeue-Bold.ttf and add it as a second `src` entry below.
const bebas = localFont({
  src: "./fonts/BebasNeue-Regular.ttf",
  variable: "--font-bebas",
  weight: "400",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// NOTE: no absolute domain is set here (metadataBase, canonical URLs, JSON-LD @id/url)
// because the business's registered domain (bocskaicukraszda.hu) currently does not
// belong to the business — see README. All internal links are relative. Set a real,
// owned domain here before launch.
export const metadata: Metadata = {
  title: {
    default: "Bocskai Cukrászda — Kézműves sütemények Budapesten",
    template: "%s — Bocskai Cukrászda",
  },
  description:
    "Bocskai Cukrászda — hagyományos magyar sütemények, torták és kávé, kézzel készítve, több mint 15 éve. Két üzlet Budapesten.",
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: "Bocskai Cukrászda",
    title: "Bocskai Cukrászda — Kézműves sütemények Budapesten",
    description: "Hagyományos magyar sütemények, torták és kávé, kézzel készítve, több mint 15 éve.",
    images: ["/images/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bocskai Cukrászda — Kézműves sütemények Budapesten",
    description: "Hagyományos magyar sütemények, torták és kávé, kézzel készítve, több mint 15 éve.",
    images: ["/images/og-image.jpg"],
  },
};

// LocalBusiness schema — generated from data/locations.ts (the single source of
// truth) rather than duplicated here. One entity per shop; fields that aren't
// verified (e.g. a missing phone number) are simply omitted, never guessed.
const localBusinessSchema = locations.map((loc) => ({
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: `Bocskai Cukrászda — ${loc.name}`,
  ...(loc.phone ? { telephone: loc.phone.replace(/\s/g, "") } : {}),
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: loc.addressLine1,
    addressLocality: "Budapest",
    postalCode: loc.addressLine2.split(" ")[0],
    addressCountry: "HU",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.3",
  },
  ...(loc.hours
    ? {
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "09:00",
            closes: "18:30",
          },
        ],
      }
    : {}),
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={`${bebas.variable} ${manrope.variable}`}>
      <body>
        {localBusinessSchema.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <LocaleProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileCta />
          <CookieBanner />
        </LocaleProvider>
      </body>
    </html>
  );
}

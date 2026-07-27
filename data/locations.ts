// Single source of truth for shop data — every page (Locations, Contact,
// Footer, homepage preview, structured data) reads from this file only.
// The business currently operates two shops.
//
// `tag` and `hours` are bilingual (small, closed set of UI labels).
// Addresses are NOT translated — real street names and postal addresses
// stay as-is regardless of language, matching normal practice.

interface Bilingual {
  hu: string;
  en: string;
}

export interface Location {
  slug: string;
  tag: Bilingual;
  name: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  hours: Bilingual | null; // null = not shown publicly
  phone: string | null; // null = not shown publicly
  photo: string; // CSS placeholder class — no storefront photography exists yet
}

export const locations: Location[] = [
  {
    slug: "bocskai-ut",
    tag: { hu: "Főüzlet", en: "Main Shop" },
    name: "Bocskai út",
    addressLine1: "Bocskai út 31.",
    addressLine2: "1113 Budapest",
    fullAddress: "Bocskai út 31, 1113 Budapest, Hungary",
    hours: { hu: "Hétfő–Vasárnap 9:00–18:30", en: "Monday–Sunday 9:00 AM–6:30 PM" },
    phone: "+36 30 855 0328",
    photo: "ph-gallery1",
  },
  {
    slug: "nagymezo",
    tag: { hu: "Belváros", en: "City Center" },
    name: "Nagymező utca",
    addressLine1: "Nagymező utca 16.",
    addressLine2: "1065 Budapest",
    fullAddress: "Nagymező utca 16, 1065 Budapest, Hungary",
    hours: { hu: "Hétfő–Vasárnap 9:00–18:30", en: "Monday–Sunday 9:00 AM–6:30 PM" },
    phone: null,
    photo: "ph-gallery2",
  },
];

export const mainPhone = locations.find((l) => l.phone)?.phone ?? null;

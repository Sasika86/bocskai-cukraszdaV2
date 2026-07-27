export type Locale = "hu" | "en";

export const defaultLocale: Locale = "hu";

/**
 * Scope note: this dictionary covers global UI chrome (navigation, buttons,
 * footer, forms) in both languages. Full page-body English translations are a
 * separate, larger follow-up — see README. Hungarian is the complete, correct
 * default content everywhere in the site.
 */
export const dictionary = {
  hu: {
    nav: {
      about: "Történetünk",
      cakes: "Sütemények",
      menu: "Péksütemény és kávé",
      locations: "Üzleteink",
      contact: "Kapcsolat",
      corporate: "Céges rendelés",
      faq: "GYIK",
      orderCake: "Egyedi torta rendelés",
      home: "Főoldal",
    },
    footer: {
      tagline: "Kézműves sütemények Budapesten, több mint 15 éve.",
      menuTitle: "Menü",
      shopsTitle: "Üzleteink",
      companyTitle: "Cég",
      privacy: "Adatvédelem",
      terms: "Általános Szerződési Feltételek",
      cookies: "Süti beállítások",
      rights: "Minden jog fenntartva.",
    },
    common: {
      callShop: "Hívás",
      orderCake: "Torta rendelés",
      getDirections: "Útvonaltervezés",
      viewAll: "Összes megtekintése",
      seeMenu: "Kínálat megtekintése",
      acceptAll: "Mindet elfogadom",
      essentialOnly: "Csak a szükséges",
      manageSettings: "Beállítások kezelése",
      confirmed: "Megerősített adat",
      unconfirmed: "Megerősítésre vár",
      send: "Üzenet küldése",
      sent: "Üzenet elküldve ✓",
    },
    lang: { switchTo: "English" },
  },
  en: {
    nav: {
      about: "Our Story",
      cakes: "Cakes & Pastries",
      menu: "Pastries & Coffee",
      locations: "Our Shops",
      contact: "Contact",
      corporate: "Corporate Orders",
      faq: "FAQ",
      orderCake: "Order a Custom Cake",
      home: "Home",
    },
    footer: {
      tagline: "Handmade pastries in Budapest, for over 15 years.",
      menuTitle: "Menu",
      shopsTitle: "Our Shops",
      companyTitle: "Company",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Settings",
      rights: "All rights reserved.",
    },
    common: {
      callShop: "Call",
      orderCake: "Order a Cake",
      getDirections: "Get Directions",
      viewAll: "View All",
      seeMenu: "See Menu",
      acceptAll: "Accept All",
      essentialOnly: "Essential Only",
      manageSettings: "Manage Settings",
      confirmed: "Verified",
      unconfirmed: "Pending confirmation",
      send: "Send Message",
      sent: "Message sent ✓",
    },
    lang: { switchTo: "Magyar" },
  },
} as const;

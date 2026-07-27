interface Bilingual {
  hu: string;
  en: string;
}

export interface Faq {
  question: Bilingual;
  answer: Bilingual;
  group: Bilingual;
}

export const faqs: Faq[] = [
  {
    group: { hu: "Rendelés", en: "Ordering" },
    question: { hu: "Hogyan rendelhetek egyedi tortát?", en: "How do I order a custom cake?" },
    answer: {
      hu: "Hívja a kiválasztott üzletünket, vagy írjon nekünk az elérhetőségi oldalon — az alkalmat, a méretet és az ízvilágot közösen egyeztetjük, hogy pontosan azt kapja, amit elképzelt.",
      en: "Call your chosen shop, or write to us on the contact page — we'll work out the occasion, size, and flavor together so you get exactly what you had in mind.",
    },
  },
  {
    group: { hu: "Rendelés", en: "Ordering" },
    question: { hu: "Melyik üzletben kaphatók az egyes termékek?", en: "Which items are available at which shop?" },
    answer: {
      hu: "A kínálat üzletenként kis mértékben eltérhet. A termékoldalakon feltüntetjük, mely üzleteinkben érhető el az adott sütemény.",
      en: "The range varies slightly by shop. Each product page shows exactly which of our shops carries that item.",
    },
  },
  {
    group: { hu: "Nyitvatartás és elérhetőség", en: "Hours & Contact" },
    question: { hu: "Minden nap nyitva vannak?", en: "Are you open every day?" },
    answer: {
      hu: "Mindkét üzletünk minden nap 9:00 és 18:30 között várja a vendégeket. Ünnepnapokon a nyitvatartás eltérhet.",
      en: "Both of our shops welcome guests every day from 9:00 AM to 6:30 PM. Hours may vary on public holidays.",
    },
  },
  {
    group: { hu: "Nyitvatartás és elérhetőség", en: "Hours & Contact" },
    question: { hu: "Hogyan érem el az üzleteket telefonon?", en: "How can I reach the shops by phone?" },
    answer: {
      hu: "Elérhetőségeinket az Üzleteink oldalon gyűjtöttük össze — ha nem találja a keresett üzlet számát, a Bocskai úti üzletünk kollégái szívesen segítenek.",
      en: "You'll find all our contact details on the Our Shops page — if you can't find the number for a specific shop, our colleagues at Bocskai út are happy to help.",
    },
  },
];

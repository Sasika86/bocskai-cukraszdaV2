import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "GYIK",
  description: "Gyakran ismételt kérdések — csak olyan válaszokkal, amelyeket meg tudtunk erősíteni.",
};

// Structured data reflects the site's default/canonical language (hu),
// matching the <html lang="hu"> declaration in the root layout.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question.hu,
    acceptedAnswer: { "@type": "Answer", text: f.answer.hu },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero
        eyebrow={{ hu: "GYIK", en: "FAQ" }}
        title={{ hu: "Gyakori kérdések.", en: "Frequently Asked Questions." }}
        description={{
          hu: "A leggyakoribb kérdések, amiket üzleteinkben hallunk.",
          en: "The questions we hear most often in our shops.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "GYIK", en: "FAQ" } }]}
        light
      />
      <section className="pt-6 pb-24">
        <div className="container-xl max-w-[900px]">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    </>
  );
}

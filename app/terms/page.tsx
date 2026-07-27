import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "ÁSZF",
  description: "Általános Szerződési Feltételek.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow={{ hu: "", en: "" }}
        title={{ hu: "Általános Szerződési Feltételek", en: "Terms of Service" }}
        description={{ hu: "", en: "" }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "ÁSZF", en: "Terms" } }]}
        light
      />
      <div className="container-xl">
        <div className="max-w-[760px] py-5 pb-24">
          <LegalSection titleHu="1. Megrendelések" titleEn="1. Orders">
            <T
              hu="Az egyedi tortarendelések részleteit — árat, elkészítési időt — telefonos egyeztetés során véglegesítjük, mielőtt a munka elkezdődik."
              en="Details of custom cake orders — price, preparation time — are finalized over the phone before work begins."
            />
          </LegalSection>
          <LegalSection titleHu="2. Allergének" titleEn="2. Allergens">
            <T
              hu="Termékeink glutént, tejet és tojást tartalmazhatnak. Az összetevőkről kérjük, közvetlenül az üzletben érdeklődjön pontos tájékoztatásért."
              en="Our products may contain gluten, dairy, and egg. Please ask in-store directly for precise ingredient information."
            />
          </LegalSection>
          <LegalSection titleHu="3. Weboldal használata" titleEn="3. Use of This Website">
            <T
              hu="A weboldalon található tartalom — beleértve a fotókat és a szöveget — a Bocskai Cukrászda tulajdona, és engedély nélkül nem használható fel."
              en="Content on this website — including photos and text — is the property of Bocskai Cukrászda and may not be used without permission."
            />
          </LegalSection>
        </div>
      </div>
    </>
  );
}

function LegalSection({ titleHu, titleEn, children }: { titleHu: string; titleEn: string; children: React.ReactNode }) {
  return (
    <div className="mb-11">
      <h2 className="text-[22px] font-medium mb-3.5">
        <T hu={titleHu} en={titleEn} />
      </h2>
      <div className="text-[14.5px] text-chocolate/68 font-light max-w-[68ch] leading-relaxed">{children}</div>
    </div>
  );
}

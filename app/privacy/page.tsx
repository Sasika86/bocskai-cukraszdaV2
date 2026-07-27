import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "Adatvédelem",
  description: "Adatvédelmi tájékoztató.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow={{ hu: "", en: "" }}
        title={{ hu: "Adatvédelmi tájékoztató", en: "Privacy Policy" }}
        description={{ hu: "", en: "" }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Adatvédelem", en: "Privacy" } }]}
        light
      />
      <div className="container-xl">
        <div className="max-w-[760px] py-5 pb-24">
          <LegalSection titleHu="1. Kik vagyunk" titleEn="1. Who We Are">
            <T
              hu="A Bocskai Cukrászda két üzletet üzemeltet Budapesten. Ez a tájékoztató összefoglalja, milyen személyes adatokat kezelünk, amikor felveszi velünk a kapcsolatot."
              en="Bocskai Cukrászda operates two shops in Budapest. This notice summarizes what personal data we handle when you get in touch with us."
            />
          </LegalSection>
          <LegalSection titleHu="2. Milyen adatokat kezelünk" titleEn="2. What Data We Handle">
            <T
              hu="Ha kapcsolatfelvételi űrlapot tölt ki, a megadott nevet, telefonszámot és üzenetet kezeljük, kizárólag a megkeresés megválaszolása céljából."
              en="If you fill out a contact form, we process the name, phone number, and message you provide, solely to respond to your enquiry."
            />
          </LegalSection>
          <LegalSection titleHu="3. Adatmegosztás" titleEn="3. Data Sharing">
            <T
              hu="Az Ön adatait nem adjuk el, és nem osztjuk meg harmadik féllel, kivéve, ha ezt jogszabály írja elő."
              en="We do not sell your data, and we do not share it with third parties, except where required by law."
            />
          </LegalSection>
          <LegalSection titleHu="4. Kapcsolat" titleEn="4. Contact">
            <T
              hu="Kérdés esetén kérjük, hívja valamelyik üzletünket — elérhetőségeinket az Üzleteink oldalon találja."
              en="If you have questions, please call one of our shops — you'll find our contact details on the Our Shops page."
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

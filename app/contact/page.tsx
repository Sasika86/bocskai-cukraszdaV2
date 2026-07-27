import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import T from "@/components/T";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: "Lépjen kapcsolatba a Bocskai Cukrászdával — hívja valamelyik üzletünket, vagy nézze meg a nyitvatartást.",
};

export default function ContactPage() {
  const phones = locations.filter((l) => l.phone);

  return (
    <section className="bg-espresso text-warm-white pt-[190px] pb-32">
      <div className="container-xl">
        <nav aria-label="Morzsamenü" className="text-xs text-warm-white/55 flex gap-2 mb-8">
          <a href="/" className="text-warm-white/75 hover:text-copper"><T hu="Főoldal" en="Home" /></a> / <span><T hu="Kapcsolat" en="Contact" /></span>
        </nav>
        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          <Reveal>
            <div className="eyebrow">
              <T hu="Kapcsolat" en="Contact" />
            </div>
            <h1 className="mt-3.5 text-[clamp(30px,3.8vw,46px)] font-bold max-w-[14ch]">
              <T hu="Hívjon minket egyenesen." en="Call us directly." />
            </h1>
            <p className="text-warm-white/62 font-light max-w-[42ch] mt-5 mb-9">
              <T
                hu="Egy hívás mindig gyorsabb, mint egy üzenet — hívja bátran a legközelebbi üzletünket, kollégáink szívesen segítenek."
                en="A call is always faster than a message — feel free to call your nearest shop, our colleagues are happy to help."
              />
            </p>
            <div className="flex flex-col gap-4.5">
              {phones.map((loc) => (
                <ContactLink
                  key={loc.slug}
                  labelHu={`${loc.name} üzlet`}
                  labelEn={`${loc.name} Shop`}
                  value={loc.phone!}
                  href={`tel:${loc.phone!.replace(/\s/g, "")}`}
                />
              ))}
              <ContactLink
                labelHu="Minden üzlet"
                labelEn="All Locations"
                valueHu="Nyitvatartás és térkép →"
                valueEn="Hours & Map →"
                href="/locations"
              />
            </div>
          </Reveal>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  labelHu,
  labelEn,
  value,
  valueHu,
  valueEn,
  href,
}: {
  labelHu: string;
  labelEn: string;
  value?: string;
  valueHu?: string;
  valueEn?: string;
  href: string;
}) {
  return (
    <a href={href} className="flex justify-between border-b border-white/20 pb-3.5 text-[15px]">
      <span><T hu={labelHu} en={labelEn} /></span>
      <span>{value ?? <T hu={valueHu!} en={valueEn!} />}</span>
    </a>
  );
}

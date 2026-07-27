import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import T from "@/components/T";
import { locations, mainPhone } from "@/data/locations";

export const metadata: Metadata = {
  title: "Üzleteink",
  description: "A Bocskai Cukrászda két üzlete Budapesten — címek, nyitvatartás és térkép.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Üzleteink", en: "Our Shops" }}
        title={{ hu: "Két üzlet, a belvárosban és Újbudán.", en: "Two shops, in the city center and Újbuda." }}
        description={{
          hu: "Válassza ki a legközelebbit, és térjen be egy kávéra vagy egy szelet süteményre.",
          en: "Pick whichever is closest, and stop by for a coffee or a slice of cake.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Üzleteink", en: "Our Shops" } }]}
      />
      <section className="pt-8 pb-16">
        <div className="container-xl">
          {locations.map((loc, i) => (
            <Reveal key={loc.slug} delay={i * 0.04}>
              <div className="grid md:grid-cols-2 gap-14 md:gap-20 py-24 border-b border-chocolate/10 items-center">
                <div className={`group relative rounded-[3px] overflow-hidden aspect-[16/11] ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <iframe
                    title={`Térkép — ${loc.name}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(loc.fullAddress)}&output=embed`}
                    className="w-full h-full border-0 grayscale-[35%] group-hover:grayscale-0 transition-all duration-700 ease-signature"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div>
                  <span className="eyebrow">
                    <T hu={loc.tag.hu} en={loc.tag.en} />
                  </span>
                  <h2 className="text-display-2 font-bold mt-3 mb-3">{loc.name}</h2>
                  <p className="text-chocolate/60 text-[15px] leading-relaxed">
                    {loc.addressLine1}
                    <br />
                    {loc.addressLine2}
                  </p>
                  {loc.hours && (
                    <div className="my-7">
                      <div className="text-[11.5px] text-chocolate/45 uppercase tracking-[0.1em] mb-2">
                        <T hu="Nyitvatartás" en="Opening Hours" />
                      </div>
                      <div className="text-[15px]">
                        <T hu={loc.hours.hu} en={loc.hours.en} />
                      </div>
                    </div>
                  )}
                  <div className="flex gap-3 flex-wrap mt-8">
                    <Magnetic strength={0.15}>
                      <a href={`tel:${(loc.phone ?? mainPhone ?? "").replace(/\s/g, "")}`} className="btn btn-outline-dark">
                        {loc.phone ?? mainPhone}
                      </a>
                    </Magnetic>
                    <Magnetic strength={0.15}>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(loc.fullAddress)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark"
                      >
                        <T hu="Útvonaltervezés →" en="Get Directions →" />
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

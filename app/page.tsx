import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Stitch from "@/components/Stitch";
import Hero from "@/components/Hero";
import Magnetic from "@/components/Magnetic";
import T from "@/components/T";
import { hasHeroVideo } from "@/lib/media";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: "Főoldal",
  description:
    "Bocskai Cukrászda — hagyományos magyar sütemények és kávé, kézzel készítve, több mint 15 éve. Két üzlet Budapesten.",
};

export default function HomePage() {
  return (
    <>
      <Hero hasVideo={hasHeroVideo()} />

      <Stitch />

      {/* ================= ABOUT SNIPPET ================= */}
      <section className="py-36 md:py-[168px] bg-espresso text-warm-white overflow-hidden">
        <div className="container-xl">
          <Reveal mask>
            <div className="max-w-[760px]">
              <div className="eyebrow mb-5">
                <T hu="Rólunk" en="About Us" />
              </div>
              <h2 className="text-display-2 font-bold mb-8">
                <T hu="Több mint 15 éve ugyanaz az elv." en="The same principle, for over 15 years." />
              </h2>
              <p className="text-warm-white/62 font-light text-[16.5px] mb-8 max-w-[58ch]">
                <T
                  hu="A Bocskai Cukrászda a saját elmondása szerint már több mint 15 éve van jelen — hagyományos, ugyanakkor könnyű, modern ízekkel igyekszünk kiszolgálni a vendégeinket, két üzletünkben Budapesten."
                  en="Bocskai Cukrászda has been around for over 15 years — we serve our guests with traditional yet light, modern flavors, in two shops across Budapest."
                />
              </p>
              <Magnetic strength={0.2}>
                <Link
                  href="/about"
                  className="text-sm font-semibold border-b border-copper pb-1 inline-flex items-center gap-2 group"
                >
                  <T hu="Történetünk" en="Our Story" />
                  <span className="transition-transform duration-500 ease-signature group-hover:translate-x-1.5">→</span>
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      <Stitch dark />

      {/* ================= GOOGLE RATING ================= */}
      <section className="py-28 bg-linen">
        <div className="container-xl">
          <Reveal>
            <div className="flex items-center gap-8 flex-wrap">
              <div className="font-display font-bold tracking-wide text-[88px] leading-none">4,3</div>
              <div>
                <div className="text-copper text-2xl tracking-[4px] mb-1.5">★★★★☆</div>
                <div className="text-sm text-chocolate/55 max-w-[40ch]">
                  <T hu="Vendégeink Google-értékelése — köszönjük a bizalmat." en="Our guests' Google rating — thank you for your trust." />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Stitch />

      {/* ================= LOCATIONS PREVIEW ================= */}
      <section className="py-36 md:py-[168px]">
        <div className="container-xl">
          <Reveal>
            <div className="flex justify-between items-end gap-10 mb-20 flex-col md:flex-row items-start">
              <div>
                <div className="eyebrow mb-4">
                  <T hu="Üzleteink" en="Our Shops" />
                </div>
                <h2 className="text-display-2 font-bold max-w-[13ch]">
                  <T hu="Két üzlet, egy elv." en="Two shops, one standard." />
                </h2>
              </div>
              <Magnetic strength={0.2}>
                <Link href="/locations" className="btn btn-outline-dark">
                  <T hu="Összes üzlet" en="All Locations" />
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-chocolate/10 max-w-4xl mx-auto">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href="/locations"
                className="group bg-warm-white p-10 transition-colors duration-500 hover:bg-cream relative overflow-hidden"
              >
                <span className="eyebrow inline-block mb-4">
                  <T hu={loc.tag.hu} en={loc.tag.en} />
                </span>
                <h3 className="text-2xl font-display font-normal mb-3">{loc.name}</h3>
                <p className="text-sm text-chocolate/60 mb-2 leading-relaxed">
                  {loc.addressLine1}
                  <br />
                  {loc.addressLine2}
                </p>
                {loc.hours && (
                  <div className="text-[13px] text-chocolate/50 mb-5">
                    <T hu={loc.hours.hu} en={loc.hours.en} />
                  </div>
                )}
                <span className="text-[13px] font-semibold inline-flex items-center gap-1.5 text-copper">
                  <T hu="Útvonaltervezés" en="Get Directions" />
                  <span className="transition-transform duration-500 ease-signature group-hover:translate-x-1.5">→</span>
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="py-36 md:py-[168px] bg-cream text-center">
        <div className="container-xl">
          <Reveal>
            <h2 className="text-display-2 max-w-[18ch] mx-auto mb-9">
              <T hu="Nézze meg, melyik üzletünk van a legközelebb." en="See which of our shops is closest to you." />
            </h2>
            <Magnetic>
              <Link href="/locations" className="btn btn-dark">
                <T hu="Üzleteink megtekintése" en="View Our Shops" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}

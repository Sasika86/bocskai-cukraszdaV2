import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import Stitch from "@/components/Stitch";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "Történetünk",
  description: "Több mint 15 éve készítjük ugyanazzal a türelemmel a süteményeinket — két üzletünkben Budapesten.",
};

const values = [
  {
    title: { hu: "Kézzel készítve", en: "Handmade" },
    text: {
      hu: "Minden krém, minden töltelék kézi munka — nem gyártósoron készül.",
      en: "Every cream, every filling is handmade — never off a production line.",
    },
  },
  {
    title: { hu: "Két üzlet, egy elv", en: "Two shops, one standard" },
    text: {
      hu: "Melyiket is válassza, ugyanazt a minőséget kapja, nap mint nap.",
      en: "Whichever you choose, you get the same quality, every single day.",
    },
  },
  {
    title: { hu: "Elérhető áron", en: "Affordable" },
    text: {
      hu: "A jó sütemény nem luxus — nálunk sosem volt az.",
      en: "A good pastry shouldn't be a luxury — it never has been here.",
    },
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Rólunk", en: "About Us" }}
        title={{ hu: "Türelem, amit nem lehet siettetni.", en: "Patience that can't be rushed." }}
        description={{
          hu: "Több mint 15 éve ugyanazt keressük: azt a pillanatot, amikor egy falat sütemény visszaad valamit a napból.",
          en: "For over 15 years we've been after the same thing: the moment a single bite gives something back to your day.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Történetünk", en: "Our Story" } }]}
      />

      <section className="py-32 md:py-40">
        <div className="container-xl grid md:grid-cols-2 gap-20 items-center">
          <Reveal blur className="relative aspect-[5/6] rounded-[3px] overflow-hidden ph-noise ph-family" />
          <Reveal>
            <div className="eyebrow mb-3.5">
              <T hu="Amióta emlékszünk rá" en="For as long as we can remember" />
            </div>
            <h2 className="text-display-2 max-w-[14ch] mb-5">
              <T hu="Több mint 15 éve, ugyanazzal a gondossággal." en="Over 15 years, with the same care." />
            </h2>
            <p className="text-chocolate/65 font-light max-w-[48ch] mb-4">
              <T
                hu="A Bocskai Cukrászda két üzlettel van jelen Budapesten — mindkettőben ugyanaz a cél vezet minket: hagyományos, kézzel készített sütemények, amelyek nem bonyolultak, csak jók."
                en="Bocskai Cukrászda runs two shops in Budapest — both driven by the same goal: traditional, handmade pastries that aren't complicated, just good."
              />
            </p>
            <p className="text-chocolate/65 font-light max-w-[48ch]">
              <T
                hu="Nem a legújabb trendeket követjük, hanem azt, ami mindig működött: friss alapanyag, kézzel töltött krém, és annyi idő, amennyit egy jó sütemény megérdemel."
                en="We don't chase the latest trends — we stick to what's always worked: fresh ingredients, hand-piped cream, and as much time as a good pastry deserves."
              />
            </p>
          </Reveal>
        </div>
      </section>

      <Stitch />

      <section className="py-32 md:py-40 bg-espresso text-warm-white">
        <div className="container-xl">
          <Reveal>
            <div className="mb-14 max-w-[720px] mx-auto text-center">
              <div className="eyebrow">
                <T hu="Amiben hiszünk" en="What We Believe In" />
              </div>
              <h2 className="mt-3.5 text-display-2">
                <T hu="Nem a legtöbbet, hanem a legjobbat." en="Not the most — the best." />
              </h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title.hu} delay={i * 0.06}>
                <div className="p-8 border border-white/10 rounded-[3px] h-full text-center">
                  <h3 className="text-xl font-normal mb-2.5">
                    <T hu={v.title.hu} en={v.title.en} />
                  </h3>
                  <p className="text-warm-white/60 text-sm font-light">
                    <T hu={v.text.hu} en={v.text.en} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Stitch dark />

      <section className="py-32 md:py-40 text-center bg-cream">
        <div className="container-xl">
          <Reveal>
            <h2 className="text-display-2 max-w-[22ch] mx-auto mb-6">
              <T
                hu="A legjobb módja megismerni minket: betérni valamelyik üzletünkbe."
                en="The best way to get to know us: stop by one of our shops."
              />
            </h2>
            <Link href="/locations" className="btn btn-dark">
              <T hu="Üzleteink megtekintése" en="View Our Shops" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

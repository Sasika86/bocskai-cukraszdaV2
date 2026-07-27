import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import Stitch from "@/components/Stitch";
import T from "@/components/T";
import { getProductsByCategory } from "@/data/cakes";

export const metadata: Metadata = {
  title: "Sütemények",
  description: "Édes és sós sütemények valódi nevekkel és árakkal, a cukrászda élő rendelési kínálata alapján.",
};

export default function CakesPage() {
  const sweet = getProductsByCategory("sweet");
  const savory = getProductsByCategory("savory");

  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Sütemények", en: "Cakes & Pastries" }}
        title={{ hu: "A teljes kínálatunk, egy helyen.", en: "Our full range, in one place." }}
        description={{
          hu: "Kézzel töltött krémek, ropogós tészta, hagyományos ízek — böngésszen a teljes kínálatunkban.",
          en: "Hand-piped creams, crisp pastry, traditional flavors — browse our full range.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Sütemények", en: "Cakes & Pastries" } }]}
      />

      <section className="py-24 md:py-28">
        <div className="container-xl">
          <div className="mb-24">
            <Reveal>
              <div className="flex justify-between items-end mb-9">
                <h2 className="text-[28px] font-normal">
                  <T hu="Édes sütemények" en="Sweet Pastries" />
                </h2>
              </div>
            </Reveal>
            <Reveal>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {sweet.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="flex justify-between items-end mb-9">
                <h2 className="text-[28px] font-normal">
                  <T hu="Sós sütemények" en="Savory Pastries" />
                </h2>
              </div>
            </Reveal>
            <Reveal>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {savory.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Stitch />

      <section className="py-28 md:py-32 bg-cream">
        <div className="container-xl max-w-[700px] text-center">
          <Reveal>
            <div className="eyebrow mb-4">
              <T hu="Egyedi torta" en="Custom Cakes" />
            </div>
            <h2 className="text-display-2 mb-5">
              <T hu="Alkalmi vagy forma tortát is vállalunk." en="We also make occasion and shaped cakes." />
            </h2>
            <p className="text-chocolate/62 font-light mb-2">
              <T
                hu="Meséljen az alkalomról, mi pedig megtervezzük hozzá a tökéletes tortát."
                en="Tell us about the occasion, and we'll design the perfect cake for it."
              />
            </p>
            <a href="/contact" className="btn btn-dark mt-6">
              <T hu="Érdeklődés egyedi tortáról" en="Ask About a Custom Cake" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import Stitch from "@/components/Stitch";
import ProductCard from "@/components/ProductCard";
import T from "@/components/T";
import { getProductsByCategory } from "@/data/cakes";

export const metadata: Metadata = {
  title: "Péksütemény és kávé",
  description: "Sós sütemények és kávékülönlegességek — valódi nevek és árak a cukrászda élő rendelési kínálatából.",
};

export default function MenuPage() {
  const savory = getProductsByCategory("savory");
  const coffee = getProductsByCategory("coffee");

  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Napi kínálat", en: "Daily Menu" }}
        title={{ hu: "Sós sütemények és kávé.", en: "Savory Pastries & Coffee." }}
        description={{
          hu: "Sós sütemények és kávékülönlegességek, amiket érdemes kipróbálni egy csendes délelőttön.",
          en: "Savory pastries and coffee specialties worth trying on a quiet morning.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Péksütemény és kávé", en: "Pastries & Coffee" } }]}
      />

      <section className="py-28 md:py-32">
        <div className="container-xl">
          <Reveal>
            <div className="mb-14">
              <div className="eyebrow mb-3.5">
                <T hu="Kávék" en="Coffee" />
              </div>
              <h2 className="text-display-2">
                <T hu="Caffe Dieme kávékülönlegességek." en="Caffe Dieme coffee specialties." />
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {coffee.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Stitch />

      <section className="py-28 md:py-32 bg-cream">
        <div className="container-xl">
          <Reveal>
            <div className="mb-14">
              <div className="eyebrow mb-3.5">
                <T hu="Sós sütemények" en="Savory Pastries" />
              </div>
              <h2 className="text-display-2">
                <T hu="Pogácsa és sós tészta." en="Scones & Savory Pastry." />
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
      </section>
    </>
  );
}

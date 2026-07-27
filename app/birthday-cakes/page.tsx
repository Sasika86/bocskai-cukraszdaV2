import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import Stitch from "@/components/Stitch";
import ProductCard from "@/components/ProductCard";
import T from "@/components/T";
import { getProductsByCategory } from "@/data/cakes";

export const metadata: Metadata = {
  title: "Születésnapi torták",
  description: "Egyedi születésnapi torta, amit közösen tervezünk meg — hívjon minket, és elkezdjük az egyeztetést.",
};

export default function BirthdayCakesPage() {
  const sweet = getProductsByCategory("sweet");

  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Születésnapi torták", en: "Birthday Cakes" }}
        title={{ hu: "Egy torta, ami az övé.", en: "A cake that's truly theirs." }}
        description={{
          hu: "Íz, forma, felirat — közösen tervezzük meg, hogy pontosan azt a pillanatot kapja, amire készül.",
          en: "Flavor, shape, message — we'll design it together so you get exactly the moment you're planning for.",
        }}
        crumbs={[
          { href: "/", label: { hu: "Főoldal", en: "Home" } },
          { href: "/cakes", label: { hu: "Sütemények", en: "Cakes & Pastries" } },
          { label: { hu: "Születésnapi torták", en: "Birthday Cakes" } },
        ]}
      >
        <div className="mt-8">
          <Link href="/contact" className="btn btn-primary">
            <T hu="Torta tervezése" en="Design a Cake" />
          </Link>
        </div>
      </PageHero>

      <Stitch />

      <section className="py-32 md:py-40">
        <div className="container-xl">
          <Reveal>
            <div className="mb-14 max-w-[640px]">
              <div className="eyebrow mb-3.5">
                <T hu="Inspiráció" en="Inspiration" />
              </div>
              <h2 className="text-display-2">
                <T hu="Kedvelt ízeink, amikből választhat." en="Our favorite flavors to choose from." />
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {sweet.slice(0, 6).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

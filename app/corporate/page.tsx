import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import T from "@/components/T";
import { getProductsByCategory } from "@/data/cakes";

export const metadata: Metadata = {
  title: "Céges rendelés",
  description: "Süteményes tálak és megrendelések irodáknak, eseményekhez.",
};

export default function CorporatePage() {
  const sweet = getProductsByCategory("sweet").slice(0, 3);

  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Céges rendelés", en: "Corporate Orders" }}
        title={{ hu: "Süteményes tálak csapatoknak.", en: "Pastry platters for teams." }}
        description={{
          hu: "Édes és sós válogatás értekezletekre, céges eseményekre — mennyiséget és időpontot közösen egyeztetünk.",
          en: "A sweet and savory selection for meetings and company events — we'll work out quantity and timing together.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Céges rendelés", en: "Corporate Orders" } }]}
      >
        <div className="mt-8">
          <Link href="/contact" className="btn btn-primary">
            <T hu="Árajánlat kérése" en="Request a Quote" />
          </Link>
        </div>
      </PageHero>

      <section className="py-28 md:py-32">
        <div className="container-xl">
          <Reveal>
            <div className="mb-14">
              <div className="eyebrow mb-3.5">
                <T hu="Ízelítő" en="A Taste" />
              </div>
              <h2 className="text-display-2">
                <T hu="Amiből a tálakat összeállíthatjuk." en="What we can build your platter from." />
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sweet.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

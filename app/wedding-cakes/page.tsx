import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import Reveal from "@/components/Reveal";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "Esküvői torták",
  description: "Egyedi esküvői torta, amit személyesen tervezünk meg Önnel.",
};

export default function WeddingCakesPage() {
  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Esküvői torták", en: "Wedding Cakes" }}
        title={{ hu: "Egy torta, ami a napjukhoz illik.", en: "A cake that fits your day." }}
        description={{
          hu: "Az esküvői torta a nap egyik legszemélyesebb részlete — ezért minden ilyen megrendelést személyesen, egyeztetve tervezünk meg.",
          en: "The wedding cake is one of the most personal details of the day — that's why every order like this is designed together, in person.",
        }}
        crumbs={[
          { href: "/", label: { hu: "Főoldal", en: "Home" } },
          { href: "/cakes", label: { hu: "Sütemények", en: "Cakes & Pastries" } },
          { label: { hu: "Esküvői torták", en: "Wedding Cakes" } },
        ]}
      >
        <div className="mt-8">
          <Link href="/contact" className="btn btn-primary">
            <T hu="Kapcsolatfelvétel" en="Get in Touch" />
          </Link>
        </div>
      </PageHero>

      <section className="py-32 md:py-40">
        <div className="container-xl max-w-[700px] text-center">
          <Reveal>
            <p className="text-chocolate/65 font-light mb-4">
              <T
                hu="Meséljen a napjukról — a vendégek létszámáról, a hangulatról, amit szeretnének —, és mi javaslatot teszünk az ízekre és a formára. Minden részletet személyesen egyeztetünk, hogy a torta tényleg az övék legyen."
                en="Tell us about your day — the guest count, the mood you're after — and we'll suggest flavors and shapes. Every detail is worked out in person, so the cake is truly yours."
              />
            </p>
            <Link href="/contact" className="btn btn-dark mt-4">
              <T hu="Beszéljünk róla" en="Let's Talk" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

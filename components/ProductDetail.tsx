"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/cakes";
import { locations } from "@/data/locations";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { useLocale } from "@/lib/LocaleProvider";

function formatForint(n: number) {
  return n.toLocaleString("hu-HU") + " Ft";
}

const categoryLabel: Record<Product["category"], { hu: string; en: string }> = {
  sweet: { hu: "Édes sütemény", en: "Sweet Pastry" },
  savory: { hu: "Sós sütemény", en: "Savory Pastry" },
  coffee: { hu: "Kávékülönlegesség", en: "Coffee Specialty" },
};

export default function ProductDetail({ product }: { product: Product }) {
  const { locale } = useLocale();
  const availableAt = locations.filter((l) => product.locations.includes(l.slug));
  const callable = availableAt.find((l) => l.phone);

  return (
    <div className="container-xl">
      <div className="grid md:grid-cols-2 gap-16 md:gap-[88px] py-16 md:py-20">
        <Reveal blur>
          <div className={`relative aspect-[4/5] rounded-[3px] overflow-hidden ${!product.image ? `ph-noise ${product.photo}` : ""}`}>
            {product.image && (
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="eyebrow mb-4">
            {categoryLabel[product.category][locale]}
            {product.popular ? (locale === "hu" ? " · Kedvelt" : " · Popular") : ""}
          </div>
          <h1 className="text-display-2 font-bold mb-4">{product.name}</h1>
          <div className="font-display font-bold tracking-wide text-[32px] text-copper mb-9">{formatForint(product.price)}</div>

          <div className="mb-8">
            <label className="block text-xs tracking-[0.1em] uppercase text-chocolate/50 mb-3.5 font-semibold">
              {locale === "hu" ? "Elérhető üzletek" : "Available At"}
            </label>
            <div className="flex flex-wrap gap-2.5">
              {availableAt.map((loc) => (
                <span key={loc.slug} className="px-4 py-2.5 border border-chocolate/20 rounded-[2px] text-[13.5px]">
                  {loc.name}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-8 p-5 border border-chocolate/15 rounded-[2px] bg-cream/60">
            <p className="text-[13.5px] text-chocolate/62 leading-relaxed">
              {locale === "hu"
                ? "Összetevőkről és allergénekről kollégáink szívesen adnak személyre szabott tájékoztatást az üzletben."
                : "Our colleagues are happy to give you personalized information about ingredients and allergens in-store."}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Magnetic strength={0.12}>
              <Link href="/contact" className="btn btn-dark w-full justify-center">
                {locale === "hu" ? "Rendelés / érdeklődés" : "Order / Enquire"}
              </Link>
            </Magnetic>
            {callable && (
              <a href={`tel:${callable.phone!.replace(/\s/g, "")}`} className="btn btn-outline-dark w-full justify-center">
                {locale === "hu" ? "Hívás" : "Call"}: {callable.phone}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

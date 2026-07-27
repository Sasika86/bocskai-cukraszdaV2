"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/cakes";
import { useLocale } from "@/lib/LocaleProvider";

function formatForint(n: number) {
  return n.toLocaleString("hu-HU") + " Ft";
}

export default function ProductCard({ product }: { product: Product }) {
  const { locale } = useLocale();
  return (
    <Link
      href={`/cakes/${product.slug}`}
      className="group block"
      aria-label={locale === "hu" ? `${product.name} megtekintése` : `View ${product.name}`}
    >
      <div className={`relative aspect-[3/4] rounded-[3px] overflow-hidden mb-5 ${!product.image ? `ph-noise ${product.photo}` : ""}`}>
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 300px"
            className="object-cover scale-100 group-hover:scale-[1.08] transition-transform duration-[1200ms] ease-signature"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {product.popular && (
          <span className="absolute left-3.5 top-3.5 text-[10px] tracking-[0.1em] uppercase bg-warm-white text-espresso px-2.5 py-1.5 rounded-full font-semibold">
            {locale === "hu" ? "Kedvelt" : "Popular"}
          </span>
        )}

        <div className="absolute right-3.5 top-3.5 w-9 h-9 rounded-full bg-warm-white/95 backdrop-blur flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-signature">
          <ArrowUpRight size={17} className="text-espresso" />
        </div>
      </div>
      <h3 className="text-[17.5px] font-medium mb-1.5 leading-snug">{product.name}</h3>
      <div className="text-copper font-semibold text-sm">{formatForint(product.price)}</div>
    </Link>
  );
}

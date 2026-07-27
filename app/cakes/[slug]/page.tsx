import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProductBySlug } from "@/data/cakes";
import Reveal from "@/components/Reveal";
import Stitch from "@/components/Stitch";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import T from "@/components/T";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return { title: product.name };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <div className="container-xl pt-[120px]">
        <nav aria-label="Morzsamenü" className="text-xs text-chocolate/55 flex gap-2 items-center">
          <Link href="/" className="hover:text-copper"><T hu="Főoldal" en="Home" /></Link> /
          <Link href="/cakes" className="hover:text-copper"><T hu="Sütemények" en="Cakes & Pastries" /></Link> /
          <span>{product.name}</span>
        </nav>
      </div>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <>
          <Stitch />
          <section className="py-28 md:py-32">
            <div className="container-xl">
              <Reveal>
                <h2 className="text-[28px] font-normal mb-9">
                  <T hu="Ezt is szeretheti" en="You Might Also Like" />
                </h2>
              </Reveal>
              <Reveal>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {related.map((r) => (
                    <ProductCard key={r.slug} product={r} />
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
        </>
      )}
    </>
  );
}

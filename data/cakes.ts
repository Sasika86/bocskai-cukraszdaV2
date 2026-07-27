// Product names and prices reflect the current in-store range. See TODO.md
// for the maintenance note on keeping this list in sync with the till/POS.

export type ProductCategory = "sweet" | "savory" | "coffee";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number; // HUF
  photo: string; // CSS placeholder class — used only when no real `image` exists
  image?: string; // real product photograph, when available
  popular?: boolean; // marked "Popular" on the source listing
  locations: string[]; // location slugs where this item is confirmed available
}

export const products: Product[] = [
  // Édes sütemények — confirmed at both Bocskai út and Nagymező
  { slug: "malnas-turotorta", name: "Málnás túrótorta", category: "sweet", price: 995, photo: "ph-dobos", image: "/images/products/malnas-turotorta.png", locations: ["bocskai-ut", "nagymezo"] },
  { slug: "francia-kremes", name: "Francia krémes", category: "sweet", price: 785, photo: "ph-eszterhazy", image: "/images/products/francia-kremes.png", popular: true, locations: ["bocskai-ut", "nagymezo"] },
  { slug: "gesztenyes-kremes", name: "Gesztenyés krémes", category: "sweet", price: 885, photo: "ph-ingredients", image: "/images/products/gesztenyes-kremes.png", locations: ["bocskai-ut", "nagymezo"] },
  { slug: "puncstorta-szelet", name: "Puncstorta szelet", category: "sweet", price: 995, photo: "ph-gallery2", image: "/images/products/puncstorta-szelet.png", locations: ["bocskai-ut", "nagymezo"] },
  { slug: "vanilias-hokifli", name: "Vaníliás hókifli", category: "sweet", price: 950, photo: "ph-gallery5", image: "/images/products/vanilias-hokifli.png", locations: ["bocskai-ut", "nagymezo"] },
  { slug: "bocskai-csoki-torta", name: "Bocskai csoki torta", category: "sweet", price: 895, photo: "ph-rakoczi", image: "/images/products/bocskai-csoki-torta.png", locations: ["bocskai-ut", "nagymezo"] },
  { slug: "ludlab-desszert", name: "Lúdláb desszert", category: "sweet", price: 895, photo: "ph-gallery6", image: "/images/products/ludlab-desszert.png", popular: true, locations: ["nagymezo"] },
  { slug: "bocskai-ischler", name: "Bocskai ischler", category: "sweet", price: 785, photo: "ph-family", image: "/images/products/bocskai-ischler.png", locations: ["nagymezo"] },
  { slug: "piramis", name: "Piramis", category: "sweet", price: 895, photo: "ph-hands", image: "/images/products/piramis.png", locations: ["nagymezo"] },
  { slug: "turo-rudi", name: "Túró rudi", category: "sweet", price: 895, photo: "ph-icecream", image: "/images/products/turo-rudi.png", locations: ["nagymezo"] },
  { slug: "bocskai-szilvas", name: "Bocskai szilvás", category: "sweet", price: 995, photo: "ph-wedding", image: "/images/products/bocskai-szilvas.png", locations: ["nagymezo"] },

  { slug: "sajtos-pogacsa", name: "Sajtos pogácsa", category: "savory", price: 795, photo: "ph-gallery1", image: "/images/products/sajtos-pogacsa.png", locations: ["nagymezo"] },
  { slug: "tokmagos-pogacsa", name: "Tökmagos pogácsa", category: "savory", price: 795, photo: "ph-family", image: "/images/products/tokmagos-pogacsa.png", locations: ["nagymezo"] },
  { slug: "hazi-sos-perec", name: '"Házi" sós perec', category: "savory", price: 895, photo: "ph-hands", image: "/images/products/hazi-sos-perec.png", locations: ["nagymezo"] },

  { slug: "presso-kave", name: "Caffe Dieme – Presso kávé", category: "coffee", price: 595, photo: "ph-coffee", image: "/images/products/presso-kave.png", locations: ["bocskai-ut"] },
  { slug: "jeges-kave", name: "Caffe Dieme – Jeges kávé", category: "coffee", price: 995, photo: "ph-gallery2", image: "/images/products/jeges-kave.png", locations: ["bocskai-ut"] },
  { slug: "cappuccino", name: "Caffe Dieme – Cappuccino", category: "coffee", price: 795, photo: "ph-gallery4", image: "/images/products/cappuccino.png", locations: ["bocskai-ut"] },
];

export const getProductsByCategory = (category: ProductCategory) =>
  products.filter((p) => p.category === category);

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

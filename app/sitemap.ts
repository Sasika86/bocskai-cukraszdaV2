import type { MetadataRoute } from "next";
import { products } from "@/data/cakes";

// No domain is hardcoded here — see README for why (the business's registered
// domain currently doesn't belong to it). Set NEXT_PUBLIC_SITE_URL once a real,
// owned domain is decided; until then this falls back to a relative-safe stub
// so the file is at least structurally correct and ready to go live.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const staticRoutes = [
  "",
  "/about",
  "/cakes",
  "/birthday-cakes",
  "/wedding-cakes",
  "/configurator",
  "/menu",
  "/locations",
  "/corporate",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const productEntries = products.map((p) => ({
    url: `${BASE_URL}/cakes/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...productEntries];
}

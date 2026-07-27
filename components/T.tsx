"use client";

import { useLocale } from "@/lib/LocaleProvider";

interface TProps {
  hu: string;
  en: string;
}

/**
 * Inline bilingual text swap. Server Components (pages that export
 * `metadata`, which requires staying server-rendered) can still render this
 * as a child and pass plain string props — that's supported — which lets
 * per-page body copy react to the language toggle without restructuring
 * every page into a client component.
 */
export default function T({ hu, en }: TProps) {
  const { locale } = useLocale();
  return <>{locale === "hu" ? hu : en}</>;
}

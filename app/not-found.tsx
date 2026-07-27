"use client";

import Link from "next/link";
import { useLocale } from "@/lib/LocaleProvider";

export default function NotFound() {
  const { locale } = useLocale();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-32">
      <div className="font-display font-bold tracking-wide italic text-[clamp(80px,16vw,180px)] text-linen leading-none">404</div>
      <h1 className="text-[28px] font-medium mt-3 mb-3.5">
        {locale === "hu" ? "Ez az oldal nincs a pulton." : "This page isn't on the counter."}
      </h1>
      <p className="text-chocolate/60 max-w-[44ch] mb-8 font-light">
        {locale === "hu"
          ? "A keresett oldal nem található. Lehet, hogy elköltözött, vagy a link hibás."
          : "The page you're looking for couldn't be found. It may have moved, or the link may be broken."}
      </p>
      <Link href="/" className="btn btn-dark">
        {locale === "hu" ? "Vissza a főoldalra" : "Back to Home"}
      </Link>
    </div>
  );
}

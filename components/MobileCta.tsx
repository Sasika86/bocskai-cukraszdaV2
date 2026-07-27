"use client";

import Link from "next/link";
import { useLocale } from "@/lib/LocaleProvider";
import { mainPhone } from "@/data/locations";

export default function MobileCta() {
  const { t } = useLocale();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[90] flex items-center justify-between gap-3 bg-warm-white/96 backdrop-blur-md px-5 py-3.5 shadow-[0_-1px_0_rgba(51,35,26,0.08)]">
      {mainPhone ? (
        <a href={`tel:${mainPhone.replace(/\s/g, "")}`} className="btn btn-outline-dark flex-1 justify-center text-xs">
          {t.common.callShop}
        </a>
      ) : (
        <Link href="/locations" className="btn btn-outline-dark flex-1 justify-center text-xs">
          {t.common.callShop}
        </Link>
      )}
      <Link href="/contact" className="btn btn-dark flex-1 justify-center text-xs">
        {t.common.orderCake}
      </Link>
    </div>
  );
}

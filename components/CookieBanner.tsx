"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleProvider";

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);
  const { t, locale } = useLocale();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 0.8, 0.24, 1] }}
          className="fixed bottom-6 left-6 right-6 max-w-[520px] z-[200] bg-espresso text-warm-white p-6 rounded shadow-2xl"
          role="dialog"
          aria-label={locale === "hu" ? "Süti hozzájárulás" : "Cookie consent"}
        >
          <p className="text-[13.5px] text-warm-white/75 mb-4 font-light">
            {locale === "hu"
              ? "Néhány sütit használunk, hogy az oldal megfelelően működjön, és hogy lássuk, mely oldalak a leghasznosabbak. Adatot harmadik félnek nem adunk el."
              : "We use a few cookies to keep the site running smoothly and to see which pages are most useful. We do not sell data to third parties."}
          </p>
          <div className="flex gap-3 flex-wrap">
            <button className="btn btn-primary text-xs" onClick={() => setVisible(false)}>
              {t.common.acceptAll}
            </button>
            <button className="btn btn-ghost text-xs" onClick={() => setVisible(false)}>
              {t.common.essentialOnly}
            </button>
            <Link href="/cookies" className="btn btn-ghost text-xs">
              {t.common.manageSettings}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

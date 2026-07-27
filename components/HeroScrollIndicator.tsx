"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleProvider";

export default function HeroScrollIndicator() {
  const { locale } = useLocale();
  return (
    <div className="absolute right-6 md:right-12 bottom-9 z-10 hidden sm:flex flex-col items-center gap-2.5 text-warm-white/60">
      <span className="text-[11px] tracking-[0.1em]">{locale === "hu" ? "GÖRGESS" : "SCROLL"}</span>
      <div className="w-px h-[46px] bg-gradient-to-b from-warm-white/70 to-transparent relative overflow-hidden">
        <motion.div
          className="absolute left-0 top-0 w-px h-[46px] bg-copper"
          animate={{ top: ["-46px", "100%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: [0.16, 0.8, 0.24, 1] }}
        />
      </div>
    </div>
  );
}

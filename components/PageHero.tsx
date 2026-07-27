"use client";

import Link from "next/link";
import TextReveal from "./TextReveal";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleProvider";

interface Bilingual {
  hu: string;
  en: string;
}

interface Crumb {
  href?: string;
  label: Bilingual;
}

interface PageHeroProps {
  eyebrow: Bilingual;
  title: Bilingual;
  description: Bilingual;
  crumbs: Crumb[];
  light?: boolean;
  hasVideo?: boolean;
  children?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  light = false,
  hasVideo = false,
  children,
}: PageHeroProps) {
  const { locale } = useLocale();
  const showVideo = hasVideo && !light;
  const t = (b: Bilingual) => (locale === "hu" ? b.hu : b.en);

  return (
    <section
      className={`relative overflow-hidden pt-[180px] pb-24 md:pt-[210px] md:pb-28 ${
        light
          ? "bg-cream text-chocolate"
          : "bg-gradient-to-b from-[#3d2a1e] via-[#291c14] to-[#1c130d] text-warm-white"
      }`}
    >
      {showVideo && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/video/hero.mp4"
          poster="/images/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
      )}
      {showVideo && <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/25 to-black/70" />}
      {!light && (
        <>
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 6px)",
            }}
          />
          <div
            className="absolute w-[80%] h-[60%] -right-[10%] -top-[20%] blur-3xl opacity-40"
            style={{ background: "radial-gradient(ellipse at center, rgba(184,112,63,0.22), transparent 70%)" }}
          />
        </>
      )}
      <div className="container-xl relative z-10">
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          aria-label="Breadcrumb"
          className={`text-xs mb-7 flex gap-2 items-center ${light ? "text-chocolate/50" : "text-warm-white/50"}`}
        >
          {crumbs.map((crumb, i) => (
            <span key={t(crumb.label)} className="flex items-center gap-2">
              {crumb.href ? (
                <Link href={crumb.href} className={light ? "text-chocolate/70 hover:text-copper" : "text-warm-white/70 hover:text-copper"}>
                  {t(crumb.label)}
                </Link>
              ) : (
                <span>{t(crumb.label)}</span>
              )}
              {i < crumbs.length - 1 && <span>/</span>}
            </span>
          ))}
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-5"
        >
          {t(eyebrow)}
        </motion.div>

        <TextReveal
          key={locale}
          as="h1"
          text={t(title)}
          className={`text-display-1 font-bold max-w-[18ch] block ${
            !light ? "text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.8),0_4px_28px_rgba(0,0,0,0.5)]" : ""
          }`}
          delay={0.1}
          immediate
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`mt-7 max-w-[56ch] text-[17px] font-light ${light ? "text-chocolate/62" : "text-warm-white/85"}`}
        >
          {t(description)}
        </motion.p>
        {children && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }}>
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

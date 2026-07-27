"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "./TextReveal";
import Magnetic from "./Magnetic";
import HeroScrollIndicator from "./HeroScrollIndicator";
import { useLocale } from "@/lib/LocaleProvider";

interface HeroProps {
  hasVideo: boolean;
}

export default function Hero({ hasVideo }: HeroProps) {
  const { locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Parallax: background drifts slower than scroll, content fades/rises faster —
  // the classic layered-depth cinematic hero treatment.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[720px] flex flex-col justify-end overflow-hidden bg-espresso">
      <motion.div style={{ y: bgY }} className="absolute inset-0 h-[118%]">
        {hasVideo ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="/video/hero.mp4"
            poster="/images/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            src="/images/hero.png"
            alt="Friss sütemény a Bocskai Cukrászdában"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
        )}
        {/* Light overlay — just enough at the very bottom for text legibility,
            the rest of the frame (counter, pastries, interior) stays visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/15 to-black/60" />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 6px)",
          }}
        />
        <div
          className="absolute w-[60%] h-[50%] -right-[10%] top-[8%] blur-2xl opacity-30"
          style={{ background: "radial-gradient(ellipse at center, rgba(220,203,168,0.18), transparent 70%)" }}
        />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 px-6 md:px-14 pb-20 md:pb-24 text-warm-white">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 0.8, 0.24, 1] }}
          className="flex items-center gap-2.5 text-white/85 mb-6 text-[13px] tracking-[0.04em] font-semibold"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-copper inline-block" />
          {locale === "hu" ? "Budapesten, több mint 15 éve" : "In Budapest, for over 15 years"}
        </motion.div>

        <TextReveal
          key={`line1-${locale}`}
          as="h1"
          text={locale === "hu" ? "Kézzel készített sütemény," : "Handmade pastry,"}
          className="text-hero font-bold text-white max-w-[18ch] block [text-shadow:0_1px_3px_rgba(0,0,0,0.8),0_4px_28px_rgba(0,0,0,0.5)]"
          delay={0.3}
          immediate
        />
        <TextReveal
          key={`line2-${locale}`}
          as="h1"
          text={locale === "hu" ? "minden nap frissen." : "fresh every single day."}
          className="text-hero font-bold text-white max-w-[18ch] block [text-shadow:0_1px_3px_rgba(0,0,0,0.8),0_4px_28px_rgba(0,0,0,0.5)]"
          delay={0.5}
          immediate
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 0.8, 0.24, 1] }}
          className="max-w-[440px] text-[17px] text-white/90 font-medium mt-8"
        >
          {locale === "hu"
            ? "Két üzlet Budapesten — a hagyományos magyar sütemények és a friss kávé mellett most is ugyanaz a cél: jót, jó áron."
            : "Two shops in Budapest — alongside traditional Hungarian pastries and fresh coffee, the goal is still the same: good, at a fair price."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease: [0.16, 0.8, 0.24, 1] }}
          className="flex gap-4 flex-wrap mt-11"
        >
          <Magnetic strength={0.25}>
            <Link href="/cakes" className="btn btn-primary">
              {locale === "hu" ? "Kínálat megtekintése" : "View Our Range"}
            </Link>
          </Magnetic>
          <Magnetic strength={0.25}>
            <Link href="/locations" className="btn btn-ghost">
              {locale === "hu" ? "Üzleteink" : "Our Shops"}
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      <HeroScrollIndicator />
    </section>
  );
}

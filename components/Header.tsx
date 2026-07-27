"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { useLocale } from "@/lib/LocaleProvider";
import Magnetic from "./Magnetic";
import { EASE_SILK } from "@/lib/motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { t, toggleLocale } = useLocale();

  const NAV_LINKS = [
    { href: "/about", label: t.nav.about },
    { href: "/cakes", label: t.nav.cakes },
    { href: "/menu", label: t.nav.menu },
    { href: "/locations", label: t.nav.locations },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-14 transition-all duration-700 ease-signature ${
          scrolled
            ? "bg-warm-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(51,35,26,0.08)] py-4"
            : "bg-gradient-to-b from-black/35 via-black/10 to-transparent py-7"
        }`}
      >
        <Link
          href="/"
          className={`font-display font-bold tracking-wide text-[22px] sm:text-[26px] md:text-[32px] leading-none group transition-colors duration-500 ${
            scrolled ? "text-espresso" : "text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]"
          }`}
          aria-label="Bocskai Cukrászda, főoldal"

        >
          Bocskai{" "}
          <span className="text-copper relative">
            Cukrászda
            <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-copper transition-all duration-500 ease-signature group-hover:w-full" />
          </span>
        </Link>

        <nav className="hidden lg:flex" aria-label="Fő navigáció" onMouseLeave={() => setHovered(null)}>
          <ul className="flex gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href} onMouseEnter={() => setHovered(link.href)} className="relative">
                <Link
                  href={link.href}

                  className={`text-[13px] tracking-[0.02em] relative py-1 block transition-colors duration-300 hover:text-copper font-semibold ${
                    scrolled ? "text-chocolate" : "text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]"
                  }`}
                >
                  {link.label}
                </Link>
                {hovered === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 -bottom-0.5 w-full h-px bg-copper"
                    transition={{ duration: 0.35, ease: EASE_SILK }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <button
            onClick={toggleLocale}

            className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              scrolled ? "text-chocolate/55 hover:text-copper" : "text-white/80 hover:text-white"
            }`}
            aria-label="Nyelv váltása / Switch language"
          >
            <Globe size={14} /> {t.lang.switchTo}
          </button>
          <Magnetic>
            <Link href="/contact" className="btn btn-dark">
              {t.nav.orderCake}
            </Link>
          </Magnetic>
        </div>

        <button
          className={`lg:hidden flex items-center gap-2 text-[13px] font-semibold tracking-wide transition-colors ${
            scrolled ? "text-chocolate" : "text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]"
          }`}
          onClick={() => setMobileOpen(true)}
          aria-label="Menü megnyitása"
          aria-expanded={mobileOpen}
        >
          <Menu size={20} /> Menü
        </button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[99] bg-espresso flex flex-col justify-center px-10"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: EASE_SILK }}
          >
            <button
              className="absolute top-6 right-6 text-warm-white"
              onClick={() => setMobileOpen(false)}
              aria-label="Menü bezárása"
            >
              <X size={28} />
            </button>
            <motion.ul
              className="flex flex-col gap-1"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {[{ href: "/", label: t.nav.home }, ...NAV_LINKS, { href: "/corporate", label: t.nav.corporate }, { href: "/faq", label: t.nav.faq }].map(
                (link) => (
                  <motion.li
                    key={link.href}
                    className="border-b border-white/10 overflow-hidden"
                    variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SILK } } }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display font-bold tracking-wide text-4xl text-warm-white block py-3.5 hover:text-copper transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                )
              )}
            </motion.ul>
            <button
              onClick={toggleLocale}
              className="flex items-center gap-2 text-sm text-warm-white/60 mt-6"
            >
              <Globe size={16} /> {t.lang.switchTo}
            </button>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary mt-6 justify-center"
            >
              {t.nav.orderCake}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

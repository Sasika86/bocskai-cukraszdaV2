"use client";

import Link from "next/link";
import { useLocale } from "@/lib/LocaleProvider";
import { locations } from "@/data/locations";
import Reveal from "./Reveal";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="bg-espresso text-warm-white/55 pt-24 md:pt-32 pb-10">
      <div className="container-xl">
        <Reveal>
          <div className="font-display font-bold text-[15vw] sm:text-[9vw] lg:text-[7.5rem] leading-[0.86] text-warm-white/[0.06] select-none mb-[-0.15em] tracking-tight whitespace-nowrap overflow-hidden">
            Bocskai Cukrászda
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-20 border-t border-white/10 mt-4">
          <div>
            <div className="font-display font-bold tracking-wide text-2xl text-warm-white mb-4">Bocskai Cukrászda</div>
            <p className="text-[13.5px] max-w-[32ch] leading-relaxed">{t.footer.tagline}</p>
          </div>
          <FooterColumn
            title={t.footer.menuTitle}
            links={[
              { href: "/cakes", label: t.nav.cakes },
              { href: "/about", label: t.nav.about },
              { href: "/corporate", label: t.nav.corporate },
            ]}
          />
          <FooterColumn
            title={t.footer.shopsTitle}
            links={locations.map((loc) => ({ href: "/locations", label: `${loc.name}, ${loc.addressLine2.split(" ")[0]}` }))}
          />
          <FooterColumn
            title={t.footer.companyTitle}
            links={[
              { href: "/faq", label: t.nav.faq },
              { href: "/privacy", label: t.footer.privacy },
              { href: "/terms", label: t.footer.terms },
              { href: "/cookies", label: t.footer.cookies },
            ]}
          />
        </div>
        <div className="flex justify-between flex-wrap gap-3 text-xs pt-8 border-t border-white/10">
          <span>© {new Date().getFullYear()} Bocskai Cukrászda. {t.footer.rights}</span>
          <span>Budapest, Magyarország</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-xs tracking-[0.14em] uppercase text-warm-white mb-5 font-semibold">{title}</h4>
      <ul className="flex flex-col gap-3 text-[13.5px]">
        {links.map((link, i) => (
          <li key={link.label + i}>
            <Link href={link.href} className="hover:text-warm-white transition-colors duration-300 hover:translate-x-0.5 inline-block">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

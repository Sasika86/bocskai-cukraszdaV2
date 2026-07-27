"use client";

import { useState } from "react";
import { products } from "@/data/cakes";
import { locations, mainPhone } from "@/data/locations";
import { useLocale } from "@/lib/LocaleProvider";

export default function Configurator() {
  const { locale } = useLocale();
  const inspirationFlavors = products.filter((p) => p.category === "sweet").slice(0, 6);
  const [flavor, setFlavor] = useState(inspirationFlavors[0]?.name ?? "");
  const [locationSlug, setLocationSlug] = useState(locations[0].slug);
  const location = locations.find((l) => l.slug === locationSlug)!;
  const callNumber = location.phone ?? mainPhone;

  return (
    <div className="grid lg:grid-cols-[1fr_400px] gap-14 pt-5 pb-24">
      <div>
        <Step number={1} title={locale === "hu" ? "Melyik ízvilág áll hozzá legközelebb?" : "Which flavor is closest to what you want?"}>
          <p className="text-sm text-chocolate/60 mb-4 max-w-[52ch]">
            {locale === "hu"
              ? "Induljunk el egy kedvelt ízvilágból — innen közösen alakítjuk ki az Ön elképzelését."
              : "Let's start from a flavor you like — we'll shape your idea together from there."}
          </p>
          <div className="flex gap-3 flex-wrap">
            {inspirationFlavors.map((p) => (
              <Chip key={p.slug} active={flavor === p.name} onClick={() => setFlavor(p.name)}>
                {p.name}
              </Chip>
            ))}
          </div>
        </Step>

        <Step number={2} title={locale === "hu" ? "Melyik üzletben venné át?" : "Which shop would you pick it up from?"}>
          <select
            value={locationSlug}
            onChange={(e) => setLocationSlug(e.target.value)}
            className="w-full max-w-[340px] px-3.5 py-3 border border-chocolate/20 rounded-[2px] text-sm bg-warm-white"
          >
            {locations.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.name}
              </option>
            ))}
          </select>
        </Step>

        <Step number={3} title={locale === "hu" ? "Alkalom és létszám" : "Occasion & guest count"}>
          <input
            type="text"
            placeholder={locale === "hu" ? "pl. születésnap, 12 fő" : "e.g. birthday, 12 guests"}
            className="w-full max-w-[340px] px-3.5 py-3 border border-chocolate/20 rounded-[2px] text-sm bg-warm-white mb-3"
          />
          <input type="date" className="w-full max-w-[340px] px-3.5 py-3 border border-chocolate/20 rounded-[2px] text-sm bg-warm-white" />
        </Step>

        <Step number={4} title={locale === "hu" ? "Egyéb kérés" : "Anything else"} last>
          <textarea
            rows={3}
            placeholder={
              locale === "hu"
                ? "Felirat, díszítés, allergén kérdések — bármi, amit tudnunk kell"
                : "Message, decoration, allergy questions — anything we should know"
            }
            className="w-full max-w-[340px] px-3.5 py-3 border border-chocolate/20 rounded-[2px] text-sm bg-warm-white"
          />
        </Step>
      </div>

      <aside className="bg-cream rounded-[3px] p-9 h-fit lg:sticky lg:top-28">
        <h3 className="font-display text-xl mb-4">{locale === "hu" ? "Egyeztessünk telefonon" : "Let's talk on the phone"}</h3>
        <p className="text-sm text-chocolate/65 mb-5 leading-relaxed">
          {locale === "hu"
            ? "Minden egyedi tortát személyre szabunk, ezért a végleges részleteket — árat, díszítést, átvételi időpontot — szívesen egyeztetjük egy rövid hívásban."
            : "Every custom cake is made to order, so we'll happily work out the final details — price, decoration, pickup time — in a quick call."}
        </p>
        <div className="text-sm text-chocolate/70 mb-1">{locale === "hu" ? "Kiindulási íz:" : "Starting flavor:"}</div>
        <div className="font-medium mb-4">{flavor}</div>
        <div className="text-sm text-chocolate/70 mb-1">{locale === "hu" ? "Kiválasztott üzlet:" : "Selected shop:"}</div>
        <div className="font-medium mb-5">{location.name}</div>
        {callNumber && (
          <a href={`tel:${callNumber.replace(/\s/g, "")}`} className="btn btn-dark w-full justify-center">
            {locale === "hu" ? "Hívás" : "Call"}: {callNumber}
          </a>
        )}
      </aside>
    </div>
  );
}

function Step({ number, title, children, last = false }: { number: number; title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`py-9 ${last ? "" : "border-b border-chocolate/10"} ${number === 1 ? "pt-0" : ""}`}>
      <div className="flex items-center gap-3.5 mb-5">
        <div className="w-[30px] h-[30px] rounded-full border border-copper text-copper flex items-center justify-center font-display font-bold text-[13px] flex-shrink-0">
          {number}
        </div>
        <h3 className="text-lg font-medium">{title}</h3>
      </div>
      <div className="pl-11">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-5 py-3 border rounded-[2px] text-[13.5px] transition-all duration-300 ease-signature ${
        active ? "border-copper bg-copper/[0.08]" : "border-chocolate/20"
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

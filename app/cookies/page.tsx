import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "Süti beállítások",
  description: "Süti (cookie) beállítások kezelése.",
};

export default function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow={{ hu: "", en: "" }}
        title={{ hu: "Süti beállítások", en: "Cookie Settings" }}
        description={{ hu: "", en: "" }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Süti beállítások", en: "Cookie Settings" } }]}
        light
      />
      <div className="container-xl">
        <div className="max-w-[760px] py-5 pb-24">
          <div className="mb-11">
            <h2 className="text-[22px] font-medium mb-3.5">
              <T hu="Szükséges sütik" en="Essential Cookies" />
            </h2>
            <p className="text-[14.5px] text-chocolate/68 font-light max-w-[68ch] leading-relaxed">
              <T hu="A weboldal működéséhez szükségesek. Ezek nem kapcsolhatók ki." en="Necessary for the website to function. These cannot be turned off." />
            </p>
          </div>
          <div className="mb-11">
            <h2 className="text-[22px] font-medium mb-3.5">
              <T hu="Statisztikai sütik" en="Analytics Cookies" />
            </h2>
            <p className="text-[14.5px] text-chocolate/68 font-light max-w-[68ch] leading-relaxed">
              <T
                hu="Segítenek megérteni, mely oldalak a legnépszerűbbek. Adatot harmadik félnek nem adunk el."
                en="Help us understand which pages are most popular. We do not sell data to third parties."
              />
            </p>
          </div>
          <div className="flex gap-3.5 flex-wrap">
            <button className="btn btn-dark">
              <T hu="Mindet elfogadom" en="Accept All" />
            </button>
            <button className="btn btn-outline-dark">
              <T hu="Csak a szükséges" en="Essential Only" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

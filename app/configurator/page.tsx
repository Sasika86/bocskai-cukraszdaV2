import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { hasHeroVideo } from "@/lib/media";
import ConfiguratorComponent from "@/components/Configurator";

export const metadata: Metadata = {
  title: "Egyedi torta érdeklődés",
  description: "Egyedi torta igénylése — a végleges ár és határidő telefonos egyeztetés alapján történik.",
};

export default function ConfiguratorPage() {
  return (
    <>
      <PageHero
        hasVideo={hasHeroVideo()}
        eyebrow={{ hu: "Egyedi torta", en: "Custom Cake" }}
        title={{ hu: "Mondja el, mire van szüksége.", en: "Tell us what you need." }}
        description={{
          hu: "Néhány kérdés, és már el is indítjuk a torta tervezését — a részleteket telefonon egyeztetjük.",
          en: "A few questions, and we'll get the cake design started — we'll work out the details by phone.",
        }}
        crumbs={[{ href: "/", label: { hu: "Főoldal", en: "Home" } }, { label: { hu: "Egyedi torta", en: "Custom Cake" } }]}
      />
      <section className="pt-5">
        <div className="container-xl">
          <ConfiguratorComponent />
        </div>
      </section>
    </>
  );
}

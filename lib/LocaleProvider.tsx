"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Locale, defaultLocale, dictionary } from "./i18n";

interface LocaleContextValue {
  locale: Locale;
  t: (typeof dictionary)["hu"];
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  const toggleLocale = () => setLocale((prev) => (prev === "hu" ? "en" : "hu"));

  return (
    <LocaleContext.Provider value={{ locale, t: dictionary[locale], toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";
import Reveal from "./Reveal";
import { EASE_SILK } from "@/lib/motion";
import { useLocale } from "@/lib/LocaleProvider";

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const { locale } = useLocale();
  // group by the Hungarian text as a stable identity key, independent of
  // which language is currently displayed
  const groupKeys = Array.from(new Set(faqs.map((f) => f.group.hu)));
  const [openKey, setOpenKey] = useState<string | null>(faqs[0]?.question.hu ?? null);

  return (
    <div>
      {groupKeys.map((groupKey, gi) => {
        const groupLabel = faqs.find((f) => f.group.hu === groupKey)!.group[locale];
        return (
          <Reveal key={groupKey} delay={gi * 0.05} className="mb-16 last:mb-0">
            <h2 className="eyebrow mb-6">{groupLabel}</h2>
            <div>
              {faqs
                .filter((f) => f.group.hu === groupKey)
                .map((faq) => {
                  const isOpen = openKey === faq.question.hu;
                  return (
                    <div key={faq.question.hu} className="border-t border-chocolate/10 last:border-b">
                      <button
                        className="w-full flex justify-between items-center gap-6 py-7 text-left font-display tracking-wide text-[19px] md:text-[21px] font-normal group"
                        onClick={() => setOpenKey(isOpen ? null : faq.question.hu)}
                        aria-expanded={isOpen}
                      >
                        <span className="group-hover:text-copper transition-colors duration-300">{faq.question[locale]}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.5, ease: EASE_SILK }}
                          className="text-copper flex-shrink-0 w-8 h-8 rounded-full border border-copper/30 flex items-center justify-center"
                        >
                          <Plus size={16} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE_SILK }}
                            className="overflow-hidden"
                          >
                            <p className="pb-7 text-[15px] text-chocolate/62 font-light max-w-[60ch] leading-relaxed">
                              {faq.answer[locale]}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

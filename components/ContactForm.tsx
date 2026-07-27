"use client";

import { useState, FormEvent } from "react";
import { useLocale } from "@/lib/LocaleProvider";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { t, locale } = useLocale();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  const copy =
    locale === "hu"
      ? {
          formLabel: "Kapcsolatfelvételi űrlap",
          name: "Név",
          namePlaceholder: "Az Ön neve",
          phone: "Telefonszám",
          occasion: "Miről van szó?",
          occasionPlaceholder: "Egyedi torta, kérdés, céges rendelés…",
          message: "Üzenet",
          messagePlaceholder: "Írja le, miben segíthetünk",
        }
      : {
          formLabel: "Contact form",
          name: "Name",
          namePlaceholder: "Your name",
          phone: "Phone Number",
          occasion: "What's it about?",
          occasionPlaceholder: "Custom cake, question, corporate order…",
          message: "Message",
          messagePlaceholder: "Tell us how we can help",
        };

  return (
    <form onSubmit={handleSubmit} aria-label={copy.formLabel}>
      <Field id="name" label={copy.name} type="text" placeholder={copy.namePlaceholder} required />
      <Field id="phone" label={copy.phone} type="tel" placeholder="+36 ..." required />
      <Field id="occasion" label={copy.occasion} type="text" placeholder={copy.occasionPlaceholder} />
      <div className="mb-5">
        <label htmlFor="msg" className="block text-xs tracking-[0.06em] uppercase text-warm-white/75 mb-2">
          {copy.message}
        </label>
        <textarea
          id="msg"
          rows={3}
          placeholder={copy.messagePlaceholder}
          className="w-full bg-transparent border-b border-white/30 text-warm-white text-[15px] py-2.5 focus:outline-none focus:border-copper placeholder:text-warm-white/45"
        />
      </div>
      <button type="submit" className="btn btn-primary mt-2">
        {sent ? t.common.sent : t.common.send}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
  required = false,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="block text-xs tracking-[0.06em] uppercase text-warm-white/75 mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full bg-transparent border-b border-white/30 text-warm-white text-[15px] py-2.5 focus:outline-none focus:border-copper placeholder:text-warm-white/45"
      />
    </div>
  );
}

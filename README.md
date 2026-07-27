# Bocskai Cukrászda — Next.js Site (Hungarian, real data)

> This README and `TODO.md` are internal documents. Nothing here appears on
> the public site — the live pages read as a finished brand site, with all
> data-gap and verification notes kept in these two files instead.

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion. Hungarian is the
default and complete language; English is a secondary UI-chrome toggle (see
"i18n scope" below).

## 🚩 Read this first: the domain issue

The business's registered domain, `bocskaicukraszda.hu`, currently does **not**
belong to the pastry shop — it now serves unrelated online casino affiliate
content (a classic expired-domain-takeover pattern). This site deliberately
contains **no absolute URLs pointing to that domain** — no `metadataBase`, no
canonical links, no JSON-LD `url`/`@id`. Everything is relative. Before launch,
either reclaim/secure that domain and verify it's safe, or launch on a new one
— then add it back into `app/layout.tsx` metadata.

## What's real vs. placeholder now

**Real, cited data** (see inline source comments in `data/cakes.ts` and
`data/locations.ts`):
- Product names and prices — from the shop's own live Wolt ordering pages
  (checked July 2026)
- Bocskai út address, phone (+36 30 855 0328), hours (09:00–18:30 daily) —
  Wolt merchant listing
- Vác address, phone (+36 70 417 0849), hours (10:00–18:00 daily) — Nyitva.hu
- Nagymező utca address, hours — Wolt merchant listing
- Google rating (4.3) — independently corroborated via RestaurantGuru citing
  Google's own score
- "15+ years in business" — direct quote from the shop's own Wolt description

**Explicitly marked unconfirmed** (search the codebase for `TODO` and
`phoneVerified: false` / `hoursVerified: false`):
- Garam utca exact address (sources conflict: 1044 vs 1047) and phone
- Nagymező utca phone number
- Any email address (none found anywhere — do not add one, especially not
  `@bocskaicukraszda.hu`, until the domain is secured)
- Ice cream flavors (only a 2015 blog mention found — too stale to present as
  current)
- Company history beyond "15+ years" (no founders, dates, or family details
  are stated anywhere — the About page says so directly rather than inventing
  a story)
- Any custom-cake/wedding-cake pricing, sizing, or process (no public price
  list exists — the site now collects inquiries and directs people to call,
  instead of showing invented prices)

## What was removed from the previous version, and why

The prior draft (built before real research) contained content that read as
plausible but was invented. It has been removed or reframed:
- Fabricated customer review quotes attributed to fake names — replaced with
  the real, sourced 4.3 aggregate rating and a link to the shop's actual
  Google listing
- Invented staff/team names and bios on the About page — removed; the page
  now states plainly what is and isn't known
- A live-calculating cake price configurator with invented size/flavor
  multipliers — replaced with an honest inquiry form that collects the
  request and sends the person to a real phone number, since no such price
  list exists
- A fabricated wedding-cake program (specific tasting days, tier pricing) —
  replaced with a short, honest page
- Specific allergen/ingredient claims not verified anywhere — replaced with a
  direction to ask in-store, since mislabeling allergens for a real business
  is a genuine safety issue, not just a content-accuracy one

## i18n scope

`lib/i18n.ts` + `lib/LocaleProvider.tsx` implement a real HU/EN toggle for
global UI chrome (nav, footer, buttons, forms) — click the language switcher
in the header. **Page body content (product descriptions, About page prose,
FAQ answers, etc.) is Hungarian-only for now** — translating all of it to
English with equal care is a larger follow-up, not done here, so the toggle
doesn't silently show broken/machine-translated body text.

## Setup

```bash
npm install
npm run dev
```

No network access was available in the environment this was built in, so
`npm install`/`next build` could not be run — see the verification notes
below for what was checked instead.

## Verification performed

Same static-analysis pass as before (import resolution, export matching,
brace balance) was re-run after this rewrite: 38 files, all imports/exports
resolve, no syntax imbalance. This is not a substitute for a real
`npm run build` — please run it before deploying.

## Photography

`PHOTO-PROMPTS.md` has one AI-image prompt per **real** product name and per
real shop location, replacing the previous generic prompts. Real photography
is still strongly preferred, especially for the storefronts.
